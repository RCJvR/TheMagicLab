// Grade 5 Math Magician, Chapter 4 sims (number sentences). Each is (L, root) => void and may only use window.G4.

/* 401 Story to sentence: pick the number sentence that matches the story. */
exports.s401 = function (L, root) {
  const { q, rnd, fmt, shuffle } = window.G4;
  const story = q(root, 'story'), opts = q(root, 'opts'), out = q(root, 'out');
  let right = '', why = '', done = false;
  function fresh() {
    const it = L.items[rnd(0, L.items.length - 1)];
    const b = rnd(it.b[0], it.b[1]), a = it.div ? b * rnd(Math.ceil(it.a[0] / b), Math.floor(it.a[1] / b)) : rnd(it.a[0], it.a[1]);
    const A = fmt(a), B = fmt(b);
    story.textContent = it.t.replace('{a}', A).replace('{b}', B);
    // each item lists its right sentence and two wrong ones as templates
    const fill = s => s.replace(/\{a\}/g, A).replace(/\{b\}/g, B);
    right = fill(it.ok); why = it.why;
    const all = shuffle([right, fill(it.no1), fill(it.no2)]);
    opts.innerHTML = all.map(s => '<button class="g4-btn ghost" data-s="' + s + '" style="font-size:20px">' + s + '</button>').join('');
    done = false; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') return fresh();
    if (t.dataset.s === undefined || done) return;
    const ok = t.dataset.s === right;
    t.setAttribute('aria-pressed', 'true');
    if (ok) done = true;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(right, why) : L.bad(why);
  });
  fresh();
};

/* 402 Trial and improvement: guess the box, see both sides compared, improve the guess. */
exports.s402 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const sent = q(root, 'sent'), inp = q(root, 'box'), svg = q(root, 'svg'), out = q(root, 'out'), log = q(root, 'log');
  let m = 0, c = 0, ans = 0, rhs = 0, tries = 0, op = '+';
  function show(lhs) {
    const max = Math.max(lhs || 0, rhs) * 1.15 || 1, W = v => Math.max(4, v / max * 300);
    svg.innerHTML = '<text x="10" y="34" fill="#e2e8f0" font-size="20">' + L.left + '</text><rect x="90" y="16" height="26" rx="6" width="' + W(lhs || 0) + '" fill="' + (lhs === rhs ? '#22c55e' : '#fbbf24') + '"/>' +
      '<text x="10" y="84" fill="#e2e8f0" font-size="20">' + L.right + '</text><rect x="90" y="66" height="26" rx="6" width="' + W(rhs) + '" fill="#9ed43c"/>' +
      '<text x="' + (96 + W(lhs || 0)) + '" y="36" fill="#fff" font-size="18" font-weight="800">' + (lhs == null ? '?' : fmt(lhs)) + '</text><text x="' + (96 + W(rhs)) + '" y="86" fill="#fff" font-size="18" font-weight="800">' + fmt(rhs) + '</text>';
  }
  function fresh() {
    m = rnd(3, 12); ans = rnd(11, 60); c = rnd(5, 90); op = Math.random() < 0.5 ? '+' : '−';
    if (op === '−' && c >= m * ans) c = rnd(1, m * 10);
    rhs = op === '+' ? m * ans + c : m * ans - c;
    sent.textContent = m + ' × □ ' + op + ' ' + c + ' = ' + fmt(rhs);
    inp.value = ''; tries = 0; log.innerHTML = ''; show(null);
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function tryIt() {
    const g = num(inp.value); if (g === null) return;
    tries++;
    const lhs = op === '+' ? m * g + c : m * g - c;
    show(lhs);
    log.innerHTML += '<li>□ = ' + g + ': ' + m + ' × ' + g + ' ' + op + ' ' + c + ' = ' + fmt(lhs) + (lhs === rhs ? ' ✓' : lhs > rhs ? ' (' + L.big + ')' : ' (' + L.small + ')') + '</li>';
    if (lhs === rhs) { out.className = 'g4-out good'; out.innerHTML = L.good(g, tries); }
    else { out.className = 'g4-out'; out.innerHTML = lhs > rhs ? L.tooBig : L.tooSmall; }
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'try') tryIt(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) tryIt(); });
  fresh();
};

/* 403 Keep it level: a seesaw tilts until both sides of the number sentence are equal. */
exports.s403 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const svg = q(root, 'svg'), inp = q(root, 'box'), out = q(root, 'out'), sent = q(root, 'sent');
  let left = 0, kind = 0, a = 0, b = 0, c = 0, ans = 0;
  const val = x => kind === 0 ? x + c : kind === 1 ? x - c : x * c;
  function draw(x) {
    const r = x == null ? null : val(x);
    const diff = r == null ? 0 : Math.max(-1, Math.min(1, (r - left) / Math.max(left, 1) * 3));
    const ang = diff * 14;
    svg.innerHTML = '<polygon points="200,150 180,186 220,186" fill="#94a3b8"/>' +
      '<g transform="rotate(' + ang + ' 200 150)"><rect x="30" y="144" width="340" height="10" rx="5" fill="#e2e8f0"/>' +
      '<rect x="40" y="96" width="120" height="44" rx="8" fill="rgba(158,212,60,.2)" stroke="#9ed43c" stroke-width="2"/><text x="100" y="125" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">' + fmt(left) + '</text>' +
      '<rect x="240" y="96" width="120" height="44" rx="8" fill="rgba(251,191,36,.16)" stroke="#fbbf24" stroke-width="2"/><text x="300" y="125" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">' + (r == null || r < 0 ? '?' : fmt(r)) + '</text></g>';
  }
  function fresh() {
    kind = rnd(0, 2);
    if (kind === 0) { a = rnd(120, 900); b = rnd(20, 99); c = Math.round(b / 10) * 10 + (Math.random() < 0.5 ? 10 : 0); if (c === b) c += 10; ans = a + b - c; left = a + b; sent.textContent = fmt(a) + ' + ' + b + ' = □ + ' + c; }
    else if (kind === 1) { a = rnd(300, 900); b = rnd(21, 99); c = b + rnd(1, 9); ans = a - b + c; left = a - b; sent.textContent = fmt(a) + ' − ' + b + ' = □ − ' + c; }
    else { c = rnd(2, 9); const f = rnd(2, 5); b = c * f; a = rnd(2, 12); ans = a * f; left = a * b; sent.textContent = a + ' × ' + b + ' = □ × ' + c; }
    inp.value = ''; draw(null); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('input', e => { if (e.target === inp) { const x = num(inp.value); draw(x); } });
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') return fresh();
    if (t.dataset.k !== 'check') return;
    const x = num(inp.value); if (x === null) return;
    const r = val(x);
    out.className = 'g4-out ' + (r === left ? 'good' : 'bad');
    out.innerHTML = r === left ? L.good(fmt(left)) : L.bad(fmt(r), fmt(left), r > left);
  });
  fresh();
};

/* 404 True or false? Statements about the properties of operations. */
exports.s404 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const st = q(root, 'st'), out = q(root, 'out'), sc = q(root, 'score');
  let truth = true, reason = '', done = false, right = 0, tries = 0;
  const MAKERS = [
    () => { const a = rnd(12, 99), b = rnd(12, 99); return [a + ' × ' + b + ' = ' + b + ' × ' + a, true, L.r.comm]; },
    () => { const a = rnd(40, 99), b = rnd(11, 39); return [a + ' − ' + b + ' = ' + b + ' − ' + a, false, L.r.subOrder]; },
    () => { const a = rnd(12, 49), b = rnd(12, 49); return ['(' + a + ' × ' + b + ') + (' + a + ' × 1) = ' + a + ' × ' + (b + 1), true, L.r.dist]; },
    () => { const a = rnd(3, 9), b = rnd(2, 9) * 10, c = rnd(2, 9); return [a + ' × (' + b + ' + ' + c + ') = ' + a + ' × ' + b + ' + ' + c, false, L.r.distBoth]; },
    () => { const a = rnd(100, 999); return [fmt(a) + ' + 0 = ' + fmt(a), true, L.r.zero]; },
    () => { const a = rnd(12, 99); return [a + ' ÷ 1 = 1', false, L.r.one]; },
    () => { const a = rnd(11, 60), b = rnd(11, 60), c = rnd(2, 30); return ['(' + a + ' + ' + b + ') + ' + c + ' = ' + a + ' + (' + b + ' + ' + c + ')', true, L.r.assoc]; },
    () => { const c = 2, b = 4, a = b * c * rnd(2, 9); return ['(' + a + ' ÷ ' + b + ') ÷ ' + c + ' = ' + a + ' ÷ (' + b + ' ÷ ' + c + ')', false, L.r.divGroup]; },
    () => { const a = rnd(11, 40), b = rnd(11, 40); return [(a + 1) + ' × ' + b + ' − ' + a + ' × ' + b + ' = ' + b, true, L.r.oneMore]; },
    () => { const a = rnd(100, 999); return [fmt(a) + ' × 0 = ' + fmt(a), false, L.r.timesZero]; }
  ];
  function fresh() {
    const [s, t, r] = MAKERS[rnd(0, MAKERS.length - 1)]();
    st.textContent = s; truth = t; reason = r; done = false;
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') return fresh();
    if (!t.dataset.v || done) return;
    done = true; tries++;
    const ok = (t.dataset.v === 'true') === truth; if (ok) right++;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = (ok ? L.yes : L.no) + ' ' + (truth ? L.isTrue : L.isFalse) + ' ' + reason;
    sc.textContent = L.score(right, tries);
  });
  fresh();
};
