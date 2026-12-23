// Grade 5 Math Magician, Chapter 11 sims (financial mathematics). Each is (L, root) => void and may only use window.G4.

/* 1101 Fewest notes and coins: pay an exact amount with as few notes and coins as possible. Amounts in cents inside. */
exports.s1101 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const out = q(root, 'out'), goal = q(root, 'goal'), tray = q(root, 'tray'), tot = q(root, 'tot');
  const PIECES = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10];
  const money = c => 'R' + fmt(Math.floor(c / 100)) + (c % 100 ? ',' + String(c % 100).padStart(2, '0') : '');
  const lab = c => c >= 100 ? 'R' + c / 100 : c + 'c';
  let want = 0, paid = [];
  const best = v => { let n = 0; PIECES.forEach(p => { n += Math.floor(v / p); v %= p; }); return n; };
  function draw() {
    const s = paid.reduce((a, b) => a + b, 0);
    tray.innerHTML = paid.length ? paid.slice().sort((a, b) => b - a).map(p => '<span style="display:inline-block;margin:3px;padding:4px 8px;border-radius:' + (p >= 1000 ? '4px' : '50%') + ';background:' + (p >= 1000 ? '#166534' : p >= 100 ? '#a16207' : '#78716c') + ';color:#fff;font-weight:800;font-size:15px;min-width:34px;text-align:center">' + lab(p) + '</span>').join('') : '<span style="opacity:.85">' + L.empty + '</span>';
    tot.textContent = L.total(money(s), paid.length);
  }
  function fresh() {
    want = rnd(12, 1999) * 100 + (Math.random() < 0.6 ? rnd(1, 9) * 10 : 0); paid = [];
    goal.textContent = money(want); draw(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.p) { paid.push(+b.dataset.p); draw(); return; }
    if (b.dataset.k === 'undo') { paid.pop(); draw(); return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const s = paid.reduce((a, c) => a + c, 0), m = best(want);
    if (s !== want) { out.className = 'g4-out bad'; out.innerHTML = s > want ? L.over(money(s - want)) : L.under(money(want - s)); return; }
    out.className = 'g4-out ' + (paid.length === m ? 'good' : 'bad');
    out.innerHTML = paid.length === m ? L.good(m) : L.more(paid.length, m);
  });
  q(root, 'pieces').innerHTML = PIECES.map(p => '<button class="g4-btn ghost" data-p="' + p + '" style="min-width:64px">' + lab(p) + '</button>').join('');
  fresh();
};

/* 1102 Tuck shop: you buy a pack; choose a selling price per item that reaches the profit you want, as cheaply as possible. */
exports.s1102 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const task = q(root, 'task'), out = q(root, 'out'), pr = q(root, 'price'), sum = q(root, 'sum');
  let n = 12, cost = 50, goal = 10, price = 1;
  function show() {
    const inc = n * price, p = inc - cost;
    pr.textContent = 'R' + price;
    sum.innerHTML = L.sum(n, price, fmt(inc), fmt(cost), p);
  }
  function fresh() {
    n = [6, 8, 10, 12, 15, 20, 24][rnd(0, 6)]; cost = rnd(n * 2, n * 6); goal = Math.random() < 0.3 ? 0 : rnd(1, 6) * 5; price = 1;
    task.textContent = goal ? L.task(n, cost, goal) : L.even(n, cost);
    show(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) { price = Math.max(1, Math.min(30, price + +b.dataset.d)); show(); return; }
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const best = Math.ceil((cost + goal) / n), p = n * price - cost;
    if (price === best) { out.className = 'g4-out good'; out.innerHTML = L.good(price, p); }
    else { out.className = 'g4-out bad'; out.innerHTML = p < goal ? L.low : L.high(price - 1, n * (price - 1) - cost); }
  });
  fresh();
};

/* 1103 Savings jar: predict how many weeks it takes to save for something, then watch the jar fill. */
exports.s1103 = function (L, root) {
  const { q, rnd, num, fmt } = window.G4;
  const task = q(root, 'task'), svg = q(root, 'svg'), out = q(root, 'out'), inp = q(root, 'weeks');
  let G = 300, S = 0, w = 25;
  function jar(weeks) {
    const have = Math.min(G, S + weeks * w), h = have / G * 200;
    let g = '<path d="M120 30 V230 Q120 250 140 250 H260 Q280 250 280 230 V30" fill="rgba(255,255,255,.04)" stroke="#e2e8f0" stroke-width="4"/>';
    g += '<rect x="123" y="' + (248 - h).toFixed(1) + '" width="154" height="' + h.toFixed(1) + '" fill="#facc15" opacity=".8"/>';
    g += '<line x1="110" y1="48" x2="290" y2="48" stroke="#22c55e" stroke-width="3" stroke-dasharray="8 5"/><text x="296" y="54" font-size="18" font-weight="800" fill="#22c55e">R' + fmt(G) + '</text>';
    g += '<text x="200" y="' + Math.max(70, 240 - h).toFixed(0) + '" font-size="22" font-weight="900" text-anchor="middle" fill="#fff">R' + fmt(S + weeks * w) + '</text>';
    svg.innerHTML = g;
  }
  function fresh() {
    w = [15, 20, 25, 30, 35, 40, 45, 50][rnd(0, 7)]; S = Math.random() < 0.5 ? 0 : rnd(2, 8) * 10; G = S + (rnd(3, 12) - 1) * w + rnd(1, w / 5) * 5; // 3 to 12 weeks
    task.textContent = S ? L.taskS(G, S, w) : L.task(G, w);
    inp.value = ''; jar(0); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.k !== 'check') return;
    const need = Math.ceil((G - S) / w), u = num(inp.value); if (u === null) return;
    let k = 0; const tick = () => { jar(k); if (k < need) { k++; setTimeout(tick, 140); } }; tick();
    out.className = 'g4-out ' + (u === need ? 'good' : 'bad');
    out.innerHTML = u === need ? L.good(need, fmt(S + need * w), fmt(S + need * w - G)) : L.bad(need, fmt(S + (need - 1) * w), fmt(G));
  });
  fresh();
};

/* 1104 Best buy: work out the price of one item in each pack, then choose the better buy. */
exports.s1104 = function (L, root) {
  const { q, rnd, num, stk } = window.G4;
  const cards = q(root, 'cards'), out = q(root, 'out');
  let A = null, B = null, item = 0;
  const ITEMS = ['apple', 'banana', 'fried-egg', 'juice-box', 'bread-loaf', 'chocolate'];
  function fresh() {
    item = rnd(0, ITEMS.length - 1);
    const ua = rnd(3, 15); let ub = ua + (Math.random() < 0.5 ? 1 : -1) * rnd(1, 3); if (ub < 2) ub = ua + 2;
    const na = rnd(2, 6), nb = rnd(2, 8) === na ? na + 2 : rnd(2, 8);
    A = { n: na, u: ua, p: na * ua }; B = { n: nb, u: ub, p: nb * ub };
    cards.innerHTML = [A, B].map((x, i) => '<div style="border:1px solid rgba(226,232,240,.25);border-radius:12px;padding:8px;flex:1 1 118px;max-width:170px;text-align:center"><div style="font-weight:900;font-size:18px">' + L.pack[i] + '</div>' + stk(ITEMS[item], '') + '<div style="font-size:20px;font-weight:800">' + L.offer(x.n, x.p) + '</div><div style="margin-top:6px;font-size:16px">' + L.each + ' R <input class="g4-input" data-u="' + i + '" inputmode="numeric" aria-label="' + L.each + ' ' + L.pack[i] + '" style="width:60px"></div><button class="g4-btn ghost" data-pick="' + i + '" style="margin-top:8px">' + L.choose + '</button></div>').join('');
    cards.querySelectorAll('.g4-stk').forEach(im => { im.style.width = '52px'; im.style.height = '52px'; });
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (b.dataset.pick === undefined) return;
    const ua = num(cards.querySelector('[data-u="0"]').value), ub = num(cards.querySelector('[data-u="1"]').value);
    if (ua !== A.u || ub !== B.u) { out.className = 'g4-out bad'; out.innerHTML = L.unit(ua !== A.u ? 0 : 1); return; }
    const best = A.u < B.u ? 0 : 1, ok = +b.dataset.pick === best;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(best, Math.abs(A.u - B.u)) : L.bad;
  });
  fresh();
};
