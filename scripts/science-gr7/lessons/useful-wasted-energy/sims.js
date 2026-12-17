/* Explore 1: Useful or Wasted? */
(function(){
  const P = { iron: 'iron', radio: 'radio', fan: 'fan', bulb: 'bulb', stove: 'stove', dry: 'hair-dryer', car: 'car', cand: 'candle', bike: 'motorbike', frid: 'fridge' }, U = ['iron', 'radio', 'fan', 'bulb', 'stove'];
  G7.sort('so-box', { deck: Object.keys(P).map(k => ({ p: P[k], n: T.soI[k][0], c: T.soI[k][1], w: T.soI[k][2], k: U.includes(k) ? 'u' : 'w' })), bins: T.soBins, ask: T.soAsk, end: T.soEnd, tip: T.soTip }, T);
})();

/* Explore 2: Split the Energy (percentages: useful first, then wasted) */
(function(){
  const $ = id => document.getElementById(id), D = { old: [5, 95], led: [40, 60], car: [25, 65, 10], coal: [40, 60], drill: [60, 39, 1], ket: [85, 15] }, K = Object.keys(D), C = ['#4ade80', '#fb7185', '#fb923c']; let k = 'old';
  const big = n => String(n).replace(/(\d)(\d{3})$/, '$1 $2');
  $('fl-m').innerHTML = K.map(x => `<button type="button" data-v="${x}" aria-pressed="${x === k}">${T.flM[x]}</button>`).join('');
  function draw(){
    const E = +$('fl-e').value, d = D[k], H = 1.1; $('fl-el').textContent = T.flE(big(E));
    let s = `<rect width="440" height="280" rx="12" fill="#12151d"/><rect x="16" y="85" width="128" height="${100 * H}" fill="#facc15"/><text x="22" y="72" font-size="16" font-weight="800" fill="#fde047">${T.flIn[k]}</text><text x="26" y="147" font-size="20" font-weight="900" fill="#1f2937">${big(E)} J</text>`;
    let y = 85; const gap = d.length === 3 ? 34 : 60, tot = d.reduce((a, v) => a + v * H, 0) + gap * (d.length - 1); let ty = (280 - tot) / 2;
    d.forEach((v, i) => {
      const h = v * H, t = Math.max(h, 1.5), head = Math.max(9, h * .18);
      s += `<path d="M143 ${y}C200 ${y} 200 ${ty} 252 ${ty}V${ty - head}L${276} ${ty + t / 2}L252 ${ty + t + head}V${ty + t}C200 ${ty + t} 200 ${y + t} 143 ${y + t}Z" fill="${C[i]}"/>`;
      const c = ty + t / 2; s += `<text x="286" y="${c - 4}" font-size="15.5" font-weight="800" fill="#f8fafc">${T.flO[k][i]}</text><text x="286" y="${c + 15}" font-size="15" font-weight="700" fill="${C[i]}">${big(v * E / 100)} J ${i ? T.flW : T.flU}</text>`;
      y += h; ty += h + gap;
    });
    $('fl-svg').innerHTML = s; const u = d[0] * E / 100;
    $('fl-fb').innerHTML = T.flFb(T.flM[k], big(u), big(E - u)) + ' ' + T.flWhy[k] + ' ' + T.flNote;
  }
  segOn($('fl-m'), v => { k = v; draw(); }); $('fl-e').addEventListener('input', draw); draw();
})();

/* Explore 3: From Coal to Light: 40% station, 90% grid, 5% or 40% bulb */
(function(){
  const $ = id => document.getElementById(id); let b = 'old', i = 0;
  const vals = () => [100, 40, 36, b === 'old' ? 2 : 14];
  function draw(){
    const V = vals(), C = ['#94a3b8', '#facc15', '#facc15', '#fef08a'];
    let s = '<rect width="340" height="290" rx="12" fill="#12151d"/>';
    V.forEach((v, n) => {
      const y = 18 + n * 68, on = n <= i; s += `<text x="16" y="${y + 13}" font-size="15.5" font-weight="800" fill="${on ? '#f8fafc' : '#94a3b8'}">${n + 1}. ${T.chS[n]}</text><rect x="16" y="${y + 22}" width="250" height="26" rx="4" fill="#1f2937"/>`;
      if (on) { if (n) s += `<rect x="${16 + v * 2.5}" y="${y + 22}" width="${(V[n - 1] - v) * 2.5}" height="26" fill="#fb7185" opacity=".55"/>`; s += `<rect x="16" y="${y + 22}" width="${v * 2.5}" height="26" rx="3" fill="${C[n]}"/><text x="276" y="${y + 42}" font-size="18" font-weight="900" fill="#fde047">${v} J</text>`; }
    });
    $('ch-svg').innerHTML = s; $('ch-n').textContent = T.chN(V[i]); $('ch-go').textContent = T.chGo(i);
    $('ch-fb').className = 's-fb ' + (i < 3 ? 'info' : b === 'old' ? 'bad' : 'good'); $('ch-fb').innerHTML = i < 3 ? T.chFb[i] : T.chEnd[b] + ' ' + T.chTip;
  }
  $('ch-go').addEventListener('click', () => { i = (i + 1) % 4; draw(); }); segOn($('ch-b'), v => { b = v; draw(); }); draw();
})();
