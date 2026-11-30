// Grade 5 Math Magician, Chapter 5 sims (time). Each is (L, root) => void and may only use window.G4.

/* Static analogue clock (also used by gen_ch5.js for question figures). */
exports.clock = function (h, m, size, label) {
  const c = 150, R = 130, ang = (v, max) => (v / max) * 2 * Math.PI - Math.PI / 2;
  let s = '<circle cx="150" cy="150" r="138" fill="none" stroke="currentColor" stroke-width="5"/>';
  for (let i = 0; i < 60; i++) { const a = ang(i, 60), r1 = i % 5 ? 122 : 112; s += '<line x1="' + (c + r1 * Math.cos(a)).toFixed(1) + '" y1="' + (c + r1 * Math.sin(a)).toFixed(1) + '" x2="' + (c + R * Math.cos(a)).toFixed(1) + '" y2="' + (c + R * Math.sin(a)).toFixed(1) + '" stroke="currentColor" stroke-width="' + (i % 5 ? 1.5 : 4) + '"/>'; }
  for (let n = 1; n <= 12; n++) { const a = ang(n, 12); s += '<text x="' + (c + 92 * Math.cos(a)).toFixed(1) + '" y="' + (c + 92 * Math.sin(a) + 11).toFixed(1) + '" text-anchor="middle" font-size="32" font-weight="800" fill="currentColor">' + n + '</text>'; }
  const ha = ang((h % 12) + m / 60, 12), ma = ang(m, 60);
  s += '<line x1="150" y1="150" x2="' + (c + 62 * Math.cos(ha)).toFixed(1) + '" y2="' + (c + 62 * Math.sin(ha)).toFixed(1) + '" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>';
  s += '<line x1="150" y1="150" x2="' + (c + 100 * Math.cos(ma)).toFixed(1) + '" y2="' + (c + 100 * Math.sin(ma)).toFixed(1) + '" stroke="#9ed43c" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="150" r="8" fill="currentColor"/>';
  return '<svg viewBox="0 0 300 300" style="width:' + (size || 200) + 'px;max-width:100%;display:block;margin:8px 0" role="img" aria-label="' + (label || 'clock') + '">' + s + '</svg>';
};

/* 501 Set the clock: move the hands (and choose morning or afternoon) to show the time given. */
exports.s501 = function (L, root) {
  const { q, rnd } = window.G4;
  const face = q(root, 'face'), tgt = q(root, 'target'), out = q(root, 'out'), read = q(root, 'read'), ap = q(root, 'ap');
  let t = 0, want = 0, mode24 = true;
  const two = n => (n < 10 ? '0' : '') + n;
  const t24 = v => two(Math.floor(v / 60)) + ':' + two(v % 60);
  const t12 = v => { const h = Math.floor(v / 60), m = v % 60; return ((h + 11) % 12 + 1) + ':' + two(m) + ' ' + (h < 12 ? L.am : L.pm); };
  function hand(len, a, w, col) { return '<line x1="150" y1="150" x2="' + (150 + len * Math.cos(a)).toFixed(1) + '" y2="' + (150 + len * Math.sin(a)).toFixed(1) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
  function draw() {
    const h = Math.floor(t / 60), m = t % 60, A = (v, mx) => v / mx * 2 * Math.PI - Math.PI / 2;
    let s = '<circle cx="150" cy="150" r="138" fill="#0d1016" stroke="#e2e8f0" stroke-width="5"/>';
    for (let i = 0; i < 60; i++) { const a = A(i, 60), r1 = i % 5 ? 122 : 112; s += '<line x1="' + (150 + r1 * Math.cos(a)).toFixed(1) + '" y1="' + (150 + r1 * Math.sin(a)).toFixed(1) + '" x2="' + (150 + 130 * Math.cos(a)).toFixed(1) + '" y2="' + (150 + 130 * Math.sin(a)).toFixed(1) + '" stroke="#e2e8f0" stroke-width="' + (i % 5 ? 1.5 : 4) + '"/>'; }
    for (let n = 1; n <= 12; n++) { const a = A(n, 12); s += '<text x="' + (150 + 92 * Math.cos(a)).toFixed(1) + '" y="' + (150 + 92 * Math.sin(a) + 11).toFixed(1) + '" text-anchor="middle" font-size="32" font-weight="800" fill="#fff">' + n + '</text>'; }
    s += hand(62, A((h % 12) + m / 60, 12), 10, '#fff') + hand(100, A(m, 60), 6, '#9ed43c') + '<circle cx="150" cy="150" r="8" fill="#fff"/>';
    face.innerHTML = s;
    ap.textContent = h < 12 ? L.am : L.pm;
    read.textContent = mode24 ? L.yours + ' ' + t12(t) : '';
  }
  function fresh() {
    want = rnd(0, 287) * 5; mode24 = Math.random() < 0.6; t = 12 * 60;
    tgt.textContent = mode24 ? t24(want) : t12(want);
    out.className = 'g4-out'; out.innerHTML = mode24 ? L.ask24 : L.ask12; draw();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) { t = (t + +b.dataset.d + 1440) % 1440; draw(); return; }
    if (b.dataset.k === 'ap') { t = (t + 720) % 1440; draw(); return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k === 'check') {
      const ok = t === want;
      out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = ok ? L.good(t24(want), t12(want)) : (t % 720 === want % 720 ? L.half : L.bad(t12(t), t24(want), t12(want)));
    }
  });
  fresh();
};

/* 502 Calendar detective: answer questions by tapping a date or a weekday on a real month. */
exports.s502 = function (L, root) {
  const { q, rnd } = window.G4;
  const grid = q(root, 'grid'), ask = q(root, 'ask'), out = q(root, 'out');
  let y = 2027, mo = 0, first = 0, days = 31, kind = 0, want = 0;
  function build() {
    const head = L.short.map((d, i) => '<th><button class="g4-btn ghost" data-w="' + i + '" style="padding:4px 6px;font-size:14px;min-width:0;width:100%">' + d + '</button></th>').join('');
    let cells = '', row = '';
    for (let i = 0; i < first; i++) row += '<td></td>';
    for (let d = 1; d <= days; d++) {
      row += '<td><button class="g4-btn ghost" data-d="' + d + '" style="padding:6px 0;font-size:17px;width:100%;min-width:0">' + d + '</button></td>';
      if ((first + d) % 7 === 0) { cells += '<tr>' + row + '</tr>'; row = ''; }
    }
    if (row) cells += '<tr>' + row + '</tr>';
    grid.innerHTML = '<p style="font-size:20px;font-weight:800;margin:0 0 6px;text-align:center">' + L.months[mo] + ' ' + y + '</p><table style="width:100%;max-width:420px;margin:0 auto;table-layout:fixed;border-spacing:3px"><tr>' + head + '</tr>' + cells + '</table>';
  }
  const dow = d => (first + d - 1) % 7;
  function fresh() {
    y = rnd(2026, 2028); mo = rnd(0, 11);
    first = (new Date(y, mo, 1).getDay() + 6) % 7; days = new Date(y, mo + 1, 0).getDate();
    build(); kind = rnd(0, 2);
    if (kind === 0) { const d = rnd(1, days); want = dow(d); ask.innerHTML = L.qDay(d, L.months[mo]); }
    else if (kind === 1) { const d = rnd(1, days - 15), w = rnd(1, 2), x = rnd(0, 6); want = d + w * 7 + x; if (want > days) { want = d + 7; ask.innerHTML = L.qAfter(d, 1, 0); } else ask.innerHTML = L.qAfter(d, w, x); }
    else { const wd = rnd(0, 6), n = rnd(1, 4); want = ((wd - first + 7) % 7) + 1 + (n - 1) * 7; ask.innerHTML = L.qNth(L.ord[n - 1], L.days[wd]); }
    out.className = 'g4-out'; out.innerHTML = kind === 0 ? L.tapDay : L.tapDate;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (kind === 0 && b.dataset.w) {
      const ok = +b.dataset.w === want;
      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.goodDay(L.days[want]) : L.badDay;
    } else if (kind > 0 && b.dataset.d) {
      const ok = +b.dataset.d === want;
      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.goodDate(want, L.days[dow(want)]) : L.badDate(kind);
    }
  });
  fresh();
};

/* 503 How long? Work out the time between two times; the timeline then shows the jumps. */
exports.s503 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const task = q(root, 'task'), hI = q(root, 'h'), mI = q(root, 'm'), out = q(root, 'out'), svg = q(root, 'svg');
  let a = 0, b = 0;
  const two = n => (n < 10 ? '0' : '') + n, t = v => two(Math.floor(v / 60) % 24) + ':' + two(v % 60);
  function fresh() {
    a = rnd(72, 240) * 5; b = a + rnd(5, 60) * 5; if (b % 60 === 0) b += 5;
    task.textContent = t(a) + ' → ' + t(b);
    hI.value = ''; mI.value = ''; svg.innerHTML = ''; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function jumps() {
    const up = Math.ceil(a / 60) * 60, last = Math.floor(b / 60) * 60, X = v => 20 + (v - a) / (b - a) * 360;
    const pts = [a]; if (up > a && up < b) pts.push(up); if (last > up && last < b) pts.push(last); pts.push(b);
    let s = '<line x1="20" y1="70" x2="380" y2="70" stroke="#e2e8f0" stroke-width="3"/>';
    pts.forEach((p, i) => {
      s += '<line x1="' + X(p) + '" y1="60" x2="' + X(p) + '" y2="80" stroke="#e2e8f0" stroke-width="3"/><text x="' + X(p) + '" y="104" text-anchor="' + (i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle') + '" fill="#fff" font-size="17" font-weight="700">' + t(p) + '</text>';
      if (i) { const d = p - pts[i - 1], mid = (X(p) + X(pts[i - 1])) / 2; s += '<path d="M' + X(pts[i - 1]) + ' 58 Q' + mid + ' 18 ' + X(p) + ' 58" fill="none" stroke="#9ed43c" stroke-width="3"/><text x="' + mid + '" y="30" text-anchor="middle" fill="#d9f99d" font-size="17" font-weight="800">' + (d % 60 ? d + ' min' : d / 60 + ' h') + '</text>'; }
    });
    svg.innerHTML = s;
  }
  function check() {
    const h = num(hI.value) || 0, m = num(mI.value) || 0, d = b - a, ok = h * 60 + m === d;
    jumps();
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = (ok ? L.good : L.bad) + ' ' + L.res(Math.floor(d / 60), d % 60, d);
  }
  root.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return;
    if (x.dataset.k === 'check') check(); else if (x.dataset.k === 'new') fresh();
  });
  fresh();
};

/* 504 Time converter: change a time to the smaller unit. */
exports.s504 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');
  let ans = 0, how = '';
  const GEN = [
    () => { const h = rnd(2, 9), m = rnd(1, 59); return [h + ' h ' + m + ' min', L.u.min, h * 60 + m, h + ' × 60 + ' + m]; },
    () => { const m = rnd(2, 9), s = rnd(1, 59); return [m + ' min ' + s + ' s', L.u.s, m * 60 + s, m + ' × 60 + ' + s]; },
    () => { const w = rnd(2, 9), d = rnd(1, 6); return [w + ' ' + L.u.wk + ' ' + d + ' ' + L.u.day, L.u.day, w * 7 + d, w + ' × 7 + ' + d]; },
    () => { const d = rnd(2, 7); return [d + ' ' + L.u.day, L.u.h, d * 24, d + ' × 24']; },
    () => { const y = rnd(2, 9), m = rnd(1, 11); return [y + ' ' + L.u.yr + ' ' + m + ' ' + L.u.mo, L.u.mo, y * 12 + m, y + ' × 12 + ' + m]; },
    () => { const d = rnd(2, 9); return [d + ' ' + L.u.dec, L.u.yr, d * 10, d + ' × 10']; }
  ];
  function fresh() {
    const [from, to, a, h] = GEN[rnd(0, GEN.length - 1)]();
    ans = a; how = h; task.textContent = from + ' = ? ' + to;
    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const v = num(inp.value); if (v === null) return;
    out.className = 'g4-out ' + (v === ans ? 'good' : 'bad');
    out.innerHTML = (v === ans ? L.good : L.bad) + ' ' + how + ' = <b>' + fmt(ans) + '</b>';
  }
  root.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return;
    if (x.dataset.k === 'check') check(); else if (x.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};
