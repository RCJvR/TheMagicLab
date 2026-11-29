// Grade 5 Math Magician, Chapter 3 sims (multiplication and division). Each is (L, root) => void and may only use window.G4.

/* 301 Zero machine: multiply the non-zero parts, then put back all the zeros. */
exports.s301 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');
  let a = 0, b = 0, da = 0, db = 0, za = 0, zb = 0;
  function fresh() {
    da = rnd(2, 9); db = rnd(2, 9);
    if (Math.random() < 0.5) { za = 0; zb = rnd(1, 4); } else { za = rnd(1, 2); zb = rnd(1, 3); }
    a = da * Math.pow(10, za); b = db * Math.pow(10, zb);
    task.textContent = fmt(a) + ' × ' + fmt(b) + ' = ?';
    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const v = num(inp.value), ans = a * b;
    if (v === null) return;
    out.className = 'g4-out ' + (v === ans ? 'good' : 'bad');
    out.innerHTML = L.res(v === ans, da + ' × ' + db + ' = ' + da * db, za + zb, fmt(ans));
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};

/* 302 Factor rectangles: try a row length; if the dots make a full rectangle, you found a factor pair. */
exports.s302 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), inp = q(root, 'w'), out = q(root, 'out'), found = q(root, 'found'), task = q(root, 'task');
  const POOL = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 54, 60];
  let n = 12, pairs = [], got = new Set();
  function fresh() {
    n = POOL[rnd(0, POOL.length - 1)];
    pairs = []; for (let w = 1; w * w <= n; w++) if (n % w === 0) pairs.push(w);
    got = new Set(); task.textContent = L.task(n); found.textContent = ''; svg.innerHTML = ''; inp.value = '';
    out.className = 'g4-out'; out.innerHTML = L.ask(pairs.length);
  }
  function draw(w) {
    const rows = Math.ceil(n / w), cols = w, gap = Math.min(30, 380 / Math.max(cols, 1), 200 / rows), r = Math.max(2.5, gap * 0.36);
    let h = '';
    for (let i = 0; i < n; i++) {
      const x = 10 + gap / 2 + (i % cols) * gap, y = 10 + gap / 2 + Math.floor(i / cols) * gap;
      const lone = n % w && Math.floor(i / cols) === rows - 1;
      h += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (lone ? '#f43f5e' : '#9ed43c') + '"/>';
    }
    svg.setAttribute('viewBox', '0 0 400 ' + Math.max(60, rows * gap + 20));
    svg.innerHTML = h;
  }
  function tryW() {
    const w = num(inp.value);
    if (w === null || w < 1 || w > n) { out.className = 'g4-out bad'; out.innerHTML = L.range(n); return; }
    draw(w);
    if (n % w) { out.className = 'g4-out bad'; out.innerHTML = L.no(w, Math.floor(n / w), n % w); return; }
    const small = Math.min(w, n / w); got.add(small);
    found.innerHTML = pairs.filter(p => got.has(p)).map(p => p + ' × ' + n / p).join('; ');
    out.className = 'g4-out good';
    out.innerHTML = got.size === pairs.length ? L.all(n, pairs.flatMap(p => p * p === n ? [p] : [p, n / p]).sort((x, y) => x - y).join(', ')) : L.yes(w, n / w, pairs.length - got.size);
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'try') tryW(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) tryW(); });
  fresh();
};

/* 303 Area model: split both numbers into tens and units and fill in the four parts. */
exports.s303 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), task = q(root, 'task');
  let a = 0, b = 0, parts = [];
  function fresh() {
    do { a = rnd(12, 89); } while (a % 10 === 0);
    do { b = rnd(12, 69); } while (b % 10 === 0);
    const at = a - a % 10, au = a % 10, bt = b - b % 10, bu = b % 10;
    parts = [at * bt, au * bt, at * bu, au * bu];
    task.textContent = a + ' × ' + b;
    // a rectangle split into four parts: the tens part is drawn wider than the units part
    const cell = (i, big) => '<td style="padding:10px 4px;text-align:center;border:2px solid #9ed43c;background:rgba(158,212,60,' + (big ? 0.16 : 0.08) + ')"><input class="g4-input" data-i="' + i + '" inputmode="numeric" aria-label="' + L.part + ' ' + (i + 1) + '" style="width:100%;max-width:110px;padding:6px 4px;font-size:20px;text-align:center"></td>';
    const lab = (v, st) => '<th style="font-size:22px;color:#fff;font-weight:800;' + st + '">' + v + '</th>';
    svg.innerHTML = '<table style="width:100%;max-width:440px;border-collapse:collapse;margin:0 auto;table-layout:fixed"><colgroup><col style="width:44px"><col style="width:56%"><col></colgroup>' +
      '<tr><th></th>' + lab(at, 'padding-bottom:6px') + lab(au, 'padding-bottom:6px') + '</tr>' +
      '<tr style="height:110px">' + lab(bt, '') + cell(0, 1) + cell(1, 0) + '</tr><tr style="height:70px">' + lab(bu, '') + cell(2, 0) + cell(3, 1) + '</tr></table>';
    q(root, 'total').value = '';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const ins = [...svg.querySelectorAll('input')];
    let bad = -1;
    ins.forEach((x, i) => { const ok = num(x.value) === parts[i]; x.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });
    const tot = q(root, 'total'), tOk = num(tot.value) === a * b; tot.style.borderColor = tOk ? '#22c55e' : '#f43f5e';
    const at = a - a % 10, au = a % 10, bt = b - b % 10, bu = b % 10, f = [[at, bt], [au, bt], [at, bu], [au, bu]];
    if (bad >= 0) { out.className = 'g4-out bad'; out.innerHTML = L.part1(f[bad][0], f[bad][1], fmt(parts[bad])); }
    else if (!tOk) { out.className = 'g4-out bad'; out.innerHTML = L.tot(parts.map(fmt).join(' + '), fmt(a * b)); }
    else { out.className = 'g4-out good'; out.innerHTML = L.good(a, b, parts.map(fmt).join(' + '), fmt(a * b)); }
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();
  });
  fresh();
};

/* 304 Chunk it: divide by taking away big chunks (×100, ×10, ×1) of the divisor until less than the divisor is left. */
exports.s304 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const task = q(root, 'task'), left = q(root, 'left'), pad = q(root, 'pad'), hist = q(root, 'hist'), out = q(root, 'out');
  let n = 0, d = 0, rest = 0, qu = 0;
  function fresh() {
    d = rnd(3, 9); n = rnd(Math.max(100, d * 12), 999); rest = n; qu = 0;
    task.textContent = fmt(n) + ' ÷ ' + d;
    pad.innerHTML = [100, 50, 20, 10, 5, 2, 1].map(k => '<button class="g4-btn" data-c="' + k + '">− ' + fmt(d * k) + ' <small style="opacity:.7">(' + d + ' × ' + k + ')</small></button>').join('');
    hist.innerHTML = ''; draw(); out.className = 'g4-out'; out.innerHTML = L.ask(d);
  }
  function draw() { left.textContent = fmt(rest); }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') return fresh();
    if (!t.dataset.c || rest < d) return;
    const k = +t.dataset.c;
    if (d * k > rest) { out.className = 'g4-out bad'; out.innerHTML = L.big(fmt(d * k), fmt(rest)); return; }
    rest -= d * k; qu += k;
    hist.innerHTML += '<li>− ' + fmt(d * k) + ' (' + d + ' × ' + k + ') → ' + fmt(rest) + '</li>'; draw();
    if (rest < d) { out.className = 'g4-out good'; out.innerHTML = L.done(fmt(n), d, qu, rest); }
    else { out.className = 'g4-out'; out.innerHTML = L.more(fmt(rest), qu); }
  });
  fresh();
};

/* 305 What do I do with the remainder? Real problems: round up, round down or give the remainder. */
exports.s305 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');
  let n = 0, k = 0, kind = '', ans = 0;
  function fresh() {
    const it = L.items[rnd(0, L.items.length - 1)];
    k = rnd(it.k[0], it.k[1]);
    do { n = rnd(it.n[0], it.n[1]); } while (n % k === 0);
    kind = it.kind;
    const qu = Math.floor(n / k), r = n % k;
    ans = kind === 'up' ? qu + 1 : kind === 'down' ? qu : r;
    task.textContent = it.t.replace('{n}', n).replace('{k}', k);
    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const v = num(inp.value); if (v === null) return;
    out.className = 'g4-out ' + (v === ans ? 'good' : 'bad');
    out.innerHTML = L.res(v === ans, kind, n, k, Math.floor(n / k), n % k, ans);
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};
