const RAD = Math.PI / 180, DAY21 = m => 30.4 * m + 21, DECL = m => -23.44 * Math.cos(2 * Math.PI / 365 * (DAY21(m) + 10));
/* Explore 1: One Year around the Sun. Seen from the side and a little from above north: anticlockwise, December at the right, June at the left */
(function(){
  const $ = id => document.getElementById(id), sl = $('or-m'), CX = 220, CY = 142, RX = 158, RY = 86;
  const pos = m => { const a = (m - 11) / 12 * 2 * Math.PI; return [CX + RX * Math.cos(a), CY - RY * Math.sin(a), Math.sin(a), Math.cos(a)]; };
  const sea = m => m === 11 || m < 2 ? 'su' : m < 5 ? 'au' : m < 8 ? 'wi' : 'sp';
  function earth(m){
    const [x, y, back, side] = pos(m), r = 27 - back * 4, SE = RY / RX, sz = back * Math.sqrt(1 - SE * SE), away = Math.atan2(-back * SE, side) / RAD, sh = -side * r * .35;
    // sz > 0: the lit side faces us (the Earth is behind the Sun); sz < 0: we see mostly the night side
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g transform="rotate(23.5)"><path d="M0 ${-r - 17}V${r + 17}" stroke="#fb7185" stroke-width="3.5" stroke-linecap="round"/></g><circle r="${r}" fill="#2f8fd8"/><clipPath id="orc"><circle r="${r}"/></clipPath><g clip-path="url(#orc)"><g transform="rotate(23.5) translate(${sh} 0)"><path d="M${-r * .55} ${-r * .62}Q${-r * .1} ${-r * .8} ${r * .25} ${-r * .55}L${r * .05} ${-r * .2}L${r * .35} ${r * .05}L${r * .12} ${r * .62}L${-r * .1} ${r * .3}L${-r * .3} ${-r * .1}Z" fill="#5fae4b"/></g></g><g transform="rotate(23.5)"><path d="M${-r} 0Q0 ${r * .22} ${r} 0" stroke="#f8fafc" stroke-width="2" stroke-dasharray="4 3" fill="none"/><circle cx="${r * .1 + sh}" cy="${r * .5}" r="4.5" fill="#ef4444" stroke="#fff" stroke-width="1.5"/></g><path transform="rotate(${away})" d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${Math.abs(sz) * r} ${r} 0 0 ${sz > 0 ? 0 : 1} 0 ${-r}Z" fill="#020617" opacity=".6"/><g transform="rotate(23.5)" font-size="14" font-weight="900" fill="#fff" text-anchor="middle"><text y="${-r - 20}">N</text><text y="${r + 31}">S</text></g></g>`;
  }
  function draw(){
    const m = +sl.value, k = sea(m); $('or-l').textContent = T.orL(T.mon[m]);
    let s = '<rect width="440" height="330" rx="12" fill="#0b1020"/>';
    s += `<ellipse cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 6"/>`;
    for (let i = 0; i < 12; i++) if (i !== m) { const [x, y] = pos(i); s += `<circle cx="${x}" cy="${y}" r="3.5" fill="#94a3b8"/>`; }
    const sun = `<circle cx="${CX}" cy="${CY}" r="36" fill="#fde047" opacity=".16"/><circle cx="${CX}" cy="${CY}" r="26" fill="#fde047"/><text x="${CX}" y="${CY + 5}" font-size="14" font-weight="900" fill="#713f12" text-anchor="middle">${T.orSun}</text>`;
    s += pos(m)[2] > .1 ? earth(m) + sun : sun + earth(m);
    s += `<text x="220" y="316" font-size="18" font-weight="900" fill="#fde047" text-anchor="middle">${T.orSea[k]}</text>`;
    $('or-svg').innerHTML = s; $('or-fb').innerHTML = T.orFb[k] + ' ' + T.orTip + ' ' + T.orScale;
  }
  sl.addEventListener('input', draw); draw();
})();

/* Explore 2: Spread out the Sunlight. A beam 1 m wide covers 1/sin(height) m of ground */
(function(){
  const $ = id => document.getElementById(id), sl = $('ra-a'), dec = n => { const s = n.toFixed(1); return document.documentElement.lang === 'af' ? s.replace('.', ',') : s; };
  let sun = 90;
  function draw(){
    const a = sun, w = 1 / Math.sin(a * RAD), p = Math.round(100 / w), U = 62, gy = 196, L = 130 * 1, x0 = 170 - w * U / 2, x1 = 170 + w * U / 2, c = Math.cos(a * RAD), sn = Math.sin(a * RAD);
    $('ra-l').textContent = T.raL(a); $('ra-n').textContent = T.raN(p); $('ra-fb').className = 's-fb info'; $('ra-fb').innerHTML = T.raFb(dec(w), p) + ' ' + (a >= 60 ? T.raHi : a <= 45 ? T.raLo : '');
    const d = 460; // the rays come from the upper right and are clipped by the sky
    let s = `<defs><clipPath id="rac"><rect width="340" height="${gy}" rx="12"/></clipPath></defs><rect width="340" height="260" rx="12" fill="#16304f"/><path d="M0 ${gy}H340V248Q340 260 328 260H12Q0 260 0 248Z" fill="#5b4636"/>`;
    s += `<g clip-path="url(#rac)"><path d="M${x0} ${gy}L${x0 + d * c} ${gy - d * sn}L${x1 + d * c} ${gy - d * sn}L${x1} ${gy}Z" fill="#fde047" opacity=".3"/>`;
    for (let i = 0; i <= 4; i++) { const x = x0 + (x1 - x0) * i / 4; s += `<path d="M${x} ${gy}L${x + d * c} ${gy - d * sn}" stroke="#fde047" stroke-width="2.5"/>`; }
    s += `</g><rect x="${x0}" y="${gy}" width="${x1 - x0}" height="14" fill="rgb(${120 + p * 1.35},${60 + p * .9},40)"/><path d="M${x0} ${gy + 24}H${x1}M${x0} ${gy + 18}V${gy + 30}M${x1} ${gy + 18}V${gy + 30}" stroke="#fff" stroke-width="2.5"/><text x="170" y="${gy + 50}" font-size="18" font-weight="900" fill="#fff" text-anchor="middle">${dec(w)} m</text><text x="12" y="24" font-size="14" font-weight="700" fill="#fde047">${T.raBeam}</text>`;
    $('ra-svg').innerHTML = s;
  }
  sl.addEventListener('input', () => { sun = +sl.value; draw(); });
  const noon = m => { sun = Math.round(90 - Math.abs(-26.2 - DECL(m))); sl.value = sun; draw(); };
  $('ra-s').addEventListener('click', () => noon(11)); $('ra-w').addEventListener('click', () => noon(5)); draw();
})();

/* Explore 3: Hours of Daylight (sunrise to sunset, with the usual 0,83° for the Sun's size and the bending of light) */
(function(){
  const $ = id => document.getElementById(id), P = { cpt: [-33.9, '#f472b6'], jhb: [-26.2, '#fde047'], nai: [-1.3, '#4ade80'], lon: [51.5, '#38bdf8'] }, K = Object.keys(P), on = { cpt: 1 };
  const hrs = (lat, m) => { const f = lat * RAD, d = DECL(m) * RAD, c = (Math.sin(-.833 * RAD) - Math.sin(f) * Math.sin(d)) / (Math.cos(f) * Math.cos(d)); return 2 / 15 * Math.acos(Math.max(-1, Math.min(1, c))) / RAD; };
  const dec = n => { const s = n.toFixed(1); return document.documentElement.lang === 'af' ? s.replace('.', ',') : s; };
  $('dl-c').innerHTML = K.map(k => `<button type="button" data-v="${k}" aria-pressed="${!!on[k]}">${T.dlC[k]}</button>`).join('');
  function draw(){
    const m = +$('dl-m').value, X = i => 44 + i * 25.4, Y = h => 208 - (h - 6) * 14.5; $('dl-l').textContent = T.dlL(T.mon[m]);
    let s = `<rect width="340" height="260" rx="12" fill="#12151d"/><text x="10" y="20" font-size="13" font-weight="700" fill="#e2e8f0">${T.dlY}</text>`;
    for (let h = 6; h <= 18; h += 3) s += `<path d="M38 ${Y(h)}H330" stroke="${h === 12 ? '#94a3b8' : '#334155'}"/><text x="32" y="${Y(h) + 4}" font-size="12.5" fill="#cbd5e1" text-anchor="end">${h}</text>`;
    for (let i = 0; i < 12; i++) s += `<text x="${X(i)}" y="232" font-size="13" font-weight="${i === m ? 900 : 500}" fill="${i === m ? '#fff' : '#cbd5e1'}" text-anchor="middle">${T.mi[i]}</text>`;
    s += `<path d="M${X(m)} 34V214" stroke="#fff" stroke-dasharray="4 4"/>`;
    K.filter(k => on[k]).forEach(k => { s += `<polyline points="${T.mon.map((_, i) => X(i).toFixed(1) + ',' + Y(hrs(P[k][0], i)).toFixed(1)).join(' ')}" fill="none" stroke="${P[k][1]}" stroke-width="3.5"/><circle cx="${X(m)}" cy="${Y(hrs(P[k][0], m))}" r="5.5" fill="${P[k][1]}" stroke="#0f172a" stroke-width="1.5"/>`; });
    $('dl-svg').innerHTML = s; $('dl-c').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', !!on[b.dataset.v]));
    $('dl-key').innerHTML = K.filter(k => on[k]).map(k => `<span><i data-ml-no-theme style="background:${P[k][1]}"></i>${T.dlNow(T.dlC[k], dec(hrs(P[k][0], m)))}</span>`).join('');
    $('dl-fb').innerHTML = [on.nai ? T.dlNai : '', on.lon ? T.dlLon : '', T.dlFb].filter(Boolean).join(' ');
  }
  $('dl-c').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.v; if (on[k] && Object.keys(on).length > 1) delete on[k]; else on[k] = 1; draw(); });
  $('dl-m').addEventListener('input', draw); draw();
})();

/* Explore 4: True or False? */
G7.cases('my-box', { cases: T.myC.map((c, i) => ({ p: 'earth', q: c[0], o: T.myO, a: [1, 0, 1, 0, 1, 0][i], w: c[1] })), ask: T.myAsk, end: T.myEnd, tip: T.myTip }, T);
