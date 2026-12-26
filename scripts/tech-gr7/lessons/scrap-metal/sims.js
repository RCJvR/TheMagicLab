/* Explore 1: Sort the Scrapyard */
G7.sort('so-box', { deck: T.soI.map(([k, p, n, w]) => ({ k, p, n, w })), bins: T.soBins, n: 12, ask: T.soAsk, end: T.soEnd, tip: T.soTip }, T);
/* Explore 2: Who Wins, Who Loses */
G7.cases('pe-box', { cases: T.peC, ask: T.peAsk, end: T.peEnd, tip: T.peTip }, T);

/* Explore 3: Plan the Scheme. Example prices per kilogram; a term has 10 weeks. */
(function(){
  const { $ } = TK, PR = [12, 2, 3], GOAL = 2000; let t = 1;
  const v = [['sc-c', T.scC], ['sc-p', T.scP], ['sc-b', T.scB]].map(q => TK.range(q[0], q[1], draw));
  function draw(){
    const kg = v.map(f => f()), inc = kg.map((k, i) => k * PR[i] * 10), cost = t ? 1500 : 0, sum = inc.reduce((a, b) => a + b, 0), net = sum - cost, y0 = 208, k = 160 / 3240, col = ['#94a3b8', '#facc15', '#38bdf8'];
    let s = TK.bg(380, 260) + TK.line(16, y0, 364, y0, 3, '#475569'), x = 34;
    inc.forEach((r, i) => { s += TK.rect(x, y0 - r * k, 44, r * k, col[i]) + TK.text(x + 22, y0 - r * k - 8, 'R' + r, 15) + TK.text(x + 22, 230, T.scN[i], 13, '#cbd5e1'); x += 62; });
    s += TK.rect(x, y0 - cost * k, 44, cost * k, '#fb7185') + (cost ? TK.text(x + 22, y0 - cost * k - 8, '−R' + cost, 15, '#fb7185') : TK.text(x + 22, y0 - 8, 'R0', 15)) + TK.text(x + 26, 230, T.scN[3], 13, '#cbd5e1'); x += 72;
    s += TK.rect(x, y0 - Math.max(0, net) * k, 54, Math.max(0, net) * k, net >= GOAL ? '#4ade80' : '#a3a3a3') + TK.text(x + 27, y0 - Math.max(0, net) * k - 8, (net < 0 ? '−R' : 'R') + Math.abs(net), 17, net < 0 ? '#fb7185' : '#f1f5f9') + TK.text(x + 27, 230, T.scN[4], 14, '#f1f5f9');
    s += TK.line(16, y0 - GOAL * k, 364, y0 - GOAL * k, 2, '#4ade80', '8 6') + TK.text(18, y0 - GOAL * k - 8, T.scGoal, 15, '#4ade80', 'start') + TK.text(362, 252, T.scEx, 13, '#94a3b8', 'end');
    $('sc-svg').innerHTML = s; $('sc-sum').innerHTML = T.scSum(sum, cost, net, Math.round(kg[0] * 70));
    TK.say('sc-fb', net >= GOAL ? 'good' : 'bad', net >= GOAL ? T.scOk : net < 0 ? T.scLoss : t ? T.scCost : T.scMore(GOAL - net));
  }
  TK.seg('sc-t', T.scT, () => t, x => { t = +x; draw(); }); draw();
})();
