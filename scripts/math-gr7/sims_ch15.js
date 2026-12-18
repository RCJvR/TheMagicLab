// Grade 7 Math Magician, Chapter 15 sims (global graphs): one graph figure, data makers for the shared engine `multi`, and the custom sim s1504. d.w is in hundredths.
const { inp, sel } = require('./sims_ch10.js');
Object.assign(exports, { inp, sel });
/* Graph. o = { P: points in data units, X, Y: ends of the axes, xt, yt: steps of the numbers (0 = none), xl, yl: axis names, S: names for the parts between the points, w, g: no line yet } */
exports.gr = function (o) {
  const x0 = 46, y0 = 34, W = 300, H = 180, X = v => x0 + v / o.X * W, Y = v => y0 + H - v / o.Y * H, f = v => v.toFixed(1), ln = (a, b, c, d, s, k) => '<line x1="' + f(a) + '" y1="' + f(b) + '" x2="' + f(c) + '" y2="' + f(d) + '" stroke="currentColor" stroke-width="' + s + '"' + (k ? ' stroke-opacity=".25"' : '') + '/>', tx = (x, y, t, a, z) => '<text x="' + f(x) + '" y="' + f(y) + '" font-size="' + (z || 15) + '" font-weight="700" text-anchor="' + a + '" fill="currentColor">' + t + '</text>'; let g = '';
  if (o.xt) for (let v = 0; v <= o.X + 1e-9; v += o.xt) g += ln(X(v), y0, X(v), y0 + H, 1.2, 1) + tx(X(v), y0 + H + 19, String(Math.round(v * 100) / 100).replace('.', ','), 'middle');
  if (o.yt) for (let v = 0; v <= o.Y + 1e-9; v += o.yt) g += ln(x0, Y(v), x0 + W, Y(v), 1.2, 1) + (v ? tx(x0 - 7, Y(v) + 5, v, 'end') : '');
  g += ln(x0, y0 - 8, x0, y0 + H, 2.5) + ln(x0, y0 + H, x0 + W + 8, y0 + H, 2.5) + tx(6, 16, o.yl, 'start') + tx(x0 + W + 8, y0 + H + (o.xt ? 40 : 22), o.xl, 'end');
  if (o.P && o.P.length > 1) g += '<polyline points="' + o.P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>';
  (o.S || []).forEach((s, i) => { const a = o.P[i], b = o.P[i + 1], up = b[1] > a[1], mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2; g += tx(mx + (a[1] === b[1] ? 0 : up ? -14 : 14), my - 8, s, 'middle', 19); });
  return '<svg viewBox="0 0 366 ' + (y0 + H + (o.xt ? 46 : 28)) + '" style="width:100%;max-width:' + (o.w || 420) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Points of a curve: kind 0 straight up, 1 straight down, 2 level, 3 up and steeper, 4 up and flatter, 5 down and flatter */
exports.cv = k => Array.from({ length: 25 }, (_, i) => { const x = i / 24; return [x, [0.05 + 0.85 * x, 0.9 - 0.8 * x, 0.55, 0.05 + 0.85 * x ** 2.6, 0.05 + 0.85 * (1 - (1 - x) ** 2.6), 0.06 + 0.84 * (1 - x) ** 2.6][k]]; });
/* 1501 Read a trip: out, a stop, (further), and home */
exports.g1501 = rnd => { const a = rnd(1, 3), s = rnd(1, 2), b = rnd(1, 3), D = rnd(2, 8) * 10, q = rnd(0, 2), T = a + s + b; return { k: a + '-' + s + D, a, s, b, D, q, T, P: [[0, 0], [a, D], [a + s, D], [T, 0]], w: [D * 100, s * 100, T * 100, D * 200] }; };
/* 1502 Increasing, decreasing or constant: four parts A-D */
exports.g1502 = rnd => { let P, K; do { P = [[0, rnd(0, 4) * 2]]; K = []; let last = -1; for (let i = 0; i < 4; i++) { let k; do k = rnd(0, 2); while (k === last); last = k; K.push(k); const h = P[i][1]; P.push([P[i][0] + rnd(2, 4), k === 2 ? h : h + (k ? -1 : 1) * rnd(2, 5)]); } } while (P.some(p => p[1] < 0 || p[1] > 10) || new Set(K).size < 3); return { k: K.join(''), K, P, X: P[4][0], c: rnd(0, 2), w: K.map(k => (k + 1) * 100) }; };
/* 1503 Straight or curved, what it does, and which story fits (three stories, the right one first in L.s[kind]) */
exports.g1503 = rnd => { const t = rnd(0, 5), r = rnd(0, 2); return { k: t, t, r, o: [0, 1, 2].map(i => (i + r) % 3), w: [(t < 3 ? 1 : 2) * 100, [1, 2, 3, 1, 1, 2][t] * 100, ((3 - r) % 3 + 1) * 100] }; };
/* 1504 Build the graph of a story out of four pieces. Kinds: 0 up fast, 1 up slowly, 2 level, 3 down slowly, 4 down fast */
exports.s1504 = function (L, root) {
  const { q, rnd } = window.G4, st = q(root, 'st'), out = q(root, 'out'), D = [3, 1, 0, -1, -3]; let K = [], c = 0, h0 = 0, last = '';
  function draw() { const P = [[0, h0]]; for (const e of st.querySelectorAll('select')) { if (!e.value) break; const p = P[P.length - 1]; P.push([p[0] + 1, p[1] + D[+e.value - 1]]); } const lo = Math.min(0, ...P.map(p => p[1])), hi = Math.max(6, ...P.map(p => p[1])); q(root, 'fig').innerHTML = lo < 0 || hi > 6 ? '<p>' + L.f(10 + (lo < 0 ? 0 : 1)) + '</p>' : L.gr({ P, X: 4, Y: 6, xl: L.x, yl: L.y[c], S: ['1', '2', '3', '4'].slice(0, P.length - 1) }); }
  function fresh() {
    let ok; do { c = rnd(0, 1); h0 = c ? 0 : rnd(0, 1); K = []; let h = h0; ok = true; for (let i = 0; i < 4; i++) { const k = rnd(0, 4); if (K[i - 1] === k) ok = false; K.push(k); h += D[k]; if (h < 0 || h > 6) ok = false; } } while (!ok || c + K.join('') === last); last = c + K.join('');
    st.innerHTML = '<p><strong>' + L.f(c) + '</strong></p><div data-k="fig"></div>' + K.map((k, i) => '<label class="g4-row" style="font-size:18px;margin:6px 0;gap:8px"><span style="flex:1 1 200px">' + (i + 1) + '. ' + L.s[c][k] + '</span><select class="g4-input" data-i="' + i + '" style="width:auto;max-width:100%;padding:8px 4px"><option value="">?</option>' + [2, 3, 4, 5, 6].map((n, j) => '<option value="' + (j + 1) + '">' + L.t[n] + '</option>').join('') + '</select></label>').join('');
    draw(); out.className = 'g4-out'; out.innerHTML = L.f(7);
  }
  function check() { let bad = -1; st.querySelectorAll('select').forEach((e, i) => { const g = +e.value === K[i] + 1; e.style.borderColor = g ? '#22c55e' : '#f43f5e'; if (!g && bad < 0) bad = i; }); out.className = 'g4-out ' + (bad < 0 ? 'good' : 'bad'); out.innerHTML = bad < 0 ? L.f(9) : L.f(8, bad + 1, L.y[c]); }
  root.addEventListener('change', draw); root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); }); fresh();
};
