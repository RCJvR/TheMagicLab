// Grade 6 Math Magician, Chapter 13 sims (3-D objects and views). Each is (L, root) => void and may only use window.G4.
const g5 = require('../math-gr5/sims_ch12.js');
const adapt = (fn, pairs) => { let s = fn.toString(); pairs.forEach(([a, b]) => { if (!s.includes(a)) throw new Error('Grade 5 sim changed: ' + a); s = s.split(a).join(b); }); return eval('(' + s + ')'); };

/* Any object, drawn from its real corners: pr3 … pr6 (prisms), py3 … py6 (pyramids), cube, box, cyl, cone, sphere.
   An edge is dashed when both faces next to it point away from the viewer. Self-contained: also passed to the sims through L. */
exports.solid = function (kind, col, w, label) {
  const c = col || 'currentColor', st = ' stroke="' + c + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', hid = ' stroke="' + c + '" stroke-width="2" stroke-dasharray="5 5" opacity=".6" fill="none"', f = ' fill="rgba(158,212,60,.2)"'; let g = '';
  if (kind === 'cyl') g = '<path d="M25 28 V94 A35 11 0 0 0 95 94 V28"' + f + st + '/><path d="M25 94 A35 11 0 0 1 95 94"' + hid + '/><ellipse cx="60" cy="28" rx="35" ry="11"' + f + st + '/>';
  else if (kind === 'cone') g = '<path d="M25 94 L60 14 L95 94 A35 11 0 0 1 25 94 Z"' + f + st + '/><path d="M25 94 A35 11 0 0 1 95 94"' + hid + '/>';
  else if (kind === 'sphere') g = '<circle cx="60" cy="60" r="42"' + f + st + '/><path d="M18 60 A42 12 0 0 0 102 60" fill="none"' + st + '/><path d="M18 60 A42 12 0 0 1 102 60"' + hid + '/>';
  else {
    const py = kind.slice(0, 2) === 'py', n = kind === 'cube' || kind === 'box' ? 4 : +kind[2], rot = { cube: 20, box: 20, pr3: 78, py3: 72, pr4: 20, py4: 20, pr5: 8, py5: 8, pr6: 12, py6: 12 }[kind] * Math.PI / 180;
    let B = Array.from({ length: n }, (_, i) => { const a = (i * 2 + (n === 4 ? 1 : 0)) * Math.PI / n; return [Math.cos(a), Math.sin(a)]; });
    if (kind === 'box') B = B.map(p => [p[0] * 1.5, p[1] * 0.85]);
    const h = kind === 'cube' ? Math.SQRT2 : kind === 'box' ? 0.95 : py ? 2 : n === 3 ? 1.8 : 1.6, V = B.map(p => [p[0], p[1], 0]).concat(py ? [[0, 0, h]] : B.map(p => [p[0], p[1], h]));
    const k = B.map((_, i) => i), Fs = [k.slice()].concat(py ? k.map(i => [i, (i + 1) % n, n]) : [k.map(i => i + n)], py ? [] : k.map(i => [i, (i + 1) % n, (i + 1) % n + n, i + n]));
    const mid = V.reduce((s, p) => s.map((x, i) => x + p[i] / V.length), [0, 0, 0]), T = 24 * Math.PI / 180;
    const P = V.map(p => { const X = p[0] * Math.cos(rot) - p[1] * Math.sin(rot), Y = p[0] * Math.sin(rot) + p[1] * Math.cos(rot); return [X, -(p[2] * Math.cos(T) + Y * Math.sin(T))]; });
    const eye = [-Math.sin(rot) * Math.cos(T), -Math.cos(rot) * Math.cos(T), Math.sin(T)];
    const front = Fs.map(F => { const [a, b, d] = F.map(i => V[i]), u = b.map((x, i) => x - a[i]), v = d.map((x, i) => x - b[i]); let N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; if (dot(N, a.map((x, i) => x - mid[i])) < 0) N = N.map(x => -x); return dot(N, eye) > 1e-9; });
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(104 / W, 104 / H), Q = P.map(p => [(60 + (p[0] - x0 - W / 2) * s).toFixed(1), (60 + (p[1] - y0 - H / 2) * s).toFixed(1)]);
    const E = new Map(); Fs.forEach((F, j) => F.forEach((a, i) => { const b = F[(i + 1) % F.length], key = Math.min(a, b) + '-' + Math.max(a, b); E.set(key, (E.get(key) || false) || front[j]); }));
    const ln = (key, a) => { const [i, j] = key.split('-').map(Number); return '<line x1="' + Q[i][0] + '" y1="' + Q[i][1] + '" x2="' + Q[j][0] + '" y2="' + Q[j][1] + '"' + a + '/>'; };
    E.forEach((vis, key) => { if (!vis) g += ln(key, hid); }); Fs.forEach((F, j) => { if (front[j]) g += '<polygon points="' + F.map(i => Q[i].join(',')).join(' ') + '"' + f + '/>'; }); E.forEach((vis, key) => { if (vis) g += ln(key, st); });
  }
  return '<svg viewBox="0 0 120 120" style="width:' + (w || 110) + 'px;display:inline-block;vertical-align:middle;margin:4px" role="img" aria-label="' + (label || '') + '">' + g + '</svg>';
};

/* The net of a prism, pyramid, cube or box, built from its faces. nums: numbers in the faces. drop: leave out this face. */
exports.net = function (kind, col, w, nums, drop) {
  const c = col || 'currentColor', n = kind === 'cube' || kind === 'box' ? 4 : +kind[2], py = kind.slice(0, 2) === 'py', R = [];
  const poly = (a, b, m) => { const p = [a, b], t = -2 * Math.PI / m; for (let i = 2; i < m; i++) { const u = p[i - 2], v = p[i - 1], dx = v[0] - u[0], dy = v[1] - u[1]; p.push([v[0] + dx * Math.cos(t) - dy * Math.sin(t), v[1] + dx * Math.sin(t) + dy * Math.cos(t)]); } return p; };
  if (py) { const B = poly([1, 0], [0, 0], n).map(p => [p[0], p[1]]), m = B.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]); R.push(B); B.forEach((a, i) => { const b = B[(i + 1) % n], q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [q[0] - m[0], q[1] - m[1]], l = Math.hypot(d[0], d[1]), h = n === 3 ? Math.sqrt(3) / 2 : 1.25; R.push([a, b, [q[0] + d[0] / l * h, q[1] + d[1] / l * h]]); }); }
  else {
    const W = kind === 'cube' ? [1, 1, 1, 1] : kind === 'box' ? [1.7, 0.8, 1.7, 0.8] : Array(n).fill(1), h = kind === 'cube' ? 1 : kind === 'box' ? 1 : 1.5; let x = 0;
    W.forEach(v => { R.push([[x, 0], [x + v, 0], [x + v, h], [x, h]]); x += v; }); const j = kind === 'box' ? 0 : 1, xa = W.slice(0, j).reduce((s, v) => s + v, 0);
    if (kind === 'box') R.push([[0, 0], [1.7, 0], [1.7, -0.8], [0, -0.8]], [[0, h], [1.7, h], [1.7, h + 0.8], [0, h + 0.8]]); else R.push(poly([xa, 0], [xa + 1, 0], n), poly([xa + 1, h], [xa, h], n));
  }
  if (drop !== undefined) R.splice(drop, 1);
  const A = R.flat(), x0 = Math.min(...A.map(p => p[0])), y0 = Math.min(...A.map(p => p[1])), X = Math.max(...A.map(p => p[0])) - x0, Y = Math.max(...A.map(p => p[1])) - y0, s = Math.min(170 / X, 170 / Y), q = p => [(5 + (p[0] - x0) * s), (5 + (p[1] - y0) * s)];
  const g = R.map((F, i) => { const Z = F.map(q), m = Z.reduce((t, p) => [t[0] + p[0] / Z.length, t[1] + p[1] / Z.length], [0, 0]); return '<polygon points="' + Z.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="rgba(158,212,60,.2)" stroke="' + c + '" stroke-width="2.5" stroke-linejoin="round"/>' + (nums ? '<text x="' + m[0].toFixed(1) + '" y="' + (m[1] + 7).toFixed(1) + '" font-size="20" font-weight="800" text-anchor="middle" fill="' + c + '">' + nums[i] + '</text>' : ''); }).join('');
  return '<svg viewBox="0 0 ' + (X * s + 10).toFixed(0) + ' ' + (Y * s + 10).toFixed(0) + '" style="width:' + Math.round((X * s + 10) * (w || 170) / 180) + 'px;max-width:100%;display:inline-block;margin:6px" role="img" aria-hidden="true">' + g + '</svg>';
};

/* A stack of cubes. H[a][b] = height; a runs left to right along the front, b runs from the front to the back. */
exports.stack = function (H, front, side, col, w) {
  const c = col || 'currentColor', u = 46, cx = u * 0.866, cy = u * 0.5, P = (a, b, z) => [(a + b) * cx, (a - b) * cy - z * u], pg = (pts, f) => '<polygon points="' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '" fill="' + f + '" stroke="' + c + '" stroke-width="2.5" stroke-linejoin="round"/>'; let g = '';
  for (let b = 2; b >= 0; b--) for (let a = 0; a < 3; a++) for (let z = 0; z < H[a][b]; z++) g += pg([P(a, b, z), P(a + 1, b, z), P(a + 1, b, z + 1), P(a, b, z + 1)], '#f59e0b') + pg([P(a + 1, b, z), P(a + 1, b + 1, z), P(a + 1, b + 1, z + 1), P(a + 1, b, z + 1)], '#0ea5e9') + pg([P(a, b, z + 1), P(a + 1, b, z + 1), P(a + 1, b + 1, z + 1), P(a, b + 1, z + 1)], '#a3d94a');
  const t = (x, y, s, f) => '<text x="' + x + '" y="' + y + '" font-size="18" font-weight="800" text-anchor="middle" fill="' + c + '">' + s + '</text>';
  g += t(16, 78, '↗ ' + front) + t(226, 78, side + ' ↖');
  return '<svg viewBox="-40 -216 330 304" style="width:' + (w || 270) + 'px;max-width:100%;display:block;margin:6px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* The three views of a stack, as 3 × 3 rows from top to bottom. */
exports.views = function (H) {
  const I = [0, 1, 2], fr = I.map(a => Math.max(...H[a])), sd = I.map(b => Math.max(H[0][b], H[1][b], H[2][b])), up = m => I.map(r => I.map(x => m[x] > 2 - r ? 1 : 0));
  return { front: up(fr), side: up(sd), top: I.map(r => I.map(a => H[a][2 - r] ? 1 : 0)) };
};
exports.vgrid = (R, w, lab) => `<svg viewBox="0 0 104 ${lab ? 130 : 104}" style="width:${w || 96}px;display:inline-block;margin:6px 10px" role="img" aria-hidden="true">${R.flatMap((r, i) => r.map((v, j) => `<rect x="${4 + j * 32}" y="${4 + i * 32}" width="32" height="32" fill="${v ? '#f59e0b' : 'none'}" stroke="currentColor" stroke-width="${v ? 2.5 : 1}" ${v ? '' : 'stroke-opacity=".4"'}/>`)).join('')}${lab ? `<text x="52" y="125" font-size="20" font-weight="800" text-anchor="middle" fill="currentColor">${lab}</text>` : ''}</svg>`;

// 1301 Mystery object: Grade 5 sim with twelve objects
exports.s1301 = adapt(g5.s1201, [["['cube', 'rprism', 'tprism', 'cyl', 'cone', 'pyr', 'tpyr', 'sphere']", "['cube', 'box', 'pr3', 'pr5', 'pr6', 'py3', 'py4', 'py5', 'py6', 'cyl', 'cone', 'sphere']"]]);

/* 1302 Straws and clay: count faces, vertices and edges. */
exports.s1302 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const pic = q(root, 'pic'), out = q(root, 'out'), I = ['f', 'v', 'e'].map(k => q(root, k)), K = ['cube', 'box', 'pr3', 'pr5', 'pr6', 'py3', 'py4', 'py5', 'py6']; let k = 'cube', last = '';
  function fresh() { do k = K[rnd(0, 8)]; while (k === last); last = k; pic.innerHTML = L.solid(k, '#e2e8f0', 190, L.name[k]) + '<div style="font-size:18px;font-weight:800;color:#e2e8f0">' + L.name[k] + '</div>'; I.forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask; }
  function check() {
    const n = k === 'cube' || k === 'box' ? 4 : +k[2], py = k.slice(0, 2) === 'py', want = py ? [n + 1, n + 1, 2 * n] : [n + 2, 2 * n, 3 * n]; let first = -1;
    I.forEach((i, j) => { const ok = num(i.value) === want[j]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = j; });
    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.good(want[2], want[1]) : L.bad(first, py, n);
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1303 Fold it up: which object does this net make? */
exports.s1303 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const pic = q(root, 'pic'), grid = q(root, 'grid'), out = q(root, 'out'), K = ['cube', 'box', 'pr3', 'pr5', 'pr6', 'py3', 'py4', 'py5', 'py6']; let k = 'cube', last = '', done = false;
  function fresh() {
    do k = K[rnd(0, 8)]; while (k === last); last = k; done = false; pic.innerHTML = L.net(k, '#e2e8f0', 250);
    const near = k === 'cube' || k === 'box' ? ['cube', 'box', 'pr3', 'py4', 'pr5'].filter(x => x !== k) : K.filter(x => x !== k && (x[2] === k[2] || x.slice(0, 2) === k.slice(0, 2))), O = shuffle([k].concat(shuffle(near).slice(0, 3)));
    grid.innerHTML = O.map(x => '<button class="g4-btn ghost" data-o="' + x + '" style="padding:4px;width:124px;font-size:14px;line-height:1.2">' + L.solid(x, 'currentColor', 84, '') + '<br>' + L.name[x] + '</button>').join(''); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'new') return fresh(); if (!b.dataset.o || done) return;
    const ok = b.dataset.o === k; if (ok) done = true; b.style.borderColor = ok ? '#22c55e' : '#f43f5e'; const n = k === 'cube' || k === 'box' ? 4 : +k[2], py = k.slice(0, 2) === 'py'; out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(L.name[k]) : L.bad(k, py, n);
  });
  fresh();
};

/* 1304 Draw the view: colour in the squares you see from the front, the side or the top. */
exports.s1304 = function (L, root) {
  const { q, rnd } = window.G4;
  const pic = q(root, 'pic'), task = q(root, 'task'), svg = q(root, 'svg'), out = q(root, 'out'); let H = [], want = [], on = [], v = 'front', last = '';
  const draw = show => { svg.innerHTML = on.map((r, i) => r.map((x, j) => '<rect data-c="' + i + ',' + j + '" x="' + (4 + j * 60) + '" y="' + (4 + i * 60) + '" width="60" height="60" fill="' + (x ? '#f59e0b' : 'rgba(148,163,184,.12)') + '" stroke="' + (show && x !== want[i][j] ? '#f43f5e' : 'currentColor') + '" stroke-width="' + (show && x !== want[i][j] ? 5 : 2) + '" style="cursor:pointer"/>').join('')).join(''); };
  function fresh() {
    let n; do { H = [[], [], []]; n = 0; for (let a = 0; a < 3; a++) for (let b = 2; b >= 0; b--) { const top = Math.min(a ? H[a - 1][b] : 3, b < 2 ? H[a][b + 1] : 3); H[a][b] = a === 0 && b === 2 ? rnd(2, 3) : Math.max(0, top - rnd(0, 2)); n += H[a][b]; } } while (n < 5 || n > 16);
    do v = ['front', 'side', 'top'][rnd(0, 2)]; while (v === last); last = v; want = L.views(H)[v]; on = [0, 1, 2].map(() => [0, 0, 0]);
    pic.innerHTML = L.stack(H, L.front, L.side, 'currentColor', 290); task.innerHTML = L.task[v]; draw(false); out.className = 'g4-out'; out.innerHTML = L.ask[v];
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('[data-c]'); if (c) { const [i, j] = c.dataset.c.split(',').map(Number); on[i][j] = 1 - on[i][j]; draw(false); return; }
    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh(); if (t.dataset.k !== 'check') return;
    const ok = want.every((r, i) => r.every((x, j) => x === on[i][j])); draw(!ok); out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good : L.bad[v];
  });
  fresh();
};
