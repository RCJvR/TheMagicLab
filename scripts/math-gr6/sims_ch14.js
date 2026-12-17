// Grade 6 Math Magician, Chapter 14 sims (symmetry, transformations, position). Each is (L, root) => void and may only use window.G4.
const g5 = require('../math-gr5/sims_ch13.js');
exports.shapeFig = g5.shapeFig; exports.mapFig = g5.mapFig;

/* Squares coloured in on an n × n grid, with an optional mirror line: v, h, d1 (\) or d2 (/). */
exports.cellFig = function (n, on, line, w) {
  const s = 30, T = n * s, l = { v: [T / 2, 0, T / 2, T], h: [0, T / 2, T, T / 2], d1: [0, 0, T, T], d2: [0, T, T, 0] }[line]; let g = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) g += '<rect x="' + (4 + x * s) + '" y="' + (4 + y * s) + '" width="' + s + '" height="' + s + '" fill="' + (on.some(p => p[0] === x && p[1] === y) ? '#f59e0b' : 'none') + '" stroke="currentColor" stroke-width="1.2" stroke-opacity=".6"/>';
  if (l) g += '<line x1="' + (4 + l[0]) + '" y1="' + (4 + l[1]) + '" x2="' + (4 + l[2]) + '" y2="' + (4 + l[3]) + '" stroke="#38bdf8" stroke-width="4" stroke-dasharray="9 6"/>';
  return '<svg viewBox="0 0 ' + (T + 8) + ' ' + (T + 8) + '" style="width:' + (w || 170) + 'px;display:inline-block;vertical-align:middle;margin:6px" role="img" aria-hidden="true">' + g + '</svg>';
};
/* A row of tiles; every tile shows the same shape after a move. extra: draw an empty tile with “?”. lab: a letter under each tile. */
exports.frieze = function (moves, w, extra, lab) {
  const s = 64, M = [[.12, .12], [.7, .12], [.88, .5], [.32, .5], [.32, .88], [.12, .88]], F = { id: p => p, mx: p => [1 - p[0], p[1]], my: p => [p[0], 1 - p[1]], r1: p => [1 - p[1], p[0]], r2: p => [1 - p[0], 1 - p[1]], r3: p => [p[1], 1 - p[0]] }, gap = lab ? 14 : 0;
  let g = moves.map((m, i) => '<rect x="' + (3 + i * (s + gap)) + '" y="3" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="' + M.map(F[m]).map(p => (3 + i * (s + gap) + p[0] * s).toFixed(1) + ',' + (3 + p[1] * s).toFixed(1)).join(' ') + '" fill="#f59e0b"/>' + (lab ? '<text x="' + (3 + i * (s + gap) + s / 2) + '" y="' + (s + 25) + '" font-size="19" font-weight="800" text-anchor="middle" fill="currentColor">' + 'ABCD'[i] + '</text>' : '')).join('');
  const n = moves.length + (extra ? 1 : 0); if (extra) g += '<rect x="' + (3 + moves.length * s) + '" y="3" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2"/><text x="' + (3 + moves.length * s + s / 2) + '" y="47" font-size="34" font-weight="800" text-anchor="middle" fill="currentColor">?</text>';
  return '<svg viewBox="0 0 ' + (n * s + (n - 1) * gap + 6) + ' ' + (s + (lab ? 32 : 6)) + '" style="width:100%;max-width:' + (w || 330) + 'px;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};
/* Shapes on grid paper. shapes = [[points with y up, colour, label]]. */
exports.gfig = function (C, R, shapes, w) {
  const s = 24; let g = '';
  for (let x = 0; x <= C; x++) g += '<line x1="' + (3 + x * s) + '" y1="3" x2="' + (3 + x * s) + '" y2="' + (3 + R * s) + '" stroke="currentColor" stroke-opacity=".35"/>';
  for (let y = 0; y <= R; y++) g += '<line x1="3" y1="' + (3 + y * s) + '" x2="' + (3 + C * s) + '" y2="' + (3 + y * s) + '" stroke="currentColor" stroke-opacity=".35"/>';
  shapes.forEach(([P, c, t]) => { const Q = P.map(p => [3 + p[0] * s, 3 + (R - p[1]) * s]), m = Q.reduce((a, p) => [a[0] + p[0] / Q.length, a[1] + p[1] / Q.length], [0, 0]); g += '<polygon points="' + Q.map(p => p.join(',')).join(' ') + '" fill="' + c + '" fill-opacity=".45" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' + (t ? '<text x="' + m[0].toFixed(1) + '" y="' + (m[1] + 7).toFixed(1) + '" font-size="20" font-weight="800" text-anchor="middle" fill="currentColor">' + t + '</text>' : ''); });
  return '<svg viewBox="0 0 ' + (C * s + 6) + ' ' + (R * s + 6) + '" style="width:100%;max-width:' + (w || 330) + 'px;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1401 Finish the mirror image: the mirror line can be upright, flat or slanted. */
exports.s1401 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), N = 8, S = 40; let kind = 'v', A = [], want = [], on = new Set(), last = '', done = false;
  const K = p => p[0] + ',' + p[1], half = { v: p => p[0] < 4, h: p => p[1] < 4, d1: p => p[0] > p[1], d2: p => p[0] + p[1] < 7 }, mir = { v: p => [7 - p[0], p[1]], h: p => [p[0], 7 - p[1]], d1: p => [p[1], p[0]], d2: p => [7 - p[1], 7 - p[0]] };
  const near = { v: p => p[0] === 3, h: p => p[1] === 3, d1: p => p[0] - p[1] === 1, d2: p => p[0] + p[1] === 6 }, inG = p => p[0] >= 0 && p[1] >= 0 && p[0] < N && p[1] < N;
  function draw(show) {
    const a = new Set(A.map(K)), w = new Set(want.map(K)); let g = '';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = x + ',' + y, bad = show && !a.has(k) && on.has(k) && !w.has(k); g += '<rect' + (a.has(k) ? '' : ' data-c="' + k + '" style="cursor:pointer"') + ' x="' + (4 + x * S) + '" y="' + (4 + y * S) + '" width="' + S + '" height="' + S + '" fill="' + (a.has(k) ? '#f59e0b' : on.has(k) ? (bad ? '#f43f5e' : '#38bdf8') : 'rgba(148,163,184,.1)') + '" stroke="currentColor" stroke-width="1" stroke-opacity=".5"/>'; }
    const T = N * S, l = { v: [T / 2, 0, T / 2, T], h: [0, T / 2, T, T / 2], d1: [0, 0, T, T], d2: [0, T, T, 0] }[kind];
    svg.innerHTML = g + '<line x1="' + (4 + l[0]) + '" y1="' + (4 + l[1]) + '" x2="' + (4 + l[2]) + '" y2="' + (4 + l[3]) + '" stroke="#22c55e" stroke-width="5" stroke-dasharray="12 7" style="pointer-events:none"/>';
  }
  function fresh() {
    do kind = ['v', 'h', 'd1', 'd2'][rnd(0, 3)]; while (kind === last); last = kind;
    const all = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (half[kind]([x, y])) all.push([x, y]);
    const st = all.filter(p => near[kind](p) && p[0] > 0 && p[1] > 0 && p[0] < 7 && p[1] < 7); A = [st[rnd(0, st.length - 1)]]; const n = rnd(5, 7);
    while (A.length < n) { const b = A[rnd(0, A.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)], p = [b[0] + d[0], b[1] + d[1]]; if (inG(p) && half[kind](p) && !A.some(o => K(o) === K(p))) A.push(p); }
    want = A.map(mir[kind]); on = new Set(); done = false; draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('[data-c]'); if (c && !done) { const k = c.dataset.c; on.has(k) ? on.delete(k) : on.add(k); draw(false); return; }
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'new') return fresh(); if (b.dataset.k !== 'check') return;
    const miss = want.filter(p => !on.has(K(p))).length, ex = [...on].filter(k => !want.some(p => K(p) === k)).length; done = !miss && !ex; draw(true);
    out.className = 'g4-out ' + (done ? 'good' : 'bad'); out.innerHTML = done ? L.good : ex ? L.wrong(kind === 'd1' || kind === 'd2') : L.miss(miss);
  });
  fresh();
};

/* 1402 What is the rule? First name the move, then choose the next tile. */
exports.s1402 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const row = q(root, 'row'), opt = q(root, 'opt'), mv = q(root, 'mv'), out = q(root, 'out'), M = [[.12, .12], [.7, .12], [.88, .5], [.32, .5], [.32, .88], [.12, .88]];
  const F = { id: p => p, mx: p => [1 - p[0], p[1]], my: p => [p[0], 1 - p[1]], r1: p => [1 - p[1], p[0]], r2: p => [1 - p[0], 1 - p[1]], r3: p => [p[1], 1 - p[0]] }, SEQ = { id: ['id'], mx: ['id', 'mx'], r1: ['id', 'r1', 'r2', 'r3'], r3: ['id', 'r3', 'r2', 'r1'], r2: ['id', 'r2'] }; let rule = 'id', seq = [], last = '', stage = 0;
  const tile = (m, x) => '<rect x="' + (x + 2) + '" y="2" width="64" height="64" fill="rgba(148,163,184,.08)" stroke="currentColor" stroke-width="2"/>' + (m ? '<polygon points="' + M.map(F[m]).map(p => (x + 2 + p[0] * 64).toFixed(1) + ',' + (2 + p[1] * 64).toFixed(1)).join(' ') + '" fill="#f59e0b"/>' : '<text x="' + (x + 34) + '" y="46" font-size="34" font-weight="800" text-anchor="middle" fill="currentColor">?</text>');
  function draw() { row.innerHTML = '<svg viewBox="0 0 324 68" style="width:100%;max-width:420px" aria-hidden="true">' + seq.slice(0, 4).map((m, i) => tile(m, i * 64)).join('') + tile(stage === 2 ? seq[4] : '', 256) + '</svg>'; }
  function fresh() {
    do rule = ['id', 'mx', 'r1', 'r3', 'r2', 'mx', 'id'][rnd(0, 6)]; while (rule === last); last = rule; const s = SEQ[rule], o = rnd(0, 3); seq = [0, 1, 2, 3, 4].map(i => s[(i + o) % s.length]); stage = 0; draw();
    mv.querySelectorAll('button').forEach(b => { b.style.borderColor = ''; }); mv.style.display = ''; opt.innerHTML = ''; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'new') return fresh();
    if (b.dataset.m && stage === 0) {
      const w = rule === 'id' ? 'tr' : rule === 'mx' ? 're' : 'ro', ok = b.dataset.m === w; b.style.borderColor = ok ? '#22c55e' : '#f43f5e'; out.className = 'g4-out ' + (ok ? 'good' : 'bad'); if (!ok) { out.innerHTML = L.bad[b.dataset.m]; return; }
      stage = 1; out.innerHTML = L.rule[rule] + ' ' + L.next; const O = shuffle([seq[4]].concat(shuffle(['id', 'mx', 'my', 'r1', 'r2', 'r3'].filter(m => m !== seq[4])).slice(0, 3)));
      opt.innerHTML = O.map((m, i) => '<button class="g4-btn ghost" data-o="' + m + '" aria-label="' + (i + 1) + '" style="padding:5px"><svg viewBox="0 0 68 68" style="width:56px;display:block" aria-hidden="true">' + tile(m, 0) + '</svg></button>').join(''); return;
    }
    if (b.dataset.o && stage === 1) { const ok = b.dataset.o === seq[4]; b.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (ok) { stage = 2; draw(); } out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good : L.badNext + ' ' + L.rule[rule]; }
  });
  fresh();
};

/* 1403 Copy machine: make the copy a given number of times bigger or smaller by changing its base and height. */
exports.s1403 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'), lb = q(root, 'vb'), lh = q(root, 'vh'); let b = 2, h = 1, k = 2, up = true, B = 1, H = 1, kind = 'rect';
  const P = (w, t) => kind === 'rect' ? [[0, 0], [w, 0], [w, t], [0, t]] : kind === 'rtri' ? [[0, 0], [w, 0], [0, t]] : [[0, 0], [w, 0], [w / 2, t]];
  function draw() {
    const s = 22, R = 8; let g = ''; for (let x = 0; x <= 17; x++) g += '<line x1="' + (3 + x * s) + '" y1="3" x2="' + (3 + x * s) + '" y2="' + (3 + R * s) + '" stroke="currentColor" stroke-opacity=".28"/>'; for (let y = 0; y <= R; y++) g += '<line x1="3" y1="' + (3 + y * s) + '" x2="' + (3 + 17 * s) + '" y2="' + (3 + y * s) + '" stroke="currentColor" stroke-opacity=".28"/>';
    const pg = (w, t, ox, c) => '<polygon points="' + P(w, t).map(p => (3 + (ox + p[0]) * s) + ',' + (3 + (R - p[1]) * s)).join(' ') + '" fill="' + c + '" fill-opacity=".55" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>';
    svg.innerHTML = g + pg(b, h, 0, '#f59e0b') + pg(B, H, 9, '#38bdf8'); lb.textContent = B; lh.textContent = H;
  }
  function fresh() {
    up = !!rnd(0, 1); k = rnd(2, 3); kind = ['rect', 'rtri', 'iso'][rnd(0, 2)]; let x, y; do { x = rnd(1, k === 2 ? 4 : 2); y = rnd(1, k === 2 ? 4 : 2); } while (x === y && kind === 'rect' || (kind === 'iso' && x % 2));
    b = up ? x : x * k; h = up ? y : y * k; do { B = rnd(1, 4); H = rnd(1, 4); } while (B === (up ? b * k : b / k) && H === (up ? h * k : h / k)); task.innerHTML = L.task(k, up); draw(); out.className = 'g4-out'; out.innerHTML = L.ask(b, h);
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; if (t.dataset.b) { B = Math.min(8, Math.max(1, B + +t.dataset.b)); draw(); return; } if (t.dataset.h) { H = Math.min(8, Math.max(1, H + +t.dataset.h)); draw(); return; }
    if (t.dataset.k === 'new') return fresh(); if (t.dataset.k !== 'check') return;
    const o1 = B === (up ? b * k : b / k), o2 = H === (up ? h * k : h / k); out.className = 'g4-out ' + (o1 && o2 ? 'good' : 'bad'); out.innerHTML = o1 && o2 ? L.good(b, h, B, H, k, up) : o1 || o2 ? L.one(o1, k, up) : L.bad(b, h, k, up);
  });
  fresh();
};

/* 1404 Give directions: choose how many squares and which way, then let the walker go. */
exports.s1404 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), list = q(root, 'list'), task = q(root, 'task'), nEl = q(root, 'n'), C = 7, R = 6, S = 46, OX = 30, D = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] }; let pl = [], st, go, water = new Set(), cmd = [], n = 1, path = [], best = 0;
  const K = p => p[0] + ',' + p[1], nm = p => 'ABCDEFG'[p[0]] + (p[1] + 1), ok = p => p[0] >= 0 && p[1] >= 0 && p[0] < C && p[1] < R && !water.has(K(p));
  function bfs() { const d = new Map([[K(st), 0]]), Q = [st]; while (Q.length) { const p = Q.shift(); Object.values(D).forEach(v => { const m = [p[0] + v[0], p[1] + v[1]]; if (ok(m) && !d.has(K(m))) { d.set(K(m), d.get(K(p)) + 1); Q.push(m); } }); } return d.get(K(go)); }
  function draw() {
    const X = x => OX + x * S, Y = y => (R - 1 - y) * S; let g = '';
    for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) { const w = water.has(x + ',' + y); g += '<rect x="' + X(x) + '" y="' + Y(y) + '" width="' + S + '" height="' + S + '" fill="' + (w ? '#1d4ed8' : 'rgba(148,163,184,.08)') + '" stroke="#e2e8f0" stroke-opacity=".4"/>' + (w ? '<text x="' + (X(x) + S / 2) + '" y="' + (Y(y) + S / 2 + 8) + '" font-size="22" text-anchor="middle">🌊</text>' : ''); }
    for (let x = 0; x < C; x++) g += '<text x="' + (X(x) + S / 2) + '" y="' + (R * S + 21) + '" font-size="20" font-weight="800" text-anchor="middle" fill="#e2e8f0">' + 'ABCDEFG'[x] + '</text>'; for (let y = 0; y < R; y++) g += '<text x="14" y="' + (Y(y) + S / 2 + 7) + '" font-size="20" font-weight="800" text-anchor="middle" fill="#e2e8f0">' + (y + 1) + '</text>';
    if (path.length > 1) g += '<polyline points="' + path.map(p => (X(p[0]) + S / 2) + ',' + (Y(p[1]) + S / 2)).join(' ') + '" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>';
    pl.forEach(([p, e]) => { g += '<text x="' + (X(p[0]) + S / 2) + '" y="' + (Y(p[1]) + S / 2 + 10) + '" font-size="28" text-anchor="middle">' + e + '</text>'; });
    g += '<text x="' + (OX + C * S + 22) + '" y="26" font-size="22" font-weight="900" text-anchor="middle" fill="#e2e8f0">N</text><path d="M' + (OX + C * S + 22) + ' 74 v-36 m-7 9 l7 -10 l7 10" fill="none" stroke="#e2e8f0" stroke-width="3"/>';
    svg.innerHTML = g; nEl.textContent = n; list.innerHTML = cmd.length ? cmd.map((c, i) => (i + 1) + '. ' + L.cmd(c[0], c[1])).join('<br>') : L.none;
  }
  function fresh() {
    let t = 0; do { water = new Set(); const all = []; for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) all.push([x, y]); const s = shuffle(all); pl = [[s[0], '🏠'], [s[1], '🏫'], [s[2], '🏥'], [s[3], '🏪'], [s[4], '🌳']]; s.slice(5, 11).forEach(p => water.add(K(p))); st = s[0]; go = s[rnd(1, 4)]; best = bfs(); t++; } while ((!best || best < 4 || st[0] === go[0] || st[1] === go[1]) && t < 500);
    cmd = []; n = 1; path = []; task.innerHTML = L.task(nm(st), nm(go)); draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const k = t.dataset.k;
    if (t.dataset.n) { n = Math.min(6, Math.max(1, n + +t.dataset.n)); draw(); } else if (t.dataset.d) { if (cmd.length < 12) cmd.push([n, t.dataset.d]); n = 1; path = []; draw(); } else if (k === 'undo') { cmd.pop(); path = []; draw(); } else if (k === 'new') fresh();
    else if (k === 'check') {
      let p = st, steps = 0; path = [st]; for (let i = 0; i < cmd.length; i++) for (let j = 0; j < cmd[i][0]; j++) { const v = D[cmd[i][1]], m = [p[0] + v[0], p[1] + v[1]]; if (!ok(m)) { draw(); out.className = 'g4-out bad'; out.innerHTML = L.crash(i + 1, water.has(K(m)), nm(p)); return; } p = m; path.push(p); steps++; }
      draw(); const r = cmd.length && K(p) === K(go); out.className = 'g4-out ' + (r ? 'good' : 'bad'); out.innerHTML = !cmd.length ? L.empty : r ? L.good(steps, best) : L.wrong(nm(p), nm(go));
    }
  });
  fresh();
};
