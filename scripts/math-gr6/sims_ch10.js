// Grade 6 Math Magician, Chapter 10 sims (multiplication, ratio, rate). Each is (L, root) => void and may only use window.G4.

/* 1001 Multiply in columns: estimate, three part products (units, tens, hundreds) and the total. */
exports.s1001 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const fr = q(root, 'frame'), out = q(root, 'out'); let a = 0, b = 0;
  const parts = () => [b % 10, Math.floor(b / 10) % 10 * 10, Math.floor(b / 100) * 100];
  const box = k => '<input class="g4-input" data-b="' + k + '" inputmode="numeric" aria-label="' + L.lab[k] + '" style="width:128px;text-align:right;font-family:inherit">';
  const line = (s, r, note) => '<div style="display:flex;justify-content:flex-end;align-items:center;gap:6px;min-height:46px"><span style="opacity:.8;font-size:15px;margin-right:auto">' + (note || '') + '</span><span style="font-size:22px">' + s + '</span>' + r + '</div>';
  const rule = '<div style="border-top:3px solid currentColor;margin:2px 0 4px auto;width:150px"></div>';
  function fresh() {
    a = rnd(1012, 5989); b = rnd(1, 9) * 100 + rnd(0, 9) * 10 + rnd(1, 9); const p = parts();
    const big = s => '<span style="font-size:26px;font-weight:800;min-width:128px;padding-right:13px;box-sizing:border-box;text-align:right">' + s + '</span>';
    fr.innerHTML = '<div style="max-width:330px;margin:0 auto">' + line('', box('est'), L.est(fmt(Math.round(a / 1000) * 1000), Math.round(b / 100) * 100)) + '<hr style="border:0;border-top:1px dashed rgba(148,163,184,.5);margin:6px 0">' +
      line('', big(fmt(a))) + line('×', big(b)) + rule + p.map((v, i) => line(i === 2 ? '+' : '', box('p' + i), fmt(a) + ' × ' + v)).join('') + rule + line('', box('tot'), L.lab.tot) + '</div>';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const p = parts(), want = { est: Math.round(a / 1000) * 1000 * Math.round(b / 100) * 100, p0: a * p[0], p1: a * p[1], p2: a * p[2], tot: a * b }; let first = null;
    ['est', 'p0', 'p1', 'p2', 'tot'].forEach(k => { const i = fr.querySelector('[data-b="' + k + '"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && !first) first = k; });
    out.className = 'g4-out ' + (first ? 'bad' : 'good');
    out.innerHTML = !first ? L.good(fmt(a * b), fmt(want.est)) : first[0] === 'p' ? L.badP(fmt(a), p[+first[1]], +first[1]) : L.bad[first];
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1002 Use a friendly number: a x b with b close to a round number. a x b = a x round -/+ a x difference. */
exports.s1002 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const task = q(root, 'task'), out = q(root, 'out'), ir = q(root, 'r'), id = q(root, 'd'), ia = q(root, 'a'); let a = 0, b = 0, s = 1;
  function fresh() {
    const r = [50, 100, 100, 200, 300, 500, 1000][rnd(0, 6)], d = [1, 1, 2, 2, 5][rnd(0, 4)]; s = rnd(0, 2) ? -1 : 1; b = r + s * d; a = rnd(12, 99); if (rnd(0, 1)) a = rnd(101, 499);
    task.textContent = fmt(a) + ' × ' + fmt(b); root.querySelectorAll('[data-a]').forEach(x => { x.textContent = fmt(a); }); q(root, 'op').textContent = s < 0 ? '−' : '+';
    [ir, id, ia].forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask(fmt(b));
  }
  function check() {
    const r = num(ir.value), d = num(id.value), okR = r !== null && d !== null && d > 0 && d < 10 && r % 10 === 0 && r + s * d === b, okA = num(ia.value) === a * b;
    [ir, id].forEach(i => { i.style.borderColor = okR ? '#22c55e' : '#f43f5e'; }); ia.style.borderColor = okA ? '#22c55e' : '#f43f5e';
    out.className = 'g4-out ' + (okR && okA ? 'good' : 'bad');
    out.innerHTML = !okR ? L.badR(fmt(b)) : !okA ? L.badA(fmt(a * r), fmt(a * d), s < 0) : L.good(fmt(a * r) + (s < 0 ? ' − ' : ' + ') + fmt(a * d) + ' = ' + fmt(a * b));
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* Static beads (also used in the sim through L): `groups` groups of a orange and b blue beads. */
exports.beads = function (a, b, groups) {
  let x = 14, g = '';
  for (let k = 0; k < groups; k++) { const x0 = x - 12; for (let i = 0; i < a + b; i++) { g += i < a ? '<circle cx="' + x + '" cy="18" r="10" fill="#f59e0b" stroke="currentColor" stroke-width="1.5"/>' : '<rect x="' + (x - 9) + '" y="9" width="18" height="18" fill="#38bdf8" stroke="currentColor" stroke-width="1.5"/>'; x += 24; } if (groups > 1) g += '<rect x="' + x0 + '" y="3" width="' + (x - x0 - 12) + '" height="30" rx="6" fill="none" stroke="currentColor" stroke-dasharray="4 3"/>'; x += 12; }
  return '<svg viewBox="0 0 ' + (x - 20) + ' 36" style="width:' + (x - 20) * 1.15 + 'px;max-width:100%;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1003 Share in a ratio: find the number of parts, one part and then each share. */
exports.s1003 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const pic = q(root, 'pic'), task = q(root, 'task'), out = q(root, 'out'), I = ['n', 'one', 'a', 'b'].map(k => q(root, k)); let a = 1, b = 2, u = 3;
  const gcd = (x, y) => y ? gcd(y, x % y) : x;
  function fresh() {
    do { a = rnd(1, 7); b = rnd(1, 7); } while (a === b || gcd(a, b) > 1); u = rnd(3, 12); if (rnd(0, 2) === 0) u = rnd(2, 9) * 10;
    task.innerHTML = L.task((a + b) * u, a, b); pic.innerHTML = L.beads(a, b, 1); I.forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask(a, b);
  }
  function check() {
    const want = [a + b, u, a * u, b * u]; let first = -1; I.forEach((i, j) => { const ok = num(i.value) === want[j]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = j; });
    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.good(a * u, b * u, (a + b) * u) : L.bad(first, a, b, (a + b) * u);
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1004 Find one first: the rate for 1, then the total for many. */
exports.s1004 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const story = q(root, 'story'), out = q(root, 'out'), i1 = q(root, 'one'), im = q(root, 'many'); let k = 0, n = 4, r = 9, m = 10, last = -1;
  function fresh() {
    do k = rnd(0, 4); while (k === last); last = k; r = [rnd(6, 45), rnd(12, 25), rnd(6, 11) * 10, rnd(6, 24), rnd(35, 95)][k]; n = rnd(3, k === 2 ? 6 : 12); do m = k === 2 ? rnd(2, 12) : rnd(5, 30); while (m === n);
    story.innerHTML = L.story(k, n, fmt(n * r), m); q(root, 'l1').innerHTML = L.one(k); q(root, 'lm').innerHTML = L.many(k, m);
    [i1, im].forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const v = i => num(i.value.replace(/^\s*R/i, '')), a = v(i1) === r, b = v(im) === r * m; i1.style.borderColor = a ? '#22c55e' : '#f43f5e'; im.style.borderColor = b ? '#22c55e' : '#f43f5e';
    out.className = 'g4-out ' + (a && b ? 'good' : 'bad'); out.innerHTML = a && b ? L.good(m, r, fmt(m * r)) : !a ? L.bad1(fmt(n * r), n) : L.badM(r, m);
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
