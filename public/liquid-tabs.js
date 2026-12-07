/* 液态玻璃 Tab 指示器：为带 data-lqtabs 的 Tab 容器自动生成滑动玻璃药丸。
   竖排容器加 data-lqtabs-v。自动跟随 Vue class 切换，支持多标签页/隐藏容器/缩放。 */
(function () {
  if (window.__wbLiquidTabs) return;
  window.__wbLiquidTabs = true;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const registry = new Map();
  const tf = (x, y, sx, sy) => `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;

  function relRect(el, container) {
    const r = el.getBoundingClientRect(), cr = container.getBoundingClientRect();
    return { x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height };
  }
  const hidden = (container) => container.getBoundingClientRect().width === 0;

  function attach(container) {
    // 悬浮球容器（data-lqtabs-orb）：指示器由 liquid-orb.js 接管，这里不建药丸
    if (container.hasAttribute('data-lqtabs-orb')) return;
    const vertical = container.hasAttribute('data-lqtabs-v');
    const sel = container.dataset.lqtabsSel || 'button, a';
    const box = document.createElement('div');
    box.className = 'lqt-box';
    box.innerHTML = '<span class="lqt-ghost"></span><span class="lqt-pill"><span class="lqt-sheen"></span></span>';
    container.insertBefore(box, container.firstChild);

    const st = {
      container, vertical, box,
      ghost: box.querySelector('.lqt-ghost'),
      pill: box.querySelector('.lqt-pill'),
      mo: null, ro: null, lastActive: null, last: null, hidden: hidden(container),
    };

    const buttons = () => [...container.querySelectorAll(sel)].filter((el) => !el.closest('.lqt-box'));
    const activeBtn = () => buttons().find((b) => b.classList.contains('on')) || null;

    function measure(btn) {
      const m = relRect(btn, container);
      const r = getComputedStyle(btn).borderTopLeftRadius;
      st.pill.style.borderRadius = r;
      st.ghost.style.borderRadius = r;
      return m;
    }
    function place(el, m) {
      el.style.width = m.w + 'px';
      el.style.height = m.h + 'px';
      el.style.transform = tf(m.x, m.y, 1, 1);
      el._m = m;
    }
    function apply(animate) {
      const a = activeBtn();
      if (!a || hidden(container)) { st.box.style.opacity = '0'; return; }
      st.box.style.opacity = '1';
      const to = measure(a);
      const from = st.last;
      if (!animate || reduce || hidden(container) || !from) {
        place(st.pill, to); place(st.ghost, to);
      } else {
        const dx = to.x - from.x, dy = to.y - from.y;
        const kx = from.w / to.w || 1, ky = from.h / to.h || 1;
        st.pill.style.width = to.w + 'px';
        st.pill.style.height = to.h + 'px';
        st.box.classList.add('moving');
        const anim = st.pill.animate([
          { transform: tf(from.x, from.y, kx, ky) },
          { transform: tf(from.x + dx * .5, from.y + dy * .5, Math.max(1.05, (kx + 1) * .58), Math.max(.93, (ky + 1) * .56)), offset: .52 },
          { transform: tf(to.x, to.y, 1, 1) },
        ], { duration: 560, easing: 'cubic-bezier(.3,.7,.3,1.05)', fill: 'both' });
        anim.onfinish = () => {
          place(st.pill, to);
          st.box.classList.remove('moving');
          st.last = to;
        };
      }
      place(st.ghost, to);
      st.last = to;
    }

    st.apply = apply;
    st.buttons = buttons;
    st.activeBtn = activeBtn;

    // Vue 状态切换 → class 变化；v-for 重渲染 → 结构变化。内部 lqt 元素的变更直接忽略。
    const mo = new MutationObserver((muts) => {
      let structural = false, classChange = false, internal = false;
      for (const m of muts) {
        if (m.target.closest && m.target.closest('.lqt-box')) { internal = true; continue; }
        if (m.type === 'childList') structural = true;
        if (m.type === 'attributes') classChange = true;
      }
      if (internal && !structural && !classChange) return;
      if (structural) {
        buttons().forEach((b) => b.classList.add('lqt-btn'));
        const a = activeBtn();
        if (a !== st.lastActive) { st.lastActive = a; apply(true); }
        else apply(false);
        return;
      }
      const a = activeBtn();
      if (a !== st.lastActive) {
        st.lastActive = a;
        apply(true);
      } else {
        apply(false);
      }
    });
    st.mo = mo;
    buttons().forEach((b) => b.classList.add('lqt-btn'));
    st.lastActive = activeBtn();
    mo.observe(container, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });

    // 悬停玻璃幻影预览
    container.addEventListener('mouseover', (e) => {
      const b = e.target.closest('button,a');
      if (!b || !container.contains(b) || b.classList.contains('on')) { st.ghost.style.opacity = '0'; return; }
      const m = measure(b);
      place(st.ghost, m);
      st.ghost.style.opacity = '1';
    });
    container.addEventListener('mouseleave', () => { st.ghost.style.opacity = '0'; });

    // 容器显示/隐藏、尺寸变化 → 重新定位
    st.ro = new ResizeObserver(() => {
      st.hidden = hidden(container);
      apply(false);
    });
    st.ro.observe(container);

    // 供 scan() 的「视图回归重建」路径使用（原先缺失导致 buttons_retag 抛错、整个扫描中断）
    st.buttons = buttons;
    st.activeBtn = activeBtn;
    st.apply = apply;
    registry.set(container, st);
    apply(false);
  }

  function scan() {
    document.querySelectorAll('[data-lqtabs]').forEach((el) => {
      try { scanOne(el); } catch (e) { window.__lqtErr = (e && (e.stack || e.message)) || String(e); }
    });
  }
  function scanOne(el) {
    {
      
      if (!el.isConnected) { registry.delete(el); return; }
      if (registry.has(el)) {
        const st = registry.get(el);
        // 视图 v-if 切走后 pillbox 随容器被移除，回来时重建
        if (!el.querySelector('.lqt-box')) {
          el.insertBefore(st.box, el.firstChild);
          buttons_retag(st);
          st.apply(false);
        }
        return;
      }
      attach(el);
    }
  }
  function buttons_retag(st) {
    st.buttons().forEach((b) => b.classList.add('lqt-btn'));
    st.lastActive = st.activeBtn();
  }

  const mo = new MutationObserver(() => { requestAnimationFrame(scan); });
  mo.observe(document.body, { subtree: true, childList: true });
  try { scan(); } catch (e) { window.__lqtErr = (e && (e.stack || e.message)) || String(e); }
  window.addEventListener('resize', () => {
    for (const st of registry.values()) if (!st.hidden) st.apply(false);
  });
})();
