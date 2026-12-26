TK.fill({
  folds() {
    const { C, W, path, rect, text, svg, dot } = TK, z = Array.from({ length: 11 }, (_, i) => `${i ? 'L' : 'M'}${164 + i * 9.4} ${i % 2 ? 78 : 118}`).join('');
    return svg(420, 200, W('The same sheet of paper seen from the end: flat, folded and rolled into a tube', 'Dieselfde vel papier van die punt af gesien: plat, gevou en in ’n buis gerol'), path('M24 108H122', C.ink, 4) + path(z, C.ink, 4) + dot(346, 92, 33, 'none', C.ink) + dot(346, 92, 28, 'none', C.ink) +
      [[73, W('Flat', 'Plat'), W('bends easily', 'buig maklik')], [211, W('Folded', 'Gevou'), W('stiff one way', 'een kant styf')], [346, W('Tube', 'Buis'), W('stiff all ways', 'oral styf')]].map(q => text(q[0], 160, q[1], 18) + text(q[0], 183, q[2], 14, C.soft)).join(''));
  },
  brace() {
    const { C, W, path, line, dot, text, svg, arrow, poly } = TK, J = (...p) => p.map(q => dot(q[0], q[1], 6, C.ful)).join('');
    const a = path('M36 160L70 72H158L124 160Z', C.water, 8) + J([36, 160], [70, 72], [158, 72], [124, 160]) + arrow(22, 58, 62, 58, C.load, 6);
    const b = path('M176 160V72H264V160Z', C.water, 8) + line(176, 160, 264, 72, 8, C.eff) + J([176, 160], [176, 72], [264, 72], [264, 160]);
    const g = path('M308 160V72H396V160Z', C.water, 8) + [[308, 72, 1, 1], [396, 72, -1, 1], [308, 160, 1, -1], [396, 160, -1, -1]].map(q => poly([[q[0], q[1]], [q[0] + q[2] * 30, q[1]], [q[0], q[1] + q[3] * 30]], C.eff, C.bg, 1)).join('') + J([308, 72], [396, 72], [308, 160], [396, 160]);
    return svg(420, 212, W('A square frame leans over, one with a diagonal stays square, and one with gussets on the corners stays square', '’n Vierkantige raam val skuins, een met ’n diagonale lid bly vierkantig, en een met knoopplate op die hoeke bly vierkantig'), a + b + g + text(92, 194, W('Square', 'Vierkant'), 17) + text(220, 194, W('Diagonal', 'Diagonaal'), 17, C.eff) + text(352, 194, W('Gussets', 'Knoopplate'), 17, C.eff));
  }
});
/* Explore 1: The Paper Bridge. One A4 sheet over a gap of 20 cm. The higher the folded sheet stands, the more it carries. */
(function(){
  const { $ } = TK, S = { flat: [0, 2], low: [9, 15], high: [20, 35], tube: [22, 45] }; let s = 'flat'; // height in the drawing, coins it can hold
  const c = TK.range('pp-c', T.ppC, draw);
  function draw(){
    const n = c(), [h, max] = S[s], ok = n <= max, y = 138, d = s === 'flat' ? (ok ? 10 + n * 6 : 62) : ok ? n / max * 9 : 60;
    let o = TK.bg(380, 230) + TK.rect(20, y, 60, 78, '#7a5a34', 'rx="4"') + TK.rect(300, y, 60, 78, '#7a5a34', 'rx="4"');
    const top = x => y - h + (ok || s === 'flat' ? d * (1 - ((x - 190) / 130) ** 2) : d * (1 - Math.abs(x - 190) / 130)), X = Array.from({ length: 27 }, (_, i) => 60 + i * 10), P = f => X.map((x, i) => (i ? 'L' : 'M') + x + ' ' + f(x).toFixed(1)).join('');
    if (h) { o += TK.path(P(top) + X.slice().reverse().map(x => `L${x} ${(top(x) + h).toFixed(1)}`).join('') + 'Z', '#94a3b8', 1.5, '#f1f5f9'); if (s !== 'tube') for (let k = 1; k < 3; k++) o += TK.path(P(x => top(x) + h * k / 3), '#cbd5e1', 1.5); else o += TK.path(P(x => top(x) + h * .22), '#cbd5e1', 3); }
    else o += TK.path(P(top), '#f1f5f9', 4);
    const k = Math.ceil(n / 5); for (let i = 0; i < k; i++) { const col = i % 4, row = Math.floor(i / 4), x = 145 + col * 30, Y = ok ? top(x + 14) - 9 - row * 9 : 204 - row * 9; o += TK.rect(x, Y, 27, 8, '#d9a441', 'rx="3" stroke="#7a5310"'); }
    $('pp-svg').innerHTML = o; $('pp-sum').innerHTML = T.ppSum[s]; TK.say('pp-fb', !n ? 'info' : ok ? 'good' : 'bad', !n ? T.ppStart : ok ? T.ppOk(n) : T.ppNo(max));
  }
  TK.seg('pp-s', T.ppS, () => s, v => { s = v; draw(); }); draw();
})();

/* Explore 2: Brace the Frame. Bars of fixed length, pin joints; the two bottom joints stand on the ground. A push moves the frame only if it can move. */
(function(){
  const { $ } = TK; let n = 4, k = 0, P, stop = 0;
  const home = () => { const R = n === 3 ? 84 : 88, a0 = Math.PI / 2 + Math.PI / n; return Array.from({ length: n }, (_, i) => [190 + R * Math.cos(a0 + i * 2 * Math.PI / n), 0 + R * Math.sin(a0 + i * 2 * Math.PI / n)]); };
  const bars = () => Array.from({ length: n }, (_, i) => [i, (i + 1) % n]).concat(Array.from({ length: k }, (_, i) => [0, i + 2]));
  // joints 0 (left) and n-1 (right) are at the bottom and stay where they are
  function solve(push){
    const H = home(), B = bars().map(b => [...b, Math.hypot(H[b[0]][0] - H[b[1]][0], H[b[0]][1] - H[b[1]][1])]), top = Math.floor((n - 1) / 2);
    for (let i = 0; i < 60; i++) { P[top][0] += push / 60; for (let j = 0; j < 120; j++) B.forEach(([a, b, L]) => { const dx = P[b][0] - P[a][0], dy = P[b][1] - P[a][1], d = Math.hypot(dx, dy) || 1, e = (d - L) / d, fa = a === 0 || a === n - 1, fb = b === 0 || b === n - 1, w = fa && fb ? 0 : fa || fb ? 1 : .5; if (!fa) { P[a][0] += dx * e * w; P[a][1] += dy * e * w; } if (!fb) { P[b][0] -= dx * e * w; P[b][1] -= dy * e * w; } }); }
  }
  function draw(){
    const H = home(), y0 = 232 - H[0][1], q = P.map(p => [p[0], p[1] + y0]), top = Math.floor((n - 1) / 2);
    let s = TK.bg(380, 270) + TK.line(30, 240, 350, 240, 4, '#475569') + bars().map(([a, b], i) => TK.line(...q[a], ...q[b], 9, i < n ? '#38bdf8' : '#4ade80')).join('') + q.map(p => TK.dot(p[0], p[1], 7, '#facc15')).join('');
    s += TK.arrow(q[top][0] - 74, q[top][1], q[top][0] - 14, q[top][1], '#fb7185', 8) + TK.text(362, 34, T.frCount(k), 18, '#4ade80', 'end');
    $('fr-svg').innerHTML = s; $('fr-add').disabled = k >= n - 3; $('fr-del').disabled = !k;
  }
  const reset = () => { if (stop) stop(); P = home(); draw(); TK.say('fr-fb', 'info', T.frStart); };
  $('fr-add').addEventListener('click', () => { k++; reset(); }); $('fr-del').addEventListener('click', () => { k--; reset(); });
  $('fr-go').addEventListener('click', () => {
    if (stop) stop(); P = home(); draw(); const ok = k === n - 3; let i = 0;
    stop = TK.run(40, () => { if (!ok) solve(3); else P[Math.floor((n - 1) / 2)][0] = home()[Math.floor((n - 1) / 2)][0] + (i % 2 ? 0 : 1.5); draw(); if (++i > 20) { if (ok) { P = home(); draw(); } return false; } });
    TK.say('fr-fb', ok ? 'good' : 'bad', ok ? (n === 3 ? T.frTri : T.frOk(n, k)) : T.frNo(n - 3 - k));
  });
  TK.seg('fr-n', T.frN, () => n, v => { n = +v; k = 0; reset(); }); reset();
})();

/* Explore 3: Inspect the Towers */
(function(){
  const S = '#cbd5e1', L = (...a) => TK.line(...a, 4, S), v = s => `<svg viewBox="0 0 160 150">${s}</svg>`, X = (a, b, c, d, y, Y) => TK.line(a, y, d, Y, 2.5, '#4ade80') + TK.line(b, y, c, Y, 2.5, '#4ade80');
  const leg = L(50, 146, 70, 20) + L(110, 146, 90, 20) + X(53, 107, 60, 100, 126, 84) + X(60, 100, 66, 94, 84, 46);
  const pic = {
    pylon: v(leg + L(70, 20, 90, 20) + L(66, 46, 26, 46) + L(94, 46, 134, 46) + TK.line(70, 24, 26, 46, 2.5, '#4ade80') + TK.line(90, 24, 134, 46, 2.5, '#4ade80') + L(26, 46, 26, 60) + L(134, 46, 134, 60)),
    pump: v(L(54, 146, 76, 50) + L(106, 146, 84, 50) + X(57, 103, 65, 95, 132, 98) + X(65, 95, 71, 89, 98, 72) + Array.from({ length: 10 }, (_, i) => TK.line(80, 34, 80 + 30 * Math.cos(i * .628), 34 + 30 * Math.sin(i * .628), 6, '#94a3b8')).join('') + TK.dot(80, 34, 5, '#facc15')),
    mine: v(L(92, 146, 92, 34) + L(116, 146, 116, 34) + L(92, 34, 22, 146) + L(92, 34, 116, 34) + TK.line(92, 146, 116, 108, 2.5, '#4ade80') + TK.line(92, 108, 116, 72, 2.5, '#4ade80') + TK.line(92, 72, 116, 34, 2.5, '#4ade80') + TK.line(92, 90, 57, 90, 2.5, '#4ade80') + TK.dot(104, 22, 14, 'none', '#facc15')),
    wall: v(TK.rect(56, 20, 48, 126, '#64748b') + TK.arrow(6, 50, 48, 50, '#fb7185', 6) + TK.arrow(6, 90, 48, 90, '#fb7185', 6)),
    square: v(TK.path('M40 136L60 40H132L112 136Z', S, 6) + [[40, 136], [60, 40], [132, 40], [112, 136]].map(p => TK.dot(p[0], p[1], 5, '#facc15')).join(''))
  };
  G7.cases('tw-box', { cases: T.twC.map(c => ({ ...c, p: pic[c.p] })), ask: T.twAsk, end: T.twEnd, tip: T.twTip }, T);
})();
