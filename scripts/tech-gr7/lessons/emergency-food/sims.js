/* Explore 1: Pack the Food */
G7.sort('pk-box', { deck: T.pkI.map(([k, p, n, w]) => ({ k, p, n, w })), bins: T.pkBins, n: 10, ask: T.pkAsk, end: T.pkEnd, tip: T.pkTip }, T);
/* Explore 2: Plan the Ration. Per gram: maize meal 15,1 kJ, 0,08 g protein, 1,5 c; dried beans 14 kJ, 0,22 g, 4 c; oil 37 kJ, 0 g, 3,5 c. */
(function(){
  const { $ } = TK, P = [[15.1, .08, .015], [14, .22, .04], [37, 0, .035]], col = ['#facc15', '#c2703d', '#fde68a'], v = [['ra-m', T.raM], ['ra-b', T.raB], ['ra-o', T.raO]].map(q => TK.range(q[0], q[1], draw));
  function draw(){
    const g = v.map(f => f()), tot = [0, 1, 2].map(k => g.reduce((a, x, i) => a + x * P[i][k], 0)), goal = [8700, 50, 12], max = [13000, 75, 18]; let s = TK.bg(380, 290);
    goal.forEach((G, k) => { const y = 44 + k * 84, W = 344, q = x => Math.min(1, x / max[k]) * W; s += TK.text(18, y - 10, T.raN[k], 16, '#f1f5f9', 'start') + TK.text(362, y - 10, T.raV[k](tot[k]), 17, (k < 2 ? tot[k] >= G : tot[k] <= G) ? '#4ade80' : '#fb7185', 'end') + TK.rect(18, y, W, 26, '#1e293b', 'rx="4"'); let x = 18; g.forEach((m, i) => { const w = Math.min(q(m * P[i][k]), 18 + W - x); if (w > 0) { s += TK.rect(x, y, w, 26, col[i]); x += w; } }); s += TK.line(18 + q(G), y - 5, 18 + q(G), y + 31, 4, k < 2 ? '#4ade80' : '#fb7185') + TK.text(18 + q(G), y + 47, T.raG[k], 13, '#cbd5e1'); });
    [[18, 0], [150, 1], [262, 2]].forEach(q => { s += TK.rect(q[0], 268, 14, 14, col[q[1]], 'rx="3"') + TK.text(q[0] + 20, 280, T.raI[q[1]], 14, '#cbd5e1', 'start'); });
    $('ra-svg').innerHTML = s; $('ra-sum').innerHTML = T.raSum(...g.map(x => TK.num(x / 10)));
    const r = [tot[0] >= 8700, tot[1] >= 50, tot[2] <= 12.001]; TK.spec('ra-list', T.raS, r); TK.say('ra-fb', r.every(Boolean) ? 'good' : 'info', r.every(Boolean) ? T.raOk : !r[2] ? T.raH[2] : !r[1] ? T.raH[1] : T.raH[0]);
  }
  draw();
})();
/* Explore 3: Cook a Bean Stew */
TK.order('st-box', { steps: T.stS, ask: T.stAsk, not: T.stNot, end: T.stEnd }, T);
