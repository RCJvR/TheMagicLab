// Grade 5 Math Magician, Chapter 6 sims (2-D shapes and angles). Each is (L, root) => void and may only use window.G4.

/* Static figure helpers for gen_ch6.js (question and lesson drawings). pts in grid units; u = px per unit. */
exports.poly = function (pts, opt) {
  const o = opt || {}, u = o.u || 30, pad = 14;
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), mx = Math.min(...xs), my = Math.min(...ys);
  const W = (Math.max(...xs) - mx) * u + pad * 2, H = (Math.max(...ys) - my) * u + pad * 2;
  const P = pts.map(p => [(p[0] - mx) * u + pad, (p[1] - my) * u + pad]);
  let s = '<polygon points="' + P.map(p => p.join(',')).join(' ') + '" fill="rgba(158,212,60,.18)" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>';
  (o.ra || []).forEach(i => { // right-angle marks at vertex i
    const n = P.length, c = P[i], a = P[(i + n - 1) % n], b = P[(i + 1) % n], k = 12;
    const ua = [(a[0] - c[0]), (a[1] - c[1])], ub = [(b[0] - c[0]), (b[1] - c[1])];
    const la = Math.hypot(...ua), lb = Math.hypot(...ub);
    const p1 = [c[0] + ua[0] / la * k, c[1] + ua[1] / la * k], p3 = [c[0] + ub[0] / lb * k, c[1] + ub[1] / lb * k], p2 = [p1[0] + ub[0] / lb * k, p1[1] + ub[1] / lb * k];
    s += '<polyline points="' + [p1, p2, p3].map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '" fill="none" stroke="currentColor" stroke-width="2"/>';
  });
  (o.labels || []).forEach(([i, t]) => { const p = P[i]; s += '<text x="' + p[0] + '" y="' + (p[1] - 6) + '" font-size="18" font-weight="800" fill="currentColor" text-anchor="middle">' + t + '</text>'; });
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:' + Math.min(W, o.max || 220) + 'px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible" role="img" aria-label="' + (o.label || 'shape') + '">' + s + '</svg>';
};
/* An angle drawn with two arms; deg is the size in degrees, rot the turn of the first arm. */
exports.angle = function (deg, rot, label) {
  const r = Math.PI / 180, c = [70, 70], L = 58, a1 = (rot || 0) * r, a2 = ((rot || 0) - deg) * r;
  const e1 = [c[0] + L * Math.cos(a1), c[1] + L * Math.sin(a1)], e2 = [c[0] + L * Math.cos(a2), c[1] + L * Math.sin(a2)];
  const ar = 18, s1 = [c[0] + ar * Math.cos(a1), c[1] + ar * Math.sin(a1)], s2 = [c[0] + ar * Math.cos(a2), c[1] + ar * Math.sin(a2)];
  const f = v => v.toFixed(1);
  const arc = deg === 90 ? '<polyline points="' + f(s1[0]) + ',' + f(s1[1]) + ' ' + f(s1[0] + s2[0] - c[0]) + ',' + f(s1[1] + s2[1] - c[1]) + ' ' + f(s2[0]) + ',' + f(s2[1]) + '" fill="none" stroke="#9ed43c" stroke-width="2.5"/>'
    : '<path d="M' + f(s1[0]) + ' ' + f(s1[1]) + ' A' + ar + ' ' + ar + ' 0 ' + (deg > 180 ? 1 : 0) + ' 0 ' + f(s2[0]) + ' ' + f(s2[1]) + '" fill="none" stroke="#9ed43c" stroke-width="2.5"/>';
  return '<svg viewBox="0 0 140 140" style="width:110px;display:inline-block;margin:4px 8px;vertical-align:middle" role="img" aria-label="' + (label || 'angle') + '"><line x1="70" y1="70" x2="' + f(e1[0]) + '" y2="' + f(e1[1]) + '" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="70" y1="70" x2="' + f(e2[0]) + '" y2="' + f(e2[1]) + '" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' + arc + '</svg>';
};

/* 601 Shape sort: six shapes; tap every shape that fits the rule. */
exports.s601 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const svg = q(root, 'svg'), rule = q(root, 'rule'), out = q(root, 'out');
  let items = [], pick = new Set(), rk = '';
  const fits = (k, it) => k === 'curved' ? it.kind !== 'poly' : k === 'straight' ? it.kind === 'poly' : k === 'circle' ? it.kind === 'circle' : it.kind === 'poly' && it.n === +k;
  function polyPts(n, cx, cy, R) {
    const reg = Math.random() < 0.4, rot = Math.random() * Math.PI * 2, pts = [];
    for (let i = 0; i < n; i++) {
      const a = rot + (i + (reg ? 0 : (Math.random() - 0.5) * 0.45)) * 2 * Math.PI / n, r = reg ? R : R * (0.72 + Math.random() * 0.28);
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
  }
  function shapeSvg(it, cx, cy) {
    const st = ' fill="rgba(158,212,60,.16)" stroke="#e2e8f0" stroke-width="3" stroke-linejoin="round"';
    if (it.kind === 'circle') return '<circle cx="' + cx + '" cy="' + cy + '" r="44"' + st + '/>';
    if (it.kind === 'oval') return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="52" ry="30"' + st + '/>';
    if (it.kind === 'semi') return '<path d="M' + (cx - 48) + ' ' + (cy + 20) + ' A48 48 0 0 1 ' + (cx + 48) + ' ' + (cy + 20) + ' Z"' + st + '/>';
    if (it.kind === 'arch') return '<path d="M' + (cx - 34) + ' ' + (cy + 42) + ' V' + (cy - 6) + ' A34 34 0 0 1 ' + (cx + 34) + ' ' + (cy - 6) + ' V' + (cy + 42) + ' Z"' + st + '/>';
    if (it.kind === 'sector') return '<path d="M' + (cx - 36) + ' ' + (cy + 36) + ' V' + (cy - 40) + ' A76 76 0 0 1 ' + (cx + 40) + ' ' + (cy + 36) + ' Z"' + st + '/>';
    const P = polyPts(it.n, cx, cy, 48);
    return '<polygon points="' + P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '"' + st + '/>' + P.map(p => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" fill="#fbbf24"/>').join('');
  }
  function draw() {
    svg.innerHTML = items.map((it, i) => {
      const cx = 67 + (i % 3) * 133, cy = 67 + Math.floor(i / 3) * 133, on = pick.has(i);
      return '<g data-i="' + i + '" style="cursor:pointer" role="button" aria-pressed="' + on + '" aria-label="' + L.shapeN(i + 1) + '"><rect x="' + (cx - 63) + '" y="' + (cy - 63) + '" width="126" height="126" rx="12" fill="' + (on ? 'rgba(251,191,36,.18)' : 'rgba(255,255,255,.03)') + '" stroke="' + (on ? '#fbbf24' : 'rgba(255,255,255,.15)') + '" stroke-width="' + (on ? 4 : 1.5) + '"/>' + it.svg + '</g>';
    }).join('');
  }
  function fresh() {
    const KEYS = ['3', '4', '5', '6', '7', 'circle', 'curved', 'straight'];
    rk = KEYS[rnd(0, KEYS.length - 1)];
    const pool = () => { const r = rnd(0, 10); return r < 6 ? { kind: 'poly', n: rnd(3, 7) } : { kind: ['circle', 'oval', 'semi', 'arch', 'sector'][r - 6] }; };
    do { items = Array.from({ length: 6 }, pool); } while (!items.some(it => fits(rk, it)) || items.every(it => fits(rk, it)));
    // make sure the named shape is often there more than once
    if (/^\d$/.test(rk) && Math.random() < 0.5) items[rnd(0, 5)] = { kind: 'poly', n: +rk };
    items = shuffle(items);
    items.forEach((it, i) => { it.svg = shapeSvg(it, 67 + (i % 3) * 133, 67 + Math.floor(i / 3) * 133); });
    pick = new Set(); rule.textContent = L.rule[rk]; draw();
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const want = items.map((it, i) => fits(rk, it) ? i : -1).filter(i => i >= 0);
    const missed = want.filter(i => !pick.has(i)).length, extra = [...pick].filter(i => !want.includes(i)).length;
    if (!missed && !extra) { out.className = 'g4-out good'; out.innerHTML = L.good(want.length); }
    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(missed, extra); }
  }
  root.addEventListener('click', e => {
    const g = e.target.closest('[data-i]');
    if (g) { const i = +g.dataset.i; pick.has(i) ? pick.delete(i) : pick.add(i); draw(); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();
  });
  fresh();
};

/* Shared geometry for 602 and 604: points are grid [x, y]. */
exports.geo = function (P) {
  const n = P.length, sub = (a, b) => [a[0] - b[0], a[1] - b[1]], cr = (a, b) => a[0] * b[1] - a[1] * b[0], dt = (a, b) => a[0] * b[0] + a[1] * b[1];
  let area = 0; for (let i = 0; i < n; i++) area += cr(P[i], P[(i + 1) % n]);
  const len2 = P.map((p, i) => { const d = sub(P[(i + 1) % n], p); return dt(d, d); });
  const corner = P.map((p, i) => { const a = sub(p, P[(i + n - 1) % n]), b = sub(P[(i + 1) % n], p); return { c: cr(a, b), d: dt(a, b) }; });
  const straight = corner.some(k => k.c === 0);
  const ra = corner.map((k, i) => k.d === 0 && k.c !== 0 && Math.sign(k.c) === Math.sign(area) ? i : -1).filter(i => i >= 0);
  const segX = (a, b, c, d) => { const d1 = cr(sub(b, a), sub(c, a)), d2 = cr(sub(b, a), sub(d, a)), d3 = cr(sub(d, c), sub(a, c)), d4 = cr(sub(d, c), sub(b, c)); return d1 * d2 < 0 && d3 * d4 < 0; };
  let cross = false;
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (segX(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) cross = true; }
  const dup = new Set(P.map(p => p.join(','))).size < n;
  return { area: Math.abs(area) / 2, len2, ra, straight, cross, dup, ok: !straight && !cross && !dup && area !== 0 };
};

/* 602 Quadrilateral lab: drag the corners; right-angle and equal-side marks update; make the shape asked for. */
exports.s602 = function (L, root) {
  const { q, rnd, pt } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');
  const S = 45, X0 = 20, Y0 = 20, COLS = 9, ROWS = 7;
  let P = [], drag = -1, sel = -1, tk = '';
  const geo = L.geo; // passed in from exports.geo by gen_ch6.js
  const xy = p => [X0 + p[0] * S, Y0 + p[1] * S];
  function draw() {
    let s = '';
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) s += '<circle cx="' + (X0 + x * S) + '" cy="' + (Y0 + y * S) + '" r="3" fill="rgba(226,232,240,0.62)"/>';
    const g = geo(P), Q = P.map(xy);
    s += '<polygon points="' + Q.map(p => p.join(',')).join(' ') + '" fill="rgba(158,212,60,.18)" stroke="#e2e8f0" stroke-width="3.5" stroke-linejoin="round"/>';
    if (!g.dup && !g.cross) {
      // equal sides get the same number of ticks
      const groups = {}; g.len2.forEach((l, i) => { (groups[l] = groups[l] || []).push(i); });
      let tickN = 0;
      Object.values(groups).filter(a => a.length > 1).forEach(a => { tickN++; a.forEach(i => {
        const A = Q[i], B = Q[(i + 1) % 4], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, u = [(B[0] - A[0]) / d, (B[1] - A[1]) / d], nrm = [-u[1], u[0]];
        for (let t = 0; t < tickN; t++) { const o = (t - (tickN - 1) / 2) * 7, c = [m[0] + u[0] * o, m[1] + u[1] * o]; s += '<line x1="' + (c[0] - nrm[0] * 8).toFixed(1) + '" y1="' + (c[1] - nrm[1] * 8).toFixed(1) + '" x2="' + (c[0] + nrm[0] * 8).toFixed(1) + '" y2="' + (c[1] + nrm[1] * 8).toFixed(1) + '" stroke="#fbbf24" stroke-width="3"/>'; }
      }); });
      g.ra.forEach(i => {
        const c = Q[i], a = Q[(i + 3) % 4], b = Q[(i + 1) % 4], k = 26, la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]);
        const p1 = [c[0] + (a[0] - c[0]) / la * k, c[1] + (a[1] - c[1]) / la * k], p3 = [c[0] + (b[0] - c[0]) / lb * k, c[1] + (b[1] - c[1]) / lb * k], p2 = [p1[0] + p3[0] - c[0], p1[1] + p3[1] - c[1]];
        s += '<polyline points="' + [p1, p2, p3].map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '" fill="none" stroke="#9ed43c" stroke-width="3"/>';
      });
    }
    s += Q.map((p, i) => '<circle data-v="' + i + '" cx="' + p[0] + '" cy="' + p[1] + '" r="15" fill="' + (sel === i ? '#fbbf24' : 'rgba(251,191,36,.35)') + '" stroke="#fbbf24" stroke-width="2" style="cursor:grab;touch-action:none"/>').join('');
    svg.innerHTML = s;
  }
  function kind(g) {
    if (!g.ok) return 'none';
    const eq = g.len2.every(l => l === g.len2[0]);
    if (g.ra.length === 4) return eq ? 'square' : 'rect';
    return 'quad' + g.ra.length;
  }
  function fresh() {
    const TASKS = ['square', 'rect', 'quad0', 'quad1', 'quad2'];
    tk = TASKS[rnd(0, TASKS.length - 1)];
    do { P = [[rnd(1, 3), rnd(1, 2)], [rnd(5, 7), rnd(0, 2)], [rnd(5, 8), rnd(4, 6)], [rnd(0, 3), rnd(4, 6)]]; } while (!geo(P).ok || kind(geo(P)) === tk);
    sel = -1; task.textContent = L.task[tk]; draw();
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function snap(e) { const p = pt(svg, e); return [Math.max(0, Math.min(COLS - 1, Math.round((p.x - X0) / S))), Math.max(0, Math.min(ROWS - 1, Math.round((p.y - Y0) / S)))]; }
  svg.addEventListener('pointerdown', e => {
    const v = e.target.closest('[data-v]');
    if (v) { drag = sel = +v.dataset.v; svg.setPointerCapture(e.pointerId); e.preventDefault(); draw(); }
    else if (sel >= 0) { P[sel] = snap(e); draw(); }
  });
  svg.addEventListener('pointermove', e => { if (drag < 0) return; const s = snap(e); if (s[0] !== P[drag][0] || s[1] !== P[drag][1]) { P[drag] = s; draw(); } });
  svg.addEventListener('pointerup', () => { drag = -1; });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const g = geo(P), k = kind(g);
    out.className = 'g4-out ' + (k === tk ? 'good' : 'bad');
    out.innerHTML = k === tk ? L.good[tk] : L.bad(L.is[k], g.ra.length);
  });
  fresh();
};

/* 603 Angle turner: turn one arm; make an angle that is a right angle, smaller or bigger. A paper corner checks it. */
exports.s603 = function (L, root) {
  const { q, rnd, pt } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'), corner = q(root, 'corner');
  let base = 0, deg = 30, tk = 'right', show = false, drag = false;
  const C = [200, 150], R = 120, rad = Math.PI / 180, f = v => v.toFixed(1);
  function draw() {
    const a1 = -base * rad, a2 = -(base + deg) * rad;
    const e1 = [C[0] + R * Math.cos(a1), C[1] + R * Math.sin(a1)], e2 = [C[0] + R * Math.cos(a2), C[1] + R * Math.sin(a2)];
    const ar = 34, s1 = [C[0] + ar * Math.cos(a1), C[1] + ar * Math.sin(a1)], s2 = [C[0] + ar * Math.cos(a2), C[1] + ar * Math.sin(a2)];
    let s = '';
    if (show) { // paper corner: a quarter turn from the fixed arm
      const b = -(base + 90) * rad, k = 92, p1 = [C[0] + k * Math.cos(a1), C[1] + k * Math.sin(a1)], p3 = [C[0] + k * Math.cos(b), C[1] + k * Math.sin(b)];
      s += '<polygon points="' + C.join(',') + ' ' + f(p1[0]) + ',' + f(p1[1]) + ' ' + f(p1[0] + p3[0] - C[0]) + ',' + f(p1[1] + p3[1] - C[1]) + ' ' + f(p3[0]) + ',' + f(p3[1]) + '" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="2" stroke-dasharray="7 5"/>';
    }
    s += deg === 90 ? '<polyline points="' + f(s1[0]) + ',' + f(s1[1]) + ' ' + f(s1[0] + s2[0] - C[0]) + ',' + f(s1[1] + s2[1] - C[1]) + ' ' + f(s2[0]) + ',' + f(s2[1]) + '" fill="none" stroke="#9ed43c" stroke-width="4"/>'
      : '<path d="M' + f(s1[0]) + ' ' + f(s1[1]) + ' A' + ar + ' ' + ar + ' 0 0 0 ' + f(s2[0]) + ' ' + f(s2[1]) + '" fill="none" stroke="#9ed43c" stroke-width="4"/>';
    s += '<line x1="' + C[0] + '" y1="' + C[1] + '" x2="' + f(e1[0]) + '" y2="' + f(e1[1]) + '" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>';
    s += '<line x1="' + C[0] + '" y1="' + C[1] + '" x2="' + f(e2[0]) + '" y2="' + f(e2[1]) + '" stroke="#fbbf24" stroke-width="7" stroke-linecap="round"/><circle data-h="1" cx="' + f(e2[0]) + '" cy="' + f(e2[1]) + '" r="16" fill="rgba(251,191,36,.45)" stroke="#fbbf24" stroke-width="2" style="cursor:grab;touch-action:none"/><circle cx="' + C[0] + '" cy="' + C[1] + '" r="7" fill="#fff"/>';
    svg.innerHTML = s;
    corner.setAttribute('aria-pressed', show);
  }
  function fresh() {
    tk = ['right', 'small', 'big'][rnd(0, 2)]; base = rnd(0, 23) * 15; deg = [30, 45, 60, 120, 135, 150].filter(d => (tk === 'small' ? d > 90 : tk === 'big' ? d < 90 : true))[rnd(0, 2)];
    show = false; task.textContent = L.task[tk]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function setDeg(d) { deg = Math.max(5, Math.min(175, d)); draw(); }
  svg.addEventListener('pointerdown', e => { if (e.target.closest('[data-h]')) { drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); } });
  svg.addEventListener('pointermove', e => {
    if (!drag) return; const p = pt(svg, e);
    let a = Math.atan2(-(p.y - C[1]), p.x - C[0]) / rad - base; a = ((a % 360) + 360) % 360;
    if (a > 180) a = a > 270 ? 5 : 175;
    setDeg(Math.round(a / 5) * 5);
  });
  svg.addEventListener('pointerup', () => { drag = false; });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) return setDeg(deg + +b.dataset.t);
    if (b.dataset.k === 'corner') { show = !show; return draw(); }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const k = deg === 90 ? 'right' : deg < 90 ? 'small' : 'big';
    show = true; draw();
    out.className = 'g4-out ' + (k === tk ? 'good' : 'bad');
    out.innerHTML = (k === tk ? L.good : L.bad) + ' ' + L.is[k];
  });
  fresh();
};

/* 604 Geoboard: tap dots to draw a polygon that matches the task; right angles are marked when the shape is closed. */
exports.s604 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');
  const S = 45, X0 = 20, Y0 = 20, COLS = 9, ROWS = 7;
  const geo = L.geo; // passed in from exports.geo by gen_ch6.js
  const TASKS = [{ k: 't1', n: 3, ra: 1 }, { k: 'sq', n: 4, sq: 1 }, { k: 'rect', n: 4, rect: 1 }, { k: 'q0', n: 4, ra: 0 }, { k: 'p2', n: 5, ra: 2 }, { k: 'p0', n: 5, ra: 0 }, { k: 'h', n: 6 }, { k: 'h5', n: 6, ra: 5 }, { k: 'hept', n: 7 }];
  let P = [], closed = false, T = TASKS[0];
  function draw() {
    let s = '';
    if (P.length) {
      const Q = P.map(p => [X0 + p[0] * S, Y0 + p[1] * S]);
      s += closed ? '<polygon points="' + Q.map(p => p.join(',')).join(' ') + '" fill="rgba(158,212,60,.2)" stroke="#e2e8f0" stroke-width="3.5" stroke-linejoin="round"/>'
        : '<polyline points="' + Q.map(p => p.join(',')).join(' ') + '" fill="none" stroke="#e2e8f0" stroke-width="3.5" stroke-linejoin="round"/>';
      if (closed) {
        const g = geo(P), n = P.length;
        if (g.ok) g.ra.forEach(i => {
          const c = Q[i], a = Q[(i + n - 1) % n], b = Q[(i + 1) % n], k = 18, la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]);
          const p1 = [c[0] + (a[0] - c[0]) / la * k, c[1] + (a[1] - c[1]) / la * k], p3 = [c[0] + (b[0] - c[0]) / lb * k, c[1] + (b[1] - c[1]) / lb * k];
          s += '<polyline points="' + [p1, [p1[0] + p3[0] - c[0], p1[1] + p3[1] - c[1]], p3].map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '" fill="none" stroke="#9ed43c" stroke-width="3"/>';
        });
      }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const i = P.findIndex(p => p[0] === x && p[1] === y);
      s += '<circle data-x="' + x + '" data-y="' + y + '" cx="' + (X0 + x * S) + '" cy="' + (Y0 + y * S) + '" r="' + (i >= 0 ? 9 : 5) + '" fill="' + (i === 0 && !closed && P.length > 2 ? '#fbbf24' : i >= 0 ? '#9ed43c' : 'rgba(226,232,240,.5)') + '"/><circle data-x="' + x + '" data-y="' + y + '" cx="' + (X0 + x * S) + '" cy="' + (Y0 + y * S) + '" r="20" fill="transparent" style="cursor:pointer"/>';
    }
    svg.innerHTML = s;
  }
  function fresh() { T = TASKS[rnd(0, TASKS.length - 1)]; P = []; closed = false; task.textContent = L.task[T.k]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  function check() {
    if (!closed) { out.className = 'g4-out bad'; out.innerHTML = L.notClosed; return; }
    const g = geo(P), n = P.length;
    if (!g.ok) { out.className = 'g4-out bad'; out.innerHTML = g.straight ? L.straight : L.crossing; return; }
    const probs = [];
    if (n !== T.n) probs.push(L.sides(n, T.n));
    if (T.ra !== undefined && g.ra.length !== T.ra) probs.push(L.rights(g.ra.length, T.ra));
    if ((T.sq || T.rect) && g.ra.length !== 4) probs.push(L.rights(g.ra.length, 4));
    const eq = g.len2.every(l => l === g.len2[0]);
    if (T.sq && g.ra.length === 4 && !eq) probs.push(L.notEqual);
    if (T.rect && g.ra.length === 4 && eq) probs.push(L.isSquare);
    out.className = 'g4-out ' + (probs.length ? 'bad' : 'good');
    out.innerHTML = probs.length ? probs.join(' ') : L.good(g.ra.length);
  }
  root.addEventListener('click', e => {
    const d = e.target.closest('[data-x]');
    if (d && !closed) {
      const p = [+d.dataset.x, +d.dataset.y];
      if (P.length > 2 && p[0] === P[0][0] && p[1] === P[0][1]) closed = true;
      else if (!P.some(o => o[0] === p[0] && o[1] === p[1])) P.push(p);
      draw(); if (closed) check(); return;
    }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'undo') { if (closed) closed = false; else P.pop(); draw(); }
    else if (b.dataset.k === 'clear') { P = []; closed = false; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
    else if (b.dataset.k === 'check') check();
    else if (b.dataset.k === 'new') fresh();
  });
  fresh();
};
