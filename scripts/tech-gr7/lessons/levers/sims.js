TK.fill();
/* Explore 1: Move the Rock. A 200 cm pole, a rock of 600 N at the left end, and a learner who can press down with 200 N. */
(function(){
  const $ = id => document.getElementById(id), LOAD = 600, MAX = 200; let lift = 0, timer = 0;
  function draw(){
    const f = +$('rk-f').value, ef = LOAD * f / (200 - f), X = v => 30 + v * 1.6, y = 176, fx = X(f), up = lift * 11, a = Math.atan2(up, fx - X(0)), at = d => [fx + d * Math.cos(a), y + d * Math.sin(a)], L = at(X(0) - fx), R = at(X(200) - fx), ground = 226;
    let s = '<rect width="380" height="280" rx="12" fill="#12151d"/>' + TK.rect(0, ground, 380, 54, '#3b4a35') + `<path d="M${fx.toFixed(1)} ${y + 7}L${(fx - 26).toFixed(1)} ${ground}H${(fx + 26).toFixed(1)}Z" fill="#facc15"/>` + TK.line(L[0], L[1], R[0], R[1], 12, '#c08a4e');
    s += `<path d="M${(L[0] - 24).toFixed(1)} ${(L[1] - 7).toFixed(1)}l-4 -30l18 -26l34 -4l20 22l-2 38Z" fill="#94a3b8" stroke="#cbd5e1" stroke-width="3" stroke-linejoin="round"/>` + TK.text(L[0] + 10, L[1] - 26, '600 N', 16, '#111827');
    s += TK.arrow(R[0], R[1] - 66, R[0], R[1] - 10, '#4ade80', 8) + TK.text(Math.min(340, R[0]), R[1] - 76, Math.round(ef) + ' N', 20, '#4ade80') + TK.text(Math.max(70, Math.min(310, fx)), 252, T.rkFul, 15, '#facc15');
    $('rk-svg').innerHTML = s; $('rk-fl').textContent = T.rkF(f); $('rk-f').setAttribute('aria-valuetext', f + ' cm');
    $('rk-sum').innerHTML = T.rkSum(Math.round(ef), TK.num(LOAD / ef)); return ef;
  }
  function reset(){ clearInterval(timer); lift = 0; draw(); $('rk-fb').className = 's-fb info'; $('rk-fb').textContent = T.rkStart; }
  $('rk-f').addEventListener('input', reset);
  $('rk-go').addEventListener('click', () => {
    clearInterval(timer); lift = 0; const f = +$('rk-f').value, ef = draw(), ok = ef <= MAX + .01, top = Math.min(3.2, 4 * f / (200 - f)) // the far end stops at the ground;
    if (ok) timer = setInterval(() => { lift = Math.min(top, lift + .25); draw(); if (lift >= top) clearInterval(timer); }, 40);
    $('rk-fb').className = 's-fb ' + (ok ? 'good' : 'bad'); $('rk-fb').innerHTML = ok ? T.rkOk(Math.round(ef), TK.num((200 - f) / f)) : T.rkNo(Math.round(ef));
  });
  reset();
})();

/* Explore 2: The Lever Lab */
(function(){
  const $ = id => document.getElementById(id); let k = 1;
  function draw(){
    const p = +$('lv-p').value, l = +$('lv-l').value, L = TK.lever(k, p, l, T.s2aria), ma = +L.ma.toFixed(2);
    $('lv-box').innerHTML = L.svg; $('lv-pl').textContent = T.lvP[k - 1]; $('lv-ll').textContent = T.lvL(l); $('lv-sum').innerHTML = T.lvSum(l, Math.round(L.effort), TK.num(ma, 1));
    $('lv-fb').innerHTML = k === 1 ? (Math.abs(ma - 1) < .01 ? T.lvOne : ma > 1 ? T.lv1big : T.lv1small) : k === 2 ? T.lv2 : T.lv3;
  }
  $('lv-k').innerHTML = T.lvK.map((n, i) => `<button type="button" data-v="${i + 1}" aria-pressed="${i === 0}">${n}</button>`).join(''); segOn($('lv-k'), v => { k = +v; draw(); });
  ['lv-p', 'lv-l'].forEach(i => $(i).addEventListener('input', draw)); draw();
})();

/* Explore 3: Which Class? */
(function(){
  const S = '#cbd5e1', W = '#c08a4e', o = { cap: 'round' }, L = TK.line, D = TK.dot, P = TK.path, v = s => `<svg viewBox="-6 -12 172 132">${s}</svg>`, F = (x, y) => D(x, y, 6, '#facc15'), A = (x, y, X, Y) => TK.arrow(x, y, X, Y, '#4ade80', 5), G = (x, y) => D(x, y, 9, '#fb7185');
  const pic = {
    seesaw: v(L(14, 66, 146, 46, 7, W) + P('M80 58L66 96H94Z', '#facc15', 2, '#facc15') + G(22, 52) + A(138, 14, 138, 38)),
    crowbar: v(L(26, 80, 142, 24, 7, S) + P('M26 80q-14 2 -14 -10', S, 7) + F(46, 76) + G(12, 62) + A(138, 0, 138, 18)),
    hammer: v(L(20, 94, 140, 94, 5, W) + P('M58 90Q40 70 60 60L76 62Q70 82 58 90', S, 4, '#64748b') + L(70, 62, 112, 12, 7, W) + L(38, 74, 38, 92, 3, S) + F(62, 90) + G(38, 74) + A(112, 14, 142, 26)),
    barrow: v(D(28, 82, 13, 'none', S) + L(28, 82, 144, 52, 5, W) + P('M44 48H104L92 68L54 76Z', S, 4, '#64748b') + G(74, 42) + F(28, 82) + A(142, 48, 142, 18)),
    opener: v(P('M30 104V72H66V104', '#38bdf8', 4) + P('M28 68H68', S, 7) + L(26, 58, 146, 36, 7, S) + F(28, 58) + G(62, 58) + A(142, 32, 142, 6)),
    trap: v(L(0, 92, 26, 92, 8, S) + L(134, 92, 160, 92, 8, S) + L(26, 88, 124, 48, 9, W) + F(26, 88) + G(75, 60) + A(122, 40, 122, 8)),
    rod: v(L(22, 96, 142, 18, 5, W) + L(142, 18, 142, 78, 1.5, S) + F(22, 96) + G(142, 86) + A(58, 66, 58, 40)),
    broom: v(L(44, 8, 94, 84, 6, W) + P('M80 88L108 78L122 98L84 106Z', S, 3, '#64748b') + F(44, 10) + G(106, 96) + A(38, 60, 66, 46)),
    arm: v(L(24, 10, 24, 82, 13, '#8d5a34') + L(24, 84, 130, 70, 12, '#8d5a34') + F(24, 84) + G(134, 56) + A(48, 78, 44, 34))
  };
  G7.sort('cl-box', { deck: T.clI.map(([k, p, n, w]) => ({ k, p: pic[p], n, w })), bins: T.clBins, ask: T.clAsk, end: T.clEnd, tip: T.clTip }, T);
})();
