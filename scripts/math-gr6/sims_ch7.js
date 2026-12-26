// Grade 6 Math Magician, Chapter 7 sims (2-D shapes and angles). Each is (L, root) => void and may only use window.G4.
// Learners do not use protractors or degrees (CAPS), so degrees never appear on the screen.
exports.clock = require('./sims_ch6.js').clock;

/* Static polygon figure. pts in grid units. o: u px per unit, ra right-angle corners, sides labels, mark a corner with a letter, max width. */
exports.fig = (pts, o = {}) => {
  const u = o.u || 30, pad = o.sides ? 54 : 18, xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), mx = Math.min(...xs), my = Math.min(...ys), n = pts.length;
  const W = (Math.max(...xs) - mx) * u + pad * 2, H = (Math.max(...ys) - my) * u + pad * 2, P = pts.map(p => [(p[0] - mx) * u + pad, (p[1] - my) * u + pad]), f = v => v.toFixed(1);
  let area = 0; P.forEach((p, i) => { const b = P[(i + 1) % n]; area += p[0] * b[1] - b[0] * p[1]; });
  let s = `<polygon points="${P.map(p => p.map(f).join(',')).join(' ')}" fill="rgba(158,212,60,.18)" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`;
  const un = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  (o.ra || []).forEach(i => { const c = P[i], a = un(c, P[(i + n - 1) % n]), b = un(c, P[(i + 1) % n]), k = 11; s += `<polyline points="${f(c[0] + a[0] * k)},${f(c[1] + a[1] * k)} ${f(c[0] + (a[0] + b[0]) * k)},${f(c[1] + (a[1] + b[1]) * k)} ${f(c[0] + b[0] * k)},${f(c[1] + b[1] * k)}" fill="none" stroke="currentColor" stroke-width="2"/>`; });
  (o.sides || []).forEach((t, i) => { if (!t) return; const a = P[i], b = P[(i + 1) % n], d = un(a, b), sg = area > 0 ? 1 : -1; s += `<text x="${f((a[0] + b[0]) / 2 + d[1] * 31 * sg)}" y="${f((a[1] + b[1]) / 2 - d[0] * 20 * sg + 6)}" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">${t}</text>`; });
  if (o.mark !== undefined) { const c = P[o.mark]; s += `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="8" fill="#f59e0b" stroke="currentColor" stroke-width="2"/>`; }
  return `<svg viewBox="0 0 ${f(W)} ${f(H)}" style="width:${Math.min(W, o.max || 260)}px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle" role="img" aria-label="${o.label || 'shape'}">${s}</svg>`;
};
/* Static angle of any size (up to a full turn). */
exports.ang = (deg, rot = 0, w = 120) => {
  const r = Math.PI / 180, c = 70, P = (k, d) => `${(c + k * Math.cos(d * r)).toFixed(1)} ${(c - k * Math.sin(d * r)).toFixed(1)}`;
  let arc = ''; for (let i = 0; i <= 60; i++) arc += (i ? ' L' : 'M') + P(deg > 180 ? 22 : 24, rot + deg * i / 60);
  if (deg === 90) arc = `M${P(18, rot)} L${P(25.46, rot + 45)} L${P(18, rot + 90)}`;
  return `<svg viewBox="0 0 140 140" style="width:${w}px;display:inline-block;margin:4px 8px;vertical-align:middle" role="img" aria-hidden="true"><path d="M${P(60, rot)} L70 70 L${P(60, rot + deg)}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="${arc}" fill="none" stroke="#f59e0b" stroke-width="3.5"/><circle cx="70" cy="70" r="5" fill="currentColor"/></svg>`;
};
/* Static circle pattern: one circle and n of the six petal circles; join: 'hex' or 'tri' joins the marks. */
exports.flower = (n, join, w = 190) => {
  const P = [0, 1, 2, 3, 4, 5].map(i => [130 + 60 * Math.cos(i * Math.PI / 3), 130 + 60 * Math.sin(i * Math.PI / 3)]), f = p => p.map(v => v.toFixed(1));
  let s = '<circle cx="130" cy="130" r="60" fill="none" stroke="currentColor" stroke-width="3"/>';
  for (let i = 0; i < n; i++) s += `<circle cx="${f(P[i])[0]}" cy="${f(P[i])[1]}" r="60" fill="none" stroke="#f59e0b" stroke-width="2"/>`;
  if (join) s += `<polygon points="${P.filter((_, i) => join === 'hex' || i % 2 === 0).map(p => f(p).join(',')).join(' ')}" fill="rgba(158,212,60,.2)" stroke="#9ed43c" stroke-width="3"/>`;
  P.forEach(p => { s += `<circle cx="${f(p)[0]}" cy="${f(p)[1]}" r="4.5" fill="currentColor"/>`; });
  return `<svg viewBox="${n ? '0 0 260 260' : '60 60 140 140'}" style="width:${n ? w : w * 0.7}px;max-width:100%;display:inline-block;margin:6px 8px;vertical-align:middle" role="img" aria-hidden="true">${s}<circle cx="130" cy="130" r="4" fill="currentColor"/></svg>`;
};
/* Static: k equal circles in a row that fit exactly in a rectangle. */
exports.rowCircles = k => { let s = `<rect x="4" y="4" width="${k * 70}" height="70" fill="none" stroke="currentColor" stroke-width="3"/>`; for (let i = 0; i < k; i++) s += `<circle cx="${39 + i * 70}" cy="39" r="35" fill="rgba(158,212,60,.18)" stroke="#9ed43c" stroke-width="3"/><circle cx="${39 + i * 70}" cy="39" r="4" fill="currentColor"/>`; return `<svg viewBox="0 0 ${k * 70 + 8} 78" style="width:${k * 80}px;max-width:100%;display:block;margin:8px 0" role="img" aria-hidden="true">${s}</svg>`; };

/* 701 Name that shape: a random shape with 3 to 8 sides; a wrong tap numbers the sides. */
exports.s701 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), opts = q(root, 'opts'), out = q(root, 'out');
  let n = 5, P = [], done = false;
  const f = v => v.toFixed(1);
  function ok(P) {
    return P.every((p, i) => {
      const a = P[(i + n - 1) % n], b = P[(i + 1) % n], u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1]);
      return lv > 46 && Math.abs(u[0] * v[1] - u[1] * v[0]) / (lu * lv) > 0.34;
    });
  }
  function draw(numbers) {
    let s = '<polygon points="' + P.map(p => p.map(f).join(',')).join(' ') + '" fill="rgba(56,189,248,.22)" stroke="#e2e8f0" stroke-width="4" stroke-linejoin="round"/>';
    if (numbers) P.forEach((p, i) => { const b = P[(i + 1) % n], x = (p[0] + b[0]) / 2, y = (p[1] + b[1]) / 2; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="14" fill="#f59e0b"/><text x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="middle" font-size="20" font-weight="900" fill="#111827">' + (i + 1) + '</text>'; });
    svg.innerHTML = s;
  }
  function fresh() {
    const old = n; do n = rnd(3, 8); while (n === old);
    const reg = rnd(0, 4) === 0; let g = 0; const t0 = rnd(0, 359);
    do P = Array.from({ length: n }, (_, i) => { const t = (t0 + i * 360 / n + (reg ? 0 : rnd(-30, 30) / 100 * 360 / n)) * Math.PI / 180, r = reg ? 108 : rnd(60, 125); return [200 + r * 1.25 * Math.cos(t), 135 + r * Math.sin(t)]; }); while (!reg && !ok(P) && g++ < 2000);
    if (reg) P = P.map(p => [200 + (p[0] - 200) / 1.25, p[1]]);
    done = false; draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;
    opts.innerHTML = L.names.map((t, i) => '<button class="g4-btn ghost" data-n="' + (i + 3) + '">' + t + '</button>').join('');
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (!b.dataset.n || done) return;
    const g = +b.dataset.n, right = g === n; draw(true); done = right;
    out.className = 'g4-out ' + (right ? 'good' : 'bad'); out.innerHTML = right ? L.good(n, L.names[n - 3]) : L.bad(L.names[g - 3], g);
  });
  fresh();
};

/* 702 Lean the frame: a frame with hinges; the sides keep their length when it leans. Make the shape asked for. */
exports.s702 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');
  let w = 6, k = 1, t = 0; const H = 4, U = 36;
  function draw() {
    const a = k * 20 * Math.PI / 180, h = H * U, dx = h * Math.sin(a), dy = h * Math.cos(a), x0 = 200 - (w * U + dx) / 2, y0 = 175, f = v => v.toFixed(1);
    const A = [x0, y0], B = [x0 + w * U, y0], C = [x0 + w * U + dx, y0 - dy], D = [x0 + dx, y0 - dy];
    let s = '<polygon points="' + [A, B, C, D].map(p => p.map(f).join(',')).join(' ') + '" fill="rgba(158,212,60,.2)" stroke="#e2e8f0" stroke-width="6" stroke-linejoin="round"/>';
    if (k === 0) [[A, 1, -1], [B, -1, -1], [C, -1, 1], [D, 1, 1]].forEach(([p, x, y]) => { s += '<polyline points="' + f(p[0] + 16 * x) + ',' + f(p[1]) + ' ' + f(p[0] + 16 * x) + ',' + f(p[1] + 16 * y) + ' ' + f(p[0]) + ',' + f(p[1] + 16 * y) + '" fill="none" stroke="#f59e0b" stroke-width="3"/>'; });
    [A, B, C, D].forEach(p => { s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="7" fill="#f59e0b"/>'; });
    const tx = (x, y, v, an) => '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + an + '" font-size="20" font-weight="800" fill="#fff">' + v + '</text>';
    s += tx((A[0] + B[0]) / 2, y0 + 28, w + ' cm', 'middle') + tx((C[0] + D[0]) / 2, y0 - dy - 14, w + ' cm', 'middle') + tx((B[0] + C[0]) / 2 + 12, (B[1] + C[1]) / 2 + 7, H + ' cm', 'start') + tx((A[0] + D[0]) / 2 - 12, (A[1] + D[1]) / 2 + 7, H + ' cm', 'end');
    svg.innerHTML = s;
  }
  function fresh() { const o = t; do t = rnd(0, 3); while (t === o); do { w = rnd(2, 6); k = rnd(-2, 2); } while (fit()); task.innerHTML = L.tasks[t]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  const fit = () => (t < 2 ? k === 0 : k !== 0) && (t % 2 === 0 ? w === H : w !== H);
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l) { k = Math.max(-2, Math.min(2, k + +b.dataset.l)); return draw(); }
    if (b.dataset.w) { w = Math.max(2, Math.min(6, w + +b.dataset.w)); return draw(); }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k === 'check') { const ok = fit(); out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good[t] : (t < 2 ? k === 0 : k !== 0) ? (t % 2 === 0 ? L.needEq : L.needNe) : t < 2 ? L.needRa : L.needLean; }
  });
  t = -1; fresh();
};

/* 703 Angle turner: turn one arm (buttons or drag) to make each of the six kinds of angle. */
exports.s703 = function (L, root) {
  const { q, rnd, pt } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');
  let base = 0, deg = 30, tk = 1, help = false, drag = false;
  const C = [200, 145], R = 118, rad = Math.PI / 180, kind = d => (d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : d === 180 ? 3 : d < 360 ? 4 : 5);
  const P = (r, d) => (C[0] + r * Math.cos(d * rad)).toFixed(1) + ',' + (C[1] - r * Math.sin(d * rad)).toFixed(1);
  const ln = (p, w, col, dash) => { const [x, y] = p.split(','); return '<line x1="200" y1="145" x2="' + x + '" y2="' + y + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 7"' : '') + '/>'; };
  function draw() {
    let pts = ''; const n = Math.max(2, Math.ceil(deg / 5)); for (let i = 0; i <= n; i++) pts += P(44, base + deg * i / n) + ' ';
    let s = '<polygon points="' + (deg === 360 ? '' : '200,145 ') + pts + '" fill="rgba(245,158,11,.3)"/><polyline points="' + (deg === 90 ? P(30, base) + ' ' + P(42.4, base + 45) + ' ' + P(30, base + 90) : pts) + '" fill="none" stroke="#f59e0b" stroke-width="4"/>';
    if (help) s += ln(P(R, base + 90), 2.5, '#e2e8f0', 1) + ln(P(R, base + 180), 2.5, '#e2e8f0', 1);
    const e = P(R, base + deg).split(',');
    s += ln(P(R, base), 7, '#e2e8f0') + ln(P(R, base + deg), 7, '#38bdf8') + '<circle data-h="1" cx="' + e[0] + '" cy="' + e[1] + '" r="17" fill="rgba(56,189,248,.45)" stroke="#38bdf8" stroke-width="2" style="cursor:grab;touch-action:none"/><circle cx="200" cy="145" r="7" fill="#fff"/>';
    svg.innerHTML = s;
  }
  function fresh() { const o = tk; do tk = rnd(0, 5); while (tk === o); base = rnd(0, 23) * 15; do deg = rnd(1, 23) * 15; while (kind(deg) === tk); help = false; task.innerHTML = L.task(L.kinds[tk]); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  const set = d => { deg = Math.max(15, Math.min(360, d)); draw(); };
  svg.addEventListener('pointerdown', e => { if (e.target.closest('[data-h]')) { drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); } });
  svg.addEventListener('pointermove', e => { if (!drag) return; const p = pt(svg, e); let a = Math.round(((Math.atan2(C[1] - p.y, p.x - C[0]) / rad - base) % 360 + 360) % 360 / 15) * 15 % 360; if (a === 0) a = deg > 180 ? 360 : 15; if (Math.abs(a - deg) < 200) set(a); });
  svg.addEventListener('pointerup', () => { drag = false; });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) return set(deg + +b.dataset.t);
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const k = kind(deg); help = true; draw(); out.className = 'g4-out ' + (k === tk ? 'good' : 'bad'); out.innerHTML = k === tk ? L.good(L.kinds[tk], L.why[tk]) : L.bad(L.kinds[k], L.kinds[tk], L.why[tk]);
  });
  fresh();
};

/* 704 Corner check: what kind of angle is at the orange corner of the shape? A wrong tap shows the corner of a sheet of paper. */
exports.s704 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), opts = q(root, 'opts'), out = q(root, 'out');
  const SH = [[[0, 0], [6, 0], [0, 4]], [[0, 0], [6, 0], [8, 4], [2, 4]], [[0, 4], [3, 0], [6, 4], [3, 3]], [[0, 0], [6, 0], [6, 2], [2, 2], [2, 5], [0, 5]], [[0, 2], [3, 0], [6, 2], [5, 5], [1, 5]], [[0, 0], [6, 0], [4, 4], [1, 4]], [[0, 0], [7, 0], [2, 2]], [[0, 0], [4, 2], [8, 0], [6, 5], [2, 5]], [[0, 2], [4, 2], [4, 0], [8, 3], [4, 6], [4, 4], [0, 4]], [[0, 2], [3, 0], [6, 2], [6, 5], [0, 5]]];
  let P = [], v = 0, kd = 0, done = false, last = -1;
  function kind() {
    const n = P.length, p = P[v], a = P[(v + n - 1) % n], b = P[(v + 1) % n]; let ar = 0; P.forEach((p, i) => { const c = P[(i + 1) % n]; ar += p[0] * c[1] - c[0] * p[1]; });
    const u = [a[0] - p[0], a[1] - p[1]], w = [b[0] - p[0], b[1] - p[1]], cr = (w[0] * u[1] - w[1] * u[0]) * Math.sign(ar), d = u[0] * w[0] + u[1] * w[1], c = d / Math.hypot(u[0], u[1]) / Math.hypot(w[0], w[1]);
    return cr < 0 ? 3 : d === 0 ? 1 : Math.abs(c) < 0.17 ? -1 : d > 0 ? 0 : 2;
  }
  function draw(paper) {
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), U = 32, ox = 200 - (Math.max(...xs) + Math.min(...xs)) * U / 2, oy = 148 - (Math.max(...ys) + Math.min(...ys)) * U / 2, X = p => [ox + p[0] * U, oy + p[1] * U];
    let s = ''; const x0 = ((ox % U) + U) % U, y0 = ((oy % U) + U) % U;
    for (let x = x0; x <= 400; x += U) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="296" stroke="rgba(148,163,184,.22)"/>';
    for (let y = y0; y <= 296; y += U) s += '<line x1="0" y1="' + y + '" x2="400" y2="' + y + '" stroke="rgba(148,163,184,.22)"/>';
    s += '<polygon points="' + P.map(p => X(p).join(',')).join(' ') + '" fill="rgba(56,189,248,.22)" stroke="#e2e8f0" stroke-width="4" stroke-linejoin="round"/>';
    const c = X(P[v]);
    if (paper) {
      const n = P.length, b = X(P[(v + 1) % n]), l = Math.hypot(b[0] - c[0], b[1] - c[1]), u = [(b[0] - c[0]) / l * 64, (b[1] - c[1]) / l * 64]; let ar = 0; P.forEach((p, i) => { const q2 = P[(i + 1) % n]; ar += p[0] * q2[1] - q2[0] * p[1]; });
      const g = Math.sign(ar), w = [-u[1] * g, u[0] * g];
      s += '<polygon points="' + [c, [c[0] + u[0], c[1] + u[1]], [c[0] + u[0] + w[0], c[1] + u[1] + w[1]], [c[0] + w[0], c[1] + w[1]]].map(p => p.map(z => z.toFixed(1)).join(',')).join(' ') + '" fill="rgba(245,158,11,.35)" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 5"/>';
    }
    svg.innerHTML = s + '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="10" fill="#f59e0b" stroke="#fff" stroke-width="2"/>';
  }
  function fresh() {
    let i; do { i = rnd(0, SH.length - 1); const r = rnd(0, 3), m = rnd(0, 1); P = SH[i].map(([x, y]) => { if (m) x = -x; for (let j = 0; j < r; j++) [x, y] = [-y, x]; return [x, y]; }); v = rnd(0, P.length - 1); kd = kind(); } while (i === last || kd < 0 || (kd === 1 && rnd(0, 1)));
    last = i; done = false; draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;
    opts.innerHTML = L.kinds.map((t, j) => '<button class="g4-btn ghost" data-a="' + j + '">' + t + '</button>').join('');
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.a === undefined || done) return;
    const ok = +b.dataset.a === kd; done = ok; draw(true); out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.good(L.kinds[kd]) : L.bad(L.kinds[+b.dataset.a])) + ' ' + L.why[kd];
  });
  fresh();
};

/* 705 Compass flower: choose the opening of the compasses, then tap the six marks to draw circles. */
exports.s705 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), val = q(root, 'val'), task = q(root, 'task'), out = q(root, 'out');
  let R = 3, o = 1, on = new Map(); const U = 24;
  const M = i => [200 + R * U * Math.cos(i * Math.PI / 3 - Math.PI / 2), 200 + R * U * Math.sin(i * Math.PI / 3 - Math.PI / 2)];
  function draw() {
    let s = '<circle cx="200" cy="200" r="' + R * U + '" fill="none" stroke="#e2e8f0" stroke-width="4"/>';
    on.forEach((r, i) => { const p = M(i); s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r * U + '" fill="none" stroke="' + (r === R ? '#f59e0b' : '#f472b6') + '" stroke-width="3"/>'; });
    for (let i = 0; i < 6; i++) { const p = M(i); s += '<circle data-m="' + i + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="13" fill="' + (on.has(i) ? '#f59e0b' : '#38bdf8') + '" stroke="#fff" stroke-width="2" style="cursor:pointer"/>'; }
    svg.innerHTML = s + '<circle cx="200" cy="200" r="6" fill="#fff"/>'; val.textContent = L.open(o);
  }
  function fresh() { const old = R; do R = rnd(2, 4); while (R === old); do o = rnd(1, 4); while (o === R); on = new Map(); task.innerHTML = L.task(R); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  root.addEventListener('click', e => {
    const m = e.target.closest('[data-m]'); if (m) { const i = +m.dataset.m; if (on.get(i) === o) on.delete(i); else on.set(i, o); return draw(); }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o) { o = Math.max(1, Math.min(4, o + +b.dataset.o)); return draw(); }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k === 'check') { const w = [...on.values()].some(r => r !== R), ok = on.size === 6 && !w; out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(R) : w || !on.size ? L.badOpen(R) : L.badNum(on.size); }
  });
  fresh();
};
