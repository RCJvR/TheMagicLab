TK.fill();
/* Explore 1: Cut the Branch. The branch needs 300 N; a hand can squeeze with 100 N. */
(function(){
  const $ = id => document.getElementById(id), H = { sc: 8, sh: 30 }, NEED = 300, MAX = 100; let tool = 'sc', cut = false;
  function draw(){
    const d = +$('cu-d').value, h = H[tool], ef = NEED * d / h, K = tool === 'sc' ? 15 : 7, px = tool === 'sc' ? 156 : 226, y = 132, a = cut ? .03 : tool === 'sc' ? .24 : .2, blade = 13 * K, hand = h * K * (tool === 'sc' ? 1 : .86);
    let s = '<rect width="380" height="270" rx="12" fill="#12151d"/>'; const bx = px + d * K, r = tool === 'sc' ? 11 : 8;
    const half = k => { const c = Math.cos(a), q = Math.sin(a) * k, T1 = [px + blade * c, y - blade * q], H1 = [px - hand * c, y + hand * q]; return TK.path(`M${px} ${y - 7}L${T1[0].toFixed(1)} ${T1[1].toFixed(1)}L${px} ${y + 7}Z`, '#e2e8f0', 3, '#94a3b8') + TK.line(px, y, H1[0], H1[1], tool === 'sc' ? 9 : 12, tool === 'sc' ? '#38bdf8' : '#c08a4e') + (tool === 'sc' ? `<circle cx="${(H1[0] - 12).toFixed(1)}" cy="${(H1[1] + k * 12).toFixed(1)}" r="17" fill="none" stroke="#38bdf8" stroke-width="8"/>` : ''); };
    s += cut ? TK.dot(bx - 2, y - 30, r, '#8b5e34', '#5b3a1c') + TK.dot(bx + 4, y + 32, r, '#8b5e34', '#5b3a1c') + half(1) + half(-1) : TK.dot(bx, y, r, '#8b5e34', '#d8b07a') + half(1) + half(-1);
    s += TK.dot(px, y, 7, '#facc15') + TK.line(px, 236, bx, 236, 3, '#fb7185') + TK.line(px, 229, px, 243, 3, '#fb7185') + TK.line(bx, 229, bx, 243, 3, '#fb7185') + TK.text((px + bx) / 2, 262, d + ' cm', 17, '#fb7185') + TK.line(px - hand, 236, px - 5, 236, 3, '#4ade80') + TK.line(px - hand, 229, px - hand, 243, 3, '#4ade80') + TK.text(px - hand / 2, 226, h + ' cm', 17, '#4ade80') + TK.text(px, 30, T.cuPiv, 15, '#facc15') + TK.line(px, 38, px, y - 14, 1.5, '#facc15', '4 5');
    $('cu-svg').innerHTML = s; $('cu-dl').textContent = T.cuD(d); $('cu-d').setAttribute('aria-valuetext', d + ' cm'); $('cu-sum').innerHTML = T.cuSum(Math.round(ef), TK.num(NEED / ef)); return ef;
  }
  function reset(){ cut = false; draw(); $('cu-fb').className = 's-fb info'; $('cu-fb').textContent = T.cuStart; }
  $('cu-t').innerHTML = T.cuTool.map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === tool}">${n}</button>`).join(''); segOn($('cu-t'), v => { tool = v; reset(); }); $('cu-d').addEventListener('input', reset);
  $('cu-go').addEventListener('click', () => { const ef = draw(), ok = ef <= MAX; cut = ok; draw(); $('cu-fb').className = 's-fb ' + (ok ? 'good' : 'bad'); $('cu-fb').innerHTML = ok ? T.cuOk(Math.round(ef)) : T.cuNo(Math.round(ef), tool); });
  reset();
})();

/* Explore 2: Sort the Tools */
(function(){
  const v = s => `<svg viewBox="-6 -12 182 134">${s}</svg>`, S = '#cbd5e1', P = TK.path, L = TK.line, F = (x, y) => TK.dot(x, y, 6, '#facc15'), G = (x, y) => TK.dot(x, y, 8, '#fb7185'), A = (x, y, X, Y) => TK.arrow(x, y, X, Y, '#4ade80', 5);
  const X = (h, j, w = 7) => L(80 - h, 55 - h * .36, 80 + j, 55 + j * .36, w, S) + L(80 - h, 55 + h * .36, 80 + j, 55 - j * .36, w, S), VEE = (x, y) => L(16, 55, x, y, 7, S) + L(16, 55, x, 110 - y, 7, S);
  const pic = {
    scissors: v(X(50, 66, 6) + '<circle cx="24" cy="34" r="12" fill="none" stroke="#38bdf8" stroke-width="7"/><circle cx="24" cy="76" r="12" fill="none" stroke="#38bdf8" stroke-width="7"/>' + F(80, 55) + G(124, 55) + A(44, 6, 44, 30) + A(44, 104, 44, 80)),
    pliers: v(X(66, 24, 9) + F(80, 55) + G(108, 55) + A(26, 4, 26, 26) + A(26, 106, 26, 84)),
    shears: v(X(70, 74, 6) + L(8, 30, 34, 39, 12, '#c08a4e') + L(8, 80, 34, 71, 12, '#c08a4e') + F(80, 55) + G(118, 55) + A(26, 2, 26, 24) + A(26, 108, 26, 86)),
    nut: v(VEE(152, 28) + F(16, 55) + TK.dot(62, 55, 12, '#b9813f', '#fb7185') + A(140, 0, 140, 22) + A(140, 110, 140, 88)),
    punch: v(P('M12 92H158', S, 9) + L(18, 78, 150, 34, 9, S) + L(64, 64, 64, 90, 8, '#94a3b8') + F(18, 78) + G(64, 84) + A(142, 4, 142, 28)),
    stapler: v(P('M12 94H160', S, 8) + L(18, 80, 154, 60, 12, '#38bdf8') + F(18, 80) + G(152, 82) + A(94, 34, 94, 60)),
    tweezers: v(P('M14 55Q70 16 154 50M14 55Q70 94 154 60', S, 6) + F(14, 55) + G(158, 55) + A(74, 4, 74, 28) + A(74, 106, 74, 82)),
    tongs: v(P('M14 55Q90 0 150 44M14 55Q90 110 150 66', S, 7) + F(14, 55) + TK.dot(148, 55, 11, '#e2933f', '#fb7185') + A(66, 0, 66, 22) + A(66, 110, 66, 88))
  };
  G7.sort('pr-box', { deck: T.prI.map(([k, p, n, w]) => ({ k, p: pic[p], n, w })), bins: T.prBins, ask: T.prAsk, end: T.prEnd, tip: T.prTip }, T);
})();

/* Explore 3: Work the Linkages */
(function(){
  const $ = id => document.getElementById(id), W = '#c08a4e', Z = '#94a3b8'; let k = 'rev';
  const fix = (x, y) => TK.path(`M${x - 15} ${y + 20}L${x} ${y}L${x + 15} ${y + 20}Z`, '#facc15', 3, '#7c5e10') + TK.dot(x, y, 7, '#facc15'), mov = (x, y) => TK.dot(x, y, 7, '#f1f5f9', '#12151d');
  const bar = (x, y, d, L = 70) => { const a = Math.asin(d / L); return [[x + d, y - L * Math.cos(a)], [x - d, y + L * Math.cos(a)]]; };
  function draw(){
    const d = +$('lk-d').value; let s = '<rect width="380" height="290" rx="12" fill="#12151d"/>', out = d;
    if (k === 'rev') { const [a, b] = bar(190, 145, d); s += TK.arrow(a[0] - 110, a[1], a[0] - 10, a[1], '#4ade80', 8) + TK.line(b[0] + 8, b[1], b[0] + 110, b[1], 9, Z) + TK.line(...a, ...b, 14, W) + fix(190, 145) + mov(...a) + mov(...b) + (d ? TK.arrow(b[0] + 100, b[1] + 28, b[0] + 40, b[1] + 28, '#fb7185', 7) : ''); }
    if (k === 'par') { const [a, b] = bar(130, 145, d), [c, e] = bar(256, 145, d); s += TK.arrow(a[0] - 96, a[1], a[0] - 10, a[1], '#4ade80', 8) + TK.line(...b, ...e, 9, Z) + TK.line(c[0], c[1], c[0] + 66, c[1], 9, Z) + TK.line(...a, ...b, 14, W) + TK.line(...c, ...e, 14, W) + fix(130, 145) + fix(256, 145) + [a, b, c, e].map(q => mov(...q)).join('') + (d ? TK.arrow(c[0] + 10, c[1] - 26, c[0] + 64, c[1] - 26, '#fb7185', 7) : ''); }
    if (k === 'bell') { const L = 96, a = Math.asin(d / L), t = [150 + d, 200 - L * Math.cos(a)], r = [150 + L * Math.cos(a), 200 + d]; s += TK.arrow(t[0] - 104, t[1], t[0] - 10, t[1], '#4ade80', 8) + TK.line(r[0], r[1], r[0], r[1] - 118, 9, Z) + TK.path(`M${t[0]} ${t[1]}L150 200L${r[0]} ${r[1]}`, W, 14) + fix(150, 200) + mov(...t) + mov(...r) + (d ? TK.arrow(r[0] + 36, r[1] - 100, r[0] + 36, r[1] - 40, '#fb7185', 7) : ''); }
    if (k === 'lift') {
      // three pairs of arms, each 100 long; the push brings the feet together
      const L = 100, w = 96 - d, h = Math.sqrt(L * L - w * w), x = 190 - w / 2, y = 276, h0 = Math.sqrt(L * L - 96 * 96); out = 3 * (h - h0);
      for (let i = 0; i < 3; i++) s += TK.line(x, y - i * h, x + w, y - (i + 1) * h, 9, W) + TK.line(x + w, y - i * h, x, y - (i + 1) * h, 9, '#e2b26f');
      for (let i = 0; i < 4; i++) s += mov(x, y - i * h) + mov(x + w, y - i * h) + (i < 3 ? mov(190, y - (i + .5) * h) : '');
      s += TK.rect(128, y - 3 * h - 18, 124, 10, Z, 'rx="3"') + TK.arrow(x - 62, y, x - 12, y, '#4ade80', 8) + TK.arrow(x + w + 62, y, x + w + 12, y, '#4ade80', 8) + (d ? TK.arrow(300, y - 20, 300, Math.min(y - 40, y - 3 * h), '#fb7185', 7) : '');
    }
    $('lk-svg').innerHTML = s; $('lk-dl').textContent = T.lkD(d); $('lk-sum').innerHTML = T.lkSum(d, Math.round(out), T.lkDir[k]); $('lk-fb').innerHTML = T.lkFb[k];
  }
  $('lk-k').innerHTML = T.lkK.map(([q, n]) => `<button type="button" data-v="${q}" aria-pressed="${q === k}">${n}</button>`).join(''); segOn($('lk-k'), v => { k = v; draw(); }); $('lk-d').addEventListener('input', draw); draw();
})();
