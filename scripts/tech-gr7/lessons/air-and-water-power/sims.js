TK.fill();
/* Explore 1: Squeeze the Syringe. Closed tip, 10 cm³ of air or water, plunger area 2 cm², air pressure 10 N/cm². */
(function(){
  const $ = id => document.getElementById(id); let f = 'air';
  function draw(){
    const F = +$('sq-p').value, V = f === 'air' ? 10 * 10 / (10 + F / 2) : 10, len = 200, k = 1 - V / 10;
    $('sq-svg').innerHTML = '<rect width="380" height="230" rx="12" fill="#12151d"/>' + TK.syringe(104, 116, 36, len, k, f, false, k * 3) + TK.rect(322, 88, 34, 56, '#c98d62', 'rx="14"') + (F ? TK.arrow(Math.max(14, 40 + len * k - 14 - F * 1.1), 60, 40 + len * k + 22, 60, '#4ade80', 8) : '') + Array.from({ length: 6 }, (_, i) => TK.line(104 + i * 40, 160, 104 + i * 40, 170, 2, '#94a3b8') + TK.text(104 + i * 40, 190, 10 - i * 2, 15, '#cbd5e1')).join('') + TK.text(204, 212, 'ml', 15, '#cbd5e1');
    $('sq-pl').textContent = T.sqP(F); $('sq-sum').innerHTML = T.sqSum[f] + `: <b>${TK.num(V)} ml</b>`; $('sq-fb').innerHTML = f === 'air' ? (F ? T.sqAir : T.sqStart) : (F ? T.sqWater : T.sqStart);
  }
  $('sq-f').innerHTML = T.fluid.map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === f}">${n}</button>`).join(''); segOn($('sq-f'), v => { f = v; draw(); }); $('sq-p').addEventListener('input', draw); draw();
})();

/* Explore 2: Link Two Syringes. Areas 1, 2 and 4 cm²; the output plunger lifts a block of 20 N. */
(function(){
  const $ = id => document.getElementById(id), LOAD = 20; let f = 'water', a = 2, b = 2;
  const R = A => 14 * Math.sqrt(A) + 2;
  function draw(){
    const v = +$('ln-v').value, p = TK.push(v, a, b, LOAD, f === 'air'), K = 22, col = f === 'air' ? '#dbeafe' : '#38bdf8', y0 = 286, x1 = 96, x2 = 272, r1 = R(a), r2 = R(b), top1 = 160 + p.inn * K, h2 = 34 + p.out * K, top2 = y0 - h2;
    const fill = (x, r, top) => f === 'air' ? TK.rect(x - r, top, r * 2, y0 - top, '#33415566') + Array.from({ length: 10 + Math.round(r / 2) }, (_, i) => TK.dot(x - r + 5 + (i * .618 % 1) * (r * 2 - 10), top + 14 + (i * .7549 % 1) * Math.max(4, y0 - top - 22), 2.6, col)).join('') : TK.rect(x - r, top, r * 2, y0 - top, col, 'opacity=".9"');
    let s = '<rect width="380" height="350" rx="12" fill="#12151d"/>' + TK.path(`M${x1} ${y0 + 8}V${y0 + 26}H${x2}V${y0 + 8}`, col, 8) + fill(x1, r1, top1) + fill(x2, r2, top2);
    s += [[x1, r1], [x2, r2]].map(q => TK.path(`M${q[0] - q[1]} 152V${y0}L${q[0] - 6} ${y0 + 9}M${q[0] + q[1]} 152V${y0}L${q[0] + 6} ${y0 + 9}`, '#dbeafe', 3)).join('');
    s += TK.rect(x1 - r1 + 1, top1 - 2, r1 * 2 - 2, 10, '#64748b') + TK.rect(x1 - 4, top1 - 100, 8, 100, '#94a3b8') + TK.rect(x1 - 20, top1 - 108, 40, 9, '#94a3b8', 'rx="3"') + (p.effort > .3 ? TK.arrow(x1 + 44, Math.max(10, top1 - 128 - p.effort * .5), x1 + 44, top1 - 90, '#4ade80', 5 + p.effort / 9) : '');
    s += TK.rect(x2 - r2 + 1, top2 - 2, r2 * 2 - 2, 10, '#64748b') + TK.rect(x2 - 4, top2 - 106, 8, 106, '#94a3b8') + TK.rect(x2 - 30, top2 - 140, 60, 34, '#fb7185', 'rx="5"') + TK.text(x2, top2 - 117, '20 N', 17, '#1f0a10') + TK.text(x1, 340, T.lnInL, 15, '#4ade80') + TK.text(x2, 340, T.lnOutL, 15, '#fb7185');
    $('ln-svg').innerHTML = s; $('ln-vl').textContent = T.lnV(TK.num(v, 2));
    $('ln-sum').innerHTML = T.lnSum(Math.round(p.effort), Math.round(p.inn * 10), Math.round(p.out * 10), TK.num(b / a));
    $('ln-fb').innerHTML = !v ? T.lnStart : f === 'air' && !p.moving ? T.lnWait : (f === 'air' ? T.lnSpring + ' ' : '') + (b > a ? T.lnBig(TK.num(b / a)) : b < a ? T.lnSmall : T.lnSame);
  }
  const seg = (id, l, get, set) => { $(id).innerHTML = l.map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${String(k) === String(get())}">${n}</button>`).join(''); segOn($(id), v => { set(v); draw(); }); };
  seg('ln-f', T.fluid.slice().reverse(), () => f, v => { f = v; }); seg('ln-i', T.size, () => a, v => { a = +v; }); seg('ln-o', T.size, () => b, v => { b = +v; }); $('ln-v').addEventListener('input', draw); draw();
})();

/* Explore 3: Air or Liquid? */
G7.sort('us-box', { deck: T.usI.map(([k, n, c, w]) => ({ k, n, c, w })), bins: T.usBins, ask: T.usAsk, end: T.usEnd, tip: T.usTip }, T);
