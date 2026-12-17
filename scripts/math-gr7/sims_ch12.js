// Grade 7 Math Magician, Chapter 12 sims (surface area and volume): data makers and figures for the shared engine `multi`, and the custom sim s1205. d.w is in hundredths.
const { inp } = require('../math-gr6/sims_ch15.js'), { box } = require('../math-gr6/sims_ch18.js');
Object.assign(exports, { inp, box });
/* Hundredths → text with a decimal comma */
exports.d2 = h => { const s = String(Math.floor(h / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; };
/* Box l (long) × b (deep) × h (high) with labels [l, b, h]; fill = part of the height that is water */
exports.cub = (l, b, h, t, w, fill) => {
  const kx = b * 0.5, ky = b * 0.38, s = Math.min(210 / (l + kx), 150 / (h + ky)), P = (x, d, z) => (40 + (x + d * 0.5) * s).toFixed(1) + ',' + (12 + (b * 0.38 + h - z - d * 0.38) * s).toFixed(1), pg = (a, f, o) => '<polygon points="' + a.join(' ') + '" fill="' + f + '" fill-opacity="' + (o || '.45') + '" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>', tx = (x, y, a, v) => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="18" font-weight="700" text-anchor="' + a + '" fill="currentColor">' + v + '</text>';
  const ln = (a, c) => '<path d="M' + a + ' L' + c + '" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4" opacity=".6"/>'; let g = ln(P(0, b, 0), P(l, b, 0)) + ln(P(0, b, 0), P(0, 0, 0)) + ln(P(0, b, 0), P(0, b, h));
  if (fill) { const z = h * fill; g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, z), P(0, 0, z)], '#38bdf8') + pg([P(0, 0, z), P(l, 0, z), P(l, b, z), P(0, b, z)], '#38bdf8', '.65') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, z), P(l, 0, z)], '#38bdf8') + pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], 'none') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], 'none') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], 'none'); }
  else g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], '#f59e0b') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], '#9ed43c') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], '#38bdf8');
  const Y = 12 + (ky + h) * s; g += tx(40 + l * s / 2, Y + 20, 'middle', t[0]) + tx(48 + (l + kx / 2) * s, Y - ky * s / 2 + 14, 'start', t[1]) + tx(48 + (l + kx) * s, 12 + h * s / 2 + 6, 'start', t[2]);
  return '<svg viewBox="0 0 ' + (130 + (l + kx) * s).toFixed(0) + ' ' + (Y + 28).toFixed(0) + '" style="width:100%;max-width:' + (w || 320) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Net of a box: front and back orange, sides blue, top and bottom green. t = [l, b, h] labels, n = texts on the 6 faces (front, side, back, side, top, bottom) */
exports.netb = (l, b, h, t, n, w) => {
  const s = Math.min(320 / (2 * l + 2 * b), 230 / (h + 2 * b)), f = v => v.toFixed(1), X = [0, l, l + b, 2 * l + b], R = [[X[0], b, l, h, '#f59e0b'], [X[1], b, b, h, '#38bdf8'], [X[2], b, l, h, '#f59e0b'], [X[3], b, b, h, '#38bdf8'], [0, 0, l, b, '#9ed43c'], [0, b + h, l, b, '#9ed43c']], tx = (x, y, v, a) => '<text x="' + f(x) + '" y="' + f(y) + '" font-size="16" font-weight="700" text-anchor="' + (a || 'middle') + '" fill="currentColor">' + v + '</text>';
  let g = R.map((r, i) => '<rect x="' + f(62 + r[0] * s) + '" y="' + f(8 + r[1] * s) + '" width="' + f(r[2] * s) + '" height="' + f(r[3] * s) + '" fill="' + r[4] + '" fill-opacity=".4" stroke="currentColor" stroke-width="2.5"/>' + (n ? tx(62 + (r[0] + r[2] / 2) * s, 14 + (r[1] + r[3] / 2) * s, n[i]) : '')).join('');
  if (t) g += tx(62 + l / 2 * s, 26 + (2 * b + h) * s, t[0]) + tx(54, 14 + b / 2 * s, t[1], 'end') + tx(54, 14 + (b + h / 2) * s, t[2], 'end');
  return '<svg viewBox="0 0 ' + f(76 + (2 * l + 2 * b) * s) + ' ' + f(34 + (2 * b + h) * s) + '" style="width:100%;max-width:' + (w || 400) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* 1201 Cube: one face, the surface area, and an edge from a surface area */
exports.g1201 = rnd => { const s = rnd(0, 1) ? rnd(2, 12) * 100 : rnd(3, 15) * 50, e = rnd(2, 10); return { k: s, s, e, w: [s * s / 100, s * s * 6 / 100, e * 100] }; };
/* 1202 Rectangular prism: three faces and the total */
exports.g1202 = rnd => { const l = rnd(5, 15), b = rnd(2, l - 1), h = rnd(2, 10); return { k: l + '-' + b, l, b, h, w: [l * h * 100, b * h * 100, l * b * 100, 200 * (l * h + b * h + l * b)] }; };
/* 1203 Volume from the base; then a missing height */
exports.g1203 = rnd => { const l = rnd(4, 15) * 100, b = rnd(2, 10) * 100, h = rnd(4, 20) * 50, B = [12, 15, 20, 24, 30, 35, 40][rnd(0, 6)], H = rnd(3, 15); return { k: l + '-' + b, l, b, h, B, H, w: [l * b / 100, l * b / 100 * h / 100, H * 100] }; };
/* 1204 A stone in a tank of water (cm). The water rises r cm. */
exports.g1204 = rnd => { const l = rnd(4, 12) * 5, b = rnd(3, 8) * 5, h = rnd(4, 10) * 2, r = rnd(1, 4); return { k: l + '-' + b, l, b, h, r, w: [l * b * h * 100, l * b * h / 10, l * b * r * 100, l * b * r * 100] }; };
/* 1205 Same volume, different surface area: find the smallest wrapping. */
exports.s1205 = function (L, root) {
  const { q, rnd } = window.G4, st = q(root, 'st'), out = q(root, 'out'); let N, v, best, last = 0;
  const sa = a => 2 * (a[0] * a[1] + a[0] * a[2] + a[1] * a[2]);
  function draw() { const V = v[0] * v[1] * v[2]; q(root, 'fig').innerHTML = L.box(v[0], v[1], v[2], Math.min(380, 12 + v[0] * 34 + v[1] * 17)); v.forEach((x, i) => { q(root, 'v' + i).textContent = x; }); q(root, 'live').innerHTML = L.f(0, V, N) + (V === N ? ' ✓' : '') + '<br>' + L.f(1, sa(v)); }
  function fresh() {
    do N = [8, 12, 16, 18, 20, 24, 27, 30, 36][rnd(0, 8)]; while (N === last); last = N; best = 1e9; for (let a = 1; a <= N; a++) for (let b = 1; b <= N; b++) if (N % (a * b) === 0) best = Math.min(best, sa([a, b, N / a / b])); v = [N > 12 ? 6 : 4, 1, 1];
    st.innerHTML = '<p>' + L.f(2, N) + '</p><div data-k="fig" style="min-height:170px;display:flex;align-items:center"></div>' + [3, 4, 5].map((t, i) => '<div class="g4-row" style="font-size:18px"><span style="min-width:90px">' + L.f(t) + '</span><button class="g4-btn" data-x="' + i + '" data-s="-1" aria-label="' + L.f(t) + ' −1">−</button><strong data-k="v' + i + '" style="min-width:34px;text-align:center"></strong><button class="g4-btn" data-x="' + i + '" data-s="1" aria-label="' + L.f(t) + ' +1">+</button></div>').join('') + '<p data-k="live" style="font-weight:700"></p>';
    draw(); out.className = 'g4-out'; out.innerHTML = L.f(6);
  }
  function check() { const V = v[0] * v[1] * v[2], a = sa(v), g = V === N && a === best; out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = V !== N ? L.f(7, V, N) : g ? L.f(8, a, 4 * N + 2) : L.f(9, a); }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.x) { const i = +t.dataset.x; v[i] = Math.max(1, Math.min(9, v[i] + +t.dataset.s)); draw(); } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); }); fresh();
};
