// Grade 4 Math Magician, Chapter 13 sims (time). Each sim is (L, root) => void and may only use window.G4.
// clockSVG and digSVG are pure drawing helpers: gen_ch13.js uses them for figures, and the sims get them as L.clock / L.dig.

/* An analogue clock showing h:m(:s). sec = true draws the red second hand. The face is white like a real clock. */
exports.clockSVG = function (h, m, s, sec, style) {
  const c = 110, R = 100; let g = '<circle cx="110" cy="110" r="' + R + '" fill="#f8fafc" stroke="#1e293b" stroke-width="6"/>';
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI / 30, l = i % 5 ? 6 : 13, w = i % 5 ? 1.5 : 3.5;
    g += '<line x1="' + (c + Math.sin(a) * (R - 5)).toFixed(1) + '" y1="' + (c - Math.cos(a) * (R - 5)).toFixed(1) + '" x2="' + (c + Math.sin(a) * (R - 5 - l)).toFixed(1) + '" y2="' + (c - Math.cos(a) * (R - 5 - l)).toFixed(1) + '" stroke="#1e293b" stroke-width="' + w + '"/>';
  }
  for (let n = 1; n <= 12; n++) { const a = n * Math.PI / 6; g += '<text x="' + (c + Math.sin(a) * 70).toFixed(1) + '" y="' + (c - Math.cos(a) * 70 + 8).toFixed(1) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a" font-family="sans-serif">' + n + '</text>'; }
  const hand = (deg, len, w, col) => { const a = deg * Math.PI / 180; return '<line x1="' + (c - Math.sin(a) * len * 0.15).toFixed(1) + '" y1="' + (c + Math.cos(a) * len * 0.15).toFixed(1) + '" x2="' + (c + Math.sin(a) * len).toFixed(1) + '" y2="' + (c - Math.cos(a) * len).toFixed(1) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; };
  g += hand(((h % 12) + m / 60 + s / 3600) * 30, 52, 9, '#1e3a8a') + hand((m + s / 60) * 6, 80, 6, '#2563eb');
  if (sec) g += hand(s * 6, 86, 2.5, '#dc2626');
  g += '<circle cx="110" cy="110" r="7" fill="#0f172a"/>';
  return '<svg viewBox="0 0 220 220" ' + (style || 'style="display:block;width:100%;max-width:200px;margin:12px auto"') + ' role="img" aria-hidden="true">' + g + '</svg>';
};

/* A digital clock face showing the text t (e.g. "16:15" or "4:15 p.m."). */
exports.digSVG = function (t, style) {
  const w = 30 + t.length * 30;
  return '<svg viewBox="0 0 ' + w + ' 80" ' + (style || 'style="display:block;width:100%;max-width:' + Math.min(320, w) + 'px;margin:12px auto"') + ' role="img" aria-hidden="true"><rect x="3" y="3" width="' + (w - 6) + '" height="74" rx="14" fill="#0f172a" stroke="#475569" stroke-width="4"/><text x="' + (w / 2) + '" y="56" text-anchor="middle" font-size="44" font-weight="800" fill="#4ade80" font-family="ui-monospace, Consolas, monospace">' + t + '</text></svg>';
};

/* 1301 Clock setter: move the hands to show a time given in digits or in words. */
exports.s1301 = function (L, root) {
  const { q, rnd } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage');
  let goal = 0, t = 0, turn = 0, done = false;
  const hm = v => { const h = Math.floor(v / 60) % 12 || 12, m = v % 60; return [h, m]; };
  const show = v => { const [h, m] = hm(v); return h + ':' + (m < 10 ? '0' : '') + m; };
  function draw() { const [h, m] = hm(t); st.innerHTML = L.clock(h, m, 0, false, 'style="display:block;width:100%;max-width:260px;margin:0 auto"') + '<div class="g4-big" style="text-align:center;font-size:22px;opacity:.75">' + L.now + '</div>'; }
  function fresh() {
    const words = turn++ % 2 === 1, h = rnd(1, 12), m = words ? [0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55][rnd(0, 11)] : rnd(0, 11) * 5 + (turn > 4 ? rnd(0, 4) : 0);
    goal = h * 60 + m; t = rnd(0, 11) * 60; done = false;
    q(root, 'goal').innerHTML = words ? L.goalWords(L.words(h, m)) : L.goalDigits(show(goal));
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k, step = { hm: -60, hp: 60, m5: -5, p5: 5, m1: -1, p1: 1 }[k];
    if (k === 'new') return fresh();
    if (step && !done) { t = (t + step + 720) % 720; out.className = 'g4-out'; out.innerHTML = L.ask; draw(); return; }
    if (k === 'check') {
      const ok = t % 720 === goal % 720, [h, m] = hm(t), [gh, gm] = hm(goal);
      done = ok; out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = ok ? L.yes(show(goal), gm) : L.no(show(t), gh, gm, m === gm);
    }
  });
  fresh();
};

/* 1302 24-hour time: change a.m./p.m. time into 24-hour time, and back. A day bar shows where the time falls. */
exports.s1302 = function (L, root) {
  const { q, rnd } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage');
  let goal = 0, H = 0, M = 0, pm = false, mode = 'to24', turn = 0;
  const two = n => (n < 10 ? '0' : '') + n;
  const twelve = v => { const h = Math.floor(v / 60), m = v % 60; return { h: h % 12 || 12, m: m, pm: h >= 12 }; };
  function cur() { return mode === 'to24' ? H * 60 + M : ((H % 12) + (pm ? 12 : 0)) * 60 + M; }
  function draw() {
    const v = cur(), x = 20 + v / 1440 * 600;
    let g = '<rect x="20" y="24" width="150" height="54" fill="#1e3a8a"/><rect x="170" y="24" width="300" height="54" fill="#facc15" opacity=".8"/><rect x="470" y="24" width="150" height="54" fill="#1e3a8a"/>';
    for (let i = 0; i <= 24; i += 6) g += '<line x1="' + (20 + i * 25) + '" y1="78" x2="' + (20 + i * 25) + '" y2="92" stroke="currentColor" stroke-width="3"/><text x="' + (20 + i * 25) + '" y="122" text-anchor="' + (i === 0 ? 'start' : i === 24 ? 'end' : 'middle') + '" font-size="26" font-weight="800" fill="currentColor" font-family="sans-serif">' + two(i) + ':00</text>';
    g += '<text x="95" y="60" text-anchor="middle" font-size="26" font-weight="800" fill="#e0e7ff" font-family="sans-serif">' + L.night + '</text><text x="320" y="60" text-anchor="middle" font-size="26" font-weight="800" fill="#422006" font-family="sans-serif">' + L.day + '</text><text x="545" y="60" text-anchor="middle" font-size="26" font-weight="800" fill="#e0e7ff" font-family="sans-serif">' + L.night + '</text>';
    g += '<polygon points="' + (x - 12) + ',4 ' + (x + 12) + ',4 ' + x + ',26" fill="#f97316"/><line x1="' + x + '" y1="20" x2="' + x + '" y2="82" stroke="#f97316" stroke-width="6"/>';
    const disp = mode === 'to24' ? two(H) + ':' + two(M) : H + ':' + two(M) + ' ' + (pm ? L.pm : L.am);
    st.innerHTML = L.dig(disp, 'style="display:block;width:100%;max-width:' + (mode === 'to24' ? 220 : 340) + 'px;margin:0 auto"') + '<svg viewBox="0 0 640 132" role="img" aria-label="' + L.aria + '">' + g + '</svg>';
    q(root, 'ampm').style.display = mode === 'to24' ? 'none' : '';
    q(root, 'ampm').innerHTML = pm ? L.pm : L.am;
  }
  function fresh() {
    mode = turn++ % 2 ? 'to12' : 'to24';
    const h = [rnd(0, 11), rnd(12, 23)][rnd(0, 1)], m = rnd(0, 11) * 5; goal = h * 60 + m;
    const g12 = twelve(goal);
    q(root, 'goal').innerHTML = mode === 'to24' ? L.goal24(g12.h + ':' + two(g12.m) + ' ' + (g12.pm ? L.pm : L.am)) : L.goal12(two(h) + ':' + two(m));
    H = mode === 'to24' ? 12 : 12; M = 0; pm = false;
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'new') return fresh();
    if (k === 'hu') H = mode === 'to24' ? (H + 1) % 24 : H % 12 + 1;
    if (k === 'hd') H = mode === 'to24' ? (H + 23) % 24 : (H + 10) % 12 + 1;
    if (k === 'mu') M = (M + 5) % 60; if (k === 'md') M = (M + 55) % 60;
    if (k === 'ampm') pm = !pm;
    if (k !== 'check') { out.className = 'g4-out'; out.innerHTML = L.ask; draw(); return; }
    const ok = cur() === goal, g = Math.floor(goal / 60), gm = goal % 60;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.yes(mode, g, two(gm)) : L.no(mode, g, two(gm));
  });
  fresh();
};

/* 1303 Time ladder: convert between time units. The ladder shows each step (× going down to smaller units, ÷ going up). */
exports.s1303 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage'), inp = q(root, 'ans');
  // Rungs from big to small; f = how many of the next (smaller) unit make one of this unit.
  let task = null, path = false;
  function draw() {
    let g = '';
    const chain = ['week', 'day', 'h', 'min', 's'], F = [7, 24, 60, 60], T = (x, y, s, z, a, o) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" font-size="' + z + '" font-weight="800" fill="currentColor" font-family="sans-serif"' + (o ? ' opacity=".8"' : '') + '>' + s + '</text>';
    g += T(10, 22, '▲ ' + L.big, 18);
    chain.forEach((u, i) => {
      const y = 36 + i * 64, on = task && task.chain.includes(u);
      g += '<rect x="10" y="' + y + '" width="170" height="46" rx="10" fill="' + (on && path ? 'rgba(245,158,11,.25)' : 'rgba(59,130,246,.16)') + '" stroke="' + (on && path ? '#f59e0b' : '#3b82f6') + '" stroke-width="3"/>' + T(95, y + 32, '1 ' + L.names[u], 24, 'middle');
      if (i < 4) g += '<line x1="95" y1="' + (y + 46) + '" x2="95" y2="' + (y + 64) + '" stroke="currentColor" stroke-width="2.5"/>' + T(196, y + 64, '= ' + F[i] + ' ' + L.plural[chain[i + 1]], 22);
    });
    g += T(10, 366, '▼ ' + L.small, 18) + T(10, 398, L.year1 + ' · ' + L.year2, 17, 'start', true);
    st.innerHTML = '<svg viewBox="0 0 400 408" style="max-width:400px" role="img" aria-label="' + L.aria + '">' + g + '</svg>';
  }
  function fresh() {
    const T = [
      () => { const a = rnd(2, 9); return { q: [a, 'h', 'min'], a: a * 60, chain: ['h', 'min'], how: a + ' × 60 = ' + a * 60 }; },
      () => { const a = rnd(2, 9); return { q: [a, 'min', 's'], a: a * 60, chain: ['min', 's'], how: a + ' × 60 = ' + a * 60 }; },
      () => { const a = rnd(2, 6); return { q: [a, 'day', 'h'], a: a * 24, chain: ['day', 'h'], how: a + ' × 24 = ' + a * 24 }; },
      () => { const a = rnd(2, 8); return { q: [a, 'week', 'day'], a: a * 7, chain: ['week', 'day'], how: a + ' × 7 = ' + a * 7 }; },
      () => { const a = rnd(2, 9); return { q: [a * 60, 'min', 'h'], a: a, chain: ['h', 'min'], how: a * 60 + ' ÷ 60 = ' + a }; },
      () => { const a = rnd(2, 9); return { q: [a * 60, 's', 'min'], a: a, chain: ['min', 's'], how: a * 60 + ' ÷ 60 = ' + a }; },
      () => { const a = rnd(2, 5); return { q: [a * 24, 'h', 'day'], a: a, chain: ['day', 'h'], how: a * 24 + ' ÷ 24 = ' + a }; },
      () => { const a = rnd(2, 9); return { q: [a * 7, 'day', 'week'], a: a, chain: ['week', 'day'], how: a * 7 + ' ÷ 7 = ' + a }; },
      () => { const a = rnd(1, 3); return { q: [a, 'h', 's'], a: a * 3600, chain: ['h', 'min', 's'], how: a + ' × 60 = ' + a * 60 + ', ' + a * 60 + ' × 60 = ' + a * 3600 }; },
      () => { const a = rnd(2, 3); return { q: [a, 'week', 'h'], a: a * 168, chain: ['week', 'day', 'h'], how: a + ' × 7 = ' + a * 7 + ', ' + a * 7 + ' × 24 = ' + a * 168 }; }
    ];
    task = T[rnd(0, T.length - 1)](); path = false; inp.value = '';
    q(root, 'goal').innerHTML = task.q[0] + ' ' + (task.q[0] === 1 ? L.names : L.plural)[task.q[1]] + ' = ? ' + L.plural[task.q[2]];
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'new') fresh();
    else if (k === 'path') { path = true; draw(); out.className = 'g4-out'; out.innerHTML = L.pathTip(task.chain.map(u => L.names[u]).join(' → ')); }
    else if (k === 'check') {
      const v = num(inp.value);
      if (v === null) { out.className = 'g4-out bad'; out.innerHTML = L.empty; return; }
      const ok = v === task.a; path = true; draw();
      const down = task.chain[0] === task.q[1];
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = ok ? L.yes(down, task.how) : L.no(down);
    }
  });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') q(root, 'check').click(); });
  fresh();
};

/* 1304 Count on: hop from the start time to the end time on a time line to find how long something takes. */
exports.s1304 = function (L, root) {
  const { q, rnd } = window.G4;
  const out = q(root, 'out'), st = q(root, 'stage');
  let S = 0, E = 0, hops = [];
  const two = n => (n < 10 ? '0' : '') + n, tm = v => two(Math.floor(v / 60) % 24) + ':' + two(v % 60);
  const now = () => S + hops.reduce((a, b) => a + b, 0);
  const dur = v => { const h = Math.floor(v / 60), m = v % 60; return (h ? h + ' h' : '') + (h && m ? ' ' : '') + (m || !h ? m + ' min' : ''); };
  function draw() {
    const end = Math.max(E, now()), span = end - S || 1, X = v => 75 + (v - S) / span * 490;
    let g = '<line x1="20" y1="110" x2="625" y2="110" stroke="currentColor" stroke-width="3"/>';
    g += '<line x1="' + X(S) + '" y1="98" x2="' + X(S) + '" y2="122" stroke="#3b82f6" stroke-width="4"/><text x="' + X(S) + '" y="152" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor" font-family="sans-serif">' + tm(S) + '</text>';
    g += '<line x1="' + X(E) + '" y1="94" x2="' + X(E) + '" y2="126" stroke="#22c55e" stroke-width="5"/><text x="' + X(E) + '" y="184" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor" font-family="sans-serif">' + tm(E) + '</text>';
    let at = S;
    hops.forEach((h, i) => {
      const a = X(at), b = X(at + h), top = 104 - Math.min(70, 26 + (b - a) * 0.35);
      g += '<path d="M' + a.toFixed(1) + ' 106 Q' + ((a + b) / 2).toFixed(1) + ' ' + top.toFixed(1) + ' ' + b.toFixed(1) + ' 106" fill="none" stroke="#f59e0b" stroke-width="3"/>';
      if (b - a > 34 || i === hops.length - 1) g += '<text x="' + ((a + b) / 2).toFixed(1) + '" y="' + (top + (b - a > 34 ? 20 : 6)).toFixed(1) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#fcd34d" font-family="sans-serif">+' + dur(h) + '</text>';
      at += h;
    });
    g += '<polygon points="' + (X(now()) - 8) + ',130 ' + (X(now()) + 8) + ',130 ' + X(now()) + ',116" fill="#f97316"/>';
    st.innerHTML = '<svg viewBox="0 0 640 192" role="img" aria-label="' + L.aria + '">' + g + '</svg>';
    q(root, 'live').innerHTML = L.live(tm(now()), dur(now() - S));
  }
  function fresh() {
    S = rnd(6, 15) * 60 + rnd(0, 11) * 5; E = S + rnd(1, 4) * 60 + rnd(1, 11) * 5 - (rnd(0, 1) ? 60 : 0); if (E <= S + 15) E = S + 95;
    hops = [];
    q(root, 'goal').innerHTML = L.goal(tm(S), tm(E));
    out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k, add = { h1: 60, m10: 10, m5: 5, m1: 1 }[k];
    if (k === 'new') return fresh();
    if (k === 'undo') hops.pop();
    if (add && now() < E) hops.push(add);
    draw();
    const n = now();
    if (n === E) { out.className = 'g4-out good'; out.innerHTML = L.yes(tm(S), tm(E), dur(E - S), hops.length); }
    else if (n > E) { out.className = 'g4-out bad'; out.innerHTML = L.over(tm(n), tm(E)); }
    else { out.className = 'g4-out'; out.innerHTML = L.ask; }
  });
  fresh();
};
