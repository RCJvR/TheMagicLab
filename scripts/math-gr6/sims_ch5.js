// Grade 6 Math Magician, Chapter 5 sims (adding and subtracting fractions). Each is (L, root) => void and may only use window.G4.
const c4 = require('./sims_ch4.js');
Object.assign(exports, { F: c4.F, bar: c4.bar });

/* 501 and 502 Same-size parts: change one fraction to the denominator of the other, then add (L.op '+') or subtract ('−'). */
exports.same = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), c1 = q(root, 'c1'), conv = q(root, 'conv'), ans = q(root, 'ans'), d1 = q(root, 'd1'), d2 = q(root, 'd2'), out = q(root, 'out');
  const add = L.op === '+', A = '#f59e0b', B = '#38bdf8';
  let a = 1, b = 4, c = 3, D = 8, first = true, cut = false, done = false;
  const x = () => a * D / b, tot = () => add ? x() + c : first ? x() - c : c - x();
  function row(y, parts, on, col, U, cross) {
    let g = ''; const w = U / parts, n = Math.max(parts, Math.ceil(on / parts) * parts);
    for (let i = 0; i < n; i++) {
      const X = 10 + i * w, f = i < on ? (typeof col === 'function' ? col(i) : col) : 'rgba(148,163,184,.12)';
      g += '<rect x="' + X.toFixed(2) + '" y="' + y + '" width="' + w.toFixed(2) + '" height="38" fill="' + f + '" stroke="#e2e8f0" stroke-width="' + (parts > 16 ? 1 : 1.8) + '"/>';
      if (cross && i >= on - cross && i < on) g += '<line x1="' + (X + 2).toFixed(1) + '" y1="' + (y + 36) + '" x2="' + (X + w - 2).toFixed(1) + '" y2="' + (y + 2) + '" stroke="#f43f5e" stroke-width="3"/>';
    }
    return g;
  }
  function draw() {
    const U = tot() > D || (add && x() + c > D) ? 190 : 380, p = cut ? [D, x()] : [b, a];
    const r1 = first ? [p[0], p[1]] : [D, c], r2 = first ? [D, c] : [p[0], p[1]], n1 = first ? x() : c, n2 = first ? c : x();
    let g = row(4, r1[0], r1[1], A, U) + row(52, r2[0], r2[1], B, U);
    if (done) g += '<line x1="10" y1="101" x2="390" y2="101" stroke="#e2e8f0" stroke-width="2"/>' + (add ? row(112, D, n1 + n2, i => i < n1 ? A : B, U) : row(112, D, n1, A, U, n2));
    svg.setAttribute('viewBox', '0 0 400 ' + (done ? 156 : 96)); svg.innerHTML = g;
  }
  function fresh() {
    let g = 0;
    do {
      b = rnd(2, 6); const k = rnd(2, b > 4 ? 2 : 4); D = b * k; if (rnd(0, 6) === 0) { b = 10; D = 20; }
      a = rnd(1, b - 1); c = rnd(1, D - 1); first = rnd(0, 1) === 1;
    } while (g++ < 200 && (tot() <= 0 || (add && tot() > D && rnd(0, 2) > 0) || tot() === D));
    cut = done = false; conv.value = ans.value = ''; conv.style.borderColor = ans.style.borderColor = '';
    const f1 = L.F(a, b), f2 = L.F(c, D);
    task.innerHTML = (first ? f1 : f2) + ' ' + L.op + ' ' + (first ? f2 : f1) + ' = ?';
    c1.innerHTML = f1 + ' ='; d1.textContent = d2.textContent = D;
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask(D, b);
  }
  function check() {
    const ok1 = num(conv.value) === x(), ok2 = num(ans.value) === tot();
    conv.style.borderColor = ok1 ? '#22c55e' : '#f43f5e'; ans.style.borderColor = ok2 ? '#22c55e' : '#f43f5e';
    cut = cut || ok1; done = ok1 && ok2; draw(); out.className = 'g4-out ' + (done ? 'good' : 'bad');
    const n1 = first ? x() : c, n2 = first ? c : x();
    out.innerHTML = !ok1 ? L.badConv(b, D, D / b, a) : !ok2 ? L.badAns(n1, n2, D) : L.good(L.F(n1, D), L.F(n2, D), L.F(tot(), D), tot() > D ? L.F(1, tot() - D, D) : '');
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 503 and 504 Mixed numbers: same denominator first, then wholes and parts; make a whole ('+') or break a whole ('−'). */
exports.mixed = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), c1 = q(root, 'c1'), conv = q(root, 'conv'), iw = q(root, 'w'), inn = q(root, 'n'), d1 = q(root, 'd1'), d2 = q(root, 'd2'), out = q(root, 'out');
  const add = L.op === '+';
  let a = 1, b = 4, c = 5, D = 8, w1 = 2, w2 = 1, first = true, cut = false, done = false;
  const x = () => a * D / b, n1 = () => first ? x() : c, n2 = () => first ? c : x();
  const tot = () => add ? (w1 + w2) * D + n1() + n2() : (w1 - w2) * D + n1() - n2();
  function row(y, w, parts, on, col) {
    let g = ''; const pw = 146 / parts;
    for (let i = 0; i < w; i++) g += '<rect x="' + (6 + i * 33) + '" y="' + y + '" width="30" height="36" rx="4" fill="' + col + '" stroke="#e2e8f0" stroke-width="1.5"/><text x="' + (21 + i * 33) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="19" font-weight="900" fill="#111827">1</text>';
    for (let i = 0; i < parts; i++) g += '<rect x="' + (246 + i * pw).toFixed(2) + '" y="' + y + '" width="' + pw.toFixed(2) + '" height="36" fill="' + (i < on ? col : 'rgba(148,163,184,.12)') + '" stroke="#e2e8f0" stroke-width="' + (parts > 12 ? 1 : 1.6) + '"/>';
    return g;
  }
  function draw() {
    const p = cut ? [D, x()] : [b, a], r1 = first ? p : [D, c], r2 = first ? [D, c] : p;
    let g = row(4, w1, r1[0], r1[1], '#f59e0b') + row(48, w2, r2[0], r2[1], '#38bdf8');
    if (done) g += '<line x1="6" y1="93" x2="392" y2="93" stroke="#e2e8f0" stroke-width="2"/>' + row(101, Math.floor(tot() / D), D, tot() % D, '#4ade80');
    svg.setAttribute('viewBox', '0 0 400 ' + (done ? 142 : 88)); svg.innerHTML = g;
  }
  function fresh() {
    let g = 0;
    do {
      b = rnd(2, 5); D = b * rnd(2, b > 3 ? 2 : 4); a = rnd(1, b - 1); c = rnd(1, D - 1); first = rnd(0, 1) === 1;
      w1 = add ? rnd(1, 3) : rnd(3, 6); w2 = add ? rnd(1, 3) : rnd(1, w1 - 2);
    } while (g++ < 200 && (tot() % D === 0 || (rnd(0, 2) > 0 && (add ? n1() + n2() < D : n1() >= n2()))));
    cut = done = false; [conv, iw, inn].forEach(i => { i.value = ''; i.style.borderColor = ''; });
    const A = first ? [a, b] : [c, D], B = first ? [c, D] : [a, b];
    task.innerHTML = L.F(w1, A[0], A[1]) + ' ' + L.op + ' ' + L.F(w2, B[0], B[1]) + ' = ?';
    c1.innerHTML = L.F(a, b) + ' ='; d1.textContent = d2.textContent = D;
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask(D);
  }
  function check() {
    const ok1 = num(conv.value) === x(), W = num(iw.value) || 0, N = num(inn.value) || 0, ok2 = W === Math.floor(tot() / D) && N === tot() % D;
    conv.style.borderColor = ok1 ? '#22c55e' : '#f43f5e'; iw.style.borderColor = inn.style.borderColor = ok2 ? '#22c55e' : '#f43f5e';
    cut = cut || ok1; done = ok1 && ok2; draw(); out.className = 'g4-out ' + (done ? 'good' : 'bad');
    const f = (w, n) => L.F(w, n, D), res = f(Math.floor(tot() / D), tot() % D);
    out.innerHTML = !ok1 ? L.badConv(b, D, D / b, a) : done ? L.good(f(w1, n1()), f(w2, n2()), res)
      : W * D + N === tot() ? L.regroup(D) : add ? L.badAdd(w1 + w2, L.F(n1() + n2(), D), n1() + n2() > D ? L.F(1, n1() + n2() - D, D) : '')
      : n1() < n2() ? L.broke(f(w1, n1()), L.F(w1 - 1, n1() + D, D)) : L.badSub(w1 + ' − ' + w2, n1() + ' − ' + n2());
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
