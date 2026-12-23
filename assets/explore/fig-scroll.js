/* MLFigScroll(svg, minWidth): keeps a labelled figure readable on phones. On a small screen the figure stops shrinking at
 * minWidth and slides sideways inside its own box, with a one-line hint. Returns { show(x0, x1) } which brings the part of
 * the figure between those viewBox x values into view (does nothing when the whole figure fits). Load before the figure module. */
(function () {
  window.MLFigScroll = function (svg, minWidth) {
    const af = /^af/i.test(document.documentElement.lang || '');
    const box = document.createElement('div'), hint = document.createElement('div');
    // width:0 + min-width:100% stops the wide figure from stretching a grid or flex parent
    box.style.cssText = 'overflow-x:auto;width:0;min-width:100%;-webkit-overflow-scrolling:touch;border-radius:10px';
    hint.style.cssText = 'display:none;margin-top:6px;font-size:12px;opacity:.75';
    hint.textContent = af ? '← Swiep sywaarts om die hele prent te sien →' : '← Swipe sideways to see the whole picture →';
    svg.parentNode.insertBefore(box, svg);
    box.appendChild(svg);
    box.parentNode.insertBefore(hint, box.nextSibling);
    let target = null;
    const aim = () => {
      if (!target || !box.clientWidth) return; // hidden tab: the observer calls again once it is visible
      const k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      box.scrollLeft = Math.max(0, (target[0] + target[1]) / 2 * k - box.clientWidth / 2);
      target = null;
    };
    const fit = () => {
      svg.style.minWidth = window.innerWidth < 700 ? minWidth + 'px' : '';
      const over = box.scrollWidth > box.clientWidth + 1;
      hint.style.display = over ? 'block' : 'none';
      if (over) box.tabIndex = 0; else box.removeAttribute('tabindex');
      aim();
    };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box);
    requestAnimationFrame(fit);
    return { show: (x0, x1) => { target = [x0, x1]; requestAnimationFrame(aim); } };
  };
})();
