const wheel = (x, y, r) => TK.dot(x, y, r, '#475569', '#cbd5e1') + TK.dot(x, y, 5, '#facc15');
TK.fill({
  crank() {
    const { C, W, line, path, dot, text, rect, arrow, svg } = TK;
    return svg(420, 262, W('A crank seen from the side: the axle is the fulcrum, the rope is the load and the hand is the effort', '’n Kruk van die kant af gesien: die as is die draaipunt, die tou is die las en die hand is die inspanning'),
      dot(120, 104, 40, '#8a5a2b', C.wood) + line(120, 104, 330, 104, 13, C.steel) + line(330, 104, 330, 78, 11, C.wood) + line(160, 104, 160, 176, 5, C.ink) + rect(134, 176, 52, 44, C.load, 'rx="5"') + dot(120, 104, 8, C.ful) + arrow(330, 170, 330, 118, C.eff, 8) +
      text(120, 48, W('FULCRUM', 'DRAAIPUNT'), 15, C.ful) + line(120, 54, 120, 92, 1.5, C.ful) + text(160, 242, W('LOAD', 'LAS'), 15, C.load) + text(330, 194, W('EFFORT', 'INSPANNING'), 15, C.eff) + text(248, 92, W('crank', 'kruk'), 16, C.soft) + text(66, 160, W('drum', 'trom'), 16, C.soft));
  },
  pulleys() {
    const { C, W, line, path, text, rect, arrow, svg } = TK;
    return svg(420, 262, W('A fixed pulley with a load of 100 N and an effort of 100 N, and a movable pulley with an effort of 50 N', '’n Vaste katrol met ’n las van 100 N en ’n inspanning van 100 N, en ’n bewegende katrol met ’n inspanning van 50 N'),
      line(30, 20, 390, 20, 8, C.wood) + line(110, 24, 110, 62, 5, C.steel) + path('M86 62A24 24 0 0 1 134 62', C.ink, 5) + wheel(110, 62, 22) + line(86, 62, 86, 146, 5, C.ink) + line(134, 62, 134, 104, 5, C.ink) + arrow(134, 104, 134, 164, C.eff, 8) + rect(60, 146, 52, 40, C.load, 'rx="5"') + text(86, 172, '100 N', 15, '#1f0a10') + text(174, 140, '100 N', 16, C.eff) +
      line(276, 24, 276, 122, 5, C.ink) + path('M276 122A24 24 0 0 0 324 122', C.ink, 5) + line(324, 122, 324, 88, 5, C.ink) + arrow(324, 92, 324, 46, C.eff, 6) + wheel(300, 122, 22) + line(300, 144, 300, 160, 5, C.steel) + rect(274, 160, 52, 40, C.load, 'rx="5"') + text(300, 186, '100 N', 15, '#1f0a10') + text(360, 78, '50 N', 16, C.eff) +
      text(110, 218, W('Fixed', 'Vas'), 18) + text(110, 242, W('MA = 1', 'MV = 1'), 16, C.soft) + text(300, 226, W('Movable', 'Bewegend'), 18) + text(300, 250, W('MA = 2', 'MV = 2'), 16, C.soft));
  }
});
/* Explore 1: Raise the Bucket. Effort = load × drum radius ÷ crank length; the bucket hangs 100 cm down and weighs 90 N. */
(function(){
  const { $ } = TK; let r = 5, a = 0, up = 0, turns = 0, stop = 0; const l = TK.range('wi-l', T.wiL, reset);
  function draw(){
    const L = l(), k = 2.9, x = 160, y = 112, R = r * k, th = a * 2 * Math.PI, hx = x + L * k * Math.cos(th), hy = y - L * k * Math.sin(th), by = 268 - up * .98, F = 90 * r / L;
    let s = TK.bg(380, 330) + TK.path(`M${x - 66} 262L${x} ${y}L${x + 66} 262M${x - 33} 187H${x + 33}`, '#c08a4e', 9) + TK.rect(x - 84, 262, 24, 68, '#64748b') + TK.rect(x + 60, 262, 24, 68, '#64748b') + TK.rect(0, 262, x - 84, 68, '#3f3322') + TK.rect(x + 84, 262, 300, 68, '#3f3322');
    s += TK.line(x + R, y, x + R, by, 4, '#f1f5f9') + TK.path(`M${x + R - 15} ${by + 12}Q${x + R} ${by - 12} ${x + R + 15} ${by + 12}`, '#cbd5e1', 3) + TK.poly([[x + R - 16, by + 12], [x + R + 16, by + 12], [x + R + 12, by + 42], [x + R - 12, by + 42]], '#38bdf8', '#cbd5e1');
    s += TK.dot(x, y, R, '#8a5a2b', '#c08a4e') + TK.line(x, y, hx, hy, 9, '#94a3b8') + TK.dot(x, y, 6, '#facc15') + TK.dot(hx, hy, 8, '#c08a4e', '#e2b26f');
    const q = 26 + F * .9, dx = -Math.sin(th), dy = -Math.cos(th); s += TK.arrow(hx, hy, hx + dx * q, hy + dy * q, '#4ade80', 7);
    s += TK.text(312, 60, T.wiE, 15, '#4ade80') + TK.text(312, 88, TK.num(F) + ' N', 24, '#4ade80') + TK.text(312, 214, T.wiLd, 15, '#fb7185') + TK.text(312, 242, '90 N', 24, '#fb7185');
    $('wi-svg').innerHTML = s; $('wi-sum').innerHTML = T.wiSum(TK.num(L / r), TK.num(2 * Math.PI * L / 100), Math.round(2 * Math.PI * r), turns);
  }
  function reset(){ if (stop) stop(); a = 0; up = 0; turns = 0; draw(); TK.say('wi-fb', 'info', T.wiStart); }
  $('wi-go').addEventListener('click', () => {
    if (up >= 99.9) { reset(); } if (stop) stop(); a = 0; const u0 = up, step = Math.min(1, (100 - up) / (2 * Math.PI * r)); let i = 0; turns = +(turns + step).toFixed(1);
    stop = TK.run(40, () => { i++; a = step * i / 24; up = u0 + 2 * Math.PI * r * a; draw(); if (i < 24) return true; const F = 90 * r / l(); if (up >= 99.9) TK.say('wi-fb', F <= 15.01 ? 'good' : 'bad', F <= 15.01 ? T.wiOk(TK.num(F), TK.num(turns)) : T.wiHeavy(TK.num(F))); else TK.say('wi-fb', 'info', T.wiUp(Math.round(up))); return false; });
  });
  TK.seg('wi-r', [[3, '3 cm'], [5, '5 cm'], [8, '8 cm']], () => r, v => { r = +v; reset(); }); reset();
})();
/* Explore 2: Test the Pulleys. Load 100 N; the pulleys themselves weigh nothing and turn without friction. */
(function(){
  const { $ } = TK; let k = 'fix'; const p = TK.range('pu-p', T.puP, draw), MA = { fix: 1, mov: 2, both: 2 };
  function draw(){
    const d = p(), up = d / MA[k], F = 100 / MA[k], q = 1.15, base = 244 - up * q, W = '#f1f5f9'; let s = TK.bg(380, 330) + TK.line(20, 20, 270, 20, 9, '#c08a4e') + TK.line(20, 304, 360, 304, 4, '#475569');
    const box = (x, y) => TK.rect(x - 30, y, 60, 46, '#fb7185', 'rx="5"') + TK.text(x, y + 29, '100 N', 17, '#1f0a10'), rule = [0, 50, 100].map(v => TK.line(298, 290 - v * q, 312, 290 - v * q, 3, '#64748b') + TK.text(318, 295 - v * q, v + ' cm', 13, '#cbd5e1', 'start')).join('') + TK.line(298, 290, 298, 290 - 100 * q, 3, '#64748b') + TK.dot(298, base + 46, 6, '#fb7185');
    if (k === 'fix') { const h = 110 + d * 1.1; s += TK.line(150, 24, 150, 64, 6, '#94a3b8') + TK.path('M122 64A28 28 0 0 1 178 64', W, 5) + wheel(150, 64, 26) + TK.line(122, 64, 122, base, 5, W) + TK.line(178, 64, 178, h, 5, W) + TK.arrow(178, h, 178, h + 50, '#4ade80', 8) + TK.text(228, h + 26, F + ' N', 20, '#4ade80') + box(122, base); }
    if (k === 'mov') { const y = base - 40, h = y - 22 - d * 0; s += TK.line(96, 24, 96, y, 5, W) + TK.path(`M96 ${y}A28 28 0 0 0 152 ${y}`, W, 5) + TK.line(152, y, 152, y - 46, 5, W) + TK.arrow(152, y - 42, 152, y - 88, '#4ade80', 7) + TK.text(196, y - 52, F + ' N', 20, '#4ade80') + wheel(124, y, 26) + TK.line(124, y + 26, 124, base, 5, '#94a3b8') + box(124, base); }
    if (k === 'both') { const y = base - 40, h = 100 + d * 1.2; s += TK.line(80, 24, 80, y, 5, W) + TK.path(`M80 ${y}A28 28 0 0 0 136 ${y}`, W, 5) + TK.line(136, y, 136, 58, 5, W) + TK.path('M136 58A28 28 0 0 1 192 58', W, 5) + TK.line(192, 58, 192, h, 5, W) + TK.line(164, 24, 164, 58, 6, '#94a3b8') + wheel(164, 58, 26) + TK.arrow(192, h, 192, h + 44, '#4ade80', 7) + TK.text(238, h + 24, F + ' N', 20, '#4ade80') + wheel(108, y, 26) + TK.line(108, y + 26, 108, base, 5, '#94a3b8') + box(108, base); }
    $('pu-svg').innerHTML = s + rule; $('pu-sum').innerHTML = T.puSum(F, MA[k], d, TK.num(up)); TK.say('pu-fb', 'info', d < 40 ? T.puStart : T.puT[k]);
  }
  TK.seg('pu-k', T.puK, () => k, v => { k = v; $('pu-p').value = 0; $('pu-p').dispatchEvent(new Event('input')); }); draw();
})();
/* Explore 3: Crank or Pulley */
G7.sort('wh-box', { deck: T.whI.map(([k, p, n, w]) => ({ k, p, n, w })), bins: T.whBins, n: 10, ask: T.whAsk, end: T.whEnd, tip: T.whTip }, T);
