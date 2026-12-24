// Grade 7 Math Magician, Chapter 16 sims (transformation geometry on squared paper). One grid figure, one tap-the-corners sim for 1601-1603 (L.kind), and data makers for `multi`.
const { inp, sel } = require('./sims_ch10.js');
Object.assign(exports, { inp, sel });
/* Squared paper. S = shapes { p: [[x, y] …] in blocks (y down), c: colour, l: ['A', …] labels, d: dashed }, o = { m: mirror line [x1, y1, x2, y2], c: centre [x, y], a: arrows [[x1, y1, x2, y2] …], w } */
exports.grid = function (C, R, S, o) {
  o = o || {}; const u = 28, X = v => (14 + v * u).toFixed(1), ln = (a, b, c, d, s) => '<line x1="' + X(a) + '" y1="' + X(b) + '" x2="' + X(c) + '" y2="' + X(d) + '" ' + s + '/>'; let g = '';
  for (let i = 0; i <= C; i++) g += ln(i, 0, i, R, 'stroke="currentColor" stroke-opacity=".25"'); for (let j = 0; j <= R; j++) g += ln(0, j, C, j, 'stroke="currentColor" stroke-opacity=".25"');
  if (o.m) g += ln(...o.m, 'stroke="#ef4444" stroke-width="3.5" stroke-dasharray="9 5"');
  S.forEach(s => { g += '<polygon points="' + s.p.map(p => X(p[0]) + ',' + X(p[1])).join(' ') + '" fill="' + s.c + '" fill-opacity="' + (s.d ? '.12' : '.45') + '" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"' + (s.d ? ' stroke-dasharray="6 4"' : '') + '/>'; });
  S.forEach(s => { if (!s.l) return; const mx = s.p.reduce((t, p) => t + p[0], 0) / s.p.length, my = s.p.reduce((t, p) => t + p[1], 0) / s.p.length; s.p.forEach((p, i) => { const dx = p[0] - mx, dy = p[1] - my, k = Math.hypot(dx, dy) || 1; g += '<text x="' + (+X(p[0]) + dx / k * 14).toFixed(1) + '" y="' + (+X(p[1]) + dy / k * 14 + 6).toFixed(1) + '" font-size="17" font-weight="800" text-anchor="middle" fill="currentColor">' + s.l[i] + '</text>'; }); });
  (o.a || []).forEach(a => { const dx = a[2] - a[0], dy = a[3] - a[1], k = Math.hypot(dx, dy), ux = dx / k, uy = dy / k, t = [a[2] - ux * 0.35, a[3] - uy * 0.35]; g += ln(a[0], a[1], t[0], t[1], 'stroke="#38bdf8" stroke-width="3.5"') + '<polygon points="' + [[a[2], a[3]], [t[0] - uy * 0.2, t[1] + ux * 0.2], [t[0] + uy * 0.2, t[1] - ux * 0.2]].map(p => X(p[0]) + ',' + X(p[1])).join(' ') + '" fill="#38bdf8"/>'; });
  if (o.c) g += '<circle cx="' + X(o.c[0]) + '" cy="' + X(o.c[1]) + '" r="6" fill="#ef4444" stroke="currentColor" stroke-width="2"/><text x="' + (+X(o.c[0]) - 20) + '" y="' + (+X(o.c[1]) - 8) + '" font-size="17" font-weight="800" fill="currentColor">O</text>';
  return '<svg viewBox="0 0 ' + (C * u + 28) + ' ' + (R * u + 28) + '" style="width:100%;max-width:' + (o.w || Math.round((C * u + 28) * 1.05)) + 'px;overflow:visible;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + (o.x || '') + '</svg>';
};
/* Tap the image of every corner. L.kind: 't' slide, 'm' mirror, 'r' turn about O. Arrow keys and Enter work too. */
exports.s16 = function (L, root) {
  const { q, rnd } = window.G4, st = q(root, 'st'), out = q(root, 'out'), C = 12, R = 10, N = ['A', 'B', 'C']; let d, T, cur = [6, 5], key = false, last = '', done = false;
  const inG = p => p.every(a => a[0] >= 0 && a[0] <= C && a[1] >= 0 && a[1] <= R);
  function make() {
    const x = rnd(0, 10), y = rnd(0, 8), P = [0, 1, 2].map(() => [x + rnd(0, 4), y + rnd(0, 4)]), ar = Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1])); if (ar < 4 || !inG(P)) return null; let I, e = { P };
    if (L.kind === 't') { e.dx = rnd(-7, 7); e.dy = rnd(-5, 5); if (!e.dx || !e.dy) return null; I = P.map(p => [p[0] + e.dx, p[1] + e.dy]); e.k = e.dx + ',' + e.dy; }
    else if (L.kind === 'm') { e.v = rnd(0, 1); e.at = e.v ? rnd(4, 8) : rnd(4, 6); I = P.map(p => e.v ? [2 * e.at - p[0], p[1]] : [p[0], 2 * e.at - p[1]]); const s = P.map(p => Math.sign(p[e.v ? 0 : 1] - e.at)); if (s.includes(1) && s.includes(-1)) return null; e.k = e.v + '' + e.at; }
    else { e.O = [rnd(3, 9), rnd(3, 7)]; e.r = rnd(0, 2); I = P.map(p => { const a = p[0] - e.O[0], b = p[1] - e.O[1]; return e.r === 0 ? [e.O[0] - b, e.O[1] + a] : e.r === 1 ? [e.O[0] + b, e.O[1] - a] : [e.O[0] - a, e.O[1] - b]; }); if (P.every(p => Math.hypot(p[0] - e.O[0], p[1] - e.O[1]) > 4.5)) return null; const Z = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])), z = [Z(P[0], P[1], e.O), Z(P[1], P[2], e.O), Z(P[2], P[0], e.O)]; if (z[0] === z[1] && z[1] === z[2]) return null; e.k = e.O + '-' + e.r; }
    if (!inG(I) || e.k === last) return null; e.I = I; return e;
  }
  function draw() {
    const X = v => 14 + v * 28, S = [{ p: d.P, c: '#38bdf8', l: N }]; if (T.length === 3) S.push({ p: T, c: '#f59e0b' });
    const dots = T.map((t, i) => '<circle cx="' + X(t[0]) + '" cy="' + X(t[1]) + '" r="7" fill="' + (done ? (t + '' === d.I[i] + '' ? '#22c55e' : '#f43f5e') : '#f59e0b') + '" stroke="currentColor" stroke-width="2"/><text x="' + (X(t[0]) + 9) + '" y="' + (X(t[1]) - 9) + '" font-size="17" font-weight="800" fill="currentColor">' + N[i] + '′</text>').join('') + (key ? '<circle cx="' + X(cur[0]) + '" cy="' + X(cur[1]) + '" r="11" fill="none" stroke="#f43f5e" stroke-width="3"/>' : '');
    q(root, 'fig').innerHTML = L.grid(C, R, S, { m: L.kind === 'm' ? (d.v ? [d.at, 0, d.at, R] : [0, d.at, C, d.at]) : null, c: L.kind === 'r' ? d.O : null, x: dots, w: 500 }); q(root, 'nx').innerHTML = T.length < 3 ? L.f(0, N[T.length] + '′') : L.f(1);
  }
  const put = p => { if (T.length > 2 || T.some(t => t + '' === p + '')) return; done = false; T.push(p); draw(); };
  function task() { return L.kind === 't' ? L.f(2, Math.abs(d.dx), L.f(d.dx > 0 ? 3 : 4), Math.abs(d.dy), L.f(d.dy > 0 ? 5 : 6)) : L.kind === 'm' ? L.f(2) : L.f(2 + d.r); }
  function fresh() {
    do d = make(); while (!d); last = d.k; T = []; done = false; key = false;
    st.innerHTML = '<p><strong>' + task() + '</strong></p><div data-k="fig" tabindex="0" role="application" aria-label="' + L.grd + '" style="touch-action:manipulation;cursor:crosshair"></div><div class="g4-row"><strong data-k="nx" style="flex:1 1 auto"></strong><button class="g4-btn" data-k="undo">' + L.un + '</button></div>'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
    const f = q(root, 'fig'); f.addEventListener('click', e => { const s = f.querySelector('svg'), r = s.getBoundingClientRect(), k = (C * 28 + 28) / r.width, x = Math.round(((e.clientX - r.left) * k - 14) / 28), y = Math.round(((e.clientY - r.top) * k - 14) / 28); if (x >= 0 && x <= C && y >= 0 && y <= R) { key = false; put([x, y]); } });
    f.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { e.preventDefault(); key = true; cur = [Math.max(0, Math.min(C, cur[0] + m[0])), Math.max(0, Math.min(R, cur[1] + m[1]))]; draw(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); put(cur.slice()); } });
  }
  function check() {
    const say = (g, t) => { out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = t; }; if (T.length < 3) return say(0, L.few); done = true; draw(); const i = [0, 1, 2].find(j => T[j] + '' !== d.I[j] + ''); if (i === undefined) return say(1, L.good);
    const p = d.P[i], n = N[i]; say(0, L.kind === 't' ? L.bad(n, Math.abs(d.dx), L.f(d.dx > 0 ? 3 : 4), Math.abs(d.dy), L.f(d.dy > 0 ? 5 : 6)) : L.kind === 'm' ? L.bad(n, Math.abs((d.v ? p[0] : p[1]) - d.at)) : L.bad(n, p[0] - d.O[0], p[1] - d.O[1], d.r));
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'undo') { T.pop(); done = false; draw(); } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); }); fresh();
};
/* 1604 Shapes with their lines of symmetry. A = angles (degrees, from the horizontal) of the lines to draw */
exports.sym = function (k, A, w) {
  const r = (n, a) => Array.from({ length: n }, (_, i) => { const t = (a + i * 360 / n) * Math.PI / 180; return [66 * Math.cos(t), -66 * Math.sin(t)]; }), P = { square: [[-50, -50], [50, -50], [50, 50], [-50, 50]], rect: [[-66, -38], [66, -38], [66, 38], [-66, 38]], etri: r(3, 90), itri: [[0, -62], [38, 42], [-38, 42]], rhomb: [[0, -42], [68, 0], [0, 42], [-68, 0]], kite: [[0, -42], [44, -12], [0, 66], [-44, -12]], penta: r(5, 90), hexa: r(6, 0), para: [[-38, -36], [70, -36], [38, 36], [-70, 36]], trap: [[-34, -36], [34, -36], [66, 36], [-66, 36]], arrow: [[-66, -20], [10, -20], [10, -48], [66, 0], [10, 48], [10, 20], [-66, 20]], plus: [[-20, -60], [20, -60], [20, -20], [60, -20], [60, 20], [20, 20], [20, 60], [-20, 60], [-20, 20], [-60, 20], [-60, -20], [-20, -20]] }[k];
  return '<svg viewBox="-90 -90 180 180" style="width:' + (w || 170) + 'px;max-width:100%;display:inline-block;margin:6px" role="img" aria-hidden="true"><polygon points="' + P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="#38bdf8" fill-opacity=".4" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' + A.map(a => { const c = 86 * Math.cos(a * Math.PI / 180), s = 86 * Math.sin(a * Math.PI / 180); return '<line x1="' + (-c).toFixed(1) + '" y1="' + s.toFixed(1) + '" x2="' + c.toFixed(1) + '" y2="' + (-s).toFixed(1) + '" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="9 5"/>'; }).join('') + '</svg>';
};
exports.g1604 = rnd => { const i = rnd(0, 11), y = i === 8 ? 0 : rnd(0, 1), j = rnd(0, 9); return { k: i + '-' + y, i, y, j, w: [(y ? 1 : 2) * 100, [4, 2, 3, 1, 2, 1, 5, 6, 0, 1, 1, 4][i] * 100] }; };
/* 1605 Enlargement or reduction: factor f, shape t (0 rectangle, 1 right-angled triangle, 2 trapezium) on the grid, and another side */
exports.g1605 = rnd => { const f = [2, 3, 2, 0.5][rnd(0, 3)], t = rnd(0, 2), m = f === 0.5 ? 2 : 1, hi = f === 3 ? 4 : f === 2 ? 5 : 4; let l, b; do { l = rnd(2, hi) * m; b = rnd(1, f === 3 ? 2 : 3) * m; } while (l === b); const s = rnd(3, 12) * (f === 0.5 ? 2 : 1); return { k: f + '-' + l + b + t, f, t, l, b, s, w: [(f > 1 ? 1 : 2) * 100, f * 100, s * f * 100] }; };
exports.fig1605 = (d, L) => { const P = (x, k) => (d.t === 0 ? [[0, 0], [d.l, 0], [d.l, d.b], [0, d.b]] : d.t === 1 ? [[0, 0], [0, d.b], [d.l, d.b]] : [[0, 0], [d.l / 2, 0], [d.l, d.b], [0, d.b]]).map(p => [x + p[0] * k, 1 + p[1] * k]), H = Math.max(d.b, d.b * d.f) + 2, W = Math.ceil(d.l + d.l * d.f + 3); return L.grid(W, H, [{ p: P(1, 1), c: '#38bdf8' }, { p: P(d.l + 2, d.f), c: '#f59e0b' }], { w: 460 }); };
