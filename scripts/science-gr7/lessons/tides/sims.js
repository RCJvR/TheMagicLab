const decT = (n, d) => { const s = n.toFixed(d === undefined ? 1 : d); return document.documentElement.lang === 'af' ? s.replace('.', ',') : s; };
/* Explore 1: Turn through the Tides. Seen from above the north pole, so the Earth turns anticlockwise; two tides in 24,8 hours */
(function(){
  const $ = id => document.getElementById(id), sl = $('tu-h'), P = 24.83, lev = h => 1 + .7 * Math.cos(4 * Math.PI * h / P);
  function draw(){
    const h = +sl.value, a = 2 * Math.PI * h / P, cx = 168, cy = 92, r = 50, bx = cx + r * Math.cos(a), by = cy - r * Math.sin(a), X = t => 46 + t * 15.2, Y = v => 298 - v * 48;
    $('tu-l').textContent = T.tuL(decT(h, h % 1 ? 1 : 0));
    let s = '<rect width="440" height="320" rx="12" fill="#0b1020"/>';
    s += `<ellipse cx="${cx}" cy="${cy}" rx="84" ry="54" fill="#38bdf8" opacity=".75"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#4d7c3a" stroke="#e2e8f0" stroke-width="2"/><path d="M${cx - 24} ${cy + 8}A26 26 0 1 0 ${cx + 10} ${cy - 22}" fill="none" stroke="#fff" stroke-width="3.5" transform="rotate(0)"/><path d="M${cx + 2} ${cy - 32}L${cx - 6} ${cy - 21}L${cx + 13} ${cy - 15}Z" fill="#fff" transform="rotate(180 ${cx + 5} ${cy - 23})"/>`;
    s += `<circle cx="${bx}" cy="${by}" r="8" fill="#ef4444" stroke="#fff" stroke-width="2.5"/><path d="M272 ${cy}H352" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="384" cy="${cy}" r="20" fill="#e2e8f0"/><circle cx="378" cy="${cy - 5}" r="4" fill="#94a3b8"/><circle cx="391" cy="${cy + 6}" r="3" fill="#94a3b8"/><text x="384" y="${cy + 42}" font-size="15" font-weight="800" fill="#f1f5f9" text-anchor="middle">${T.tuM}</text>`;
    s += `<text x="12" y="194" font-size="13" font-weight="700" fill="#e2e8f0">${T.tuY}</text>`;
    [0, 1, 2].forEach(v => { s += `<path d="M46 ${Y(v)}H430" stroke="#334155"/><text x="38" y="${Y(v) + 4}" font-size="13" fill="#cbd5e1" text-anchor="end">${v}</text>`; });
    let d = ''; for (let t = 0; t <= 25; t += .5) d += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(lev(t)).toFixed(1);
    s += `<path d="${d}L${X(25)} ${Y(0)}H${X(0)}Z" fill="#38bdf8" opacity=".2"/><path d="${d}" fill="none" stroke="#38bdf8" stroke-width="3"/>`;
    for (let t = 0; t <= 24; t += 6) s += `<text x="${X(t)}" y="315" font-size="13" fill="#cbd5e1" text-anchor="middle">${t}</text>`;
    s += `<circle cx="${X(h)}" cy="${Y(lev(h))}" r="7" fill="#ef4444" stroke="#fff" stroke-width="2"/>`;
    $('tu-svg').innerHTML = s;
    const ph = (h % (P / 2)) / (P / 2), k = ph < .08 || ph > .92 ? 'hi' : ph > .42 && ph < .58 ? 'lo' : ph < .5 ? 'down' : 'up'; $('tu-fb').innerHTML = T.tuFb[k] + ' ' + T.tuNote;
  }
  sl.addEventListener('input', draw); draw();
})();

/* Explore 2: Find the Spring Tides. The Moon's effect is 1 and the Sun's is 0,44; each makes a pair of bulges */
(function(){
  const $ = id => document.getElementById(id), sl = $('sp-d');
  function draw(){
    const d = +sl.value, f = d / 29.5, a = Math.PI + 2 * Math.PI * f, x2 = Math.cos(2 * a) + .44, y2 = Math.sin(2 * a), A = Math.hypot(x2, y2), dir = Math.atan2(y2, x2) / 2, rg = 1.25 * A, cx = 172, cy = 124, R = 92, mx = cx + R * Math.cos(a), my = cy - R * Math.sin(a);
    $('sp-l').textContent = T.spL(d); $('sp-n').textContent = T.spN(decT(rg));
    let s = '<rect width="440" height="260" rx="12" fill="#0b1020"/>' + [84, 124, 164].map(y => `<path d="M52 ${y}H14m9 -6l-9 6l9 6" stroke="#fde047" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('') + `<text x="12" y="30" font-size="15" font-weight="800" fill="#fde047">${T.spSun}</text>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 6"/><ellipse cx="${cx}" cy="${cy}" rx="${38 + A * 15}" ry="${38 - A * 2}" transform="rotate(${-dir * 180 / Math.PI} ${cx} ${cy})" fill="#38bdf8" opacity=".8"/><circle cx="${cx}" cy="${cy}" r="31" fill="#4d7c3a" stroke="#e2e8f0" stroke-width="2"/>`;
    s += `<circle cx="${mx}" cy="${my}" r="12" fill="#f1f5f9"/><path d="M${mx} ${my - 12}A12 12 0 0 1 ${mx} ${my + 12}Z" fill="#020617" opacity=".72"/><circle cx="${mx}" cy="${my}" r="12" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>`;
    const Y = v => 226 - v * 92, hi = 1 + rg / 2, lo = 1 - rg / 2; s += `<rect x="296" y="26" width="132" height="214" rx="6" fill="#16304f"/><rect x="296" y="${Y(lo)}" width="90" height="${240 - Y(lo)}" fill="#1d6fa5"/><rect x="296" y="${Y(hi)}" width="90" height="${Y(lo) - Y(hi)}" fill="#38bdf8" opacity=".45"/><rect x="386" y="26" width="42" height="214" fill="#a8a29e"/>`;
    [0, .5, 1, 1.5, 2].forEach(v => { s += `<path d="M386 ${Y(v)}h9" stroke="#1c1917" stroke-width="2"/><text x="400" y="${Y(v) + 5}" font-size="13" font-weight="800" fill="#1c1917">${decT(v)}</text>`; });
    s += `<path d="M296 ${Y(hi)}H386M296 ${Y(lo)}H386" stroke="#fff" stroke-width="3"/><text x="304" y="${Y(hi) - 6}" font-size="15" font-weight="900" fill="#fff">${T.spHi}</text><text x="304" y="${Y(lo) + 18}" font-size="15" font-weight="900" fill="#fff">${T.spLo}</text>`;
    $('sp-svg').innerHTML = s;
    const k = d < 2 || d > 27 ? 'new' : Math.abs(d - 14.75) < 2 ? 'full' : Math.abs(d - 7.4) < 1.6 || Math.abs(d - 22.1) < 1.6 ? 'half' : 'mid'; $('sp-fb').className = 's-fb ' + (k === 'new' || k === 'full' ? 'good' : 'info'); $('sp-fb').innerHTML = T.spFb[k] + ' ' + T.spNote;
  }
  sl.addEventListener('input', draw); draw();
})();

/* Explore 3: Let the Tide Go out (spring tide between 0,2 m and 1,8 m) */
(function(){
  const $ = id => document.getElementById(id), sl = $('sh-h'), H = [1.72, 1.32, 1, .64, .02], air = h => h <= .2 ? 0 : 24 * (1 - Math.acos((h - 1) / .8) / Math.PI);
  const Y = v => 222 - v * 88, XS = [58, 128, 198, 268, 352];
  const snail = (x, y) => [[-14, 0], [0, -3], [13, 1]].map(([a, b]) => `<g transform="translate(${x + a} ${y + b})"><path d="M-6 0Q-7 -8 0 -11Q7 -8 6 0Z" fill="#475569" stroke="#e2e8f0" stroke-width="1.5"/><path d="M-3 -4Q0 -8 3 -4" stroke="#e2e8f0" fill="none"/></g>`).join('');
  const barn = (x, y) => [-18, -6, 7, 19].map((a, i) => `<path d="M${x + a - 7} ${y}L${x + a - 3} ${y - 10 - i % 2 * 3}H${x + a + 3}L${x + a + 7} ${y}Z" fill="#e7e5e4" stroke="#57534e" stroke-width="1.5"/><path d="M${x + a} ${y - 10 - i % 2 * 3}V${y}" stroke="#57534e"/>`).join('');
  const limp = (x, y) => [-13, 13].map(a => `<path d="M${x + a - 13} ${y}Q${x + a - 4} ${y - 14} ${x + a} ${y - 15}Q${x + a + 5} ${y - 13} ${x + a + 13} ${y}Z" fill="#c08457" stroke="#431407" stroke-width="1.5"/><path d="M${x + a} ${y - 14}L${x + a - 6} ${y}M${x + a} ${y - 14}L${x + a + 6} ${y}" stroke="#431407"/>`).join('');
  const muss = (x, y) => [-18, -6, 7, 19].map((a, i) => `<path transform="translate(${x + a} ${y}) rotate(${i % 2 ? 12 : -14})" d="M0 1Q-8 -10 0 -20Q8 -10 0 1Z" fill="#1e1b4b" stroke="#a5b4fc" stroke-width="1.5"/>`).join('');
  const urch = (x, y) => `<g transform="translate(${x - 22} ${y - 9})">` + Array.from({ length: 13 }, (_, i) => `<path transform="rotate(${-105 + i * 17.5})" d="M0 0V-17" stroke="#a21caf" stroke-width="2.5"/>`).join('') + `<circle r="9" fill="#701a75"/></g>`;
  function draw(){
    const h = +sl.value, lv = 1 + .8 * Math.cos(2 * Math.PI * h / 12.4), wy = Y(lv); $('sh-l').textContent = T.shL(decT(h, h % 1 ? 1 : 0));
    let s = '<defs><clipPath id="shc"><rect width="440" height="290" rx="12"/></clipPath></defs><g clip-path="url(#shc)"><rect width="440" height="290" fill="#7cc3ea"/><circle cx="404" cy="36" r="18" fill="#fde047"/>';
    const rock = `M0 ${Y(H[0])}H92L98 ${Y(H[1])}H162L168 ${Y(H[2])}H232L238 ${Y(H[3])}H306L314 ${Y(H[4])}H440V290H0Z`;
    s += `<clipPath id="shw"><path d="M0 ${Y(H[0])}H92L98 ${Y(H[1])}H162L168 ${Y(H[2])}H232L238 ${Y(H[3])}H306L314 ${Y(H[4])}H440V0H0Z"/></clipPath><path d="${rock}" fill="#57534e" stroke="#292524" stroke-width="3" stroke-linejoin="round"/>`;
    const kelp = lv > .9 ? 1 : lv > .5 ? .55 : .3; s += [384, 402, 420].map((x, i) => `<path d="M${x} ${Y(H[4])}Q${x - 12} ${Y(H[4]) - 45 * kelp} ${x + 4} ${Y(H[4]) - (88 + i * 10) * kelp}" stroke="#a16207" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
    s += snail(XS[0], Y(H[0]) - 1) + barn(XS[1], Y(H[1]) - 1) + limp(XS[2], Y(H[2]) - 1) + muss(XS[3], Y(H[3]) - 2) + urch(XS[4], Y(H[4]) - 1);
    // the sea covers everything on the rocks below the water level
    const left = H.findIndex(v => v < lv), lx = [0, 95, 165, 235, 310][left < 0 ? 4 : left]; s += `<g clip-path="url(#shw)"><rect x="${lx}" y="${wy}" width="${440 - lx}" height="290" fill="#0369a1" opacity=".5"/><path d="M${lx} ${wy}H440" stroke="#fff" stroke-width="3"/></g>`;
    s += '<rect y="236" width="440" height="54" fill="#0f172a"/>' + T.shN.map((n, i) => `<text x="${XS[i] + (i === 4 ? 6 : 0)}" y="${i % 2 ? 283 : 264}" font-size="13.5" font-weight="800" fill="#f1f5f9" text-anchor="middle">${n}</text>`).join('');
    H.forEach((v, i) => { s += `<rect x="${XS[i] - 21 - (i === 4 ? 14 : 0)}" y="${Y(v) + 7}" width="42" height="21" rx="5" fill="#0f172a"/><text x="${XS[i] - (i === 4 ? 14 : 0)}" y="${Y(v) + 23}" font-size="15" font-weight="900" fill="#fde047" text-anchor="middle">${Math.round(air(v))} h</text>`; });
    $('sh-svg').innerHTML = s + '</g>'; const A = T.shN.filter((_, i) => H[i] >= lv), W = T.shN.filter((_, i) => H[i] < lv), low = l => l.map(x => x.toLowerCase()).join(', ') || T.shNone;
    $('sh-fb').innerHTML = T.shFb(low(A), low(W)) + ' ' + T.shH;
  }
  sl.addEventListener('input', draw); draw();
})();

/* Explore 4: Who Lives Where? */
(function(){
  const S = b => `<svg viewBox="0 0 100 100">${b}</svg>`;
  const P = {
    per: S('<path d="M14 78Q8 40 44 22Q80 20 88 56Q90 78 70 80Z" fill="#475569" stroke="#e2e8f0" stroke-width="3"/><path d="M34 74Q24 52 46 42Q68 40 66 60Q60 72 50 62" fill="none" stroke="#e2e8f0" stroke-width="4"/>'),
    lic: S('<path d="M6 90L16 40Q50 20 86 44L96 90Z" fill="#a8a29e" stroke="#44403c" stroke-width="3"/><path d="M24 58Q30 44 44 50Q52 60 40 68Q26 70 24 58ZM56 48Q66 38 78 50Q80 62 66 62Q54 60 56 48ZM46 80Q54 70 68 76Q72 86 58 88Q46 88 46 80Z" fill="#1c1917"/>'),
    bar: S('<path d="M10 88L30 34H70L90 88Z" fill="#e7e5e4" stroke="#57534e" stroke-width="3" stroke-linejoin="round"/><path d="M30 34L38 88M70 34L62 88M50 46V88" stroke="#57534e" stroke-width="2.5"/><path d="M34 36L50 48L66 36Z" fill="#57534e"/><path d="M44 36Q30 22 34 6M50 36Q48 18 52 4M56 36Q70 22 68 6" stroke="#fda4af" stroke-width="4" fill="none" stroke-linecap="round"/>'),
    lim: S('<path d="M6 82Q34 24 48 22Q62 24 94 82Q50 94 6 82Z" fill="#c08457" stroke="#431407" stroke-width="3"/><path d="M48 24L22 85M48 24L42 88M48 24L62 88M48 24L80 85" stroke="#431407" stroke-width="2.5"/>'),
    urc: S(Array.from({ length: 20 }, (_, i) => `<path transform="translate(50 52) rotate(${i * 18})" d="M0 -20V-44" stroke="#c026d3" stroke-width="4" stroke-linecap="round"/>`).join('') + '<circle cx="50" cy="52" r="26" fill="#701a75" stroke="#f0abfc" stroke-width="2"/><path d="M50 28V76M30 40L70 64M70 40L30 64" stroke="#f0abfc" stroke-width="2" stroke-dasharray="3 4"/>'),
    kel: S('<path d="M50 96Q44 66 50 40" stroke="#a16207" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="36" rx="9" ry="13" fill="#ca8a04" stroke="#713f12" stroke-width="2.5"/><path d="M48 28Q20 26 10 8M50 24Q40 12 42 2M52 24Q62 12 60 2M54 28Q80 26 90 8" stroke="#a16207" stroke-width="7" fill="none" stroke-linecap="round"/>')
  }, k = { per: 'h', lic: 'h', bar: 'm', lim: 'm', urc: 'l', kel: 'l' };
  G7.sort('ad-box', { deck: Object.keys(P).map(x => ({ p: P[x], n: T.adI[x][0], c: T.adI[x][1], w: T.adI[x][2], k: k[x] })), bins: T.adB, ask: T.adAsk, end: T.adEnd, tip: T.adTip }, T);
})();
