/* 工作台 STEP 查看器入口：把 AIfix_contouring_front 的 stepParser + useThreeScene
   打包成挂到 window.StepViewer 的 IIFE，供无构建步骤的工作台直接使用。 */
import { initParser, parseStepBuffer, buildThreeScene } from './stepParser.js';
import { useThreeScene } from './useThreeScene.js';

function collectBodies(treeData) {
  const out = [];
  const walk = (nodes, level) => {
    for (const n of nodes || []) {
      out.push({
        id: n.id,
        label: n.label || '零件',
        type: n.type === 'assembly' ? 'assembly' : 'part',
        level,
        meshIndices: Array.isArray(n.meshIndices) ? n.meshIndices.slice() : [],
      });
      if (n.children && n.children.length) walk(n.children, level + 1);
    }
  };
  walk(treeData, 0);
  return out;
}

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
  return {
    async load(arrayBuffer, opts = {}) {
      const result = parseStepBuffer(arrayBuffer);
      // 后台标签/最小化窗口里浏览器会暂停 rAF，分帧构建会卡在 0；
      // 加载期间给 rAF 加 setTimeout 兜底，保证何时都能建完。
      const origRaf = window.requestAnimationFrame;
      const shim = (cb) => {
        let fired = false;
        const fire = (t) => { if (fired) return; fired = true; cb(t); };
        const id = origRaf.call(window, fire);
        const tid = setTimeout(() => fire(performance.now()), 32);
        return id;
      };
      window.requestAnimationFrame = shim;
      try {
        const built = await buildThreeScene(
          result,
          { scene: rig.scene, camera: rig.camera, controls: rig.controls },
          { showEdges: true, asyncEdges: true, batchSize: 2, onProgress: opts.onProgress },
        );
        rig.setMeshBrepMap(built.meshBrepMap);
        rig.setCurrentModel(built.currentModel);
        rig.fitView();
        return { bodies: collectBodies(built.treeData), meshCount: (built.meshes || []).length };
      } finally {
        window.requestAnimationFrame = origRaf;
      }
    },
    setVisible(meshIndex, visible) { rig.setMeshVisible(meshIndex, !!visible); this.renderOnce(); },
    setOpacity(meshIndex, opacity) { rig.setMeshOpacity(meshIndex, opacity); this.renderOnce(); },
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
