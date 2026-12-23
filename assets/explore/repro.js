/* The Magic Lab — human reproductive systems, drawn the way textbooks and exam papers show them.
 *
 * Male: side view (sagittal section) with the front of the body on the LEFT. The vas deferens runs
 * from the epididymis up the spermatic cord, loops over the ureter and behind the bladder, joins the
 * seminal vesicle duct and enters the urethra inside the prostate. Cowper's gland sits below the prostate.
 * Female: front view (coronal section). The oviducts open beside, not onto, the ovaries (fimbriae).
 *
 * Usage:  const fig = MLRepro.mount(el, { sex: 'm' | 'f', onPick: id => … });  fig.focus(['testis']);
 * Part ids: testis epididymis vasdeferens seminalvesicle prostate cowper urethra penis scrotum
 *           ovary oviduct uterus endometrium cervix vagina   (context: bladder ureter rectum pubic)
 */
(function () {
  'use strict';
  const AF = /\.af\.html$/i.test(location.pathname) || /^af/i.test(document.documentElement.lang || '');
  const L = (en, af) => (AF ? af : en);
  const NS = 'http://www.w3.org/2000/svg';
  const CTX = '#7b8595', SKIN = '#d9a08a', FLESH = '#5b3a3f';

  // [id, colour, path, tube width or 0, label en, label af, anchor x, anchor y, side]; how a part is drawn is in DRAW
  const MALE = [
    ['skin', null],
    ['rectum', CTX, '', 0, 'rectum', 'rektum', 276, 112, 'R'],
    ['pubic', CTX, '', 0, 'pubic bone', 'skaambeen', 124, 150, 'L'],
    ['ureter', CTX, 'M256,-2 C250,36 240,72 216,102', 4],
    ['bladder', CTX, '', 0, 'bladder', 'blaas', 168, 84, 'L'],
    ['seminalvesicle', '#a78bfa', '', 0, 'seminal vesicle', 'saadblasie', 243, 104, 'R'],
    ['prostate', '#c987d6', '', 0, 'prostate gland', 'prostaatklier', 203, 154, 'R'],
    ['cowper', '#e58ae0', '', 0, 'Cowper’s gland', 'Cowper se klier', 206, 188, 'R'],
    ['scrotum', null, '', 0, 'scrotum', 'skrotum', 140, 285, 'L'],
    ['testis', '#e8c48f', '', 0, 'testis', 'testis', 156, 264, 'L'],
    ['epididymis', '#7fb0ea', '', 0, 'epididymis', 'epididimis', 185, 256, 'R'],
    ['penis', '#cf6b74', '', 0, 'penis', 'penis', 97, 234, 'L'],
    ['urethra', '#fbd24e', 'M182,122 C183,140 184,158 183,172 C182,186 174,190 160,192 C140,195 122,208 113,232 C107,250 102,264 94,284', 2.8, 'urethra', 'uretra', 132, 202, 'L'],
    ['vasdeferens', '#3cc795', 'M176,284 C194,274 198,246 188,224 C178,206 142,198 122,182 C108,168 104,142 105,114 C107,70 132,30 180,28 C226,27 246,58 238,88 C232,110 216,124 202,136 C195,142 189,147 184,153', 3.4, 'vas deferens (sperm duct)', 'saadbuis (vas deferens)', 105, 112, 'L'],
  ];
  const FEMALE = [
    ['tissue', null],
    ['ligament', CTX, 'M129,117 C142,116 152,112 166,106 M291,117 C278,116 268,112 254,106', 3],
    ['vagina', '#e07f97', '', 0, 'vagina', 'vagina', 239, 270, 'R'],
    ['uterus', '#c9555b', '', 0, 'uterus (muscular wall)', 'uterus (spierwand)', 230, 166, 'R'],
    ['endometrium', '#f3a9a4', '', 0, 'endometrium (lining)', 'endometrium (voering)', 221, 151, 'R'],
    ['cervix', '#e3a857', '', 0, 'cervix', 'serviks', 228, 216, 'R'],
    ['ovary', '#ecd3ae', '', 0, 'ovary', 'ovarium', 90, 124, 'L'],
    ['oviduct', '#e58a5c', '', 0, 'oviduct (Fallopian tube)', 'eierleier (Fallopiusbuis)', 112, 52, 'L'],
  ];

  const mix = (a, b, t) => MLShade.mix(a, b, t), dark = (c, t) => mix(c, '#000000', t), pale = (c, t) => mix(c, '#ffffff', t);
  const line = (d, col, w, p, a) => el('path', Object.assign({ d: d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, a || {}), p);
  const wavy = (cx, cy, r, n) => { let d = ''; for (let i = 0; i <= n * 6; i++) { const a = i / 6 * 2.1 + n, q = r * (0.25 + 0.75 * i / (n * 6)); d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1); } return d; };

  // each part: (group, shading helper, colour)
  const DRAW = {
    skin(g, S) {
      const d = 'M94,-4 C90,50 92,100 99,140 C103,160 112,174 124,184 L150,216 L190,222 C214,236 238,238 262,240 C270,236 276,238 282,244 C312,250 338,226 344,184 C350,120 346,60 340,-4Z';
      el('path', { d: d, fill: FLESH, stroke: SKIN, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
      line('M104,0 C100,52 102,98 108,132', '#c79a55', 5, g, { 'stroke-opacity': 0.55 });   // fat under the skin
      el('path', { d: 'M126,20 C150,6 236,4 262,14 C254,60 262,110 262,150 C252,166 236,160 226,146 C214,176 156,172 146,132 C132,118 118,60 126,20Z', fill: '#38252b', 'fill-opacity': 0.75 }, g);
      [[322, 14, 0.15], [326, 44, 0.05], [324, 74, -0.15], [316, 102, -0.32], [303, 126, -0.5]].forEach(([x, y, a], i) => { const k = 1 - i * 0.1; el('rect', { x: -10 * k, y: -12 * k, width: 20 * k, height: 24 * k, rx: 5, fill: S.fill('#8d95a1'), stroke: '#3c434e', 'stroke-width': 1.1, transform: 'translate(' + x + ',' + y + ') rotate(' + -a * 57 + ')' }, g); });
    },
    rectum(g, S, c) { const d = 'M292,-4 C268,34 282,84 276,130 C272,164 266,190 272,240'; S.tube(d, 27, c, g); line(d, dark(c, 0.62), 10, g); line('M284,34 l-9,3 M273,74 l9,4 M281,112 l-9,4 M269,158 l8,3', dark(c, 0.35), 2.4, g); },
    pubic(g, S, c) { S.shape('M116,126 C128,120 140,132 141,150 C142,168 134,180 124,176 C114,172 110,156 111,142 C112,133 113,128 116,126Z', pale(c, 0.12), g); [[121, 136], [130, 138], [119, 148], [134, 151], [121, 160], [130, 164], [126, 171]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 2, fill: dark(c, 0.45) }, g)); },
    bladder(g, S, c) {
      S.shape('M144,90 C142,58 162,42 186,44 C212,46 226,68 222,94 C220,114 204,122 190,128 L176,128 C158,122 146,112 144,90Z', c, g);
      el('path', { d: 'M152,90 C151,66 166,52 186,53 C206,54 217,72 214,92 C212,106 198,114 187,119 L185,128 L180,128 L178,119 C164,114 153,106 152,90Z', fill: dark(c, 0.62), stroke: pale(c, 0.25), 'stroke-width': 1 }, g);
      line('M160,76 C170,70 180,74 190,70 M156,92 C170,88 186,94 208,88 M164,106 C176,102 190,106 202,102', dark(c, 0.35), 1.4, g);
    },
    seminalvesicle(g, S, c) { const d = 'M206,138 C214,130 226,136 225,125 C224,115 238,121 238,110 C238,99 252,104 250,92'; S.tube(d, 14, c, g); [[212, 134], [224, 129], [231, 118], [240, 111], [247, 99]].forEach(([x, y], i) => line('M' + (x - 4) + ',' + (y - 3) + ' q4,-3 7,1', dark(c, 0.4), 1.2, g)); },
    prostate(g, S, c) { S.shape('M160,148 C158,132 170,124 184,126 C200,124 212,134 211,150 C210,166 198,175 184,174 C170,175 161,164 160,148Z', c, g); [[169, 142], [170, 156], [177, 166], [196, 137], [203, 146], [195, 165], [200, 158], [173, 134]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 2.1, fill: dark(c, 0.3) }, g)); line('M179,128 C180,146 180,160 179,174 M188,128 C189,146 189,160 188,173', dark(c, 0.35), 1, g); },
    cowper(g, S, c) { line('M202,188 C194,192 186,193 176,191', c, 1.6, g); el('circle', { cx: 206, cy: 187, r: 5.6, fill: S.fill(c), stroke: dark(c, 0.5), 'stroke-width': 1 }, g); },
    scrotum(g, S) {
      S.shape('M138,206 C120,226 118,262 130,284 C144,306 182,306 196,284 C206,262 204,234 190,212 C174,202 154,200 138,206Z', SKIN, g, { 'stroke-width': 1.4 });
      el('path', { d: 'M144,216 C130,232 128,260 138,278 C150,295 178,295 189,278 C197,260 196,236 185,220 C172,212 156,210 144,216Z', fill: '#4a2c33' }, g);
      line('M125,250 q4,3 1,7 M128,270 q5,2 4,7 M142,292 q5,-1 7,4 M166,300 q3,-4 8,-3 M190,286 q3,-5 8,-5 M200,256 q-4,3 -2,7', dark(SKIN, 0.35), 1.1, g);
    },
    testis(g, S, c) {
      el('ellipse', { cx: 161, cy: 256, rx: 19, ry: 26, fill: S.fill(c), stroke: '#fbf3e4', 'stroke-width': 2.6, transform: 'rotate(8 161 256)' }, g);
      const hub = [177, 254];   // lobules open towards the epididymis
      [[158, 233], [146, 243], [143, 257], [148, 271], [162, 280]].forEach(([x, y]) => line('M' + x + ',' + y + ' L' + hub, '#fbf3e4', 1, g));
      [[163, 239, 5], [153, 246, 5.4], [152, 257, 5.4], [156, 269, 5.4], [167, 272, 4.6], [164, 254, 4.6]].forEach(([x, y, q], i) => line(wavy(x, y, q, 4), dark(c, 0.42), 0.9, g, { transform: 'rotate(' + i * 40 + ' ' + x + ' ' + y + ')' }));
    },
    epididymis(g, S, c) { const p = [[150, 232, 6], [162, 227, 11], [176, 231, 11], [184, 243, 7], [186, 258, 6], [183, 272, 7], [176, 284, 6]]; S.shape(MLShade.taper(p), c, g); const q = MLShade.along(p, 7); q.forEach((v, i) => { if (i % 2) return; const n = q[Math.min(q.length - 1, i + 1)], b = q[Math.max(0, i - 1)], l = Math.hypot(n[0] - b[0], n[1] - b[1]) || 1, k = v[2] * 0.34; line('M' + (v[0] - (n[1] - b[1]) / l * k).toFixed(1) + ',' + (v[1] + (n[0] - b[0]) / l * k).toFixed(1) + ' L' + (v[0] + (n[1] - b[1]) / l * k).toFixed(1) + ',' + (v[1] - (n[0] - b[0]) / l * k).toFixed(1), dark(c, 0.4), 0.9, g); }); },
    penis(g, S, c) {
      S.shape(MLShade.taper([[148, 189, 34], [124, 201, 38], [108, 226, 37], [99, 252, 34]]), SKIN, g);
      const cav = [[160, 180, 8], [134, 182, 13], [112, 200, 14], [101, 226, 14], [92, 254, 12]];
      S.shape(MLShade.taper(cav), c, g); const q = MLShade.along(cav, 9); q.forEach((v, i) => { if (i > 2 && i < q.length - 2) el('circle', { cx: v[0] + (i % 3 - 1) * 3.4, cy: v[1] + (i % 2 ? 2 : -2), r: 1.2, fill: dark(c, 0.4) }, g); });
      S.shape(MLShade.taper([[182, 190, 13], [160, 192, 13], [134, 201, 10], [115, 228, 10], [105, 258, 10]]), pale(c, 0.35), g);
      S.shape('M77,256 C86,246 110,250 118,261 C119,275 108,287 95,289 C82,287 72,270 77,256Z', pale(c, 0.22), g);
    },
    tissue(g) {
      [1, -1].forEach((s) => { const m = el('g', s < 0 ? { transform: 'translate(420,0) scale(-1,1)' } : {}, g); el('path', { d: 'M166,78 C136,50 82,44 62,88 C76,124 104,152 186,172 C184,140 164,110 166,78Z', fill: '#b9766a', 'fill-opacity': 0.24, stroke: '#d9a08a', 'stroke-opacity': 0.35, 'stroke-width': 1 }, m); line('M80,98 C104,124 140,140 176,150 M108,62 C116,86 140,120 178,134', '#cf6b6b', 0.9, m, { 'stroke-opacity': 0.5 }); });
    },
    vagina(g, S, c) {
      S.shape('M181,212 C170,212 169,226 172,240 C177,264 179,286 178,308 L242,308 C241,286 243,264 248,240 C251,226 250,212 239,212Z', c, g);
      el('path', { d: 'M181,222 C179,246 192,262 194,308 L226,308 C228,262 241,246 239,222Z', fill: '#5a2331', stroke: pale(c, 0.35), 'stroke-width': 1.2 }, g);
      for (let i = 0; i < 6; i++) { const y = 252 + i * 9.5, o = Math.max(0, 5 - i) * 0.9; line('M' + (193 - o) + ',' + y + ' q5,3 9,0 M' + (227 + o) + ',' + y + ' q-5,3 -9,0', pale(c, 0.12), 2.6, g); }
    },
    uterus(g, S, c) {
      S.shape('M210,54 C182,50 160,60 155,80 C153,100 171,130 184,160 C190,174 190,184 187,200 L233,200 C230,184 230,174 236,160 C249,130 267,100 265,80 C260,60 238,50 210,54Z', c, g);
      line('M168,74 C184,60 236,60 252,74 M163,86 C166,108 180,134 190,162 M257,86 C254,108 240,134 230,162 M176,66 C194,57 226,57 244,66 M168,100 C176,122 186,142 193,170 M252,100 C244,122 234,142 227,170', dark(c, 0.3), 1.1, g);
    },
    endometrium(g, S, c) {
      S.shape('M174,86 C192,76 228,76 246,86 C241,110 226,140 219,174 C217,188 216,192 215,198 L205,198 C204,192 203,188 201,174 C194,140 179,110 174,86Z', c, g);
      el('path', { d: 'M184,92 C198,87 222,87 236,92 C228,114 216,138 212.5,186 L207.5,186 C204,138 192,114 184,92Z', fill: '#4a1820', stroke: dark(c, 0.3), 'stroke-width': 0.8 }, g);
      [[184, 100, 1], [190, 114, 1], [196, 130, 1], [201, 148, 1], [236, 100, -1], [230, 114, -1], [224, 130, -1], [219, 148, -1]].forEach(([x, y, s]) => line('M' + x + ',' + y + ' q' + -3 * s + ',3 ' + -5 * s + ',1', '#b8434d', 1, g));
    },
    cervix(g, S, c) {
      S.shape('M187,194 C183,208 182,224 188,234 C194,243 226,243 232,234 C238,224 237,208 233,194Z', c, g);
      el('path', { d: 'M207.5,192 C204,206 204,222 208,239 L212,239 C216,222 216,206 212.5,192Z', fill: '#4a1820' }, g); line('M194,202 C191,214 192,224 196,232 M226,202 C229,214 228,224 224,232', dark(c, 0.28), 1.1, g);
    },
    ovary(g, S, c) {
      const d = 'M76,120 C76,106 92,100 108,103 C124,105 132,112 131,121 C129,133 114,139 98,137 C85,135 76,130 76,120Z';
      S.shape(d, c, g);   // cut open: follicles at different stages and a corpus luteum
      [[88, 113, 3], [96, 109, 2.2], [84, 121, 2.2], [104, 131, 3.4], [94, 131, 2.6]].forEach(([x, y, q]) => { el('circle', { cx: x, cy: y, r: q + 1, fill: '#d98a9e' }, g); el('circle', { cx: x, cy: y, r: q * 0.5, fill: '#fff3c4' }, g); });
      el('circle', { cx: 109, cy: 114, r: 7.4, fill: '#d98a9e', stroke: '#8d4a5c', 'stroke-width': 0.9 }, g); el('circle', { cx: 110, cy: 113, r: 5, fill: '#cfe6f5' }, g); el('circle', { cx: 107, cy: 116, r: 2, fill: '#fff3c4', stroke: '#8d4a5c', 'stroke-width': 0.6 }, g);
      el('circle', { cx: 121, cy: 124, r: 5, fill: S.fill('#efb92c'), stroke: '#8a6510', 'stroke-width': 0.8 }, g);
      const m = el('g', { transform: 'translate(420,0) scale(-1,1)' }, g); S.shape(d, c, m); line('M88,112 q6,-4 12,-2 M96,126 q8,3 14,-1 M112,113 q5,1 8,5', dark(c, 0.25), 1.2, m);   // the other one is whole
    },
    oviduct(g, S, c) {
      const p = [[166, 80, 8], [148, 68, 8], [128, 56, 11], [104, 50, 15], [80, 56, 16], [66, 74, 16], [64, 92, 20]];
      [1, -1].forEach((s) => {
        const m = el('g', s < 0 ? { transform: 'translate(420,0) scale(-1,1)' } : {}, g);
        [[54, 90, 48, 112], [60, 94, 57, 119], [66, 95, 67, 121], [71, 94, 77, 117], [75, 90, 87, 109]].forEach(([x, y, u, v]) => S.shape(MLShade.taper([[x, y, 8], [(x + u) / 2 + 1, (y + v) / 2, 6], [u, v, 4.5]]), pale(c, 0.12), m));
        S.shape(MLShade.taper(p), c, m);
        if (s > 0) { el('path', { d: MLShade.taper(p, 0.46), fill: '#5a2318' }, m); const q = MLShade.along(p, 6); q.forEach((v, i) => { if (i % 2 && i > 5) el('circle', { cx: v[0] + (i % 4 === 1 ? 2.4 : -2.4), cy: v[1] + (i % 4 === 1 ? 2.4 : -2.4), r: 1.3, fill: pale(c, 0.3) }, m); }); }
      });
    },
  };

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function mount(host, opts) {
    opts = opts || {};
    const male = opts.sex !== 'f';
    host.innerHTML = '';
    host.setAttribute('data-ml-no-theme', '');
    const svg = el('svg', { viewBox: '0 0 620 312', role: 'img', 'aria-label': male
      ? L('Side view of the male reproductive system', 'Syaansig van die manlike voortplantingstelsel')
      : L('Front view of the female reproductive system', 'Vooraansig van die vroulike voortplantingstelsel') }, host);
    svg.style.cssText = 'display:block;width:100%;height:auto;max-height:520px;background:#040710;border-radius:10px;font-family:"Cabinet Grotesk",system-ui,sans-serif';
    const slide = window.MLFigScroll ? MLFigScroll(svg, 560) : null;   // phones: keep the labels readable
    const g = el('g', { transform: 'translate(' + (male ? 162 : 110) + ',4)' }, svg);
    const S = MLShade(svg), parts = male ? MALE : FEMALE, els = {};
    parts.forEach(p => {
      const [id, col, d, tube] = p;
      const grp = el('g', {}, g);
      if (DRAW[id]) DRAW[id](grp, S, col);
      else S.tube(d, tube + 1, col, grp);
      if (!p[4]) { if (id !== 'ureter' && id !== 'ligament') return; }
      if (opts.onPick && p[4]) {
        grp.style.cursor = 'pointer';
        grp.addEventListener('click', () => opts.onPick(id));
      }
      els[id] = { grp: grp, p: p };
    });
    const labels = el('g', {}, g);
    const note = document.createElement('div');
    note.style.cssText = 'margin-top:8px;font-size:12px;color:inherit;opacity:.82';
    note.textContent = male
      ? L('Side view (section): the front of the body is on the left. Grey structures are not part of the reproductive system.', 'Syaansig (snit): die voorkant van die liggaam is links. Grys strukture is nie deel van die voortplantingstelsel nie.')
      : L('Front view (section): the body’s right side is on your left.', 'Vooraansig (snit): die liggaam se regterkant is aan jou linkerkant.');
    host.appendChild(note);

    function focus(ids) {
      ids = ids || [];
      labels.innerHTML = '';
      for (const id in els) {
        const on = ids.indexOf(id) >= 0, ctx = !els[id].p[1] || els[id].p[1] === CTX;
        els[id].grp.setAttribute('opacity', !ids.length || on ? 1 : ctx ? 0.7 : 0.35);
      }
      const show = (ids.length ? ids : Object.keys(els)).map(id => els[id]).filter(e => e && e.p[4]);
      ['L', 'R'].forEach(side => {
        let last = -1e9;
        show.filter(e => e.p[8] === side).sort((a, b) => a.p[7] - b.p[7]).forEach(e => {
          const p = e.p, y = Math.max(p[7], last + 15); last = y;
          const ex = side === 'L' ? (male ? -2 : 34) : (male ? 354 : 376);
          el('path', { d: 'M' + p[6] + ',' + p[7] + ' L' + ex + ',' + y, fill: 'none', stroke: 'rgba(226,232,240,.7)', 'stroke-width': 0.8 }, labels);
          el('circle', { cx: p[6], cy: p[7], r: 1.8, fill: '#fff' }, labels);
          const t = el('text', { x: side === 'L' ? ex - 4 : ex + 4, y: y + 4, 'font-size': 11, 'font-weight': ids.indexOf(p[0]) >= 0 ? 700 : 500,
            fill: ids.indexOf(p[0]) >= 0 ? '#ffffff' : ids.length ? 'rgba(226,232,240,.75)' : '#e8edf6', 'text-anchor': side === 'L' ? 'end' : 'start' }, labels);
          t.textContent = L(p[4], p[5]);
          if (slide && ids.length) { const o = male ? 162 : 110; slide.show(p[6] + o, ex + o + (side === 'L' ? -50 : 50)); }
        });
      });
    }
    if (slide) slide.show(120, 500);
    focus(opts.focus || []);
    return { focus: focus, svg: svg };
  }

  window.MLRepro = { mount: mount };
})();
