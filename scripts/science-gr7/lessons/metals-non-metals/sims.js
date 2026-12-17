/* Explore 1: Metal or Not? c: colour, shiny, mal: flattens, b: bulb brightness 0–1, mp: melting point in °C */
(function(){
  const $ = id => document.getElementById(id), D = { cu: { k: 'm', c: '#c8723a', d: '#7a3c17', sh: 1, mal: 1, b: 1, mp: 1085 }, s: { k: 'n', c: '#eadb3f', d: '#a3941c', sh: 0, mal: 0, b: 0, mp: 115 }, al: { k: 'm', c: '#cfd8e3', d: '#7b8794', sh: 1, mal: 1, b: 1, mp: 660 }, si: { k: 's', c: '#6f7f96', d: '#3a4658', sh: 1, mal: 0, b: 0, mp: 1414 }, c: { k: 'n', c: '#4b5058', d: '#23262b', sh: 0, mal: 0, b: .6, mp: 3500 }, hg: { k: 'm', c: '#dbe3ec', d: '#8b98a8', sh: 1, liq: 1, b: 1, mp: -39 } };
  const O = Object.keys(D), TS = ['look', 'hit', 'cir', 'heat']; let s = 'cu', t = null; const seen = {}, ok = {};
  O.forEach(k => { seen[k] = []; });
  $('lb-s').innerHTML = O.map(k => `<button type="button" data-v="${k}" aria-pressed="${k === s}">${T.lbN[k]}</button>`).join('');
  $('lb-t').innerHTML = TS.map(k => `<button class="btn ghost" type="button" data-v="${k}">${T.lbT[k]}</button>`).join('');
  $('lb-a').innerHTML = ['m', 's', 'n'].map(k => `<button class="btn" type="button" data-v="${k}">${T.lbK[k]}</button>`).join('');
  const say = (c, h) => { $('lb-fb').className = 's-fb ' + c; $('lb-fb').innerHTML = h; };
  const star = (x, y, r) => `<path d="M${x} ${y - r}L${x + r * .22} ${y - r * .22}L${x + r} ${y}L${x + r * .22} ${y + r * .22}L${x} ${y + r}L${x - r * .22} ${y + r * .22}L${x - r} ${y}L${x - r * .22} ${y - r * .22}Z" fill="#fff"/>`;
  const tube = (x, y) => `<rect x="${x}" y="${y}" width="96" height="34" rx="17" fill="#1e293b" stroke="#dbeafe" stroke-width="3"/><path d="M${x + 5} ${y + 17}H${x + 91}Q${x + 91} ${y + 29} ${x + 78} ${y + 30}H${x + 18}Q${x + 5} ${y + 29} ${x + 5} ${y + 17}Z" fill="${D.hg.c}" stroke="${D.hg.d}"/>`;
  const lump = (x, y, d) => `<path d="M${x} ${y}L${x + 12} ${y - 34}L${x + 46} ${y - 48}L${x + 82} ${y - 36}L${x + 96} ${y}Z" fill="${d.c}" stroke="${d.d}" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 12} ${y - 34}L${x + 40} ${y - 24}L${x + 82} ${y - 36}M${x + 40} ${y - 24}L${x + 44} ${y}" stroke="${d.d}" stroke-width="2" fill="none"/>` + (d.sh ? `<path d="M${x + 18} ${y - 32}L${x + 44} ${y - 43}L${x + 56} ${y - 39}L${x + 36} ${y - 29}Z" fill="#fff" opacity=".55"/>` : '');
  function art(){
    const d = D[s], base = '<rect width="320" height="250" rx="12" fill="#12151d"/>', table = '<rect x="20" y="200" width="280" height="12" rx="3" fill="#7c5a3a"/>';
    if (t === 'hit') {
      const ham = '<g transform="rotate(-24 210 92)"><rect x="206" y="60" width="96" height="13" rx="5" fill="#a16207"/><rect x="176" y="40" width="36" height="54" rx="5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="2"/></g>';
      if (d.liq) return base + table + tube(112, 166) + ham + '<path d="M60 60L104 104M104 60L60 104" stroke="#fb7185" stroke-width="9" stroke-linecap="round"/>';
      if (d.mal) return base + table + `<path d="M72 200Q74 184 104 183H216Q246 184 248 200Z" fill="${d.c}" stroke="${d.d}" stroke-width="3"/><path d="M104 188H196" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>` + ham;
      return base + table + [[70, 198, 14], [98, 192, 20], [132, 196, 16], [158, 190, 22], [192, 196, 17], [222, 198, 13], [244, 199, 8], [56, 199, 7]].map(([x, y, r], i) => `<path d="M${x - r} 200L${x - r * .6} ${200 - r * 1.1}L${x + r * .3} ${200 - r * 1.4}L${x + r} 200Z" fill="${d.c}" stroke="${d.d}" stroke-width="2"/>`).join('') + (s === 'si' ? star(104, 178, 8) + star(166, 170, 8) : Array.from({ length: 18 }, (_, i) => `<circle cx="${48 + i * 13}" cy="${196 - i * 7 % 9}" r="2" fill="${d.c}"/>`).join('')) + ham;
    }
    if (t === 'cir') {
      const g = d.b, w = g ? '#facc15' : '#64748b';
      return base + `<path d="M112 196H40V70H112M208 196H280V70H196" stroke="${w}" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="112" y="52" width="72" height="36" rx="4" fill="#1f2937" stroke="#cbd5e1" stroke-width="2"/><rect x="156" y="52" width="28" height="36" fill="#d97706"/><rect x="184" y="62" width="8" height="16" fill="#cbd5e1"/><text x="134" y="77" font-size="20" font-weight="900" fill="#fff" text-anchor="middle">−</text><text x="170" y="77" font-size="20" font-weight="900" fill="#fff" text-anchor="middle">+</text>`
        + (g ? `<circle cx="280" cy="128" r="${30 + g * 22}" fill="#fde047" opacity="${g * .28}"/>` : '') + `<circle cx="280" cy="128" r="24" fill="${g ? '#fde047' : '#1e293b'}" fill-opacity="${g || 1}" stroke="#e2e8f0" stroke-width="3"/><path d="M270 138L274 120L280 132L286 120L290 138" stroke="${g ? '#b45309' : '#64748b'}" stroke-width="2.5" fill="none"/>`
        + (d.liq ? tube(112, 179) : lump(112, 216, d)) + (s === 'si' ? '<circle cx="62" cy="128" r="30" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/><path d="M42 124Q62 106 82 124" stroke="#334155" stroke-width="2" fill="none"/><path d="M62 144L50 120" stroke="#dc2626" stroke-width="3"/><text x="74" y="146" font-size="13" font-weight="800" fill="#334155" text-anchor="middle">mA</text>' : '');
    }
    if (t === 'heat') {
      // −100 to 3 500 °C on a square-root scale, so that low melting points stay readable
      const Y = v => 206 - Math.sqrt(Math.max(0, v + 100)) * 2.85; let g = base + '<rect x="150" y="30" width="22" height="182" rx="11" fill="#1e293b" stroke="#cbd5e1" stroke-width="2.5"/>';
      g += `<rect x="155" y="${Y(d.mp)}" width="12" height="${207 - Y(d.mp)}" fill="#ef4444"/><circle cx="161" cy="214" r="17" fill="#ef4444" stroke="#cbd5e1" stroke-width="2.5"/>`;
      g += [0, 500, 1000, 2000, 3000].map(v => `<path d="M140 ${Y(v)}H150" stroke="#cbd5e1" stroke-width="2"/><text x="134" y="${Y(v) + 5}" font-size="13" fill="#e2e8f0" text-anchor="end">${v >= 1000 ? v / 1000 + ' 000' : v} °C</text>`).join('');
      return g + `<path d="M178 ${Y(d.mp)}L192 ${Y(d.mp) - 8}V${Y(d.mp) + 8}Z" fill="#fde047"/><text x="198" y="${Y(d.mp) + 6}" font-size="17" font-weight="900" fill="#fde047">${d.mp < 0 ? '−' : s === 'c' ? '> ' : ''}${String(Math.abs(d.mp)).replace(/(\d)(\d{3})$/, '$1 $2')} °C</text>` + `<path d="M172 ${Y(25)}H186" stroke="#7dd3fc" stroke-width="2"/><text x="190" y="${Y(25) + (s === 'hg' ? -10 : s === 's' ? 14 : 5)}" font-size="13" font-weight="700" fill="#7dd3fc">${T.lbSolid}</text>`;
    }
    return base + table + (d.liq ? tube(112, 166) : lump(112, 200, d)) + (t === 'look' ? `<circle cx="160" cy="150" r="62" fill="#dbeafe" fill-opacity=".08" stroke="#e2e8f0" stroke-width="6"/><path d="M206 194L246 238" stroke="#a16207" stroke-width="13" stroke-linecap="round"/>` + (d.sh ? star(140, 152, 12) + star(184, 160, 8) : '') : '');
  }
  function draw(){
    $('lb-svg').innerHTML = art(); $('lb-n').innerHTML = seen[s].map(k => `<li><b>${T.lbT[k]}:</b> ${T.lbR[s][k]}</li>`).join('');
    $('lb-t').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === t)); $('lb-a').querySelectorAll('button').forEach(b => { b.disabled = !!ok[s]; });
    $('lb-c').textContent = T.lbC(Object.keys(ok).length, O.length);
  }
  segOn($('lb-s'), v => { s = v; t = null; say(ok[s] ? 'good' : 'info', ok[s] ? `<b>${T.lbN[s]}: ${T.lbK[D[s].k]}.</b> ${T.lbWhy[s]}` : T.lbStart(T.lbN[s])); draw(); });
  $('lb-t').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; t = b.dataset.v; if (!seen[s].includes(t)) seen[s].push(t); if (!ok[s]) say('info', T.lbR[s][t] + (seen[s].length === 4 ? ' ' + T.lbAsk : '')); draw(); });
  $('lb-a').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || ok[s]) return;
    if (seen[s].length < 4) return say('bad', T.lbMore(4 - seen[s].length));
    if (b.dataset.v !== D[s].k) return say('bad', `<b>${T.notQuite}</b> ${T.lbHint}`);
    ok[s] = 1; say('good', `<b>${T.right}</b> ${T.lbWhy[s]}` + (Object.keys(ok).length === O.length ? ' ' + T.lbAll : '')); draw();
  });
  say('info', T.lbStart(T.lbN[s])); draw();
})();

/* Explore 2: Three Groups */
(function(){
  const K = { Au: 'm', Na: 'm', W: 'm', Pb: 'm', O: 'n', Cl: 'n', P: 'n', Br: 'n', Ge: 's', Si: 's', B: 's' }, Z = { Au: 79, Na: 11, W: 74, Pb: 82, O: 8, Cl: 17, P: 15, Br: 35, Ge: 32, Si: 14, B: 5 };
  const tile = k => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="9" fill="#f7ecd0" stroke="#a98d4f" stroke-width="4"/><text x="16" y="28" font-size="17" font-weight="700" fill="#374151">${Z[k]}</text><text x="50" y="70" font-size="42" font-weight="900" fill="#1f2937" text-anchor="middle">${k}</text></svg>`;
  G7.sort('gr-box', { n: 9, deck: Object.keys(K).map(k => ({ p: tile(k), n: T.grI[k][0], c: T.grI[k][1], w: T.grI[k][2], k: K[k] })), bins: T.grBins, ask: T.grAsk, end: T.grEnd, tip: T.grTip }, T);
})();

/* Explore 3: Which Element Is It? */
(function(){
  const P = ['copper-wire', 'balloon', 'bone', 'coal', 'aluminium-can', 'gold-ring', 'salt-shaker', 'robot'];
  G7.cases('us-box', { cases: T.usC.map((c, i) => ({ p: P[i], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.usAsk, end: T.usEnd, tip: T.usTip }, T);
})();
