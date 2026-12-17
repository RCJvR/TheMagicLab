/* Explore 1: Stored or Moving? */
(function(){
  const band = '<svg viewBox="0 0 100 100"><path d="M10 50Q10 38 22 38H78Q90 38 90 50Q90 62 78 62H22Q10 62 10 50Z" fill="none" stroke="#dc2626" stroke-width="7"/><circle cx="14" cy="50" r="10" fill="#c68642" stroke="#5b3512" stroke-width="2.5"/><circle cx="86" cy="50" r="10" fill="#c68642" stroke="#5b3512" stroke-width="2.5"/><path d="M34 24H8M16 16L8 24L16 32M66 24H92M84 16L92 24L84 32" stroke="#facc15" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  const cliff = '<svg viewBox="0 0 100 100"><path d="M0 46H62L56 60L64 74L54 98H0Z" fill="#8b6b45" stroke="#3f2d18" stroke-width="3" stroke-linejoin="round"/><path d="M0 46H62L60 52H0Z" fill="#5f9a3f"/><path d="M42 46L38 30L48 18L64 20L70 34L64 46Z" fill="#94a3b8" stroke="#334155" stroke-width="3" stroke-linejoin="round"/><path d="M54 98H100" stroke="#3f2d18" stroke-width="4"/></svg>';
  const batt = '<svg viewBox="0 0 100 100"><rect x="42" y="6" width="16" height="10" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/><rect x="30" y="15" width="40" height="78" rx="6" fill="#1f2937" stroke="#94a3b8" stroke-width="2.5"/><path d="M31 17H69V40H31Z" fill="#d97706"/><path d="M50 22V34M44 28H56" stroke="#fff" stroke-width="4"/></svg>';
  const wind = '<svg viewBox="0 0 100 100"><path d="M6 34H58Q74 34 74 22Q74 12 64 12Q56 12 56 20M6 52H78Q94 52 94 64Q94 76 82 76Q74 76 74 68M6 70H48Q60 70 60 80Q60 90 50 90Q44 90 44 84" stroke="#7dd3fc" stroke-width="7" fill="none" stroke-linecap="round"/></svg>';
  const P = { band, shelf: cliff, batt, bread: 'bread-loaf', wood: 'firewood', wind, cheetah: 'cheetah', river: 'river', car: 'car', cur: 'copper-wire' }, S = ['band', 'shelf', 'batt', 'bread', 'wood'];
  G7.sort('so-box', { deck: Object.keys(P).map(k => ({ p: P[k], n: T.soI[k][0], c: T.soI[k][1], w: T.soI[k][2], k: S.includes(k) ? 'p' : 'k' })), bins: T.soBins, ask: T.soAsk, end: T.soEnd, tip: T.soTip }, T);
})();

/* Explore 2: Roller Coaster. h(u) is the height (0–100) at position u (0–1); with friction the car loses 22 units along the whole track */
(function(){
  const $ = id => document.getElementById(id), sl = $('tr-s'), LOSS = 22; let fr = false, tm = null, dir = 1;
  // smooth curve through these heights: start, valley, hill, valley, end
  const K = [100, 6, 82, 14, 100], h = u => { const x = Math.min(3.9999, u * 4), i = Math.floor(x), t = (1 - Math.cos((x - i) * Math.PI)) / 2; return K[i] + (K[i + 1] - K[i]) * t; };
  const heat = u => fr ? LOSS * u * u : 0, limit = () => { let u = 0; while (u < 1 && h(Math.min(1, u + .005)) + heat(u + .005) <= 100.001) u += .005; return u; };
  const X = u => 24 + u * 392, Y = v => 168 - v * 1.3;
  function draw(){
    const max = limit(); let u = sl.value / 200; const stuck = u > max + .004; if (stuck) u = max;
    const pe = Math.round(h(u)), q = Math.round(heat(u)), ke = Math.max(0, 100 - pe - q), vals = [pe, ke, q], C = ['#60a5fa', '#facc15', '#fb7185'];
    let s = '<rect width="440" height="300" rx="12" fill="#12151d"/>', d = '';
    for (let i = 0; i <= 100; i++) d += (i ? 'L' : 'M') + X(i / 100).toFixed(1) + ' ' + Y(h(i / 100)).toFixed(1);
    for (let i = 4; i < 100; i += 8) s += `<path d="M${X(i / 100)} ${Y(h(i / 100))}V184" stroke="#475569" stroke-width="3"/>`;
    s += `<path d="M10 184H430" stroke="#4d7c3a" stroke-width="6"/><path d="M24 ${Y(100)}H416" stroke="#94a3b8" stroke-dasharray="5 6"/><path d="${d}" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-linejoin="round"/>`;
    const a = Math.atan2(Y(h(Math.min(1, u + .01))) - Y(h(Math.max(0, u - .01))), X(Math.min(1, u + .01)) - X(Math.max(0, u - .01))) * 180 / Math.PI;
    s += `<g transform="translate(${X(u)} ${Y(h(u))}) rotate(${a})"><rect x="-17" y="-21" width="34" height="14" rx="4" fill="#ef4444" stroke="#fff" stroke-width="1.5"/><circle cx="-6" cy="-26" r="5" fill="#c68642"/><circle cx="7" cy="-26" r="5" fill="#e0ac69"/><circle cx="-10" cy="-5" r="4.5" fill="#0f172a" stroke="#fff" stroke-width="1.5"/><circle cx="10" cy="-5" r="4.5" fill="#0f172a" stroke="#fff" stroke-width="1.5"/></g>`;
    T.trB.slice(0, fr ? 3 : 2).forEach((n, i) => { const y = 202 + i * 32; s += `<text x="14" y="${y + 18}" font-size="15" font-weight="800" fill="#f1f5f9">${n}</text><rect x="126" y="${y}" width="252" height="24" rx="4" fill="#1f2937"/><rect x="126" y="${y}" width="${vals[i] * 2.52}" height="24" rx="4" fill="${C[i]}"/><text x="386" y="${y + 18}" font-size="17" font-weight="900" fill="${C[i]}">${vals[i]}</text>`; });
    $('tr-svg').innerHTML = s; $('tr-go').textContent = T.trGo(!!tm); $('tr-f').textContent = T.trF(fr); $('tr-f').setAttribute('aria-pressed', fr);
    const near = v => Math.abs(u - v) < .03, slope = h(Math.min(1, u + .01)) - h(u);
    const msg = stuck ? T.trStuck : u < .02 ? T.trTop : u > .985 ? T.trEnd : near(.25) ? T.trLow : slope < 0 ? T.trDown : T.trUp;
    $('tr-fb').className = 's-fb ' + (stuck ? 'bad' : 'info'); $('tr-fb').innerHTML = msg + ' <b>' + T.trSum(pe, ke, fr ? q : null) + '</b>';
  }
  const stop = () => { clearInterval(tm); tm = null; };
  $('tr-go').addEventListener('click', () => {
    if (tm) { stop(); return draw(); }
    if (sl.value / 200 >= limit() - .01) sl.value = 0;
    tm = setInterval(() => {
      const u = sl.value / 200, sp = 1 + Math.sqrt(Math.max(0, 100 - h(u) - heat(u))) / 3.2, n = +sl.value + sp;
      sl.value = Math.min(200, n); if (n / 200 >= limit() || n >= 200) { sl.value = n >= 200 ? 200 : Math.ceil(limit() * 200) + 2; stop(); } draw();
    }, 50); draw();
  });
  $('tr-f').addEventListener('click', () => { fr = !fr; draw(); }); sl.addEventListener('input', () => { stop(); draw(); }); draw();
})();

/* Explore 3: Energy on Your Plate (typical kJ per 100 g) */
(function(){
  const $ = id => document.getElementById(id), D = { apple: 220, milk: 270, banana: 375, egg: 650, bread: 1000, bilt: 1100, choc: 2250, nuts: 2400 }, K = Object.keys(D); let k = 'apple';
  const big = n => String(n).replace(/(\d)(\d{3})$/, '$1 $2');
  $('fo-c').innerHTML = K.map(x => `<button type="button" data-v="${x}" aria-pressed="${x === k}">${T.foN[x]}</button>`).join('');
  function draw(){
    const g = +$('fo-g').value, e = Math.round(D[k] * g / 100), min = e * 1000 / 10 / 60;
    $('fo-gl').textContent = T.foG(T.foN[k], g); $('fo-n').textContent = big(e) + ' kJ';
    $('fo-fb').innerHTML = T.foL(min < 90 ? T.foM(Math.round(min)) : T.foH(Math.round(min / 60))) + ' ' + T.foWhy[k] + ' ' + T.foNote;
    let s = `<rect width="340" height="290" rx="12" fill="#12151d"/><text x="12" y="22" font-size="14" font-weight="700" fill="#e2e8f0">${T.foT}</text>`;
    K.forEach((x, i) => { const y = 34 + i * 31, w = D[x] / 2400 * 160, on = x === k; s += `<text x="112" y="${y + 17}" font-size="13.5" font-weight="700" fill="${on ? '#f9a8d4' : '#e2e8f0'}" text-anchor="end">${T.foN[x]}</text><rect x="120" y="${y}" width="${w}" height="23" rx="3" fill="${on ? '#f472b6' : '#64748b'}"/><text x="${126 + w}" y="${y + 17}" font-size="14" font-weight="800" fill="#fff">${big(D[x])}</text>`; });
    $('fo-svg').innerHTML = s;
  }
  segOn($('fo-c'), v => { k = v; draw(); }); $('fo-g').addEventListener('input', draw); draw();
})();
