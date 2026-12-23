// Grade 5 Math Magician, Chapter 15 sims (perimeter, area and volume). Each is (L, root) => void and may only use window.G4.

/* Static grid shape for questions: cells = [[x,y]], halves = [[x,y,corner]] (corner 0..3 = which corner the triangle fills). */
exports.gridFig = function (cells, halves, w, cols, rows) {
  const s = 28, C = cols || Math.max(...cells.concat(halves || []).map(c => c[0])) + 2, R = rows || Math.max(...cells.concat(halves || []).map(c => c[1])) + 2;
  let g = '';
  for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) g += '<rect x="' + (4 + x * s) + '" y="' + (4 + y * s) + '" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/>';
  cells.forEach(([x, y]) => { g += '<rect x="' + (4 + x * s) + '" y="' + (4 + y * s) + '" width="' + s + '" height="' + s + '" fill="rgba(245,158,11,.55)" stroke="currentColor" stroke-width="1.5"/>'; });
  (halves || []).forEach(([x, y, c]) => { const X = 4 + x * s, Y = 4 + y * s, P = [[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s]]; const t = [P[c], P[(c + 1) % 4], P[(c + 3) % 4]]; g += '<polygon points="' + t.map(p => p.join(',')).join(' ') + '" fill="rgba(245,158,11,.55)" stroke="currentColor" stroke-width="1.5"/>'; });
  return '<svg viewBox="0 0 ' + (C * s + 8) + ' ' + (R * s + 8) + '" style="width:' + (w || 200) + 'px;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Static cube stack: H = rows from back to front, each a list of column heights. */
exports.stack = function (H, w) {
  const s = 30, k = 0.5 * s, R = H.length, Cn = H[0].length;
  const P = (x, d, z) => [40 + x * s + d * k, 150 - z * s - d * k];
  let g = '';
  const pg = (a, f) => { g += '<polygon points="' + a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="' + f + '" stroke="#1e3a8a" stroke-width="1.5" stroke-linejoin="round"/>'; };
  for (let d = R - 1; d >= 0; d--) { const row = H[R - 1 - d]; for (let x = 0; x < Cn; x++) for (let z = 0; z < row[x]; z++) { pg([P(x + 1, d, z), P(x + 1, d + 1, z), P(x + 1, d + 1, z + 1), P(x + 1, d, z + 1)], '#3b82f6'); pg([P(x, d, z + 1), P(x + 1, d, z + 1), P(x + 1, d + 1, z + 1), P(x, d + 1, z + 1)], '#bfdbfe'); pg([P(x, d, z), P(x + 1, d, z), P(x + 1, d, z + 1), P(x, d, z + 1)], '#60a5fa'); } }
  return '<svg viewBox="20 0 ' + (Cn * s + R * k + 50) + ' 170" style="width:' + (w || 200) + 'px;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1501 Rectangle maker: find different rectangles with the same perimeter; watch the area change. */
exports.s1501 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), info = q(root, 'info'), found = q(root, 'found'), task = q(root, 'task'), out = q(root, 'out');
  let P = 20, l = 1, w = 1, list = [];
  function draw() {
    const s = Math.min(26, 360 / Math.max(l, 1), 220 / Math.max(w, 1)); let g = '';
    for (let x = 0; x <= 13; x++) for (let y = 0; y <= 8; y++) g += '<circle cx="' + (20 + x * 26) + '" cy="' + (20 + y * 26) + '" r="1.6" fill="rgba(226,232,240,0.62)"/>';
    g += '<rect x="20" y="20" width="' + l * 26 + '" height="' + w * 26 + '" fill="rgba(158,212,60,.25)" stroke="#fbbf24" stroke-width="4"/>';
    g += '<text x="' + (20 + l * 13) + '" y="14" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">' + l + ' m</text><text x="' + (26 + l * 26) + '" y="' + (25 + w * 13) + '" font-size="16" font-weight="800" fill="#fff">' + w + ' m</text>';
    svg.innerHTML = g; void s;
    info.innerHTML = L.info(l, w, 2 * (l + w), l * w);
    found.innerHTML = list.length ? list.map(([a, b]) => '<li>' + L.item(a, b, a * b) + '</li>').join('') : '';
  }
  function fresh() { P = [12, 14, 16, 18, 20, 22, 24][rnd(0, 6)]; l = 1; w = 1; list = []; task.textContent = L.task(P); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l) { l = Math.max(1, Math.min(13, l + +b.dataset.l)); draw(); return; }
    if (b.dataset.w) { w = Math.max(1, Math.min(8, w + +b.dataset.w)); draw(); return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'add') return;
    const per = 2 * (l + w);
    if (per !== P) { out.className = 'g4-out bad'; out.innerHTML = L.notP(per, P); return; }
    if (list.some(([a, c]) => (a === l && c === w) || (a === w && c === l))) { out.className = 'g4-out'; out.innerHTML = L.dup; return; }
    list.push([l, w]); draw();
    const need = 3; // every perimeter offered has at least 3 rectangles
    out.className = 'g4-out ' + (list.length >= need ? 'good' : '');
    out.innerHTML = list.length >= need ? L.good(list.length) : L.more(list.length, need);
  });
  fresh();
};

/* 1502 Count the squares: full squares and half squares; type the area in squares (like 9 1/2). */
exports.s1502 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), inp = q(root, 'ans');
  let cells = [], halves = [];
  function draw(show) {
    const s = 40; let g = '';
    for (let x = 0; x < 9; x++) for (let y = 0; y < 6; y++) g += '<rect x="' + (10 + x * s) + '" y="' + (10 + y * s) + '" width="' + s + '" height="' + s + '" fill="none" stroke="rgba(226,232,240,.3)"/>';
    cells.forEach(([x, y], i) => { g += '<rect x="' + (10 + x * s) + '" y="' + (10 + y * s) + '" width="' + s + '" height="' + s + '" fill="rgba(245,158,11,.6)" stroke="#fde68a" stroke-width="1.5"/>' + (show ? '<text x="' + (10 + x * s + s / 2) + '" y="' + (10 + y * s + s / 2 + 6) + '" font-size="15" font-weight="800" text-anchor="middle" fill="#fff">' + (i + 1) + '</text>' : ''); });
    halves.forEach(([x, y, c]) => { const X = 10 + x * s, Y = 10 + y * s, P = [[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s]], t = [P[c], P[(c + 1) % 4], P[(c + 3) % 4]]; g += '<polygon points="' + t.map(p => p.join(',')).join(' ') + '" fill="rgba(56,189,248,.65)" stroke="#bae6fd" stroke-width="1.5"/>'; });
    svg.innerHTML = g;
  }
  function fresh() {
    const n = rnd(6, 12), has = (x, y) => cells.some(c => c[0] === x && c[1] === y);
    cells = [[rnd(2, 5), rnd(1, 3)]];
    while (cells.length < n) { const c = cells[rnd(0, cells.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)], x = c[0] + d[0], y = c[1] + d[1]; if (x >= 0 && y >= 0 && x < 9 && y < 6 && !has(x, y)) cells.push([x, y]); }
    halves = []; const want = rnd(1, 4);
    for (let t = 0; t < 60 && halves.length < want; t++) {
      const c = cells[rnd(0, cells.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)], x = c[0] + d[0], y = c[1] + d[1];
      if (x < 0 || y < 0 || x >= 9 || y >= 6 || has(x, y) || halves.some(h => h[0] === x && h[1] === y)) continue;
      // the triangle's right-angle corner touches the full square it is next to
      const corner = d[0] === 1 ? [0, 3][rnd(0, 1)] : d[0] === -1 ? [1, 2][rnd(0, 1)] : d[1] === 1 ? [0, 1][rnd(0, 1)] : [2, 3][rnd(0, 1)];
      halves.push([x, y, corner]);
    }
    inp.value = ''; draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const v = inp.value.replace(/\s+/g, ' ').trim().replace('½', ' 1/2').replace(/\s+/g, ' '), m = v.match(/^(\d+)(?: 1\/2)?$/);
    if (!m) { out.className = 'g4-out bad'; out.innerHTML = L.form; return; }
    const got = +m[1] * 2 + (/1\/2/.test(v) ? 1 : 0), want = cells.length * 2 + halves.length;
    draw(true); out.className = 'g4-out ' + (got === want ? 'good' : 'bad');
    out.innerHTML = got === want ? L.good(cells.length, halves.length) : L.bad(cells.length, halves.length);
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};

/* 1503 Count the cubes: a stack of cubes (no gaps underneath); count them, then see the top view with heights. */
exports.s1503 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const pic = q(root, 'pic'), topv = q(root, 'top'), out = q(root, 'out'), inp = q(root, 'ans');
  let H = [];
  function fresh() {
    const R = rnd(2, 3), Cn = rnd(2, 4);
    do { H = Array.from({ length: R }, (_, r) => Array.from({ length: Cn }, () => rnd(0, 3))); } while (H.flat().reduce((a, b) => a + b, 0) < 5);
    // back stacks are never shorter than the stack in front of them, so no stack is hidden
    for (let x = 0; x < Cn; x++) { const col = H.map(r => r[x]).sort((p, q) => q - p); H.forEach((r, i) => { r[x] = col[i]; }); }
    // make sure the front-left column is not empty so the stack looks grounded
    if (!H[R - 1][0]) H[R - 1][0] = 1;
    pic.innerHTML = L.stack(H, 300); topv.innerHTML = ''; inp.value = '';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const want = H.flat().reduce((a, b) => a + b, 0), v = num(inp.value); if (v === null) return;
    topv.innerHTML = '<p style="text-align:center;margin:4px 0">' + L.topLab + '</p><table style="margin:0 auto;border-collapse:collapse">' + H.map(r => '<tr>' + r.map(h => '<td style="width:40px;height:40px;text-align:center;border:2px solid #94a3b8;font-size:20px;font-weight:900;background:' + (h ? 'rgba(59,130,246,.35)' : 'transparent') + '">' + h + '</td>').join('') + '</tr>').join('') + '</table>';
    out.className = 'g4-out ' + (v === want ? 'good' : 'bad'); out.innerHTML = v === want ? L.good(want) : L.bad(want);
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};

/* 1504 Which measure? Perimeter, area or volume for each job. */
exports.s1504 = function (L, root) {
  const { q, shuffle } = window.G4;
  const card = q(root, 'card'), out = q(root, 'out'), sc = q(root, 'score');
  let order = [], i = 0, right = 0, done = false;
  function show() { const j = L.jobs[order[i]]; card.textContent = j[0]; done = false; out.className = 'g4-out'; out.innerHTML = L.ask; }
  function fresh() { order = shuffle(L.jobs.map((_, k) => k)); i = 0; right = 0; sc.textContent = ''; show(); }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k === 'next') { if (done) { i = (i + 1) % order.length; show(); } return; }
    if (!b.dataset.m || done) return;
    const j = L.jobs[order[i]], ok = b.dataset.m === j[1]; done = true; if (ok) right++;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + j[2];
    sc.textContent = L.score(right, i + 1);
  });
  fresh();
};
