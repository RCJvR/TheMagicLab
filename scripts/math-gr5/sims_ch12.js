// Grade 5 Math Magician, Chapter 12 sims (3-D objects and views). Each is (L, root) => void and may only use window.G4.

/* A simple drawing of a 3-D object: cube, rprism, tprism, cyl, cone, pyr, tpyr, sphere. col = line colour; w = px width. */
exports.solid = function (kind, col, w, label) {
  const c = col || 'currentColor', f = 'rgba(158,212,60,.18)', d = 'rgba(158,212,60,.32)', st = ' stroke="' + c + '" stroke-width="3" stroke-linejoin="round"';
  const hid = ' stroke="' + c + '" stroke-width="2" stroke-dasharray="5 4" opacity=".55" fill="none"';
  const P = a => a.map(p => p.join(',')).join(' ');
  let g = '';
  if (kind === 'cube' || kind === 'rprism') {
    const [x0, y0, x1, y1, o] = kind === 'cube' ? [18, 42, 78, 102, 24] : [8, 56, 92, 102, 22];
    g = '<polyline points="' + P([[x0, y0], [x0 + o, y0 - o], [x1 + o, y0 - o], [x1 + o, y1 - o], [x1, y1]]) + '" fill="' + d + '"' + st + '/><line x1="' + x1 + '" y1="' + y0 + '" x2="' + (x1 + o) + '" y2="' + (y0 - o) + '"' + st + '/>' +
      '<polyline points="' + P([[x0, y1], [x0 + o, y1 - o], [x1 + o, y1 - o]]) + '"' + hid + '/><line x1="' + (x0 + o) + '" y1="' + (y0 - o) + '" x2="' + (x0 + o) + '" y2="' + (y1 - o) + '"' + hid + '/>' +
      '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" fill="' + f + '"' + st + '/>';
  } else if (kind === 'tprism') {
    const A = [[12, 102], [62, 102], [37, 56]], o = [34, -20], B = A.map(p => [p[0] + o[0], p[1] + o[1]]);
    g = '<polygon points="' + P([A[1], B[1], B[2], A[2]]) + '" fill="' + d + '"' + st + '/><polyline points="' + P([A[0], B[0], B[1]]) + '"' + hid + '/><line x1="' + B[0][0] + '" y1="' + B[0][1] + '" x2="' + B[2][0] + '" y2="' + B[2][1] + '"' + hid + '/><polygon points="' + P(A) + '" fill="' + f + '"' + st + '/>';
  } else if (kind === 'cyl') {
    g = '<path d="M25 30 V94 A35 11 0 0 0 95 94 V30" fill="' + f + '"' + st + '/><path d="M25 94 A35 11 0 0 1 95 94"' + hid + '/><ellipse cx="60" cy="30" rx="35" ry="11" fill="' + d + '"' + st + '/>';
  } else if (kind === 'cone') {
    g = '<path d="M25 94 L60 14 L95 94 A35 11 0 0 1 25 94 Z" fill="' + f + '"' + st + '/><path d="M25 94 A35 11 0 0 1 95 94"' + hid + '/>';
  } else if (kind === 'pyr') {
    const b = [[14, 100], [76, 100], [104, 78], [42, 78]], t = [58, 14];
    g = '<polyline points="' + P([b[0], b[3], b[2]]) + '"' + hid + '/><line x1="' + t[0] + '" y1="' + t[1] + '" x2="' + b[3][0] + '" y2="' + b[3][1] + '"' + hid + '/><polygon points="' + P([b[0], b[1], t]) + '" fill="' + f + '"' + st + '/><polygon points="' + P([b[1], b[2], t]) + '" fill="' + d + '"' + st + '/>';
  } else if (kind === 'tpyr') {
    const b = [[14, 98], [88, 102], [72, 74]], t = [52, 14];
    g = '<line x1="' + b[0][0] + '" y1="' + b[0][1] + '" x2="' + b[2][0] + '" y2="' + b[2][1] + '"' + hid + '/><line x1="' + b[2][0] + '" y1="' + b[2][1] + '" x2="' + t[0] + '" y2="' + t[1] + '"' + hid + '/><polygon points="' + P([b[0], b[1], t]) + '" fill="' + f + '"' + st + '/><polygon points="' + P([b[1], b[2], t]) + '" fill="' + d + '"' + st + '/>';
  } else {
    g = '<circle cx="60" cy="58" r="42" fill="' + f + '"' + st + '/><path d="M18 58 A42 12 0 0 0 102 58"' + st + ' fill="none"/><path d="M18 58 A42 12 0 0 1 102 58"' + hid + '/>';
  }
  return '<svg viewBox="0 0 120 116" style="width:' + (w || 110) + 'px;display:inline-block;vertical-align:middle;margin:4px" role="img" aria-label="' + (label || kind) + '">' + g + '</svg>';
};

/* 1201 Mystery object: clues appear one at a time; tap the object as soon as you are sure. Fewer clues, more stars. */
exports.s1201 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const grid = q(root, 'grid'), clues = q(root, 'clues'), out = q(root, 'out');
  const KINDS = ['cube', 'rprism', 'tprism', 'cyl', 'cone', 'pyr', 'tpyr', 'sphere'];
  let target = 'cube', shown = 1, done = false, order = [];
  function draw() {
    clues.innerHTML = L.clues[target].slice(0, shown).map(c => '<li>' + c + '</li>').join('');
    q(root, 'more').disabled = done || shown >= L.clues[target].length;
  }
  function fresh() {
    target = KINDS[rnd(0, KINDS.length - 1)]; shown = 1; done = false; order = shuffle(KINDS.slice());
    grid.innerHTML = order.map(k => '<button class="g4-btn ghost" data-o="' + k + '" aria-label="' + L.name[k] + '" style="padding:4px;width:80px;height:80px">' + L.solid(k, '#e2e8f0', 68, L.name[k]) + '</button>').join('');
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'more') { shown++; draw(); return; }
    if (b.dataset.k === 'new') return fresh();
    if (!b.dataset.o || done) return;
    const ok = b.dataset.o === target;
    if (ok) { done = true; draw(); }
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(L.name[target], shown) : L.bad(L.name[b.dataset.o]);
  });
  fresh();
};

/* 1202 Build it from faces: choose how many of each cut-out face you need to build the object. */
exports.s1202 = function (L, root) {
  const { q, rnd } = window.G4;
  const task = q(root, 'task'), pic = q(root, 'pic'), rows = q(root, 'rows'), out = q(root, 'out');
  const NEED = { cube: { sq: 6 }, rprism: { rect: 4, sq: 2 }, rprism6: { rect: 6 }, tprism: { tri: 2, rect: 3 }, pyr: { sq: 1, tri: 4 }, tpyr: { tri: 4 }, cyl: { circ: 2, curve: 1 }, cone: { circ: 1, curve: 1 } };
  const FACES = ['sq', 'rect', 'tri', 'circ', 'curve'];
  const icon = { sq: '<rect x="4" y="4" width="28" height="28"/>', rect: '<rect x="1" y="9" width="34" height="18"/>', tri: '<polygon points="18,4 33,31 3,31"/>', circ: '<circle cx="18" cy="18" r="14"/>', curve: '<path d="M3 30 Q18 2 33 30 Z"/>' };
  let t = 'cube', cnt = {};
  function draw() {
    rows.innerHTML = FACES.map(f => '<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin:4px 0"><svg viewBox="0 0 36 36" width="34" height="34" fill="rgba(158,212,60,.3)" stroke="#e2e8f0" stroke-width="2" aria-hidden="true">' + icon[f] + '</svg><span style="min-width:120px;font-size:16px">' + L.face[f] + '</span><button class="g4-btn ghost" data-f="' + f + '" data-d="-1" aria-label="' + L.face[f] + ' −" style="min-width:44px">−</button><span style="font-size:24px;font-weight:900;min-width:28px;text-align:center">' + (cnt[f] || 0) + '</span><button class="g4-btn ghost" data-f="' + f + '" data-d="1" aria-label="' + L.face[f] + ' +" style="min-width:44px">+</button></div>').join('');
  }
  function fresh() {
    const K = Object.keys(NEED); t = K[rnd(0, K.length - 1)]; cnt = {};
    task.textContent = L.task[t]; pic.innerHTML = L.solid(t === 'rprism6' ? 'rprism' : t, '#e2e8f0', 120, L.task[t]);
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.f) { cnt[b.dataset.f] = Math.max(0, Math.min(8, (cnt[b.dataset.f] || 0) + +b.dataset.d)); draw(); return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const need = NEED[t], wrong = FACES.filter(f => (cnt[f] || 0) !== (need[f] || 0));
    const tot = FACES.reduce((s, f) => s + (need[f] || 0), 0), have = FACES.reduce((s, f) => s + (cnt[f] || 0), 0);
    out.className = 'g4-out ' + (wrong.length ? 'bad' : 'good');
    out.innerHTML = wrong.length ? (have !== tot ? L.count(have, tot) : L.shape) : L.good[t];
  });
  fresh();
};

/* 1203 Will it fold into a cube? A net of six squares: predict, then see which face each square becomes. */
exports.s1203 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out');
  const OPP = { U: 'D', D: 'U', N: 'S', S: 'N', E: 'W', W: 'E' };
  let cells = [], faces = null, done = false;
  // roll a cube over the net: track which face is on the bottom (b), north (n) and east (e)
  function fold(cs) {
    const key = c => c[0] + ',' + c[1], at = new Map(cs.map(c => [key(c), c])), seen = new Map();
    const st = [[cs[0], { b: 'D', n: 'N', e: 'E' }]]; seen.set(key(cs[0]), 'D');
    while (st.length) {
      const [c, o] = st.pop();
      [[1, 0, 'E'], [-1, 0, 'W'], [0, -1, 'N'], [0, 1, 'S']].forEach(([dx, dy, dir]) => {
        const nb = [c[0] + dx, c[1] + dy], k = key(nb); if (!at.has(k) || seen.has(k)) return;
        let no;
        if (dir === 'E') no = { b: o.e, n: o.n, e: OPP[o.b] };
        else if (dir === 'W') no = { b: OPP[o.e], n: o.n, e: o.b };
        else if (dir === 'N') no = { b: o.n, n: OPP[o.b], e: o.e };
        else no = { b: OPP[o.n], n: o.b, e: o.e };
        seen.set(k, no.b); st.push([nb, no]);
      });
    }
    return cs.map(c => seen.get(key(c)));
  }
  function grow() {
    const cs = [[0, 0]], has = (x, y) => cs.some(c => c[0] === x && c[1] === y);
    while (cs.length < 6) { const c = cs[rnd(0, cs.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)], n = [c[0] + d[0], c[1] + d[1]]; if (!has(...n)) cs.push(n); }
    const mx = Math.min(...cs.map(c => c[0])), my = Math.min(...cs.map(c => c[1]));
    return cs.map(c => [c[0] - mx, c[1] - my]);
  }
  const valid = cs => new Set(fold(cs)).size === 6;
  function draw() {
    const W = Math.max(...cells.map(c => c[0])) + 1, H = Math.max(...cells.map(c => c[1])) + 1, s = Math.min(56, 360 / W, 260 / H), x0 = (400 - W * s) / 2, y0 = (280 - H * s) / 2;
    const clash = faces ? faces.map((f, i) => faces.indexOf(f) !== i || faces.lastIndexOf(f) !== i) : [];
    svg.innerHTML = cells.map((c, i) => '<rect x="' + (x0 + c[0] * s) + '" y="' + (y0 + c[1] * s) + '" width="' + s + '" height="' + s + '" fill="' + (faces ? (clash[i] ? 'rgba(244,63,94,.55)' : 'rgba(34,197,94,.35)') : 'rgba(158,212,60,.22)') + '" stroke="#e2e8f0" stroke-width="3"/>' +
      (faces ? '<text x="' + (x0 + c[0] * s + s / 2) + '" y="' + (y0 + c[1] * s + s / 2 + 7) + '" font-size="18" font-weight="800" text-anchor="middle" fill="#fff">' + L.faceName[faces[i]] + '</text>' : '')).join('');
  }
  function fresh() {
    const wantValid = Math.random() < 0.5; let cs;
    do { cs = grow(); } while (valid(cs) !== wantValid || Math.max(...cs.map(c => c[0])) > 5 || Math.max(...cs.map(c => c[1])) > 4);
    cells = cs; faces = null; done = false; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (!b.dataset.v || done) return;
    done = true; faces = fold(cells); const v = new Set(faces).size === 6, ok = (b.dataset.v === 'yes') === v;
    draw(); out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = (ok ? L.yes : L.no) + ' ' + (v ? L.isNet : L.notNet);
  });
  fresh();
};

/* 1204 Who took the photo? Objects on a table seen from above; four people stand around it. Match the photo to the person. */
exports.s1204 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const top = q(root, 'top'), photo = q(root, 'photo'), out = q(root, 'out');
  const COL = { box: '#ef4444', ball: '#3b82f6', cone: '#22c55e', can: '#eab308' };
  let objs = [], who = 'S', done = false;
  function silhouette(o, x, base, sc) {
    const c = COL[o.k];
    if (o.k === 'box') return '<rect x="' + (x - 22 * sc) + '" y="' + (base - 80 * sc) + '" width="' + 44 * sc + '" height="' + 80 * sc + '" fill="' + c + '"/>';
    if (o.k === 'ball') return '<circle cx="' + x + '" cy="' + (base - 26 * sc) + '" r="' + 26 * sc + '" fill="' + c + '"/>';
    if (o.k === 'cone') return '<polygon points="' + (x - 26 * sc) + ',' + base + ' ' + (x + 26 * sc) + ',' + base + ' ' + x + ',' + (base - 70 * sc) + '" fill="' + c + '"/>';
    return '<rect x="' + (x - 34 * sc) + '" y="' + (base - 34 * sc) + '" width="' + 68 * sc + '" height="' + 34 * sc + '" rx="6" fill="' + c + '"/>';
  }
  function drawTop() {
    let g = '<rect x="70" y="40" width="260" height="260" rx="14" fill="rgba(180,120,60,.35)" stroke="#e2e8f0" stroke-width="2"/>';
    objs.forEach(o => {
      const X = 70 + 30 + o.x * 50, Y = 300 - 30 - o.y * 50, c = COL[o.k];
      g += o.k === 'box' ? '<rect x="' + (X - 16) + '" y="' + (Y - 16) + '" width="32" height="32" fill="' + c + '"/>' : o.k === 'can' ? '<circle cx="' + X + '" cy="' + Y + '" r="20" fill="' + c + '"/>' : o.k === 'cone' ? '<circle cx="' + X + '" cy="' + Y + '" r="16" fill="' + c + '"/><circle cx="' + X + '" cy="' + Y + '" r="3" fill="#0d1016"/>' : '<circle cx="' + X + '" cy="' + Y + '" r="17" fill="' + c + '" stroke="#fff" stroke-width="2"/>';
    });
    const P = { S: [200, 330, '⬆'], N: [200, 22, '⬇'], E: [362, 176, '⬅'], W: [38, 176, '➡'] };
    Object.entries(P).forEach(([k, [x, y, a]]) => { g += '<g data-w="' + k + '" style="cursor:pointer"><circle cx="' + x + '" cy="' + y + '" r="22" fill="rgba(255,255,255,.08)" stroke="#e2e8f0" stroke-width="2"/><text x="' + x + '" y="' + (y + 7) + '" font-size="20" font-weight="900" text-anchor="middle" fill="#fff">' + L.who[k] + '</text></g>'; });
    top.innerHTML = g;
  }
  function drawPhoto() {
    const left = { S: o => o.x, N: o => -o.x, E: o => o.y, W: o => -o.y }[who], depth = { S: o => o.y, N: o => 4 - o.y, E: o => 4 - o.x, W: o => o.x }[who];
    const s = objs.slice().sort((a, b) => depth(b) - depth(a)); // far first, so near objects are drawn in front
    const xs = objs.slice().sort((a, b) => left(a) - left(b));
    let g = '<rect x="0" y="0" width="400" height="160" rx="10" fill="rgba(255,255,255,.04)"/><line x1="10" y1="140" x2="390" y2="140" stroke="#94a3b8" stroke-width="2"/>';
    s.forEach(o => { const i = xs.indexOf(o), x = 80 + i * 120, d = depth(o), sc = 1 - d * 0.08, base = 140 - d * 6; g += silhouette(o, x, base, sc); });
    photo.innerHTML = g;
  }
  function fresh() {
    const kinds = shuffle(['box', 'ball', 'cone', 'can']).slice(0, 3), xs = shuffle([0, 1, 2, 3, 4]).slice(0, 3), ys = shuffle([0, 1, 2, 3, 4]).slice(0, 3);
    objs = kinds.map((k, i) => ({ k, x: xs[i], y: ys[i] })); who = ['S', 'N', 'E', 'W'][rnd(0, 3)]; done = false;
    drawTop(); drawPhoto(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const w = e.target.closest('[data-w]');
    if (w && !done) { const ok = w.dataset.w === who; if (ok) done = true; out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(L.who[who]) : L.bad; return; }
    const b = e.target.closest('button'); if (b && b.dataset.k === 'new') fresh();
  });
  fresh();
};
