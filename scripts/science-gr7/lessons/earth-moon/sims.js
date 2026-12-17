/* Explore 1: How Strong Is the Pull? Pull = mA × mB / distance², with 1 at the start (masses 1 and 1, distance 2) */
(function(){
  const $ = id => document.getElementById(id), dec = n => { const s = n >= 10 || n % 1 === 0 ? String(Math.round(n)) : String(Math.round(n * 10) / 10); return document.documentElement.lang === 'af' ? s.replace('.', ',') : s; };
  function draw(){
    const a = +$('pu-a').value, b = +$('pu-b').value, d = +$('pu-d').value, F = a * b / d / d * 4, ra = 17 + a * 6, rb = 17 + b * 6, gap = 92 + d * 62, xa = 220 - gap / 2, xb = 220 + gap / 2, L = 8 + Math.pow(F, .5) * 7;
    $('pu-al').textContent = T.puA(a); $('pu-bl').textContent = T.puB(b); $('pu-dl').textContent = T.puD(d); $('pu-n').textContent = T.puN(dec(F));
    $('pu-fb').innerHTML = (F > 1.01 ? T.puMore : F < .99 ? T.puLess : T.puSame) + ' ' + T.puFb + ' ' + T.puRule;
    let s = '<rect width="440" height="220" rx="12" fill="#0b1020"/>' + [[30, 30], [90, 190], [400, 40], [350, 196], [210, 24], [260, 200], [420, 120], [14, 110]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.8" fill="#cbd5e1"/>`).join('');
    const pl = (x, r, c, t) => `<circle cx="${x}" cy="84" r="${r}" fill="${c}" stroke="#e2e8f0" stroke-width="2"/><text x="${x}" y="91" font-size="20" font-weight="900" fill="#0b1020" text-anchor="middle">${t}</text>`;
    s += pl(xa, ra, '#38bdf8', 'A') + pl(xb, rb, '#fb923c', 'B');
    const ar = (x, dir) => { const e = x + dir * (L + 10); return `<path d="M${x} 152H${x + dir * L}" stroke="#fde047" stroke-width="9"/><path d="M${e + dir * 6} 152L${x + dir * (L - 2)} 141V163Z" fill="#fde047"/><circle cx="${x}" cy="152" r="5" fill="#fde047"/>`; };
    s += `<path d="M${xa} 84V152M${xb} 84V152" stroke="#94a3b8" stroke-dasharray="3 4"/>` + ar(xa, 1) + ar(xb, -1) + `<path d="M${xa} 190H${xb}M${xa} 183V197M${xb} 183V197" stroke="#e2e8f0" stroke-width="2"/><text x="220" y="212" font-size="15" font-weight="800" fill="#f1f5f9" text-anchor="middle">${T.puD(d)}</text>`;
    $('pu-svg').innerHTML = s;
  }
  ['pu-a', 'pu-b', 'pu-d'].forEach(i => $(i).addEventListener('input', draw)); draw();
})();

/* Explore 2: Launch a Moon. Units: start at distance 1 from the centre of the Earth; speed 10 on the slider gives a circle; from 14 it escapes (the exact limit is √2 × the speed for a circle) */
(function(){
  const $ = id => document.getElementById(id), sl = $('la-v'), R = .24, CX = 170, CY = 168, S = 96; let grav = true, tm = null, path = [], i = 0, kind = '';
  function calc(){
    const v = +sl.value === 14 ? 1.42 : sl.value / 10, out = []; let x = 0, y = 1, vx = v, vy = 0; const dt = .004; kind = !grav ? (v ? 'line' : 'rest') : !v ? 'zero' : v === 1 ? 'circle' : v > 1.41 ? 'esc' : 'oval';
    if (kind === 'rest') return [[0, 1]];
    let ang = 0, pa = Math.PI / 2;
    for (let n = 0; n < 30000; n++) {
      if (n % 12 === 0) out.push([x, y]);
      const r = Math.hypot(x, y);
      if (grav && r < R + .05) { if (kind !== 'zero') kind = 'crash'; break; }
      if (r > 3.2 && (kind === 'esc' || kind === 'line')) break;
      if (grav) { const a = -1 / (r * r * r); vx += x * a * dt; vy += y * a * dt; }
      x += vx * dt; y += vy * dt;
      let na = Math.atan2(y, x), da = na - pa; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; ang += da; pa = na; if (Math.abs(ang) >= 2 * Math.PI) { out.push([0, 1]); break; }
    }
    return out;
  }
  function draw(){
    let z = 1; if (path.length) { const far = Math.max(...path.map(p => Math.max(Math.abs(p[0]) / 1.65, p[1] > 0 ? p[1] / 1.6 : -p[1] / 1.45))); z = kind === 'oval' && far > 1 ? 1 / far : 1; }
    const X = x => CX + x * S * z, Y = y => CY - y * S * z, P = path.slice(0, i + 1), m = P.length ? P[P.length - 1] : [0, 1];
    let s = '<defs><clipPath id="lac"><rect width="340" height="320" rx="12"/></clipPath></defs><g clip-path="url(#lac)"><rect width="340" height="320" fill="#0b1020"/>' + [[24, 40], [60, 250], [310, 60], [280, 290], [120, 20], [320, 190], [20, 150], [210, 300]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.8" fill="#cbd5e1"/>`).join('');
    const r = R * S * z; s += `<circle cx="${CX}" cy="${CY}" r="${r}" fill="#2f8fd8" stroke="#bae6fd" stroke-width="2"/><path d="M${CX - r * .5} ${CY - r * .5}Q${CX} ${CY - r * .8} ${CX + r * .35} ${CY - r * .4}L${CX + r * .1} ${CY + r * .6}L${CX - r * .2} ${CY}Z" fill="#5fae4b"/>`;
    if (P.length > 1) s += `<polyline points="${P.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    s += `<circle cx="${X(m[0])}" cy="${Y(m[1])}" r="9" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>`;
    if (P.length < 2 && +sl.value) s += `<path d="M${CX + 12} ${Y(1)}H${CX + 12 + sl.value * 6}" stroke="#4ade80" stroke-width="5"/><path d="M${CX + 22 + sl.value * 6} ${Y(1)}l-12 -8v16Z" fill="#4ade80"/>`;
    if ((kind === 'crash' || kind === 'zero') && i >= path.length - 1 && path.length > 1) s += `<path transform="translate(${X(m[0])} ${Y(m[1])})" d="M0 -18L5 -6L18 -8L8 2L14 14L0 7L-14 14L-8 2L-18 -8L-5 -6Z" fill="#fb7185"/>`;
    $('la-svg').innerHTML = s + '</g>'; $('la-l').textContent = T.laL(sl.value); $('la-g').textContent = T.laG(grav); $('la-g').setAttribute('aria-pressed', grav);
  }
  const reset = () => { clearInterval(tm); tm = null; path = []; i = 0; kind = ''; $('la-fb').className = 's-fb info'; $('la-fb').textContent = T.laStart; draw(); };
  $('la-go').addEventListener('click', () => {
    clearInterval(tm); path = calc(); i = 0; $('la-fb').className = 's-fb info'; $('la-fb').textContent = '…'; const step = Math.max(1, Math.round(path.length / 70));
    tm = setInterval(() => { i = Math.min(path.length - 1, i + step); if (i >= path.length - 1) { clearInterval(tm); tm = null; $('la-fb').className = 's-fb ' + (kind === 'circle' || kind === 'oval' ? 'good' : 'bad'); $('la-fb').innerHTML = T.laR[kind]; } draw(); }, 50);
  });
  sl.addEventListener('input', reset); $('la-g').addEventListener('click', () => { grav = !grav; reset(); }); reset();
})();

/* Explore 3: Jump on Other Worlds (surface gravity in m/s²) */
(function(){
  const $ = id => document.getElementById(id), G = { earth: [9.8, '#3f7d3a', '#5fb0e5'], moon: [1.62, '#94a3b8', '#05070f'], mars: [3.7, '#b4532a', '#e0a074'], jup: [24.8, '#c9a06a', '#7a4a2a'] }, K = Object.keys(G); let w = 'earth';
  $('ju-w').innerHTML = K.map(k => `<button type="button" data-v="${k}" aria-pressed="${k === w}">${T.juW[k]}</button>`).join('');
  function draw(){
    const h = +$('ju-h').value, H = Math.round(h * 9.8 / G[w][0]), U = .54, gy = 244, y = gy - H * U, dark = w !== 'mars'; $('ju-l').textContent = T.juL(h); $('ju-n').textContent = T.juN(H); $('ju-fb').textContent = T.juFb[w] + ' ' + T.juNote;
    let s = `<defs><clipPath id="juc"><rect width="340" height="280" rx="12"/></clipPath></defs><g clip-path="url(#juc)"><rect width="340" height="280" fill="${G[w][2]}"/><rect y="${gy}" width="340" height="40" fill="${G[w][1]}"/>`;
    if (w === 'moon') s += '<ellipse cx="300" cy="264" rx="24" ry="6" fill="#64748b"/><ellipse cx="120" cy="268" rx="30" ry="6" fill="#64748b"/><circle cx="300" cy="44" r="18" fill="#2f8fd8" stroke="#bae6fd" stroke-width="2"/>';
    s += '<rect x="20" y="66" width="62" height="178" fill="#0f172a" opacity=".85"/><path d="M78 ' + gy + 'V70" stroke="#fff" stroke-width="3"/>';
    for (let c = 0; c <= 300; c += 50) s += `<path d="M66 ${gy - c * U}H78" stroke="#fff" stroke-width="2.5"/>` + (c % 100 === 0 ? `<text x="60" y="${gy - c * U + (c ? 5 : -2)}" font-size="13" font-weight="800" fill="#fff" text-anchor="end">${c}</text>` : '');
    s += `<path d="M78 ${y}H250" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 4"/><ellipse cx="190" cy="${gy + 8}" rx="24" ry="5" fill="#000" opacity=".4"/><g transform="translate(190 ${y})" stroke="#1f1408" stroke-width="2" stroke-linejoin="round"><path d="M-9 -30L-12 0H-3L0 -20L3 0H12L9 -30Z" fill="#1d4ed8"/><path d="M-11 -58H11L10 -28H-10Z" fill="#facc15"/><path d="M-11 -56L-24 -76M11 -56L24 -76" stroke="#7a4b25" stroke-width="6" stroke-linecap="round"/><circle cy="-70" r="12" fill="#7a4b25"/><path d="M-12 -72Q-10 -86 0 -85Q10 -86 12 -72Q0 -79 -12 -72Z" fill="#1f1408"/></g>`;
    $('ju-svg').innerHTML = s + '</g>';
  }
  segOn($('ju-w'), v => { w = v; draw(); }); $('ju-h').addEventListener('input', draw); draw();
})();

/* Explore 4: The Moon Seen from South Africa: the lit part grows from the left (southern hemisphere) */
(function(){
  const $ = id => document.getElementById(id), sl = $('ph-d'), CY = 122;
  function face(x, y, r, f){ // f = 0 new … 0.5 full … 1 new
    const grow = f <= .5, k = Math.cos(2 * Math.PI * f); // +1 new, -1 full
    // lit limb on the left while growing, on the right while shrinking; the inner edge is half an ellipse
    const sx = grow ? 1 : -1, rx = Math.abs(k) * r;
    return `<g transform="translate(${x} ${y}) scale(${sx} 1)"><circle r="${r}" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/><path d="M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${rx} ${r} 0 0 ${k > 0 ? 1 : 0} 0 ${-r}Z" fill="#f1f5f9"/></g>`;
  }
  function draw(){
    const d = +sl.value, f = d / 29.5, i = d < 1 || d > 28.6 ? 0 : d < 6.5 ? 1 : d < 8.5 ? 2 : d < 13.8 ? 3 : d < 15.8 ? 4 : d < 21.2 ? 5 : d < 23.2 ? 6 : 7;
    // Sun at the left; new moon at the left; anticlockwise as seen from above the north pole
    const a = Math.PI + 2 * Math.PI * f, ex = 168, R = 84, mx = ex + R * Math.cos(a), my = CY - R * Math.sin(a);
    let s = '<rect width="440" height="250" rx="12" fill="#0b1020"/>' + [60, 100, 140, 180].map(y => `<path d="M10 ${y}H48m-9 -6l9 6l-9 6" stroke="#fde047" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('') + `<text x="10" y="36" font-size="15" font-weight="800" fill="#fde047">${T.phSun}</text>`;
    const half = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z" fill="#020617" opacity=".72"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>`;
    s += `<circle cx="${ex}" cy="${CY}" r="${R}" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 6"/>` + half(ex, CY, 22, '#38bdf8') + `<text x="${ex}" y="${CY + 42}" font-size="14" font-weight="800" fill="#f1f5f9" text-anchor="middle">${T.phE}</text>` + half(mx, my, 12, '#f1f5f9');
    s += `<path d="M284 18V232" stroke="#334155" stroke-width="2"/><text x="362" y="36" font-size="15" font-weight="800" fill="#f1f5f9" text-anchor="middle">${T.phSee}</text>` + face(362, 124, 58, f);
    $('ph-svg').innerHTML = s; $('ph-l').textContent = T.phL(d); $('ph-fb').innerHTML = `<b>${T.phN[i]}.</b> ${T.phF[i]} ${T.phTop}`;
  }
  sl.addEventListener('input', draw); draw();
})();
