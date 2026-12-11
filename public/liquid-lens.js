/* 液态 Tab 透镜：按住某一段时出现放大玻璃片，跟随指针拖动，松手吸附到目标项。
   只作用于横向的 data-lqtabs；竖排和侧栏悬浮球容器保持原样。 */
(function () {
  if (window.__wbLiquidLens) return;
  window.__wbLiquidLens = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const SEL = '[data-lqtabs]:not([data-lqtabs-v]):not([data-lqtabs-orb])';
  let st = null;
  let suppressUntil = 0;
  let suppressRoot = null;

  function itemSelector(container) {
    return container.dataset.lqtabsSel || 'button,a';
  }
  function buttons(container) {
    let list;
    try { list = [...container.querySelectorAll(itemSelector(container))]; }
    catch { list = [...container.querySelectorAll('button,a')]; }
    return list.filter((el) =>
      el.closest('[data-lqtabs]') === container &&
      !el.closest('.lqt-box,.lqt-lens') &&
      el.getBoundingClientRect().width > 0
    );
  }
  function labelText(btn) {
    const clone = btn.cloneNode(true);
    clone.querySelectorAll('.tabcount,.badge,.pill-count,.count').forEach((n) => n.remove());
    return String(clone.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function nearest(container, x) {
    let best = null;
    let distance = Infinity;
    const cr = container.getBoundingClientRect();
    for (const b of buttons(container)) {
      const r = b.getBoundingClientRect();
      if (r.width < 1) continue;
      const center = r.left - cr.left + r.width / 2;
      const d = Math.abs(center - x);
      if (d < distance) { distance = d; best = b; }
    }
    return best;
  }
  function ensureLens(container) {
    let lens = container.querySelector(':scope > .lqt-lens');
    if (lens && lens.dataset.settling) {
      lens.remove();
      lens = null;
    }
    if (!lens) {
      lens = document.createElement('div');
      lens.className = 'lqt-lens';
      lens.innerHTML = '<div class="lqt-lens-inner"></div><span class="lqt-lens-shine"></span><span class="lqt-lens-edge"></span>';
      container.appendChild(lens);
    }
    return lens;
  }
  // 把整条 Tab 的文字与图标按原始位置铺进透镜，再由缩放层做真实的光学放大。
  // 不在透镜里另造一个居中的按钮名，这样指针在两段之间时看到的是下方真实的字。
  function buildLensLabels(container, inner) {
    inner.innerHTML = '';
    const cr = container.getBoundingClientRect();
    for (const btn of buttons(container)) {
      const r = btn.getBoundingClientRect();
      if (r.width < 1) continue;
      const text = String(btn.textContent || '').replace(/\s+/g, ' ').trim();
      if (!text) continue;
      const cs = getComputedStyle(btn);
      const label = document.createElement('span');
      label.className = 'lqt-lens-label';
      label.style.left = (r.left - cr.left) + 'px';
      label.style.top = (r.top - cr.top) + 'px';
      label.style.width = r.width + 'px';
      label.style.height = r.height + 'px';
      label.style.fontFamily = cs.fontFamily;
      label.style.fontSize = cs.fontSize;
      label.style.fontWeight = cs.fontWeight;
      label.style.letterSpacing = cs.letterSpacing;
      label.style.color = cs.color;
      const clone = btn.cloneNode(true);
      clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      label.append(...Array.from(clone.childNodes));
      inner.appendChild(label);
    }
  }
  function releaseContainer(s) {
    if (st && st.container === s.container) return;
    s.container.classList.remove('lqt-lens-on');
    if (s.positionSet && s.container.dataset.lqtPosOwned === '1') {
      s.container.style.position = '';
      delete s.container.dataset.lqtPosOwned;
    }
  }
  function render() {
    if (!st) return;
    const s = st;
    const w = s.baseW * (1 + s.stretch);
    const h = s.baseH * (1 - s.stretch * 0.38);
    const left = s.cx - w / 2;
    const top = s.cy - h / 2;
    s.lens.style.width = w + 'px';
    s.lens.style.height = h + 'px';
    s.lens.style.left = left + 'px';
    s.lens.style.top = top + 'px';
    s.inner.style.left = (-left) + 'px';
    s.inner.style.top = (-top) + 'px';
    s.inner.style.width = s.container.clientWidth + 'px';
    s.inner.style.height = s.container.clientHeight + 'px';
    s.inner.style.transformOrigin = s.cx + 'px ' + s.cy + 'px';
    s.inner.style.transform = 'scale(' + s.sx + ',' + s.sy + ')';
  }
  function show(container, btn, e) {
    const cr = container.getBoundingClientRect();
    const r = btn.getBoundingClientRect();
    const lens = ensureLens(container);
    const inner = lens.querySelector('.lqt-lens-inner');
    let positionSet = container.dataset.lqtPosOwned === '1';
    if (!positionSet && getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
      container.dataset.lqtPosOwned = '1';
      positionSet = true;
    }
    container.classList.add('lqt-lens-on');
    buildLensLabels(container, inner);
    st = {
      container, lens, inner,
      startBtn: btn, pointerId: e.pointerId,
      startClientX: e.clientX, lastClientX: e.clientX,
      cx: r.left - cr.left + r.width / 2,
      cy: r.top - cr.top + r.height / 2,
      baseW: Math.min(220, Math.max(r.width * 2.3 + 20, 120)),
      baseH: Math.max(r.height * 1.55, 42),
      stretch: 0, sx: 1.22, sy: 1.26, moved: false, positionSet,
    };
    render();
    requestAnimationFrame(() => { if (st && st.lens) st.lens.classList.add('show'); });
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    window.addEventListener('blur', onBlur);
  }
  function detach(s) {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onCancel);
    window.removeEventListener('blur', onBlur);
    if (st === s) st = null;
  }
  function cleanup(immediate) {
    if (!st) return;
    const s = st;
    detach(s);
    s.lens.dataset.settling = '1';
    if (immediate) {
      try { s.lens.remove(); } catch {}
      releaseContainer(s);
      return;
    }
    s.lens.classList.remove('show');
    s.lens.style.transition = 'opacity .16s ease, transform .16s ease';
    s.lens.style.transform = 'scale(1.05)';
    setTimeout(() => {
      try { s.lens.remove(); } catch {}
      releaseContainer(s);
    }, 190);
  }
  // 松手时先滑到目标项并轻微回弹，再淡出，避免玻璃片停在两段之间
  function settle(s, target) {
    if (st !== s) return;
    detach(s);
    s.lens.dataset.settling = '1';
    const cr = s.container.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    const cx = r.left - cr.left + r.width / 2;
    const cy = r.top - cr.top + r.height / 2;
    const w = s.baseW;
    const h = s.baseH;
    const ease = 'cubic-bezier(.22,.9,.26,1)';
    s.lens.style.transition = 'left .24s ' + ease + ',top .24s ' + ease + ',width .24s ' + ease + ',height .24s ' + ease;
    s.lens.style.width = w + 'px';
    s.lens.style.height = h + 'px';
    s.lens.style.left = (cx - w / 2) + 'px';
    s.lens.style.top = (cy - h / 2) + 'px';
    s.inner.style.transition = 'left .24s ' + ease + ',top .24s ' + ease + ',transform-origin .24s ' + ease;
    s.inner.style.left = (-(cx - w / 2)) + 'px';
    s.inner.style.top = (-(cy - h / 2)) + 'px';
    s.inner.style.transformOrigin = cx + 'px ' + cy + 'px';
    s.inner.style.transform = 'scale(' + s.sx + ',' + s.sy + ')';
    setTimeout(() => {
      s.lens.style.transition = 'opacity .18s ease';
      s.lens.classList.remove('show');
      setTimeout(() => {
        try { s.lens.remove(); } catch {}
        releaseContainer(s);
      }, 210);
    }, 232);
  }
  function onMove(e) {
    if (!st || e.pointerId !== st.pointerId) return;
    const cr = st.container.getBoundingClientRect();
    if (!cr.width) return;
    const x = Math.max(0, Math.min(cr.width, e.clientX - cr.left));
    if (Math.abs(e.clientX - st.startClientX) > 3) st.moved = true;
    const dx = e.clientX - st.lastClientX;
    st.lastClientX = e.clientX;
    st.stretch = st.stretch * 0.55 + Math.min(0.22, Math.abs(dx) * 0.011) * 0.45;
    st.cx = x;
    render();
    if (st.moved) e.preventDefault();
  }
  function onUp(e) {
    if (!st || e.pointerId !== st.pointerId) return;
    const s = st;
    const cr = s.container.getBoundingClientRect();
    const x = Math.max(0, Math.min(cr.width, e.clientX - cr.left));
    const target = s.moved ? nearest(s.container, x) : s.startBtn;
    suppressUntil = performance.now() + 220;
    suppressRoot = s.container;
    if (s.moved && target) settle(s, target);
    else cleanup(false);
    if (target) setTimeout(() => { try { target.click(); } catch {} }, 0);
  }
  function onBlur() {
    cleanup(true);
  }
  function onCancel(e) {
    if (st && e.pointerId === st.pointerId) cleanup(true);
  }

  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const container = e.target.closest && e.target.closest(SEL);
    if (!container) return;
    let btn;
    try { btn = e.target.closest(itemSelector(container)); } catch { return; }
    if (!btn || btn.closest('[data-lqtabs]') !== container) return;
    if (btn.closest('.lqt-box,.lqt-lens') || !labelText(btn)) return;
    if (container.getBoundingClientRect().width < 2) return;
    if (st) cleanup(true);
    e.preventDefault();
    show(container, btn, e);
  }, true);

  // 拖动结束后浏览器可能还在原按钮上补发 click，拦掉它，避免选错
  document.addEventListener('click', (e) => {
    if (!e.isTrusted || performance.now() >= suppressUntil) return;
    if (suppressRoot && suppressRoot.contains(e.target)) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
})();
