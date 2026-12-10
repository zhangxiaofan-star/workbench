/* 工作台 STEP 查看器入口：把 AIfix_contouring_front 的 stepParser + useThreeScene
   打包成挂到 window.StepViewer 的 IIFE，供无构建步骤的工作台直接使用。 */
import { initParser, parseStepBuffer, buildThreeScene } from './stepParser.js';
import { useThreeScene } from './useThreeScene.js';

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
  return {
    async load(arrayBuffer, opts = {}) {
      const result = parseStepBuffer(arrayBuffer);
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
        rig.fitView();
        try { rig.zoomBy(1.15); } catch (e) {}
        try { rig.renderer.render(rig.scene, rig.camera); } catch (e) {}
        return { bodies, meshCount: (built.meshes || []).length };
      } finally {
        window.requestAnimationFrame = origRaf;
        try { rig.animate(); } catch (e) {}
      }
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
