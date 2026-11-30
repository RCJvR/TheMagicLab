// Grade 5 Math Magician, Chapter 9 sims (adding and subtracting fractions). Each is (L, root) => void and may only use window.G4.

/* 901 Hop and add: the first hop is drawn; tap where the second hop lands on the number line. */
exports.s901 = function (L, root) {
  const { q, rnd } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');
  const fr = (n, d) => '<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 3px"><span style="border-bottom:2px solid currentColor;padding:0 3px">' + n + '</span><span>' + d + '</span></span>';
  let d = 5, a = 2, b = 4, done = false, tapped = -1;
  const N = () => 2 * d, X = p => 20 + p / N() * 360;
  const mixed = p => { const w = Math.floor(p / d), r = p % d; return r === 0 ? String(w) : (w ? w + ' ' : '') + fr(r, d); };
  const arc = (p0, p1, col) => '<path d="M' + X(p0) + ' 62 Q' + ((X(p0) + X(p1)) / 2) + ' ' + (62 - 18 - (p1 - p0) * 30 / d) + ' ' + X(p1) + ' 62" fill="none" stroke="' + col + '" stroke-width="3"/>';
  function draw() {
    let g = '<line x1="20" y1="70" x2="380" y2="70" stroke="#e2e8f0" stroke-width="3"/>';
    for (let p = 0; p <= N(); p++) { g += '<line x1="' + X(p) + '" y1="' + (p % d ? 60 : 54) + '" x2="' + X(p) + '" y2="' + (p % d ? 80 : 86) + '" stroke="#e2e8f0" stroke-width="' + (p % d ? 1.5 : 3.5) + '"/>'; if (p % d === 0) g += '<text x="' + X(p) + '" y="112" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">' + p / d + '</text>'; }
    g += arc(0, a, '#f59e0b') + '<circle cx="' + X(a) + '" cy="70" r="7" fill="#f59e0b"/>';
    if (done) g += arc(a, a + b, '#38bdf8');
    if (tapped >= 0) g += '<circle cx="' + X(tapped) + '" cy="70" r="9" fill="' + (tapped === a + b ? '#22c55e' : '#f43f5e') + '"/>';
    const w = 360 / N();
    for (let p = 0; p <= N(); p++) g += '<rect data-p="' + p + '" x="' + (X(p) - w / 2) + '" y="20" width="' + w + '" height="76" fill="transparent" style="cursor:pointer"/>';
    svg.innerHTML = g;
  }
  function fresh() {
    d = [3, 4, 5, 6, 8, 10, 12][rnd(0, 6)]; a = rnd(1, d - 1); b = rnd(1, d - 1); done = false; tapped = -1;
    task.innerHTML = fr(a, d) + ' + ' + fr(b, d) + ' = ?';
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask(fr(b, d));
  }
  root.addEventListener('click', e => {
    const r = e.target.closest('[data-p]');
    if (r && !done) {
      tapped = +r.dataset.p; done = tapped === a + b; draw();
      out.className = 'g4-out ' + (done ? 'good' : 'bad');
      out.innerHTML = done ? L.good(fr(a, d), fr(b, d), fr(a + b, d), a + b >= d ? mixed(a + b) : '') : L.bad(fr(1, d), b);
      return;
    }
    const bt = e.target.closest('button'); if (bt && bt.dataset.k === 'new') fresh();
  });
  fresh();
};

/* 902 Take away: cross out pieces of a fraction bar, then say what is left. */
exports.s902 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'), inp = q(root, 'n'), den = q(root, 'den');
  const fr = (n, d) => '<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 3px"><span style="border-bottom:2px solid currentColor;padding:0 3px">' + n + '</span><span>' + d + '</span></span>';
  let d = 8, a = 7, b = 3, x = new Set();
  function draw() {
    const w = 380 / d; let g = '';
    for (let i = 0; i < d; i++) {
      const on = i < a, cr = x.has(i), X = 10 + i * w;
      g += '<rect data-i="' + i + '" x="' + X + '" y="10" width="' + w + '" height="70" fill="' + (on ? (cr ? 'rgba(245,158,11,.25)' : '#f59e0b') : 'rgba(148,163,184,.12)') + '" stroke="#e2e8f0" stroke-width="2" style="cursor:' + (on ? 'pointer' : 'default') + '"/>';
      if (cr) g += '<path d="M' + (X + 6) + ' 18 L' + (X + w - 6) + ' 72 M' + (X + w - 6) + ' 18 L' + (X + 6) + ' 72" stroke="#f43f5e" stroke-width="4" style="pointer-events:none"/>';
    }
    svg.innerHTML = g;
  }
  function fresh() {
    d = [4, 5, 6, 7, 8, 9, 10, 12][rnd(0, 7)]; a = rnd(3, d); b = rnd(1, a - 1); x = new Set(); inp.value = ''; den.textContent = d;
    task.innerHTML = fr(a, d) + ' − ' + fr(b, d) + ' = ?';
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask(b);
  }
  function check() {
    if (x.size !== b) { out.className = 'g4-out bad'; out.innerHTML = L.cross(b, x.size); return; }
    const v = num(inp.value), ok = v === a - b;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(fr(a, d), fr(b, d), fr(a - b, d)) : L.bad;
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('[data-i]'); if (c) { const i = +c.dataset.i; if (i < a) { x.has(i) ? x.delete(i) : x.add(i); draw(); } return; }
    const bt = e.target.closest('button'); if (!bt) return;
    if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};

/* Mixed-number workspace (903 with L.op '+', 904 with L.op '−'): whole bars and loose parts.
   '+': both numbers are laid out; make a whole from d loose parts, then write the answer.
   '−': break a whole into d parts when needed, cross out what is taken away, then write what is left. */
exports.mix = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'), iw = q(root, 'w'), inn = q(root, 'n'), den = q(root, 'den'), act = q(root, 'act');
  const fr = (n, d) => '<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 3px"><span style="border-bottom:2px solid currentColor;padding:0 3px">' + n + '</span><span>' + d + '</span></span>';
  const mx = (w, n, d) => '<span style="white-space:nowrap">' + (w || n === 0 ? w : '') + (n ? fr(n, d) : '') + '</span>';
  const add = L.op === '+';
  let d = 5, w1 = 2, n1 = 3, w2 = 3, n2 = 4, wholes = [], parts = [], xw = new Set(), xp = new Set();
  const A = '#f59e0b', B = '#38bdf8', G = '#22c55e';
  function draw() {
    const cw = 360 / d, rows = wholes.length + Math.max(1, Math.ceil(parts.length / d));
    let g = '', y = 6;
    wholes.forEach((c, i) => {
      const cr = xw.has(i);
      g += '<g data-w="' + i + '" style="cursor:' + (add ? 'default' : 'pointer') + '">';
      for (let j = 0; j < d; j++) g += '<rect x="' + (20 + j * cw) + '" y="' + y + '" width="' + cw + '" height="28" fill="' + (cr ? 'rgba(148,163,184,.15)' : c) + '" stroke="#0d1016" stroke-width="2"/>';
      if (cr) g += '<line x1="24" y1="' + (y + 14) + '" x2="376" y2="' + (y + 14) + '" stroke="#f43f5e" stroke-width="4"/>';
      g += '</g>'; y += 34;
    });
    const pr = Math.max(1, Math.ceil(parts.length / d));
    for (let r = 0; r < pr; r++) {
      for (let j = 0; j < d; j++) {
        const i = r * d + j, has = i < parts.length, cr = xp.has(i), X = 20 + j * cw;
        g += '<rect' + (has ? ' data-p="' + i + '"' : '') + ' x="' + X + '" y="' + y + '" width="' + cw + '" height="28" fill="' + (has ? (cr ? 'rgba(148,163,184,.15)' : parts[i]) : 'rgba(148,163,184,.08)') + '" stroke="' + (has ? '#0d1016' : 'rgba(226,232,240,.35)') + '" stroke-width="2" stroke-dasharray="' + (has ? '' : '4 3') + '" style="cursor:' + (has && !add ? 'pointer' : 'default') + '"/>';
        if (cr) g += '<path d="M' + (X + 5) + ' ' + (y + 5) + ' L' + (X + cw - 5) + ' ' + (y + 23) + ' M' + (X + cw - 5) + ' ' + (y + 5) + ' L' + (X + 5) + ' ' + (y + 23) + '" stroke="#f43f5e" stroke-width="3" style="pointer-events:none"/>';
      }
      y += 34;
    }
    svg.setAttribute('viewBox', '0 0 400 ' + (y + 4));
    svg.innerHTML = g;
    act.disabled = add ? parts.length < d : !wholes.some((_, i) => !xw.has(i));
  }
  function fresh() {
    d = rnd(3, 8);
    if (add) { w1 = rnd(1, 3); w2 = rnd(1, 3); n1 = rnd(1, d - 1); n2 = Math.random() < 0.7 ? rnd(Math.max(1, d - n1), d - 1) : rnd(1, Math.max(1, d - n1 - 1)); if (n1 + n2 < d && Math.random() < 0.5) n2 = d - 1; wholes = Array(w1).fill(A).concat(Array(w2).fill(B)); parts = Array(n1).fill(A).concat(Array(n2).fill(B)); }
    else { w1 = rnd(2, 5); w2 = rnd(1, w1 - 1); n2 = rnd(1, d - 1); n1 = Math.random() < 0.65 ? rnd(0, n2 - 1) : rnd(n2, d - 1); wholes = Array(w1).fill(A); parts = Array(n1).fill(A); }
    xw = new Set(); xp = new Set(); iw.value = ''; inn.value = ''; den.textContent = d;
    task.innerHTML = mx(w1, n1, d) + (add ? ' + ' : ' − ') + mx(w2, n2, d) + ' = ?';
    draw(); out.className = 'g4-out'; out.innerHTML = add ? L.ask : L.ask(w2, fr(n2, d));
  }
  function check() {
    const tw = add ? w1 + w2 : w1 - w2, tot = add ? (w1 + w2) * d + n1 + n2 : (w1 * d + n1) - (w2 * d + n2), rw = Math.floor(tot / d), rn = tot % d;
    if (!add && (xw.size !== w2 || xp.size !== n2)) { out.className = 'g4-out bad'; out.innerHTML = L.takeFirst(w2, fr(n2, d)); return; }
    const uw = num(iw.value) || 0, un = num(inn.value) || 0;
    if (uw === rw && un === rn) { out.className = 'g4-out good'; out.innerHTML = L.good(mx(rw, rn, d)); return; }
    out.className = 'g4-out bad';
    out.innerHTML = uw * d + un === tot && un >= d ? L.regroup(d) : L.bad;
    void tw;
  }
  root.addEventListener('click', e => {
    if (!add) {
      const w = e.target.closest('[data-w]'); if (w) { const i = +w.dataset.w; xw.has(i) ? xw.delete(i) : xw.add(i); draw(); return; }
      const p = e.target.closest('[data-p]'); if (p) { const i = +p.dataset.p; xp.has(i) ? xp.delete(i) : xp.add(i); draw(); return; }
    }
    const bt = e.target.closest('button'); if (!bt) return;
    if (bt.dataset.k === 'act') {
      if (add) { if (parts.length >= d) { parts.splice(0, d); wholes.push(G); draw(); out.className = 'g4-out'; out.innerHTML = L.made(d); } }
      else { let i = wholes.length - 1; while (i >= 0 && xw.has(i)) i--; if (i >= 0) { wholes.splice(i, 1); xw = new Set([...xw].map(k => k > i ? k - 1 : k)); for (let j = 0; j < d; j++) parts.push(A); draw(); out.className = 'g4-out'; out.innerHTML = L.broke(d); } }
      return;
    }
    if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
