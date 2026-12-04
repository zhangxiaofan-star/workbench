(function () {
  if (window.__wbLiquidUI) return;
  window.__wbLiquidUI = true;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine) return;

  // 磁吸只用于独立的按钮/标签类控件；表格与下拉容器内一律不启用
  // （行内小控件多，且 translate 后 getBoundingClientRect 反馈循环会造成抖动）
  const SELECTOR = '.btn, .b-tile, .iconbtn, .profile-tab, .admin-tab, .mc-cat, .msg-tab, .notif-viewall, .detail-anchornav button, .uiselect-option, .uicombo-option, .assignee-chip, .assignpick, .amitem, .b-pill, .b-ghead, .pitem, .nitem, .sched-pickrow, .sched-personoption';
  const SKIP = '.nb-card, .notif-card, .assignmenu, .mc-detail, .ticket-table, .minitable, .audittable, .sched-listtable, .ticketrows, [data-lqtabs]';
  let active = null;
  let baseRect = null;

  function reset(el) {
    if (!el) return;
    const current = el.style.translate || '0 0';
    if (reduced) {
      el.style.translate = '';
      el.classList.remove('mag-active');
      return;
    }
    const anim = el.animate(
      [{ translate: current }, { translate: '0 0' }],
      { duration: 460, easing: 'cubic-bezier(.22,1,.36,1)' }
    );
    anim.onfinish = () => {
      el.style.translate = '';
      el.classList.remove('mag-active');
    };
    anim.oncancel = () => {
      el.style.translate = '';
      el.classList.remove('mag-active');
    };
  }

  // 光标是否仍在元素进入时的基准区域内（外扩 6px 容差）
  function withinBase(e) {
    if (!baseRect) return false;
    return e.clientX >= baseRect.left - 6 && e.clientX <= baseRect.right + 6 &&
           e.clientY >= baseRect.top - 6 && e.clientY <= baseRect.bottom + 6;
  }

  document.addEventListener('pointermove', (e) => {
    // 已激活元素：只要光标还在基准区域内就持续跟随，移出基准区域才重置。
    // 位移用进入时冻结的 rect 计算，避免「移动 → rect 变化 → 再移动」的反馈循环抖动。
    if (active && !withinBase(e)) {
      reset(active);
      active = null;
      baseRect = null;
    }
    if (!active) {
      const el = e.target.closest ? e.target.closest(SELECTOR) : null;
      if (!el || el.disabled || el.closest(SKIP)) return;
      active = el;
      baseRect = el.getBoundingClientRect();
    }
    const r = baseRect;
    if (!r || !r.width || !r.height) return;
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    let max = 3.5;
    if (active.classList.contains('b-tile')) max = 6;
    else if (active.matches('.mc-row, .uiselect-option, .uicombo-option, .notif-x, .mc-x, .sched-pickrow, .sched-personoption')) max = 2;
    const x = Math.max(-max, Math.min(max, dx * 0.14));
    const y = Math.max(-max, Math.min(max, dy * 0.14));
    active.style.translate = x.toFixed(2) + 'px ' + y.toFixed(2) + 'px';
    active.classList.add('mag-active');
  }, { passive: true });

  window.addEventListener('scroll', () => {
    if (active) {
      reset(active);
      active = null;
      baseRect = null;
    }
  }, { passive: true, capture: true });

  // Cursor-following specular highlight on the stable glass surfaces.
  const SURFACE = '.topbar.glass, .b-sidebar.glass, .profile-tabs.glass, .admin-dock.glass, .mc-shell.glass';
  document.addEventListener('pointermove', (e) => {
    const surface = e.target.closest ? e.target.closest(SURFACE) : null;
    if (!surface) return;
    const r = surface.getBoundingClientRect();
    surface.style.setProperty('--lgx', (e.clientX - r.left) + 'px');
    surface.style.setProperty('--lgy', (e.clientY - r.top) + 'px');
  }, { passive: true });
})();
