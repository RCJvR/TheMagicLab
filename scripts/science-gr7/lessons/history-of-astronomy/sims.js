/* Explore 1: A Day, a Month or a Year? */
(function(){
  const S = b => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#0f1b3d" stroke="#475569" stroke-width="2"/>${b}</svg>`, st = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 4}" fill="#fff"/>`;
  const rise = '<svg viewBox="0 0 100 100"><path d="M50 22A28 28 0 0 1 78 56H22A28 28 0 0 1 50 22Z" fill="#fde047"/><path d="M50 4V14M18 18L26 26M82 18L74 26M6 48H14M94 48H86" stroke="#fde047" stroke-width="5" stroke-linecap="round"/><path d="M4 62H96V92H4Z" fill="#4d7c3a"/></svg>';
  const noon = '<svg viewBox="0 0 100 100"><circle cx="58" cy="16" r="12" fill="#fde047"/><path d="M4 78H96V94H4Z" fill="#a8845a"/><path d="M50 80V36" stroke="#7c4a21" stroke-width="7" stroke-linecap="round"/><path d="M50 82L38 88" stroke="#1f1408" stroke-width="7" stroke-linecap="round"/></svg>';
  const north = '<svg viewBox="0 0 100 100"><path d="M4 62H96V92H4Z" fill="#4d7c3a"/><path d="M8 62A15 15 0 0 1 38 62Z" fill="#fde047"/><path d="M47 62A11 11 0 0 1 69 62ZM74 62A10 10 0 0 1 94 62Z" fill="#fde047" opacity=".4"/><path d="M84 40H30M42 30L28 40L42 50" stroke="#e2e8f0" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  const cres = S('<path d="M50 24A26 26 0 0 0 50 76A36 36 0 0 1 50 24Z" fill="#f1f5f9"/>'), half = S('<circle cx="50" cy="50" r="26" fill="#334155"/><path d="M50 24A26 26 0 0 0 50 76Z" fill="#f1f5f9"/>');
  const lim = S(st(34, 44) + st(44, 36) + st(52, 46, 5) + st(62, 40) + st(48, 58) + st(60, 56) + st(70, 50, 3)), naka = S('<path d="M50 20L55 45L80 50L55 55L50 80L45 55L20 50L45 45Z" fill="#fff"/>' + st(24, 30, 2) + st(76, 72, 2)), turn = S(st(50, 18, 5) + st(50, 44, 5) + st(38, 28) + st(60, 30) + '<path d="M22 58A30 30 0 1 0 78 58" stroke="#7dd3fc" stroke-width="4" fill="none"/><path d="M14 62L23 50L32 62Z" fill="#7dd3fc"/>');
  const P = { rise, noon, turn, full: 'full-moon', ram: cres, grow: half, lim, naka, north }, k = { rise: 'd', noon: 'd', turn: 'd', full: 'm', ram: 'm', grow: 'm', lim: 'y', naka: 'y', north: 'y' };
  G7.sort('dm-box', { deck: Object.keys(P).map(x => ({ p: P[x], n: T.dmI[x][0], c: T.dmI[x][1], w: T.dmI[x][2], k: k[x] })), bins: T.dmB, ask: T.dmAsk, end: T.dmEnd, tip: T.dmTip }, T);
})();

/* Explore 2: Find South without a Compass. Real star positions [hour angle offset in degrees, distance from the pole in degrees, size]; seen from latitude 34° south, looking south */
(function(){
  const $ = id => document.getElementById(id), sl = $('sx-m'), K = 4.6, HZ = 330, PY = HZ - 34 * K;
  // right ascension × 15 and 90° − |declination|: Acrux, Gacrux, Mimosa, Delta, Epsilon, Alpha and Beta Centauri
  const ST = [[186.6, 26.9, 4.4], [187.8, 32.9, 3.9], [191.9, 30.3, 3.9], [183.8, 31.3, 3.1], [185.3, 29.6, 1.7], [219.9, 29.2, 5], [210.9, 29.6, 4]];
  const R = [[186, 250], [135, 180], [252, 284], [108, 210]]; // [sidereal angle, where south is]
  let i = 0, pts = 0, ok = false, help = false;
  const at = (s, lst, px) => { const a = (lst - s[0]) * Math.PI / 180; return [px + s[1] * K * Math.sin(a), PY - s[1] * K * Math.cos(a)]; };
  function draw(){
    const [lst, px] = R[i], P = ST.map(s => at(s, lst, px)), m = +sl.value;
    let s = '<rect width="440" height="372" rx="12" fill="#0b1433"/>';
    for (let n = 0; n < 46; n++) s += `<circle cx="${(n * 97 + 31 + i * 53) % 436 + 2}" cy="${(n * 61 + 17 + i * 29) % 310 + 30}" r="${n % 5 ? .9 : 1.5}" fill="#94a3b8"/>`;
    if (help || ok) { const [a, g] = P, dx = a[0] - g[0], dy = a[1] - g[1]; s += `<path d="M${g[0]} ${g[1]}L${px} ${PY}" stroke="#fde047" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="${px}" cy="${PY}" r="7" fill="none" stroke="#fde047" stroke-width="3"/>` + (ok ? `<path d="M${px} ${PY + 8}V${HZ}" stroke="#4ade80" stroke-width="3" stroke-dasharray="7 5"/>` : ''); }
    s += `<path d="M${P[1][0]} ${P[1][1]}L${P[0][0]} ${P[0][1]}M${P[2][0]} ${P[2][1]}L${P[3][0]} ${P[3][1]}" stroke="#7dd3fc" stroke-width="1.5" opacity=".7"/>` + P.map((p, n) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${ST[n][2]}" fill="${n > 4 ? '#fde68a' : '#fff'}"/>`).join('');
    s += `<path d="M0 ${HZ}L60 ${HZ - 5}L130 ${HZ + 2}L210 ${HZ - 3}L300 ${HZ + 1}L380 ${HZ - 5}L440 ${HZ}V360Q440 372 428 372H12Q0 372 0 360Z" fill="#1c1917"/><circle cx="16" cy="15" r="5" fill="#fff"/><text x="27" y="20" font-size="14" font-weight="800" fill="#fff">${T.sxCross}</text><circle cx="160" cy="15" r="5" fill="#fde68a"/><text x="171" y="20" font-size="14" font-weight="800" fill="#fde68a">${T.sxPoint}</text>`;
    s += `<path d="M${m} ${HZ - 18}V${HZ + 6}M${m - 10} ${HZ + 2}L${m} ${HZ + 14}L${m + 10} ${HZ + 2}Z" stroke="${ok ? '#4ade80' : '#f472b6'}" stroke-width="4" fill="${ok ? '#4ade80' : '#f472b6'}"/><text x="${m}" y="${HZ + 34}" font-size="18" font-weight="900" fill="${ok ? '#4ade80' : '#f9a8d4'}" text-anchor="middle">${T.sxS}${ok ? '' : '?'}</text>`;
    $('sx-svg').innerHTML = s; $('sx-n').textContent = T.sxN(pts, R.length); $('sx-go').disabled = sl.disabled = ok; $('sx-next').disabled = !ok; $('sx-next').textContent = ok && i === R.length - 1 ? T.again : T.next;
  }
  const say = (c, h) => { $('sx-fb').className = 's-fb ' + c; $('sx-fb').innerHTML = h; };
  const load = () => { ok = help = false; sl.value = i % 2 ? 400 : 40; say('info', T.sxStart + ' ' + T.sxTip); draw(); };
  sl.addEventListener('input', draw); $('sx-h').addEventListener('click', () => { help = true; draw(); });
  $('sx-go').addEventListener('click', () => { const d = sl.value - R[i][1]; if (Math.abs(d) > 14) { say('bad', (d > 0 ? T.sxL : T.sxR) + ' ' + T.sxTip); return; } ok = true; pts++; say('good', T.sxOk + (i === R.length - 1 ? ' ' + T.sxEnd : '')); draw(); });
  $('sx-next').addEventListener('click', () => { if (!ok) return; if (i === R.length - 1) { i = 0; pts = 0; } else i++; load(); }); load();
})();

/* Explore 3: Galilei's Notebook. Period in days and distance in radii of Jupiter */
(function(){
  const $ = id => document.getElementById(id), sl = $('ju-d'), M = [[1.769, 5.9, '#fde047', .6], [3.551, 9.4, '#7dd3fc', 2.2], [7.155, 15, '#4ade80', 4.1], [16.689, 26.3, '#f9a8d4', 5.2]]; let col = false;
  function draw(){
    const n = +sl.value, CX = 250, U = 6.5; $('ju-l').textContent = T.juL(n); $('ju-c').setAttribute('aria-pressed', col);
    let s = '<rect width="440" height="330" rx="12" fill="#0b1020"/>';
    for (let d = 1; d <= 12; d++) {
      const y = 20 + (d - 1) * 23.4, on = d <= n; s += `<path d="M76 ${y}H430" stroke="#1e293b"/><text x="10" y="${y + 5}" font-size="13.5" font-weight="${d === n ? 900 : 600}" fill="${on ? (d === n ? '#fff' : '#cbd5e1') : '#94a3b8'}">${T.juN(d)}</text>`;
      if (!on) continue; s += `<circle cx="${CX}" cy="${y}" r="7.5" fill="#f5c98a"/><path d="M${CX - 7} ${y - 2}H${CX + 7}M${CX - 7} ${y + 2.5}H${CX + 7}" stroke="#b4703a" stroke-width="1.5"/>`;
      M.forEach(([p, r, c, f], k) => { const x = r * Math.sin(2 * Math.PI * (d - 1) / p + f); if (Math.abs(x) > 1.15) s += `<circle cx="${(CX + x * U).toFixed(1)}" cy="${y}" r="${k === 2 ? 4 : 3.4}" fill="${col ? c : '#fff'}"/>`; });
    }
    if (col) T.juM.forEach((m, k) => { s += `<circle cx="${22 + k * 108}" cy="312" r="6" fill="${M[k][2]}"/><text x="${34 + k * 108}" y="317" font-size="14.5" font-weight="800" fill="#f1f5f9">${m}</text>`; });
    $('ju-svg').innerHTML = s; $('ju-fb').innerHTML = T.juFb.find(x => n <= x[0])[1];
  }
  sl.addEventListener('input', draw); $('ju-c').addEventListener('click', () => { col = !col; draw(); }); draw();
})();

/* Explore 4: Who Came First? */
(function(){
  const $ = id => document.getElementById(id), E = T.tiE; let n = 0, order = [];
  const say = (c, h) => { $('ti-fb').className = 's-fb ' + c; $('ti-fb').innerHTML = h; };
  function draw(){ $('ti-out').innerHTML = E.slice(0, n).map(e => `<div><b>${e[0]}</b><span>${e[1]}</span></div>`).join(''); $('ti-in').innerHTML = order.filter(i => i >= n).map(i => `<button class="btn ghost" type="button" data-v="${i}">${E[i][1]}</button>`).join(''); $('ti-re').disabled = n < E.length; }
  function load(){ n = 0; do order = G7.mix(E.map((_, i) => i)); while (order.every((v, i) => v === i)); say('info', T.tiStart); draw(); }
  $('ti-in').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (+b.dataset.v !== n) return say('bad', `<b>${T.notQuite}</b> ${T.tiNo}`); n++; say('good', n === E.length ? T.tiEnd : T.tiOk); draw(); });
  $('ti-re').addEventListener('click', load); load();
})();
