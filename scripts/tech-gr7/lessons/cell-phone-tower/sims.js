TK.fill({
  face() {
    const { C, W, line, dot, text, rect, svg, poly, arrow } = TK, X = (s, v) => 210 + s * (64 - 44 * v), Y = v => 254 - 206 * v, q = (x, y, n) => dot(x, y, 14, '#1e293b', C.ful) + text(x, y + 6, n, 17, '#fde047');
    let s = ''; for (let i = 0; i < 3; i++) { const a = i / 3, b = (i + 1) / 3; s += line(X(-1, a), Y(a), X(1, b), Y(b), 5, C.eff) + line(X(-1, b), Y(b), X(1, b), Y(b), 6, C.water); }
    s += line(X(-1, 0), Y(0), X(-1, 1), Y(1), 8, C.water) + line(X(1, 0), Y(0), X(1, 1), Y(1), 8, C.water) + line(X(-1, 0), Y(0), X(1, 0), Y(0), 6, C.water) + line(210, Y(1), 210, 22, 4, C.ink) + rect(198, 20, 24, 8, C.ink);
    s += [[-1, 1 / 3, 1], [1, 1 / 3, -1], [-1, 2 / 3, 1], [1, 2 / 3, -1]].map(g => poly([[X(g[0], g[1]), Y(g[1])], [X(g[0], g[1]) + g[2] * 22, Y(g[1])], [X(g[0], g[1] - .1), Y(g[1] - .1)]], '#e2b26f', C.bg, 1)).join('') + rect(128, 256, 164, 12, C.wood, 'rx="3"');
    s += line(120, Y(1), 180, Y(1), 1, C.dark) + arrow(104, 150, 104, Y(1), C.soft, 2.4) + arrow(104, 150, 104, 254, C.soft, 2.4) + rect(80, 140, 48, 24, C.bg) + text(104, 158, '500', 17) + arrow(210, 288, 146, 288, C.soft, 2.4) + arrow(210, 288, 274, 288, C.soft, 2.4) + rect(186, 277, 48, 22, C.bg) + text(210, 294, '250', 17);
    return svg(420, 306, W('One face of a model tower with an antenna, diagonal members, gussets, legs and a wide base', 'Een kant van ’n modeltoring met ’n antenna, diagonale lede, knoopplate, bene en ’n breë basis'), s + line(224, 24, 300, 24, 1.5, C.ful) + q(314, 24, 1) + line(216, 68, 300, 72, 1.5, C.ful) + q(314, 72, 2) + line(238, 122, 312, 122, 1.5, C.ful) + q(326, 122, 3) + line(264, 214, 326, 190, 1.5, C.ful) + q(340, 186, 4) + line(292, 262, 340, 252, 1.5, C.ful) + q(354, 248, 5) + text(18, 32, W('Scale 1:5, mm', 'Skaal 1:5, mm'), 15, C.ful, 'start'));
  }
});
/* Explore 1: The Wind Test. A paper tower of 60 cm in three storeys. Thin dowels take half a sheet each, thick ones a whole sheet.
   Dowels: 12 in the legs, 12 cross members, and 12 more for every diagonal in a panel. It topples when tan(tilt) = half the base ÷ 45 cm. */
(function(){
  const { $ } = TK; let c = 'none', r = 'thin', b = 15, tests = 0, stop = 0, lean = 0;
  const res = () => ({ load: { none: 200, one: 600, x: 900 }[c] * (r === 'thick' ? 1.8 : 1), move: { none: 60, one: 8, x: 5 }[c] * 25 / b * (r === 'thick' ? .8 : 1), tilt: Math.atan(b / 2 / 45) * 180 / Math.PI, paper: Math.ceil({ none: 24, one: 36, x: 48 }[c] * (r === 'thick' ? 1 : .5) * (1 + (b - 15) / 100)) });
  function draw(){
    const k = 4.2, y0 = 300, H = 60 * k, B = b * k, w = v => (B / 2) * (1 - v) + 14 * v, X = (s, v) => 190 + s * w(v) + lean * v, Y = v => y0 - H * v, t = r === 'thick' ? 8 : 4.5; let s = TK.bg(380, 330) + TK.line(20, y0 + 4, 360, y0 + 4, 4, '#475569');
    for (let i = 0; i < 3; i++) { const p = i / 3, q = (i + 1) / 3; if (c !== 'none') s += TK.line(X(-1, p), Y(p), X(1, q), Y(q), t - 1, '#4ade80'); if (c === 'x') s += TK.line(X(1, p), Y(p), X(-1, q), Y(q), t - 1, '#4ade80'); s += TK.line(X(-1, q), Y(q), X(1, q), Y(q), t, '#f1f5f9'); }
    s += [-1, 1].map(z => TK.path(`M${[0, 1, 2, 3].map(i => X(z, i / 3).toFixed(1) + ' ' + Y(i / 3).toFixed(1)).join('L')}`, '#f1f5f9', t + 1)).join('') + TK.line(X(-1, 0), Y(0), X(1, 0), Y(0), t, '#f1f5f9') + TK.rect(X(0, 1) - 22, Y(1) - 28, 44, 26, '#fb7185', 'rx="4"') + TK.text(X(0, 1), Y(1) - 9, '500 g', 14, '#1f0a10') + TK.arrow(X(-1, 1) - 78, Y(1) + 12, X(-1, 1) - 12, Y(1) + 12, '#4ade80', 7);
    $('wt-svg').innerHTML = s;
  }
  const idle = () => { if (stop) stop(); lean = 0; draw(); TK.spec('wt-list', T.wtSpec); TK.say('wt-fb', 'info', T.wtStart); };
  $('wt-go').addEventListener('click', () => {
    if (stop) stop(); const q = res(), ok = [q.move <= 10, q.load >= 500, q.tilt >= 15, q.paper <= 27], why = []; tests++; let i = 0;
    stop = TK.run(40, () => { i++; lean = Math.min(120, q.move * 1.6) * Math.min(1, i / 12); draw(); return i < 12; });
    $('wt-list').innerHTML = ''; TK.spec('wt-list', T.wtRes(Math.round(q.move), Math.round(q.load), Math.round(q.tilt), q.paper), ok);
    if (!ok[0] || !ok[1]) why.push(T.wtWeak); if (!ok[2]) why.push(T.wtBase); if (!ok[3]) why.push(T.wtPaper);
    TK.say('wt-fb', why.length ? 'bad' : 'good', why.length ? '<b>' + T.wtNot + '</b> ' + why.join(' ') : T.wtOk(tests));
  });
  TK.seg('wt-c', T.wtC, () => c, v => { c = v; idle(); }); TK.seg('wt-r', T.wtR, () => r, v => { r = v; idle(); }); TK.seg('wt-b', T.wtB, () => b, v => { b = +v; idle(); }); idle();
})();
/* Explore 2: Steps in Order */
TK.order('or-box', { steps: T.orS, ask: T.orAsk, not: T.orNot, end: T.orEnd }, T);
/* Explore 3: Use the Rubric */
G7.cases('ru-box', { cases: T.ruC, ask: T.ruAsk, end: T.ruEnd, tip: T.ruTip }, T);
