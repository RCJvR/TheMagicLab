/* Explore 1: The Race of the Rods. Times are for a 10 cm rod and follow the heat diffusivity of each metal (about 97, 34, 23 and 13 mm²/s); time grows with the square of the length */
(function(){
  const $ = id => document.getElementById(id), K = ['al', 'br', 'fe', 'st', 'wo'], B = { al: 20, br: 57, fe: 84, st: 149, wo: 1e5 }, C = { al: '#cbd5e1', br: '#d4a72c', fe: '#6b7280', st: '#94a3b8', wo: '#a1743f' };
  let t = 0, tm = null;
  const time = k => Math.round(B[k] * Math.pow($('ro-l').value / 10, 2)), END = () => time('st') + 16;
  function draw(){
    const L = +$('ro-l').value, w = L * 11, x0 = 168, big = time('st'); $('ro-ll').textContent = T.roL(L); $('ro-t').textContent = T.roT(Math.round(t));
    let s = `<defs>` + K.map(k => { const f = Math.min(1, Math.sqrt(t / time(k))); return `<linearGradient id="rg-${k}"><stop offset="0" stop-color="${t ? '#ef4444' : C[k]}"/><stop offset="${Math.max(.02, f * .75).toFixed(3)}" stop-color="${t ? '#fb923c' : C[k]}"/><stop offset="${Math.max(.04, Math.min(1, f * 1.05)).toFixed(3)}" stop-color="${C[k]}"/></linearGradient>`; }).join('') + `</defs><rect width="440" height="290" rx="12" fill="#12151d"/>`;
    s += `<rect x="112" y="14" width="58" height="232" rx="6" fill="#0e4a6b" stroke="#7dd3fc" stroke-width="2"/><text x="141" y="268" font-size="14" font-weight="700" fill="#fca5a5" text-anchor="middle">${T.roHot}</text>`;
    K.forEach((k, i) => {
      const y = 34 + i * 44, down = t >= time(k), px = x0 + w - 6;
      s += `<text x="104" y="${y + 6}" font-size="15" font-weight="700" fill="#f1f5f9" text-anchor="end">${T.roM[k]}</text><rect x="132" y="${y - 7}" width="${w + x0 - 132}" height="14" rx="4" fill="url(#rg-${k})" stroke="#0f172a"/>`;
      s += down ? `<g transform="translate(${px + 14} ${y + 14}) rotate(70)"><path d="M0 0V12" stroke="#e2e8f0" stroke-width="2"/><rect x="-6" y="-4" width="12" height="5" rx="2" fill="#f472b6"/></g><text x="${px + 34}" y="${y + 6}" font-size="15" font-weight="900" fill="#fde047">${time(k)} s</text>` : `<circle cx="${px}" cy="${y + 8}" r="4" fill="#fef3c7"/><path d="M${px} ${y + 11}V${y + 22}" stroke="#e2e8f0" stroke-width="2"/><rect x="${px - 6}" y="${y + 8}" width="12" height="5" rx="2" fill="#f472b6"/>`;
    });
    $('ro-svg').innerHTML = s;
  }
  const stop = () => { clearInterval(tm); tm = null; $('ro-go').disabled = false; };
  $('ro-go').addEventListener('click', () => {
    stop(); t = 0; $('ro-go').disabled = true; $('ro-fb').className = 's-fb info'; $('ro-fb').textContent = T.roRun;
    const step = END() / 110;
    tm = setInterval(() => { t = Math.min(END(), t + step); if (t >= END()) { stop(); $('ro-fb').className = 's-fb good'; $('ro-fb').innerHTML = T.roDone({ al: time('al'), br: time('br'), fe: time('fe'), st: time('st') }) + ' ' + T.roLen + ' ' + T.roNote; } draw(); }, 50);
  });
  $('ro-l').addEventListener('input', () => { stop(); t = 0; $('ro-fb').className = 's-fb info'; $('ro-fb').textContent = T.roStart; draw(); });
  $('ro-fb').textContent = T.roStart; draw();
})();

/* Explore 2: High or Low? [temperature near the floor, near the ceiling] after a long time */
(function(){
  const $ = id => document.getElementById(id), E = { hlo: [22, 24], hhi: [15, 29], chi: [22, 24], clo: [18, 29] }; let d = 'h', p = 'lo';
  const col = t => { const f = Math.max(0, Math.min(1, (t - 12) / 20)), mix = (a, b) => Math.round(a + (b - a) * f); return `rgb(${mix(30, 190)},${mix(80, 62)},${mix(150, 40)})`; };
  function draw(){
    const m = +$('rm-t').value, s0 = d === 'h' ? 14 : 30, f = 1 - Math.exp(-m / 18), [lo, hi] = E[d + p].map(e => Math.round(s0 + (e - s0) * f)), works = d + p === 'hlo' || d + p === 'chi';
    $('rm-tl').textContent = T.rmT(m);
    const x = 34, y = p === 'lo' ? 168 : 30;
    let s = `<defs><linearGradient id="rmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col(hi)}"/><stop offset="${works ? .5 : .35}" stop-color="${col(works ? (lo + hi) / 2 : hi)}"/><stop offset="${works ? .6 : .65}" stop-color="${col(works ? (lo + hi) / 2 : lo)}"/><stop offset="1" stop-color="${col(lo)}"/></linearGradient><marker id="rma" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fff"/></marker></defs><rect width="440" height="270" rx="12" fill="#12151d"/><rect x="20" y="16" width="400" height="220" fill="url(#rmg)" stroke="#e2e8f0" stroke-width="5"/><path d="M20 238H420" stroke="#8b6b45" stroke-width="9"/>`;
    // child on a chair-free floor, for scale
    s += `<g fill="#0f172a" stroke="#e2e8f0" stroke-width="2"><circle cx="238" cy="128" r="13"/><path d="M224 146Q238 140 252 146L256 190H246V232H230V190H220Z" stroke-linejoin="round"/></g>`;
    if (d === 'h') s += `<rect x="${x}" y="${y}" width="66" height="56" rx="5" fill="#1f2937" stroke="#e2e8f0" stroke-width="2.5"/>` + [0, 1, 2].map(i => `<path d="M${x + 10} ${y + 14 + i * 14}H${x + 56}" stroke="#fb923c" stroke-width="5" stroke-linecap="round"/>`).join('');
    else s += `<rect x="${x}" y="${y + 6}" width="84" height="40" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/><path d="M${x + 10} ${y + 34}H${x + 74}M${x + 10} ${y + 27}H${x + 74}" stroke="#64748b" stroke-width="3"/><circle cx="${x + 72}" cy="${y + 16}" r="3.5" fill="#22c55e"/>`;
    if (m) {
      const a = (p1, o) => `<path d="${p1}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" marker-end="url(#rma)" opacity="${o || .95}"/>`;
      if (d + p === 'hlo') s += a('M68 154V66') + a('M96 40H190') + a('M214 40H330') + a('M392 60V190') + a('M330 218H270') + a('M208 218H120');
      if (d + p === 'chi') s += a('M76 92V190') + a('M100 218H200') + a('M272 218H340') + a('M392 196V70') + a('M340 42H240') + a('M210 42H134');
      if (d + p === 'hhi') s += a('M112 44H190') + a('M220 44H300') + a('M300 72H220') + a('M190 72H116');
      if (d + p === 'clo') s += a('M128 200H200') + a('M274 200H330') + a('M330 222H274') + a('M200 222H128');
    }
    const th = (yy, v) => `<rect x="322" y="${yy}" width="62" height="28" rx="6" fill="#0f172a" stroke="#fde047" stroke-width="2"/><text x="353" y="${yy + 20}" font-size="16" font-weight="900" fill="#fde047" text-anchor="middle">${v} °C</text>`;
    s += th(78, hi) + th(160, lo);
    $('rm-svg').innerHTML = s;
    $('rm-fb').className = 's-fb ' + (!m ? 'info' : works ? 'good' : 'bad'); $('rm-fb').innerHTML = T.rmFb[m ? d + p : d + '0'];
  }
  segOn($('rm-d'), v => { d = v; draw(); }); segOn($('rm-p'), v => { p = v; draw(); }); $('rm-t').addEventListener('input', draw); draw();
})();

/* Explore 3: Envelopes in the Sun (model values) */
(function(){
  const $ = id => document.getElementById(id), C = ['#fb7185', '#f8fafc', '#38bdf8'], E = { sun: [48, 34, 28], sha: [24, 24, 23.5] }; let w = 'sun';
  $('en-key').innerHTML = T.enN.map((n, i) => `<span><i data-ml-no-theme style="background:${C[i]};outline:1px solid #64748b"></i>${n}</span>`).join('');
  const at = (i, t) => 22 + (E[w][i] - 22) * (1 - Math.exp(-t / 6));
  function draw(){
    const t = +$('en-t').value, X = m => 46 + m * 14, Y = v => 208 - (v - 20) * 5.8; $('en-tl').textContent = T.enT(t);
    let s = `<rect width="340" height="260" rx="12" fill="#12151d"/><text x="10" y="20" font-size="13" font-weight="700" fill="#e2e8f0">${T.enY}</text><text x="330" y="250" font-size="13" font-weight="700" fill="#e2e8f0" text-anchor="end">${T.enX}</text>`;
    for (let v = 20; v <= 50; v += 10) s += `<path d="M46 ${Y(v)}H326" stroke="#334155"/><text x="40" y="${Y(v) + 4}" font-size="12.5" fill="#cbd5e1" text-anchor="end">${v}</text>`;
    for (let m = 0; m <= 20; m += 5) s += `<text x="${X(m)}" y="226" font-size="12.5" fill="#cbd5e1" text-anchor="middle">${m}</text>`;
    C.forEach((c, i) => { let d = ''; for (let m = 0; m <= t; m++) d += (m ? 'L' : 'M') + X(m) + ' ' + Y(at(i, m)).toFixed(1); s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="${X(t)}" cy="${Y(at(i, t))}" r="5.5" fill="${c}" stroke="#0f172a" stroke-width="1.5"/>`; });
    $('en-svg').innerHTML = s;
    $('en-fb').innerHTML = !t ? T.enS : '<b>' + T.enNow(...[0, 1, 2].map(i => Math.round(at(i, t)))) + '</b> ' + (w === 'sun' ? (t > 9 ? T.enE + ' ' + T.enNote : '') : T.enSh);
  }
  segOn($('en-w'), v => { w = v; draw(); }); $('en-t').addEventListener('input', draw); draw();
})();

/* Explore 4: Which of the Three? */
(function(){
  const spoon = '<svg viewBox="0 0 100 100"><path d="M8 52H80Q78 88 44 88Q10 88 8 52Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/><ellipse cx="44" cy="52" rx="36" ry="9" fill="#f59e0b" stroke="#7f1d1d" stroke-width="3"/><path d="M50 54L88 12" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/><path d="M26 36Q20 28 26 20M42 34Q36 24 42 14" stroke="#e2e8f0" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>';
  const smoke = '<svg viewBox="0 0 100 100"><path d="M50 60Q30 48 48 36Q64 24 50 8M62 58Q50 46 64 36" stroke="#cbd5e1" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M50 54Q70 74 60 88H40Q30 74 50 54Z" fill="#fb923c"/><path d="M50 70Q58 80 54 88H46Q42 80 50 70Z" fill="#fde047"/><path d="M22 90L78 82M22 82L78 90" stroke="#8b5a2b" stroke-width="8" stroke-linecap="round"/></svg>';
  const P = { spoon, iron: 'iron', feet: 'sand', ket: 'kettle', bird: 'fish-eagle', smoke, sun: 'sun', fire: 'fire', heat: 'heater' }, k = { spoon: 'd', iron: 'd', feet: 'd', ket: 'v', bird: 'v', smoke: 'v', sun: 'r', fire: 'r', heat: 'r' };
  G7.sort('th-box', { deck: Object.keys(P).map(x => ({ p: P[x], n: T.thI[x][0], c: T.thI[x][1], w: T.thI[x][2], k: k[x] })), bins: T.thBins, ask: T.thAsk, end: T.thEnd, tip: T.thTip }, T);
})();
