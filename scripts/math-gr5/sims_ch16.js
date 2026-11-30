// Grade 5 Math Magician, Chapter 16 sims (data handling and probability). Each is (L, root) => void and may only use window.G4.

/* Static pie chart for questions: parts = [[fraction numerator, denominator, label, colour]]. */
exports.pie = function (parts, w) {
  let a0 = -90, g = '';
  parts.forEach(([n, d, lab, col]) => {
    const a1 = a0 + 360 * n / d, r = 70, c = 80, t0 = a0 * Math.PI / 180, t1 = a1 * Math.PI / 180, mid = (a0 + a1) / 2 * Math.PI / 180;
    g += '<path d="M' + c + ' ' + c + ' L' + (c + r * Math.cos(t0)).toFixed(1) + ' ' + (c + r * Math.sin(t0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + (c + r * Math.cos(t1)).toFixed(1) + ' ' + (c + r * Math.sin(t1)).toFixed(1) + ' Z" fill="' + col + '" stroke="#fff" stroke-width="2"/>';
    g += '<text x="' + (c + 44 * Math.cos(mid)).toFixed(1) + '" y="' + (c + 44 * Math.sin(mid) + 5).toFixed(1) + '" font-size="13" font-weight="800" text-anchor="middle" fill="#111">' + lab + '</text>';
    a0 = a1;
  });
  return '<svg viewBox="0 0 160 160" style="width:' + (w || 170) + 'px;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>';
};

/* 1601 Find the mode: a list of data values; type the mode and how many times it appears. */
exports.s1601 = function (L, root) {
  const { q, rnd, num, shuffle } = window.G4;
  const list = q(root, 'list'), task = q(root, 'task'), tally = q(root, 'tally'), out = q(root, 'out'), im = q(root, 'mode'), ic = q(root, 'count');
  let data = [], mode = 0, cnt = 0, ctx = 0;
  function fresh() {
    ctx = rnd(0, L.ctx.length - 1); const [lo, hi] = [[2, 8], [9, 13], [1, 6], [20, 28]][ctx];
    const vals = []; for (let v = lo; v <= hi; v++) vals.push(v);
    mode = vals[rnd(0, vals.length - 1)]; cnt = rnd(4, 6);
    data = Array(cnt).fill(mode);
    while (data.length < rnd(15, 20)) { const v = vals[rnd(0, vals.length - 1)]; if (v !== mode && data.filter(x => x === v).length < cnt - 1) data.push(v); }
    data = shuffle(data);
    task.textContent = L.ctx[ctx]; list.innerHTML = data.map(v => '<span style="display:inline-block;margin:3px;padding:4px 9px;border-radius:8px;background:rgba(255,255,255,.07);font-size:19px;font-weight:800">' + v + '</span>').join('');
    tally.innerHTML = ''; im.value = ''; ic.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const okM = num(im.value) === mode, okC = num(ic.value) === cnt;
    im.style.borderColor = okM ? '#22c55e' : '#f43f5e'; ic.style.borderColor = okC ? '#22c55e' : '#f43f5e';
    const vals = [...new Set(data)].sort((a, b) => a - b);
    tally.innerHTML = '<table style="margin:6px auto;border-collapse:collapse;font-size:17px">' + vals.map(v => { const n = data.filter(x => x === v).length; return '<tr><td style="padding:2px 10px;font-weight:800">' + v + '</td><td style="padding:2px 10px;letter-spacing:2px">' + '𝍸'.repeat(Math.floor(n / 5)) + ' ' + '|'.repeat(n % 5) + '</td><td style="padding:2px 10px">' + n + '</td></tr>'; }).join('') + '</table>';
    out.className = 'g4-out ' + (okM && okC ? 'good' : 'bad'); out.innerHTML = okM && okC ? L.good(mode, cnt) : L.bad;
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1602 Read a pictograph with a key: one picture stands for several items; half a picture for half as many. */
exports.s1602 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const pic = q(root, 'pic'), out = q(root, 'out');
  let key = 5, vals = [], set = 0;
  const icon = (half, col) => '<svg viewBox="0 0 30 30" width="22" height="22" style="vertical-align:middle" aria-hidden="true">' + (half ? '<path d="M15 3 A12 12 0 0 0 15 27 Z" fill="' + col + '"/><circle cx="15" cy="15" r="12" fill="none" stroke="' + col + '" stroke-width="1.5" stroke-dasharray="3 2"/>' : '<circle cx="15" cy="15" r="12" fill="' + col + '"/>') + '</svg>';
  function fresh() {
    key = [2, 4, 5, 10][rnd(0, 3)]; set = rnd(0, L.sets.length - 1);
    vals = L.sets[set].cats.map(() => (rnd(1, 7) + (key % 2 === 0 && Math.random() < 0.45 ? 0.5 : 0)) * key); // half a picture only when the key is even
    const col = ['#f59e0b', '#22c55e', '#38bdf8', '#f472b6'][set];
    pic.innerHTML = '<p style="text-align:center;font-weight:800;margin:4px 0">' + L.sets[set].title + '</p><table style="margin:0 auto;border-collapse:collapse">' + L.sets[set].cats.map((c, i) => { const n = vals[i] / key; return '<tr><td style="padding:4px 8px;font-weight:700;font-size:16px">' + c + '</td><td style="padding:4px 4px;min-width:160px">' + Array.from({ length: Math.floor(n) }, () => icon(false, col)).join('') + (n % 1 ? icon(true, col) : '') + '</td><td><input class="g4-input" data-i="' + i + '" inputmode="numeric" aria-label="' + c + '" style="width:62px"></td></tr>'; }).join('') + '</table><p style="text-align:center;margin:6px 0;font-size:17px">' + L.key(icon(false, col), key) + '</p>';
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    let bad = 0; vals.forEach((v, i) => { const inp = pic.querySelector('[data-i="' + i + '"]'), ok = num(inp.value) === v; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok) bad++; });
    const most = vals.indexOf(Math.max(...vals));
    out.className = 'g4-out ' + (bad ? 'bad' : 'good'); out.innerHTML = bad ? L.bad(key, key / 2) : L.good(L.sets[set].cats[most], vals.reduce((a, b) => a + b, 0));
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 1603 Pie chart reader: the pie shows fractions of a group; work out how many people one slice stands for. */
exports.s1603 = function (L, root) {
  const { q, rnd, num, shuffle } = window.G4;
  const svg = q(root, 'svg'), task = q(root, 'task'), leg = q(root, 'leg'), out = q(root, 'out'), inp = q(root, 'ans');
  const SPLITS = [[[1, 2], [1, 4], [1, 8], [1, 8]], [[1, 3], [1, 3], [1, 6], [1, 6]], [[1, 4], [1, 4], [1, 4], [1, 4]], [[1, 2], [1, 4], [1, 4]], [[1, 2], [1, 6], [1, 6], [1, 6]], [[3, 8], [3, 8], [1, 8], [1, 8]]];
  const COL = ['#f59e0b', '#38bdf8', '#22c55e', '#f472b6'];
  let parts = [], N = 0, ask = 0, set = 0;
  const fr = (n, d) => '<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 2px;font-size:15px"><span style="border-bottom:2px solid currentColor;padding:0 2px">' + n + '</span><span>' + d + '</span></span>';
  function fresh() {
    set = rnd(0, L.sets.length - 1); parts = shuffle(SPLITS[rnd(0, SPLITS.length - 1)].slice());
    const den = parts.reduce((m, [, d]) => Math.max(m, d), 1), lcm = [2, 3, 4, 6, 8].includes(den) ? (parts.some(p => p[1] === 3 || p[1] === 6) ? 6 : 8) : den;
    N = lcm * rnd(2, 10); ask = rnd(0, parts.length - 1);
    let a0 = -90, g = '';
    parts.forEach(([n, d], i) => {
      const a1 = a0 + 360 * n / d, r = 120, c = 140, t0 = a0 * Math.PI / 180, t1 = a1 * Math.PI / 180, mid = (a0 + a1) / 2 * Math.PI / 180;
      g += '<path d="M' + c + ' ' + c + ' L' + (c + r * Math.cos(t0)).toFixed(1) + ' ' + (c + r * Math.sin(t0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + (c + r * Math.cos(t1)).toFixed(1) + ' ' + (c + r * Math.sin(t1)).toFixed(1) + ' Z" fill="' + COL[i] + '" stroke="#0d1016" stroke-width="3"/>';
      g += '<text x="' + (c + 74 * Math.cos(mid)).toFixed(1) + '" y="' + (c + 74 * Math.sin(mid) + 8).toFixed(1) + '" font-size="22" font-weight="900" text-anchor="middle" fill="#111">' + n + '/' + d + '</text>';
      a0 = a1;
    });
    svg.innerHTML = g;
    leg.innerHTML = parts.map((p, i) => '<span style="display:inline-flex;align-items:center;gap:5px;margin:3px 8px;font-size:16px"><span style="width:16px;height:16px;border-radius:4px;background:' + COL[i] + ';display:inline-block"></span>' + L.sets[set].cats[i] + '</span>').join('');
    task.innerHTML = L.task(L.sets[set].title, N, L.sets[set].cats[ask]);
    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const [n, d] = parts[ask], want = N / d * n, v = num(inp.value); if (v === null) return;
    out.className = 'g4-out ' + (v === want ? 'good' : 'bad');
    out.innerHTML = v === want ? L.good(fr(n, d), N, want) : L.bad(fr(n, d), N, d);
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};

/* 1604 Experiment: predict the most likely outcome, then do 20 trials with a coin, a die or a spinner and tally the results. */
exports.s1604 = function (L, root) {
  const { q, rnd } = window.G4;
  const tools = q(root, 'tools'), pred = q(root, 'pred'), tb = q(root, 'tb'), out = q(root, 'out'), vis = q(root, 'vis');
  const SP = [['red', 'red', 'blue', 'green']]; // red is half the spinner
  let tool = 'coin', counts = {}, trials = 0, guess = null;
  const outcomes = () => tool === 'coin' ? ['H', 'T'] : tool === 'die' ? ['1', '2', '3', '4', '5', '6'] : ['red', 'blue', 'green'];
  const fair = () => tool !== 'spin';
  function draw() {
    tools.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tool));
    pred.innerHTML = outcomes().map(o => '<button class="g4-btn ghost" data-p="' + o + '" aria-pressed="' + (guess === o) + '">' + L.out[o] + '</button>').join('') + '<button class="g4-btn ghost" data-p="eq" aria-pressed="' + (guess === 'eq') + '">' + L.equal + '</button>';
    const max = Math.max(1, ...outcomes().map(o => counts[o] || 0));
    tb.innerHTML = '<table style="margin:6px auto;border-collapse:collapse;font-size:17px">' + outcomes().map(o => { const n = counts[o] || 0; return '<tr><td style="padding:2px 8px;font-weight:800">' + L.out[o] + '</td><td style="padding:2px 6px;min-width:120px"><div style="height:16px;width:' + (n / max * 120) + 'px;background:#fbbf24;border-radius:4px"></div></td><td style="padding:2px 8px">' + n + '</td></tr>'; }).join('') + '</table><p style="text-align:center;margin:2px 0">' + L.trials(trials) + '</p>';
    vis.innerHTML = tool === 'spin' ? '<svg viewBox="0 0 100 100" width="90" aria-label="' + L.spinLab + '"><path d="M50 50 L50 5 A45 45 0 0 1 50 95 Z" fill="#ef4444"/><path d="M50 50 L50 95 A45 45 0 0 1 5 50 Z" fill="#3b82f6"/><path d="M50 50 L5 50 A45 45 0 0 1 50 5 Z" fill="#22c55e"/></svg>' : tool === 'coin' ? '<span style="font-size:48px">🪙</span>' : '<span style="font-size:48px">🎲</span>';
  }
  function setTool(t) { tool = t; counts = {}; trials = 0; guess = null; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }
  function run() {
    if (!guess) { out.className = 'g4-out'; out.innerHTML = L.predictFirst; return; }
    for (let i = 0; i < 20; i++) { const o = tool === 'coin' ? ['H', 'T'][rnd(0, 1)] : tool === 'die' ? String(rnd(1, 6)) : SP[0][rnd(0, 3)]; counts[o] = (counts[o] || 0) + 1; }
    trials += 20; draw();
    const right = fair() ? 'eq' : 'red', ok = guess === right;
    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + (fair() ? L.whyFair(tool) : L.whySpin) + ' ' + L.more;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) return setTool(b.dataset.t);
    if (b.dataset.p) { guess = b.dataset.p; draw(); return; }
    if (b.dataset.k === 'run') run(); else if (b.dataset.k === 'new') setTool(tool);
  });
  setTool(['coin', 'die', 'spin'][rnd(0, 2)]);
};
