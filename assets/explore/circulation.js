/* The Magic Lab — double circulation with a four-chamber heart (front view: the heart's right side is on
 * the viewer's left). Blood flows vena cava → right atrium → (tricuspid valve) → right ventricle →
 * pulmonary artery → lung capillaries → pulmonary veins → left atrium → (bicuspid valve) → left ventricle
 * → aorta → body capillaries → vena cava. It changes colour only in the capillaries.
 *
 * Usage: MLCirc.mount(el, { bpm: () => currentBpm });
 */
(function () {
  'use strict';
  const AF = /\.af\.html$/i.test(location.pathname) || /^af/i.test(document.documentElement.lang || '');
  const L = (en, af) => (AF ? af : en);
  const NS = 'http://www.w3.org/2000/svg';
  const RED = '#f87171', BLUE = '#60a5fa';

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // centre line of the whole loop (used for the moving blood cells)
  const LOOP = 'M262,140 L266,215 L288,204 L288,96 C288,76 260,64 222,52 L380,52 C352,64 340,92 340,135 L334,215 L312,204 L312,100 C312,70 360,62 420,68 ' +
    'C460,72 472,100 472,140 L472,318 L148,318 C128,318 120,306 120,286 L120,150 C120,142 128,140 232,140 L262,140';

  function mount(host, opts) {
    opts = opts || {};
    host.innerHTML = '';
    host.setAttribute('data-ml-no-theme', '');
    const svg = el('svg', { viewBox: '0 0 640 360', role: 'img',
      'aria-label': L('Double circulation: a four-chamber heart pumping blood to the lungs and to the body', 'Dubbele sirkulasie: ’n hart met vier kamers wat bloed na die longe en na die liggaam pomp') }, host);
    svg.style.cssText = 'display:block;width:100%;height:auto;max-height:440px;background:#040710;border-radius:10px;font-family:"Cabinet Grotesk",system-ui,sans-serif';
    const slide = window.MLFigScroll ? MLFigScroll(svg, 600) : null;   // phones: keep the labels readable
    if (slide) slide.show(120, 480);
    const defs = el('defs', {}, svg);
    const gl = el('linearGradient', { id: 'mlcLung', x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
    el('stop', { offset: '0', 'stop-color': BLUE }, gl); el('stop', { offset: '1', 'stop-color': RED }, gl);
    const gb = el('linearGradient', { id: 'mlcBody', x1: 1, x2: 0, y1: 0, y2: 0 }, defs);
    el('stop', { offset: '0', 'stop-color': RED }, gb); el('stop', { offset: '1', 'stop-color': BLUE }, gb);

    // capillary beds
    const bed = (x, y, w, grad) => {
      el('rect', { x: x, y: y, width: w, height: 30, rx: 14, fill: 'url(#' + grad + ')', 'fill-opacity': 0.22, stroke: 'url(#' + grad + ')', 'stroke-width': 1.4 }, svg);
      let d = '';
      for (let i = 0; i < 9; i++) { const xx = x + 16 + i * (w - 32) / 8; d += 'M' + xx + ',' + (y + 6) + ' C' + (xx + 8) + ',' + (y + 12) + ' ' + (xx - 8) + ',' + (y + 18) + ' ' + xx + ',' + (y + 24) + ' '; }
      el('path', { d: d, fill: 'none', stroke: 'rgba(226,232,240,.35)', 'stroke-width': 1 }, svg);
    };
    bed(206, 37, 190, 'mlcLung');
    bed(140, 303, 340, 'mlcBody');
    const txt = (x, y, s, o) => { const t = el('text', Object.assign({ x: x, y: y, 'font-size': 11, fill: 'rgba(226,232,240,.85)', 'text-anchor': 'middle', 'font-weight': 600 }, o || {}), svg); t.textContent = s; return t; };
    txt(301, 30, L('LUNGS: capillaries (gas exchange)', 'LONGE: kapillêre (gaswisseling)'));
    txt(310, 352, L('BODY CELLS: capillaries (O₂ and food out, CO₂ in)', 'LIGGAAMSELLE: kapillêre (O₂ en voedsel uit, CO₂ in)'));

    // vessels: a dark edge, the colour, and a soft highlight, so they read as round tubes
    const vessel = (d, col, w) => { w = w || 14; const g = el('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg); [[w, col === RED ? '#7d1f1f' : '#1f3f7d'], [w * 0.76, col === RED ? '#d94a45' : '#3f74d1'], [w * 0.38, col === RED ? '#ec7a72' : '#6d9bea']].forEach(([lw, s]) => el('path', { d: d, stroke: s, 'stroke-width': lw }, g)); el('path', { d: d, stroke: '#fff', 'stroke-opacity': 0.4, 'stroke-width': w * 0.1, transform: 'translate(' + (-w * 0.16) + ',' + (-w * 0.16) + ')' }, g); return g; };
    vessel('M288,190 L288,96 C288,76 260,64 222,52', BLUE);          // pulmonary artery
    vessel('M380,52 C352,64 346,92 346,128', RED);                    // pulmonary veins
    vessel('M312,190 L312,100 C312,70 360,62 420,68 C460,72 472,100 472,140 L472,308', RED); // aorta
    vessel('M150,318 L148,318 C128,318 120,306 120,286 L120,150 C120,142 128,140 240,140', BLUE); // vena cava

    // heart: muscle wall with the four chambers cut open
    const rad = (id, a, b, o) => { const g = el('radialGradient', Object.assign({ id: id, cx: '38%', cy: '30%', r: '80%' }, o || {}), defs); el('stop', { offset: '0', 'stop-color': a }, g); el('stop', { offset: '1', 'stop-color': b }, g); return 'url(#' + id + ')'; };
    const MUS = rad('mlcMus', '#c96a5d', '#7a2c2a'), CB = rad('mlcCB', '#5b8ce6', '#1f438f'), CR = rad('mlcCR', '#ef6f66', '#9c2623');
    const heart = el('g', {}, svg);
    el('path', { d: 'M236,150 C228,122 246,106 274,110 C290,104 312,104 326,110 C354,102 378,114 377,142 C394,172 392,214 368,246 C354,266 336,280 320,284 C292,272 258,246 243,216 C233,196 231,172 236,150Z', fill: MUS, stroke: '#4d1717', 'stroke-width': 1.6 }, heart);
    const cham = (d, f) => el('path', { d: d, fill: f, stroke: '#4d1717', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, heart);
    cham('M243,146 C238,124 252,115 272,118 C287,118 294,124 294,138 L294,162 C288,170 276,172 262,171 C250,170 245,162 243,146Z', CB);              // RA
    cham('M307,138 C307,124 318,117 338,117 C360,115 370,126 368,146 C367,162 358,170 342,171 C326,172 312,170 307,162Z', CR);                         // LA
    cham('M245,184 C258,179 280,178 293,182 L294,214 C294,232 300,248 306,262 C284,252 260,232 250,212 C245,202 243,192 245,184Z', CB);                // RV: thin wall
    cham('M308,183 C322,178 346,178 358,184 C364,204 358,228 340,246 C334,253 327,258 323,260 C313,242 308,214 308,183Z', CR);                         // LV: thick wall
    // valve flaps, held by cords to the papillary muscles
    el('path', { d: 'M260,192 L262,220 M276,192 L280,226 M322,192 L326,222 M344,192 L338,224', stroke: '#f6e3c0', 'stroke-opacity': 0.75, 'stroke-width': 0.9 }, heart);
    [[262, 222, 252, 224], [281, 229, 286, 240], [326, 225, 318, 232], [338, 227, 348, 230]].forEach(([a, b, x, y]) => el('path', { d: 'M' + a + ',' + b + ' L' + x + ',' + y, stroke: '#a84c45', 'stroke-width': 6, 'stroke-linecap': 'round' }, heart));
    el('path', { d: 'M247,175 Q254,178 261,192 M292,175 Q284,178 276,192 M309,175 Q316,178 322,192 M360,175 Q352,178 344,192', fill: 'none', stroke: '#fbeecb', 'stroke-width': 3, 'stroke-linecap': 'round' }, heart);
    // Front view: the pulmonary artery leaves the RIGHT VENTRICLE and the aorta the LEFT VENTRICLE, passing in front of
    // the atria. Drawn on top, with a dark edge, so they clearly rise out of the ventricles (not the atria).
    vessel('M286,212 L288,98', BLUE);   // pulmonary trunk from the right ventricle
    vessel('M316,212 L312,98', RED);    // aorta from the left ventricle
    el('path', { d: 'M282,190 Q287,199 288,190 Q289,199 293,190 M308,190 Q313,199 314,190 Q315,199 320,190', fill: 'none', stroke: '#fbeecb', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);

    // labels with leader lines
    const lab = (ax, ay, tx, ty, s, anchor) => {
      el('path', { d: 'M' + ax + ',' + ay + ' L' + tx + ',' + ty, stroke: 'rgba(226,232,240,.6)', 'stroke-width': 0.8, fill: 'none' }, svg);
      el('circle', { cx: ax, cy: ay, r: 1.8, fill: '#fff' }, svg);
      txt(tx + (anchor === 'end' ? -4 : 4), ty + 4, s, { 'text-anchor': anchor, 'font-weight': 500, 'font-size': 10.5 });
    };
    lab(258, 146, 212, 196, L('right atrium', 'regteratrium'), 'end');
    lab(262, 215, 212, 232, L('right ventricle', 'regterventrikel'), 'end');
    lab(278, 177, 212, 214, L('tricuspid valve', 'trikuspidaalklep'), 'end');
    lab(342, 146, 488, 196, L('left atrium', 'linkeratrium'), 'start');
    lab(336, 215, 488, 232, L('left ventricle (thick wall)', 'linkerventrikel (dik wand)'), 'start');
    lab(322, 177, 488, 214, L('bicuspid (mitral) valve', 'bikuspidaalklep (mitraal)'), 'start');
    lab(288, 107, 196, 112, L('semilunar valves', 'semilunêre kleppe'), 'end');
    lab(262, 70, 170, 84, L('pulmonary artery', 'pulmonêre arterie'), 'end');
    lab(352, 80, 488, 104, L('pulmonary veins', 'pulmonêre are'), 'start');
    lab(472, 268, 488, 268, L('aorta', 'aorta'), 'start');
    lab(120, 230, 104, 230, L('vena cava', 'vena cava'), 'end');
    txt(301, 92, '', {});
    const note = document.createElement('div');
    note.style.cssText = 'margin-top:8px;font-size:13px;color:inherit;opacity:.78'; // inherit: readable in light and dark themes
    note.textContent = L('Front view: the heart’s right side is on your left. The right side pumps blood to the lungs (pulmonary circuit); the left side pumps it to the body (systemic circuit).',
      'Vooraansig: die hart se regterkant is aan jou linkerkant. Die regterkant pomp bloed na die longe (pulmonale kringloop); die linkerkant pomp dit na die liggaam (sistemiese kringloop).');
    host.appendChild(note);

    // moving blood cells
    const loop = el('path', { d: LOOP, fill: 'none', stroke: 'none' }, svg);
    const len = loop.getTotalLength();
    const lungMid = 222 + 79, bodyMid = 0; // colour switches are computed from positions below
    const cells = [];
    for (let i = 0; i < 36; i++) cells.push({ s: i / 36, c: el('circle', { r: 4, fill: RED, stroke: 'rgba(4,7,16,.6)', 'stroke-width': 1 }, svg) });
    let last = performance.now(), alive = true;
    function oxygenated(p) {
      // oxygenated from the middle of the lung bed (y ≈ 52, x > 301) until the middle of the body bed (y ≈ 318, x < 310)
      if (p.y < 60 && p.x >= 301) return true;
      if (p.y < 60) return false;
      if (p.y > 312) return p.x > 310;
      if (p.x > 300 && p.x < 480) return true;   // LA, LV, aorta
      return false;                               // vena cava, RA, RV, pulmonary artery
    }
    function frame(now) {
      if (!alive || !svg.isConnected) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const bpm = (opts.bpm && opts.bpm()) || 70;
      const beat = (now / 1000) * (bpm / 60) % 1;
      const squeeze = beat < 0.3 ? Math.sin(beat / 0.3 * Math.PI) : 0;
      const sc = 1 - 0.06 * squeeze;
      heart.setAttribute('transform', 'translate(300,190) scale(' + sc + ') translate(-300,-190)');
      cells.forEach(c => {
        c.s = (c.s + dt * (bpm / 70) * 0.045 * (0.6 + squeeze)) % 1;
        const p = loop.getPointAtLength(c.s * len);
        c.c.setAttribute('cx', p.x); c.c.setAttribute('cy', p.y);
        c.c.setAttribute('fill', oxygenated(p) ? RED : BLUE);
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return { stop: () => { alive = false; } };
  }

  window.MLCirc = { mount: mount };
})();
