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

/* MLShade(svg): plain shading for SVG figures (a darker edge, the colour, a soft highlight).
 *   shape(d, colour, parent, attrs)  a filled part;  tube(d, width, colour, parent)  a round vessel or duct;
 *   fill(colour) / band(colour)      gradients for other elements (rounded, or across a horizontal cylinder). */
(function () {
  const NS = 'http://www.w3.org/2000/svg'; let uid = 0;
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const q = rgb(b); return '#' + rgb(a).map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  window.MLShade = function (svg) {
    const defs = el('defs', {}, svg), made = {};
    const grad = (kind, col, attrs, stops) => { const key = kind + col; if (!made[key]) { made[key] = 'mls' + (++uid); const g = el(kind === 'f' ? 'radialGradient' : 'linearGradient', Object.assign({ id: made[key] }, attrs), defs); stops.forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, g)); } return 'url(#' + made[key] + ')'; };
    const fill = (c) => grad('f', c, { cx: '36%', cy: '30%', r: '82%' }, [[0, mix(c, '#ffffff', 0.38)], [0.5, c], [1, mix(c, '#000000', 0.36)]]);
    const band = (c) => grad('b', c, { x1: 0, x2: 0, y1: 0, y2: 1 }, [[0, mix(c, '#000000', 0.3)], [0.3, mix(c, '#ffffff', 0.32)], [0.6, c], [1, mix(c, '#000000', 0.42)]]);
    return {
      fill, band,
      shape: (d, c, p, a) => el('path', Object.assign({ d, fill: fill(c), stroke: mix(c, '#000000', 0.5), 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, a || {}), p || svg),
      tube: (d, w, c, p) => { const g = el('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p || svg); [[w, mix(c, '#000000', 0.5)], [w * 0.76, c], [w * 0.38, mix(c, '#ffffff', 0.18)]].forEach(([lw, s]) => el('path', { d, stroke: s, 'stroke-width': lw }, g)); el('path', { d, stroke: '#ffffff', 'stroke-opacity': 0.36, 'stroke-width': Math.max(0.5, w * 0.12), transform: 'translate(' + -w * 0.14 + ',' + -w * 0.14 + ')' }, g); return g; },
    };
  };
  window.MLShade.mix = mix;
})();
