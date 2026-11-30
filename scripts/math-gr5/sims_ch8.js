// Grade 5 Math Magician, Chapter 8 sims (common fractions). Each is (L, root) => void and may only use window.G4.
// Static figure helpers (F, bar, pie, dots, nline) are also used by gen_ch8.js and gen_ch9.js.

const ON = '#f59e0b', OFF = 'rgba(148,163,184,.12)';
const svgw = (vb, body, mw) => `<svg viewBox="${vb}" style="display:block;width:100%;max-width:${mw || 300}px;margin:10px 0" role="img" aria-hidden="true">${body}</svg>`;
/* A stacked fraction that needs no page CSS; F(w, a, b) for a mixed number when b is given as the third argument. */
exports.F = (a, b, c) => {
  const fr = (n, d) => `<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px"><span style="border-bottom:2px solid currentColor;padding:0 3px">${n}</span><span>${d}</span></span>`;
  return c === undefined ? fr(a, b) : `<span style="white-space:nowrap;font-weight:800">${a}${fr(b, c)}</span>`;
};
/* A bar of n equal parts, the first k shaded. */
exports.bar = (n, k, mw) => { const w = 300 / n; let g = ''; for (let i = 0; i < n; i++) g += `<rect x="${4 + i * w}" y="4" width="${w}" height="50" fill="${i < k ? ON : OFF}" stroke="currentColor" stroke-width="2"/>`; return svgw('0 0 308 58', g, mw || 280); };
/* A circle of n equal slices, the first k shaded. */
exports.pie = (n, k, mw) => {
  const c = 64, r = 58; let g = '';
  for (let i = 0; i < n; i++) { const t0 = (-90 + i * 360 / n) * Math.PI / 180, t1 = (-90 + (i + 1) * 360 / n) * Math.PI / 180; g += `<path d="M${c} ${c} L${(c + r * Math.cos(t0)).toFixed(1)} ${(c + r * Math.sin(t0)).toFixed(1)} A${r} ${r} 0 0 1 ${(c + r * Math.cos(t1)).toFixed(1)} ${(c + r * Math.sin(t1)).toFixed(1)} Z" fill="${i < k ? ON : OFF}" stroke="currentColor" stroke-width="2"/>`; }
  return svgw('0 0 128 128', g, mw || 140);
};
/* A set of n counters in rows of perRow, the first k coloured. */
exports.dots = (n, k, perRow) => { const pr = perRow || n, s = 36; let g = ''; for (let i = 0; i < n; i++) g += `<circle cx="${22 + (i % pr) * s}" cy="${22 + Math.floor(i / pr) * s}" r="14" fill="${i < k ? ON : OFF}" stroke="currentColor" stroke-width="2"/>`; return svgw(`0 0 ${pr * s + 8} ${Math.ceil(n / pr) * s + 8}`, g, Math.min(320, pr * 40)); };
/* A number line from 0 to W marked in 1/d, wholes labelled; marks[] = positions (in d-ths) to dot. */
exports.nline = (W, d, marks) => {
  const x = p => 20 + p / (W * d) * 360; let g = `<line x1="20" y1="40" x2="380" y2="40" stroke="currentColor" stroke-width="3"/>`;
  for (let p = 0; p <= W * d; p++) g += `<line x1="${x(p)}" y1="${p % d ? 32 : 26}" x2="${x(p)}" y2="${p % d ? 48 : 54}" stroke="currentColor" stroke-width="${p % d ? 1.5 : 3}"/>` + (p % d ? '' : `<text x="${x(p)}" y="78" font-size="22" font-weight="800" text-anchor="middle" fill="currentColor">${p / d}</text>`);
  (marks || []).forEach(([p, lab]) => { g += `<circle cx="${x(p)}" cy="40" r="7" fill="${ON}"/>` + (lab ? `<text x="${x(p)}" y="18" font-size="20" font-weight="800" text-anchor="middle" fill="${ON}">${lab}</text>` : ''); });
  return svgw('0 0 400 88', g, 380);
};

/* 801 Which pictures show it? Tap every picture that shows the fraction (equal parts only). */
exports.s801 = function (L, root) {
  const { q, rnd, shuffle } = window.G4;
  const box = q(root, 'cards'), goal = q(root, 'goal'), out = q(root, 'out');
  const ON = '#f59e0b', OFF = 'rgba(148,163,184,.14)';
  const fr = (n, d) => '<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 3px"><span style="border-bottom:2px solid currentColor;padding:0 3px">' + n + '</span><span>' + d + '</span></span>';
  let a = 1, d = 4, cards = [], pick = new Set();
  function pic(kind, n, k, uneq) {
    let g = '';
    if (kind === 'pie') { for (let i = 0; i < n; i++) { const t0 = (-90 + i * 360 / n) * Math.PI / 180, t1 = (-90 + (i + 1) * 360 / n) * Math.PI / 180; g += '<path d="M60 60 L' + (60 + 52 * Math.cos(t0)).toFixed(1) + ' ' + (60 + 52 * Math.sin(t0)).toFixed(1) + ' A52 52 0 0 1 ' + (60 + 52 * Math.cos(t1)).toFixed(1) + ' ' + (60 + 52 * Math.sin(t1)).toFixed(1) + ' Z" fill="' + (i < k ? ON : OFF) + '" stroke="#e2e8f0" stroke-width="2"/>'; } return '<svg viewBox="0 0 120 120" width="104" height="104" aria-hidden="true">' + g + '</svg>'; }
    if (kind === 'bar') {
      let ws = Array(n).fill(1); if (uneq) { ws = ws.map((_, i) => i < k ? 0.55 : 1.3); }
      const tot = ws.reduce((s, v) => s + v, 0); let x = 4;
      ws.forEach((w, i) => { const W = w / tot * 152; g += '<rect x="' + x.toFixed(1) + '" y="30" width="' + W.toFixed(1) + '" height="56" fill="' + (i < k ? ON : OFF) + '" stroke="#e2e8f0" stroke-width="2"/>'; x += W; });
      return '<svg viewBox="0 0 160 116" width="136" height="98" aria-hidden="true">' + g + '</svg>';
    }
    // set of counters in rows of up to 6
    const pr = n <= 6 ? n : Math.ceil(n / 2), s = 140 / Math.max(pr, 4);
    for (let i = 0; i < n; i++) g += '<circle cx="' + (12 + s / 2 + (i % pr) * s).toFixed(1) + '" cy="' + (40 + Math.floor(i / pr) * s).toFixed(1) + '" r="' + (s * 0.38).toFixed(1) + '" fill="' + (i < k ? ON : OFF) + '" stroke="#e2e8f0" stroke-width="2"/>';
    return '<svg viewBox="0 0 164 116" width="136" height="96" aria-hidden="true">' + g + '</svg>';
  }
  function draw() {
    box.innerHTML = cards.map((c, i) => '<button class="g4-btn ghost" data-i="' + i + '" aria-pressed="' + pick.has(i) + '" aria-label="' + L.pic(i + 1) + '" style="display:flex;align-items:center;justify-content:center;width:132px;height:116px;padding:4px">' + c.svg + '</button>').join('');
  }
  function fresh() {
    d = rnd(3, 12); a = rnd(1, d - 1); if (a * 2 === d) a = Math.max(1, a - 1);
    const kinds = shuffle(['pie', 'bar', 'set', 'pie', 'bar', 'set']);
    const wrongs = shuffle([{ n: d, k: d - a }, { n: d + 1, k: a }, { n: d, k: a, uneq: 1 }, { n: d - 1 > a ? d - 1 : d + 2, k: a }]);
    const nRight = rnd(1, 3);
    cards = [];
    for (let i = 0; i < 4; i++) {
      const right = i < nRight, w = wrongs[i], kind = right ? kinds[i] : (w.uneq ? 'bar' : kinds[i]);
      const c = right ? { n: d, k: a } : w;
      cards.push({ ok: right, why: right ? '' : c.uneq ? 'uneq' : c.n !== d ? 'parts' : 'swap', svg: pic(kind, c.n, c.k, c.uneq) });
    }
    cards = shuffle(cards); pick = new Set();
    goal.innerHTML = L.goal(fr(a, d)); draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.i !== undefined) { const i = +b.dataset.i; pick.has(i) ? pick.delete(i) : pick.add(i); draw(); return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const wrongPick = [...pick].find(i => !cards[i].ok), missed = cards.some((c, i) => c.ok && !pick.has(i));
    if (wrongPick === undefined && !missed) { out.className = 'g4-out good'; out.innerHTML = L.good(fr(a, d)); }
    else { out.className = 'g4-out bad'; out.innerHTML = wrongPick !== undefined ? L.why[cards[wrongPick].why] : L.missed; }
  });
  fresh();
};

/* 802 Count in fractions: start on the number line, count on or back in steps of 1/d, and tap where you land. */
exports.s802 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');
  let d = 4, Wn = 3, start = 0, steps = 0, dir = 1, done = false, tapped = -1;
  const fr = (n, dd) => n + '/' + dd;
  const mixed = p => { const w = Math.floor(p / d), r = p % d; return r === 0 ? String(w) : (w ? w + ' ' : '') + fr(r, d); };
  const X = p => 20 + p / (Wn * d) * 360;
  function draw(showHops) {
    let g = '<line x1="20" y1="70" x2="380" y2="70" stroke="#e2e8f0" stroke-width="3"/>';
    for (let p = 0; p <= Wn * d; p++) {
      g += '<line x1="' + X(p) + '" y1="' + (p % d ? 60 : 54) + '" x2="' + X(p) + '" y2="' + (p % d ? 80 : 86) + '" stroke="#e2e8f0" stroke-width="' + (p % d ? 1.5 : 3.5) + '"/>';
      if (p % d === 0) g += '<text x="' + X(p) + '" y="112" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">' + p / d + '</text>';
    }
    g += '<circle cx="' + X(start) + '" cy="70" r="9" fill="#9ed43c"/>';
    if (showHops) {
      for (let i = 0; i < steps; i++) { const p0 = start + dir * i, p1 = p0 + dir; g += '<path d="M' + X(p0) + ' 62 Q' + ((X(p0) + X(p1)) / 2) + ' ' + 30 + ' ' + X(p1) + ' 62" fill="none" stroke="#fbbf24" stroke-width="2.5"/>'; }
    }
    if (tapped >= 0) g += '<circle cx="' + X(tapped) + '" cy="70" r="9" fill="' + (tapped === start + dir * steps ? '#22c55e' : '#f43f5e') + '"/>';
    const w = 360 / (Wn * d);
    for (let p = 0; p <= Wn * d; p++) g += '<rect data-p="' + p + '" x="' + (X(p) - w / 2) + '" y="40" width="' + w + '" height="56" fill="transparent" style="cursor:pointer"/>';
    svg.innerHTML = g;
  }
  function fresh() {
    d = [2, 3, 4, 5, 6, 8, 10, 12][rnd(0, 7)]; Wn = Math.max(2, Math.min(4, Math.floor(24 / d)));
    dir = Math.random() < 0.6 ? 1 : -1; steps = rnd(3, Math.min(8, Wn * d - 2));
    start = dir > 0 ? rnd(0, Wn * d - steps) : rnd(steps, Wn * d);
    done = false; tapped = -1;
    task.innerHTML = L.task(mixed(start), steps, fr(1, d), dir);
    draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const r = e.target.closest('[data-p]');
    if (r && !done) {
      tapped = +r.dataset.p; const end = start + dir * steps, ok = tapped === end;
      const chain = []; for (let i = 0; i <= steps; i++) chain.push(mixed(start + dir * i));
      if (ok) done = true;
      draw(ok); out.className = 'g4-out ' + (ok ? 'good' : 'bad');
      out.innerHTML = ok ? L.good(mixed(end), chain.join('; ')) : L.bad(mixed(tapped));
      return;
    }
    const b = e.target.closest('button'); if (b && b.dataset.k === 'new') fresh();
  });
  fresh();
};

/* 803 Compare with a fraction wall: choose <, = or >, then see both fractions on the wall. */
exports.s803 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), pair = q(root, 'pair'), out = q(root, 'out');
  const fr = (n, d) => '<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 6px;font-size:30px"><span style="border-bottom:3px solid currentColor;padding:0 4px">' + n + '</span><span>' + d + '</span></span>';
  let A = [1, 2], B = [2, 4], done = false;
  function row(y, n, d, col, show) {
    let g = ''; const w = 340 / d;
    for (let i = 0; i < d; i++) g += '<rect x="' + (40 + i * w) + '" y="' + y + '" width="' + w + '" height="40" fill="' + (show && i < n ? col : 'rgba(148,163,184,.12)') + '" stroke="#e2e8f0" stroke-width="2"/>';
    return g + '<text x="32" y="' + (y + 28) + '" font-size="18" font-weight="800" text-anchor="end" fill="#e2e8f0">' + n + '/' + d + '</text>';
  }
  function draw(show) { svg.innerHTML = '<rect x="40" y="4" width="340" height="40" fill="rgba(158,212,60,.25)" stroke="#e2e8f0" stroke-width="2"/><text x="210" y="31" font-size="20" font-weight="800" text-anchor="middle" fill="#fff">1</text>' + row(52, A[0], A[1], '#f59e0b', show) + row(100, B[0], B[1], '#38bdf8', show); }
  function fresh() {
    const base = [2, 3, 4, 5, 6][rnd(0, 4)], m = base * 2 <= 12 ? (base * 3 <= 12 && Math.random() < 0.4 ? 3 : 2) : 1;
    const d1 = base, d2 = base * m;
    const a1 = rnd(1, d1 - 1), kind = rnd(0, 2), eq = a1 * m;
    let a2 = kind === 0 ? eq : kind === 1 ? Math.min(d2 - 1, eq + rnd(1, 2)) : Math.max(1, eq - rnd(1, 2));
    if (m === 1) { a2 = rnd(1, d2 - 1); }
    if (Math.random() < 0.5) { A = [a1, d1]; B = [a2, d2]; } else { A = [a2, d2]; B = [a1, d1]; }
    pair.innerHTML = fr(A[0], A[1]) + '<span style="font-size:30px;margin:0 10px">?</span>' + fr(B[0], B[1]);
    done = false; draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (!b.dataset.s || done) return;
    const va = A[0] / A[1], vb = B[0] / B[1], right = Math.abs(va - vb) < 1e-9 ? '=' : va < vb ? '<' : '>';
    done = b.dataset.s === right; draw(true);
    pair.innerHTML = fr(A[0], A[1]) + '<span style="font-size:30px;margin:0 10px">' + (done ? right.replace('<', '&lt;').replace('>', '&gt;') : '?') + '</span>' + fr(B[0], B[1]);
    out.className = 'g4-out ' + (done ? 'good' : 'bad'); out.innerHTML = done ? L.good[right] : L.bad;
  });
  fresh();
};

/* 804 Share and find: (a) share pizzas equally, so each friend gets n/k of a pizza; (b) find a fraction of a set of counters. */
exports.s804 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'), ans = q(root, 'ans');
  const COL = ['#f59e0b', '#38bdf8', '#a855f7', '#22c55e', '#ef4444', '#eab308', '#14b8a6', '#f472b6'];
  let mode = 0, n = 2, k = 3, a = 1, b = 3, m = 4, rows = new Set(), solved = false;
  function draw() {
    let g = '';
    if (mode === 0) {
      const r = n <= 3 ? 52 : 40, gap = 400 / n;
      for (let p = 0; p < n; p++) {
        const cx = gap / 2 + p * gap, cy = 70;
        for (let i = 0; i < k; i++) { const t0 = (-90 + i * 360 / k) * Math.PI / 180, t1 = (-90 + (i + 1) * 360 / k) * Math.PI / 180; g += '<path d="M' + cx + ' ' + cy + ' L' + (cx + r * Math.cos(t0)).toFixed(1) + ' ' + (cy + r * Math.sin(t0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(t1)).toFixed(1) + ' ' + (cy + r * Math.sin(t1)).toFixed(1) + ' Z" fill="' + (solved ? COL[i % 8] : '#d97706') + '" stroke="#fde68a" stroke-width="2"/>'; }
      }
      svg.setAttribute('viewBox', '0 0 400 140');
    } else {
      const s = Math.min(40, 360 / m);
      for (let r = 0; r < b; r++) {
        const on = rows.has(r);
        g += '<rect data-r="' + r + '" x="10" y="' + (6 + r * (s + 6)) + '" width="380" height="' + (s + 2) + '" rx="8" fill="' + (on ? 'rgba(245,158,11,.22)' : 'rgba(255,255,255,.03)') + '" stroke="' + (on ? '#f59e0b' : 'rgba(255,255,255,.2)') + '" style="cursor:pointer"/>';
        for (let i = 0; i < m; i++) g += '<circle cx="' + (20 + s / 2 + i * s) + '" cy="' + (7 + r * (s + 6) + s / 2) + '" r="' + (s * 0.36).toFixed(1) + '" fill="' + (on ? '#f59e0b' : '#94a3b8') + '" style="pointer-events:none"/>';
      }
      svg.setAttribute('viewBox', '0 0 400 ' + (12 + b * (s + 6)));
    }
    svg.innerHTML = g;
  }
  function fresh() {
    mode = Math.random() < 0.45 ? 0 : 1; solved = false; rows = new Set(); ans.value = '';
    if (mode === 0) { k = rnd(3, 8); n = rnd(1, Math.min(4, k - 1)); task.textContent = L.share(n, k); ans.setAttribute('inputmode', 'text'); ans.placeholder = '?/?'; }
    else { b = [2, 3, 4, 5, 6][rnd(0, 4)]; m = rnd(2, b <= 4 ? 9 : 7); a = rnd(1, b - 1); task.innerHTML = L.of(a, b, b * m); ans.setAttribute('inputmode', 'numeric'); ans.placeholder = ''; }
    draw(); out.className = 'g4-out'; out.innerHTML = mode ? L.askOf(b) : L.askShare;
  }
  function check() {
    if (mode === 0) {
      const mm = ans.value.replace(/\s/g, '').match(/^(\d+)\/(\d+)$/); if (!mm) { out.className = 'g4-out bad'; out.innerHTML = L.form; return; }
      const ok = +mm[1] * k === n * +mm[2];
      solved = ok; draw(); out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.goodShare(n, k) : L.badShare(k);
    } else {
      const v = num(ans.value), ok = v === a * m;
      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.goodOf(a, b, b * m, m) : L.badOf(b, m);
    }
  }
  root.addEventListener('click', e => {
    const r = e.target.closest('[data-r]'); if (r) { const i = +r.dataset.r; rows.has(i) ? rows.delete(i) : rows.add(i); draw(); return; }
    const bt = e.target.closest('button'); if (!bt) return;
    if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === ans) check(); });
  fresh();
};
