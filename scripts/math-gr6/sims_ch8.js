// Grade 6 Math Magician, Chapter 8 sims (data handling). Each is (L, root) => void and may only use window.G4.
const g5 = require('../math-gr5/sims_ch16.js');
exports.pie = g5.pie;
// 804 Pie chart reader, with bigger groups than Grade 5
exports.s804 = eval('(' + g5.s1603.toString().replace('N = lcm * rnd(2, 10)', 'N = lcm * rnd(6, 45)') + ')');

/* Double bar graph (also passed to the sim through L, so it must be self-contained). c: cats, a, b, names:[A,B], step, max, unit. */
exports.dbar = function (c) {
  const L = 52, B = 222, H = 190, W = 336, y = v => B - v / c.max * H, gw = W / c.cats.length, bw = Math.min(34, gw / 2 - 8);
  let s = '';
  for (let v = 0; v <= c.max; v += c.step) s += '<line x1="' + L + '" y1="' + y(v) + '" x2="' + (L + W) + '" y2="' + y(v) + '" stroke="currentColor" stroke-opacity="' + (v ? 0.25 : 1) + '" stroke-width="' + (v ? 1 : 2.5) + '"/><text x="' + (L - 7) + '" y="' + (y(v) + 6) + '" text-anchor="end" font-size="17" fill="currentColor">' + v + '</text>';
  c.cats.forEach((t, i) => {
    const x = L + gw * (i + 0.5);
    s += '<rect x="' + (x - bw) + '" y="' + y(c.a[i]) + '" width="' + bw + '" height="' + (B - y(c.a[i])) + '" fill="#f59e0b" stroke="currentColor" stroke-width="1"/><rect x="' + x + '" y="' + y(c.b[i]) + '" width="' + bw + '" height="' + (B - y(c.b[i])) + '" fill="#0284c7" stroke="currentColor" stroke-width="1"/><text x="' + x + '" y="' + (B + 21) + '" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">' + t + '</text>';
  });
  s += '<text x="6" y="17" font-size="18" fill="currentColor">' + c.unit + '</text>';
  s += '<rect x="90" y="256" width="17" height="17" fill="#f59e0b"/><text x="113" y="270" font-size="17" font-weight="700" fill="currentColor">' + c.names[0] + '</text><rect x="230" y="256" width="17" height="17" fill="#0284c7"/><text x="253" y="270" font-size="17" font-weight="700" fill="currentColor">' + c.names[1] + '</text>';
  return '<svg viewBox="0 0 400 280" style="width:100%;max-width:440px;display:block;margin:8px 0" role="img" aria-label="' + c.names.join(', ') + '">' + s + '</svg>';
};
/* Tally marks */
exports.tally = n => { let s = '', x = 6; for (let i = 1; i <= n; i++) { if (i % 5 === 0) { s += `<path d="M${x - 40} 34 L${x - 2} 8"/>`; x += 14; } else { s += `<path d="M${x} 6 V36"/>`; x += 10; } } return `<svg viewBox="0 0 ${x + 4} 42" style="height:38px;display:inline-block;vertical-align:middle;margin:0 6px" role="img" aria-hidden="true"><g stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none">${s}</g></svg>`; };
/* Pictograph: rows [label, symbols (quarters allowed)], key text. The symbol is a round tree top. */
exports.picto = (rows, key) => {
  const sym = (x, y, f) => `<path d="M${x} ${y} ${f === 1 ? `m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0` : f === 0.5 ? 'V' + (y - 13) + ` A13 13 0 0 0 ${x} ${y + 13} Z` : `V${y - 13} A13 13 0 0 0 ${x - 13} ${y} Z`}" fill="#22a447" stroke="currentColor" stroke-width="1.5"/>`;
  let s = ''; rows.forEach(([t, n], i) => { const y = 24 + i * 36; s += `<text x="4" y="${y + 6}" font-size="17" font-weight="700" fill="currentColor">${t}</text><line x1="0" y1="${y + 18}" x2="400" y2="${y + 18}" stroke="currentColor" stroke-opacity=".3"/>`; for (let k = 0; k < n; k++) s += sym(130 + k * 34, y, Math.min(1, n - k)); });
  const y = 28 + rows.length * 36; s += sym(20, y, 1) + `<text x="42" y="${y + 6}" font-size="17" font-weight="700" fill="currentColor">${key}</text>`;
  return `<svg viewBox="0 0 400 ${y + 20}" style="width:100%;max-width:420px;display:block;margin:8px 0" role="img" aria-hidden="true">${s}</svg>`;
};

/* 801 Sort into intervals: count how many values belong in each interval. */
exports.s801 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const task = q(root, 'task'), data = q(root, 'data'), tb = q(root, 'tb'), out = q(root, 'out');
  let v = [], lo = 0, st = 10, set = -1;
  const inI = (x, i) => x >= lo + i * st && x < lo + (i + 1) * st, nm = i => (lo + i * st) + ' – ' + (lo + (i + 1) * st - 1);
  const show = hi => { data.innerHTML = v.map(x => '<span style="display:inline-block;min-width:34px;text-align:center;margin:3px;padding:4px 5px;border:2px solid ' + (hi !== undefined && inI(x, hi) ? '#f59e0b;background:rgba(245,158,11,.25)' : 'rgba(148,163,184,.5)') + ';border-radius:6px;font-size:18px;font-weight:800">' + x + '</span>').join(''); };
  function fresh() {
    const o = set; do set = rnd(0, L.sets.length - 1); while (set === o);
    [, lo, st] = L.sets[set]; v = Array.from({ length: rnd(13, 18) }, () => rnd(lo, lo + 4 * st - 1)); v[0] = lo + st; v[1] = lo + 2 * st - 1; v.sort(() => Math.random() - 0.5);
    task.innerHTML = L.sets[set][0]; show();
    tb.innerHTML = '<table style="margin:8px auto;border-collapse:collapse;font-size:18px"><tr><th style="padding:4px 14px;text-align:left">' + L.int + '</th><th style="padding:4px 10px">' + L.freq + '</th></tr>' + [0, 1, 2, 3].map(i => '<tr><td style="padding:3px 14px;font-weight:800">' + nm(i) + '</td><td style="padding:3px 10px;text-align:center"><input class="g4-input" data-i="' + i + '" inputmode="numeric" aria-label="' + nm(i) + '" style="width:64px"></td></tr>').join('') + '</table>';
    out.className = 'g4-out'; out.innerHTML = L.ask(v.length);
  }
  function check() {
    let first = -1, sum = 0;
    [0, 1, 2, 3].forEach(i => { const e = tb.querySelector('[data-i="' + i + '"]'), n = num(e.value), w = v.filter(x => inI(x, i)).length; sum += w; e.style.borderColor = n === w ? '#22c55e' : '#f43f5e'; if (n !== w && first < 0) first = i; });
    show(first < 0 ? undefined : first); out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad');
    out.innerHTML = first < 0 ? L.good(sum) : L.bad(nm(first), lo + first * st, lo + (first + 1) * st - 1);
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 802 Order and find: tap the numbers from small to big, then type the median and the mode. */
exports.s802 = function (L, root) {
  const { q, rnd, num, shuffle } = window.G4;
  const task = q(root, 'task'), box = q(root, 'box'), line = q(root, 'line'), med = q(root, 'med'), mod = q(root, 'mod'), out = q(root, 'out');
  let v = [], done = [], set = 0, md = 0, mo = 0;
  const say = (c, t) => { out.className = 'g4-out' + (c ? ' ' + c : ''); out.innerHTML = t; };
  function draw(mark) {
    box.innerHTML = v.map((x, i) => done.includes(i) ? '' : '<button class="g4-btn ghost" data-i="' + i + '" style="min-width:58px;font-size:20px">' + x + '</button>').join('');
    const mid = (v.length - 1) / 2;
    line.innerHTML = v.map((_, i) => '<span style="display:inline-block;min-width:34px;height:36px;line-height:34px;margin:2px;text-align:center;font-size:18px;font-weight:800;border-bottom:4px solid ' + (mark && i === mid ? '#f59e0b' : 'rgba(148,163,184,.6)') + '">' + (i < done.length ? v[done[i]] : '') + '</span>').join('');
  }
  function fresh() {
    const n = [5, 7, 7, 9][rnd(0, 3)], o = set; do set = rnd(0, L.sets.length - 1); while (set === o); const [, a, b] = L.sets[set], s = new Set(); while (s.size < n - 1) s.add(rnd(a, b));
    v = [...s]; mo = v[rnd(0, v.length - 1)]; v.push(mo); if (n === 9) { const i = v.findIndex(x => x !== mo); v[i] = mo; }
    const so = v.slice().sort((x, y) => x - y); md = so[(n - 1) / 2]; v = shuffle(v); done = []; med.value = mod.value = ''; med.style.borderColor = mod.style.borderColor = '';
    task.innerHTML = L.sets[set][0]; draw(); say('', L.ask);
  }
  function check() {
    if (done.length < v.length) return say('bad', L.first);
    const a = num(med.value) === md, b = num(mod.value) === mo; med.style.borderColor = a ? '#22c55e' : '#f43f5e'; mod.style.borderColor = b ? '#22c55e' : '#f43f5e'; draw(true);
    say(a && b ? 'good' : 'bad', a && b ? L.good(md, mo) : !a ? L.badMed((v.length - 1) / 2) : L.badMod);
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.i) { const i = +b.dataset.i, rest = v.filter((_, j) => !done.includes(j)); if (v[i] !== Math.min(...rest)) return say('bad', L.small(v[i])); done.push(i); draw(); return say('', done.length === v.length ? L.now : L.ask); }
    if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 803 Graph questions: a new double bar graph each time with one question. */
exports.s803 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const title = q(root, 'title'), g = q(root, 'g'), task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');
  let c = {}, k = 0, i = 0, w = 0, set = -1;
  const sum = a => a.reduce((x, y) => x + y, 0);
  function fresh() {
    const o = set; do set = rnd(0, L.sets.length - 1); while (set === o);
    const s = L.sets[set], step = s[4]; let r = () => rnd(2, 15) * step / 2;
    do c = { cats: s[2], names: s[1], unit: s[3], step, max: step * 8, a: s[2].map(r), b: s[2].map(r) }; while (c.a.some((x, j) => x === c.b[j]) || sum(c.a) <= sum(c.b));
    const ok = k; do k = rnd(0, 4); while (k === ok); i = rnd(0, c.cats.length - 1);
    w = k === 0 ? c.a[i] : k === 1 ? Math.abs(c.a[i] - c.b[i]) : k === 2 ? sum(c.b) : k === 3 ? c.a[i] + c.b[i] : sum(c.a) - sum(c.b);
    title.innerHTML = s[0]; g.innerHTML = L.dbar(c); task.innerHTML = L.task(k, c.names[0], c.names[1], c.cats[i], c.unit); inp.value = ''; inp.style.borderColor = ''; out.className = 'g4-out'; out.innerHTML = L.ask(step / 2);
  }
  function check() {
    const ok = num(inp.value) === w; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; out.className = 'g4-out ' + (ok ? 'good' : 'bad');
    const A = c.a[i], B = c.b[i], how = k === 0 ? '' : k === 1 ? Math.max(A, B) + ' − ' + Math.min(A, B) + ' = ' + w : k === 2 ? c.b.join(' + ') + ' = ' + w : k === 3 ? A + ' + ' + B + ' = ' + w : sum(c.a) + ' − ' + sum(c.b) + ' = ' + w;
    out.innerHTML = ok ? L.good + ' ' + how : L.bad(k, c.step / 2);
  }
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });
  fresh();
};
