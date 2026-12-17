// Grade 7 Math Magician, Chapter 5 sims (angles and constructions). Drawings use currentColor, so they work in light and dark mode.
const { inp } = require('../math-gr6/sims_ch15.js'), { sel } = require('../math-gr6/sims_ch17.js');
Object.assign(exports, { inp, sel });
/* Protractor with two scales; centre (200, 200), radius 190. Outer numbers start at the left, inner numbers at the right. */
exports.prot = () => {
  const r = Math.PI / 180, P = (k, d) => (200 + k * Math.cos(d * r)).toFixed(1) + ' ' + (200 - k * Math.sin(d * r)).toFixed(1); let t = '', g = '';
  for (let d = 0; d <= 180; d++) t += 'M' + P(190, d) + 'L' + P(d % 10 === 0 ? 178 : d % 5 === 0 ? 181 : 185, d);
  for (let d = 0; d <= 180; d += 10) { const y = d % 180 ? 5 : -3, s = (k, v, z, w) => { const p = P(k, d).split(' '); g += '<text x="' + p[0] + '" y="' + (+p[1] + y).toFixed(1) + '" font-size="' + z + '" font-weight="' + w + '" text-anchor="middle">' + v + '</text>'; }; s(166, 180 - d, 14, 600); s(141, d, 13, 800); }
  return '<path d="M' + P(190, 0) + 'A190 190 0 0 0 ' + P(190, 180) + 'Z" fill="rgba(148,163,184,.16)" stroke="currentColor" stroke-width="2"/><path d="M' + P(154, 0) + 'A154 154 0 0 0 ' + P(154, 180) + 'M' + P(126, 0) + 'A126 126 0 0 0 ' + P(126, 180) + '" fill="none" stroke="currentColor" stroke-width="1" opacity=".5"/><path d="' + t + '" stroke="currentColor" stroke-width="1"/><g fill="currentColor">' + g + '</g>';
};
/* Two arms from the centre: the base arm to the right (left = 0) or to the left (left = 1), the other arm at a degrees. */
exports.arms = (a, left) => { const r = Math.PI / 180, d = left ? 180 - a : a, s = left ? -1 : 1, x = k => (200 + k * Math.cos(d * r)).toFixed(1), y = k => (200 - k * Math.sin(d * r)).toFixed(1); return '<path d="M' + (200 + s * 46) + ' 200A46 46 0 0 ' + (left ? 1 : 0) + ' ' + x(46) + ' ' + y(46) + 'L200 200Z" fill="rgba(245,158,11,.4)"/><line x1="200" y1="200" x2="' + (200 + s * 196) + '" y2="200" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/><line x1="200" y1="200" x2="' + x(194) + '" y2="' + y(194) + '" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round"/><circle cx="200" cy="200" r="5" fill="currentColor"/>'; };
exports.svgP = (s, w) => '<svg viewBox="0 0 400 212" style="width:100%;max-width:' + (w || 480) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + s + '</svg>';

/* 501 Measure: kind, size, and the angle on the other side */
exports.g501 = rnd => { let a; do a = rnd(3, 34) * 5; while (a === 90 && rnd(0, 2)); const left = rnd(0, 1); return { k: a, a, left, w: [a < 90 ? 100 : a === 90 ? 200 : 300, a * 100, (360 - a) * 100] }; };

/* 502 Draw an angle to the nearest degree: drag the blue arm or use the buttons. */
exports.s502 = function (L, root) {
  const { q, rnd, pt } = window.G4; const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'); let T = 50, a = 90, left = 0, drag = false, last = 0;
  function draw() { const d = (left ? 180 - a : a) * Math.PI / 180, x = 200 + 168 * Math.cos(d), y = 200 - 168 * Math.sin(d); svg.innerHTML = L.prot() + L.arms(a, left) + '<circle data-h="1" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="17" fill="rgba(14,165,233,.4)" stroke="#0ea5e9" stroke-width="2.5" style="cursor:grab;touch-action:none"/>'; }
  const set = v => { a = Math.max(1, Math.min(180, v)); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; };
  function fresh() { do T = rnd(12, 174); while (T % 5 === 0 || T === last || Math.abs(T - 90) < 4); last = T; left = rnd(0, 1); task.innerHTML = L.f(0, T); set(rnd(6, 12) * 10 + (T > 60 && T < 120 ? 50 : 0)); }
  svg.addEventListener('pointerdown', e => { if (e.target.closest('[data-h]')) { drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); } });
  svg.addEventListener('pointermove', e => { if (!drag) return; const p = pt(svg, e); let d = Math.round(Math.atan2(200 - p.y, p.x - 200) * 180 / Math.PI); if (d < 0) d = d < -90 ? 180 : 0; set(left ? 180 - d : d); });
  svg.addEventListener('pointerup', () => { drag = false; });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) return set(a + +b.dataset.t); if (b.dataset.k === 'new') return fresh(); if (b.dataset.k !== 'check') return;
    const ok = Math.abs(a - T) <= 1, sw = Math.abs(180 - a - T) <= 2; out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.f(1, T, L.f(T < 90 ? 2 : 3)) : sw ? L.f(4) : L.f(a > T ? 5 : 6, a);
  });
  fresh();
};

/* 503 Circle with a compass: open it on the ruler, then draw. Radius in half centimetres. */
exports.s503 = function (L, root) {
  const { q, rnd } = window.G4; const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'); let r = 2, T = 5, dia = 0, u = 28, last = ''; const cm = h => String(h / 2).replace('.', ',');
  const ln = (a, b, c, d, w, s) => '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + (s || 'currentColor') + '" stroke-width="' + w + '" stroke-linecap="round"/>', tx = (x, y, s) => '<text x="' + x + '" y="' + y + '" font-size="17" font-weight="700" text-anchor="middle" fill="currentColor">' + s + '</text>';
  function ruler() { let g = '<rect x="30" y="200" width="340" height="50" rx="5" fill="rgba(148,163,184,.16)" stroke="currentColor" stroke-width="2"/>'; for (let i = 0; i <= 110; i++) g += ln(46 + i * 2.8, 200, 46 + i * 2.8, i % 10 === 0 ? 218 : i % 5 === 0 ? 213 : 207, i % 5 ? .8 : 1.8); for (let i = 0; i <= 11; i++) g += tx(46 + i * u, 238, i); const x = 46 + r * u / 2, m = (46 + x) / 2; svg.innerHTML = g + ln(46, 198, m, 60, 5) + ln(x, 198, m, 60, 5, '#0ea5e9') + '<circle cx="' + m + '" cy="56" r="10" fill="#f59e0b" stroke="currentColor" stroke-width="2"/>' + tx(m, 34, ''); }
  function circle() { const R = r * u / 2, e = 200 + R; svg.innerHTML = '<circle cx="200" cy="140" r="' + R + '" fill="rgba(14,165,233,.14)" stroke="#0ea5e9" stroke-width="4"/>' + (dia ? ln(200 - R, 140, e, 140, 3, '#f59e0b') : ln(200, 140, e, 140, 3, '#f59e0b')) + '<circle cx="200" cy="140" r="5" fill="currentColor"/>' + tx(dia ? 200 : 200 + R / 2, 130, cm(dia ? r * 2 : r) + ' cm'); }
  function fresh() { let k; do { T = rnd(3, 9); dia = rnd(0, 2) ? 1 : 0; k = T + '-' + dia; } while (k === last); last = k; r = 2; task.innerHTML = L.f(dia, cm(dia ? T * 2 : T)); ruler(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'new') return fresh(); if (b.dataset.t) { r = Math.max(1, Math.min(22, r + +b.dataset.t)); ruler(); out.className = 'g4-out'; out.innerHTML = L.ask; return; } if (b.dataset.k !== 'check') return;
    const ok = r === T; if (r <= 9) circle(); out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.f(2, cm(r), cm(r * 2)) : dia && r === T * 2 ? L.f(3, cm(r), cm(r * 2)) : L.f(4, cm(r), cm(r * 2));
  });
  fresh();
};

/* 504 Turn the line through P until it is parallel or perpendicular to AB. */
exports.s504 = function (L, root) {
  const { q, rnd, pt } = window.G4; const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'); let t = 0, a = 40, per = 0, drag = false, done = false; const rad = Math.PI / 180, P = [200, 95], C = [200, 205];
  const ln = (c, d, k, col, w) => '<line x1="' + (c[0] - k * Math.cos(d * rad)).toFixed(1) + '" y1="' + (c[1] + k * Math.sin(d * rad)).toFixed(1) + '" x2="' + (c[0] + k * Math.cos(d * rad)).toFixed(1) + '" y2="' + (c[1] - k * Math.sin(d * rad)).toFixed(1) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>', tx = (x, y, s) => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="19" font-weight="800" text-anchor="middle" fill="currentColor">' + s + '</text>';
  const gap = () => { const d = (((a - t) % 180) + 180) % 180; return d > 90 ? 180 - d : d; };
  function draw() {
    const c = Math.cos(t * rad), s = Math.sin(t * rad); let g = ln(C, t, 175, 'currentColor', 4) + tx(C[0] - 160 * c + 14 * s, C[1] + 160 * s + 27, 'A') + tx(C[0] + 160 * c + 14 * s, C[1] - 160 * s + 27, 'B') + ln(P, a, per ? 190 : 150, '#0ea5e9', 4);
    if (done && per) { const k = (P[0] - C[0]) * c - (P[1] - C[1]) * s, F = [C[0] + k * c, C[1] - k * s], n = [-s, -c], z = 16; g += '<polyline points="' + [[c * z, -s * z], [c * z + n[0] * z, -s * z + n[1] * z], [n[0] * z, n[1] * z]].map(v => (F[0] + v[0]).toFixed(1) + ',' + (F[1] + v[1]).toFixed(1)).join(' ') + '" fill="none" stroke="#f59e0b" stroke-width="3.5"/>'; }
    const h = [P[0] + 105 * Math.cos(a * rad), P[1] - 105 * Math.sin(a * rad)], h2 = per && h[1] < 14 ? [P[0] - 105 * Math.cos(a * rad), P[1] + 105 * Math.sin(a * rad)] : h; svg.innerHTML = g + '<circle cx="200" cy="95" r="6" fill="#f59e0b" stroke="currentColor" stroke-width="2"/>' + tx(200 - 21 * Math.sin(a * rad), 101 - 21 * Math.cos(a * rad), 'P') + '<circle data-h="1" cx="' + h2[0].toFixed(1) + '" cy="' + h2[1].toFixed(1) + '" r="16" fill="rgba(14,165,233,.4)" stroke="#0ea5e9" stroke-width="2.5" style="cursor:grab;touch-action:none"/>';
  }
  const set = v => { a = ((Math.round(v) % 180) + 180) % 180; done = false; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; };
  function fresh() { const o = t; do t = rnd(-22, 22); while (Math.abs(t - o) < 4); per = rnd(0, 1); let v; do v = rnd(0, 17) * 10; while (Math.abs((((v - t - (per ? 90 : 0)) % 180) + 270) % 180 - 90) < 25); task.innerHTML = L.f(per); set(v); }
  svg.addEventListener('pointerdown', e => { if (e.target.closest('[data-h]')) { drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); } });
  svg.addEventListener('pointermove', e => { if (!drag) return; const p = pt(svg, e); if (Math.hypot(p.x - 200, p.y - 95) > 12) set(Math.atan2(95 - p.y, p.x - 200) / rad); });
  svg.addEventListener('pointerup', () => { drag = false; });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) return set(a + +b.dataset.t); if (b.dataset.k === 'new') return fresh(); if (b.dataset.k !== 'check') return;
    const g = gap(); done = per ? g >= 89 : g <= 1; draw(); out.className = 'g4-out ' + (done ? 'good' : 'bad'); out.innerHTML = done ? L.f(2 + per) : L.f(4 + per, g);
  });
  fresh();
};

/* 505 Build a triangle from three sides with two arcs. */
exports.s505 = function (L, root) {
  const { q, rnd } = window.G4; const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'); let c = 8, p = 6, r = 5, x = 3, y = 3, last = ''; const u = 25, Y = 240, tx = (a, b, s) => '<text x="' + a.toFixed(1) + '" y="' + b.toFixed(1) + '" font-size="18" font-weight="800" text-anchor="middle" fill="currentColor">' + s + '</text>';
  function draw(full) {
    const A = 200 - c * u / 2, B = 200 + c * u / 2, rd = Math.PI / 180, arc = (X, R, f, t, col) => { let d = ''; for (let i = f; i <= t; i += 2) { const vy = Y - R * u * Math.sin(i * rd); d += (d ? 'L' : 'M') + (X + R * u * Math.cos(i * rd)).toFixed(1) + ' ' + vy.toFixed(1); } return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-dasharray="7 5"/>'; };
    let g = arc(A, x, 4, 126, '#f59e0b') + arc(B, y, 54, 176, '#0ea5e9'); const m = (x * x - y * y + c * c) / (2 * c), h2 = x * x - m * m;
    if (h2 > 0) { const X = A + m * u, H = Y - Math.sqrt(h2) * u; if (full) g += '<polygon points="' + A + ',' + Y + ' ' + B + ',' + Y + ' ' + X.toFixed(1) + ',' + H.toFixed(1) + '" fill="rgba(158,212,60,.3)" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>'; g += '<circle cx="' + X.toFixed(1) + '" cy="' + H.toFixed(1) + '" r="5" fill="currentColor"/>' + tx(X, H - 12, 'C'); }
    svg.innerHTML = g + '<line x1="' + A + '" y1="' + Y + '" x2="' + B + '" y2="' + Y + '" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' + tx(A - 14, Y + 8, 'A') + tx(B + 14, Y + 8, 'B') + tx(200, Y + 24, c + ' cm'); q(root, 'x').textContent = x; q(root, 'y').textContent = y; return h2 > 0;
  }
  function fresh() { let k; do { c = rnd(5, 8); p = rnd(3, 8); r = rnd(3, 8); if (!rnd(0, 3)) r = p; if (!rnd(0, 6)) c = r = p = rnd(5, 8); k = c + '-' + p + '-' + r; } while (k === last || p + r <= c + 1 || Math.abs(p - r) >= c || p === 3 && r === 3); last = k; x = 3; y = 3; task.innerHTML = L.f(0, c, p, r); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'new') return fresh();
    if (b.dataset.x || b.dataset.y) { if (b.dataset.x) x = Math.max(2, Math.min(9, x + +b.dataset.x)); else y = Math.max(2, Math.min(9, y + +b.dataset.y)); const m = draw(); out.className = 'g4-out'; out.innerHTML = m ? L.ask : L.f(1); return; }
    if (b.dataset.k !== 'check') return; const ok = x === p && y === r, m = draw(ok); out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.f(c === p && p === r ? 5 : c === p || p === r || c === r ? 6 : 7) : !m ? L.f(1) : x !== p ? L.f(2, p, x) : L.f(3, r, y);
  });
  fresh();
};
