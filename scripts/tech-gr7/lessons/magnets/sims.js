/* The field of a few poles: q > 0 is a north pole. Needles show the direction, and they fade where the field is weak. */
const FIELD = (function(){
  const K = { bar: [[120, 140, 1], [260, 140, -1]], shoe: [[150, 178, 1], [230, 178, -1]], pull: [[58, 140, 1], [150, 140, -1], [230, 140, 1], [322, 140, -1]], push: [[58, 140, -1], [150, 140, 1], [230, 140, 1], [322, 140, -1]] };
  const at = (k, x, y) => K[k].reduce((b, [X, Y, q]) => { const dx = x - X, dy = y - Y, r = Math.hypot(dx, dy) + 4; return [b[0] + q * dx / r ** 3, b[1] + q * dy / r ** 3]; }, [0, 0]);
  const bar = (x, y, w, flip) => TK.rect(x, y, w / 2, 32, flip ? '#3b82f6' : '#ef4444') + TK.rect(x + w / 2, y, w / 2, 32, flip ? '#ef4444' : '#3b82f6') + TK.text(x + 15, y + 23, flip ? 'S' : 'N', 18) + TK.text(x + w - 15, y + 23, flip ? 'N' : 'S', 18);
  const mag = { bar: () => bar(106, 124, 168), pull: () => bar(44, 124, 120) + bar(216, 124, 120), push: () => bar(44, 124, 120, 1) + bar(216, 124, 120), shoe: () => TK.path('M150 186V104A40 40 0 0 1 190 64', '#ef4444', 30).replace(/round"/, 'butt"') + TK.path('M190 64A40 40 0 0 1 230 104V186', '#3b82f6', 30).replace(/round"/, 'butt"') + TK.text(150, 180, 'N', 18) + TK.text(230, 180, 'S', 18) };
  const inside = (k, x, y) => k === 'shoe' ? ((Math.abs(x - 150) < 20 || Math.abs(x - 230) < 20) && y > 96 && y < 192) || (Math.abs(Math.hypot(x - 190, y - 104) - 40) < 20 && y <= 104) : y > 116 && y < 164 && (k === 'bar' ? x > 98 && x < 282 : (x > 36 && x < 172) || (x > 208 && x < 344));
  function draw(k){ let s = ''; for (let y = 12; y < 276; y += 14) for (let x = 12 + (y / 14 % 2 < 1 ? 7 : 0); x < 374; x += 14) { if (inside(k, x, y)) continue; const b = at(k, x, y), m = Math.hypot(...b), l = 5.5 / (m || 1); s += `<path d="M${(x - b[0] * l).toFixed(1)} ${(y - b[1] * l).toFixed(1)}L${(x + b[0] * l).toFixed(1)} ${(y + b[1] * l).toFixed(1)}" stroke="#cbd5e1" stroke-width="2" opacity="${Math.min(1, .16 + Math.sqrt(m) * 26).toFixed(2)}"/>`; } return s + mag[k](); }
  return { at, draw };
})();
TK.fill({ field: () => TK.svg(380, 280, TK.W('Iron filings around a bar magnet: lines from the north pole to the south pole', 'Ystervylsels om ’n staafmagneet: lyne van die noordpool na die suidpool'), FIELD.draw('bar')) });

/* Explore 1: Pull or Push */
(function(){
  const { $ } = TK; let same = 0; const d = TK.range('po-d', T.poD, draw);
  function draw(){
    const D = d(), k = 14, gap = D * k, y = 84, w = 96, xl = 190 - gap / 2 - w, xr = 190 + gap / 2, F = Math.min(60, 90 / (1 + D * .9) ** 1.4 * 1.7), bar = (x, a) => TK.rect(x, y, w / 2, 40, a ? '#ef4444' : '#3b82f6') + TK.rect(x + w / 2, y, w / 2, 40, a ? '#3b82f6' : '#ef4444') + TK.text(x + 24, y + 27, a ? 'N' : 'S', 22) + TK.text(x + 72, y + 27, a ? 'S' : 'N', 22), t = 5 + F / 8;
    let s = TK.bg(380, 210) + bar(xl, 1) + bar(xr, same ? 0 : 1);
    s += same ? TK.arrow(xl + w / 2, 156, xl + w / 2 - F - 12, 156, '#fb7185', t) + TK.arrow(xr + w / 2, 156, xr + w / 2 + F + 12, 156, '#fb7185', t) : TK.arrow(xl + w / 2, 156, xl + w / 2 + F + 12, 156, '#4ade80', t) + TK.arrow(xr + w / 2, 156, xr + w / 2 - F - 12, 156, '#4ade80', t);
    s += TK.text(190, 50, same ? T.poPush : T.poPull, 22, same ? '#fb7185' : '#4ade80');
    $('po-svg').innerHTML = s; $('po-sum').innerHTML = T.poSum(same ? 'S – S' : 'S – N', F > 28 ? T.poS[0] : F > 12 ? T.poS[1] : T.poS[2]); TK.say('po-fb', 'info', same ? T.poSame : T.poDiff);
  }
  $('po-flip').addEventListener('click', () => { same = 1 - same; draw(); }); draw();
})();

/* Explore 2: See the Field. The compass walks around the magnet; its red end points along the field. */
(function(){
  const { $ } = TK; let k = 'bar'; const a = TK.range('fi-a', T.fiA, draw);
  function draw(){
    const t = a() * Math.PI / 180, x = 190 + 162 * Math.cos(t), y = 140 - 112 * Math.sin(t), b = FIELD.at(k, x, y), m = Math.hypot(...b), ux = b[0] / m, uy = b[1] / m;
    $('fi-svg').innerHTML = TK.bg(380, 280) + FIELD.draw(k) + TK.dot(x, y, 20, '#f8fafc', '#facc15') + TK.poly([[x + ux * 16, y + uy * 16], [x - uy * 5, y + ux * 5], [x + uy * 5, y - ux * 5]], '#ef4444') + TK.poly([[x - ux * 16, y - uy * 16], [x - uy * 5, y + ux * 5], [x + uy * 5, y - ux * 5]], '#64748b');
    TK.say('fi-fb', 'info', T.fiT[k]);
  }
  TK.seg('fi-k', T.fiK, () => k, v => { k = v; draw(); }); draw();
})();

/* Explore 3: Test the Samples */
G7.sort('ts-box', { deck: T.tsI.map(([k, p, n, w]) => ({ k, p, n, w })), bins: T.tsBins, n: 12, ask: T.tsAsk, end: T.tsEnd, tip: T.tsTip }, T);
