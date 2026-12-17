// Grade 6 Math Magician, Chapter 9 sims (patterns). Each is (L, root) => void and may only use window.G4.
const g5 = require('../math-gr5/sims_ch14.js');
const adapt = (fn, pairs) => { let s = fn.toString(); pairs.forEach(([a, b]) => { if (!s.includes(a)) throw new Error('Grade 5 sim changed: ' + a); s = s.split(a).join(b); }); return eval('(' + s + ')'); };

// 901 Fill the gaps: Grade 5 sim + sequences with neither a constant difference nor a constant ratio
exports.s901 = adapt(g5.s1401, [
  ['const r = rnd(0, 3);', 'const r = rnd(0, 4);'],
  ["else { kind = 'div';", "else if (r === 4) { kind = 'grow'; step = rnd(1, 3); const s = rnd(1, 40), f = rnd(1, 6); seq = [0, 1, 2, 3, 4, 5].map(i => s + f * i + step * i * (i - 1) / 2); }\n    else { kind = 'div';"],
  ['gaps = shuffle([1, 2, 3, 4, 5]).slice(0, 2);', "gaps = kind === 'grow' ? [4, 5] : shuffle([1, 2, 3, 4, 5]).slice(0, 2);"]
]);
// 902 Flow machine: bigger multipliers and inputs
exports.s902 = adapt(g5.s1402, [['a = rnd(2, 9); b = rnd(1, 12)', 'a = rnd(3, 15); b = rnd(5, 40)'], ['rnd(1, 12); if (!pool', 'rnd(1, 15); if (!pool'], ['width:52px', 'width:54px;padding:8px 3px;text-align:center']]);
// 904 Matchstick patterns: rows of squares and triangles, and growing squares and hexagons
exports.s904 = adapt(g5.s1403, [['{ sq: [3, 1], tri: [2, 1], house: [4, 1] }', '{ sq: [3, 1], tri: [2, 1], gsq: [4, 0], hex: [6, 0] }'], ["['sq', 'tri', 'house'][rnd(0, 2)]", "['sq', 'tri', 'gsq', 'hex'][rnd(0, 3)]"], ['[10, 20, 50][rnd(0, 2)]', '[10, 20, 50, 100][rnd(0, 3)]'], ['padding:3px 4px"', 'padding:3px 4px;text-align:center"'], ['width:50px', 'width:52px;padding:8px 3px;text-align:center'], ['L.sticks(kind, 3, 320, L.stage)', 'L.sticks(kind, 3, 400, L.stage)']]);

/* Stages 1 to k of a matchstick pattern (self-contained: it also goes to the sim through L). */
exports.sticks = function (kind, k, w, lab) {
  const h = Math.sqrt(3) / 2, stage = n => {
    const s = []; let W = n, H = 1;
    if (kind === 'sq') for (let i = 0; i <= n; i++) { s.push([i, 0, i, 1]); if (i < n) s.push([i, 0, i + 1, 0], [i, 1, i + 1, 1]); }
    else if (kind === 'tri') { W = (n + 1) / 2; H = h; const P = j => [j / 2, j % 2 ? 0 : h]; for (let j = 0; j <= n; j++) { s.push([...P(j), ...P(j + 1)]); if (j < n) s.push([...P(j), ...P(j + 2)]); } }
    else {
      const C = kind === 'gsq' ? [[0, 0], [n, 0], [n, n], [0, n]] : [0, 1, 2, 3, 4, 5].map(i => [n + n * Math.cos(i * Math.PI / 3), n * h + n * Math.sin(i * Math.PI / 3)]); W = kind === 'gsq' ? n : 2 * n; H = kind === 'gsq' ? n : 2 * n * h;
      C.forEach((a, i) => { const b = C[(i + 1) % C.length]; for (let j = 0; j < n; j++) s.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, a[0] + (b[0] - a[0]) * (j + 1) / n, a[1] + (b[1] - a[1]) * (j + 1) / n]); });
    }
    return { s, W, H };
  };
  const S = []; for (let n = 1; n <= k; n++) S.push(stage(n));
  const minW = kind === 'hex' ? 2 : 1.6, tot = S.reduce((t, a) => t + Math.max(a.W, minW), 0), u = Math.min(46, (400 - 16 - 22 * (k - 1)) / tot), H = Math.max(...S.map(a => a.H)) * u;
  let x = (400 - tot * u - 22 * (k - 1)) / 2, g = '';
  S.forEach((a, i) => {
    const cw = Math.max(a.W, minW) * u, ox = x + (cw - a.W * u) / 2, oy = 10 + H - a.H * u;
    a.s.forEach(([x1, y1, x2, y2]) => { const p = 0.09, X = t => (ox + (x1 + (x2 - x1) * t) * u).toFixed(1), Y = t => (oy + (y1 + (y2 - y1) * t) * u).toFixed(1); g += '<line x1="' + X(p) + '" y1="' + Y(p) + '" x2="' + X(1 - p) + '" y2="' + Y(1 - p) + '" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="' + X(1 - p) + '" cy="' + Y(1 - p) + '" r="3.6" fill="#ef4444"/>'; });
const tx = (y, t, b) => '<text x="' + (x + cw / 2).toFixed(1) + '" y="' + (H + y).toFixed(1) + '" text-anchor="middle" font-size="17" font-weight="' + b + '" fill="currentColor">' + t + '</text>'; g += tx(34, lab, 500) + tx(54, i + 1, 800);
    x += cw + 22;
  });
  return '<svg viewBox="0 0 400 ' + (H + 62).toFixed(0) + '" style="width:100%;max-width:' + w + 'px;display:block;margin:8px auto" role="img" aria-label="' + lab + ' 1 – ' + k + '">' + g + '</svg>';
};

/* 903 Rule detective: fill in the rule (x a, + or − b); Check puts every input through the rule of the learner. */
exports.s903 = function (L, root) {
  const { q, rnd, num } = window.G4;
  const tb = q(root, 'tb'), ia = q(root, 'a'), ib = q(root, 'b'), op = q(root, 'op'), out = q(root, 'out');
  let a = 2, b = 1, s = 1; const X = [1, 2, 3, 4, 10], f = x => a * x + b;
  function table(mine) {
    const td = (t, c) => '<td style="padding:4px 7px;text-align:center;border:1px solid rgba(148,163,184,.5)' + (c ? ';color:' + c : '') + '">' + t + '</td>', th = t => '<th style="padding:4px 6px;text-align:left;border:1px solid rgba(148,163,184,.5);font-size:15px">' + t + '</th>';
    tb.innerHTML = '<table style="margin:8px auto;border-collapse:collapse;font-size:19px;font-weight:800"><tr>' + th(L.input) + X.map(x => td(x)).join('') + '</tr><tr>' + th(L.output) + X.map(x => td(f(x))).join('') + '</tr>' + (mine ? '<tr>' + th(L.yours) + X.map(x => { const v = mine(x); return td(v, v === f(x) ? '#22c55e' : '#f43f5e'); }).join('') + '</tr>' : '') + '</table>';
  }
  function fresh() {
    const o = a; do a = rnd(2, 12); while (a === o); b = rnd(1, 15); if (rnd(0, 2) === 0) b = -rnd(1, a - 1);
    s = 1; op.textContent = '+'; ia.value = ib.value = ''; ia.style.borderColor = ib.style.borderColor = ''; table(); out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  function check() {
    const p = num(ia.value), r = num(ib.value); if (p === null || r === null) { out.className = 'g4-out bad'; out.innerHTML = L.both; return; }
    const okA = p === a, okB = r * s === b; ia.style.borderColor = okA ? '#22c55e' : '#f43f5e'; ib.style.borderColor = okB ? '#22c55e' : '#f43f5e'; table(x => p * x + r * s);
    out.className = 'g4-out ' + (okA && okB ? 'good' : 'bad'); out.innerHTML = okA && okB ? L.good(a, (b < 0 ? '− ' : '+ ') + Math.abs(b)) : !okA ? L.badA(f(1), f(2), f(3)) : L.badB(a, f(1));
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.k === 'op') { s = -s; op.textContent = s > 0 ? '+' : '−'; } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* Static flow diagram: inputs, rule boxes, outputs. */
exports.flow = (ins, boxes, outs) => {
  const n = ins.length, H = n * 34 + 12, mid = H / 2, bw = 62, gap = 22, x0 = 92, tw = boxes.length * bw + (boxes.length - 1) * gap, W = x0 + tw + 92, y = i => 23 + i * 34;
  let s = '<g stroke="currentColor" stroke-width="2" stroke-opacity=".7">';
  ins.forEach((_, i) => { s += `<line x1="46" y1="${y(i)}" x2="${x0}" y2="${mid}"/><line x1="${x0 + tw}" y1="${mid}" x2="${W - 46}" y2="${y(i)}"/>`; });
  for (let j = 1; j < boxes.length; j++) s += `<line x1="${x0 + j * (bw + gap) - gap}" y1="${mid}" x2="${x0 + j * (bw + gap)}" y2="${mid}"/>`;
  s += '</g>';
  ins.forEach((v, i) => { s += `<text x="40" y="${y(i) + 6}" text-anchor="end" font-size="19" font-weight="800" fill="currentColor">${v}</text><text x="${W - 40}" y="${y(i) + 6}" font-size="19" font-weight="800" fill="currentColor">${outs[i]}</text>`; });
  boxes.forEach((t, j) => { const x = x0 + j * (bw + gap); s += `<rect x="${x}" y="${mid - 22}" width="${bw}" height="44" fill="none" stroke="#f59e0b" stroke-width="3"/><text x="${x + bw / 2}" y="${mid + 7}" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">${t}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H}" style="width:${W}px;max-width:100%;display:block;margin:8px 0" role="img" aria-hidden="true">${s}</svg>`;
};
