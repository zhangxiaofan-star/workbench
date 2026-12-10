/* 工作台 STEP 查看器入口：把 AIfix_contouring_front 的 stepParser + useThreeScene
   打包成挂到 window.StepViewer 的 IIFE，供无构建步骤的工作台直接使用。 */
import { initParser, parseStepBuffer, buildThreeScene } from './stepParser.js';
import { useThreeScene } from './useThreeScene.js';

const STEPVIEWER_BASE = (() => {
  try {
    const s = document.currentScript;
    if (s && s.src) return s.src.replace(/[^/]*$/, '');
  } catch (e) {}
  return '/vendor/stepviewer/';
})();

const VIEWS = {
  iso: [1, 1, 1], top: [0, 0, 1], bottom: [0, 0, -1],
  front: [0, -1, 0], back: [0, 1, 0], left: [-1, 0, 0], right: [1, 0, 0],
};

function createViewer(container) {
  const rig = useThreeScene();
  let disposed = false;
  let ro = null;
  rig.init(container);
  rig.animate();
  const onResize = () => {
    try { rig.onWindowResize(container); } catch (e) { /* container may be gone */ }
  };
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(onResize);
    ro.observe(container);
  }
  window.addEventListener('resize', onResize);
  const repaint = () => { try { const r = rig.renderer; if (r && rig.scene && rig.camera) r.render(rig.scene, rig.camera); } catch (e) {} };
  container.addEventListener('pointerup', repaint);
  container.addEventListener('wheel', repaint, { passive: true });
  // ---- 后台解析 Worker（主线程不卡）----
  let parseWorker = null;
  let parseSeq = 0;
  let parsePending = null;
  function ensureParseWorker() {
    if (parseWorker) return parseWorker;
    if (typeof Worker === 'undefined') throw new Error('当前浏览器不支持 Web Worker');
    parseWorker = new Worker(STEPVIEWER_BASE + 'step-worker.js');
    parseWorker.onmessage = (ev) => {
      const d = ev.data || {};
      if (!parsePending || d.id !== parsePending.id) return;
      const p = parsePending;
      parsePending = null;
      if (d.ok) p.resolve(d.result);
      else p.reject(new Error(d.error || '模型解析失败'));
    };
    parseWorker.onerror = (ev) => {
      const p = parsePending;
      parsePending = null;
      try { parseWorker.terminate(); } catch (e) {}
      parseWorker = null;
      if (p) p.reject(new Error((ev && ev.message) || 'Worker 解析失败'));
    };
    return parseWorker;
  }
  function parseInWorker(buffer) {
    const w = ensureParseWorker();
    const id = ++parseSeq;
    return new Promise((resolve, reject) => {
      parsePending = { id, resolve, reject };
      // 不 transfer 输入 buffer：worker 失败时还能回退主线程解析
      w.postMessage({ id, buffer, wasmUrl: STEPVIEWER_BASE + 'occt-import-js.wasm' });
    });
  }
  async function parseAsync(buffer, opts) {
    if (opts && opts.mainThread) {
      await initParser();
      return parseStepBuffer(buffer);
    }
    const t0 = Date.now();
    try {
      const r = await parseInWorker(buffer);
      try { window.__stepParseMode = 'worker'; window.__stepParseMs = Date.now() - t0; } catch (e2) {}
      return r;
    } catch (e) {
      if (e && e.cancelled) throw e;
      console.warn('[stepviewer] worker parse failed, fallback to main thread:', (e && e.message) || e);
      try { window.__stepParseMode = 'main'; window.__stepParseErr = String((e && e.message) || e); } catch (e2) {}
      await initParser();
      return parseStepBuffer(buffer);
    }
  }
  function pickAt(event) {
    try {
      const ndc = rig.screenToNdc(event);
      rig.raycaster.setFromCamera(ndc, rig.camera);
      const hits = rig.raycaster.intersectObjects(rig.currentModel.children, true)
        .filter((h) => h.object && h.object.isMesh && rig.isVisibleInScene(h.object));
      if (!hits.length) return null;
      const obj = hits[0].object;
      const ud = obj.userData || {};
      return { object: obj, meshIndex: ud.meshIndex, bodyId: ud.bodyId, label: ud.bodyLabel || ud.productName || '' };
    } catch (e) { return null; }
  }
  async function buildFromResult(result, opts = {}) {
      if (disposed) { const ce = new Error('已取消解析'); ce.cancelled = true; throw ce; }
      const origRaf = window.requestAnimationFrame;
      // 后台/最小化窗口里 rAF 与定时器都会被节流，分帧构建可能卡在 0；
      // 双保险：rAF 超过 600ms 没响应就切换到微任务泵（微任务不被节流）。
      let buildMode = 'raf';
      const pending = new Set();
      const shim = (cb) => {
        if (buildMode === 'micro') { Promise.resolve().then(() => cb(performance.now())); return 0; }
        let fired = false;
        const fire = (t) => { if (fired) return; fired = true; pending.delete(cb); cb(t); };
        pending.add(cb);
        const id = origRaf.call(window, fire);
        setTimeout(() => { if (!fired) { buildMode = 'micro'; fire(performance.now()); } }, 600);
        return id;
      };
      window.requestAnimationFrame = shim;
      // 防止 animate 的逐帧渲染被微任务泵卷进死循环：构建期间暂停渲染循环
      try { rig.stopAnimate(); } catch (e) {}
      try {
        const built = await buildThreeScene(
          result,
          { scene: rig.scene, camera: rig.camera, controls: rig.controls },
          { showEdges: true, asyncEdges: true, batchSize: 2, onProgress: opts.onProgress },
        );
        if (disposed) { const ce = new Error('已取消解析'); ce.cancelled = true; throw ce; }
        rig.setMeshBrepMap(built.meshBrepMap);
        rig.setCurrentModel(built.currentModel);
        // 按实体（occt mesh）拆体：装配树常把大量实体塞进一个节点
        // （例如 0-OP10_ASM 一个节点里有 146 个 mesh），整个节点共用一个
        // bodyId 会让选中/隐藏/半透明一次作用整组。这里给每个实体独立的
        // bodyId 与标签，零件面板按实体列出。
        const labelCount = new Map();
        for (const m of (result.meshes || [])) {
          const n = (m && m.name) || '';
          if (n) labelCount.set(n, (labelCount.get(n) || 0) + 1);
        }
        const seen = new Map();
        const bodies = [];
        built.currentModel.traverse((o) => {
          if (!o.isMesh) return;
          const ud = o.userData || {};
          if (typeof ud.meshIndex !== 'number') return;
          const rawName = (result.meshes[ud.meshIndex] && result.meshes[ud.meshIndex].name) || ('体 ' + (ud.meshIndex + 1));
          const k = (seen.get(rawName) || 0) + 1;
          seen.set(rawName, k);
          const label = (labelCount.get(rawName) || 0) > 1 ? rawName + ' #' + k : rawName;
          ud.bodyId = 'mesh-' + ud.meshIndex;
          ud.bodyLabel = label;
          bodies.push({ id: 'mesh-' + ud.meshIndex, label, type: 'part', level: 0, meshIndices: [ud.meshIndex] });
        });
        bodies.sort((a, b) => a.meshIndices[0] - b.meshIndices[0]);
        // 几何为空检测：occt 对某些损坏/无效 B-rep 会返回 mesh 但 0 三角形，
        // 直接进场景就是一片空白。这里显式报错，避免用户以为是加载问题。
        let triCount = 0;
        built.currentModel.traverse((o) => {
          if (!o.isMesh || !o.geometry) return;
          const g = o.geometry;
          triCount += g.index ? (g.index.count / 3) : (g.attributes.position ? g.attributes.position.count / 3 : 0);
        });
        if (triCount <= 0) {
          const err = new Error('已读取 ' + bodies.length + ' 个体，但没有生成任何三角面：该 STEP 的几何可能无效或转换损坏，建议在 CAD 中重新导出（AP203/AP214，mm）后再试');
          err.code = 'EMPTY_MESH';
          throw err;
        }
        rig.fitView();
        try { rig.zoomBy(1.15); } catch (e) {}
        try { rig.renderer.render(rig.scene, rig.camera); } catch (e) {}
        return { bodies, meshCount: (built.meshes || []).length };
      } finally {
        window.requestAnimationFrame = origRaf;
        try { rig.animate(); } catch (e) {}
      }
  }
  return {
    async load(arrayBuffer, opts = {}) {
      const result = await parseAsync(arrayBuffer, opts);
      return buildFromResult(result, opts);
    },
    // 服务器端 OCP 三角化结果：meta.meshes 记录了每段在二进制里的字节偏移，
    // 这里还原成与 occt-import-js 相同的 result 结构，复用整套构建流程。
    async loadConverted(meta, arrayBuffer, opts = {}) {
      const meshes = (meta.meshes || []).map((m) => ({
        name: m.name,
        attributes: { position: { array: new Float32Array(arrayBuffer, m.posOffset, m.nv * 3) } },
        index: { array: new Uint32Array(arrayBuffer, m.idxOffset, m.ni) },
      }));
      return buildFromResult({ success: true, meshes, source: 'server-ocp' }, opts);
    },
    setVisible(meshIndex, visible) { rig.setMeshVisible(meshIndex, !!visible); this.renderOnce(); },
    setOpacity(meshIndex, opacity) { rig.setMeshOpacity(meshIndex, opacity); this.renderOnce(); },
    onPick(cb) {
      rig.setPickHandler((event) => {
        const hit = pickAt(event);
        if (hit) {
          try { rig.handleBodySelection(hit.object); } catch (e) {}
        } else {
          try { rig.clearBodySelection(); } catch (e) {}
        }
        this.renderOnce();
        if (typeof cb === 'function') cb(hit ? { meshIndex: hit.meshIndex, bodyId: hit.bodyId, label: hit.label } : null);
      });
    },
    selectMesh(meshIndex) {
      let found = null;
      try {
        rig.currentModel.traverse((o) => {
          if (!found && o.isMesh && o.userData && o.userData.meshIndex === meshIndex) found = o;
        });
      } catch (e) {}
      if (found) { try { rig.handleBodySelection(found); } catch (e) {} }
      this.renderOnce();
    },
    clearSelect() {
      try { rig.clearBodySelection(); } catch (e) {}
      this.renderOnce();
    },
    renderOnce() { try { const r = rig.renderer; if (r && rig.scene && rig.camera) r.render(rig.scene, rig.camera); } catch (e) {} },
    fitView() { rig.fitView(); this.renderOnce(); },
    zoomBy(factor) { rig.zoomBy(factor); this.renderOnce(); },
    resetView() { rig.resetView(); this.renderOnce(); },
    setStandardView(name) {
      const v = VIEWS[name] || VIEWS.iso;
      rig.setStandardView(name, v[0], v[1], v[2]);
      this.renderOnce();
    },
    resize: onResize,
    dispose() {
      if (disposed) return;
      disposed = true;
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerup', repaint);
      container.removeEventListener('wheel', repaint);
      if (ro) { try { ro.disconnect(); } catch (e) {} ro = null; }
      try { if (parsePending) { const ce = new Error('已取消解析'); ce.cancelled = true; parsePending.reject(ce); parsePending = null; } } catch (e) {}
      try { if (parseWorker) { parseWorker.terminate(); parseWorker = null; } } catch (e) {}
      try { rig.dispose(); } catch (e) { console.warn('[stepviewer] dispose', e); }
      try {
        const r = rig.renderer;
        if (r && r.forceContextLoss) r.forceContextLoss();
      } catch (e) {}
    },
  };
}

const api = { initParser, createViewer };
if (typeof window !== 'undefined') window.StepViewer = api;
export default api;
