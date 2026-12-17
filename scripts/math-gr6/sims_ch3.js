// Grade 6 Math Magician, Chapter 3 sims (addition and subtraction). Each is (L, root) => void and may only use window.G4.
// col and s303 are the Grade 5 Chapter 2 sims with 6-digit numbers.

/* 301 / 302 Column calculator: type the answer digits from right to left; a wrong column explains the carry or exchange. */
exports.col = function (L, root) {
  const { q, rnd } = window.G4;
  const grid = q(root, 'grid'), out = q(root, 'out');
  const add = L.op === '+';
  let a = 0, b = 0, ans = 0, n = 6;
  function fresh() {
    if (add) { a = rnd(100000, 849999); b = Math.random() < 0.6 ? rnd(100000, 999999 - a) : rnd(10000, 99999); }
    else { a = rnd(200000, 999999); if (Math.random() < 0.5) a = Math.floor(a / 10000) * 10000 + rnd(0, 9) * 10; b = rnd(10000, a - 10000); }
    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);
    const row = (v, lab) => '<tr><td style="padding:0 6px;font-size:24px;text-align:right">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style="width:34px;text-align:center">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';
    grid.innerHTML = '<table style="border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff">' +
      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style="font-size:12px;font-family:inherit;opacity:.6;font-weight:600">' + c + '</th>').join('') + '</tr>' +
      row(a, '') + row(b, add ? '+' : '−') +
      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style="border-top:3px solid #e2e8f0;padding-top:6px"><input class="g4-input" data-i="' + i + '" inputmode="numeric" maxlength="1" aria-label="' + L.digit + ' ' + L.cols[6 - n + i] + '" style="width:34px;padding:4px 0;text-align:center;font-size:24px"></td>').join('') + '</tr></table>';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const want = String(ans).padStart(n, ' ');
    const ins = [...grid.querySelectorAll('input')];
    let bad = -1;
    for (let i = n - 1; i >= 0; i--) {
      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];
      const ok = v === w || (w === '' && v === '0');
      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';
      if (!ok && bad < 0) bad = i;
    }
    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }
    // explain the first wrong column from the right
    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);
    let carry = 0;
    for (let i = n - 1; i >= 0; i--) {
      if (add) {
        const s = da[i] + db[i] + carry;
        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }
        carry = s >= 10 ? 1 : 0;
      } else {
        const top = da[i] - carry, ex = top < db[i];
        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }
        carry = ex ? 1 : 0;
      }
    }
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('input', e => {
    if (!e.target.matches('input[data-i]')) return;
    const i = +e.target.dataset.i;
    if (e.target.value && i > 0) grid.querySelector('[data-i="' + (i - 1) + '"]').focus();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 303 Does it make sense? Estimate to judge a claimed answer, then see the inverse check. */
exports.s303 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const task = q(root, 'task'), out = q(root, 'out'), sc = q(root, 'score');
  let a = 0, b = 0, add = true, real = 0, shown = 0, done = false, right = 0, tries = 0;
  const r1000 = v => Math.round(v / 1000) * 1000;
  function fresh() {
    add = Math.random() < 0.5; a = rnd(120000, 890000); b = rnd(20000, add ? 99999 : a - 20000);
    if (!add && b > 600000) b = rnd(20000, 400000);
    real = add ? a + b : a - b;
    const k = rnd(0, 3);
    shown = k === 0 ? real + (Math.random() < 0.5 ? 100000 : -100000) : k === 1 ? real + (add ? -1 : 1) * 2 * b : real;
    if (shown <= 0) shown = real;
    done = false;
    task.innerHTML = fmt(a) + ' ' + (add ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(shown);
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'new') return fresh();
    if (!t.dataset.v || done) return;
    done = true; tries++;
    const ok = shown === real, said = t.dataset.v === 'yes', est = add ? r1000(a) + r1000(b) : r1000(a) - r1000(b);
    const good = said === ok; if (good) right++;
    const check = add ? fmt(real) + ' − ' + fmt(b) + ' = ' + fmt(a) : fmt(real) + ' + ' + fmt(b) + ' = ' + fmt(a);
    out.className = 'g4-out ' + (good ? 'good' : 'bad');
    out.innerHTML = L.res(good, ok, fmt(r1000(a)) + ' ' + (add ? '+' : '−') + ' ' + fmt(r1000(b)) + ' = ' + fmt(est), fmt(real), check);
    sc.textContent = L.score(right, tries);
  });
  fresh();
};

/* 304 Bar model: a story with a bar picture; work out the missing part. Two-step stories show both bars. */
exports.s304 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const story = q(root, 'story'), svg = q(root, 'svg'), inp = q(root, 'ans'), out = q(root, 'out');
  let ans = 0, steps = [], kind = -1;
  const bar = (x, y, w, t, col) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="4" fill="' + col + '" stroke="#e2e8f0" stroke-width="2"/><text x="' + (x + w / 2) + '" y="' + (y + 29) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">' + t + '</text>';
  const A = 'rgba(245,158,11,.45)', B = 'rgba(56,189,248,.35)', C = 'rgba(148,163,184,.2)', D = 'rgba(158,212,60,.3)';
  const lab = (x, y, t) => '<text x="' + x + '" y="' + y + '" font-size="18" fill="#e2e8f0">' + t + '</text>';
  const brace = (y, t) => '<path d="M6 ' + (y + 12) + ' V' + y + ' H394 V' + (y + 12) + '" fill="none" stroke="#e2e8f0" stroke-width="2"/><text x="200" y="' + (y - 7) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">' + t + '</text>';
  function fresh() {
    let k; do k = rnd(0, 4); while (k === kind); kind = k;
    const p = rnd(110000, 480000), r = rnd(60000, 190000), s = rnd(21000, 99000); let g = '', v = [];
    if (k === 0) { v = [p, r, p + r]; ans = p + r; g = brace(28, '?') + bar(6, 44, 240, fmt(p), A) + bar(246, 44, 148, fmt(r), B); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(ans)]; }
    else if (k === 1) { const t = p + r; v = [t, r]; ans = p; g = brace(28, fmt(t)) + bar(6, 44, 240, '?', C) + bar(246, 44, 148, fmt(r), B); steps = [fmt(t) + ' − ' + fmt(r) + ' = ' + fmt(ans)]; }
    else if (k === 2) { v = [p, r]; ans = p + r; g = lab(6, 18, L.a) + bar(6, 26, 240, fmt(p), A) + lab(6, 92, L.b) + bar(6, 100, 240, fmt(p), C) + bar(246, 100, 148, '+ ' + fmt(r), B); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(ans)]; }
    else if (k === 3) { const t = p + r + s; v = [t, p, r]; ans = s; g = brace(28, fmt(t)) + bar(6, 44, 160, fmt(p), A) + bar(166, 44, 130, fmt(r), B) + bar(296, 44, 98, '?', C); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(p + r), fmt(t) + ' − ' + fmt(p + r) + ' = ' + fmt(ans)]; }
    else { v = [p, s]; ans = p + p - s; g = brace(28, '?') + bar(6, 44, 180, fmt(p), A) + bar(186, 44, 208, fmt(p) + ' − ' + fmt(s), D); steps = [fmt(p) + ' − ' + fmt(s) + ' = ' + fmt(p - s), fmt(p) + ' + ' + fmt(p - s) + ' = ' + fmt(ans)]; }
    story.innerHTML = L.st[k].replace('{0}', fmt(v[0])).replace('{1}', fmt(v[1])).replace('{2}', fmt(v[2] || 0));
    svg.setAttribute('viewBox', '0 0 400 ' + (k === 2 ? 152 : 96)); svg.innerHTML = g; inp.value = '';
    out.className = 'g4-out'; out.innerHTML = L.ask(steps.length);
  }
  function check() {
    const v = num(inp.value); if (v === null) return;
    const ok = v === ans; out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good + '<br>' + steps.join('<br>') : L.hint[kind] + (steps.length === 2 && steps[0].endsWith('= ' + fmt(v)) ? ' ' + L.half : '');
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};
