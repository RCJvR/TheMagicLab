// Grade 6 Math Magician, Chapter 11 sims (long division). Each is (L, root) => void and may only use window.G4.
const g5 = require('../math-gr5/sims_ch10.js');
const adapt = (fn, pairs) => { let s = fn.toString(); pairs.forEach(([a, b]) => { if (!s.includes(a)) throw new Error('Grade 5 sim changed: ' + a); s = s.split(a).join(b); }); return eval('(' + s + ')'); };

/* 1101 Long division one digit at a time: how many groups fit into the number that is open now? */
exports.s1101 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const task = q(root, 'task'), clue = q(root, 'clue'), log = q(root, 'log'), ask = q(root, 'ask'), inp = q(root, 'g'), out = q(root, 'out');
  let N = 0, d = 12, dg = [], i = 0, cur = 0, ans = '', done = false;
  const show = () => { task.innerHTML = fmt(N) + ' ÷ ' + d + ' = <span style="color:#f59e0b">' + ans + '_'.repeat(dg.length - i - (done ? 1 : 0)) + '</span>'; };
  function step() { ask.innerHTML = L.step(d, fmt(cur), dg.length - 1 - i); inp.value = ''; show(); }
  function fresh() {
    d = rnd(12, 48); const k = rnd(102, Math.min(499, Math.floor(9999 / d) - 1)); N = k * d + (rnd(0, 2) ? rnd(1, d - 1) : 0); if (N > 9999) N = k * d;
    dg = String(N).split('').map(Number); i = 0; cur = dg[0]; while (cur < d) { i++; cur = cur * 10 + dg[i]; }
    ans = ''; done = false; log.innerHTML = ''; inp.disabled = false; inp.style.borderColor = '';
    clue.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(m => '<span style="white-space:nowrap;padding:3px 8px;border:1px solid rgba(148,163,184,.45);border-radius:8px">' + m + ' × ' + d + ' = ' + m * d + '</span>').join('');
    step(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    if (done) return; const g = num(inp.value), w = Math.floor(cur / d); inp.style.borderColor = g === w ? '#22c55e' : '#f43f5e';
    if (g === null) { out.className = 'g4-out bad'; out.innerHTML = L.type; return; }
    if (g !== w) { out.className = 'g4-out bad'; out.innerHTML = g > w ? L.big(g, d, fmt(g * d), fmt(cur)) : L.small(g, d, fmt(cur - g * d)); return; }
    const r = cur - g * d; log.innerHTML += '<li>' + g + ' × ' + d + ' = ' + g * d + '; &nbsp;' + cur + ' − ' + g * d + ' = ' + r + '</li>'; ans += g;
    if (i === dg.length - 1) { done = true; show(); inp.disabled = true; ask.innerHTML = ''; out.className = 'g4-out good'; out.innerHTML = L.good(fmt(N), d, +ans, r, fmt(+ans * d)); return; }
    i++; cur = r * 10 + dg[i]; step(); inp.style.borderColor = ''; inp.focus({ preventScroll: true }); out.className = 'g4-out good'; out.innerHTML = L.next(r, dg[i], cur);
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
// 1102 Clue board with a 3-digit divisor; 1103 Right or wrong: check by multiplying
exports.s1102 = adapt(g5.s1003, [['d = rnd(12, 39); const qq = Math.random() < 0.5 ? rnd(11, 40) : rnd(41, 150);', 'd = rnd(102, 260); const qq = rnd(11, Math.floor(9999 / d) - 1);'], ['if (N < 200) N += d * 10;', '']]);
exports.s1103 = adapt(g5.s1004, [['d = rnd(12, 48); const Q = rnd(21, 199)', 'd = rnd(102, 248); const Q = rnd(12, 39)']]);

/* 1104 What does the remainder mean? Round up, leave it out, or give the remainder itself. */
exports.s1104 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const st = q(root, 'story'), out = q(root, 'out'), iq = q(root, 'q'), ir = q(root, 'r'), ia = q(root, 'a'); let k = 0, N = 0, d = 0, last = -1;
  function fresh() {
    do k = rnd(0, 5); while (k === last); last = k; d = [[14, 22, 35, 60, 65][rnd(0, 4)], [24, 36, 48, 120, 144][rnd(0, 4)], [24, 32, 40, 125, 150][rnd(0, 4)], [35, 45, 115, 125, 140][rnd(0, 4)], [18, 25, 36, 48][rnd(0, 3)], [12, 15, 24, 105, 130][rnd(0, 4)]][k];
    N = d * rnd(8, d > 99 ? 40 : 90) + rnd(1, d - 1); st.innerHTML = L.story(k, fmt(N), d); [iq, ir, ia].forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const Q = Math.floor(N / d), R = N % d, m = ['up', 'down', 'rem'][Math.floor(k / 2)], want = m === 'up' ? Q + 1 : m === 'down' ? Q : R, o1 = num(iq.value) === Q, o2 = num(ir.value) === R, o3 = num(ia.value) === want;
    [[iq, o1], [ir, o2], [ia, o3]].forEach(([i, ok]) => { i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; });
    out.className = 'g4-out ' + (o1 && o2 && o3 ? 'good' : 'bad'); out.innerHTML = !o1 || !o2 ? L.badDiv(fmt(N), d) : !o3 ? L.bad[m] : L.good[m];
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
