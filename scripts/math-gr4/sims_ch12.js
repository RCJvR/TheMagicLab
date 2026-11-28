// Grade 4 Math Magician, Chapter 12 sims (number patterns, geometric patterns, input and output). Each sim is (L, root) => void
// and may only use window.G4. patRow and flowSVG are pure drawing helpers: gen_ch12.js uses them for figures and the sims get
// them as top-level functions in L (L.pat, L.flow), so each must be self-contained.

/* Geometric patterns side by side, each labelled "<lab> n". kind: 'sq' squares of matchsticks (3n + 1 sticks), 'tri' triangles of
   matchsticks (2n + 1), 'dot' square of dots (n × n), 'L' L-shape of tiles (2n + 1). */
exports.patRow = function (kind, ns, u, lab) {
  u = u || 34; let g = '', X = 6; const H = [];
  const stick = (x1, y1, x2, y2) => '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#d97706" stroke-width="5" stroke-linecap="round"/><circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="4.5" fill="#dc2626"/>';
  const cut = (a, b, p) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return stick(a[0] + dx / l * p, a[1] + dy / l * p, b[0] - dx / l * p, b[1] - dy / l * p); };
  const shapes = ns.map(n => {
    let s = '', w = 0, h = 0;
    if (kind === 'sq') { const P = (i, j) => [i * u, j * u]; for (let i = 0; i < n; i++) s += cut(P(i, 0), P(i + 1, 0), 4) + cut(P(i, 1), P(i + 1, 1), 4); for (let i = 0; i <= n; i++) s += cut(P(i, 0), P(i, 1), 4); w = n * u; h = u; }
    if (kind === 'tri') {
      const th = u * 0.866, B = i => [i * u, th], T = i => [u / 2 + i * u, 0];
      for (let k = 0; k < n; k++) s += k % 2 ? cut(T((k - 1) / 2), T((k + 1) / 2), 4) : cut(B(k / 2), B(k / 2 + 1), 4);
      for (let m = 0; m <= n; m++) s += m % 2 ? cut(T((m - 1) / 2), B((m + 1) / 2), 4) : cut(B(m / 2), T(m / 2), 4);
      w = Math.max(Math.ceil(n / 2) * u, u / 2 + Math.floor(n / 2) * u); h = th;
    }
    if (kind === 'dot') { const sp = u * 0.55; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += '<circle cx="' + (i * sp + sp / 2).toFixed(1) + '" cy="' + (j * sp + sp / 2).toFixed(1) + '" r="' + (sp * 0.32).toFixed(1) + '" fill="#3b82f6"/>'; w = n * sp; h = n * sp; }
    if (kind === 'L') { const t = u * 0.6, sq = (i, j, f) => '<rect x="' + (i * t) + '" y="' + (j * t) + '" width="' + t + '" height="' + t + '" fill="' + f + '" stroke="#1e3a8a" stroke-width="2"/>'; for (let k = 0; k <= n; k++) s += sq(0, k, k === n ? '#f59e0b' : '#60a5fa'); for (let k = 1; k <= n; k++) s += sq(k, n, '#60a5fa'); w = (n + 1) * t; h = (n + 1) * t; }
    return { n: n, s: s, w: w, h: h };
  });
  const top = Math.max(...shapes.map(o => o.h));
  shapes.forEach(o => {
    const cw = Math.max(o.w, 70);
    g += '<g transform="translate(' + (X + (cw - o.w) / 2).toFixed(1) + ',' + (8 + top - o.h).toFixed(1) + ')">' + o.s + '</g>';
    if (lab) g += '<text x="' + (X + cw / 2).toFixed(1) + '" y="' + (top + 34) + '" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" font-family="sans-serif">' + lab + ' ' + o.n + '</text>';
    X += cw + 30;
  });
  return '<svg viewBox="0 0 ' + (X - 18).toFixed(0) + ' ' + (top + (lab ? 42 : 18)) + '" style="display:block;width:100%;max-width:' + Math.min(560, (X - 18) * 1.3).toFixed(0) + 'px;margin:12px auto" role="img" aria-hidden="true">' + g + '</svg>';
};

/* A flow diagram: input numbers → rule box(es) → output numbers ('?' for one to find). lab = [inputWord, outputWord]. */
exports.flowSVG = function (ins, ops, outs, lab) {
  const rh = 38, n = ins.length, top = 30, H = top + n * rh + 8, mid = top + n * rh / 2, bw = 66;
  const T = (x, y, s, sz, c) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (sz || 20) + '" font-weight="800" fill="' + (c || 'currentColor') + '" font-family="sans-serif">' + s + '</text>';
  const arrow = (x1, x2) => '<line x1="' + x1 + '" y1="' + mid + '" x2="' + (x2 - 8) + '" y2="' + mid + '" stroke="currentColor" stroke-width="2.5"/><polygon points="' + (x2 - 10) + ',' + (mid - 6) + ' ' + x2 + ',' + mid + ' ' + (x2 - 10) + ',' + (mid + 6) + '" fill="currentColor"/>';
  let g = T(40, 20, lab[0], 14) + '<rect x="8" y="' + (top - 4) + '" width="64" height="' + (n * rh) + '" rx="10" fill="rgba(59,130,246,.14)" stroke="#3b82f6" stroke-width="2"/>';
  ins.forEach((v, i) => { g += T(40, top + i * rh + 24, v); });
  let x = 72;
  ops.forEach(op => { g += arrow(x, x + 30); x += 30; g += '<rect x="' + x + '" y="' + (mid - 24) + '" width="' + bw + '" height="48" rx="10" fill="rgba(245,158,11,.18)" stroke="#f59e0b" stroke-width="2.5"/>' + T(x + bw / 2, mid + 8, op, 22); x += bw; });
  g += arrow(x, x + 30); x += 30;
  g += T(x + 32, 20, lab[1], 14) + '<rect x="' + x + '" y="' + (top - 4) + '" width="64" height="' + (n * rh) + '" rx="10" fill="rgba(34,197,94,.14)" stroke="#22c55e" stroke-width="2"/>';
  outs.forEach((v, i) => { g += T(x + 32, top + i * rh + 24, v, 20, v === '?' ? '#f59e0b' : ''); });
  return '<svg viewBox="0 0 ' + (x + 72) + ' ' + H + '" style="display:block;width:100%;max-width:' + Math.min(380, (x + 72) * 1.1) + 'px;margin:12px auto" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1201 Rule finder: choose + or − and a step; the hops show whether the rule makes the sequence, then the next 3 numbers appear. */
exports.s1201 = function (L, root) {
  const { q, rnd } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage');
  let seq = [], op = '+', step = 1, tried = false, good = false;
  const app = v => op === '+' ? v + step : v - step;
  function draw() {
    const W = 98; let g = '';
    for (let i = 0; i < 6; i++) {
      const x = 14 + i * (W + 6), known = i < 3, show = known || good;
      g += '<rect x="' + x + '" y="70" width="' + W + '" height="64" rx="12" fill="' + (known ? 'rgba(59,130,246,.18)' : good ? 'rgba(34,197,94,.22)' : 'rgba(148,163,184,.08)') + '" stroke="' + (known ? '#3b82f6' : good ? '#22c55e' : '#64748b') + '" stroke-width="2.5"/>';
      g += '<text x="' + (x + W / 2) + '" y="115" text-anchor="middle" font-size="34" font-weight="900" fill="currentColor" font-family="sans-serif">' + (show ? seq[i] : '?') + '</text>';
      if (tried && i < (good ? 5 : 2)) {
        const ok = app(seq[i]) === seq[i + 1], c = ok ? '#22c55e' : '#f43f5e', x2 = x + W + 6;
        g += '<path d="M' + (x + W / 2) + ' 66 Q' + (x + W / 2 + (W + 6) / 2) + ' 20 ' + (x2 + W / 2) + ' 66" fill="none" stroke="' + c + '" stroke-width="3"/>';
        g += '<text x="' + (x + W + 3) + '" y="34" text-anchor="middle" font-size="28" font-weight="900" fill="' + c + '" font-family="sans-serif">' + op + step + '</text>';
      }
    }
    st.innerHTML = '<svg viewBox="0 0 640 140" role="img" aria-label="' + L.aria + '">' + g + '</svg>';
    q(root, 'rule').innerHTML = op + ' ' + step;
    q(root, 'plus').setAttribute('aria-pressed', op === '+'); q(root, 'minus').setAttribute('aria-pressed', op === '−');
  }
  function fresh() {
    const d = rnd(2, 12), down = rnd(0, 2) === 0;
    let a = down ? rnd(5 * d + 1, 5 * d + 60) : rnd(0, 2) === 0 ? d : rnd(1, 40);
    seq = Array.from({ length: 6 }, (_, i) => down ? a - i * d : a + i * d);
    tried = false; good = false; step = 1; op = '+';
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const k = t.dataset.k;
    if (k === 'new') return fresh();
    if (good && k !== 'new') return;
    if (k === 'plus') op = '+'; else if (k === 'minus') op = '−';
    else if (k === 'up') step = Math.min(20, step + 1); else if (k === 'down') step = Math.max(1, step - 1);
    if (k !== 'try') { tried = false; out.className = 'g4-out'; out.innerHTML = L.ask; draw(); return; }
    tried = true;
    const bad = [0, 1].find(i => app(seq[i]) !== seq[i + 1]);
    good = bad === undefined;
    draw();
    out.className = 'g4-out ' + (good ? 'good' : 'bad');
    out.innerHTML = good ? L.yes(op, step, seq[3], seq[4], seq[5]) : L.no(seq[bad], op, step, app(seq[bad]), seq[bad + 1]);
  });
  fresh();
};

/* 1202 Next-number detective: patterns that are not "add the same number": doubling, halving, adding the two before, growing gaps, × 3. */
exports.s1202 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage'), opts = q(root, 'opts');
  const TYPES = ['dbl', 'fib', 'grow', 'half', 'tri3', 'grow', 'dbl', 'fib'];
  let t = '', s = [], nx = 0, gaps = false, done = false, turn = rnd(0, 7);
  function draw() {
    const n = s.length + 1, W = Math.min(98, 600 / n - 8); let g = '';
    for (let i = 0; i < n; i++) {
      const x = 14 + i * (W + 8), last = i === n - 1, show = !last || done;
      g += '<rect x="' + x + '" y="62" width="' + W + '" height="60" rx="12" fill="' + (last ? (done ? 'rgba(34,197,94,.22)' : 'rgba(245,158,11,.16)') : 'rgba(59,130,246,.18)') + '" stroke="' + (last ? (done ? '#22c55e' : '#f59e0b') : '#3b82f6') + '" stroke-width="2.5"/>';
      g += '<text x="' + (x + W / 2) + '" y="103" text-anchor="middle" font-size="' + (W < 80 ? 28 : 32) + '" font-weight="900" fill="currentColor" font-family="sans-serif">' + (show ? (last ? nx : s[i]) : '?') + '</text>';
      if (gaps && i < n - 2) {
        const d = s[i + 1] - s[i];
        g += '<path d="M' + (x + W / 2) + ' 58 Q' + (x + W + 4) + ' 12 ' + (x + W * 1.5 + 8) + ' 58" fill="none" stroke="#a78bfa" stroke-width="3"/><text x="' + (x + W + 4) + '" y="30" text-anchor="middle" font-size="26" font-weight="900" fill="#c4b5fd" font-family="sans-serif">' + (d >= 0 ? '+' : '−') + Math.abs(d) + '</text>';
      }
    }
    st.innerHTML = '<svg viewBox="0 0 640 130" role="img" aria-label="' + L.aria + '">' + g + '</svg>';
  }
  function fresh() {
    t = TYPES[turn++ % TYPES.length];
    if (t === 'dbl') { const a = rnd(1, 5); s = [a, 2 * a, 4 * a, 8 * a, 16 * a]; nx = 32 * a; }
    if (t === 'half') { const a = rnd(1, 3) * 32; s = [a * 2, a, a / 2, a / 4, a / 8]; nx = a / 16; }
    if (t === 'fib') { let a = rnd(1, 4), b = rnd(a, a + 3); s = [a, b]; while (s.length < 5) s.push(s[s.length - 1] + s[s.length - 2]); nx = s[3] + s[4]; }
    if (t === 'grow') { const a = rnd(1, 15), g0 = rnd(1, 3); s = [a]; for (let i = 0; i < 4; i++) s.push(s[i] + g0 + i); nx = s[4] + g0 + 4; }
    if (t === 'tri3') { const a = rnd(1, 3); s = [a, 3 * a, 9 * a, 27 * a]; nx = 81 * a; }
    const last = s[s.length - 1], d = last - s[s.length - 2];
    const set = new Set([nx]); [last + d, last + d + 1, nx + 1, nx - 1, last * 2, last + 2 * d].forEach(v => { if (set.size < 4 && v > 0 && Number.isInteger(v)) set.add(v); });
    opts.innerHTML = shuffle([...set]).map(v => '<button class="g4-btn ghost" data-v="' + v + '" style="min-width:76px;font-size:20px">' + v + '</button>').join('');
    gaps = false; done = false; out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-v]');
    if (b && !done) {
      const v = +b.getAttribute('data-v'), ok = v === nx, n = s.length;
      if (ok) done = true;
      b.style.borderColor = ok ? '#22c55e' : '#f43f5e';
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = (ok ? L.right : L.tryAgain(v)) + (ok ? ' ' + L.why(t, s[n - 2], s[n - 1], nx) : '');
      draw(); return;
    }
    const t2 = e.target.closest('button'); if (!t2) return;
    if (t2.dataset.k === 'gaps') { gaps = !gaps; t2.setAttribute('aria-pressed', gaps); draw(); }
    if (t2.dataset.k === 'new') { q(root, 'gaps').setAttribute('aria-pressed', 'false'); fresh(); }
  });
  fresh();
};

/* 1203 Pattern builder: see patterns 1–3, build more, and predict how many sticks, dots or tiles a later pattern needs. */
exports.s1203 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage'), inp = q(root, 'ans');
  const KINDS = ['sq', 'tri', 'dot', 'L'], CNT = { sq: n => 3 * n + 1, tri: n => 2 * n + 1, dot: n => n * n, L: n => 2 * n + 1 };
  let kind = 'sq', m = 3, N = 5, turn = rnd(0, 3);
  function draw() {
    const from = Math.max(1, m - 2), ns = []; for (let i = from; i <= m; i++) ns.push(i);
    st.innerHTML = L.pat(kind, ns, kind === 'dot' ? 34 : 38, L.patW);
    q(root, 'count').innerHTML = L.counts(kind, ns.map(n => n + ' → ' + CNT[kind](n)).join(' · '));
  }
  function fresh() {
    kind = KINDS[turn++ % 4]; m = 3; N = kind === 'dot' ? rnd(5, 6) : rnd(5, 8);
    q(root, 'goal').innerHTML = L.goal(kind, N); inp.value = '';
    q(root, 'build').disabled = false;
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const k = t.dataset.k;
    if (k === 'new') fresh();
    else if (k === 'build' && m < N) { m++; t.disabled = m >= N; out.className = 'g4-out'; out.innerHTML = L.built(m); draw(); }
    else if (k === 'check') {
      const v = num(inp.value), c = CNT[kind](N);
      if (v === null) { out.className = 'g4-out bad'; out.innerHTML = L.empty; return; }
      out.className = 'g4-out ' + (v === c ? 'good' : 'bad');
      out.innerHTML = v === c ? L.yes(kind, N, c) : L.no(kind, v);
    }
  });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') q(root, 'check').click(); });
  fresh();
};

/* 1204 Function machine: work out the outputs of a flow diagram, or feed a mystery machine and find its rule. */
exports.s1204 = function (L, root) {
  const { q, rnd, num, shuffle } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage');
  let ops = [], mode = 'flow', ins = [], fed = [], choices = [], done = false, turn = 0;
  const run = (v, o) => o.reduce((a, p) => p[0] === '+' ? a + p[1] : p[0] === '−' ? a - p[1] : a * p[1], v);
  const txt = o => o.map(p => p[0] + ' ' + p[1]).join(' → ');
  function rule() {
    const r = rnd(0, 4);
    if (r === 0) return [['+', rnd(2, 15)]];
    if (r === 1) return [['−', rnd(1, 9)]];
    if (r === 2) return [['×', rnd(2, 10)]];
    if (r === 3) return [['×', rnd(2, 5)], ['+', rnd(1, 9)]];
    return [['×', rnd(2, 5)], ['−', 1]];
  }
  function draw() {
    const box = (s, c) => '<span style="display:inline-block;padding:8px 14px;border-radius:10px;border:2px solid ' + c + ';font-weight:900;font-size:22px;margin:2px">' + s + '</span>';
    const strip = '<div style="text-align:center;margin:6px 0 10px">' + box(L.inW, '#3b82f6') + ' → ' + (mode === 'flow' || done ? ops.map(p => box(p[0] + ' ' + p[1], '#f59e0b')).join(' → ') : box('? ? ?', '#f59e0b')) + ' → ' + box(L.outW, '#22c55e') + '</div>';
    let rows = '';
    if (mode === 'flow') rows = ins.map((v, i) => '<tr><td>' + v + '</td><td style="background:none;font-size:22px">→</td><td style="padding:4px"><input class="g4-input" data-k="o' + i + '" inputmode="numeric" style="width:100px;text-align:center" aria-label="' + L.outW + ' ' + v + '"></td></tr>').join('');
    else rows = fed.map(v => '<tr><td>' + v + '</td><td style="background:none;font-size:22px">→</td><td>' + run(v, ops) + '</td></tr>').join('') || '<tr><td colspan="3" style="font-size:16px;font-weight:600;background:none">' + L.feedMe + '</td></tr>';
    st.innerHTML = strip + '<table class="g4-chart" style="margin:0 auto"><tr><th>' + L.inW + '</th><th></th><th>' + L.outW + '</th></tr>' + rows + '</table>';
    q(root, 'feed').innerHTML = mode === 'mystery' ? ins.map(v => '<button class="g4-btn ghost" data-in="' + v + '" style="min-width:56px">' + v + '</button>').join('') : '';
    q(root, 'pick').innerHTML = mode === 'mystery' ? '<span style="font-weight:800;margin-right:4px">' + L.which + '</span>' + choices.map((c, i) => '<button class="g4-btn" data-c="' + i + '">' + txt(c) + '</button>').join('') : '';
    q(root, 'check').style.display = mode === 'flow' ? '' : 'none';
  }
  function fresh() {
    mode = turn++ % 2 ? 'mystery' : 'flow'; ops = rule(); done = false; fed = [];
    const pool = shuffle(Array.from({ length: 12 }, (_, i) => i + 1)).filter(v => run(v, ops) >= 0);
    ins = pool.slice(0, mode === 'flow' ? 3 : 6).sort((a, b) => a - b);
    if (mode === 'mystery') {
      const key = o => JSON.stringify(o), seen = new Set([key(ops)]); choices = [ops]; let g = 0;
      while (choices.length < 4 && g++ < 200) { const c = rule(); if (!seen.has(key(c)) && ins.some(v => run(v, c) !== run(v, ops)) && ins.every(v => run(v, c) >= 0)) { seen.add(key(c)); choices.push(c); } }
      choices = shuffle(choices);
    }
    q(root, 'goal').innerHTML = mode === 'flow' ? L.goalFlow : L.goalMyst;
    out.className = 'g4-out'; out.innerHTML = mode === 'flow' ? L.askFlow : L.askMyst; draw();
  }
  root.addEventListener('click', e => {
    const f = e.target.closest('[data-in]');
    if (f && !done) { const v = +f.getAttribute('data-in'); if (!fed.includes(v)) fed.push(v); draw(); return; }
    const c = e.target.closest('[data-c]');
    if (c && !done) {
      const ch = choices[+c.getAttribute('data-c')], ok = JSON.stringify(ch) === JSON.stringify(ops);
      if (fed.length < 2) { out.className = 'g4-out bad'; out.innerHTML = L.feedFirst; return; }
      const miss = fed.find(v => run(v, ch) !== run(v, ops));
      if (ok) { done = true; draw(); }
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = ok ? L.yesMyst(txt(ops)) : miss !== undefined ? L.noMyst(txt(ch), miss, run(miss, ch), run(miss, ops)) : L.notSure(txt(ch));
      return;
    }
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') fresh();
    else if (t.dataset.k === 'check' && mode === 'flow') {
      let wrong = null;
      ins.forEach((v, i) => { const el = q(root, 'o' + i), a = num(el.value), ok = a === run(v, ops); el.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && wrong === null) wrong = v; });
      out.className = 'g4-out ' + (wrong === null ? 'good' : 'bad');
      if (wrong === null) out.innerHTML = L.yesFlow;
      else { let a = wrong; out.innerHTML = L.noFlow + ' ' + ops.map(p => { const b = run(a, [p]), s = a + ' ' + p[0] + ' ' + p[1] + ' = ' + b; a = b; return s; }).join(', ') + '.'; }
    }
  });
  fresh();
};
