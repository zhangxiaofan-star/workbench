(function () {
  if (window.__wbLiquidUI) return;
  window.__wbLiquidUI = true;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine) return;

  const SELECTOR = '.btn, .b-tile, .iconbtn, .profile-tab, .admin-tab, .mc-cat, .msg-tab, .notif-viewall, .detail-anchornav button, .uiselect-trigger, .uiselect-option, .uicombo-box, .uicombo-toggle, .uicombo-option, .uicombo-free, .assignee-chip, .assignpick, .amitem, .b-pill, .b-ghead, .pitem, .nitem, .linkbtn, .pno, .qclear, .mc-row, .folder-link, .issue-image, .gimg, .notif-x, .mc-x, .rowclick, .sched-pickrow, .sched-personoption, .sched-bar, .sched-task, .rowsel, .drawer-close, .drawer-thumb, .drawer-mainimg, .issue-imagedel, .issue-addimg, .drawer-assignbtn, .gdel';
  const SKIP = '.nb-card, .notif-card, .assignmenu, .mc-detail';
  let active = null;

  function reset(el) {
    if (!el) return;
    const current = el.style.translate || '0 0';
    if (reduced) {
      el.style.translate = '';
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

  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest ? e.target.closest(SELECTOR) : null;
    if (!el || el.disabled || el.closest(SKIP)) {
      if (active) {
        reset(active);
        active = null;
      }
      return;
    }
    if (active && active !== el) {
      reset(active);
      active = null;
    }
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    let max = 3.5;
    if (el.classList.contains('b-tile')) max = 6;
    else if (el.matches('.mc-row, .rowsel, .issue-image, .gimg, .uiselect-option, .uicombo-option, .linkbtn, .pno, .qclear, .notif-x, .mc-x, .sched-pickrow, .sched-personoption, .drawer-close, .drawer-thumb, .issue-imagedel')) max = 2;
    const x = Math.max(-max, Math.min(max, dx * 0.14));
    const y = Math.max(-max, Math.min(max, dy * 0.14));
    el.style.translate = x.toFixed(2) + 'px ' + y.toFixed(2) + 'px';
    el.classList.add('mag-active');
    active = el;
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    const el = e.target.closest ? e.target.closest(SELECTOR) : null;
    if (!el) return;
    if (e.relatedTarget && el.contains(e.relatedTarget)) return;
    if (active === el) active = null;
    reset(el);
  }, true);

  window.addEventListener('scroll', () => {
    if (active) {
      reset(active);
      active = null;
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
