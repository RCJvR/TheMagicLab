// Grade 4 Math Magician, Chapter 11 sims (symmetry, tessellations, views, grids). Each sim is (L, root) => void and may only use window.G4.
// tileSVG, stackSVG and mapSVG are pure drawing helpers: gen_ch11.js uses them for figures, and they reach the sims as
// top-level functions in L (L.tile, L.stack, L.map), so each must be self-contained.

/* A tiling of a w × h box with tiles of size s. Gaps show red. one = true returns a single tile, centred, with no gaps. */
exports.tileSVG = function (kind, w, h, s, id, one) {
  const r3 = Math.sqrt(3), T = [], C = ['#60a5fa', '#a78bfa', '#34d399'];
  const reg = (cx, cy, R, n, a0) => Array.from({ length: n }, (_, k) => [cx + R * Math.cos(a0 + k * 2 * Math.PI / n), cy + R * Math.sin(a0 + k * 2 * Math.PI / n)]);
  if (kind === 'square') for (let j = 0; j * s < h; j++) for (let i = 0; i * s < w; i++) T.push({ p: [[i * s, j * s], [i * s + s, j * s], [i * s + s, j * s + s], [i * s, j * s + s]], c: (i + j) % 2 });
  if (kind === 'brick') { const bh = s * 0.6, bw = s * 1.2; for (let j = 0; j * bh < h; j++) for (let i = -1; i * bw < w; i++) { const x = i * bw + (j % 2 ? bw / 2 : 0), y = j * bh; T.push({ p: [[x, y], [x + bw, y], [x + bw, y + bh], [x, y + bh]], c: (i + j) % 3 }); } }
  if (kind === 'tri') { const g = s * r3 / 2; for (let j = 0; j * g < h; j++) for (let i = -1; i * s < w + s; i++) { const x = i * s - (j % 2 ? s / 2 : 0), y0 = j * g, y1 = y0 + g; T.push({ p: [[x, y1], [x + s, y1], [x + s / 2, y0]], c: 0 }); T.push({ p: [[x + s / 2, y0], [x + 1.5 * s, y0], [x + s, y1]], c: 1 }); } }
  if (kind === 'hex') { const R = s * 0.58, hw = r3 * R; for (let j = 0; (j - 1) * 1.5 * R < h; j++) for (let i = -1; i * hw < w + hw; i++) T.push({ p: reg(i * hw + (j % 2 ? hw / 2 : 0), j * 1.5 * R, R, 6, -Math.PI / 2), c: (i + j) % 3 }); }
  if (kind === 'para') { const ph = s * 0.7, k = s * 0.45; for (let j = 0; j * ph < h; j++) for (let i = -1; i * s < w; i++) { const x = i * s, y = j * ph; T.push({ p: [[x + k, y], [x + s + k, y], [x + s, y + ph], [x, y + ph]], c: (i + j) % 2 }); } }
  if (kind === 'circle') for (let j = 0; j * s < h; j++) for (let i = 0; i * s < w; i++) T.push({ o: [i * s + s / 2, j * s + s / 2, s / 2], c: (i + j) % 2 });
  if (kind === 'oct') { const c = s / (2 + Math.SQRT2); for (let j = 0; j * s < h; j++) for (let i = 0; i * s < w; i++) { const x = i * s, y = j * s; T.push({ p: [[x + c, y], [x + s - c, y], [x + s, y + c], [x + s, y + s - c], [x + s - c, y + s], [x + c, y + s], [x, y + s - c], [x, y + c]], c: (i + j) % 2 }); } }
  if (kind === 'pent') for (let j = 0; j * s < h; j++) for (let i = 0; i * s < w; i++) T.push({ p: reg(i * s + s / 2, j * s + s * 0.54, s * 0.5, 5, -Math.PI / 2), c: (i + j) % 2 });
  const cen = t => t.o ? [t.o[0], t.o[1]] : [t.p.reduce((a, q) => a + q[0], 0) / t.p.length, t.p.reduce((a, q) => a + q[1], 0) / t.p.length];
  const draw = (t, dx, dy) => t.o ? '<circle cx="' + (t.o[0] + dx).toFixed(1) + '" cy="' + (t.o[1] + dy).toFixed(1) + '" r="' + t.o[2].toFixed(1) + '" fill="' + C[t.c] + '" stroke="#0f172a" stroke-width="2"/>'
    : '<polygon points="' + t.p.map(q => (q[0] + dx).toFixed(1) + ',' + (q[1] + dy).toFixed(1)).join(' ') + '" fill="' + C[t.c] + '" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>';
  if (one) {
    let best = T[0], bd = 1e9;
    T.forEach(t => { const c = cen(t), d = Math.hypot(c[0] - w / 2, c[1] - h / 2); if (d < bd) { bd = d; best = t; } });
    const c = cen(best); return draw(best, w / 2 - c[0], h / 2 - c[1]);
  }
  return '<defs><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect width="' + w + '" height="' + h + '" fill="#f87171"/>' + T.map(t => draw(t, 0, 0)).join('') + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="#94a3b8" stroke-width="2"/>';
};

/* A building of cubes. H lists rows from the BACK to the FRONT; each row gives the stack height in each column (left to right).
   The front faces are drawn as true squares and the depth goes up to the right, so the front view is easy to see. */
exports.stackSVG = function (H, s, lab, style) {
  const R = H.length, Cn = H[0].length, k = 0.48 * s;
  const P = (x, d, z) => [x * s + d * k, -z * s - d * k];
  let g = '', x0 = 0, x1 = Cn * s + R * k, y0 = -3 * s - R * k, y1 = 0;
  H.forEach(row => row.forEach(v => { y0 = Math.min(y0, -v * s - R * k); }));
  const pg = (a, f) => { g += '<polygon points="' + a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="' + f + '" stroke="#1e3a8a" stroke-width="2" stroke-linejoin="round"/>'; };
  for (let d = R - 1; d >= 0; d--) for (let x = 0; x < Cn; x++)
    g += '<polygon points="' + [P(x, d, 0), P(x + 1, d, 0), P(x + 1, d + 1, 0), P(x, d + 1, 0)].map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="rgba(148,163,184,.14)" stroke="#94a3b8" stroke-width="1.2"/>';
  for (let d = R - 1; d >= 0; d--) {
    const row = H[R - 1 - d];
    for (let x = 0; x < Cn; x++) for (let z = 0; z < row[x]; z++) {
      pg([P(x + 1, d, z), P(x + 1, d + 1, z), P(x + 1, d + 1, z + 1), P(x + 1, d, z + 1)], '#3b82f6');
      pg([P(x, d, z + 1), P(x + 1, d, z + 1), P(x + 1, d + 1, z + 1), P(x, d + 1, z + 1)], '#bfdbfe');
      pg([P(x, d, z), P(x + 1, d, z), P(x + 1, d, z + 1), P(x, d, z + 1)], '#60a5fa');
    }
  }
  g += '<line x1="0" y1="2" x2="' + (Cn * s) + '" y2="2" stroke="currentColor" stroke-width="1.5" opacity=".4"/>';
  if (lab) { g += '<text x="' + (Cn * s / 2) + '" y="30" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="sans-serif">▲ ' + lab + '</text>'; y1 = 38; }
  return '<svg viewBox="' + (x0 - 8) + ' ' + (y0 - 8).toFixed(0) + ' ' + (x1 - x0 + 16).toFixed(0) + ' ' + (y1 - y0 + 14).toFixed(0) + '" ' + (style || '') + ' role="img" aria-hidden="true">' + g + '</svg>';
};

/* A lettered grid map: columns A, B, C … along the bottom, rows 1, 2, 3 … up the left side.
   items: [{ at: 'C4', img: 'lion' }]; o.mark: a cell to colour yellow; o.bad: a cell to colour red; o.tok: a cell for the counter. */
exports.mapSVG = function (C, R, items, u, o, style) {
  o = o || {}; const ox = 34, oy = 6; let g = '';
  const xy = at => [ox + (at.charCodeAt(0) - 65) * u, oy + (R - parseInt(at.slice(1), 10)) * u];
  for (let r = 1; r <= R; r++) for (let c = 0; c < C; c++) {
    const at = String.fromCharCode(65 + c) + r, x = ox + c * u, y = oy + (R - r) * u;
    const f = at === o.mark ? 'rgba(250,204,21,.45)' : at === o.bad ? 'rgba(244,63,94,.35)' : 'rgba(148,163,184,.07)';
    g += '<rect data-cell="' + at + '" x="' + x + '" y="' + y + '" width="' + u + '" height="' + u + '" fill="' + f + '" stroke="#94a3b8" stroke-width="1.5" style="cursor:pointer"/>';
  }
  for (let c = 0; c < C; c++) g += '<text x="' + (ox + c * u + u / 2) + '" y="' + (oy + R * u + 22) + '" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="sans-serif">' + String.fromCharCode(65 + c) + '</text>';
  for (let r = 1; r <= R; r++) g += '<text x="' + (ox - 12) + '" y="' + (oy + (R - r) * u + u / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="sans-serif">' + r + '</text>';
  items.forEach(it => { const p = xy(it.at); g += '<image href="/assets/stickers/' + it.img + '.webp" x="' + (p[0] + u * 0.06) + '" y="' + (p[1] + u * 0.06) + '" width="' + (u * 0.88) + '" height="' + (u * 0.88) + '" pointer-events="none"/>'; });
  if (o.tok) { const p = xy(o.tok); g += '<circle cx="' + (p[0] + u / 2) + '" cy="' + (p[1] + u / 2) + '" r="' + (u * 0.42) + '" fill="rgba(249,115,22,.18)" stroke="#f97316" stroke-width="5" pointer-events="none"/>'; }
  return '<svg viewBox="0 0 ' + (ox + C * u + 6) + ' ' + (oy + R * u + 30) + '" ' + (style || '') + ' role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1101 Mirror maker: shade squares on the other side of the mirror line to make the picture symmetrical. */
exports.s1101 = function (L, root) {
  const { q, rnd } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage');
  let vert = true, NC = 8, NR = 6, given = new Set(), mine = new Set(), bad = new Set();
  const key = (c, r) => c + ',' + r;
  const mir = k => { const [c, r] = k.split(',').map(Number); return vert ? key(NC - 1 - c, r) : key(c, NR - 1 - r); };
  const left = (c, r) => vert ? c < NC / 2 : r < NR / 2;
  function draw() {
    const u = 52; let g = '';
    for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) {
      const k = key(c, r), f = given.has(k) ? '#3b82f6' : mine.has(k) ? '#22c55e' : left(c, r) ? 'rgba(148,163,184,.10)' : 'rgba(148,163,184,.03)';
      g += '<rect data-c="' + c + '" data-r="' + r + '" x="' + (4 + c * u) + '" y="' + (4 + r * u) + '" width="' + u + '" height="' + u + '" fill="' + f + '" stroke="' + (bad.has(k) ? '#ef4444' : '#94a3b8') + '" stroke-width="' + (bad.has(k) ? 5 : 1.2) + '" style="cursor:pointer"/>';
    }
    g += vert ? '<line x1="' + (4 + NC / 2 * u) + '" y1="0" x2="' + (4 + NC / 2 * u) + '" y2="' + (8 + NR * u) + '" stroke="#f43f5e" stroke-width="5" stroke-dasharray="12 7"/>'
      : '<line x1="0" y1="' + (4 + NR / 2 * u) + '" x2="' + (8 + NC * u) + '" y2="' + (4 + NR / 2 * u) + '" stroke="#f43f5e" stroke-width="5" stroke-dasharray="12 7"/>';
    st.innerHTML = '<svg viewBox="0 0 ' + (8 + NC * u) + ' ' + (8 + NR * u) + '" style="max-width:' + (vert ? 460 : 350) + 'px" role="img" aria-label="' + L.aria + '">' + g + '</svg>';
  }
  function fresh() {
    vert = rnd(0, 1) === 1; NC = vert ? 8 : 6; NR = vert ? 6 : 8;
    given = new Set(); mine = new Set(); bad = new Set();
    let c = vert ? NC / 2 - 1 : rnd(1, NC - 2), r = vert ? rnd(1, NR - 2) : NR / 2 - 1, guard = 0;
    const n = rnd(5, 8);
    while (given.size < n && guard++ < 300) {
      given.add(key(c, r));
      const d = rnd(0, 3), nc = c + [1, -1, 0, 0][d], nr = r + [0, 0, 1, -1][d];
      if (nc >= 0 && nr >= 0 && nc < NC && nr < NR && left(nc, nr)) { c = nc; r = nr; }
    }
    q(root, 'goal').innerHTML = vert ? L.goalV : L.goalH;
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const cell = e.target.closest('[data-c]');
    if (cell) {
      const c = +cell.getAttribute('data-c'), r = +cell.getAttribute('data-r'), k = key(c, r);
      if (left(c, r)) { out.className = 'g4-out'; out.innerHTML = L.given; return; }
      mine.has(k) ? mine.delete(k) : mine.add(k); bad = new Set(); out.className = 'g4-out'; out.innerHTML = L.ask; draw(); return;
    }
    const t = e.target.closest('button'); if (!t) return;
    const k = t.dataset.k;
    if (k === 'new') fresh();
    else if (k === 'clear') { mine = new Set(); bad = new Set(); out.className = 'g4-out'; out.innerHTML = L.ask; draw(); }
    else if (k === 'check') {
      const need = new Set([...given].map(mir)), miss = [...need].filter(x => !mine.has(x)).length, extra = [...mine].filter(x => !need.has(x));
      bad = new Set(extra); draw();
      out.className = 'g4-out ' + (!miss && !extra.length ? 'good' : 'bad');
      out.innerHTML = !miss && !extra.length ? L.yes(need.size, vert) : L.wrong(miss, extra.length, vert);
    }
  });
  fresh();
};

/* 1102 Tile or gap? Predict whether a shape tessellates, then see the floor tiled with it. */
exports.s1102 = function (L, root) {
  const { q, rnd } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage');
  const KINDS = ['square', 'brick', 'tri', 'hex', 'para', 'circle', 'oct', 'pent'], FITS = { square: 1, brick: 1, tri: 1, hex: 1, para: 1 };
  let k = 'square', last = '', bag = [];
  const btns = on => ['yes', 'no'].forEach(x => { q(root, x).disabled = !on; });
  function fresh() {
    if (!bag.length) bag = KINDS.slice().sort(() => Math.random() - 0.5);
    k = bag.pop(); if (k === last && bag.length) k = bag.pop(); last = k;
    q(root, 'goal').innerHTML = L.ask(L.names[k]);
    st.innerHTML = '<svg viewBox="0 0 300 190" style="max-width:300px" role="img" aria-label="' + L.names[k] + '">' + L.tile(k, 300, 190, 120, '', true) + '</svg>';
    out.className = 'g4-out'; out.innerHTML = L.predict; btns(true);
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const b = t.dataset.k;
    if (b === 'new') fresh();
    else if ((b === 'yes' || b === 'no') && !t.disabled) {
      const ok = (b === 'yes') === !!FITS[k]; btns(false);
      st.innerHTML = '<svg viewBox="0 0 600 320" role="img" aria-label="' + L.names[k] + '">' + L.tile(k, 600, 320, rnd(80, 95), 'g4t1102') + '</svg>';
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = (ok ? L.right : L.notRight) + ' ' + L.why[k];
    }
  });
  fresh();
};

/* 1103 View builder: shade the squares to draw the front, top or side view of a cube building. */
exports.s1103 = function (L, root) {
  const { q, rnd } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage');
  let H = [], mode = 'front', mine = new Set(), bad = new Set(), turn = 0;
  function target() {
    const R = H.length, C = H[0].length, s = new Set();
    if (mode === 'front') for (let x = 0; x < C; x++) { let m = 0; for (let y = 0; y < R; y++) m = Math.max(m, H[y][x]); for (let z = 0; z < m; z++) s.add(x + ',' + (2 - z)); }
    if (mode === 'side') for (let j = 0; j < R; j++) { const m = Math.max(...H[R - 1 - j]); for (let z = 0; z < m; z++) s.add(j + ',' + (2 - z)); }
    if (mode === 'top') for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) if (H[y][x] > 0) s.add(x + ',' + y);
    return s;
  }
  function draw() {
    const u = 56; let g = '';
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
      const k = x + ',' + y;
      g += '<rect data-x="' + x + '" data-y="' + y + '" x="' + (40 + x * u) + '" y="' + (30 + y * u) + '" width="' + u + '" height="' + u + '" fill="' + (mine.has(k) ? '#22c55e' : 'rgba(148,163,184,.08)') + '" stroke="' + (bad.has(k) ? '#ef4444' : '#94a3b8') + '" stroke-width="' + (bad.has(k) ? 5 : 1.5) + '" style="cursor:pointer"/>';
    }
    const T = (x, y, s, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="15" font-weight="800" fill="currentColor" font-family="sans-serif">' + s + '</text>';
    g += T(124, 20, L.title[mode]);
    if (mode === 'top') g += T(124, 220, L.frontW) ;
    if (mode === 'side') g += T(40, 220, '◀ ' + L.frontW, 'start') + T(208, 220, L.backW + ' ▶', 'end');
    if (mode === 'front') g += T(124, 220, L.groundW);
    const obj = L.stack(H, 48, L.frontW, 'style="width:100%;max-width:300px;display:block;margin:0 auto"');
    st.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center"><div style="flex:1 1 220px;max-width:320px">' + obj + '<div style="text-align:center;font-weight:800;margin-top:4px">' + L.look[mode] + '</div></div>' +
      '<svg viewBox="0 0 250 232" style="flex:1 1 200px;width:100%;max-width:250px" role="img" aria-label="' + L.title[mode] + '">' + g + '</svg></div>';
  }
  function fresh() {
    let tot = 0, zeros = 0;
    do {
      H = [[], [], []]; tot = 0; zeros = 0;
      for (let x = 0; x < 3; x++) { const b = rnd(0, 3), m = rnd(0, b), f = rnd(0, m); H[0][x] = b; H[1][x] = m; H[2][x] = f; }
      H.forEach(r => r.forEach(v => { tot += v; if (!v) zeros++; }));
    } while (tot < 5 || zeros < 1 || zeros > 5 || Math.min(...H[0]) === 0 && H[0].filter(v => v).length < 2);
    mode = ['front', 'top', 'side'][turn++ % 3]; mine = new Set(); bad = new Set();
    q(root, 'goal').innerHTML = L.goal[mode]; out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const cell = e.target.closest('[data-x]');
    if (cell) { const k = cell.getAttribute('data-x') + ',' + cell.getAttribute('data-y'); mine.has(k) ? mine.delete(k) : mine.add(k); bad = new Set(); out.className = 'g4-out'; out.innerHTML = L.ask; draw(); return; }
    const t = e.target.closest('button'); if (!t) return;
    const k = t.dataset.k;
    if (k === 'new') fresh();
    else if (k === 'clear') { mine = new Set(); bad = new Set(); draw(); }
    else if (k === 'check') {
      const need = target(), miss = [...need].filter(x => !mine.has(x)).length, extra = [...mine].filter(x => !need.has(x));
      bad = new Set(extra); draw();
      const ok = !miss && !extra.length;
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = ok ? L.yes[mode] : L.wrong(miss, extra.length) + ' ' + L.hint[mode];
    }
  });
  fresh();
};

/* 1104 Grid explorer: find a square, follow moves, and walk a counter from one place to another. */
exports.s1104 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage'), pad = q(root, 'pad');
  const C = 6, R = 5, IMGS = ['lion', 'tree', 'zebra', 'kraal', 'elephant', 'rock', 'giraffe', 'hippo'];
  let items = [], task = null, tok = '', mark = '', badC = '', turn = 0, done = false;
  const cell = (c, r) => String.fromCharCode(65 + c) + r, col = a => a.charCodeAt(0) - 65, row = a => parseInt(a.slice(1), 10);
  const at = img => items.find(i => i.img === img).at;
  function draw() { st.innerHTML = L.map(C, R, items, 62, { mark: mark, bad: badC, tok: tok }, 'style="max-width:420px" aria-label="' + L.aria + '"'); }
  function fresh() {
    const cells = []; for (let c = 0; c < C; c++) for (let r = 1; r <= R; r++) cells.push(cell(c, r));
    shuffle(cells); const imgs = shuffle(IMGS.slice()).slice(0, 5);
    items = imgs.map((img, i) => ({ img: img, at: cells[i] }));
    const free = cells.slice(5); mark = ''; badC = ''; tok = ''; done = false;
    const type = ['find', 'moves', 'walk'][turn++ % 3];
    if (type === 'find') { task = { type: type, goal: free[0] }; q(root, 'goal').innerHTML = L.find(free[0]); }
    if (type === 'moves') {
      let s, dx, dy, end, g = 0;
      do { s = items[rnd(0, 4)]; dx = rnd(-3, 3); dy = rnd(-3, 3); end = (col(s.at) + dx >= 0 && col(s.at) + dx < C && row(s.at) + dy >= 1 && row(s.at) + dy <= R && (dx || dy)) ? cell(col(s.at) + dx, row(s.at) + dy) : ''; } while ((!end || items.some(i => i.at === end)) && g++ < 200);
      task = { type: type, goal: end }; q(root, 'goal').innerHTML = L.moves(L.names[s.img], dx, dy);
    }
    if (type === 'walk') {
      const a = items[0], b = items[1]; task = { type: type, goal: b.at, from: a.at, img: b.img }; tok = a.at;
      q(root, 'goal').innerHTML = L.walk(L.names[a.img], L.names[b.img]);
    }
    pad.style.display = type === 'walk' ? '' : 'none';
    out.className = 'g4-out'; out.innerHTML = type === 'walk' ? L.askWalk : L.askTap; draw();
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('[data-cell]');
    if (c && task.type !== 'walk' && !done) {
      const a = c.getAttribute('data-cell'), ok = a === task.goal;
      mark = task.goal; badC = ok ? '' : a; done = ok; draw();
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = ok ? L.yesTap(a) : L.noTap(a, task.goal);
      if (!ok) { mark = ''; }
      return;
    }
    const t = e.target.closest('button'); if (!t) return;
    const k = t.dataset.k;
    if (k === 'new') fresh();
    else if ('LRUD'.includes(k) && k.length === 1 && task.type === 'walk') {
      const nc = col(tok) + (k === 'R') - (k === 'L'), nr = row(tok) + (k === 'U') - (k === 'D');
      if (nc >= 0 && nc < C && nr >= 1 && nr <= R) tok = cell(nc, nr);
      out.className = 'g4-out'; out.innerHTML = L.at(tok); draw();
    } else if (k === 'check' && task.type === 'walk') {
      const ok = tok === task.goal, dx = col(task.goal) - col(task.from), dy = row(task.goal) - row(task.from);
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = ok ? L.yesWalk(task.from, task.goal, dx, dy) : L.noWalk(tok, task.goal);
    }
  });
  fresh();
};
