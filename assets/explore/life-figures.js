/* The Magic Lab — labelled Life Sciences lesson figures (Grade 12), drawn as SVG in the page's own language.
 *
 * Usage in a lesson:  <div class="life-fig" data-fig="neuron" data-alt="…"></div>
 * Figures: neuron, reflex, eye, ear, glands, target, control, pancreas, male, female, implantation, cycle.
 * Load after fig-scroll.js (MLFigScroll, MLShade) and, for eye/ear/glands/male/female, after senses.js, human-body.js, repro.js.
 */
(function () {
  'use strict';
  const AF = /\.af\.html$/i.test(location.pathname) || /^af/i.test(document.documentElement.lang || '');
  const L = (en, af) => (AF ? af : en);
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const TXT = '#e8edf6', SOFT = 'rgba(226,232,240,.78)', RED = '#d6453f', BLUE = '#4574cf';

  function board(host, w, h, alt) {
    host.innerHTML = ''; host.setAttribute('data-ml-no-theme', '');
    const svg = el('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img', 'aria-label': alt }, host);
    svg.style.cssText = 'display:block;width:100%;height:auto;background:#0a0d14;font-family:"Cabinet Grotesk",system-ui,sans-serif';
    const slide = MLFigScroll(svg, 640), S = MLShade(svg);
    const B = {
      svg, slide, S, shape: (d, col, o, p) => S.shape(d, col, p || svg, o), tube: (d, wd, col, p) => S.tube(d, wd, col, p || svg),
      ball: (x, y, r, col, p) => el('circle', { cx: x, cy: y, r: r, fill: S.fill(col) }, p || svg),
      line: (d, col, wd, o, p) => el('path', Object.assign({ d: d, fill: 'none', stroke: col, 'stroke-width': wd || 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, o || {}), p || svg),
      text: (x, y, s, o) => { const t = el('text', Object.assign({ x: x, y: y, 'font-size': 14, 'font-weight': 600, fill: TXT, 'text-anchor': 'middle' }, o || {}), svg); t.textContent = s; return t; },
      // label with a leader line from the part (ax, ay) to the text (tx, ty); anchor: start, middle or end
      lab: (ax, ay, tx, ty, s, anchor, o) => {
        const a = anchor || 'start', ex = a === 'start' ? tx - 5 : a === 'end' ? tx + 5 : tx, ey = a === 'middle' ? (ay > ty ? ty + 5 : ty - 14) : ty - 5;
        el('path', { d: 'M' + ax + ',' + ay + ' L' + ex + ',' + ey, stroke: SOFT, 'stroke-width': 1.1, fill: 'none' }, svg);
        el('circle', { cx: ax, cy: ay, r: 2.4, fill: '#fff' }, svg);
        return B.text(tx, ty, s, Object.assign({ 'text-anchor': a }, o || {}));
      },
      arrow: (x0, y0, x1, y1, col, wd) => { const a = Math.atan2(y1 - y0, x1 - x0), q = 5 + 2 * (wd || 2), p = (b) => (x1 - q * Math.cos(a + b)).toFixed(1) + ',' + (y1 - q * Math.sin(a + b)).toFixed(1); B.line('M' + x0 + ',' + y0 + ' L' + (x1 - 5 * Math.cos(a)) + ',' + (y1 - 5 * Math.sin(a)), col, wd || 2); el('path', { d: 'M' + x1 + ',' + y1 + ' L' + p(0.45) + ' L' + p(-0.45) + 'Z', fill: col }, svg); },
    };
    return B;
  }
  const dark = (c, t) => MLShade.mix(c, '#000000', t), pale = (c, t) => MLShade.mix(c, '#ffffff', t);
  // tubes and blobs that belong to one body: all edges first, then all fills, so no seams show
  function merged(B, list, blob, col) {
    const g = el('g', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, B.svg);
    list.forEach(([d, w]) => el('path', { d, fill: 'none', stroke: dark(col, 0.45), 'stroke-width': w + 2.4 }, g));
    if (blob) el('path', { d: blob, fill: dark(col, 0.45), stroke: dark(col, 0.45), 'stroke-width': 2.6 }, g);
    list.forEach(([d, w]) => el('path', { d, fill: 'none', stroke: col, 'stroke-width': w }, g));
    if (blob) el('path', { d: blob, fill: B.S.fill(col) }, g);
    list.forEach(([d, w]) => el('path', { d, fill: 'none', stroke: '#fff', 'stroke-opacity': 0.28, 'stroke-width': Math.max(0.7, w * 0.22), transform: 'translate(' + -w * 0.14 + ',' + -w * 0.18 + ')' }, g));
    return g;
  }
  // a branching dendrite as tapering tubes
  function branches(x, y, a, len, w, n, out, k) {
    const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len, b = a + 0.18 * (k % 2 ? 1 : -1), cx = x + Math.cos(b) * len * 0.55, cy = y + Math.sin(b) * len * 0.55;
    out.push(['M' + x.toFixed(1) + ',' + y.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + x1.toFixed(1) + ',' + y1.toFixed(1), w]);
    if (n) { branches(x1, y1, a - 0.42 - 0.06 * k % 0.2, len * 0.72, w * 0.62, n - 1, out, k + 1); branches(x1, y1, a + 0.38 + 0.05 * k % 0.2, len * 0.66, w * 0.58, n - 1, out, k + 2); }
    return out;
  }
  const soma = (x, y, r) => { let d = ''; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2, q = r * (1 + 0.13 * Math.cos(6 * a)); d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a) * 0.95).toFixed(1); } return d + 'Z'; };
  const NERVE = '#d9a441', MYE = '#7fa8dc';
  function myelin(B, x0, x1, y, n, r) { const s = (x1 - x0) / n; for (let i = 0; i < n; i++) { const X = x0 + i * s + 4, w = s - 8; el('rect', { x: X, y: y - r, width: w, height: 2 * r, rx: r * 0.8, fill: B.S.band(MYE), stroke: dark(MYE, 0.5), 'stroke-width': 1.3 }, B.svg); B.line('M' + (X + 7) + ',' + (y - r * 0.5) + ' H' + (X + w - 7) + ' M' + (X + 7) + ',' + (y + r * 0.5) + ' H' + (X + w - 7), dark(MYE, 0.35), 0.9); } }
  const cell = (B, x, y, r, col, nuc, p) => { el('circle', { cx: x, cy: y, r: r, fill: B.S.fill(col), stroke: dark(col, 0.45), 'stroke-width': 1.2 }, p || B.svg); el('circle', { cx: x + r * 0.08, cy: y + r * 0.05, r: r * 0.36, fill: B.S.fill(nuc || '#6b4bb0') }, p || B.svg); };

  const FIG = {
    neuron(host, alt) {
      const B = board(host, 760, 430, alt), y = 170, list = [];
      [[-2.75, 46], [-2.15, 44], [-1.5, 44], [-0.95, 40], [2.8, 46], [2.15, 46], [1.5, 44], [0.95, 38]].forEach(([a, l], i) => branches(150 + Math.cos(a) * 36, y + Math.sin(a) * 34, a, l, 10, 2, list, i));
      list.push(['M186,170 C200,172 206,170 214,170 L590,170', 11]);
      [[-0.75, 40], [-0.25, 46], [0.28, 46], [0.8, 40]].forEach(([a, l]) => { const x1 = 590 + Math.cos(a) * l * 1.6, y1 = y + Math.sin(a) * l * 1.6; list.push(['M588,170 Q' + (590 + l * 0.7) + ',' + (y + Math.sin(a) * l * 0.5) + ' ' + x1.toFixed(1) + ',' + y1.toFixed(1), 5]); });
      merged(B, list, soma(150, y, 44), NERVE);
      [[-0.75, 40], [-0.25, 46], [0.28, 46], [0.8, 40]].forEach(([a, l]) => B.ball(590 + Math.cos(a) * l * 1.65, y + Math.sin(a) * l * 1.65, 7.5, NERVE));
      B.ball(148, y, 18, '#7a56c2'); B.ball(144, y - 4, 6, '#4a2f86');
      myelin(B, 236, 576, y, 6, 15);
      B.arrow(300, 132, 420, 132, '#ffb454', 2.6); B.text(360, 122, L('direction of the impulse', 'rigting van die impuls'), { fill: '#ffc979' });
      B.lab(196, 78, 236, 44, L('dendrites', 'dendriete'));
      B.lab(172, y + 24, 238, 290, L('cell body', 'selliggaam')); B.lab(146, y + 6, 128, 322, L('nucleus', 'kern'), 'middle');
      B.lab(406, y, 356, 232, L('node of Ranvier', 'knoop van Ranvier'), 'middle'); B.lab(490, y + 8, 500, 232, L('myelin sheath', 'miëlienskede'), 'middle'); B.lab(228, y, 272, 218, L('axon', 'akson'), 'start');
      B.text(668, 88, L('axon terminals', 'aksonterminale'));
      // close-up of a synapse
      const kx = 590 + Math.cos(0.8) * 66, ky = y + Math.sin(0.8) * 66;
      el('circle', { cx: kx, cy: ky, r: 13, fill: 'none', stroke: '#fff', 'stroke-width': 1.4 }, B.svg);
      B.line('M' + (kx - 12) + ',' + (ky + 5) + ' L446,266 M' + (kx + 12) + ',' + (ky + 5) + ' L744,266', 'rgba(255,255,255,.45)', 1);
      el('rect', { x: 330, y: 266, width: 416, height: 152, rx: 12, fill: '#121826', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 1.2 }, B.svg);
      B.shape('M500,267 L548,267 C548,292 590,292 590,316 C590,336 566,336 524,336 C482,336 458,336 458,316 C458,292 500,292 500,267Z', NERVE);
      B.shape('M440,417 C440,382 462,372 524,372 C586,372 608,382 608,417Z', '#5c86c4');
      [[482, 316], [504, 308], [526, 318], [548, 308], [568, 318]].forEach(([a, b]) => { el('circle', { cx: a, cy: b, r: 8.5, fill: '#fff6e0', stroke: dark(NERVE, 0.5), 'stroke-width': 1.2 }, B.svg); [[-3, -2], [3, -2], [0, 3]].forEach(([u, v]) => B.ball(a + u, b + v, 2.2, '#d0449a')); });
      for (let i = 0; i < 14; i++) B.ball(474 + (i * 0.618 % 1) * 100, 341 + (i * 0.38 % 1) * 19, 2.5, '#d0449a');
      for (let i = 0; i < 6; i++) { const a = 478 + i * 18.4; B.line('M' + (a - 4) + ',363 L' + a + ',369 L' + (a + 4) + ',363 M' + a + ',369 V377', '#8ee0b4', 2.4); }
      const f = { 'font-size': 12.5 };
      B.lab(474, 314, 446, 300, L('vesicle', 'vesikel'), 'end', f); B.lab(478, 352, 446, 346, L('synaptic gap', 'sinaptiese spleet'), 'end', f); B.lab(478, 372, 446, 392, L('receptor', 'reseptor'), 'end', f);
      B.lab(570, 350, 620, 350, 'neurotransmitter', 'start', f); B.text(676, 398, L('next neuron', 'volgende neuron'), f); B.text(676, 292, L('synapse', 'sinaps'), { 'font-size': 14, 'font-weight': 800 });
    },

    reflex(host, alt) {
      const B = board(host, 760, 440, alt), SK = '#c98d63', SEN = '#3fa877', REL = '#c06be0', MOT = '#e59a1c';
      // spinal cord in cross-section (back of the body at the top)
      B.tube('M300,62 C338,64 372,84 420,100', 20, '#d9cfb8'); B.tube('M300,216 C346,212 380,192 420,176', 18, '#d9cfb8'); B.tube('M700,62 C662,64 628,84 580,100', 20, '#d9cfb8'); B.tube('M700,216 C654,212 620,192 580,176', 18, '#d9cfb8');
      B.shape('M500,58 C560,46 620,84 620,138 C620,196 560,222 506,214 L500,204 L494,214 C440,222 380,196 380,138 C380,84 440,46 500,58Z', '#e6dcc6');
      B.shape('M500,124 C486,122 478,108 466,90 C456,76 438,78 438,92 C440,112 452,122 452,138 C450,154 428,160 428,178 C430,198 458,200 472,184 C482,172 486,156 500,156 C514,156 518,172 528,184 C542,200 570,198 572,178 C572,160 550,154 548,138 C548,122 560,112 562,92 C562,78 544,76 534,90 C522,108 514,122 500,124Z', '#a8958c');
      el('circle', { cx: 500, cy: 140, r: 5, fill: '#3b2f2c' }, B.svg);
      // hot pan and hand
      B.shape('M20,318 L118,318 C122,318 122,328 118,328 L112,356 C110,364 28,364 26,356 L20,328 C16,328 16,318 20,318Z', '#7d8794'); B.line('M42,308 C36,298 50,292 44,280 M68,308 C62,298 76,292 70,280 M92,308 C86,298 100,292 94,280', '#ff8a5c', 2.6);
      B.shape('M108,322 C104,312 112,305 124,307 L196,310 C204,298 222,288 246,288 L330,284 L330,362 L256,366 C232,370 214,366 208,358 C198,356 194,348 198,342 C188,338 188,328 196,326 L126,328 C116,330 110,328 108,322Z', SK);
      B.shape('M222,300 C206,286 190,276 178,282 C172,290 184,298 196,304 C206,312 216,318 230,320Z', pale(SK, 0.1)); B.line('M198,342 C210,344 224,344 236,340 M196,326 C210,328 226,328 238,324 M208,358 C218,360 230,358 240,354', dark(SK, 0.4), 1.4); B.line('M110,316 C113,311 117,310 121,310', '#f7e3d3', 3);
      // arm muscle (effector)
      B.shape('M398,330 L446,322 C480,296 566,292 604,320 L656,330 L656,342 L604,350 C566,378 480,374 446,350 L398,342Z', '#e9dfcb'); B.shape('M440,336 C464,298 572,294 610,336 C572,376 464,374 440,336Z', '#b8433f');
      for (let i = -3; i <= 3; i++) B.line('M452,336 C490,' + (336 + i * 13) + ' 562,' + (336 + i * 13) + ' 598,336', dark('#b8433f', 0.3), 1.1);
      // neurons
      B.tube('M122,318 C180,316 210,300 232,250 C252,190 262,96 300,66 C340,62 380,86 450,98', 4.6, SEN); B.tube('M296,62 C292,54 290,48 290,42', 4, SEN); B.ball(290, 38, 11, SEN); B.ball(288, 36, 4, '#1c5a3c');
      [[-9, 0], [-7, -7], [-7, 7]].forEach(([u, v]) => B.line('M122,318 l' + u + ',' + v, SEN, 2));
      B.tube('M458,102 C466,118 462,140 454,158', 4.2, REL); B.ball(463, 130, 8.5, REL);
      B.tube('M448,174 C400,196 350,214 310,216 C300,250 420,250 500,312', 4.6, MOT); B.ball(450, 172, 10.5, MOT); B.ball(449, 171, 4, '#7a4a05');
      [[-16, 4], [0, 8], [16, 2]].forEach(([u, v]) => { B.line('M500,312 L' + (500 + u) + ',' + (320 + v), MOT, 2.4); B.ball(500 + u, 321 + v, 3.4, MOT); });
      B.arrow(238, 236, 251, 184, '#fff', 2); B.arrow(352, 211, 326, 215, '#fff', 2); B.arrow(420, 262, 446, 274, '#fff', 2);
      // labels, numbered in the order the impulse travels
      B.lab(114, 314, 104, 258, L('1  receptor (in the skin)', '1  reseptor (in die vel)'), 'middle');
      B.lab(243, 214, 218, 180, L('2  sensory neuron', '2  sensoriese neuron'), 'end'); B.lab(462, 128, 500, 26, L('3  relay neuron (interneuron)', '3  skakelneuron (interneuron)'), 'middle');
      B.lab(446, 275, 484, 284, L('4  motor neuron', '4  motoriese neuron')); B.lab(580, 340, 590, 404, L('5  effector (arm muscle)', '5  effektor (armspier)'), 'middle');
      B.lab(548, 174, 650, 268, L('grey matter', 'grysstof')); B.lab(600, 150, 640, 146, L('white matter', 'witstof'));
      B.text(500, 246, L('spinal cord (cross-section)', 'rugmurg (dwarssnit)'), { 'font-weight': 800 }); B.lab(292, 40, 226, 34, L('dorsal root ganglion', 'dorsale wortelganglion'), 'end');
    },

    target(host, alt) {
      const B = board(host, 760, 400, alt), HO = '#f0a53a';
      const horm = (x, y, a) => el('path', { d: 'M-8,-7 L8,-7 L0,8Z', transform: 'translate(' + x + ',' + y + ') rotate(' + (a || 0) + ')', fill: B.S.fill(HO), stroke: dark(HO, 0.5), 'stroke-width': 1, 'stroke-linejoin': 'round' }, B.svg);
      el('rect', { x: -10, y: 40, width: 780, height: 92, fill: B.S.band(RED) }, B.svg); el('rect', { x: -10, y: 52, width: 780, height: 68, fill: '#f3b5a6' }, B.svg);
      [[60, 70], [150, 102], [250, 66], [340, 104], [440, 70], [540, 102], [640, 68], [715, 104]].forEach(([x, y]) => { el('ellipse', { cx: x, cy: y, rx: 19, ry: 10, fill: B.S.fill('#c5302d') }, B.svg); el('ellipse', { cx: x, cy: y, rx: 9, ry: 4, fill: '#8f1f1d', 'fill-opacity': 0.6 }, B.svg); });
      [[105, 84, 10], [200, 82, 80], [295, 90, 200], [390, 84, 40], [490, 90, 120], [590, 84, 0], [680, 88, 60]].forEach((q) => horm(...q));
      [[130, 160, 30], [225, 172, 160], [330, 158, 10], [410, 168, 0], [548, 154, 90], [630, 162, 210]].forEach((q) => horm(...q));
      B.arrow(280, 138, 280, 186, 'rgba(255,255,255,.75)', 2); B.arrow(465, 138, 465, 186, 'rgba(255,255,255,.75)', 2);
      const one = (cx, col, notch, bound) => {
        cell(B, cx, 290, 66, col);
        [-62, -31, 0, 31, 62].forEach((a, i) => { const g = el('g', { transform: 'translate(' + cx + ',290) rotate(' + a + ') translate(0,-66)' }, B.svg); el('path', { d: 'M-11,8 L-11,-13 ' + notch + ' L11,-13 L11,8 Q0,12 -11,8Z', fill: B.S.fill('#46b98a'), stroke: '#134e37', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, g); if (bound && i !== 4) el('path', { d: 'M-8,-14 L8,-14 L0,1Z', fill: B.S.fill(HO), stroke: dark(HO, 0.5), 'stroke-width': 1 }, g); });
      };
      one(130, '#8b93a3', 'L-7,-13 L-7,-3 L7,-3 L7,-13'); one(380, '#d9776a', 'L-8,-13 L0,1 L8,-13', true); one(630, '#8b93a3', 'L-7,-13 A7,7 0 0,0 7,-13');
      B.text(130, 378, L('non-target cell', 'nie-teikensel')); B.text(380, 378, L('target cell: responds', 'teikensel: reageer'), { 'font-weight': 800, fill: '#ffd08a' }); B.text(630, 378, L('non-target cell', 'nie-teikensel'));
      B.text(20, 26, L('blood vessel', 'bloedvat'), { 'text-anchor': 'start' }); B.lab(295, 88, 330, 26, L('hormone', 'hormoon')); B.lab(432, 232, 488, 200, L('receptor that fits', 'reseptor wat pas'), 'start'); B.lab(158, 232, 214, 226, L('different shape', 'ander vorm'));
    },

    control(host, alt) {
      const B = board(host, 760, 420, alt);
      B.line('M380,16 V404', 'rgba(255,255,255,.22)', 1.2);
      B.text(190, 32, L('Nervous control', 'Senuweebeheer'), { 'font-size': 18, 'font-weight': 800 }); B.text(570, 32, L('Endocrine control', 'Endokriene beheer'), { 'font-size': 18, 'font-weight': 800 });
      B.text(190, 54, L('fast, short-lived, one exact place', 'vinnig, kortstondig, een presiese plek'), { fill: SOFT, 'font-size': 13 }); B.text(570, 54, L('slower, longer-lasting, many places', 'stadiger, langdurig, baie plekke'), { fill: SOFT, 'font-size': 13 });
      // neuron to muscle
      const list = [], y = 150; [-2.6, -1.7, -0.9, 2.6, 1.7, 0.9].forEach((a, i) => branches(80 + Math.cos(a) * 26, y + Math.sin(a) * 24, a, 25, 7, 1, list, i));
      list.push(['M106,150 L236,150 C290,150 300,190 268,236 C250,262 226,272 214,290', 8]); merged(B, list, soma(80, y, 31), NERVE); B.ball(79, y, 12, '#7a56c2'); myelin(B, 124, 244, y, 3, 12);
      B.shape('M46,336 C100,286 280,286 336,336 C280,386 100,386 46,336Z', '#b8433f'); for (let i = -3; i <= 3; i++) B.line('M66,336 C130,' + (336 + i * 15) + ' 250,' + (336 + i * 15) + ' 316,336', dark('#b8433f', 0.3), 1.2);
      [[-22, 6], [0, 10], [22, 4]].forEach(([u, v]) => { B.line('M214,288 L' + (214 + u) + ',' + (302 + v), NERVE, 3.6); B.ball(214 + u, 304 + v, 5, NERVE); });
      B.line('M176,112 l12,-14 l-3,11 l13,-3 l-13,15 l3,-11Z', '#ffd75e', 1.4, { fill: '#ffd75e' }); B.arrow(204, 108, 252, 108, '#ffd75e', 2.6); B.text(262, 92, L('electrical impulse', 'elektriese impuls'), { fill: '#ffdf85', 'font-size': 13 });
      B.text(82, 246, 'neuron'); B.text(190, 404, L('muscle', 'spier'));
      // gland, blood, target cells
      const GL = '#d98a9e', HO = '#f0a53a', dot = (x, a) => B.ball(x, a, 4.6, HO);
      B.shape('M414,118 C404,92 440,76 462,88 C482,78 508,92 502,118 C510,142 484,160 462,150 C438,160 408,146 414,118Z', GL); [[436, 108], [462, 112], [484, 122], [446, 132], [470, 136]].forEach(([a, b]) => cell(B, a, b, 11, pale(GL, 0.25)));
      B.tube('M558,96 C542,156 560,210 552,270 C546,320 556,360 552,412', 46, RED); B.line('M558,90 C542,156 560,210 552,270 C546,320 556,360 552,412', '#f3b5a6', 28, { 'stroke-linecap': 'butt' });
      [[553, 108], [551, 138], [553, 172], [557, 212], [552, 250], [549, 290], [551, 330], [553, 372]].forEach(([a, b], i) => { el('ellipse', { cx: a + (i % 2 ? 5 : -5), cy: b, rx: 8, ry: 5, fill: B.S.fill('#c5302d') }, B.svg); dot(a + (i % 2 ? -7 : 7), b + 14); });
      [[508, 112], [520, 122], [514, 134]].forEach(([a, b]) => dot(a, b)); B.arrow(500, 146, 528, 156, '#fff', 2);
      [[660, 150], [660, 260], [660, 366], [452, 296]].forEach(([a, b], i) => { cell(B, a, b, 32, i === 2 ? '#7f9bd0' : i === 3 ? '#8fb574' : '#d9776a'); const d = i === 3 ? -1 : 1; [-9, 9].forEach((o) => dot(a - d * 37, b + o)); B.arrow(d > 0 ? 584 : 522, b, d > 0 ? 612 : 498, b, '#fff', 2); });
      B.text(458, 180, L('gland', 'klier')); B.lab(563, 128, 604, 98, L('hormone in the blood', 'hormoon in die bloed'), 'start', { 'font-size': 13 }); B.text(452, 352, L('target cells', 'teikenselle'));
    },

    pancreas(host, alt) {
      const B = board(host, 780, 450, alt), PA = '#e0aa6a', AC = '#dd9a86';
      B.text(180, 40, L('the pancreas', 'die pankreas'), { 'font-weight': 800, 'font-size': 16 });
      B.tube('M118,84 C70,78 48,110 50,170 C52,230 70,262 128,254 C160,248 176,240 196,244', 36, '#d58a80');
      B.shape('M84,176 C74,148 96,126 126,134 C140,120 160,132 174,126 C190,112 210,122 224,112 C242,98 258,108 274,98 C296,84 330,88 332,104 C334,120 312,128 296,134 C282,146 264,146 250,156 C234,170 216,166 202,176 C188,190 176,186 166,198 C152,222 98,222 84,176Z', PA);
      B.line('M316,106 C270,124 220,144 170,158 C130,168 100,176 70,184 M250,128 l8,14 M214,142 l-4,-16 M178,154 l6,18 M140,164 l-6,-18', '#6f9a52', 4);
      B.lab(214, 142, 250, 210, L('pancreatic duct', 'pankreasbuis'), 'start'); B.lab(56, 214, 40, 312, L('duodenum', 'duodenum'), 'start');
      // close-up
      const cx = 560, cy = 226, R = 168; el('circle', { cx: 236, cy: 132, r: 15, fill: 'none', stroke: '#fff', 'stroke-width': 1.6 }, B.svg); B.line('M240,118 L506,67 M240,146 L470,369', 'rgba(255,255,255,.4)', 1);
      const id = 'mlf' + Math.random().toString(36).slice(2, 7), cp = el('clipPath', { id }, el('defs', {}, B.svg)); el('circle', { cx, cy, r: R }, cp);
      el('circle', { cx, cy, r: R, fill: '#f6dcc3' }, B.svg); const g = el('g', { 'clip-path': 'url(#' + id + ')' }, B.svg);
      const acinus = (x, y, r, out) => { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, b = (i + 1) / 9 * 6.283, m = (a + b) / 2, p = (q, t) => (x + q * Math.cos(t)).toFixed(1) + ',' + (y + q * Math.sin(t)).toFixed(1); el('path', { d: 'M' + p(r * 0.26, a) + ' L' + p(r * 0.94, a + 0.03) + ' Q' + p(r * 1.14, m) + ' ' + p(r * 0.94, b - 0.03) + ' L' + p(r * 0.26, b) + 'Z', fill: B.S.fill(AC), stroke: dark(AC, 0.4), 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, g); el('circle', { cx: x + r * 0.76 * Math.cos(m), cy: y + r * 0.76 * Math.sin(m), r: r * 0.13, fill: '#6b4bb0' }, g); [0.42, 0.52].forEach((q) => el('circle', { cx: x + r * q * Math.cos(m + 0.1), cy: y + r * q * Math.sin(m + 0.1), r: 2, fill: '#3f7a35' }, g)); } el('circle', { cx: x, cy: y, r: r * 0.27, fill: '#cfe3b4' }, g); if (out) B.line(out, '#6f9a52', 13, {}, g), B.line(out, '#cfe3b4', 8.5, {}, g); };
      B.line('M640,398 C640,350 640,330 640,300', '#6f9a52', 24, {}, g); B.line('M640,398 C640,350 640,330 640,296', '#cfe3b4', 16, {}, g);
      acinus(690, 214, 44, 'M690,214 C680,250 652,262 640,300'); acinus(600, 338, 44, 'M600,338 C616,330 626,324 638,320'); acinus(698, 326, 42, 'M698,326 C676,330 660,330 642,334'); acinus(676, 108, 42, ''); acinus(496, 372, 40, ''); acinus(416, 306, 36, '');
      [[404, 214], [430, 116]].forEach(([a, b]) => acinus(a, b, 38, ''));
      B.tube('M380,268 C440,262 470,238 500,214 C530,186 560,160 566,120 C568,90 580,70 590,50', 17, RED, g);
      // islet of Langerhans
      for (let i = 0; i < 26; i++) { const a = i * 2.39996, r = 11.4 * Math.sqrt(i + 0.6), x = 522 + r * Math.cos(a), y = 168 + r * Math.sin(a); if (Math.abs((x - 522) * 0.72 + (y - 178) * 0.72) < 11) continue; cell(B, x, y, 10.5, i > 17 ? '#8fb0e6' : '#c9b3ec', '#5b3a9c', g); }
      for (let i = 0; i < 9; i++) B.ball(486 + i * 9.5, 224 - i * 11 + (i % 2 ? 4 : -4), 3.2, '#f0a53a', g);
      for (let i = 0; i < 6; i++) B.ball(637 + (i % 2) * 6, 308 + i * 15, 3, '#3f7a35', g);
      el('circle', { cx, cy, r: R, fill: 'none', stroke: '#fff', 'stroke-width': 1.8 }, B.svg); B.arrow(660, 402, 660, 432, '#a9d184', 2.4);
      B.lab(500, 146, 372, 26, L('islet of Langerhans', 'eiland van Langerhans'), 'middle', { 'font-weight': 800 });
      B.text(180, 356, L('Endocrine part (islets, no duct):', 'Endokriene deel (eilande, geen buis):'), { fill: '#ffc979', 'font-weight': 800 }); B.text(180, 376, L('insulin and glucagon go into the blood', 'insulien en glukagon gaan in die bloed in'), { 'font-size': 13 });
      B.text(180, 408, L('Exocrine part (with a duct):', 'Eksokriene deel (met ’n buis):'), { fill: '#a9d184', 'font-weight': 800 }); B.text(180, 428, L('digestive enzymes go to the duodenum', 'verteringsensieme gaan na die duodenum'), { 'font-size': 13 });
      B.lab(584, 66, 626, 26, L('blood capillary', 'bloedkapillêr'), 'start'); B.text(674, 424, L('duct', 'buis'), { 'text-anchor': 'start' });
    },

    implantation(host, alt) {
      const B = board(host, 800, 450, alt), TU = '#c9655f', OV = '#f2c46d';
      // oviduct with its funnel
      const tb = 'M116,232 C104,150 176,88 280,96 C370,102 430,136 512,160';
      B.tube(tb, 74, TU); B.line(tb, '#f0a9a0', 50);
      // uterus: muscle, endometrium, cavity
      B.shape('M476,92 C560,46 740,60 790,180 L790,450 L566,450 C520,380 480,300 468,214Z', '#a8423f'); B.shape('M500,128 C570,92 690,106 730,190 C742,260 736,360 724,450 L602,450 C590,360 556,270 498,190Z', '#e58f8a'); B.shape('M500,146 C570,136 640,150 662,206 C672,270 668,370 660,450 L646,450 C636,350 602,240 500,176Z', '#5b242a');
      B.line(tb + ' L532,170', '#5b242a', 42);
      [-52, -34, -14, 8, 28, 46].forEach((u, i) => B.tube('M' + (116 + u * 0.6) + ',224 Q' + (116 + u * 1.05) + ',246 ' + (116 + u * 1.15) + ',' + (268 - Math.abs(u) * 0.25 + (i % 2) * 7), 13, '#d98078'));
      B.shape('M36,340 C32,306 70,290 112,296 C152,300 176,322 168,352 C160,384 114,394 78,384 C54,378 38,364 36,340Z', '#d8b8a4'); [[70, 334, 9], [98, 360, 12], [136, 350, 15], [128, 318, 7]].forEach(([x, y, r]) => { B.ball(x, y, r, '#c98f7c'); B.ball(x, y, r * 0.45, OV); });
      const zona = (x, y, r) => { el('circle', { cx: x, cy: y, r: r + 4, fill: '#ffeeda', 'fill-opacity': 0.55, stroke: '#ffe6c4', 'stroke-width': 1.2 }, B.svg); };
      B.ball(108, 276, 9, OV); B.arrow(108, 262, 112, 226, '#fff', 2);
      // ovum with sperm cells
      zona(136, 158, 17); B.ball(136, 158, 17, OV); B.ball(134, 156, 6, '#8a5bbf');
      [[-32, -10, 0.3], [-26, 16, -0.5], [4, -31, 1.4], [27, -16, 2.6], [20, 24, -2.3]].forEach(([u, v, a]) => { const g = el('g', { transform: 'translate(' + (136 + u) + ',' + (158 + v) + ') rotate(' + a * 57.3 + ')' }, B.svg); el('path', { d: 'M-4,0 q-5,-4 -10,0 t-10,0', fill: 'none', stroke: '#cfe6ff', 'stroke-width': 1.5 }, g); el('ellipse', { rx: 5, ry: 3.2, fill: '#cfe6ff' }, g); });
      const at = (x, y, r, cells) => { zona(x, y, r); cells.forEach(([u, v, q]) => { el('circle', { cx: x + u * r, cy: y + v * r, r: q * r, fill: B.S.fill(OV), stroke: dark(OV, 0.45), 'stroke-width': 0.9 }, B.svg); el('circle', { cx: x + u * r, cy: y + v * r, r: q * r * 0.32, fill: '#8a5bbf' }, B.svg); }); };
      at(206, 108, 16, [[0, 0, 1]]); at(268, 95, 16, [[-0.45, 0, 0.54], [0.45, 0, 0.54]]); at(330, 101, 16, [[-0.42, -0.42, 0.5], [0.42, -0.42, 0.5], [-0.42, 0.42, 0.5], [0.42, 0.42, 0.5]]);
      const mor = []; for (let i = 0; i < 13; i++) { const a = i * 2.4, r = 0.2 * Math.sqrt(i) * 1.02; mor.push([r * Math.cos(a), r * Math.sin(a), 0.29]); } at(398, 120, 17, mor);
      const blast = (x, y, r, rot) => { const g = el('g', { transform: 'translate(' + x + ',' + y + ') rotate(' + rot + ')' }, B.svg); el('circle', { r: r, fill: '#bfe0f5' }, g); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; el('ellipse', { cx: r * Math.cos(a), cy: r * Math.sin(a), rx: r * 0.13, ry: r * 0.2, transform: 'rotate(' + a * 57.3 + ' ' + r * Math.cos(a) + ' ' + r * Math.sin(a) + ')', fill: B.S.fill(OV), stroke: dark(OV, 0.45), 'stroke-width': 0.8 }, g); } [[0.62, 0], [0.5, 0.3], [0.5, -0.3], [0.32, 0.12], [0.34, -0.14], [0.68, 0.34], [0.68, -0.34]].forEach(([u, v]) => el('circle', { cx: u * r, cy: v * r, r: r * 0.18, fill: B.S.fill('#d9776a'), stroke: '#6e2a24', 'stroke-width': 0.8 }, g)); };
      blast(560, 170, 22, 20); blast(684, 268, 26, 0);
      [[728, 226], [732, 268], [730, 312]].forEach(([x, y]) => B.tube('M770,' + (y + 8) + ' C750,' + y + ' 742,' + (y + 10) + ' ' + (x - 10) + ',' + y, 5, RED));
      B.line('M172,142 l8,-7 M232,100 l8,-2 M296,97 l8,1 M358,108 l9,3', '#fff', 1.6);
      const f = { 'font-size': 13.5 };
      B.lab(130, 142, 122, 44, L('1  fertilisation in the oviduct', '1  bevrugting in die eierleier'), 'middle', { 'font-weight': 800 }); B.lab(206, 118, 206, 196, L('2  zygote', '2  sigoot'), 'middle', f); B.lab(270, 106, 292, 222, L('3  cell divisions (mitosis)', '3  selverdelings (mitose)'), 'middle', f); B.line('M328,113 L306,208', SOFT, 1.1);
      B.lab(398, 104, 388, 40, L('4  morula: solid ball', '4  morula: soliede bal'), 'middle', f); B.lab(556, 156, 588, 30, L('5  blastocyst: hollow ball', '5  blastosist: hol bal'), 'middle', f); B.lab(672, 284, 530, 404, L('6  implantation', '6  inplanting'), 'end', { 'font-weight': 800 });
      B.lab(706, 380, 530, 430, 'endometrium', 'end', f); B.lab(776, 352, 530, 356, L('muscle wall of the uterus', 'spierwand van die uterus'), 'end', f); B.lab(100, 384, 104, 424, L('ovary', 'ovarium'), 'middle', f); B.lab(64, 252, 196, 290, L('funnel of the oviduct', 'tregter van die eierleier'), 'start', f);
    },

    cycle(host, alt) {
      const B = board(host, 780, 500, alt), x0 = 96, x1 = 760, X = (d) => x0 + (d - 1) / 27 * (x1 - x0), G = (d, m, s) => Math.exp(-(d - m) * (d - m) / (2 * s * s));
      const C = [['FSH', '#7cb8ff', (d) => 0.13 + 0.13 * G(d, 3, 3) + 0.27 * G(d, 13, 0.9), 3.4, -9], ['LH', '#f5b23d', (d) => 0.08 + 0.84 * G(d, 13, 0.85), 14.6, 0], [L('oestrogen', 'estrogeen'), '#f07ba8', (d) => 0.07 + 0.62 * G(d, 11.7, 2.3) + 0.36 * G(d, 21, 3.2), 8.2, 0], [L('progesterone', 'progesteroon'), '#7bd88f', (d) => 0.03 + 0.8 * G(d, 21.3, 3), 24.6, 0]];
      const top = 40, bot = 220, Y = (v) => bot - v * (bot - top);
      const row = (y, h, s) => { el('rect', { x: x0, y, width: x1 - x0, height: h, rx: 6, fill: '#121826' }, B.svg); const t = B.text(0, 0, s, { 'font-size': 13, fill: SOFT, transform: 'translate(' + 30 + ',' + (y + h / 2) + ') rotate(-90)' }); return t; };
      row(top - 8, bot - top + 14, L('hormone level', 'hormoonvlak')); row(248, 70, L('in the ovary', 'in die ovarium')); row(340, 90, 'endometrium');
      B.line('M' + X(14) + ',26 V430', 'rgba(255,255,255,.6)', 1.4, { 'stroke-dasharray': '5 5' }); B.text(X(14), 20, L('ovulation (day 14)', 'ovulasie (dag 14)'), { 'font-weight': 800 });
      C.forEach(([, col, f]) => { let d = ''; for (let i = 0; i <= 270; i++) { const q = 1 + i / 10; d += (i ? 'L' : 'M') + X(q).toFixed(1) + ',' + Y(f(q)).toFixed(1); } B.line(d, col, 3); });
      B.text(X(3.2), Y(0.26) - 9, 'FSH', { fill: C[0][1], 'font-weight': 800 }); B.text(X(14) + 10, 52, 'LH', { fill: C[1][1], 'font-weight': 800, 'text-anchor': 'start' }); B.text(X(9), Y(0.45), C[2][0], { fill: C[2][1], 'font-weight': 800, 'text-anchor': 'end' }); B.text(X(24), Y(0.66), C[3][0], { fill: C[3][1], 'font-weight': 800, 'text-anchor': 'start' });
      // follicle to corpus luteum
      const fy = 276; [[2.2, 8], [5, 11], [8, 15], [11.2, 19]].forEach(([d, r], i) => { B.ball(X(d), fy, r, '#d98a9e'); if (i > 1) el('circle', { cx: X(d) + r * 0.15, cy: fy - r * 0.1, r: r * 0.6, fill: '#bfe0f5' }, B.svg); B.ball(X(d) - (i > 1 ? r * 0.42 : 0), fy + (i > 1 ? r * 0.3 : 0), Math.max(3.5, r * 0.3), '#f2c46d'); });
      el('path', { d: 'M' + (X(14) + 9) + ',' + (fy - 14) + ' A19,19 0 1,1 ' + (X(14) - 4) + ',' + (fy - 18), fill: '#6d3745', stroke: '#d98a9e', 'stroke-width': 6, 'stroke-linecap': 'round' }, B.svg); B.ball(X(14) + 21, fy - 17, 6, '#f2c46d');
      [[17.4, 16], [20.6, 19], [23.8, 15], [26.6, 9]].forEach(([d, r], i) => { let p = ''; for (let k = 0; k <= 48; k++) { const a = k / 48 * 6.283, q = r * (1 + 0.13 * Math.cos(8 * a)); p += (k ? 'L' : 'M') + (X(d) + q * Math.cos(a)).toFixed(1) + ',' + (fy + q * Math.sin(a)).toFixed(1); } B.shape(p + 'Z', i === 3 ? '#b9a98c' : '#e8b72e'); el('circle', { cx: X(d), cy: fy, r: r * 0.32, fill: i === 3 ? '#8f8068' : '#a87a10' }, B.svg); });
      const f = { 'font-size': 13 }; B.text(X(6.4), 312, L('follicle grows', 'follikel groei'), f); B.text(X(21), 312, L('corpus luteum', 'corpus luteum'), f);
      // endometrium
      const th = (d) => d < 5 ? 58 - 42 * (d - 1) / 4 : d < 14 ? 16 + 34 * (d - 5) / 9 : d < 25 ? 50 + 24 * Math.min(1, (d - 14) / 6) : 74 - 5 * (d - 25);
      let e = 'M' + X(1) + ',428'; for (let i = 0; i <= 135; i++) { const d = 1 + i / 5; e += 'L' + X(d).toFixed(1) + ',' + (428 - th(d) - (d < 5 ? 3 * Math.sin(i * 2.1) : 1.2 * Math.sin(i))).toFixed(1); } B.shape(e + 'L' + X(28) + ',428Z', '#cf5a5a');
      for (let d = 2; d < 28; d += 1.35) { const h = th(d) - 9; if (h > 8) B.line('M' + X(d) + ',424 q5,' + -h / 4 + ' 0,' + -h / 2 + ' t0,' + -h / 2, '#7c2226', 1.8); }
      B.text(X(3), 448, L('menstruation', 'menstruasie'), f); B.text(X(9.5), 448, L('lining thickens', 'voering verdik'), f); B.text(X(21), 448, L('lining thick and rich in blood', 'voering dik en ryk aan bloed'), f);
      [1, 5, 10, 14, 20, 25, 28].forEach((d) => { B.line('M' + X(d) + ',458 v6', SOFT, 1.2); B.text(X(d), 480, String(d), { 'font-size': 13 }); }); B.text(50, 480, L('day', 'dag'), { 'font-size': 13, fill: SOFT });
    },

    male(host) { MLRepro.mount(host, { sex: 'm' }); }, female(host) { MLRepro.mount(host, { sex: 'f' }); },
    eye(host) { MLSense.mount(host, { organ: 'eye' }); }, ear(host) { MLSense.mount(host, { organ: 'ear' }); },
    glands(host) {
      const fig = MLBody.mount(host, { glands: true, sex: 'f', regions: false, legend: [], focus: ['hypothalamus', 'pituitary', 'thyroid', 'adrenals', 'islets', 'ovaries'] });
      // the male glands in an inset, since one body cannot show both
      const s = fig.svg, S = MLShade(s), id = 'mlg' + Math.random().toString(36).slice(2, 7), c = el('clipPath', { id }, el('defs', {}, s)); el('circle', { cx: 58, cy: 330, r: 44 }, c);
      el('circle', { cx: 58, cy: 330, r: 44, fill: '#0a0f1c' }, s); const g = el('g', { 'clip-path': 'url(#' + id + ')' }, s), k = el('g', { transform: 'translate(58,330) scale(1.5) translate(-160,-338)' }, g);
      const body = s.querySelector('g path'); if (body) k.appendChild(body.cloneNode(true));
      S.shape('M150,329 C147,342 151,354 160,354 C169,354 173,342 170,329Z', '#39456a', k); S.shape('M151,342 C151,335 159,335 159,342 C159,349 151,349 151,342Z M161,342 C161,335 169,335 169,342 C169,349 161,349 161,342Z', '#f472b6', k);
      el('circle', { cx: 58, cy: 330, r: 44, fill: 'none', stroke: 'rgba(226,232,240,.7)', 'stroke-width': 1.2 }, s);
      const t = el('text', { x: 58, y: 388, 'font-size': 10.5, 'font-weight': 600, fill: '#e8edf9', 'text-anchor': 'middle' }, s); t.textContent = L('testes (male)', 'testes (manlik)');
    },
  };

  function run() { document.querySelectorAll('.life-fig[data-fig]').forEach((h) => { const f = FIG[h.dataset.fig]; if (f && !h.dataset.done) { h.dataset.done = '1'; f(h, h.dataset.alt || ''); const s = h.querySelector('svg'); if (s && h.dataset.alt) s.setAttribute('aria-label', h.dataset.alt); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.MLLifeFig = FIG;
})();
