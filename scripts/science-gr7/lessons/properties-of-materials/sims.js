/* Explore 1: Strip Strength Test (biggest load held by a 1 cm strip, in grams: typical values) */
(function(){
  const M = { news: [2500, 250, '#d6d3c4'], print: [5000, 500, '#f8fafc'], wax: [3000, 2000, '#f3e8c8'], foil: [1000, 1000, '#b6c2cf'], bag: [500, 500, '#f472b6'], cling: [250, 250, '#a5d8f3'] };
  const K = Object.keys(M), $ = id => document.getElementById(id), af = document.documentElement.lang === 'af';
  const kg = g => { const s = String(g / 1000); return af ? s.replace('.', ',') : s; };
  let m = 'news', wet = 0, load = 0, torn = false; const res = {};
  $('st-mat').innerHTML = K.map(k => `<button type="button" data-v="${k}" aria-pressed="${k === m}">${T.stM[k]}</button>`).join('');
  const say = (c, h) => { $('st-fb').className = 's-fb ' + c; $('st-fb').innerHTML = h; };
  const plastic = () => m === 'bag' || m === 'cling';
  function draw(){
    const col = M[m][2], max = M[m][wet], str = plastic() ? 34 * Math.min(1, load / max) : 0, end = 130 + str, y = torn ? 212 : end, w = plastic() ? 26 - str / 5 : 26;
    let s = '<rect width="300" height="300" rx="12" fill="#12151d"/><path d="M30 284H210M60 284V22H176" stroke="#64748b" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="134" y="16" width="32" height="20" rx="3" fill="#94a3b8"/>';
    if (torn) s += `<path d="M137 36H163V76L156 70L150 80L143 71L137 78Z" fill="${col}"/><path d="M137 ${y - 40}L143 ${y - 46}L150 ${y - 37}L156 ${y - 47}L163 ${y - 41}V${y}H137Z" fill="${col}"/>`;
    else s += `<path d="M137 36H163L${150 + w / 2} 80L163 ${end}H137L${150 - w / 2} 80Z" fill="${col}"/>`;
    if (wet) s += [[144, 46], [155, 56], [148, torn ? y - 22 : 104]].map(([x, v]) => `<path d="M${x} ${v}q-5 8 0 10q5 -2 0 -10z" fill="#38bdf8" stroke="#075985"/>`).join('');
    s += `<rect x="132" y="${y}" width="36" height="9" rx="3" fill="#94a3b8"/><path d="M150 ${y + 9}v8" stroke="#cbd5e1" stroke-width="3"/>`;
    const r = load ? 12 + Math.sqrt(load) / 2.6 : 0;
    if (load) s += `<path d="M${150 - r * .7} ${y + 17}H${150 + r * .7}L${150 + r} ${y + 17 + r * 1.15}H${150 - r}Z" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>`;
    s += `<text x="286" y="70" font-size="26" font-weight="900" fill="#fff" text-anchor="end">${kg(load)} kg</text>`;
    $('st-svg').innerHTML = s; $('st-add').disabled = $('st-kg').disabled = torn; bars();
  }
  function bars(){
    const X = g => 112 + g / 5000 * 182;
    let s = `<rect width="320" height="262" rx="12" fill="#12151d"/><text x="12" y="20" font-size="13" font-weight="700" fill="#e2e8f0">${T.stMax}</text>`;
    for (let v = 0; v <= 5; v++) s += `<path d="M${X(v * 1000)} 32V228" stroke="#263044"/><text x="${X(v * 1000)}" y="242" font-size="12" fill="#cbd5e1" text-anchor="middle">${v}</text>`;
    K.forEach((k, i) => { const y = 36 + i * 32; s += `<text x="106" y="${y + 16}" font-size="12.5" font-weight="700" fill="${k === m ? '#4ade80' : '#e2e8f0'}" text-anchor="end">${T.stM[k]}</text>`;
      [0, 1].forEach(w => { const v = res[k + w]; if (v) s += `<rect x="112" y="${y + w * 12}" width="${X(v) - 112}" height="11" rx="2" fill="${w ? '#38bdf8' : '#facc15'}"/>`; }); });
    s += `<rect x="112" y="249" width="10" height="9" fill="#facc15"/><text x="126" y="258" font-size="12" fill="#e2e8f0">${T.stD}</text><rect x="190" y="249" width="10" height="9" fill="#38bdf8"/><text x="204" y="258" font-size="12" fill="#e2e8f0">${T.stW}</text>`;
    $('st-bars').innerHTML = s;
  }
  function fresh(){ load = 0; torn = false; say('info', T.stStart(T.stM[m])); draw(); }
  function add(g){
    if (torn) return; const max = M[m][wet]; load += g;
    if (load > max) {
      // a big step can jump over the limit: the strip still held everything up to its real maximum
      torn = true; res[m + wet] = max;
      const both = res[m + 0] && res[m + 1];
      say('bad', T.stTear(T.stM[m].toLowerCase(), kg(max)) + ' ' + (both ? (M[m][0] > M[m][1] ? T.stWetP : T.stWetN) : T.stNote));
    } else say('good', plastic() && load >= max * .5 ? T.stStretch(kg(load)) : T.stHold(kg(load)));
    draw();
  }
  $('st-add').addEventListener('click', () => add(250)); $('st-kg').addEventListener('click', () => add(1000)); $('st-new').addEventListener('click', fresh);
  segOn($('st-mat'), v => { m = v; fresh(); }); segOn($('st-wet'), v => { wet = +v; fresh(); }); fresh();
})();

/* Explore 2: Boil and Graph */
(function(){
  const $ = id => document.getElementById(id); let bp = 100, R = [22];
  const temp = k => Math.min(bp, Math.round(22 + 16.6 * k - .55 * k * k));
  const say = (c, h) => { $('bo-fb').className = 's-fb ' + c; $('bo-fb').innerHTML = h; };
  const count = () => R.filter(t => t === bp).length;
  function draw(){
    const t = R[R.length - 1], boil = t === bp, on = R.length > 1;
    let s = '<rect width="300" height="270" rx="12" fill="#12151d"/>';
    s += '<path d="M62 196H222M78 196L66 256M206 196L218 256" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><rect x="122" y="234" width="40" height="22" rx="4" fill="#475569"/>';
    if (on) s += '<path d="M142 234Q120 216 142 200Q164 216 142 234Z" fill="#f97316"/><path d="M142 234Q132 224 142 214Q152 224 142 234Z" fill="#fde047"/>';
    s += `<path d="M80 ${boil ? 102 : 98}Q110 ${boil ? 92 : 98} 142 ${boil ? 100 : 98}T204 ${boil ? 100 : 98}V188Q204 194 198 194H86Q80 194 80 188Z" fill="#2b7fb8" opacity=".75"/><path d="M76 64H208M80 64V188Q80 194 86 194H198Q204 194 204 188V64" stroke="#dbeafe" stroke-width="3" fill="none"/>`;
    const b = boil ? [[96, 170, 8], [120, 140, 10], [112, 182, 7], [150, 178, 9], [170, 130, 11], [188, 164, 8], [100, 118, 10], [146, 112, 8], [186, 112, 7]] : t >= 60 ? [[92, 186, 2.5], [108, 188, 2], [126, 186, 3], [150, 188, 2], [168, 186, 2.5], [190, 188, 2], [118, 160, 2], [178, 150, 2]] : [];
    s += b.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e0f2fe" fill-opacity=".55" stroke="#f0f9ff" stroke-width="1.3"/>`).join('');
    if (boil) s += [100, 142, 184].map(x => `<path d="M${x} 56q-10 -12 0 -22t0 -20" stroke="#e2e8f0" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`).join('');
    const h = 120 * t / 110;
    s += `<rect x="236" y="40" width="16" height="136" rx="8" fill="#e5e7eb"/><rect x="240" y="${170 - h}" width="8" height="${h + 8}" fill="#dc2626"/><circle cx="244" cy="184" r="14" fill="#dc2626" stroke="#e5e7eb" stroke-width="3"/><path d="M234 60Q214 60 190 124V150" stroke="#94a3b8" stroke-width="2" fill="none" stroke-dasharray="4 4"/><text x="252" y="228" font-size="22" font-weight="900" fill="#fff" text-anchor="middle">${t} °C</text>`;
    $('bo-svg').innerHTML = s; graph(); $('bo-wait').disabled = count() >= 3;
  }
  function graph(){
    const X = k => 44 + k * 28, Y = t => 226 - t * 1.75; let s = `<rect width="320" height="270" rx="12" fill="#12151d"/><text x="10" y="18" font-size="13" font-weight="700" fill="#e2e8f0">${T.boY}</text><text x="310" y="264" font-size="13" font-weight="700" fill="#e2e8f0" text-anchor="end">${T.boX}</text>`;
    for (let t = 0; t <= 110; t += 10) s += `<path d="M44 ${Y(t)}H310" stroke="${t % 20 ? '#1c2333' : '#2b364c'}"/>` + (t % 20 ? '' : `<text x="38" y="${Y(t) + 4}" font-size="12" fill="#cbd5e1" text-anchor="end">${t}</text>`);
    for (let k = 0; k <= 9; k++) s += `<text x="${X(k)}" y="243" font-size="12" fill="#cbd5e1" text-anchor="middle">${k * 3}</text>`;
    s += `<path d="M44 30V226H310" stroke="#94a3b8" fill="none"/><polyline points="${R.map((t, k) => X(k) + ',' + Y(t)).join(' ')}" fill="none" stroke="#60a5fa" stroke-width="3"/>` + R.map((t, k) => `<circle cx="${X(k)}" cy="${Y(t)}" r="4.5" fill="#fff" stroke="#2563eb" stroke-width="2"/>`).join('');
    $('bo-g').innerHTML = s;
  }
  function reset(){ R = [22]; say('info', T.boStart); draw(); }
  $('bo-wait').addEventListener('click', () => {
    if (count() >= 3) return; R.push(temp(R.length)); const t = R[R.length - 1], mi = (R.length - 1) * 3;
    if (count() >= 3) say('good', T.boDone(t) + (bp < 100 ? ' ' + T.boHigh : '')); else say('info', t === bp ? T.boBoil(mi, t) : t >= 60 ? T.boSmall(mi, t) : T.boWarm(mi, t)); draw();
  });
  $('bo-new').addEventListener('click', reset); segOn($('bo-place'), v => { bp = +v; reset(); }); reset();
})();

/* Explore 3: Solid, Liquid or Gas? (melting and boiling points in °C) */
(function(){
  const D = { water: [0, 100], eth: [-114, 78], lead: [327, 1749], salt: [801, 1465], silver: [962, 2162], gold: [1064, 2836], copper: [1085, 2562], iron: [1538, 2861] };
  const $ = id => document.getElementById(id), sl = $('ss-s'), big = n => String(Math.abs(n)).replace(/(\d)(\d{3})$/, '$1 $2'), deg = n => (n < 0 ? '−' : '') + big(n) + ' °C';
  // first half of the slider covers −150 to 150 °C, the second half 150 to 3 000 °C
  const toT = v => v <= 100 ? Math.round(-150 + v * 3) : Math.round((150 + (v - 100) * 28.5) / 10) * 10, toV = t => t <= 150 ? (t + 150) / 3 : 100 + (t - 150) / 28.5;
  $('ss-q').innerHTML = T.ssQ.map(([n, t]) => `<button type="button" data-v="${t}">${n} (${deg(t)})</button>`).join('');
  function draw(t){
    const c = { s: 0, l: 0, g: 0 };
    $('ss-t').textContent = deg(t); sl.setAttribute('aria-valuetext', deg(t));
    $('ss-tiles').innerHTML = Object.entries(D).map(([k, [m, b]]) => { const s = t < m ? 's' : t < b ? 'l' : 'g'; c[s]++; return `<div class="tile ${s}"><b>${T.ssN[k]}</b>${T.ssS[s]}<br><span style="font-size:13.5px">${T.ssMp} ${deg(m)}<br>${T.ssBp} ${deg(b)}</span></div>`; }).join('');
    $('ss-fb').innerHTML = T.ssF(c.s, c.l, c.g) + ' ' + (t >= 150 && t < 327 ? T.ssPan : T.ssTip);
  }
  sl.addEventListener('input', () => draw(toT(+sl.value)));
  $('ss-q').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { sl.value = toV(+b.dataset.v); draw(+b.dataset.v); } });
  draw(toT(+sl.value));
})();

/* Explore 4: You Are the Designer */
(function(){
  const P = ['cooking-pot', 'copper-wire', 'coins', 'window', 'tyre', 'plastic-bottle', 'aluminium-can'];
  G7.cases('ch-box', { cases: T.chC.map((c, i) => ({ p: P[i], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.chAsk, end: T.chEnd, tip: T.chTip }, T);
})();
