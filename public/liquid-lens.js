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
  function nearestItem(s, x, y) {
    const vertical = s.container.hasAttribute('data-lqtabs-v');
    const grid = s.container.hasAttribute('data-lqtabs-orb');
    let best = null;
    let distance = Infinity;
    for (const it of s.items || []) {
      const dx = it.cx - x;
      const dy = it.cy - y;
      const d = grid ? Math.hypot(dx, dy) : (vertical ? Math.abs(dy) : Math.abs(dx));
      if (d < distance) { distance = d; best = it; }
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
  function buildLensLabels(container, inner, items) {
    inner.innerHTML = '';
    for (const it of items) {
      const btn = it.btn;
      const r = it;
      if (r.w < 1) continue;
      const text = String(btn.textContent || '').replace(/s+/g, ' ').trim();
      if (!text) continue;
      const cs = getComputedStyle(btn);
      const label = document.createElement('span');
      label.className = 'lqt-lens-label' + (container.hasAttribute('data-lqtabs-orb') ? ' lqt-lens-label-tile' : '');
      label.style.left = r.left + 'px';
      label.style.top = r.top + 'px';
      label.style.width = r.w + 'px';
      label.style.height = r.h + 'px';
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
  function render(force) {
    if (!st) return;
    const s = st;
    const it = nearestItem(s, s.pointerX, s.pointerY) || s.items[0];
    if (!it) return;
    const vertical = s.container.hasAttribute('data-lqtabs-v');
    const grid = s.container.hasAttribute('data-lqtabs-orb');
    const w = Math.min(Math.max(24, it.w * 1.25), Math.max(24, s.cw - 2));
    const h = Math.max(24, it.h * 1.25);
    // 位置连续跟手；尺寸取最近项×1.25。横排只跟 x、竖排只跟 y、磁贴跟 xy。
    const px = Math.max(0, Math.min(s.cw, s.pointerX));
    const py = Math.max(0, Math.min(s.ch, s.pointerY));
    // 跟手的同时带一点磁吸，靠近标签中心，滑动更顺也少露半截字
    const pull = 0.26;
    s.cx = grid ? px + (it.cx - px) * pull : (vertical ? it.cx : px + (it.cx - px) * pull);
    s.cy = grid ? py + (it.cy - py) * pull : (vertical ? py + (it.cy - py) * pull : it.cy);
    const sizeChanged = s.activeItem !== it || s.baseW !== w || s.baseH !== h;
    s.activeItem = it;
    s.baseW = w;
    s.baseH = h;
    const left = s.cx - w / 2;
    const top = s.cy - h / 2;
    if (sizeChanged) {
      s.lens.style.width = w + 'px';
      s.lens.style.height = h + 'px';
    }
    s.left = left;
    s.top = top;
    // 只写 transform，避免每帧触发布局；inner 反向平移保持下方内容坐标不动
    s.lens.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
    if (force) {
      s.inner.style.width = s.cw + 'px';
      s.inner.style.height = s.ch + 'px';
      s.inner.style.transformOrigin = '0 0';
    }
    s.inner.style.transform = 'translate3d(' + (w / 2 - s.sx * s.cx) + 'px,' + (h / 2 - s.sy * s.cy) + 'px,0) scale(' + s.sx + ',' + s.sy + ')';
  }
  function show(container, btn, e) {
    const cr = container.getBoundingClientRect();
    const lens = ensureLens(container);
    const inner = lens.querySelector('.lqt-lens-inner');
    let positionSet = container.dataset.lqtPosOwned === '1';
    if (!positionSet && getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
      container.dataset.lqtPosOwned = '1';
      positionSet = true;
    }
    // 每次手势只量一次布局，之后全部用缓存，pointermove 不再触发布局查询
    const items = buttons(container).map((b) => {
      const r = b.getBoundingClientRect();
      return {
        btn: b,
        left: r.left - cr.left, top: r.top - cr.top,
        w: r.width, h: r.height,
        cx: r.left - cr.left + r.width / 2,
        cy: r.top - cr.top + r.height / 2,
      };
    }).filter((it) => it.w > 0);
    const start = items.find((it) => it.btn === btn) || items[0];
    if (!start) return;
    container.classList.add('lqt-lens-on');
    buildLensLabels(container, inner, items);
    st = {
      container, lens, inner, items, activeItem: null,
      startBtn: btn, pointerId: e.pointerId,
      startClientX: e.clientX, lastClientX: e.clientX,
      pointerX: start.cx, pointerY: start.cy,
      cx: start.cx, cy: start.cy,
      baseW: Math.min(Math.max(24, start.w * 1.25), Math.max(24, cr.width - 2)),
      baseH: Math.max(24, start.h * 1.25),
      crLeft: cr.left, crTop: cr.top, cw: cr.width, ch: cr.height,
      raf: 0, sx: 1.25, sy: 1.25, moved: false, positionSet,
    };
    render(true);
    requestAnimationFrame(() => {
      if (st && st.lens) st.lens.classList.add('show');
    });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    window.addEventListener('blur', onBlur);
  }
  function detach(s) {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onCancel);
    window.removeEventListener('blur', onBlur);
    if (s.raf) { cancelAnimationFrame(s.raf); s.raf = 0; }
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
    s.lens.style.transform = 'translate3d(' + (s.left || 0) + 'px,' + (s.top || 0) + 'px,0) scale(1.05)';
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
    const left = cx - w / 2;
    const top = cy - h / 2;
    s.left = left;
    s.top = top;
    s.lens.style.transition = 'transform .24s ' + ease + ',width .24s ' + ease + ',height .24s ' + ease;
    s.lens.style.width = w + 'px';
    s.lens.style.height = h + 'px';
    s.lens.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
    s.inner.style.transition = 'transform .24s ' + ease;
    s.inner.style.transform = 'translate3d(' + (w / 2 - s.sx * cx) + 'px,' + (h / 2 - s.sy * cy) + 'px,0) scale(' + s.sx + ',' + s.sy + ')';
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
    if (Math.abs(e.clientX - st.startClientX) > 3) st.moved = true;
    st.pointerX = Math.max(0, Math.min(st.cw, e.clientX - st.crLeft));
    st.pointerY = Math.max(0, Math.min(st.ch, e.clientY - st.crTop));
    // 合并到每帧一次；绝大多数 move 在同一个项内，render 会直接返回
    if (!st.raf) {
      st.raf = requestAnimationFrame(() => {
        if (!st) return;
        st.raf = 0;
        render(false);
      });
    }
  }
  function onUp(e) {
    if (!st || e.pointerId !== st.pointerId) return;
    const s = st;
    const x = Math.max(0, Math.min(s.cw, e.clientX - s.crLeft));
    const y = Math.max(0, Math.min(s.ch, e.clientY - s.crTop));
    const hit = s.moved ? nearestItem(s, x, y) : null;
    const target = hit ? hit.btn : s.startBtn;
    suppressUntil = performance.now() + 220;
    suppressRoot = s.container;
    if (s.moved && hit) settle(s, target);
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
