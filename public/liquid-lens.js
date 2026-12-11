/* 液态 Tab 透镜：按住某一段时出现放大玻璃片，跟随指针拖动，松手吸附到目标项。
   只作用于横向的 data-lqtabs；竖排和侧栏悬浮球容器保持原样。 */
(function () {
  if (window.__wbLiquidLens) return;
  window.__wbLiquidLens = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 横向 Tab、竖排项目列表、侧栏 2×2 工作区磁贴都走同一套透镜
  const SEL = '[data-lqtabs]';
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
  function nearest(container, x, y) {
    const vertical = container.hasAttribute('data-lqtabs-v');
    const grid = container.hasAttribute('data-lqtabs-orb');
    let best = null;
    let distance = Infinity;
    const cr = container.getBoundingClientRect();
    for (const b of buttons(container)) {
      const r = b.getBoundingClientRect();
      if (r.width < 1) continue;
      const cx = r.left - cr.left + r.width / 2;
      const cy = r.top - cr.top + r.height / 2;
      const d = grid ? Math.hypot(cx - x, cy - y) : (vertical ? Math.abs(cy - y) : Math.abs(cx - x));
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
  // 按原始坐标铺开整条 Tab，再由 inner 统一放大 1.25；镜头宽度=当前 Tab 宽度*1.25，
  // 因此镜片里主要只看到当前标签本身，不会被误认为另加了一个按钮名。
  function buildLensLabels(container, inner) {
    inner.innerHTML = '';
    const cr = container.getBoundingClientRect();
    for (const btn of buttons(container)) {
      const r = btn.getBoundingClientRect();
      if (r.width < 1) continue;
      const text = String(btn.textContent || '').replace(/s+/g, ' ').trim();
      if (!text) continue;
      const cs = getComputedStyle(btn);
      const label = document.createElement('span');
      label.className = 'lqt-lens-label' + (container.hasAttribute('data-lqtabs-orb') ? ' lqt-lens-label-tile' : '');
      label.style.left = (r.left - cr.left) + 'px';
      label.style.top = (r.top - cr.top) + 'px';
      label.style.width = r.width + 'px';
      label.style.height = r.height + 'px';
      label.style.fontFamily = cs.fontFamily;
      label.style.fontSize = cs.fontSize;
      label.style.fontWeight = cs.fontWeight;
      label.style.letterSpacing = cs.letterSpacing;
      label.style.color = cs.color;
      const tile = container.hasAttribute('data-lqtabs-orb');
      const list = container.classList.contains('b-groupitems') || container.classList.contains('mc-rail');
      label.style.alignItems = 'center';
      label.style.justifyContent = list ? 'flex-start' : 'center';
      label.style.flexDirection = tile ? 'column' : 'row';
      label.style.textAlign = list ? 'left' : 'center';
      label.style.gap = cs.gap;
      label.style.padding = cs.padding;
      label.style.boxSizing = 'border-box';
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
    const cr = s.container.getBoundingClientRect();
    const btn = nearest(s.container, s.pointerX == null ? s.cx : s.pointerX, s.pointerY == null ? s.cy : s.pointerY) || s.startBtn;
    const r = btn.getBoundingClientRect();
    // 镜头中心吸附到最近 Tab 的中心，避免停在两段之间时把两边的字各切一半
    s.cx = r.left - cr.left + r.width / 2;
    s.cy = r.top - cr.top + r.height / 2;
    const w = Math.min(Math.max(24, r.width * 1.25), Math.max(24, cr.width - 2));
    const h = Math.max(24, r.height * 1.25);
    s.baseW = w;
    s.baseH = h;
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
    s.inner.style.transformOrigin = (s.cx) + 'px ' + (s.cy) + 'px';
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
      pointerX: r.left - cr.left + r.width / 2,
      pointerY: r.top - cr.top + r.height / 2,
      cx: r.left - cr.left + r.width / 2,
      cy: r.top - cr.top + r.height / 2,
      baseW: Math.max(24, r.width * 1.25),
      baseH: Math.max(24, r.height * 1.25),
      stretch: 0, sx: 1.25, sy: 1.25, moved: false, positionSet,
    };
    render();
    requestAnimationFrame(() => {
      if (!st || !st.lens) return;
      st.lens.style.transition = 'opacity .12s ease,left .16s cubic-bezier(.22,.9,.28,1),top .16s cubic-bezier(.22,.9,.28,1),width .16s cubic-bezier(.22,.9,.28,1),height .16s cubic-bezier(.22,.9,.28,1)';
      st.lens.classList.add('show');
    });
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
    const w = Math.min(Math.max(24, r.width * 1.25), Math.max(24, cr.width - 2));
    const h = Math.max(24, r.height * 1.25);
    s.baseW = w;
    s.baseH = h;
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
    st.pointerX = x;
    st.pointerY = Math.max(0, Math.min(cr.height, e.clientY - cr.top));
    render();
    if (st.moved) e.preventDefault();
  }
  function onUp(e) {
    if (!st || e.pointerId !== st.pointerId) return;
    const s = st;
    const cr = s.container.getBoundingClientRect();
    const x = Math.max(0, Math.min(cr.width, e.clientX - cr.left));
    const y = Math.max(0, Math.min(cr.height, e.clientY - cr.top));
    const target = s.moved ? nearest(s.container, x, y) : s.startBtn;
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
