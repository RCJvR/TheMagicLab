/* Explore 1: Will It Be Replaced? */
(function(){
  const turb = '<svg viewBox="0 0 100 100"><path d="M47 40H53L56 96H44Z" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/><g fill="#f8fafc" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"><path d="M50 36Q42 20 50 2Q56 20 50 36Z"/><path d="M50 36Q70 38 82 54Q62 54 50 36Z"/><path d="M50 36Q30 38 18 54Q38 54 50 36Z"/></g><circle cx="50" cy="37" r="5" fill="#64748b" stroke="#334155" stroke-width="2"/></svg>';
  const ura = '<svg viewBox="0 0 100 100"><path d="M20 18H80V84Q50 96 20 84Z" fill="#facc15" stroke="#713f12" stroke-width="3"/><ellipse cx="50" cy="18" rx="30" ry="9" fill="#fde047" stroke="#713f12" stroke-width="3"/><g transform="translate(50 58)"><circle r="5" fill="#111"/>' + [0, 120, 240].map(a => `<path transform="rotate(${a})" d="M-4.5 -8L-11 -20A23 23 0 0 1 11 -20L4.5 -8A9 9 0 0 0 -4.5 -8Z" fill="#111"/>`).join('') + '</g></svg>';
  const P = { sun: 'sun', wind: turb, water: 'river', wood: 'firewood', dung: 'cow', coal: 'coal', oil: 'oil-drum', gas: 'fire', ura, par: 'paraffin-lamp' }, R = ['sun', 'wind', 'water', 'wood', 'dung'];
  G7.sort('so-box', { deck: Object.keys(P).map(k => ({ p: P[k], n: T.soI[k][0], c: T.soI[k][1], w: T.soI[k][2], k: R.includes(k) ? 'r' : 'n' })), bins: T.soBins, ask: T.soAsk, end: T.soEnd, tip: T.soTip }, T);
})();

/* Explore 2: Will It Last? (100 loads at the start; a forest cannot hold more than 100) */
(function(){
  const $ = id => document.getElementById(id), u = $('st-u'), g = $('st-g'); let src = 'wood';
  function draw(){
    const U = +u.value, gr = src === 'coal' ? 0 : +g.value, pts = [100]; let end = 0;
    for (let y = 1; y <= 60; y++) { const v = Math.max(0, Math.min(100, pts[y - 1] - U + gr)); pts.push(v); if (!v && !end) end = y; if (end) pts[y] = 0; }
    $('st-ul').textContent = T.stU(U); $('st-gl').textContent = src === 'coal' ? T.stG0 : T.stG(gr); g.disabled = src === 'coal';
    const X = y => 46 + y * 4.6, Y = v => 206 - v * 1.6, col = src === 'coal' ? '#94a3b8' : '#4ade80';
    let s = `<rect width="340" height="250" rx="12" fill="#12151d"/><text x="10" y="20" font-size="13" font-weight="700" fill="#e2e8f0">${T.stY}</text><text x="330" y="242" font-size="13" font-weight="700" fill="#e2e8f0" text-anchor="end">${T.stX}</text>`;
    for (let v = 0; v <= 100; v += 20) s += `<path d="M46 ${Y(v)}H326" stroke="#263044"/><text x="40" y="${Y(v) + 4}" font-size="12" fill="#cbd5e1" text-anchor="end">${v}</text>`;
    for (let y = 0; y <= 60; y += 10) s += `<text x="${X(y)}" y="222" font-size="12" fill="#cbd5e1" text-anchor="middle">${y}</text>`;
    s += `<path d="M46 206L${pts.map((v, y) => X(y) + ' ' + Y(v)).join('L')}V206Z" fill="${col}" opacity=".22"/><polyline points="${pts.map((v, y) => X(y) + ',' + Y(v)).join(' ')}" fill="none" stroke="${col}" stroke-width="3.5"/>`;
    if (end) s += `<circle cx="${X(end)}" cy="206" r="7" fill="#fb7185" stroke="#fff" stroke-width="2"/>`;
    $('st-svg').innerHTML = s;
    const f = $('st-fb'), bad = src === 'coal' ? T.stCoalBad : T.stWoodBad; f.className = 's-fb ' + (end ? 'bad' : U <= gr ? 'good' : 'info');
    f.innerHTML = !U ? T.stNone : end ? T.stRun(end) + ' ' + bad : U <= gr ? T.stOk : T.stLess(pts[60]) + ' ' + bad;
  }
  [u, g].forEach(e => e.addEventListener('input', draw)); segOn($('st-src'), v => { src = v; draw(); }); draw();
})();

/* Explore 3: Power a Town for a Day (model town: demand in MW for each hour; one made-up windy night) */
(function(){
  const $ = id => document.getElementById(id), D = [24, 22, 21, 21, 23, 30, 42, 50, 46, 42, 40, 40, 41, 40, 39, 41, 46, 56, 64, 62, 54, 44, 34, 27], WIND = [.7, .75, .7, .6, .55, .45, .35, .3, .25, .25, .3, .35, .4, .5, .6, .65, .7, .7, .65, .6, .6, .65, .7, .7];
  const SUN = h => h < 6 || h > 17 ? 0 : Math.sin((h - 5.5) / 12.5 * Math.PI), C = ['#facc15', '#38bdf8', '#c084fc', '#94a3b8', '#fb7185'];
  let bat = false;
  $('mx-key').innerHTML = T.mxKey.map((k, i) => `<span><i data-ml-no-theme style="background:${C[i]}"></i>${k}</span>`).join('');
  function run(){
    const S = +$('mx-s').value, W = +$('mx-w').value, K = +$('mx-c').value, CAP = 240; let store = bat ? CAP / 2 : 0, rows;
    // two days: the second starts with whatever the first left in the battery
    for (let d = 0; d < 2; d++) rows = D.map((need, h) => {
      const s = S * SUN(h), w = W * WIND[h], us = Math.min(need, s), uw = Math.min(need - us, w); let left = need - us - uw, spare = s + w - us - uw, b = 0;
      if (bat) { b = Math.min(left, store); store -= b; left -= b; store = Math.min(CAP, store + spare); }
      const c = Math.min(left, K); left -= c;
      return [us, uw, b, c, left < .05 ? 0 : left];
    });
    return rows;
  }
  function draw(){
    const S = +$('mx-s').value, W = +$('mx-w').value, K = +$('mx-c').value, R = run(), X = h => 42 + h * 12, Y = v => 206 - v * 2.55;
    $('mx-sl').textContent = T.mxS(S); $('mx-wl').textContent = T.mxW(W); $('mx-cl').textContent = T.mxC(K); $('mx-b').textContent = T.mxB(bat); $('mx-b').setAttribute('aria-pressed', bat);
    let s = `<rect width="340" height="250" rx="12" fill="#12151d"/><text x="10" y="20" font-size="13" font-weight="700" fill="#e2e8f0">${T.mxY}</text><text x="330" y="242" font-size="13" font-weight="700" fill="#e2e8f0" text-anchor="end">${T.mxX}</text>`;
    for (let v = 0; v <= 60; v += 20) s += `<path d="M42 ${Y(v)}H330" stroke="#263044"/><text x="36" y="${Y(v) + 4}" font-size="12" fill="#cbd5e1" text-anchor="end">${v}</text>`;
    for (let h = 0; h <= 24; h += 6) s += `<text x="${X(h)}" y="222" font-size="12" fill="#cbd5e1" text-anchor="${h === 24 ? 'end' : 'middle'}">${String(h).padStart(2, '0')}:00</text>`;
    R.forEach((r, h) => { let b = 0; r.forEach((v, i) => { if (v > 0) { s += `<rect x="${X(h)}" y="${Y(b + v)}" width="11.4" height="${v * 2.55}" fill="${C[i]}"${i === 4 ? ' opacity=".85"' : ''}/>`; b += v; } }); });
    s += `<path d="M42 ${Y(D[0])}${D.map((v, h) => `L${X(h)} ${Y(v)}H${X(h + 1)}`).join('')}" fill="none" stroke="#fff" stroke-width="2.5"/><text x="${X(17)}" y="${Y(67)}" font-size="13" font-weight="800" fill="#fff" text-anchor="end">${T.mxD}</text>`;
    $('mx-svg').innerHTML = s;
    const short = R.filter(r => r[4] > 0).length, sum = i => R.reduce((a, r) => a + r[i], 0), ren = sum(0) + sum(1) + sum(2), all = ren + sum(3), p = all ? Math.round(ren / all * 100) : 0, f = $('mx-fb');
    f.className = 's-fb ' + (short ? 'bad' : 'good');
    f.innerHTML = (short ? T.mxBad(short, p) : T.mxOk(p)) + ' ' + (short ? (S && R[18][4] > 0 ? T.mxNight : '') : sum(3) < .5 ? T.mxGreen : T.mxTry) + (bat ? ' ' + T.mxBatt : '');
  }
  ['mx-s', 'mx-w', 'mx-c'].forEach(i => $(i).addEventListener('input', draw)); $('mx-b').addEventListener('click', () => { bat = !bat; draw(); }); draw();
})();
