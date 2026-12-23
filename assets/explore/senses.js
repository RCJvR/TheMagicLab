/* The Magic Lab — the human eye (horizontal section, light enters from the left) and ear (vertical section,
 * outer ear on the left), labelled the way exam papers show them.
 * Usage: const fig = MLSense.mount(el, { organ: 'eye' | 'ear', onPick: id => … }); fig.focus('lens');
 */
(function () {
  'use strict';
  const AF = /\.af\.html$/i.test(location.pathname) || /^af/i.test(document.documentElement.lang || '');
  const L = (en, af) => (AF ? af : en);
  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, a, p) { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  const ring = (r, a0, a1) => { // arc of radius r round (290,150), angles in degrees from +x (back of the eye), drawn through the back
    const P = a => [290 + r * Math.cos(a * Math.PI / 180), 150 - r * Math.sin(a * Math.PI / 180)];
    const s = P(a0), e = P(a1);
    return 'M' + s.map(v => v.toFixed(1)) + ' A' + r + ',' + r + ' 0 1,0 ' + e.map(v => v.toFixed(1));
  };
  // part: [id, colour, kind ('fill'|'stroke:w'), path, label en, label af, anchor x, anchor y, label x, label y, text-anchor]
  const EYE = [
    ['vitreous', '#93c5fd', 'fill:.12', 'M221,92 A90,90 0 1,1 221,208 C238,180 238,120 221,92Z', 'vitreous humour', 'glasvogtigheid', 300, 140, 480, 125, 'start'],
    ['aqueous', '#7dd3fc', 'fill:.25', 'M194.7,95 C165,110 158,190 194.7,205 L204,170 L216,170 C222,160 222,140 216,130 L204,130Z', 'aqueous humour', 'waterige vog', 182, 118, 140, 70, 'end'],
    ['sclera', '#e2e8f0', 'stroke:8', ring(110, -150, 150), 'sclera', 'sklera', 345, 55, 480, 65, 'start'],
    ['choroid', '#a16207', 'stroke:6', ring(101, -146, 146), 'choroid', 'vaatvlies (choroïed)', 310, 50, 480, 40, 'start'],
    ['retina', '#f472b6', 'stroke:6', ring(94, -142, 142), 'retina', 'retina', 368, 97, 480, 95, 'start'],
    ['cornea', '#93c5fd', 'stroke:4', 'M194.7,95 C165,110 158,190 194.7,205', 'cornea', 'kornea', 166, 150, 140, 125, 'end'],
    ['ciliary', '#c084fc', 'fill:.85', 'M198,98 L214,106 L218,116 L206,112Z M198,202 L214,194 L218,184 L206,188Z', 'ciliary body', 'siliêre liggaam', 207, 191, 140, 235, 'end'],
    ['suspensory', '#e9d5ff', 'stroke:1.2', 'M216,112 L224,116 M216,114 L222,121 M214,113 L226,113 M216,188 L224,184 M216,186 L222,179 M214,187 L226,187', 'suspensory ligaments', 'ophangligamente', 219, 186, 140, 210, 'end'],
    ['lens', '#c4b5fd', 'fill:.75', 'M226,112 C244,124 244,176 226,188 C208,176 208,124 226,112Z', 'lens', 'lens', 228, 165, 140, 175, 'end'],
    ['iris', '#60a5fa', 'fill:.9', 'M195,97 L206,100 L207,130 L201,130Z M195,203 L206,200 L207,170 L201,170Z', 'iris', 'iris', 202, 110, 140, 95, 'end'],
    ['pupil', '#0f172a', 'stroke:1', 'M204,131 L204,169', 'pupil (opening)', 'pupil (opening)', 204, 150, 140, 150, 'end'],
    ['fovea', '#fde047', 'fill:.95', 'M381,144 C387,146 387,154 381,156 C384,152 384,148 381,144Z', 'fovea (yellow spot)', 'fovea (geelvlek)', 384, 150, 480, 150, 'start'],
    ['opticnerve', '#fbbf24', 'fill:.8', 'M392,172 L470,178 L470,200 L390,194Z', 'optic nerve', 'optiese senuwee', 450, 192, 480, 210, 'start'],
    ['blindspot', '#f8fafc', 'fill:.9', 'M383,176 L389,176 L389,190 L383,190Z', 'blind spot', 'blindekol', 386, 183, 480, 180, 'start'],
  ];
  const EAR = [
    ['flesh', '#d9a08a', 'draw'], ['bone', '#a8987a', 'draw'],
    ['pinna', '#e2a78f', 'draw', '', 'pinna', 'oorskulp', 34, 84, 50, 14, 'middle'],
    ['canal', '#e2a78f', 'draw', '', 'auditory canal', 'gehoorgang', 150, 150, 150, 14, 'middle'],
    ['middle', '#1a1018', 'draw'],
    ['eustachian', '#cf8d92', 'draw', '', 'Eustachian tube', 'Eustachiusbuis', 300, 256, 336, 288, 'start'],
    ['eardrum', '#d9d0f2', 'draw', '', 'eardrum (tympanic membrane)', 'trommelvlies (timpaniese membraan)', 242, 171, 130, 288, 'middle'],
    ['ossicles', '#f1cf83', 'draw', '', 'ossicles (hammer, anvil, stirrup)', 'gehoorbeentjies (hamer, aambeeld, stiebeuel)', 263, 111, 262, 32, 'middle'],
    ['auditorynerve', '#f7d84a', 'draw', '', 'auditory nerve', 'gehoorsenuwee', 452, 181, 490, 170, 'start'],
    ['oval', '#fb923c', 'draw', '', 'oval window', 'ovaal venster', 302, 146, 490, 135, 'start'],
    ['semicircular', '#5cc48d', 'draw', '', 'semicircular canals', 'halfsirkelvormige kanale', 378, 69, 392, 14, 'middle'],
    ['cochlea', '#e88aa9', 'draw', '', 'cochlea', 'koglea', 410, 206, 490, 215, 'start'],
    ['vestibule', '#93d6ae', 'draw', '', 'vestibule (utriculus, sacculus)', 'voorhof (utrikulus, sakkulus)', 332, 136, 490, 100, 'start'],
    ['round', '#fb923c', 'draw', '', 'round window', 'ronde venster', 308, 178, 490, 250, 'start'],
  ];

  const dark = (c, t) => MLShade.mix(c, '#000000', t), pale = (c, t) => MLShade.mix(c, '#ffffff', t);
  const line = (d, col, w, p, a) => el('path', Object.assign({ d: d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, a || {}), p);
  const DRAW = {
    flesh(g, S, c) { el('path', { d: 'M88,82 C112,66 150,58 186,56 L186,232 C150,232 108,222 78,212Z', fill: '#6b4346', stroke: c, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g); line('M108,92 C130,82 156,76 178,74 M104,206 C130,214 156,218 178,218', '#c79a55', 4, g, { 'stroke-opacity': 0.5 }); },
    bone(g, S, c) {
      el('path', { d: 'M170,58 C200,46 262,44 330,44 L476,50 L476,262 C430,272 350,270 300,262 C262,256 230,238 206,222 L170,218Z', fill: '#54493a', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
      for (let i = 0; i < 90; i++) { const x = 178 + (i * 0.6180 % 1) * 290, y = 54 + (i * 0.7549 % 1) * 200; if (y > 216 && x < 262) continue; el('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: 2 + i % 4, ry: 1.4 + i % 3, fill: '#3b3328', transform: 'rotate(' + i * 31 + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' }, g); }
    },
    pinna(g, S, c) {
      S.shape('M94,128 C106,96 102,48 70,34 C38,22 10,50 10,96 C10,132 24,156 30,190 C34,222 48,252 70,247 C88,242 88,218 86,204 C85,190 94,182 98,168Z', c, g);
      el('path', { d: 'M84,118 C92,92 88,62 68,52 C46,44 28,66 28,98 C28,128 40,150 46,180 C48,196 56,206 64,204 C74,202 74,190 78,180 C64,176 58,160 62,146 C66,132 76,126 84,118Z', fill: dark(c, 0.26) }, g);   // hollow inside the rim
      S.shape('M78,102 C80,82 74,70 64,70 C50,72 44,92 48,112 C52,134 60,146 60,164 C60,176 64,184 68,186 C60,164 58,140 70,126 C76,120 78,112 78,102Z', pale(c, 0.05), g, { 'stroke-width': 0.8 });   // inner fold
      el('path', { d: 'M96,130 C80,128 68,138 68,152 C68,168 82,174 97,169Z', fill: dark(c, 0.55) }, g);   // hollow leading into the canal
      S.shape('M92,160 C84,160 80,168 84,174 C89,178 97,174 98,168Z', c, g, { 'stroke-width': 0.8 });
      line('M66,212 C62,222 64,232 70,236 M20,84 C22,60 38,42 60,42', pale(c, 0.45), 2.2, g, { 'stroke-opacity': 0.6 });
    },
    canal(g, S, c) {
      el('path', { d: 'M94,130 C130,122 178,132 224,122 L238,182 C188,172 136,178 94,169Z', fill: '#1c1013', stroke: c, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
      line('M108,130 l4,6 M118,129 l4,6 M129,128 l4,6 M141,129 l4,5 M110,170 l5,-6 M121,172 l5,-6 M133,173 l5,-6 M146,173 l4,-5', '#5e3a22', 1.2, g);   // hairs
      [[126, 170], [139, 171], [152, 172], [136, 131]].forEach(([x, y]) => el('ellipse', { cx: x, cy: y, rx: 3.4, ry: 1.6, fill: '#d99a35' }, g));   // wax
    },
    middle(g, S, c) { el('path', { d: 'M224,120 C234,96 272,88 298,102 C308,122 309,178 304,198 C296,210 276,212 262,206 L238,184 C244,162 240,140 224,120Z', fill: c, stroke: '#cf8d92', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g); },
    eustachian(g, S, c) { const p = [[284, 201, 17], [292, 226, 12], [304, 256, 11], [322, 290, 14]]; S.shape(MLShade.taper(p), c, g); el('path', { d: MLShade.taper([[283, 197, 17], [292, 226, 12], [304, 256, 11], [322, 290, 14]], 0.5), fill: '#1a1018' }, g); },
    eardrum(g, S, c) { S.tube('M223,121 C240,136 246,158 238,183', 5, c, g); },
    ossicles(g, S, c) {
      S.shape(MLShade.taper([[241, 160, 3.6], [243, 144, 4.6], [246, 128, 6], [249, 113, 13], [250, 108, 12]]), c, g);                      // hammer
      S.shape(MLShade.taper([[284, 103, 3], [274, 105, 5], [264, 108, 8]]), dark(c, 0.14), g);
      S.shape(MLShade.taper([[262, 108, 11], [266, 116, 11], [271, 128, 6], [276, 139, 4.4], [278, 146, 3.8]]), dark(c, 0.14), g);   // anvil
      const st = pale(c, 0.35); line('M281,146 C286,136 293,137 299,139 M281,146 C286,156 293,155 299,153', dark(st, 0.5), 4.4, g); line('M281,146 C286,136 293,137 299,139 M281,146 C286,156 293,155 299,153', st, 2.8, g); el('circle', { cx: 280, cy: 146, r: 3.4, fill: S.fill(st), stroke: dark(st, 0.5), 'stroke-width': 0.9 }, g);   // stirrup
    },
    auditorynerve(g, S, c) { const a = 'M344,146 C384,166 424,166 476,168', b = 'M386,204 C414,198 436,182 476,177'; S.tube(b, 10, c, g); S.tube(a, 8, c, g); line('M430,167 C448,168 462,168 476,170 M424,190 C444,182 460,179 476,179', dark(c, 0.35), 0.9, g); },
    oval(g, S, c) { el('ellipse', { cx: 302, cy: 146, rx: 2.8, ry: 9.5, fill: c, stroke: dark(c, 0.5), 'stroke-width': 0.9 }, g); },
    round(g, S, c) { el('ellipse', { cx: 307, cy: 178, rx: 2.8, ry: 6.5, fill: c, stroke: dark(c, 0.5), 'stroke-width': 0.9 }, g); },
    semicircular(g, S, c) {
      S.tube('M346,122 C350,86 372,62 394,74 C418,90 398,126 350,134', 8, dark(c, 0.12), g); S.tube('M348,142 C370,120 408,124 410,143 C410,162 374,164 346,152', 8, c, g); S.tube('M318,126 C298,94 302,58 330,57 C360,56 362,92 344,122', 8, pale(c, 0.08), g);
      [[317, 122], [356, 131], [354, 154]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 7, fill: S.fill(c), stroke: dark(c, 0.5), 'stroke-width': 1 }, g));
    },
    cochlea(g, S, c) {   // one coiled, narrowing tube, drawn from the wide end to the tip
      const p = [[326, 154, 15], [321, 176, 15], [325, 194, 15]]; for (let i = 0; i <= 33; i++) { const t = i / 33, a = Math.PI * 0.98 - t * 2.7 * Math.PI * 2, q = 45 - 41 * Math.pow(t, 0.86); p.push([376 + q * Math.cos(a), 204 + q * Math.sin(a), 15.5 - 9.5 * t]); }
      el('circle', { cx: 377, cy: 204, r: 40, fill: dark(c, 0.6) }, g);
      const q = MLShade.along(p, 8), n = 14, path = (a, b) => { let d = ''; for (let i = Math.max(0, a); i <= Math.min(q.length - 1, b); i++) d += (d ? 'L' : 'M') + q[i][0].toFixed(1) + ',' + q[i][1].toFixed(1); return d; };
      const cap = { 'stroke-linecap': 'round' }; for (let i = 0; i < q.length - 1; i += n) { const w = q[Math.min(q.length - 1, i + n / 2)][2]; line(path(i, i + n), dark(c, 0.55), (w + 1.8).toFixed(1), g, cap); line(path(i - n, i + n), c, (w - 0.8).toFixed(1), g, cap); }
      let d = ''; q.forEach((v, i) => { d += (i ? 'L' : 'M') + (v[0] - v[2] * 0.14).toFixed(1) + ',' + (v[1] - v[2] * 0.16).toFixed(1); }); line(d, pale(c, 0.5), 2.2, g, { 'stroke-opacity': 0.75 });
    },
    vestibule(g, S, c) { S.shape('M305,134 C311,115 338,111 349,127 C358,142 351,159 336,165 C320,170 305,160 305,134Z', c, g); },
  };

  function mount(host, opts) {
    opts = opts || {};
    const eye = opts.organ !== 'ear', parts = eye ? EYE : EAR;
    host.innerHTML = '';
    host.setAttribute('data-ml-no-theme', '');
    const svg = el('svg', { viewBox: eye ? '0 0 640 300' : '0 0 660 300', role: 'img',
      'aria-label': eye ? L('Section through the human eye', 'Snit deur die menslike oog') : L('Section through the human ear', 'Snit deur die menslike oor') }, host);
    svg.style.cssText = 'display:block;width:100%;height:auto;max-height:420px;background:#040710;border-radius:10px;font-family:"Cabinet Grotesk",system-ui,sans-serif';
    const slide = window.MLFigScroll ? MLFigScroll(svg, 600) : null;   // phones: keep the labels readable
    if (eye) { // light rays focused on the fovea
      el('path', { d: 'M150,118 L166,132 L226,136 L383,150 M150,182 L166,168 L226,164 L383,150', fill: 'none', stroke: 'rgba(253,224,71,.45)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }, svg);
    }
    const S = MLShade(svg), els = {};
    parts.forEach(p => {
      const [id, col, kind, d] = p, g = el('g', {}, svg);
      const [k, v] = kind.split(':');
      if (k === 'draw') DRAW[id](g, S, col);
      else if (k === 'fill' && v >= 0.5) S.shape(d, col, g);
      else if (k === 'fill') el('path', { d: d, fill: col, 'fill-opacity': v, stroke: v < 0.3 ? 'none' : col, 'stroke-width': 1 }, g);
      else if (v >= 4) S.tube(d, +v + 1, col, g);
      else el('path', { d: d, fill: 'none', stroke: col, 'stroke-width': v, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      if (p[4] && opts.onPick) { g.style.cursor = 'pointer'; g.addEventListener('click', () => opts.onPick(id)); }
      els[id] = { g: g, p: p };
    });
    const labels = el('g', {}, svg);
    const note = document.createElement('div');
    note.style.cssText = 'margin-top:8px;font-size:12px;color:inherit;opacity:.82';
    note.textContent = eye ? L('Horizontal section; light enters from the left and is focused on the fovea.', 'Horisontale snit; lig kom van links in en word op die fovea gefokus.')
      : L('Vertical section; outer ear on the left, inner ear (in the skull bone) on the right.', 'Vertikale snit; buitenste oor links, binneoor (in die skedelbeen) regs.');
    host.appendChild(note);

    function focus(id) {
      labels.innerHTML = '';
      for (const k in els) {
        const on = !id || k === id, p = els[k].p;
        els[k].g.setAttribute('opacity', !p[4] || on ? 1 : 0.45);
        if (!p[4]) continue;
        const [, , , , en, af, ax, ay, lx, ly, anchor] = p, sel = k === id;
        const ey = anchor === 'middle' ? (ly < 150 ? ly + 4 : ly - 12) : ly;
        const ex = anchor === 'end' ? lx + 2 : anchor === 'start' ? lx - 2 : lx;
        el('path', { d: 'M' + ax + ',' + ay + ' L' + ex + ',' + ey, stroke: sel ? '#ffffff' : 'rgba(226,232,240,.45)', 'stroke-width': sel ? 1.2 : 0.7, fill: 'none' }, labels);
        el('circle', { cx: ax, cy: ay, r: sel ? 2.4 : 1.5, fill: '#fff' }, labels);
        const t = el('text', { x: lx, y: ly + 4, 'font-size': 11, 'font-weight': sel ? 700 : 500, fill: sel ? '#ffffff' : id ? 'rgba(226,232,240,.7)' : '#e8edf6', 'text-anchor': anchor }, labels);
        t.textContent = L(en, af);
        if (sel && slide) slide.show(ax, lx);
      }
    }
    focus(opts.focus);
    return { focus: focus };
  }

  window.MLSense = { mount: mount };
})();
