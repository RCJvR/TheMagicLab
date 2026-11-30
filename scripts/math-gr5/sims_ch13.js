// Grade 5 Math Magician, Chapter 13 sims (symmetry, transformations, position). Each is (L, root) => void and may only use window.G4.

/* Static helpers for gen_ch13.js. A polygon (unit coords, centre 0,0) with optional dashed lines at the given angles (degrees). */
exports.shapeFig = function (pts, lines, w, label) {
  const S = 52, c = 80, P = pts.map(p => (c + p[0] * S).toFixed(1) + ',' + (c - p[1] * S).toFixed(1)).join(' ');
  const ln = (lines || []).map(t => { const r = t * Math.PI / 180, dx = Math.cos(r) * 76, dy = Math.sin(r) * 76; return '<line x1="' + (c - dx).toFixed(1) + '" y1="' + (c + dy).toFixed(1) + '" x2="' + (c + dx).toFixed(1) + '" y2="' + (c - dy).toFixed(1) + '" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 4"/>'; }).join('');
  return '<svg viewBox="0 0 160 160" style="width:' + (w || 130) + 'px;display:inline-block;vertical-align:middle;margin:4px" role="img" aria-label="' + (label || 'shape') + '"><polygon points="' + P + '" fill="rgba(158,212,60,.22)" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' + ln + '</svg>';
};
/* A lettered grid map for questions: cols A.., rows 1.. from the bottom; marks = [[col, row, emoji]]. */
exports.mapFig = function (cols, rows, marks, w) {
  const s = 40, ox = 26, H = rows * s; let g = '';
  for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) g += '<rect x="' + (ox + x * s) + '" y="' + (y * s) + '" width="' + s + '" height="' + s + '" fill="rgba(148,163,184,.08)" stroke="currentColor" stroke-width="1" opacity=".8"/>';
  for (let x = 0; x < cols; x++) g += '<text x="' + (ox + x * s + s / 2) + '" y="' + (H + 20) + '" font-size="16" font-weight="800" text-anchor="middle" fill="currentColor">' + 'ABCDEFGH'[x] + '</text>';
  for (let y = 0; y < rows; y++) g += '<text x="12" y="' + (H - y * s - s / 2 + 6) + '" font-size="16" font-weight="800" text-anchor="middle" fill="currentColor">' + (y + 1) + '</text>';
  marks.forEach(([cx, ry, e]) => { g += '<text x="' + (ox + cx * s + s / 2) + '" y="' + (H - ry * s - s / 2 + 9) + '" font-size="24" text-anchor="middle">' + e + '</text>'; });
  return '<svg viewBox="0 0 ' + (ox + cols * s + 4) + ' ' + (H + 28) + '" style="width:' + (w || 260) + 'px;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1301 Lines of symmetry: tap every dashed line that is a line of symmetry (or "No lines"). */
exports.s1301 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), none = q(root, 'none');
  const SH = [
    [[1, 1], [-1, 1], [-1, -1], [1, -1]], [[1.5, .8], [-1.5, .8], [-1.5, -.8], [1.5, -.8]], [[0, 1.4], [.8, .4], [0, -1.4], [-.8, .4]],
    [[0, 1.3], [1.1, -.9], [-1.1, -.9]], [[-.6, .8], [.6, .8], [1.3, -.8], [-1.3, -.8]], [[-1.4, -.7], [.6, -.7], [1.4, .7], [-.6, .7]],
    [[-.4, 1.3], [.4, 1.3], [.4, .4], [1.3, .4], [1.3, -.4], [.4, -.4], [.4, -1.3], [-.4, -1.3], [-.4, -.4], [-1.3, -.4], [-1.3, .4], [-.4, .4]],
    [[0, 1.3], [1.1, .3], [1.1, -1.1], [-1.1, -1.1], [-1.1, .3]], [[0, 1.4], [.8, 0], [0, -1.4], [-.8, 0]],
    [[-1, 1.3], [-.3, 1.3], [-.3, -.4], [1.1, -.4], [1.1, -1.1], [-1, -1.1]],
    [[-1.2, 1.2], [-.6, 1.2], [-.6, .3], [.6, .3], [.6, 1.2], [1.2, 1.2], [1.2, -1.2], [.6, -1.2], [.6, -.3], [-.6, -.3], [-.6, -1.2], [-1.2, -1.2]]
  ];
  const OCT = Array.from({ length: 8 }, (_, k) => { const a = (22.5 + 45 * k) * Math.PI / 180; return [1.4 * Math.cos(a), 1.4 * Math.sin(a)]; }); SH.push(OCT);
  const CAND = [0, 45, 90, 135];
  let pts = [], right = [], pick = new Set(), noneOn = false, done = false;
  const refl = (p, t) => { const r = 2 * t * Math.PI / 180; return [p[0] * Math.cos(r) + p[1] * Math.sin(r), p[0] * Math.sin(r) - p[1] * Math.cos(r)]; };
  const isSym = t => pts.every(p => { const m = refl(p, t); return pts.some(o => Math.abs(o[0] - m[0]) < 1e-6 && Math.abs(o[1] - m[1]) < 1e-6); });
  function draw(show) {
    const S = 80, c = 150, P = pts.map(p => (c + p[0] * S).toFixed(1) + ',' + (c - p[1] * S).toFixed(1)).join(' ');
    let g = '<polygon points="' + P + '" fill="rgba(158,212,60,.22)" stroke="#e2e8f0" stroke-width="3.5" stroke-linejoin="round"/>';
    CAND.forEach(t => {
      const r = t * Math.PI / 180, dx = Math.cos(r) * 140, dy = Math.sin(r) * 140, on = pick.has(t);
      const col = show ? (right.includes(t) ? '#22c55e' : on ? '#f43f5e' : 'rgba(226,232,240,.35)') : on ? '#fbbf24' : 'rgba(226,232,240,.45)';
      g += '<line x1="' + (c - dx).toFixed(1) + '" y1="' + (c + dy).toFixed(1) + '" x2="' + (c + dx).toFixed(1) + '" y2="' + (c - dy).toFixed(1) + '" stroke="' + col + '" stroke-width="' + (on || (show && right.includes(t)) ? 4 : 2.5) + '" stroke-dasharray="9 6"/>';
      g += '<line data-t="' + t + '" x1="' + (c - dx).toFixed(1) + '" y1="' + (c + dy).toFixed(1) + '" x2="' + (c + dx).toFixed(1) + '" y2="' + (c - dy).toFixed(1) + '" stroke="transparent" stroke-width="26" style="cursor:pointer"/>';
    });
    svg.innerHTML = g; none.setAttribute('aria-pressed', noneOn);
  }
  function fresh() {
    const base = SH[rnd(0, SH.length - 1)], rot = [0, 45, 90, 0][rnd(0, 3)] * Math.PI / 180;
    pts = base.map(p => [p[0] * Math.cos(rot) - p[1] * Math.sin(rot), p[0] * Math.sin(rot) + p[1] * Math.cos(rot)]);
    right = CAND.filter(isSym); pick = new Set(); noneOn = false; done = false; draw(false);
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const l = e.target.closest('[data-t]');
    if (l && !done) { const t = +l.dataset.t; pick.has(t) ? pick.delete(t) : pick.add(t); noneOn = false; draw(false); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'none' && !done) { noneOn = !noneOn; if (noneOn) pick = new Set(); draw(false); return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check' || done) return;
    const ok = right.length ? !noneOn && pick.size === right.length && right.every(t => pick.has(t)) : noneOn;
    done = ok; draw(ok);
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(right.length) : right.length ? L.bad : L.badNone;
  });
  fresh();
};

/* 1302 Name the move: the orange shape moved to the blue one. Was it a translation, a reflection or a rotation? */
exports.s1302 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out');
  const C = 10, R = 7, S = 38, MOTIF = [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]];
  let A = [], B = [], kind = 'tr', extra = null, done = false;
  function make() {
    for (let tries = 0; tries < 200; tries++) {
      const k = ['tr', 're', 'ro'][rnd(0, 2)], ox = rnd(0, 6), oy = rnd(0, 4);
      const a = MOTIF.map(([x, y]) => [x + ox, y + oy]); let b, ex;
      if (k === 'tr') { const dx = rnd(-5, 5), dy = rnd(-3, 3); if (!dx && !dy) continue; b = a.map(([x, y]) => [x + dx, y + dy]); ex = { dx, dy }; }
      else if (k === 're') { if (Math.random() < 0.5) { const m = rnd(2, 8); b = a.map(([x, y]) => [2 * m - 1 - x, y]); ex = { v: m }; } else { const m = rnd(2, 5); b = a.map(([x, y]) => [x, 2 * m - 1 - y]); ex = { h: m }; } }
      else { const px = rnd(2, 8), py = rnd(2, 5), turn = [1, 2, 3][rnd(0, 2)]; b = a.map(([x, y]) => { let cx = x + .5 - px, cy = y + .5 - py; for (let i = 0; i < turn; i++) [cx, cy] = [-cy, cx]; return [Math.round(cx + px - .5), Math.round(cy + py - .5)]; }); ex = { px, py, turn }; }
      if (b.some(([x, y]) => x < 0 || y < 0 || x >= C || y >= R)) continue;
      if (b.some(([x, y]) => a.some(([u, v]) => u === x && v === y))) continue;
      A = a; B = b; kind = k; extra = ex; return;
    }
  }
  function draw() {
    let g = '';
    for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) g += '<rect x="' + (10 + x * S) + '" y="' + (10 + y * S) + '" width="' + S + '" height="' + S + '" fill="none" stroke="rgba(226,232,240,.18)"/>';
    A.forEach(([x, y]) => { g += '<rect x="' + (10 + x * S) + '" y="' + (10 + y * S) + '" width="' + S + '" height="' + S + '" fill="#f59e0b" stroke="#0d1016" stroke-width="2"/>'; });
    B.forEach(([x, y]) => { g += '<rect x="' + (10 + x * S) + '" y="' + (10 + y * S) + '" width="' + S + '" height="' + S + '" fill="#38bdf8" stroke="#0d1016" stroke-width="2"/>'; });
    if (done) {
      if (extra.v !== undefined) g += '<line x1="' + (10 + extra.v * S) + '" y1="4" x2="' + (10 + extra.v * S) + '" y2="' + (16 + R * S) + '" stroke="#fff" stroke-width="3" stroke-dasharray="8 5"/>';
      else if (extra.h !== undefined) g += '<line x1="4" y1="' + (10 + extra.h * S) + '" x2="' + (16 + C * S) + '" y2="' + (10 + extra.h * S) + '" stroke="#fff" stroke-width="3" stroke-dasharray="8 5"/>';
      else if (extra.px !== undefined) g += '<circle cx="' + (10 + extra.px * S) + '" cy="' + (10 + extra.py * S) + '" r="8" fill="#fff"/>';
      else g += '<line x1="' + (10 + (A[3][0] + .5) * S) + '" y1="' + (10 + (A[3][1] + .5) * S) + '" x2="' + (10 + (A[3][0] + extra.dx + .5) * S) + '" y2="' + (10 + (A[3][1] + extra.dy + .5) * S) + '" stroke="#fff" stroke-width="3" marker-end="url(#ar)"/>';
    }
    svg.innerHTML = '<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#fff"/></marker></defs>' + g;
  }
  function fresh() { make(); done = false; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (!b.dataset.m || done) return;
    const ok = b.dataset.m === kind; if (ok) done = true; draw();
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? (kind === 'tr' ? L.goodTr(extra.dx, extra.dy) : kind === 're' ? L.goodRe : L.goodRo(extra.turn)) : L.bad[b.dataset.m];
  });
  fresh();
};

/* 1303 Pattern maker: copy the target pattern by choosing how the shape moves into each of the other three squares. */
exports.s1303 = function (L, root) {
  const { q, rnd } = window.G4;
  const tg = q(root, 'target'), bd = q(root, 'build'), out = q(root, 'out');
  const MOT = [[.12, .12], [.7, .12], [.88, .5], [.32, .5], [.32, .88], [.12, .88]];
  const MOVES = ['id', 'mx', 'my', 'r2', 'r1', 'r3'];
  const F = { id: p => p, mx: p => [1 - p[0], p[1]], my: p => [p[0], 1 - p[1]], r2: p => [1 - p[0], 1 - p[1]], r1: p => [1 - p[1], p[0]], r3: p => [p[1], 1 - p[0]] };
  const PRE = [['mx', 'my', 'r2'], ['r1', 'r3', 'r2'], ['id', 'id', 'id'], ['mx', 'id', 'mx'], ['id', 'my', 'my'], ['r2', 'r2', 'id']];
  let want = [], have = [0, 0, 0];
  const key = m => MOT.map(F[m]).map(p => p.map(v => v.toFixed(3)).join(',')).sort().join(';');
  function grid(moves, s, clickable) {
    const cell = (i, m) => { const x = (i % 2) * s, y = Math.floor(i / 2) * s; return '<g' + (clickable && i ? ' data-c="' + (i - 1) + '" style="cursor:pointer"' : '') + '><rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + (clickable && i ? 'rgba(251,191,36,.08)' : 'rgba(255,255,255,.03)') + '" stroke="#e2e8f0" stroke-width="2"/><polygon points="' + MOT.map(F[m]).map(p => (x + p[0] * s).toFixed(1) + ',' + (y + p[1] * s).toFixed(1)).join(' ') + '" fill="' + (i ? '#38bdf8' : '#f59e0b') + '" stroke="#0d1016" stroke-width="2"/></g>'; };
    return ['id'].concat(moves).map((m, i) => cell(i, m)).join('');
  }
  function draw() {
    tg.innerHTML = grid(want, 70, false);
    bd.innerHTML = grid(have.map(i => MOVES[i]), 130, true);
    q(root, 'labels').innerHTML = have.map((i, k) => '<span style="display:inline-block;margin:0 6px;font-size:15px">' + L.cell[k] + ': <strong>' + L.move[MOVES[i]] + '</strong></span>').join('');
  }
  function fresh() {
    want = Math.random() < 0.7 ? PRE[rnd(0, PRE.length - 1)].slice() : [0, 1, 2].map(() => MOVES[rnd(0, 5)]);
    have = [0, 0, 0]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('[data-c]'); if (c) { const i = +c.dataset.c; have[i] = (have[i] + 1) % MOVES.length; draw(); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const wrong = [0, 1, 2].filter(i => key(MOVES[have[i]]) !== key(want[i]));
    out.className = 'g4-out ' + (wrong.length ? 'bad' : 'good');
    out.innerHTML = wrong.length ? L.bad(wrong.map(i => L.cell[i]).join(', ')) : L.good;
  });
  fresh();
};

/* 1304 Route planner: tap squares to walk from the start to the goal, around the obstacles, in as few steps as possible. */
exports.s1304 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), dirs = q(root, 'dirs'), task = q(root, 'task');
  const C = 7, R = 6, S = 46, OX = 30;
  let block = new Set(), st = [0, 0], go = [6, 5], path = [], best = 0;
  const k = (x, y) => x + ',' + y, name = (x, y) => 'ABCDEFG'[x] + (y + 1);
  function bfs() {
    const d = new Map([[k(...st), 0]]), qq = [st];
    while (qq.length) { const [x, y] = qq.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const nx = x + a, ny = y + b; if (nx < 0 || ny < 0 || nx >= C || ny >= R || block.has(k(nx, ny)) || d.has(k(nx, ny))) return; d.set(k(nx, ny), d.get(k(x, y)) + 1); qq.push([nx, ny]); }); }
    return d.get(k(...go));
  }
  function directions() {
    const parts = []; let last = null, n = 0;
    for (let i = 1; i < path.length; i++) { const dx = path[i][0] - path[i - 1][0], dy = path[i][1] - path[i - 1][1], dd = dx > 0 ? 'E' : dx < 0 ? 'W' : dy > 0 ? 'N' : 'S'; if (dd === last) n++; else { if (last) parts.push(n + ' ' + L.dir[last]); last = dd; n = 1; } }
    if (last) parts.push(n + ' ' + L.dir[last]);
    return parts.join(', ');
  }
  function draw() {
    const Y = y => (R - 1 - y) * S; let g = '';
    for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) {
      const b = block.has(k(x, y)), onp = path.some(p => p[0] === x && p[1] === y);
      g += '<rect data-x="' + x + '" data-y="' + y + '" x="' + (OX + x * S) + '" y="' + Y(y) + '" width="' + S + '" height="' + S + '" fill="' + (b ? '#1d4ed8' : onp ? 'rgba(251,191,36,.45)' : 'rgba(148,163,184,.08)') + '" stroke="rgba(226,232,240,.35)" style="cursor:' + (b ? 'default' : 'pointer') + '"/>';
      if (b) g += '<text x="' + (OX + x * S + S / 2) + '" y="' + (Y(y) + S / 2 + 8) + '" font-size="22" text-anchor="middle" style="pointer-events:none">🌊</text>';
    }
    for (let x = 0; x < C; x++) g += '<text x="' + (OX + x * S + S / 2) + '" y="' + (R * S + 20) + '" font-size="17" font-weight="800" text-anchor="middle" fill="#e2e8f0">' + 'ABCDEFG'[x] + '</text>';
    for (let y = 0; y < R; y++) g += '<text x="14" y="' + (Y(y) + S / 2 + 6) + '" font-size="17" font-weight="800" text-anchor="middle" fill="#e2e8f0">' + (y + 1) + '</text>';
    g += '<text x="' + (OX + st[0] * S + S / 2) + '" y="' + (Y(st[1]) + S / 2 + 9) + '" font-size="26" text-anchor="middle" style="pointer-events:none">🏠</text><text x="' + (OX + go[0] * S + S / 2) + '" y="' + (Y(go[1]) + S / 2 + 9) + '" font-size="26" text-anchor="middle" style="pointer-events:none">🏫</text>';
    g += '<text x="' + (OX + C * S + 2) + '" y="16" font-size="16" font-weight="900" fill="#e2e8f0">N↑</text>';
    svg.innerHTML = g; dirs.textContent = path.length > 1 ? L.route(directions(), path.length - 1) : L.noRoute;
  }
  function fresh() {
    for (let t = 0; t < 100; t++) {
      block = new Set(); st = [rnd(0, 1), rnd(0, 5)]; go = [rnd(5, 6), rnd(0, 5)];
      const n = rnd(7, 10); while (block.size < n) { const x = rnd(1, 5), y = rnd(0, 5); if ((x !== st[0] || y !== st[1]) && (x !== go[0] || y !== go[1])) block.add(k(x, y)); }
      best = bfs(); if (best && best > Math.abs(go[0] - st[0]) + Math.abs(go[1] - st[1])) break;
    }
    path = [st]; task.textContent = L.task(name(...st), name(...go)); draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const r = e.target.closest('[data-x]');
    if (r) {
      const x = +r.dataset.x, y = +r.dataset.y, last = path[path.length - 1];
      if (block.has(k(x, y))) return;
      if (path.length > 1 && x === last[0] && y === last[1]) { path.pop(); draw(); return; }
      if (Math.abs(x - last[0]) + Math.abs(y - last[1]) !== 1 || path.some(p => p[0] === x && p[1] === y)) { out.className = 'g4-out'; out.innerHTML = L.next; return; }
      path.push([x, y]); draw();
      if (x === go[0] && y === go[1]) { const steps = path.length - 1; out.className = 'g4-out ' + (steps === best ? 'good' : 'bad'); out.innerHTML = steps === best ? L.good(steps) : L.long(steps, best); }
      return;
    }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'clear') { path = [st]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
    else if (b.dataset.k === 'new') fresh();
  });
  fresh();
};
