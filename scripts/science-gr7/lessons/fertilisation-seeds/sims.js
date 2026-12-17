/* Explore 1: Follow the Pollen Tube (pollen tube enters the ovule next to the egg cell, at the top here) */
(function(){
  const svg = document.getElementById('ft-svg'), back = document.getElementById('ft-back'), next = document.getElementById('ft-next');
  let st = 0;
  const lab = (x, y, t, x2, y2, a) => `<path d="M${x} ${y}L${x2} ${y2}" stroke="#f8fafc" stroke-width="1.5"/><circle cx="${x2}" cy="${y2}" r="2.6" fill="#f8fafc"/><text x="${x + (a === 'end' ? -4 : 4)}" y="${y + 5}" font-size="14" font-weight="800" fill="#f8fafc" text-anchor="${a || 'start'}" stroke="#12201a" stroke-width="4" paint-order="stroke">${t}</text>`;
  const male = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#f97316" stroke="#7c2d12" stroke-width="1.5"/>`;
  function draw(){
    const L = T.ftL; let s = '<rect x="-60" width="430" height="380" rx="12" fill="#12201a"/>';
    if (st < 6) {
      s += '<path d="M158 52V150Q84 172 82 254Q84 344 170 350Q256 344 258 254Q256 172 182 150V52Z" fill="#a7d48a" stroke="#2f6b2a" stroke-width="3"/><path d="M106 254Q108 188 170 184Q232 188 234 254Q232 322 170 326Q108 322 106 254Z" fill="#e6f4d7" stroke="#2f6b2a" stroke-width="2"/><ellipse cx="170" cy="50" rx="42" ry="13" fill="#86b95a" stroke="#2f6b2a" stroke-width="3"/>';
      s += '<path d="M170 322V306" stroke="#2f6b2a" stroke-width="7"/><path d="M162 204Q122 210 122 256Q124 304 170 308Q216 304 218 256Q218 210 178 204Q176 212 170 212Q164 212 162 204Z" fill="#fff7ed" stroke="#92400e" stroke-width="3"/><ellipse cx="170" cy="256" rx="30" ry="38" fill="#fde7c7" stroke="#b45309" stroke-width="2"/>';
      // the egg cell lies near the opening, the two other cells in the middle
      const egg = st >= 4, en = st >= 5;
      s += `<circle cx="170" cy="232" r="${egg ? 11 : 8}" fill="${egg ? '#22c55e' : '#f472b6'}" stroke="#1f2937" stroke-width="2"/>` + (en ? '<ellipse cx="170" cy="266" rx="19" ry="14" fill="#facc15" stroke="#1f2937" stroke-width="2"/>' : '<circle cx="163" cy="262" r="6.5" fill="#c084fc" stroke="#1f2937" stroke-width="1.6"/><circle cx="177" cy="262" r="6.5" fill="#c084fc" stroke="#1f2937" stroke-width="1.6"/>');
      if (st >= 1) s += '<circle cx="170" cy="30" r="13" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/>' + [0, 60, 120, 180, 240, 300].map(a => `<circle cx="${170 + 13 * Math.cos(a * Math.PI / 180)}" cy="${30 + 13 * Math.sin(a * Math.PI / 180)}" r="2" fill="#92400e"/>`).join('');
      const tip = [0, 0, 128, 218, 218, 218][st];
      if (st >= 2) s += `<path d="M170 42V${tip}" stroke="#f59e0b" stroke-width="9" stroke-linecap="round"/><path d="M170 42V${tip}" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>`;
      if (st === 1) s += male(165, 30) + male(175, 31); if (st === 2) s += male(170, 110) + male(170, 124); if (st === 3) s += male(170, 200) + male(170, 214); if (st === 4) s += male(183, 240);
      if (st === 0) s += lab(262, 24, L.stigma, 204, 48) + lab(250, 104, L.style, 178, 104) + lab(292, 168, L.ovary, 246, 208, 'middle') + lab(60, 190, L.ovule, 132, 224, 'end') + lab(66, 262, L.egg, 164, 234, 'end') + lab(70, 330, L.two, 158, 266, 'end');
      if (st === 1) s += lab(232, 18, L.pollen, 184, 28) + lab(96, 92, L.male, 163, 32, 'end');
      if (st === 2 || st === 3) s += lab(236, 92, L.tube, 175, 92) + lab(st === 2 ? 104 : 96, st === 2 ? 138 : 160, L.male, 165, st === 2 ? 118 : 204, 'end');
      if (st === 4) s += lab(78, 190, L.egg, 161, 229, 'end') + lab(240, 92, L.tube, 175, 92);
      if (st === 5) s += lab(84, 326, L.endo.split(' ')[0], 156, 270, 'end') + lab(78, 190, L.egg, 161, 229, 'end');
    } else {
      s += '<path d="M160 18V84Q52 100 46 208Q50 340 170 352Q290 340 294 208Q288 100 180 84V18Z" fill="#e0803a" stroke="#7c2d12" stroke-width="4"/><path d="M152 16H188" stroke="#7a5230" stroke-width="10" stroke-linecap="round"/><path d="M160 20V84H180V20Z" fill="#9c7a4a"/><path d="M80 214Q84 122 170 118Q256 122 260 214Q254 314 170 320Q86 314 80 214Z" fill="#fde7c7" stroke="#b45309" stroke-width="2"/>';
      s += '<path d="M170 138Q112 146 110 218Q116 292 170 298Q224 292 230 218Q228 146 170 138Z" fill="#fef3c7" stroke="#78350f" stroke-width="9"/><path d="M170 160Q134 168 132 222Q140 276 170 280Q200 276 208 222Q206 168 170 160Z" fill="#facc15" opacity=".75"/><path d="M170 172Q186 190 176 214Q186 236 170 250Q154 236 164 214Q154 190 170 172Z" fill="#22a052" stroke="#14532d" stroke-width="2"/>';
      s += lab(272, 60, L.fruit, 258, 136) + lab(58, 60, L.seed, 120, 182, 'end') + lab(290, 364, L.endo, 196, 252, 'end') + lab(108, 366, L.young, 168, 236, 'end');
    }
    svg.innerHTML = s;
    document.getElementById('ft-n').textContent = T.ftStep(st + 1, 7); document.getElementById('ft-name').textContent = T.ftS[st][0]; document.getElementById('ft-txt').innerHTML = T.ftS[st][1];
    back.disabled = !st; next.textContent = st === 6 ? T.again : T.ftNext;
  }
  back.addEventListener('click', () => { st--; draw(); });
  next.addEventListener('click', () => { st = (st + 1) % 7; draw(); });
  draw();
})();

/* Explore 2: Bean Diary (a bush bean; typical values, not measured data) */
(function(){
  const H = [[0, 0], [6, 0], [9, 3], [15, 10], [21, 17], [30, 29], [36, 37], [42, 42], [48, 44], [54, 45], [72, 45]];
  const at = d => { for (let i = 1; i < H.length; i++) if (d <= H[i][0]) { const [a, b] = [H[i - 1], H[i]]; return a[1] + (b[1] - a[1]) * (d - a[0]) / (b[0] - a[0]); } return 45; };
  const stage = d => d < 3 ? 0 : d < 9 ? 1 : d < 21 ? 2 : d < 39 ? 3 : d < 51 ? 4 : d < 66 ? 5 : 6;
  const svg = document.getElementById('bn-svg'), gr = document.getElementById('bn-graph'), sl = document.getElementById('bn-day');
  const num = v => { const t = v.toFixed(1).replace('.0', ''); return document.documentElement.lang === 'af' ? t.replace('.', ',') : t; };
  let day = 0;
  function plant(){
    const g = 236, st = stage(day), h = at(day), top = g - h * 4.4, dry = st === 6, green = dry ? '#b59a4a' : '#4d9a3b', leaf = dry ? '#c9ad5c' : '#6fbf52';
    let s = '<rect width="300" height="330" rx="12" fill="#8fd0f2"/><circle cx="262" cy="36" r="17" fill="#facc15"/><path d="M0 236H300V318a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#5b3a21"/>';
    if (st < 2) {
      s += day >= 3 ? `<path d="M150 272Q154 ${284 + day} 150 ${288 + day * 4}" stroke="#f3e3c3" stroke-width="5" fill="none" stroke-linecap="round"/>` + (day >= 6 ? '<path d="M150 264Q164 250 156 240" stroke="#a9cf7c" stroke-width="6" fill="none" stroke-linecap="round"/>' : '') : '';
      return s + `<path d="M128 266Q128 ${st ? 250 : 254} 148 ${st ? 250 : 254}Q174 ${st ? 250 : 254} 174 268Q172 ${st ? 284 : 280} 154 ${st ? 280 : 277}Q146 272 140 278Q128 280 128 266Z" fill="#b8623a" stroke="#5b2410" stroke-width="2.5"/>`;
    }
    s += '<g stroke="#f3e3c3" fill="none" stroke-linecap="round"><path d="M150 236V' + Math.min(318, 270 + day * 1.4) + '" stroke-width="5"/><path d="M150 254Q126 262 112 284M150 262Q176 270 190 292M150 282Q134 290 128 308" stroke-width="3"/></g>';
    s += `<path d="M150 236Q146 ${(g + top) / 2} 150 ${top}" stroke="${green}" stroke-width="${3 + h / 12}" fill="none" stroke-linecap="round"/>`;
    const lf = (x, y, d, z) => `<g transform="translate(${x} ${y}) scale(${d * z} ${z})"><path d="M0 0L12 -6" stroke="${green}" stroke-width="3"/>${[[-50, 26], [0, 30], [50, 26]].map(([a, r]) => `<path d="M12 -6q${r * .5} ${-r * .45} ${r} 0q${-r * .5} ${r * .45} ${-r} 0z" fill="${leaf}" stroke="${dry ? '#8a7130' : '#2f6b2a'}" stroke-width="1.5" transform="rotate(${a} 12 -6)"/>`).join('')}</g>`;
    if (day < 21) s += `<ellipse cx="140" cy="${g - h * 2.2}" rx="10" ry="6" fill="#e3d29a" stroke="#8a7130"/><ellipse cx="160" cy="${g - h * 2.2}" rx="10" ry="6" fill="#e3d29a" stroke="#8a7130"/>`;
    const n = Math.max(1, Math.floor(h / 8));
    for (let i = 0; i < n; i++) { const y = top + i * 33; if (y < g - 12) s += lf(150, y, i % 2 ? 1 : -1, .75 + Math.min(.55, h / 90)) + (i === 0 ? lf(150, y, 1, .7) : ''); }
    if (st === 4) s += [[128, 96], [176, 118], [122, 148], [180, 170]].map(([x, y]) => `<path d="M${x - 8} ${y}q-6-12 4-13 4 0 4 6 0-6 5-6 9 2 3 13-8 5-16 0z" fill="#fff" stroke="#a78bfa" stroke-width="2"/>`).join('');
    if (st >= 5) s += [[126, 96, 14], [174, 112, -14], [120, 146, 12], [180, 164, -12]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y}q9 22 0 ${st === 6 ? 50 : 44}q-9-22 0-${st === 6 ? 50 : 44}z" fill="${dry ? '#d9c07a' : '#86c25e'}" stroke="${dry ? '#7a5f22' : '#2f6b2a'}" stroke-width="2"/>${[12, 22, 32].map(d => `<circle cx="${x}" cy="${y + d}" r="3" fill="${dry ? '#8b3d1c' : '#a9d886'}"/>`).join('')}</g>`).join('');
    return s;
  }
  function graph(){
    const X = d => 40 + d * 3.7, Y = h => 158 - h * 2.6; let s = '';
    for (let h = 0; h <= 50; h += 10) s += `<path d="M40 ${Y(h)}H308" stroke="#263044"/><text x="34" y="${Y(h) + 4}" font-size="11" fill="#cbd5e1" text-anchor="end">${h}</text>`;
    for (let d = 0; d <= 72; d += 12) s += `<text x="${X(d)}" y="173" font-size="11" fill="#cbd5e1" text-anchor="middle">${d}</text>`;
    const pts = []; for (let d = 0; d <= day; d += 3) pts.push([X(d), Y(at(d))]);
    s += `<path d="M40 22V158H308" stroke="#94a3b8" stroke-width="1.5" fill="none"/><text x="308" y="187" font-size="11" font-weight="700" fill="#e2e8f0" text-anchor="end">${T.bnX}</text><text x="6" y="14" font-size="11" font-weight="700" fill="#e2e8f0">${T.bnY}</text><polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#4ade80" stroke-width="3"/>${pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.8" fill="#4ade80"/>`).join('')}`;
    gr.innerHTML = s;
  }
  function draw(){
    const st = stage(day); svg.innerHTML = plant(); graph();
    document.getElementById('bn-dayl').textContent = T.bnDay(day); sl.setAttribute('aria-valuetext', T.bnDay(day));
    document.getElementById('bn-name').textContent = T.bnS[st][0]; document.getElementById('bn-fb').innerHTML = T.bnH(num(at(day))) + T.bnS[st][1];
  }
  sl.addEventListener('input', () => { day = +sl.value; draw(); });
  draw();
})();

/* Explore 3: How Do They Travel? */
(function(){
  const K = { dandelion: 'w', combretum: 'w', coconut: 'v', seabean: 'v', burr: 'a', tomato: 'a', marula: 'a', 'pea-pod': 'b', bean: 'b' };
  const P = { combretum: `<svg viewBox="0 0 100 100"><path d="M50 4V20" stroke="#7a5230" stroke-width="4"/>${[[-1, 38], [1, 38], [-1, 20], [1, 20]].map(([d, w]) => `<path d="M50 14Q${50 + d * w * 1.3} 22 ${50 + d * w} 54Q${50 + d * w} 86 50 92Z" fill="${w > 30 ? '#d9a066' : '#b97a3f'}" stroke="#6b3f1a" stroke-width="2.5"/>`).join('')}<ellipse cx="50" cy="54" rx="7" ry="28" fill="#7a4a1e"/></svg>`,
    seabean: '<svg viewBox="0 0 100 100"><path d="M50 90Q10 70 12 40Q18 12 44 18Q50 20 54 26Q62 14 78 20Q96 34 86 60Q76 84 50 90Z" fill="#6b2f17" stroke="#f8fafc" stroke-width="3"/><path d="M26 36Q30 26 40 28" stroke="#c98a5e" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
    marula: '<svg viewBox="0 0 100 100"><path d="M58 16Q62 6 74 6" stroke="#6b4a2f" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="36" cy="46" r="27" fill="#f2cf4a" stroke="#f8fafc" stroke-width="3"/><circle cx="66" cy="62" r="27" fill="#fbe9a8" stroke="#d9a520" stroke-width="5"/><ellipse cx="66" cy="62" rx="14" ry="16" fill="#8b5a2b" stroke="#4a2f1b" stroke-width="2"/><g fill="#4a2f1b"><circle cx="61" cy="56" r="2"/><circle cx="71" cy="58" r="2"/><circle cx="65" cy="68" r="2"/></g></svg>',
    bean: '<svg viewBox="0 0 100 100"><path d="M50 4V20" stroke="#7a5f22" stroke-width="4"/><path d="M50 18Q22 30 30 52Q40 68 18 84" stroke="#c9a24e" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M50 18Q78 30 70 52Q60 68 82 84" stroke="#c9a24e" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M50 18Q22 30 30 52Q40 68 18 84M50 18Q78 30 70 52Q60 68 82 84" stroke="#8a6a24" stroke-width="2" fill="none"/><g fill="#8b3d1c" stroke="#f8fafc" stroke-width="1.5"><ellipse cx="50" cy="52" rx="6" ry="4.5"/><ellipse cx="48" cy="76" rx="6" ry="4.5"/><ellipse cx="90" cy="46" rx="6" ry="4.5"/><ellipse cx="10" cy="48" rx="6" ry="4.5"/></g></svg>' };
  G7.sort('dp-box', { deck: Object.keys(K).map(k => ({ p: P[k] || k, n: T.dpI[k][0], c: T.dpI[k][1], w: T.dpI[k][2], k: K[k] })), bins: T.dpBins, ask: T.dpAsk, end: T.dpEnd, tip: T.dpTip }, T);
})();
