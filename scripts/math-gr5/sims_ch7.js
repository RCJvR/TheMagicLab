// Grade 5 Math Magician, Chapter 7 sims (length, mass, capacity, temperature). Each is (L, root) => void and may only use window.G4.

/* Static thermometer (0–40 °C, 1 °C marks, numbers every 10) for question figures. */
exports.thermo = function (t, label) {
  const top = 30, bot = 330, y = v => bot - v / 40 * (bot - top);
  let s = '<rect x="44" y="18" width="24" height="326" rx="12" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="56" cy="356" r="20" fill="#ef4444"/><rect x="50" y="' + y(t).toFixed(1) + '" width="12" height="' + (bot + 20 - y(t)).toFixed(1) + '" fill="#ef4444"/>';
  for (let v = 0; v <= 40; v++) { const yy = y(v).toFixed(1), w = v % 10 === 0 ? 18 : v % 5 === 0 ? 13 : 8; s += '<line x1="70" y1="' + yy + '" x2="' + (70 + w) + '" y2="' + yy + '" stroke="currentColor" stroke-width="' + (v % 5 ? 1.5 : 2.5) + '"/>'; if (v % 10 === 0) s += '<text x="94" y="' + (+yy + 7) + '" font-size="20" font-weight="700" fill="currentColor">' + v + '</text>'; }
  return '<svg viewBox="0 0 140 384" style="width:96px;display:inline-block;margin:6px 10px;vertical-align:middle" role="img" aria-label="' + (label || 'thermometer') + '">' + s + '<text x="94" y="372" font-size="18" fill="currentColor">°C</text></svg>';
};
/* Static measuring jug: fill in mℓ, max in mℓ (1 000 or 2 000), marks every 100 mℓ, numbers every 500 mℓ. */
exports.jug = function (fill, max, label) {
  const top = 40, bot = 300, y = v => bot - v / max * (bot - top);
  let s = '<path d="M40 24 V300 Q40 316 56 316 H164 Q180 316 180 300 V24" fill="none" stroke="currentColor" stroke-width="4"/><rect x="42" y="' + y(fill).toFixed(1) + '" width="136" height="' + (bot + 14 - y(fill)).toFixed(1) + '" fill="rgba(56,189,248,.45)"/>';
  for (let v = 100; v <= max; v += 100) { const yy = y(v).toFixed(1), big = v % 500 === 0; s += '<line x1="180" y1="' + yy + '" x2="' + (big ? 152 : 164) + '" y2="' + yy + '" stroke="currentColor" stroke-width="' + (big ? 3 : 2) + '"/>'; if (big) s += '<text x="148" y="' + (+yy + 7) + '" font-size="19" font-weight="700" text-anchor="end" fill="currentColor">' + (v >= 1000 ? (v / 1000) + ' ℓ' : v) + '</text>'; }
  return '<svg viewBox="0 0 220 330" style="width:130px;display:inline-block;margin:6px 10px;vertical-align:middle" role="img" aria-label="' + (label || 'jug') + '">' + s + '<text x="186" y="20" font-size="16" fill="currentColor">mℓ</text></svg>';
};

/* 701 Long tape measure: a piece of a builder's tape; read metres and centimetres, then write it in centimetres. */
exports.s701 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), im = q(root, 'm'), ic = q(root, 'c'), it = q(root, 't');
  let R = 0;
  function draw() {
    const P = 15, x0 = 20, start = R - 17; // cm at the left edge
    let s = '<rect x="0" y="40" width="400" height="74" fill="#facc15"/>';
    for (let c = start; c <= start + 25; c++) {
      const x = x0 + (c - start) * P, cm = ((c % 100) + 100) % 100, isM = cm === 0;
      s += '<line x1="' + x + '" y1="40" x2="' + x + '" y2="' + (40 + (isM ? 50 : c % 5 === 0 ? 30 : 16)) + '" stroke="#111" stroke-width="' + (isM ? 3.5 : c % 5 ? 1.5 : 2.5) + '"/>';
      if (c % 5 === 0 && !isM && x < 375) s += '<text x="' + x + '" y="104" font-size="19" font-weight="800" text-anchor="middle" fill="#111">' + cm + '</text>';
      if (isM) s += '<text x="' + (x > 355 ? x - 5 : x + 4) + '" y="106" font-size="21" font-weight="900"' + (x > 355 ? ' text-anchor="end"' : '') + ' fill="#dc2626">' + (c / 100) + ' m</text>';
      else if (c % 10 === 0 && x < 375) s += '<text x="' + (x + 3) + '" y="82" font-size="15" font-weight="800" fill="#dc2626">' + Math.floor(c / 100) + 'm</text>';
    }
    const xa = x0 + 17 * P;
    s += '<rect x="' + xa + '" y="14" width="140" height="130" fill="rgba(13,16,22,.7)"/><line x1="' + xa + '" y1="10" x2="' + xa + '" y2="148" stroke="#22c55e" stroke-width="4"/><text x="' + (xa + 10) + '" y="30" font-size="17" fill="#e2e8f0">' + L.end + '</text>';
    svg.innerHTML = s;
  }
  function fresh() {
    R = rnd(1, 9) * 100 + rnd(3, 96);
    [im, ic, it].forEach(i => { i.value = ''; i.style.borderColor = ''; });
    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const m = Math.floor(R / 100), c = R % 100, okM = num(im.value) === m, okC = num(ic.value) === c, okT = num(it.value) === R;
    [[im, okM], [ic, okC], [it, okT]].forEach(([i, ok]) => { i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; });
    if (okM && okC && okT) { out.className = 'g4-out good'; out.innerHTML = L.good(m, c, R); }
    else { out.className = 'g4-out bad'; out.innerHTML = !okM ? L.badM : !okC ? L.badC : L.badT(m); }
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 702 Balance scale: put mass pieces on the right pan until it balances the parcel, then write its mass. */
exports.s702 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), ik = q(root, 'kg'), ig = q(root, 'g'), pan = q(root, 'pan');
  const PIECES = [2000, 1000, 500, 200, 100, 50];
  let X = 0, on = [];
  const lab = v => v >= 1000 ? (v / 1000) + ' kg' : v + ' g';
  function draw() {
    const W = on.reduce((a, b) => a + b, 0), ang = W === X ? 0 : Math.sign(W - X) * Math.max(3, Math.min(8, Math.abs(W - X) / X * 20)), r = ang * Math.PI / 180;
    // a hanging balance: beam turns about (200, 46); each pan hangs straight down from a beam end
    let s = '<rect x="194" y="46" width="12" height="160" fill="#94a3b8"/><rect x="150" y="204" width="100" height="10" rx="4" fill="#94a3b8"/>';
    s += '<g transform="rotate(' + ang.toFixed(1) + ' 200 46)"><rect x="50" y="41" width="300" height="10" rx="5" fill="#e2e8f0"/></g><circle cx="200" cy="46" r="7" fill="#fff"/>';
    const hangPan = (x, inner) => { const ex = 200 + (x - 200) * Math.cos(r), ey = 46 + (x - 200) * Math.sin(r); return '<g transform="translate(' + (ex - x).toFixed(1) + ' ' + (ey - 46).toFixed(1) + ')"><line x1="' + x + '" y1="46" x2="' + (x - 50) + '" y2="176" stroke="#cbd5e1" stroke-width="1.5"/><line x1="' + x + '" y1="46" x2="' + (x + 50) + '" y2="176" stroke="#cbd5e1" stroke-width="1.5"/><rect x="' + (x - 58) + '" y="176" width="116" height="8" rx="4" fill="#e2e8f0"/>' + inner + '</g>'; };
    s += hangPan(60, '<rect x="30" y="130" width="60" height="46" rx="6" fill="#b45309" stroke="#fbbf24" stroke-width="2"/><text x="60" y="161" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">?</text>');
    let stack = '';
    on.slice().sort((a, b) => b - a).forEach((v, i) => { const cx = 340 + (i % 2 ? 27 : -27), y = 176 - 19 * (Math.floor(i / 2) + 1); stack += '<rect x="' + (cx - 26) + '" y="' + y + '" width="52" height="18" rx="4" fill="#64748b" stroke="#cbd5e1"/><text x="' + cx + '" y="' + (y + 14) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">' + lab(v) + '</text>'; });
    s += hangPan(340, stack);
    svg.innerHTML = s;
    pan.textContent = L.onPan(on.length ? fmt(W) + ' g' : '0 g');
  }
  function fresh() {
    X = rnd(3, 99) * 50; on = []; ik.value = ''; ig.value = ''; draw();
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.p) { if (on.length < 12) on.push(+b.dataset.p); draw(); const W = on.reduce((a, c) => a + c, 0); out.className = 'g4-out'; out.innerHTML = W === X ? L.balanced : W > X ? L.heavy : L.light; return; }
    if (b.dataset.k === 'undo') { on.pop(); draw(); return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const W = on.reduce((a, c) => a + c, 0);
    if (W !== X) { out.className = 'g4-out bad'; out.innerHTML = L.notYet; return; }
    const kg = num(ik.value) || 0, g = num(ig.value) || 0, ok = kg === Math.floor(X / 1000) && g === X % 1000;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    out.innerHTML = ok ? L.good(Math.floor(X / 1000), X % 1000, fmt(X)) : L.bad(fmt(X));
  });
  q(root, 'pieces').innerHTML = PIECES.map(v => '<button class="g4-btn ghost" data-p="' + v + '">+ ' + lab(v) + '</button>').join('');
  fresh();
};

/* 703 Order the containers: four amounts in different forms; tap them from least to most. */
exports.s703 = function (L, root) {
  const { q, rnd, fmt, shuffle, stk } = window.G4;
  const box = q(root, 'cards'), out = q(root, 'out');
  let items = [], order = [];
  const FR = { 250: '¼', 500: '½', 750: '¾' };
  function form(v) {
    const l = Math.floor(v / 1000), r = v % 1000, k = rnd(0, 2);
    if (r === 0) return l + ' ℓ';
    if (r === 500 && k === 0) return l + L.dec + '5 ℓ';
    if (FR[r] && k < 2) return (l ? l + ' ' : '') + FR[r] + ' ℓ';
    if (l && k === 1) return l + ' ℓ ' + r + ' mℓ';
    return fmt(v) + ' mℓ';
  }
  function draw() {
    box.innerHTML = items.map((it, i) => { const n = order.indexOf(i); return '<button class="g4-btn ghost" data-i="' + i + '" aria-pressed="' + (n >= 0) + '" style="display:flex;flex-direction:column;align-items:center;gap:4px;min-width:130px;padding:10px 8px;position:relative">' + stk(it.s, '') + '<span style="font-size:22px;font-weight:800">' + it.f + '</span>' + (n >= 0 ? '<span style="position:absolute;top:4px;left:8px;font-size:20px;font-weight:900;color:#fbbf24">' + (n + 1) + '</span>' : '') + '</button>'; }).join('');
    box.querySelectorAll('.g4-stk').forEach(im => { im.style.width = '56px'; im.style.height = '56px'; });
  }
  function fresh() {
    const pool = new Set();
    while (pool.size < 4) { const v = rnd(1, 12) * 250 + (Math.random() < 0.5 ? rnd(1, 9) * 10 : 0); pool.add(v); }
    const ST = shuffle(['plastic-bottle', 'juice-box', 'milk', 'glass-jar']);
    items = shuffle([...pool]).map((v, i) => ({ v, f: form(v), s: ST[i] })); order = []; draw();
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.i !== undefined) {
      const i = +b.dataset.i, n = order.indexOf(i);
      if (n >= 0) order.splice(n, 1); else order.push(i);
      draw();
      if (order.length === 4) {
        const ok = order.every((i, k) => k === 0 || items[order[k - 1]].v < items[i].v);
        const list = items.slice().sort((a, b) => a.v - b.v).map(it => /ℓ/.test(it.f) ? it.f + ' = ' + fmt(it.v) + ' mℓ' : it.f).join('; ');
        out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.good : L.bad) + ' ' + list;
      }
      return;
    }
    if (b.dataset.k === 'new') fresh(); else if (b.dataset.k === 'clear') { order = []; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  });
  fresh();
};

/* 704 Two thermometers: read the morning and afternoon temperatures, then find the difference. */
exports.s704 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), ia = q(root, 'a'), ib = q(root, 'b'), id = q(root, 'd');
  let A = 0, B = 0;
  const top = 36, bot = 316, Y = v => bot - v / 40 * (bot - top);
  function th(x, t, lab) {
    let s = '<text x="' + (x + 40) + '" y="22" font-size="19" font-weight="800" text-anchor="middle" fill="#e2e8f0">' + lab + '</text>';
    s += '<rect x="' + (x + 28) + '" y="' + (top - 10) + '" width="24" height="' + (bot - top + 24) + '" rx="12" fill="rgba(255,255,255,.06)" stroke="#e2e8f0" stroke-width="3"/><circle cx="' + (x + 40) + '" cy="' + (bot + 26) + '" r="19" fill="#ef4444"/><rect x="' + (x + 34) + '" y="' + Y(t).toFixed(1) + '" width="12" height="' + (bot + 14 - Y(t)).toFixed(1) + '" fill="#ef4444"/>';
    for (let v = 0; v <= 40; v++) { const yy = Y(v).toFixed(1), w = v % 10 === 0 ? 18 : v % 5 === 0 ? 13 : 8; s += '<line x1="' + (x + 54) + '" y1="' + yy + '" x2="' + (x + 54 + w) + '" y2="' + yy + '" stroke="#e2e8f0" stroke-width="' + (v % 5 ? 1.5 : 2.5) + '"/>'; if (v % 10 === 0) s += '<text x="' + (x + 78) + '" y="' + (+yy + 7) + '" font-size="20" font-weight="700" fill="#e2e8f0">' + v + '</text>'; }
    return s;
  }
  function fresh() {
    A = rnd(4, 22); B = A + rnd(3, 16); if (B > 39) B = 39;
    svg.innerHTML = th(30, A, L.morning) + th(220, B, L.afternoon);
    [ia, ib, id].forEach(i => { i.value = ''; i.style.borderColor = ''; });
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const oa = num(ia.value) === A, ob = num(ib.value) === B, od = num(id.value) === B - A;
    [[ia, oa], [ib, ob], [id, od]].forEach(([i, ok]) => { i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; });
    if (oa && ob && od) { out.className = 'g4-out good'; out.innerHTML = L.good(A, B, B - A); }
    else { out.className = 'g4-out bad'; out.innerHTML = !oa || !ob ? L.badRead : L.badDiff(num(ia.value), num(ib.value)); }
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};
