// Grade 7 Math Magician, Chapter 11 sims (perimeter and area): data makers and figures for the shared engine `multi`, and the custom sim s1103. d.w is in hundredths.
const { inp } = require('../math-gr6/sims_ch15.js');
exports.inp = inp;
/* Hundredths → text with a decimal comma */
exports.d2 = h => { const s = String(Math.floor(h / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; };
/* Any figure from polygons in length units. polys = [[points, colour, dashed]], labels = [[x, y, text, dx, dy]] (dx, dy in px), lines = [[x1, y1, x2, y2, dashed]], right = [[x, y, sx, sy]] right-angle marks */
exports.shp = (polys, labels, lines, right, w) => {
  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';
  polys.forEach(([P, c, o]) => { g += '<polygon points="' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '" fill="' + (c || '#f59e0b') + '" fill-opacity="' + (o || '.35') + '" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>'; });
  (lines || []).forEach(l => { g += '<line x1="' + f(X(l[0])) + '" y1="' + f(Y(l[1])) + '" x2="' + f(X(l[2])) + '" y2="' + f(Y(l[3])) + '" stroke="currentColor" stroke-width="2.5"' + (l[4] ? ' stroke-dasharray="6 5"' : '') + '/>'; });
  (right || []).forEach(r => { g += '<path d="M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '" fill="none" stroke="currentColor" stroke-width="2"/>'; });
  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x="' + f(X(x) + (dx || 0)) + '" y="' + f(Y(y) + 6 + (dy || 0)) + '" font-size="18" font-weight="700" text-anchor="' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '" fill="currentColor">' + t + '</text>'; });
  return '<svg viewBox="0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '" style="width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Rectangle l × b with labels below and on the right */
exports.rec = function (l, b, t1, t2, w, t3) { return (this && this.shp || exports.shp)([[[[0, 0], [l, 0], [l, b], [0, b]]]], [[l / 2, b, t1, 0, 17], [l, b / 2, t2, 10, 0], ...(t3 ? [[l / 2, b / 2, t3]] : [])], [], [[0, b, 1, -1]], w); };
/* Regular polygon with n sides */
exports.reg = function (n, t, w) { const P = []; for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n; P.push([Math.cos(a), Math.sin(a)]); } const y = Math.max(...P.map(p => p[1])); return (this && this.shp || exports.shp)([[P]], [[0, y, t, 0, 17]], [], [], w || 250); };
/* Triangle with base b, foot of the height at x, height h */
exports.tri = function (b, x, h, tb, th, w) { return (this && this.shp || exports.shp)([[[[0, h], [b, h], [x, 0]]]], [[b / 2, h, tb, 0, 17], [x, h / 2, th, x < b * 0.2 ? -10 : 8, 4]], [[x, 0, x, h, 1], ...(x > b ? [[b, h, x, h, 1]] : x < 0 ? [[x, h, 0, h, 1]] : [])], [[x, h, x > b / 2 ? -1 : 1, -1]], w); };
/* 1101 Perimeter. t = 0 rectangle, 1 square, 2 regular polygon. Then the length of a side from a perimeter. */
exports.g1101 = rnd => { const t = rnd(0, 2), n = [5, 6, 8][rnd(0, 2)], l = rnd(12, 40) * 25, b = rnd(8, Math.floor(l / 25) - 1) * 25, s = rnd(3, 25) * 50, P = t === 0 ? 2 * (l + b) : t === 1 ? 4 * s : n * s, z = rnd(3, 30) * 50, m = t === 2 ? n : 4; return { k: t + '-' + n + l, t, n, l, b, s, z, m, w: [P, z] }; };
/* 1102 Area of a rectangle or square, the perimeter, and a missing width */
exports.g1102 = rnd => { const sq = rnd(0, 2) === 0, l = rnd(6, 16) * 50, b = sq ? l : rnd(4, l / 50 - 1) * 50, L = rnd(4, 15), B = rnd(2, 12); return { k: l + '-' + b, l, b, sq, L, B, w: [l * b / 100, 2 * (l + b), B * 100] }; };
/* 1104 Composite shape. t = 0 L-shape, 1 house, 2 frame */
exports.g1104 = rnd => { const t = rnd(0, 2), W = rnd(7, 14); let a, b, c, A, B; if (t === 0) { a = rnd(3, W - 3); b = rnd(2, 5); c = rnd(2, 5); A = W * b; B = a * c; } else if (t === 1) { b = rnd(4, 7); c = rnd(2, 5); a = W; A = W * b; B = W * c / 2; } else { b = rnd(6, 9); a = rnd(2, W - 3); c = rnd(2, b - 3); A = W * b; B = a * c; } return { k: t + '-' + W, t, W, a, b, c, w: [A * 100, B * 100, (t === 2 ? A - B : A + B) * 100] }; };
exports.fig1104 = (d, L) => { const { t, W, a, b, c } = d, m = v => v + ' m', O = '#f59e0b', U = '#38bdf8'; return t === 0 ? L.shp([[[[0, c], [W, c], [W, c + b], [0, c + b]], O], [[[0, 0], [a, 0], [a, c], [0, c]], U]], [[W / 2, c + b, m(W), 0, 17], [W, c + b / 2, m(b), 10, 0], [a / 2, 0, m(a), 0, -15], [0, (b + c) / 2, m(b + c), -10, 0], [W / 2, c + b / 2, 'A'], [a / 2, c / 2, 'B']]) : t === 1 ? L.shp([[[[0, c], [W, c], [W, c + b], [0, c + b]], O], [[[0, c], [W, c], [W * 0.4, 0]], U]], [[W / 2, c + b, m(W), 0, 17], [W, c + b / 2, m(b), 10, 0], [W * 0.4, c * 0.6, m(c), 8, 2], [W / 2, c + b / 2, 'A'], [W * 0.24, c * 0.74, 'B']], [[W * 0.4, 0, W * 0.4, c, 1]], [[W * 0.4, c, 1, -1]]) : L.shp([[[[0, 0], [W, 0], [W, b], [0, b]], O], [[[1, 1], [1 + a, 1], [1 + a, 1 + c], [1, 1 + c]], U, '.6']], [[W / 2, b, m(W), 0, 17], [W, b / 2, m(b), 10, 0], [1 + a / 2, 1, m(a), 0, 14], [1 + a, 1 + c / 2, m(c), 8, 0], [0.5, b - 0.6, 'A'], [1 + a * 0.3, 1 + c * 0.68, 'B']]); };
/* 1105 Tiles on a floor. l, b in cm, tile side t in cm */
exports.g1105 = rnd => { const t = [10, 20, 25, 50][rnd(0, 3)], u = t === 20 ? 100 : 50, l = rnd(200 / u, 600 / u) * u, b = rnd(200 / u, 450 / u | 0) * u; return { k: t + '-' + l, t, l, b, w: [l * b / 100, l * b * 100, t * t * 100, l * b / t / t * 100] }; };
/* 1103 Slide the top of a triangle: the area depends only on the base and the height. */
exports.s1103 = function (L, root) {
  const { q, rnd } = window.G4, st = q(root, 'st'), out = q(root, 'out'); let d, x, drag = false, last = '';
  const u = 26, X = v => 30 + v * u, G = 12;
  function draw() {
    const H = d.h * u, y0 = 24, yb = y0 + H; let g = '';
    for (let i = 0; i <= G; i++) g += '<line x1="' + X(i) + '" y1="' + y0 + '" x2="' + X(i) + '" y2="' + yb + '" stroke="currentColor" stroke-opacity=".18"/>'; for (let j = 0; j <= d.h; j++) g += '<line x1="' + X(0) + '" y1="' + (y0 + j * u) + '" x2="' + X(G) + '" y2="' + (y0 + j * u) + '" stroke="currentColor" stroke-opacity=".18"/>';
    g += '<line x1="' + X(0) + '" y1="' + y0 + '" x2="' + X(G) + '" y2="' + y0 + '" stroke="#38bdf8" stroke-width="2" stroke-dasharray="7 5"/><polygon points="' + X(d.a) + ',' + yb + ' ' + X(d.a + d.b) + ',' + yb + ' ' + X(x) + ',' + y0 + '" fill="#f59e0b" fill-opacity=".45" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><line x1="' + X(x) + '" y1="' + y0 + '" x2="' + X(x) + '" y2="' + yb + '" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>';
    g += '<circle cx="' + X(x) + '" cy="' + y0 + '" r="11" fill="#38bdf8" stroke="currentColor" stroke-width="2"/>' + [['A', d.a, yb + 20], ['B', d.a + d.b, yb + 20], ['C', x, 9]].map(t => '<text x="' + X(t[1]) + '" y="' + t[2] + '" font-size="17" font-weight="800" text-anchor="middle" fill="currentColor">' + t[0] + '</text>').join('');
    const s = q(root, 'svg'); s.setAttribute('viewBox', '0 -8 ' + (X(G) + 30) + ' ' + (yb + 34)); s.innerHTML = g;
  }
  function fresh() {
    do { d = { b: rnd(3, 8), h: rnd(3, 6), side: rnd(0, 1) }; d.a = rnd(1, 11 - d.b); } while (d.b + '-' + d.h === last); last = d.b + '-' + d.h; do x = rnd(0, G); while (x === d.a || x === d.a + d.b);
    st.innerHTML = '<p>' + L.f(0, d.side ? 'B' : 'A') + '</p><svg data-k="svg" style="width:100%;max-width:460px;display:block;touch-action:none;cursor:ew-resize" role="img" aria-label="' + L.f(1) + '"></svg><div class="g4-row"><button class="g4-btn" data-m="-1" aria-label="' + L.f(2) + '">◀</button><button class="g4-btn" data-m="1" aria-label="' + L.f(3) + '">▶</button></div>' + L.inp(0, L.f(4), 'cm') + L.inp(1, L.f(5), 'cm') + L.inp(2, L.f(6), 'cm²');
    draw(); out.className = 'g4-out'; out.innerHTML = L.f(7);
    const s = q(root, 'svg'), mv = e => { const r = s.getBoundingClientRect(), v = Math.max(0, Math.min(G, Math.round(((e.clientX - r.left) / r.width * (X(G) + 30) - 30) / u))); if (v !== x) { x = v; draw(); } };
    s.addEventListener('pointerdown', e => { drag = true; try { s.setPointerCapture(e.pointerId); } catch (_) {} mv(e); }); s.addEventListener('pointermove', e => { if (drag) mv(e); }); ['pointerup', 'pointercancel'].forEach(n => s.addEventListener(n, () => { drag = false; }));
  }
  function check() {
    const w = [d.b, d.h, d.b * d.h / 2]; let bad = -1; st.querySelectorAll('[data-i]').forEach((e, i) => { const ok = e.value.trim() !== '' && +e.value.replace(',', '.') === w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });
    const t = x === (d.side ? d.a + d.b : d.a), say = (g, m) => { out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = m; };
    if (bad >= 0) say(0, bad === 2 ? L.f(10, d.b, d.h) : L.f(8 + bad)); else if (!t) say(0, L.f(11, d.side ? 'B' : 'A')); else say(1, L.f(12, d.b, d.h, String(w[2]).replace('.', ',')));
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.m) { x = Math.max(0, Math.min(G, x + +t.dataset.m)); draw(); } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); }); fresh();
};
