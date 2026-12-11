/* 悬浮球指示器（iOS 手势）：接管全部带 data-lqtabs 的 Tab 容器（横向/纵向）。
   - 静止时 = 玻璃药丸停在选中项（复用 .lqt-pill 样式，与 liquid-tabs 视觉一致）
   - 按住磁贴 ~80ms = 球弹出并跟随鼠标/手指（弹簧 + 挤压拉伸），所过磁贴点亮 + 磁吸偏移
   - 武装后松手：落在哪块磁贴 = 选中哪块（触发该磁贴原生 click → Vue 导航）；空白处 = 弹回
   - 点击是原生的：绝不 setPointerCapture，磁贴 click 永远不被拦截
   输入层双栈兜底：Pointer 事件 + Mouse 事件都监听（去重），环境缺哪套都能用。 */
(function () {
  if (window.__wbLiquidOrb) return;
  window.__wbLiquidOrb = true;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LONG_PRESS_MS = 80;
  const MOVE_CANCEL = 26;

  function relRect(el, container) {
    const r = el.getBoundingClientRect(), cr = container.getBoundingClientRect();
    return { x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height };
  }
  const hidden = (container) => container.getBoundingClientRect().width === 0;

  function attach(container) {
    const buttonsRaw = () => [...container.querySelectorAll(container.dataset.lqtabsSel || 'button, a')]
      .filter((el) => !el.closest('.lqt-box') && !el.closest('.lqt-orb'));
    const buttons = () => {
      const list = buttonsRaw();
      for (const el of list) if (!el.classList.contains('orb-target')) el.classList.add('orb-target');
      return list;
    };
    const activeBtn = () => buttons().find((b) => b.classList.contains('on')) || null;

    const box = document.createElement('div');
    box.className = 'lqt-box lqt-orbbox';
    box.innerHTML = '<span class="lqt-pill"><span class="lqt-sheen"></span></span>';
    container.insertBefore(box, container.firstChild);
    const pill = box.querySelector('.lqt-pill');

    // ---- 弹簧状态 ----
    const pos = { x: 0, y: 0 }, vel = { x: 0, y: 0 };
    let orbW = 0, orbH = 0, targetW = 0, targetH = 0;
    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let pressing = false, pressTile = -1, following = false;
    let down = null, lastPointerType = '', downTime = 0;
    let lastSelName = null;

    // 布局坐标：offsetLeft/Top 不含 transform，磁吸偏移不会污染测量（避免弹簧永不收敛）
    const relRects = () => buttons().map((el) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }));
    const restTarget = () => {
      const rs = relRects();
      const a = activeBtn();
      const i = a ? buttons().indexOf(a) : 0;
      const r = rs[i] || rs[0];
      return r ? { x: r.x + r.w / 2, y: r.y + r.h / 2, w: r.w, h: r.h } : null;
    };
    const tileAt = (x, y) => {
      const rs = relRects();
      for (let i = 0; i < rs.length; i++) {
        const r = rs[i];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
      }
      return -1;
    };

    // ---- 输入坐标换算（容器可能被缩放）----
    function updateMouse(e) {
      const cr = container.getBoundingClientRect();
      const sx = cr.width / container.offsetWidth || 1;
      const sy = cr.height / container.offsetHeight || 1;
      mouse.x = Math.max(0, Math.min(container.offsetWidth, (e.clientX - cr.left) / sx));
      mouse.y = Math.max(0, Math.min(container.offsetHeight, (e.clientY - cr.top) / sy));
    }
    function isDup(e) {
      if (e.type.indexOf('pointer') === 0) { lastPointerType = 'pointer'; return false; }
      return lastPointerType === 'pointer' && Date.now() - downTime < 400;
    }

    // ---- 手势：按下（80ms 后武装）→ 跟随 → 松手拾取 ----
    function beginPress(e) {
      // 横向 Tab 由液态透镜接管按压手势，保留药丸的静止跟随即可
      if (container.classList.contains('lqt-lens-on')) return;
      updateMouse(e);
      following = true;
      const tile = tileAt(mouse.x, mouse.y);
      if (tile < 0) return;
      e.preventDefault();
      down = { tile: tile, x: mouse.x, y: mouse.y };
      down.timer = setTimeout(function () {
        if (!down) return;
        pressing = true; pressTile = down.tile;
        const b = buttons()[pressTile];
        if (b) b.classList.add('orb-pressed');
      }, LONG_PRESS_MS);
    }
    function endPress() {
      const btn = buttons()[pressTile];
      if (btn) btn.classList.remove('orb-pressed');
      if (pressing) {
        // iOS 滑动拾取：落在哪块磁贴就触发哪块（原生 click → Vue 导航）
        const t = tileAt(mouse.x, mouse.y);
        if (t >= 0) {
          const b = buttons()[t];
          if (b) b.click();
        }
        pressing = false; pressTile = -1;
      }
      if (down) { clearTimeout(down.timer); down = null; }
    }

    container.addEventListener('pointermove', function (e) { updateMouse(e); following = true; });
    container.addEventListener('mousemove', function (e) { if (!isDup(e)) { updateMouse(e); following = true; } });
    container.addEventListener('pointerleave', function () { following = false; });
    window.addEventListener('pointermove', function (e) { if (down || pressing) updateMouse(e); }, true);
    window.addEventListener('mousemove', function (e) { if ((down || pressing) && !isDup(e)) updateMouse(e); }, true);
    container.addEventListener('pointerdown', function (e) { if (isDup(e)) return; downTime = Date.now(); beginPress(e); });
    container.addEventListener('mousedown', function (e) { if (isDup(e)) return; downTime = Date.now(); beginPress(e); });
    container.addEventListener('pointermove', function () {
      if (down && !pressing && Math.hypot(mouse.x - down.x, mouse.y - down.y) > MOVE_CANCEL) {
        clearTimeout(down.timer); down = null;
      }
    });
    window.addEventListener('pointerup', endPress);
    window.addEventListener('mouseup', function (e) { if (!isDup(e)) endPress(); });
    window.addEventListener('pointercancel', function () { endPress(); });
    container.addEventListener('dragstart', function (e) { e.preventDefault(); });
    // 点击是原生的（组级委托）：click 冒泡自哪块磁贴就切换哪块
    container.addEventListener('click', function (e) {
      const sel = container.dataset.lqtabsSel || 'button, a';
      const t = e.target && e.target.closest ? e.target.closest(sel) : null;
      const tile = t && buttons().includes(t) ? t : null;
      if (tile) pressing = false; // 点击即切换（Vue 导航），球静止态由观察器接管
    });

    // ---- 选中项跟随：Vue 切换 .on 后球自动归位 ----
    const mo = new MutationObserver(() => { wake(); });
    mo.observe(container, { subtree: true, attributes: true, attributeFilter: ['class'] });

    // ---- 渲染循环（按需）：只在弹簧运动/交互中运行，静止后完全停掉 rAF ----
    let rectCache = null;           // 磁贴局部布局矩形缓存（transform 不改布局，缓存有效）
    let lastLit = [-1, -1, -1, -1];
    let lastOpacity = null;
    function refreshRects() { rectCache = relRects(); }
    function relRectsCached() { return rectCache || (rectCache = relRects()); }
    const tileList = () => buttons();

    let rafId = null;
    function wake() {
      if (rafId == null && !reduce) { refreshRects(); rafId = requestAnimationFrame(frame); }
      else if (rafId == null && reduce) { frame(); } // 弱化动效：单次落位，不进循环
    }
    function frame() {
      const vis = !hidden(container);
      const hasActive = !!activeBtn();
      const engaged = pressing;
      const wantShow = vis && (engaged || hasActive);
      // 拖动中的球要浮到磁贴上层（否则被磁贴背景盖住看不见）
      if (box.classList.contains('orb-dragging') !== engaged) box.classList.toggle('orb-dragging', engaged);
      if (lastOpacity !== wantShow) {
        box.style.opacity = wantShow ? '1' : '0';
        lastOpacity = wantShow;
      }
      let moving = false;
      if (vis) {
        const rs = relRectsCached();
        const rest = restTarget();
        if (engaged) {
          const base = rest ? Math.max(rest.w, rest.h) : 54;
          const dia = Math.max(28, Math.min(40, base * 0.50));
          target.x = mouse.x; target.y = mouse.y;
          targetW = targetH = dia;
        } else if (hasActive && rest) {
          target.x = rest.x; target.y = rest.y;
          targetW = rest.w - 6; targetH = rest.h - 6;
        }
        if (engaged || (hasActive && rest)) {
          if (!orbW) { pos.x = target.x; pos.y = target.y; orbW = targetW; orbH = targetH; }
          vel.x += (target.x - pos.x) * 0.16; vel.y += (target.y - pos.y) * 0.16;
          vel.x *= 0.70; vel.y *= 0.70;
          pos.x += vel.x; pos.y += vel.y;
          orbW += (targetW - orbW) * 0.18; orbH += (targetH - orbH) * 0.18;
          const sp = Math.hypot(vel.x, vel.y);
          const stretch = Math.min(0.2, sp * 0.012);
          const ang = Math.atan2(vel.y, vel.x);
          const sx = 1 + stretch * Math.abs(Math.cos(ang)) - stretch * 0.5 * Math.abs(Math.sin(ang));
          const sy = 1 + stretch * Math.abs(Math.sin(ang)) - stretch * 0.5 * Math.abs(Math.cos(ang));
          const radius = Math.min(orbW, orbH) < 64 ? '999px' : (getComputedStyle(buttons()[0] || container).borderTopLeftRadius || '14px');
          pill.style.width = orbW + 'px';
          pill.style.height = orbH + 'px';
          pill.style.borderRadius = radius;
          pill.style.transform = `translate(${(pos.x - orbW / 2).toFixed(2)}px, ${(pos.y - orbH / 2).toFixed(2)}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
          box.style.width = container.offsetWidth + 'px';
          box.style.height = container.offsetHeight + 'px';

          // 邻近点亮 + 磁吸 + 按压压缩（只在值变化时写样式）
          const list = tileList();
          list.forEach((el, i) => {
            const r = rs[i];
            if (!r) return;
            const d = Math.hypot(r.x + r.w / 2 - pos.x, r.y + r.h / 2 - pos.y);
            const reach = Math.max(r.w, orbW) * 0.85;
            // 静止时只由药丸表示选中，不再给选中项叠点亮层（否则出现双描边/发虚）
            const lit = engaged ? Math.max(0, 1 - d / reach) : 0;
            const litQ = Math.round(lit * 40);            // 量化到 1/40，减少无效样式写入
            if (lastLit[i] !== litQ) {
              lastLit[i] = litQ;
              el.style.setProperty('--lit', ((litQ / 40) * (litQ / 40) * 1.15).toFixed(3));
              el.classList.toggle('orb-lit', litQ > 11);
            }
            if (engaged && lit > 0.05) {
              const dx = (pos.x - (r.x + r.w / 2)) * 0.06, dy = (pos.y - (r.y + r.h / 2)) * 0.06;
              let sc = 1 + lit * 0.04;
              if (pressing && i === pressTile) sc *= 0.94;
              el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sc.toFixed(3)})`;
            } else if (el.style.transform) {
              el.style.transform = '';
            }
          });
          // 弹簧是否仍在运动：运动则继续下一帧，静止则停掉 rAF（CPU 归零）
          moving = engaged
            || sp > 0.15
            || Math.abs(target.x - pos.x) > 0.5 || Math.abs(target.y - pos.y) > 0.5
            || Math.abs(targetW - orbW) > 0.5 || Math.abs(targetH - orbH) > 0.5;
        }
      }
      if (moving && !reduce) {
        rafId = requestAnimationFrame(frame);
      } else {
        rafId = null;                     // 完全静止：停止渲染循环
        // 停止前把弹簧残量清掉，避免下次唤醒跳变
        vel.x = 0; vel.y = 0;
        pos.x = target.x; pos.y = target.y;
        orbW = targetW; orbH = targetH;
        pill.style.transform = `translate(${(pos.x - orbW / 2).toFixed(2)}px, ${(pos.y - orbH / 2).toFixed(2)}px)`;
      }
    }

    container.__orbIdle = function(){ return rafId === null; }; // 调试：true=循环已停止
    // 唤醒源：鼠标进入/移动、按下、选中变化、尺寸变化、窗口尺寸变化
    container.addEventListener('pointerenter', function (e) { updateMouse(e); wake(); });
    container.addEventListener('pointermove', function (e) { updateMouse(e); wake(); });
    container.addEventListener('pointerdown', function (e) { updateMouse(e); wake(); });
    container.addEventListener('mousemove', function (e) { updateMouse(e); wake(); });
    const ro = new ResizeObserver(function () { rectCache = null; wake(); });
    ro.observe(container);
    window.addEventListener('resize', function () { rectCache = null; wake(); });
    document.addEventListener('DOMContentLoaded', function () { rectCache = null; wake(); });
    wake();
  }

  function scan() {
    document.querySelectorAll('[data-lqtabs]').forEach((el) => {
      if (!el.isConnected) return;
      if (!el.querySelector('.lqt-orbbox')) attach(el);
    });
  }
  scan();
  const bodyMo = new MutationObserver(scan);
  document.addEventListener('DOMContentLoaded', scan);
  bodyMo.observe(document.body, { childList: true, subtree: true });
})();
