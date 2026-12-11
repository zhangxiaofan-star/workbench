/* Liquid component behaviours for the Vue app.
   Pointer-driven light on buttons, held cards, filled inputs and page sweeps.
   No layout or form semantics are changed here. */
(function () {
  if (window.__wbLiquidComponents) return;
  window.__wbLiquidComponents = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const BUTTON_SEL = '.btn,.iconbtn,.sd-save,.sd-cancel,.batchbtn,.pno';
  const CARD_SEL = '.stat,.tplcard,.todo-item,.wl-cell.filled,.sd-workrow.wl-workcard';
  const held = new Set();

  function buttonOf(target) {
    return target && target.closest ? target.closest(BUTTON_SEL) : null;
  }

  let hoverEl = null, hoverX = 0, hoverY = 0, hoverRaf = 0;
  document.addEventListener('pointermove', (e) => {
    const el = buttonOf(e.target);
    hoverEl = el;
    if (!el) return;
    hoverX = e.clientX;
    hoverY = e.clientY;
    if (hoverRaf) return;
    hoverRaf = requestAnimationFrame(() => {
      hoverRaf = 0;
      const target = hoverEl;
      if (!target) return;
      const r = target.getBoundingClientRect();
      if (!r.width || !r.height) return;
      target.style.setProperty('--lg-mx', ((hoverX - r.left) / r.width * 100).toFixed(1) + '%');
      target.style.setProperty('--lg-my', ((hoverY - r.top) / r.height * 100).toFixed(1) + '%');
    });
  }, { passive: true });

  document.addEventListener('pointerdown', (e) => {
    const el = buttonOf(e.target);
    if (el) { el.classList.add('lg-pressing'); held.add(el); }
    const card = e.target && e.target.closest ? e.target.closest(CARD_SEL) : null;
    if (card) { card.classList.add('lg-held'); held.add(card); }
  }, true);

  function releaseAll() {
    for (const el of held) el.classList.remove('lg-pressing', 'lg-held');
    held.clear();
  }
  window.addEventListener('pointerup', releaseAll, true);
  window.addEventListener('pointercancel', releaseAll, true);
  window.addEventListener('blur', releaseAll);

  function syncField(el) {
    if (!el || !el.matches) return;
    if (!el.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),textarea')) return;
    el.classList.toggle('lg-filled', String(el.value == null ? '' : el.value).length > 0);
  }
  function syncAllFields(root) {
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll('input,textarea').forEach(syncField);
  }
  document.addEventListener('input', (e) => syncField(e.target), true);
  document.addEventListener('change', (e) => syncField(e.target), true);
  document.addEventListener('focusin', (e) => syncField(e.target), true);
  document.addEventListener('focusout', (e) => syncField(e.target), true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => syncAllFields(document), { once: true });
  } else {
    syncAllFields(document);
  }

  // Sweep when the active screen or its title changes (reference sweepPage).
  let sweepEl = null;
  let lastKey = '';
  let sweepTimer = 0;
  function currentKey() {
    const screen = document.querySelector('.screen.on');
    if (!screen) return '';
    const title = screen.querySelector('.ptitle');
    return (screen.className || '') + '|' + (title ? title.textContent.trim() : '');
  }
  function sweep() {
    if (reduce) return;
    if (!sweepEl) {
      sweepEl = document.createElement('div');
      sweepEl.className = 'lg-sweep';
      sweepEl.setAttribute('aria-hidden', 'true');
      document.body.appendChild(sweepEl);
    }
    clearTimeout(sweepTimer);
    sweepEl.classList.remove('run');
    void sweepEl.offsetWidth;
    sweepEl.classList.add('run');
    sweepTimer = setTimeout(() => { if (sweepEl) sweepEl.classList.remove('run'); }, 700);
  }
  function watchScreens() {
    const app = document.getElementById('app');
    if (!app) return;
    lastKey = currentKey();
    const mo = new MutationObserver(() => {
      const key = currentKey();
      if (key && key !== lastKey) {
        lastKey = key;
        sweep();
      }
    });
    mo.observe(app, { subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', watchScreens, { once: true });
  } else {
    watchScreens();
  }
})();
