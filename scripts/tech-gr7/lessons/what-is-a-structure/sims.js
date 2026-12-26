TK.fill({
  types() {
    const { C, W, path, dot, line, rect, text, svg } = TK;
    const shell = path('M34 150a42 56 0 0 1 84 0a42 36 0 0 1 -84 0Z', C.ink, 7, '#1d2432') + path('M52 142a24 34 0 0 1 16 -28', C.soft, 3);
    const P = [[176, 184], [244, 184], [192, 134], [228, 134], [204, 92], [216, 92]], M = [[0, 2], [1, 3], [2, 4], [3, 5], [0, 3], [1, 2], [2, 3], [2, 5], [3, 4], [4, 5], [0, 1]];
    const frame = M.map(m => line(...P[m[0]], ...P[m[1]], 5, C.water)).join('') + P.map(p => dot(...p, 5, C.ink)).join('');
    const solid = path('M300 184L326 92H352L390 184Z', C.steel, 4, '#64748b');
    return svg(420, 246, W('An egg, a tower and a dam wall: a shell, a frame and a solid structure', '’n Eier, ’n toring en ’n damwal: ’n dop-, ’n raam- en ’n soliede struktuur'), line(16, 188, 404, 188, 3, C.dark) + shell + frame + solid +
      [[76, W('Shell', 'Dop'), W('an egg', '’n eier')], [210, W('Frame', 'Raam'), W('a tower', '’n toring')], [345, W('Solid', 'Solied'), W('a dam wall', '’n damwal')]].map(q => text(q[0], 214, q[1], 18) + text(q[0], 236, q[2], 15, C.soft)).join(''));
  }
});
/* Explore 1: Four Jobs */
G7.sort('jb-box', { deck: T.jbI.map(([k, p, n, w]) => ({ k, p, n, w })), bins: T.jbBins, n: 10, ask: T.jbAsk, end: T.jbEnd, tip: T.jbTip }, T);

/* Explore 2: Cross the Stream. A pine plank of 300 × 38 mm; every learner weighs 400 N and stands in the middle of the longest gap.
   Sag = F·L³ ÷ (48·E·I) with E = 9 GPa, so 1 learner on a 2 m gap bends it 5 mm. */
(function(){
  const { $ } = TK; let n = 1, r = 0;
  const w = TK.range('pl-w', T.plW, draw);
  function draw(){
    const L = w(), gap = r ? L / 2 : L, sag = 400 * n * gap ** 3 / (48 * 12346) * 1000, px = 68, W = px * L, x0 = 190 - W / 2, x1 = 190 + W / 2, y = 132, load = x0 + (r ? W / 4 : W / 2), d = Math.min(46, sag * .5), e0 = x0, e1 = r ? 190 : x1;
    let s = TK.bg(380, 250) + TK.rect(0, y + 60, 380, 58, '#1d4e73') + TK.path(`M0 ${y + 10}H${x0}V${y + 90}H0Z`, 'none', 0, '#5b4a35') + TK.path(`M380 ${y + 10}H${x1}V${y + 90}H380Z`, 'none', 0, '#5b4a35');
    if (r) s += TK.path(`M172 ${y + 96}L178 ${y + 10}H202L210 ${y + 96}Z`, '#94a3b8', 3, '#64748b');
    // the plank: straight outside the loaded gap, a smooth dip in it
    s += TK.path(`M${x0 - 22} ${y + 4}H${e0}Q${load} ${(y + 4 + d * 2).toFixed(1)} ${e1} ${y + 4}H${x1 + 22}`, '#c08a4e', 11);
    for (let i = 0; i < n; i++) { const x = load + (i - (n - 1) / 2) * 25, b = y - 2 + d; s += TK.line(x - 4, b, x - 3, b - 24, 6, '#3b82f6') + TK.line(x + 4, b, x + 3, b - 24, 6, '#3b82f6') + TK.line(x, b - 28, x, b - 46, 15, ['#f59e0b', '#4ade80', '#f472b6'][i]) + TK.dot(x, b - 64, 9, '#8d5a34'); }
    s += TK.arrow(190, 232, x0 + 3, 232, '#cbd5e1', 3) + TK.arrow(190, 232, x1 - 3, 232, '#cbd5e1', 3) + TK.rect(158, 218, 64, 26, '#1d4e73') + TK.text(190, 238, TK.num(L) + ' m', 18);
    $('pl-svg').innerHTML = s; const mm = Math.round(sag); $('pl-sum').innerHTML = T.plSum(TK.num(gap, 2), mm < 1 ? TK.num(sag) : mm);
    TK.say('pl-fb', sag <= 15 ? 'good' : 'bad', sag <= 15 ? (r ? T.plRock : T.plOk) : T.plNo);
  }
  TK.seg('pl-n', T.plN, () => n, v => { n = +v; draw(); }); TK.seg('pl-r', T.plR, () => r, v => { r = +v; draw(); }); draw();
})();

/* Explore 3: Shell, Frame or Solid */
G7.sort('ty-box', { deck: T.tyI.map(([k, p, n, w]) => ({ k, p, n, w })), bins: T.tyBins, n: 10, ask: T.tyAsk, end: T.tyEnd, tip: T.tyTip }, T);
