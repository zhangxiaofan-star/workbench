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
  function ensureLabel(inner) {
    let label = inner.querySelector('.lqt-lens-label');
    if (!label) {
      label = document.createElement('span');
      label.className = 'lqt-lens-label';
      inner.appendChild(label);
    }
    return label;
  }
  function releaseContainer(s) {
    if (st && st.container === s.container) return;
    s.container.classList.remove('lqt-lens-on');
    if (s.positionSet && s.container.dataset.lqtPosOwned === '1') {
      s.container.style.position = '';
      delete s.container.dataset.lqtPosOwned;
    }
  }
  // 只放大指针最近的那一段，避免窄 Tab 里出现被裁掉一半的文字
  function syncLabel(s, btn) {
    if (!btn) return;
    if (s.labelBtn !== btn) {
      s.labelBtn = btn;
      const cs = getComputedStyle(btn);
      const label = s.labelEl;
      const weight = parseInt(cs.fontWeight, 10);
      label.textContent = labelText(btn);
      label.style.fontFamily = cs.fontFamily;
      label.style.fontSize = ((parseFloat(cs.fontSize) || 13) * 1.18) + 'px';
      label.style.fontWeight = String(Number.isFinite(weight) ? Math.max(600, weight) : 600);
      label.style.letterSpacing = cs.letterSpacing;
    }
    const r = btn.getBoundingClientRect();
    const w = s.baseW * (1 + s.stretch);
    const h = s.baseH * (1 - s.stretch * 0.38);
    const lw = Math.max(r.width * 1.2, 34);
    const lh = Math.max(r.height * 1.08, 24);
    // 以透镜中心为基准保留一点视差，但文字始终完整落在玻璃片里
    const center = s.cx + ((r.left - s.crLeft + r.width / 2) - s.cx) * 0.16;
    s.labelEl.style.width = lw + 'px';
    s.labelEl.style.height = lh + 'px';
    s.labelEl.style.left = (w / 2 + center - s.cx - lw / 2) + 'px';
    s.labelEl.style.top = ((h - lh) / 2) + 'px';
    s.labelEl.style.transform = 'scaleX(' + (1 + s.stretch * 0.2) + ') scaleY(' + (1 - s.stretch * 0.3) + ')';
  }
  function render() {
    if (!st) return;
    const s = st;
    const w = s.baseW * (1 + s.stretch);
    const h = s.baseH * (1 - s.stretch * 0.38);
    s.lens.style.width = w + 'px';
    s.lens.style.height = h + 'px';
    s.lens.style.left = (s.cx - w / 2) + 'px';
    s.lens.style.top = (s.cy - h / 2) + 'px';
    s.crLeft = s.container.getBoundingClientRect().left;
    const btn = nearest(s.container, s.cx);
    syncLabel(s, btn || s.startBtn);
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
    st = {
      container, lens, inner, labelEl: ensureLabel(inner), labelBtn: null,
      startBtn: btn, pointerId: e.pointerId,
      startClientX: e.clientX, lastClientX: e.clientX, crLeft: cr.left,
      cx: r.left - cr.left + r.width / 2,
      cy: r.top - cr.top + r.height / 2,
      baseW: Math.max(r.width * 1.28 + 28, 86),
      baseH: Math.max(r.height * 1.55, 42),
      stretch: 0, moved: false, positionSet,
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
    s.labelEl.style.transition = 'left .24s ' + ease + ',top .24s ' + ease;
    s.crLeft = cr.left;
    syncLabel(s, target);
    const lw = s.labelEl.offsetWidth;
    const lh = s.labelEl.offsetHeight;
    s.labelEl.style.left = ((w - lw) / 2) + 'px';
    s.labelEl.style.top = ((h - lh) / 2) + 'px';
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
