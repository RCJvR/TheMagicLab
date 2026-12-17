// Grade 6 Math Magician, Chapter 6 sims (time). Each is (L, root) => void and may only use window.G4.
const g5 = require('../math-gr5/sims_ch5.js');
exports.clock = g5.clock;
exports.s601 = g5.s501; // Set the clock

/* 602 Time Changer: change to the smaller unit, or to the bigger unit with a remainder. */
exports.s602 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const task = q(root, 'task'), i1 = q(root, 'a1'), i2 = q(root, 'a2'), u1 = q(root, 'u1'), u2 = q(root, 'u2'), out = q(root, 'out');
  let big = 2, rest = 3, f = 60, up = true, U = ['h', 'min'];
  function fresh() {
    const r = rnd(0, L.units.length - 1); U = L.units[r]; f = U[2]; up = rnd(0, 1) === 1;
    big = rnd(2, f === 60 ? 9 : f === 100 ? 20 : f === 24 ? 6 : 12); rest = rnd(1, f - 1);
    const A = big + ' ' + U[0] + ' ' + rest + ' ' + U[1], B = fmt(big * f + rest) + ' ' + U[1];
    task.innerHTML = up ? B + ' = ?' : A + ' = ?';
    i1.value = i2.value = ''; i1.style.borderColor = i2.style.borderColor = '';
    u1.textContent = up ? U[0] : U[1]; u2.textContent = up ? U[1] : ''; i2.style.display = up ? '' : 'none';
    out.className = 'g4-out'; out.innerHTML = L.ask(U[0], f, U[1]);
  }
  function check() {
    const a = num(i1.value), b = num(i2.value) || 0, T = big * f + rest, ok = up ? a === big && b === rest : a === T;
    [i1, i2].forEach(i => { i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; }); out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    const how = up ? fmt(T) + ' ÷ ' + f + ' = ' + big + ' ' + L.rem + ' ' + rest : big + ' × ' + f + ' + ' + rest + ' = ' + fmt(T);
    out.innerHTML = ok ? L.good + ' ' + how : up ? (a !== null && a * f + b === T ? L.tooMany(f, U[1]) : L.badUp(f, fmt(T))) : L.badDown(big, f, rest);
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 603 Time Jumps: how long between two times, also past midnight; Check shows the jumps on a line. */
exports.s603 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const task = q(root, 'task'), hI = q(root, 'h'), mI = q(root, 'm'), out = q(root, 'out'), svg = q(root, 'svg');
  let a = 0, b = 0;
  const two = n => (n < 10 ? '0' : '') + n, t = v => two(Math.floor(v / 60) % 24) + ':' + two(v % 60);
  function fresh() {
    const night = rnd(0, 2) === 0;
    do { a = night ? rnd(1200, 1420) : rnd(360, 1000); b = a + rnd(75, 560); } while (a % 60 === 0 || b % 60 === 0 || (night && b < 1441) || (!night && b > 1439));
    task.innerHTML = t(a) + ' → ' + t(b) + (b >= 1440 ? '<div style="font-size:16px;font-weight:700">' + L.next + '</div>' : '');
    hI.value = mI.value = ''; svg.innerHTML = ''; svg.parentNode.style.display = 'none'; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function jumps() {
    const up = Math.ceil(a / 60) * 60, last = Math.floor(b / 60) * 60, p = [a, up]; if (last > up) p.push(last); p.push(b);
    const X = i => 34 + i * 332 / (p.length - 1);
    let s = '<line x1="34" y1="66" x2="366" y2="66" stroke="#e2e8f0" stroke-width="3"/>';
    p.forEach((v, i) => {
      s += '<circle cx="' + X(i) + '" cy="66" r="6" fill="#fff"/><text x="' + X(i) + '" y="96" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">' + t(v) + '</text>';
      if (i) { const d = v - p[i - 1], m = (X(i) + X(i - 1)) / 2; s += '<path d="M' + X(i - 1) + ' 58 Q' + m + ' 20 ' + X(i) + ' 58" fill="none" stroke="#9ed43c" stroke-width="3"/><text x="' + m + '" y="28" text-anchor="middle" fill="#d9f99d" font-size="19" font-weight="800">' + (d % 60 ? d + ' min' : d / 60 + ' h') + '</text>'; }
    });
    svg.innerHTML = s; svg.parentNode.style.display = '';
  }
  function check() {
    const d = b - a, ok = (num(hI.value) || 0) * 60 + (num(mI.value) || 0) === d;
    jumps(); out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = (ok ? L.good : L.bad) + (ok ? ' ' + Math.floor(d / 60) + ' h ' + d % 60 + ' min.' : '');
  }
  root.addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; if (x.dataset.k === 'check') check(); else if (x.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 604 World Clock: work out the time (and the day) in another place from the number of hours ahead or behind. */
exports.s604 = function (L, root) {
  const { q, rnd } = window.G4;
  const task = q(root, 'task'), svg = q(root, 'svg'), hI = q(root, 'h'), mI = q(root, 'm'), out = q(root, 'out'), days = q(root, 'days');
  let c = L.cities[0], t = 0, rev = false, day = 1, dayPick = 1, shown = false;
  const two = n => (n < 10 ? '0' : '') + n, T = v => { v = (v + 1440) % 1440; return two(Math.floor(v / 60)) + ':' + two(v % 60); };
  const diff = () => (rev ? -c[1] : c[1]), ans = () => t + diff() * 60, shift = () => Math.floor(ans() / 1440);
  function draw() {
    const n = Math.abs(c[1]), w = 340 / n, east = c[1] > 0, X = i => 30 + i * w;
    let s = '<line x1="30" y1="62" x2="370" y2="62" stroke="#e2e8f0" stroke-width="3"/>';
    for (let i = 0; i <= n; i++) { s += '<circle cx="' + X(i) + '" cy="62" r="' + (i === 0 || i === n ? 9 : 4) + '" fill="' + ((i === 0) === east ? (i === 0 || i === n ? '#f59e0b' : '#fff') : (i === 0 || i === n ? '#38bdf8' : '#fff')) + '"/>'; if (i) s += '<path d="M' + X(i - 1) + ' 54 Q' + (X(i - 1) + w / 2) + ' 28 ' + X(i) + ' 54" fill="none" stroke="#9ed43c" stroke-width="3"/>'; }
    s += '<text x="200" y="24" text-anchor="middle" font-size="19" font-weight="800" fill="#d9f99d">' + L.hops(n) + '</text>';
    const sa = L.sa, l = east ? sa : c[0], r = east ? c[0] : sa, here = rev ? c[0] : sa, lab = nm => nm === here ? T(t) : shown ? T(ans()) : '?';
    s += '<text x="12" y="92" font-size="18" font-weight="800" fill="#fff">' + l + '</text><text x="388" y="92" text-anchor="end" font-size="18" font-weight="800" fill="#fff">' + r + '</text>';
    s += '<text x="12" y="118" font-size="22" font-weight="900" fill="#fff">' + lab(l) + '</text><text x="388" y="118" text-anchor="end" font-size="22" font-weight="900" fill="#fff">' + lab(r) + '</text>';
    s += '<text x="12" y="142" font-size="18" fill="#cbd5e1">← ' + L.west + '</text><text x="388" y="142" text-anchor="end" font-size="18" fill="#cbd5e1">' + L.east + ' →</text>';
    svg.innerHTML = s;
    days.innerHTML = [0, 1, 2].map(i => '<button class="g4-btn' + (i === dayPick ? '' : ' ghost') + '" data-day="' + i + '" aria-pressed="' + (i === dayPick) + '">' + L.days[(day + i + 6) % 7] + '</button>').join('');
  }
  function fresh() {
    c = L.cities[rnd(0, L.cities.length - 1)]; rev = rnd(0, 3) === 0; t = rnd(0, 287) * 5; day = rnd(0, 6); dayPick = 1; shown = false;
    hI.value = mI.value = ''; hI.style.borderColor = mI.style.borderColor = '';
    task.innerHTML = L.task(rev ? c[0] : L.sa, rev ? L.sa : c[0], T(t), L.days[day], c[0], Math.abs(c[1]), c[1] > 0);
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const n = v => (/^\s*\d+\s*$/.test(v) ? +v : null), want = (ans() + 1440) % 1440, okT = n(hI.value) === Math.floor(want / 60) && (n(mI.value) || 0) === want % 60, okD = dayPick - 1 === shift();
    hI.style.borderColor = mI.style.borderColor = okT ? '#22c55e' : '#f43f5e'; if (okT) shown = true; draw();
    const ok = okT && okD; out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(T(want), L.days[(day + shift() + 7) % 7]) : !okT ? L.bad(diff() > 0, Math.abs(diff())) : L.badDay(shift());
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.day) { dayPick = +b.dataset.day; return draw(); }
    if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
