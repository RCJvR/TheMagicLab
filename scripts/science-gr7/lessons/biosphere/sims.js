/* Explore 1: Three Spheres */
(function(){
  const K = { l: ['rock', 'sand', 'coal', 'soil'], h: ['river', 'ice-cubes', 'sea', 'ground'], a: ['oxygen', 'co2', 'wind'] };
  const mol = (a) => `<svg viewBox="0 0 100 100">${a.map(([x, c, r]) => `<circle cx="${x}" cy="50" r="${r}" fill="${c}" stroke="#f8fafc" stroke-width="3"/>`).join('')}</svg>`;
  const P = {
    soil: '<svg viewBox="0 0 100 100"><path d="M8 62Q26 30 50 34T92 62Q94 78 80 80H20Q6 78 8 62Z" fill="#6b4423" stroke="#f8fafc" stroke-width="3"/><g fill="#a9744a"><circle cx="34" cy="56" r="4"/><circle cx="56" cy="66" r="5"/><circle cx="70" cy="54" r="4"/><circle cx="46" cy="46" r="3"/></g></svg>',
    sea: '<svg viewBox="0 0 100 100"><rect x="8" y="22" width="84" height="60" rx="12" fill="#1d6fa5" stroke="#f8fafc" stroke-width="3"/><g fill="none" stroke="#bae6fd" stroke-width="4" stroke-linecap="round"><path d="M18 40q8-8 16 0t16 0 16 0 16 0"/><path d="M18 56q8-8 16 0t16 0 16 0 16 0"/><path d="M18 71q8-7 16 0t16 0 16 0 16 0"/></g></svg>',
    ground: '<svg viewBox="0 0 100 100"><rect x="10" y="14" width="80" height="72" rx="10" fill="#8a5a36"/><path d="M10 24a10 10 0 0 1 10-10h60a10 10 0 0 1 10 10v4H10z" fill="#5f9348"/><path d="M10 60h80v16a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10z" fill="#38a3d8"/><path d="M50 8v62" stroke="#e2e8f0" stroke-width="5"/><rect x="10" y="14" width="80" height="72" rx="10" fill="none" stroke="#f8fafc" stroke-width="3"/></svg>',
    oxygen: mol([[36, '#ef4444', 18], [64, '#ef4444', 18]]), co2: mol([[24, '#ef4444', 16], [76, '#ef4444', 16], [50, '#52525b', 18]]),
    wind: '<svg viewBox="0 0 100 100"><g stroke="#e0f2fe" stroke-width="6" fill="none" stroke-linecap="round"><path d="M12 38h46q14 0 14-12t-13-10"/><path d="M12 54h66q12 0 12-10"/><path d="M12 70h44q14 0 12 12"/></g></svg>' };
  const deck = Object.keys(K).flatMap(k => K[k].map(i => ({ p: P[i] || i, n: T.spI[i][0], k, w: T.spI[i][1] })));
  G7.sort('sp-box', { deck, bins: T.spBins, n: 9, ask: T.spAsk, end: T.spEnd, tip: T.spTip }, T);
})();

/* Explore 2: Which Life Process? */
G7.cases('pr-box', { cases: T.prC, ask: T.prAsk, end: T.prEnd, tip: T.prTip }, T);

/* Explore 3: The Seedling Investigation (heights in cm for days 0 to 14; a realistic model, not measured data) */
(function(){
  const H = { ok: [2, 2.6, 3.4, 4.3, 5.2, 6.2, 7.2, 8.2, 9.2, 10.1, 11, 11.8, 12.6, 13.3, 14], light: [2, 3.2, 4.8, 6.6, 8.4, 10, 11.2, 12, 12.4, 12.6, 12.6, 12.6, 12.6, 12.6, 12.6],
    water: [2, 2.5, 2.9, 3.1, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2], cold: [2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4] };
  const svg = document.getElementById('sd-svg'), gr = document.getElementById('sd-graph'), fb = document.getElementById('sd-fb'), sl = document.getElementById('sd-day');
  let mode = 'light', day = 0;
  const num = v => (document.documentElement.lang === 'af' ? v.toFixed(1).replace('.', ',') : v.toFixed(1));
  // bend: 0 upright, 1 flat; leaf size grows with height unless the plant is kept in the dark
  function plant(x, h, col, leaf, bend, lean){
    const base = 196, H2 = h * 10.5, tx = x + lean * H2 * bend * .4, ty = base - H2 * Math.sqrt(1 - Math.min(.94, bend * bend)), mx = x + (tx - x) * .25, my = base - H2 * .62 * (1 - bend * .25);
    const lf = (s) => `<path d="M0 0Q${s * leaf * .5} ${-leaf * .75} ${s * leaf} ${bend > .4 ? leaf * .5 : -leaf * .2}Q${s * leaf * .5} ${leaf * .4} 0 0Z" fill="${col[1]}"/>`;
    return `<path d="M${x} ${base}Q${mx} ${my} ${tx} ${ty}" stroke="${col[0]}" stroke-width="${leaf > 7 ? 4 : 2.6}" fill="none" stroke-linecap="round"/><g transform="translate(${tx} ${ty})">${lf(1)}${lf(-1)}</g>${h > 7 && leaf > 7 ? `<g transform="translate(${(x + mx) / 2} ${base - H2 * .55}) scale(.8)">${lf(1)}${lf(-1)}</g>` : ''}`;
  }
  function look(m, d){
    if (m === 'ok') return [['#4d9a3b', '#5fb548'], 10 + d * .7, 0];
    if (m === 'cold') return [['#4d9a3b', '#5fb548'], 10, 0];
    if (m === 'light') return [d > 11 ? ['#b79f52', '#a8843c'] : ['#e5dfa2', '#e8d870'], 6, d > 8 ? Math.min(.9, (d - 8) * .17) : 0];
    return [d > 8 ? ['#8a6b3d', '#7d5a30'] : d > 4 ? ['#8f9a4a', '#a39b46'] : ['#4d9a3b', '#5fb548'], d > 8 ? 7 : 10, d > 4 ? Math.min(.85, (d - 4) * .15) : 0];
  }
  function tray(x0, m, label){
    const dark = m === 'light', [col, leaf, bend] = look(m, day), h = H[m][day];
    let s = `<rect x="${x0}" y="8" width="160" height="234" rx="10" fill="${dark ? '#101522' : m === 'cold' ? '#c3d9ea' : '#8fd0f2'}"/>`;
    if (!dark) s += `<circle cx="${x0 + 136}" cy="32" r="12" fill="#facc15" opacity="${m === 'cold' ? .6 : 1}"/>`;
    s += `<svg x="${x0}" y="8" width="160" height="234" viewBox="${x0} 8 160 234">` + [0, 1, 2].map(i => plant(x0 + 34 + i * 46, h * [1, .93, 1.07][i], col, leaf, bend, i === 1 ? -1 : 1)).join('') + '</svg>';
    s += `<rect x="${x0 + 10}" y="194" width="140" height="22" rx="4" fill="${m === 'water' ? '#b08a5a' : '#5b3a21'}"/><path d="M${x0 + 6} 204h148l-8 26H${x0 + 14}z" fill="#c2603a"/>`;
    if (m === 'water' && day > 4) s += `<path d="M${x0 + 40} 196l5 6-4 5M${x0 + 98} 196l-5 5 5 5" stroke="#6b4a26" stroke-width="2" fill="none"/>`;
    return s + `<text x="${x0 + 80}" y="222" font-size="14" font-weight="800" fill="#fff" text-anchor="middle">${label}</text>`;
  }
  function graph(){
    const X = d => 40 + d * 19, Y = h => 158 - h * 9, line = (m, c) => { const a = H[m].slice(0, day + 1); return `<polyline points="${a.map((h, d) => X(d) + ',' + Y(h).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="3"/>${a.map((h, d) => `<circle cx="${X(d)}" cy="${Y(h).toFixed(1)}" r="2.8" fill="${c}"/>`).join('')}`; };
    let s = '';
    for (let h = 0; h <= 14; h += 2) s += `<path d="M40 ${Y(h)}H306" stroke="#263044"/><text x="34" y="${Y(h) + 4}" font-size="11" fill="#cbd5e1" text-anchor="end">${h}</text>`;
    for (let d = 0; d <= 14; d += 2) s += `<text x="${X(d)}" y="173" font-size="11" fill="#cbd5e1" text-anchor="middle">${d}</text>`;
    s += `<path d="M40 28V158H306" stroke="#94a3b8" stroke-width="1.5" fill="none"/><text x="306" y="187" font-size="11" font-weight="700" fill="#e2e8f0" text-anchor="end">${T.sdAxisX}</text><text x="6" y="14" font-size="11" font-weight="700" fill="#e2e8f0">${T.sdAxisY}</text>`;
    s += line('ok', '#4ade80') + line(mode, '#facc15') + `<text x="186" y="14" font-size="12" font-weight="800" fill="#4ade80">${T.sdCtl}</text><text x="262" y="14" font-size="12" font-weight="800" fill="#facc15">${T.sdTest}</text>`;
    gr.innerHTML = s;
  }
  function draw(){
    svg.innerHTML = tray(6, 'ok', T.sdCtl) + tray(174, mode, T.sdTest); graph();
    document.getElementById('sd-dayl').textContent = T.sdDay(day); sl.setAttribute('aria-valuetext', T.sdDay(day));
    fb.className = 's-fb info'; fb.innerHTML = day ? T.sdRead(num(H.ok[day]), num(H[mode][day])) + T.sdN[mode][day >= 10 ? 1 : 0] : T.sdStart;
  }
  segOn(document.getElementById('sd-seg'), v => { mode = v; draw(); });
  sl.addEventListener('input', () => { day = +sl.value; draw(); });
  draw();
})();
