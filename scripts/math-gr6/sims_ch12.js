// Grade 6 Math Magician, Chapter 12 sims (decimal fractions). Each is (L, root) => void and may only use window.G4.
// Every decimal is kept as a whole number of hundredths, so there are no rounding errors. L.d(h) writes it with a decimal comma.

/* Hundredths → text: 35 → 0,35; 40 → 0,4; 200 → 2. Passed to the sims through L. */
exports.d = h => { const s = String(Math.floor(h / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; };
/* Typed decimal → hundredths (comma or point), or null. 0,012 gives 1.2, which is never equal to a whole number of hundredths. */
exports.rd = s => { s = String(s).replace(/[\s R]/g, '').replace(',', '.'); return /^(\d+\.?\d*|\.\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };

/* Static decimal number line from a to b (hundredths): big marks with labels every `big`, small marks every `small`; pts = [[value, label]] shown as arrows. */
exports.dline = function (a, b, big, small, pts, w) {
  const X = v => 24 + (v - a) / (b - a) * 352, lab = h => { const r = h % 100; return Math.floor(h / 100) + (r ? ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : ''); }; let g = '<line x1="14" y1="52" x2="386" y2="52" stroke="currentColor" stroke-width="3"/>';
  for (let v = a; v <= b; v += small) { const B = (v - a) % big === 0; g += '<line x1="' + X(v).toFixed(1) + '" y1="' + (B ? 42 : 46) + '" x2="' + X(v).toFixed(1) + '" y2="' + (B ? 62 : 58) + '" stroke="currentColor" stroke-width="' + (B ? 3 : 1.5) + '"/>'; if (B) g += '<text x="' + X(v).toFixed(1) + '" y="82" font-size="17" font-weight="700" text-anchor="middle" fill="currentColor">' + lab(v) + '</text>'; }
  (pts || []).forEach(([v, t]) => { g += '<path d="M' + X(v).toFixed(1) + ' 48 l-6 -13 h12 z" fill="#f59e0b"/><text x="' + X(v).toFixed(1) + '" y="28" font-size="18" font-weight="800" text-anchor="middle" fill="currentColor">' + t + '</text>'; });
  return '<svg viewBox="0 0 400 90" style="width:100%;max-width:' + (w || 460) + 'px;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1201 Shade the decimal: tenths are columns, hundredths are small squares. */
exports.s1201 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), goal = q(root, 'goal'), live = q(root, 'live'), out = q(root, 'out'); let n = 0, t = 30, last = -1;
  function draw() {
    let g = ''; for (let i = 0; i < 100; i++) g += '<rect x="' + (2 + Math.floor(i / 10) * 24) + '" y="' + (2 + (i % 10) * 24) + '" width="24" height="24" fill="' + (i < n ? (i < Math.floor(n / 10) * 10 ? '#f59e0b' : '#38bdf8') : 'rgba(148,163,184,.12)') + '" stroke="#e2e8f0" stroke-width="1"/>';
    svg.innerHTML = g; live.innerHTML = L.live(Math.floor(n / 10), n % 10);
  }
  function fresh() {
    let k; do k = rnd(0, 3); while (k === last); last = k; t = k === 0 ? rnd(1, 9) : k === 1 ? rnd(1, 9) * 10 : rnd(1, 9) * 10 + rnd(1, 9);
    n = 0; goal.innerHTML = L.goal(L.d(t)); draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) { const v = n + +b.dataset.d; if (v >= 0 && v <= 100) { n = v; draw(); } return; }
    if (b.dataset.k === 'new') return fresh(); if (b.dataset.k !== 'check') return;
    const ok = n === t, swap = t % 10 * 10 + Math.floor(t / 10); out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(L.d(t), Math.floor(t / 10), t % 10, t) : n === swap ? L.swap : L.bad(Math.floor(t / 10), t % 10);
  });
  fresh();
};

/* 1202 Smallest first: tap four decimals in order; then they go onto a number line. */
exports.s1202 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const cards = q(root, 'cards'), line = q(root, 'line'), out = q(root, 'out'); let V = [], S = [], done = 0;
  const two = h => Math.floor(h / 100) + ',' + String(h % 100).padStart(2, '0');
  function fresh() {
    let s; do { const a = rnd(4, 9), b = rnd(4, 9), w = [0, 0, rnd(1, 9) * 100][rnd(0, 2)]; s = new Set([w + a * 10, w + a * 10 + b, w + a, w + b * 10 + a, w + b * 10].sort(() => Math.random() - 0.5).slice(0, 4)); } while (s.size < 4);
    V = shuffle([...s]); S = [...s].sort((x, y) => x - y); done = 0; line.innerHTML = '';
    cards.innerHTML = V.map(v => '<button class="g4-btn ghost" data-v="' + v + '" style="font-size:24px;min-width:76px">' + L.d(v) + '</button>').join(''); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'new') return fresh(); if (!b.dataset.v || b.disabled) return;
    const v = +b.dataset.v; if (v !== S[done]) { out.className = 'g4-out bad'; out.innerHTML = L.bad(two(v), two(S[done])); return; }
    done++; b.disabled = true; b.style.opacity = 1; b.style.borderColor = '#22c55e'; b.innerHTML = L.d(v) + ' <small>(' + done + ')</small>';
    if (done < 4) { out.className = 'g4-out'; out.innerHTML = L.next; return; }
    const w = Math.floor(S[0] / 100) * 100; line.innerHTML = L.dline(w, w + 100, 50, 10, S.map((x, i) => [x, i + 1])); out.className = 'g4-out good'; out.innerHTML = L.good(S.map(L.d).join(' &lt; '));
  });
  fresh();
};

/* 1203 Decimal chain: keep adding or subtracting the same decimal. */
exports.s1203 = function (L, root) {
  const { q, rnd } = window.G4;
  const row = q(root, 'row'), out = q(root, 'out'); let seq = [], step = 3, sg = 1;
  function fresh() {
    step = [2, 3, 4, 5, 10, 20, 25, 30, 50][rnd(0, 8)]; sg = rnd(0, 2) ? 1 : -1; const k = rnd(step < 10 ? 1 : 0, 9), a = step < 10 ? rnd(0, 4) * 100 + rnd(8, 9) * 10 + (rnd(0, 1) ? 0 : rnd(1, 9)) - (rnd(0, 1) ? rnd(1, 7) * 10 : 0) : rnd(0, 3) * 100 + k * 10;
    const s = sg > 0 ? a : a + 5 * step; seq = [0, 1, 2, 3, 4, 5].map(i => s + sg * step * i);
    row.innerHTML = seq.map((v, i) => i < 2 ? '<span class="g4-big" style="font-size:24px">' + L.d(v) + '</span>' : '<input class="g4-input" data-i="' + i + '" inputmode="decimal" aria-label="' + L.box + '" style="width:74px;padding:8px 4px;text-align:center">').join('<span style="font-size:15px;opacity:.8;white-space:nowrap">' + (sg > 0 ? '+' : '−') + L.d(step) + '</span>');
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    let first = -1; row.querySelectorAll('input').forEach(i => { const j = +i.dataset.i, ok = L.rd(i.value) === seq[j]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = j; });
    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.good : L.bad(seq[first - 1], step, sg, L.d(seq[first - 1]), L.d(step));
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1204 Decimal columns: add or subtract; the hundredths digit of one number can be missing, so a 0 must be imagined. */
exports.s1204 = function (L, root) {
  const { q, rnd } = window.G4;
  const task = q(root, 'task'), grid = q(root, 'grid'), out = q(root, 'out'); let a = 0, b = 0, ans = 0, n = 4, add = true;
  const str = v => String(v).padStart(3, '0').padStart(n, ' ');
  function fresh() {
    add = !!rnd(0, 1); a = rnd(250, 8999); b = rnd(101, add ? 9999 - a : a - 5); const z = rnd(0, 2); if (z === 0) a = Math.ceil(a / 10) * 10; if (z === 1) b = Math.floor(b / 10) * 10; if (b < 100) b = 100; if (!add && b >= a) a = b + 35;
    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);
    const dot = '<span style="position:absolute;right:-5px;bottom:2px">,</span>', cell = (c, i) => '<td style="width:40px;text-align:center;position:relative">' + c + (i === n - 3 ? dot : '') + '</td>';
    const row = (v, s) => '<tr><td style="padding:0 8px">' + s + '</td>' + str(v).split('').map((c, i) => cell(c === ' ' || (i === n - 1 && c === '0') ? '' : c, i)).join('') + '</tr>';
    task.innerHTML = L.d(a) + (add ? ' + ' : ' − ') + L.d(b);
    grid.innerHTML = '<table style="border-collapse:collapse;font-size:28px;font-weight:700;margin:0 auto;font-variant-numeric:tabular-nums"><tr><td></td>' + L.cols.slice(4 - n).map(c => '<th style="font-size:15px;opacity:.8">' + c + '</th>').join('') + '</tr>' + row(a, '') + row(b, add ? '+' : '−') +
      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style="border-top:3px solid currentColor;padding:6px 3px 0;position:relative"><input class="g4-input" data-i="' + i + '" inputmode="numeric" maxlength="1" aria-label="' + L.names[4 - n + i] + '" style="width:36px;padding:5px 0;text-align:center;font-size:24px">' + (i === n - 3 ? dot : '') + '</td>').join('') + '</tr></table>';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const want = str(ans), ins = [...grid.querySelectorAll('input')]; let bad = -1;
    for (let i = n - 1; i >= 0; i--) { const v = ins[i].value.trim(), w = want[i].trim(), ok = v === w || (!w && v === '0'); ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; }
    out.className = 'g4-out ' + (bad < 0 ? 'good' : 'bad'); if (bad < 0) { out.innerHTML = L.good(L.d(a) + (add ? ' + ' : ' − ') + L.d(b) + ' = ' + L.d(ans)); return; }
    const A = String(a).padStart(n, '0').split('').map(Number), B = String(b).padStart(n, '0').split('').map(Number); let c = 0;
    for (let i = n - 1; i >= bad; i--) { const s = add ? A[i] + B[i] + c : A[i] - c - B[i]; if (i === bad) { out.innerHTML = L.why(L.names[4 - n + i], add, A[i], B[i], c, add ? s : s < 0 ? s + 10 : s, !add && s < 0); return; } c = add ? (s > 9 ? 1 : 0) : s < 0 ? 1 : 0; }
  }
  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });
  root.addEventListener('input', e => { const i = +e.target.dataset.i; if (e.target.matches('input[data-i]') && e.target.value && i > 0) grid.querySelector('[data-i="' + (i - 1) + '"]').focus(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1205 Slide the digits: move the digits in the place value table, then write the new number. */
exports.s1205 = function (L, root) {
  const { q, rnd } = window.G4;
  const task = q(root, 'task'), tb = q(root, 'tb'), out = q(root, 'out'), inp = q(root, 'a'); let h = 0, k = 1, off = 0; // k: places to the left (− is to the right)
  function draw() {
    const m = new Map(); let s = String(h).padStart(3, '0'), z = s.match(/0*$/)[0].length; const top = s.length - 3; // digit i of s stands at place top − i (0 = units)
    s.split('').forEach((c, i) => { const p = top - i; if (i < s.length - z && !(h < 100 && p >= 0 && c === '0')) m.set(p + off, c); });
    if (m.size) { const P = [...m.keys()], hi = Math.max(...P), lo = Math.min(...P); for (let p = hi; p >= 0; p--) if (!m.has(p)) m.set(p, '<span style="opacity:.55">0</span>'); for (let p = 0; p >= lo; p--) if (!m.has(p)) m.set(p, '<span style="opacity:.55">0</span>'); }
    tb.innerHTML = '<table style="border-collapse:collapse;margin:8px auto;font-size:26px;font-weight:800"><tr>' + L.cols.map((c, i) => '<th style="font-size:14px;padding:3px 0;border:1px solid rgba(148,163,184,.5)' + (i === 3 ? ';border-right:4px solid #f59e0b' : '') + '">' + c + '</th>').join('') + '</tr><tr>' + [3, 2, 1, 0, -1, -2].map(p => '<td style="width:44px;height:46px;text-align:center;border:1px solid rgba(148,163,184,.5)' + (p === 0 ? ';border-right:4px solid #f59e0b' : '') + '">' + (m.get(p) || '') + '</td>').join('') + '</tr></table>';
  }
  function fresh() {
    k = [1, 2, -1, -2][rnd(0, 3)]; h = k > 0 ? (rnd(0, 1) ? rnd(11, 999) : rnd(2, 99) * 10) : (k === -1 ? rnd(2, 980) : rnd(2, 989)) * 100; if (k > 0 && rnd(0, 3) === 0) h = rnd(1, 9) * 100 + rnd(1, 9);
    off = 0; inp.value = ''; inp.style.borderColor = ''; task.textContent = L.d(h) + (k > 0 ? ' × ' : ' ÷ ') + 10 ** Math.abs(k); draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const want = Math.round(h * 10 ** k), ok = L.rd(inp.value) === want; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    if (ok) { off = k; draw(); } out.innerHTML = ok ? L.good(L.d(h), L.d(want), k) : L.bad(k);
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.s) { const o = off + +t.dataset.s, top = h >= 100 ? String(h).length - 3 : h >= 10 ? -1 : -2, low = h % 10 ? -2 : h % 100 ? -1 : String(h / 100).match(/0*$/)[0].length; if (top + o <= 3 && low + o >= -2) { off = o; draw(); } return; }
    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};
