TK.fill({
  cog() {
    const { C, W, dot, line, text, svg, poly } = TK, t = (x, b, h, a, col) => { // a tower that is tilted around its right foot
      const r = q => { const X = q[0], Y = q[1], c = Math.cos(a), s = Math.sin(a); return [x + b / 2 + X * c - Y * s, 176 + X * s + Y * c]; }, g = r([-b / 2, -h]);
      return poly([[0, 0], [-b, 0], [-b / 2 - 9, -124], [-b / 2 + 9, -124]].map(r), '#24344d', C.water, 5) + line(g[0], g[1], g[0], 190, 3, col, '7 5') + dot(g[0], g[1], 9, C.ful);
    };
    return svg(420, 236, W('Two tilted towers: the line from the centre of gravity falls inside the wide base but outside the narrow base', 'Twee gekantelde torings: die lyn van die swaartepunt af val binne die breë basis maar buite die smal basis'), line(16, 178, 404, 178, 4, C.dark) + t(110, 104, 44, .2, C.eff) + t(300, 44, 72, .36, C.load) + text(108, 212, W('inside the base: stays up', 'binne die basis: bly staan'), 15, C.eff) + text(312, 212, W('outside: topples', 'buite: val om'), 15, C.load) + dot(28, 26, 8, C.ful) + text(44, 32, W('centre of gravity', 'swaartepunt'), 16, C.ful, 'start'));
  }
});
/* Explore 1: Tilt the Tower. A tower of 8 m; it topples around its right foot as soon as the centre of gravity is past that foot: tan(angle) = half the base ÷ height of the centre of gravity. */
(function(){
  const { $ } = TK; let h = 4, stop = 0, fall = 0;
  const b = TK.range('tl-b', T.tlB, () => { reset(); }), a = TK.range('tl-a', T.tlA, () => { if (stop) { stop(); stop = 0; } fall = 0; draw(); });
  function reset(){ if (stop) { stop(); stop = 0; } fall = 0; $('tl-a').value = 0; $('tl-a').dispatchEvent(new Event('input')); }
  function draw(){
    const B = b(), k = 24, lim = Math.atan(B / 2 / h) * 180 / Math.PI, deg = Math.max(a(), fall), over = a() > lim, x0 = 150 + B * k / 2, y0 = 262, t = deg * Math.PI / 180, r = (x, y) => [x0 + x * Math.cos(t) - y * Math.sin(t), y0 + x * Math.sin(t) + y * Math.cos(t)], W = B * k, H = 8 * k;
    const L = v => r(-W + (W / 2 - 7) * v, -H * v), R = v => r(-(W / 2 - 7) * v, -H * v);
    let s = TK.bg(380, 300) + TK.line(20, y0 + 5, 360, y0 + 5, 4, '#475569');
    s += [0, 1, 2, 3].map(i => TK.line(...L(i / 4), ...R((i + 1) / 4), 3, '#64748b') + TK.line(...R(i / 4), ...L((i + 1) / 4), 3, '#64748b')).join('') + TK.line(...L(0), ...L(1), 6, '#38bdf8') + TK.line(...R(0), ...R(1), 6, '#38bdf8') + TK.line(...L(0), ...R(0), 6, '#38bdf8') + TK.line(...L(1), ...R(1), 6, '#38bdf8');
    const g = r(-W / 2, -h * k), bx = [[-13, -12], [13, -12], [13, 12], [-13, 12]].map(q => r(-W / 2 + q[0], -h * k + q[1]));
    s += TK.poly(bx, '#fb923c', '#12151d', 2) + (fall ? '' : TK.line(g[0], g[1], g[0], y0 + 16, 3, over ? '#fb7185' : '#4ade80', '7 5')) + TK.dot(g[0], g[1], 6, '#facc15');
    s += TK.text(18, 34, T.tlCog, 15, '#facc15', 'start');
    $('tl-svg').innerHTML = s;
    if (over && !stop) { fall = a(); stop = TK.run(40, () => { fall = Math.min(88, fall + 1 + (fall - lim) * .12); draw(); return fall < 88; }); }
    TK.say('tl-fb', !a() ? 'info' : over ? 'bad' : 'good', !a() ? T.tlStart : over ? T.tlNo(Math.round(lim)) : T.tlOk);
  }
  TK.seg('tl-h', T.tlH, () => h, v => { h = +v; reset(); }); draw();
})();

/* Explore 2: Landline or Mobile */
G7.sort('ph-box', { deck: T.phI.map(([k, n, w]) => ({ k, n, w })), bins: T.phBins, ask: T.phAsk, end: T.phEnd, tip: T.phTip }, T);

/* Explore 3: A Place for the Tower. 1 unit in the drawing is about 10 m. Homes within the reach of the tower have signal; homes within 45 units see it. */
(function(){
  const { $ } = TK, H = [[40, 52], [66, 40], [52, 84], [88, 70], [112, 46], [128, 84], [96, 104], [64, 122], [150, 58], [168, 100], [44, 160], [78, 172], [140, 150], [172, 176], [208, 160], [226, 196], [290, 196], [316, 172], [334, 206], [262, 214]];
  const P = { park: [104, 78], hill: [214, 82], shops: [176, 136], farm: [330, 44] }, D = { 15: [92, 350], 25: [128, 500], 40: [176, 700] }, ROAD = 150, TREE = 200; let s = 'park', h = 15, d = 'bare';
  const res = () => { const [x, y] = P[s], near = v => H.filter(q => Math.hypot(q[0] - x, q[1] - y) <= v).length; return { sig: near(D[h][0]), see: d === 'tree' ? 0 : near(45), cost: D[h][1] + (d === 'tree' ? TREE : 0) + (s === 'hill' ? ROAD : 0) }; };
  function draw(){
    const [x, y] = P[s], R = D[h][0], q = res();
    let o = `<defs><clipPath id="mp-c"><rect width="380" height="280" rx="12"/></clipPath></defs><g clip-path="url(#mp-c)">` + TK.rect(0, 0, 380, 280, '#1c3328') + TK.path('M-10 230C90 206 120 250 220 236S330 236 390 250', '#4b5563', 14) + TK.path('M196 -10C190 60 250 110 240 180S260 260 256 290', '#4b5563', 10) + TK.dot(P.hill[0], P.hill[1], 30, '#2f5a3f') + TK.dot(P.hill[0], P.hill[1], 17, '#417a55') + TK.rect(P.shops[0] - 20, P.shops[1] - 13, 40, 26, '#64748b', 'rx="3"') + TK.dot(P.park[0], P.park[1], 20, '#3f8f4e') + TK.rect(296, 22, 68, 46, '#7a6a2f', 'rx="4"');
    o += `<circle cx="${x}" cy="${y}" r="${R}" fill="#38bdf8" opacity=".16"/>` + `<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="7 5"/>`;
    o += H.map(p => { const m = Math.hypot(p[0] - x, p[1] - y), on = m <= R, sees = d !== 'tree' && m <= 45; return TK.path(`M${p[0] - 9} ${p[1]}L${p[0]} ${p[1] - 10}L${p[0] + 9} ${p[1]}V${p[1] + 9}H${p[0] - 9}Z`, sees ? '#fb7185' : '#12151d', sees ? 3 : 1, on ? '#facc15' : '#64748b'); }).join('');
    o += Object.entries(P).map(([k, p], i) => k === s ? TK.path(`M${p[0] - 8} ${p[1] + 12}L${p[0]} ${p[1] - 18}L${p[0] + 8} ${p[1] + 12}M${p[0] - 5} ${p[1]}H${p[0] + 5}`, d === 'tree' ? '#86efac' : '#f8fafc', 4) : TK.dot(p[0], p[1], 10, '#0f172a', '#cbd5e1') + TK.text(p[0], p[1] + 5, 'ABCD'[i], 14)).join('') + '</g>';
    $('mp-svg').innerHTML = o; $('mp-sum').innerHTML = T.mpSum(q.sig, q.sig >= 17, q.see, q.see <= 2, TK.num(q.cost * 1), q.cost <= 900);
    const ok = q.sig >= 17 && q.see <= 2 && q.cost <= 900;
    TK.say('mp-fb', ok ? 'good' : 'bad', ok ? T.mpOk : q.sig < 17 ? T.mpSig : q.see > 2 ? T.mpSee : T.mpCost);
  }
  TK.seg('mp-s', T.mpS, () => s, v => { s = v; draw(); }); TK.seg('mp-h', T.mpH, () => h, v => { h = +v; draw(); }); TK.seg('mp-d', T.mpD, () => d, v => { d = v; draw(); }); draw();
})();
