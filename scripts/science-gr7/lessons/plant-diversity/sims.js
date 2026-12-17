/* Explore 1: Spores, Cones or Flowers? */
(function(){
  const K = { fern: 'n', moss: 'n', cycad: 'g', 'pine-cone': 'g' };
  G7.sort('pg-box', { deck: Object.keys(T.pgI).map(k => ({ p: k, n: T.pgI[k][0], w: T.pgI[k][1], k: K[k] || 'a' })), bins: T.pgBins, ask: T.pgAsk, end: T.pgEnd, tip: T.pgTip }, T);
})();

/* Explore 2: Where Are the Seeds? */
(function(){
  const svg = document.getElementById('ln-svg'), go = document.getElementById('ln-go');
  let k = 'fern', near = false;
  const lab = (x, y, t, x2, y2, a) => `<path d="M${x2} ${y2}L${x} ${y}" stroke="#f8fafc" stroke-width="1.5"/><circle cx="${x2}" cy="${y2}" r="3" fill="#f8fafc"/><text x="${x + (a === 'end' ? -4 : 4)}" y="${y + 5}" font-size="14" font-weight="800" fill="#f8fafc" text-anchor="${a || 'start'}" stroke="#14231b" stroke-width="4" paint-order="stroke">${t}</text>`;
  const FAR = { fern: 'fern', pine: 'pine-cone', apple: 'apple' };
  const NEAR = {
    fern: () => {
      // one leaflet from below: midrib, lobes, and a round spore spot on each lobe
      let s = ''; const L = [56, 96, 136, 176, 216];
      L.forEach(y => [-1, 1].forEach(d => { const w = 96 - Math.abs(y - 146) * .3; s += `<path d="M170 ${y + 14}Q${170 + d * w * .6} ${y - 16} ${170 + d * w} ${y - 4}Q${170 + d * w * .7} ${y + 26} 170 ${y + 26}Z" fill="#6aa84f" stroke="#2f5d2a" stroke-width="2"/><path d="M170 ${y + 20}Q${170 + d * w * .5} ${y + 4} ${170 + d * w * .9} ${y - 2}" stroke="#2f5d2a" stroke-width="1.5" fill="none"/>`;
        [.34, .62].forEach(f => { const cx = 170 + d * w * f, cy = y + 8 - f * 8; s += `<circle cx="${cx}" cy="${cy}" r="8.5" fill="#7a4a1e"/>` + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${cx + 4.6 * Math.cos(i)}" cy="${cy + 4.6 * Math.sin(i * 1.05)}" r="1.9" fill="#d6a35c"/>`).join(''); }); }));
      return s + '<path d="M170 20V268" stroke="#2f5d2a" stroke-width="5" stroke-linecap="round"/>' + lab(16, 264, T.lnL.under, 130, 226) + lab(238, 34, T.lnL.spores, 203, 61);
    },
    pine: () => `<path d="M170 262Q70 236 60 130Q66 54 170 44Q274 54 280 130Q270 236 170 262Z" fill="#8b5a2b" stroke="#4a2f1b" stroke-width="4"/><path d="M170 250V70" stroke="#6b4320" stroke-width="2"/>`
      + [-1, 1].map(d => `<path d="M${170 + d * 34} 196Q${170 + d * 18} 120 ${170 + d * 44} 66Q${170 + d * 84} 98 ${170 + d * 58} 196Z" fill="#e9c58d" stroke="#8a6a3a" stroke-width="2"/><ellipse cx="${170 + d * 45}" cy="206" rx="15" ry="22" fill="#3b2412" stroke="#1f130a" stroke-width="2"/>`).join('') + lab(12, 30, T.lnL.scale, 100, 82) + lab(272, 268, T.lnL.seed, 218, 218) + lab(252, 30, T.lnL.wing, 222, 108),
    apple: () => '<path d="M170 62Q120 34 76 64Q36 100 54 170Q78 250 134 256Q170 246 206 256Q262 250 286 170Q304 100 264 64Q220 34 170 62Z" fill="#fff3d6" stroke="#c0392b" stroke-width="8"/><path d="M170 62Q166 36 182 18" stroke="#5b3a21" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M170 104Q226 120 222 164Q206 204 170 214Q134 204 118 164Q114 120 170 104Z" fill="#f3dfae" stroke="#b99b5e" stroke-width="2.5"/>'
      + [-1, 1].map(d => `<path d="M170 122Q${170 + d * 44} 132 ${170 + d * 40} 166Q${170 + d * 30} 192 170 200Z" fill="#e2c483" stroke="#b99b5e" stroke-width="2"/><path d="M${170 + d * 20} 136Q${170 + d * 36} 160 ${170 + d * 20} 184Q${170 + d * 6} 160 ${170 + d * 20} 136Z" fill="#5b2f14" stroke="#2b150a" stroke-width="2"/>`).join('') + lab(14, 30, T.lnL.flesh, 84, 96) + lab(330, 282, T.lnL.core, 214, 178, 'end') + lab(306, 30, T.lnL.seed, 194, 152)
  };
  function draw(){
    svg.innerHTML = `<rect width="340" height="290" rx="12" fill="#14231b"/>` + (near ? NEAR[k]() : SVGE(170, 145, FAR[k], 220));
    go.textContent = near ? T.lnOut : T.lnIn;
    document.getElementById('ln-name').textContent = T.lnT[k][0]; document.getElementById('ln-txt').innerHTML = T.lnT[k][near ? 2 : 1];
  }
  segOn(document.getElementById('ln-seg'), v => { k = v; near = false; draw(); });
  go.addEventListener('click', () => { near = !near; draw(); });
  draw();
})();

/* Explore 3: One Seed Leaf or Two? */
(function(){
  const box = s => `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="12" fill="#14231b"/>${s}</svg>`;
  const pet = (n, r, w, c, r0) => Array.from({ length: n }, (_, i) => `<path d="M100 100Q${100 - w} ${100 - r * .6} 100 ${100 - r}Q${100 + w} ${100 - r * .6} 100 100Z" fill="${c}" stroke="#7a2348" stroke-width="2" transform="rotate(${i * 360 / n + (r0 || 0)} 100 100)"/>`).join('');
  const P = {
    seed: ['<path d="M100 20Q160 40 154 110Q146 172 100 182Q54 172 46 110Q40 40 100 20Z" fill="#f8f1d8" stroke="#a16207" stroke-width="5"/><path d="M100 62Q134 84 126 132Q118 164 100 170Q82 164 74 132Q66 84 100 62Z" fill="#facc15" stroke="#a16207" stroke-width="2"/><path d="M100 88Q110 112 104 146L100 158L96 146Q90 112 100 88Z" fill="#86b95a" stroke="#3f6b22" stroke-width="2"/>',
      '<g stroke="#7f1d1d" stroke-width="4" fill="#fbe9c6"><path d="M92 40Q30 34 28 96Q30 160 78 164Q66 130 84 104Q98 84 92 40Z"/><path d="M108 40Q170 34 172 96Q170 160 122 164Q134 130 116 104Q102 84 108 40Z"/></g><path d="M100 84Q112 100 100 124Q88 100 100 84Z" fill="#86b95a" stroke="#3f6b22" stroke-width="2"/><path d="M100 88Q88 70 76 72Q82 88 100 92Q118 88 124 72Q112 70 100 88" fill="#86b95a" stroke="#3f6b22" stroke-width="2"/>'],
    root: ['<rect y="46" width="200" height="154" fill="#5b3a21"/><path d="M100 10V48" stroke="#5fb548" stroke-width="12"/><g stroke="#f3e3c3" stroke-width="3.5" fill="none" stroke-linecap="round">' + [-76, -56, -38, -20, -6, 8, 24, 42, 60, 78].map((d, i) => `<path d="M${100 + d * .07} 46Q${100 + d * .7} ${78 + i % 3 * 8} ${100 + d} ${150 + (i * 13) % 34}"/>`).join('') + '</g>',
      '<rect y="46" width="200" height="154" fill="#5b3a21"/><path d="M100 10V48" stroke="#5fb548" stroke-width="12"/><path d="M91 46Q94 130 100 190Q106 130 109 46Z" fill="#f3e3c3"/><g stroke="#f3e3c3" stroke-width="3" fill="none" stroke-linecap="round"><path d="M96 74Q66 82 44 104M104 88Q136 96 160 120M97 110Q70 120 56 144M103 126Q128 136 140 158M98 146Q82 154 74 172"/></g>'],
    stem: ['<path d="M100 196V20" stroke="#6aa84f" stroke-width="12" stroke-linecap="round"/><g stroke="#3f6b22" stroke-width="3"><path d="M93 60h14M93 104h14M93 148h14"/></g><g fill="#7cc35e" stroke="#3f6b22" stroke-width="2"><path d="M104 148Q150 128 178 66Q166 122 104 160Z"/><path d="M96 104Q52 86 26 30Q32 84 96 116Z"/><path d="M104 60Q136 46 156 10Q146 50 104 70Z"/></g>',
      '<g stroke="#7a5230" fill="none" stroke-linecap="round"><path d="M100 196V110" stroke-width="13"/><path d="M100 130Q72 108 56 66M100 116Q128 92 142 52M100 112V40" stroke-width="8"/><path d="M70 92Q48 88 34 92M126 88Q148 86 166 96M100 72L80 48" stroke-width="5"/></g><g fill="#6aa84f" stroke="#2f5d2a" stroke-width="2">' + [[56, 62], [34, 92], [142, 48], [168, 98], [100, 34], [78, 44]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="12"/>`).join('') + '</g>'],
    leaf: ['<path d="M100 8Q134 80 116 192H84Q66 80 100 8Z" fill="#7cc35e" stroke="#2f5d2a" stroke-width="3"/><g stroke="#2f5d2a" stroke-width="2" fill="none"><path d="M100 14V190M100 26Q84 90 91 190M100 26Q116 90 109 190M98 34Q76 96 86 178M102 34Q124 96 114 178"/></g>',
      '<path d="M100 10Q186 54 160 124Q140 164 100 172Q60 164 40 124Q14 54 100 10Z" fill="#6aa84f" stroke="#2f5d2a" stroke-width="3"/><g stroke="#2f5d2a" fill="none" stroke-linecap="round"><path d="M100 16V196" stroke-width="4"/><path d="M100 148Q130 138 152 118M100 148Q70 138 48 118M100 112Q136 100 160 78M100 112Q64 100 40 78M100 76Q126 66 142 48M100 76Q74 66 58 48" stroke-width="2.5"/><path d="M128 136L134 104L146 88M72 136L66 104L54 88M130 102L124 68M70 102L76 68M116 142L114 108M84 142L86 108" stroke-width="1.4"/></g>'],
    flower: [pet(3, 84, 46, '#fbb6ce') + pet(3, 80, 34, '#f472b6', 60) + '<g stroke="#fef3c7" stroke-width="3">' + [0, 1, 2, 3, 4, 5].map(i => `<path d="M100 100V72" transform="rotate(${i * 60 + 30} 100 100)"/>`).join('') + '</g><circle cx="100" cy="100" r="9" fill="#86b95a"/>', pet(5, 84, 62, '#f9a8d4') + '<circle cx="100" cy="100" r="17" fill="#facc15" stroke="#a16207" stroke-width="2"/>'],
    fruit: ['<circle cx="100" cy="100" r="78" fill="#86b95a" stroke="#3f6b22" stroke-width="4"/>' + [0, 120, 240].map(a => `<g transform="rotate(${a} 100 100)"><path d="M100 92Q64 70 72 42Q100 24 128 42Q136 70 100 92Z" fill="#e9f5d8" stroke="#3f6b22" stroke-width="2.5"/><ellipse cx="89" cy="56" rx="8" ry="12" fill="#7a4a1e"/><ellipse cx="111" cy="56" rx="8" ry="12" fill="#7a4a1e"/></g>`).join(''),
      '<circle cx="100" cy="100" r="80" fill="#fff3d6" stroke="#c0392b" stroke-width="6"/>' + [0, 1, 2, 3, 4].map(i => `<g transform="rotate(${i * 72} 100 100)"><path d="M100 94Q78 74 100 42Q122 74 100 94Z" fill="#e2c483" stroke="#b99b5e" stroke-width="2"/><ellipse cx="100" cy="72" rx="5.5" ry="11" fill="#5b2f14"/></g>`).join('')]
  };
  const keys = Object.keys(P), parts = document.getElementById('md-parts');
  parts.innerHTML = keys.map((k, i) => `<button type="button" data-v="${k}" aria-pressed="${!i}">${T.mdP[k]}</button>`).join('');
  const show = k => { document.getElementById('md-l').innerHTML = box(P[k][0]); document.getElementById('md-r').innerHTML = box(P[k][1]); document.getElementById('md-fb').innerHTML = T.mdN[k]; };
  segOn(parts, show); show('seed');
  segOn(document.getElementById('md-mode'), v => { document.getElementById('md-a').style.display = v === 'cmp' ? '' : 'none'; document.getElementById('md-b').style.display = v === 'test' ? '' : 'none'; });
  G7.sort('mt-box', { deck: keys.flatMap(k => [0, 1].map(i => ({ p: box(P[k][i]), n: T.mdP[k], k: i ? 'd' : 'm', w: T.mdN[k] }))), bins: T.mtBins, n: 10, ask: T.mtAsk, end: T.mtEnd, tip: T.mtTip }, T);
})();
