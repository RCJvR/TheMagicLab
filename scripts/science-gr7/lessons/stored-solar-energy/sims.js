/* Explore 1: Dim the Sun (about a tenth of the energy reaches the next link) */
(function(){
  const $ = id => document.getElementById(id), sl = $('di-s'), big = n => String(n).replace(/(\d)(\d{3})$/, '$1 $2');
  function draw(){
    const v = +sl.value, E = [v * 100, v * 10, v]; $('di-l').textContent = T.diL(v);
    let s = `<rect width="340" height="290" rx="12" fill="rgb(${Math.round(10 + v * .12)},${Math.round(14 + v * .36)},${Math.round(30 + v * .6)})"/><circle cx="292" cy="42" r="${v ? 22 + v * .22 : 0}" fill="#fde047" opacity="${v / 260}"/><circle cx="292" cy="42" r="22" fill="${v ? '#fde047' : '#1f2937'}" opacity="${v ? .35 + v * .0065 : 1}" stroke="${v ? 'none' : '#94a3b8'}" stroke-width="2"/><text x="14" y="28" font-size="14" font-weight="700" fill="#f1f5f9">${T.diT}</text>`;
    const C = ['#4ade80', '#fdba74', '#c4b5fd'], P = ['mealie', 'mouse', 'owl'], B = [190, 66, 23];
    T.diN.forEach((n, i) => { const y = 78 + i * 70, w = B[i] * v / 100; s += `<g opacity="${(.35 + v * .0065).toFixed(2)}">${SVGE(34, y + 12, P[i], 50)}</g><text x="66" y="${y}" font-size="16" font-weight="800" fill="#fff">${n}</text><rect x="66" y="${y + 9}" width="${B[i]}" height="30" rx="4" fill="#020617" opacity=".5"/><rect x="66" y="${y + 9}" width="${w}" height="30" rx="4" fill="${C[i]}"/><text x="${76 + B[i]}" y="${y + 31}" font-size="17" font-weight="900" fill="#fff">${big(E[i])}</text>`; if (i < 2) s += `<path d="M120 ${y + 50}h8v-6l10 10l-10 10v-6h-8Z" fill="#e2e8f0" transform="rotate(90 129 ${y + 54})"/>`; });
    $('di-svg').innerHTML = s; const f = $('di-fb'); f.className = 's-fb ' + (v > 45 ? 'info' : 'bad'); f.textContent = T.diFb.find(x => v > x[0])[1];
  }
  sl.addEventListener('input', draw); draw();
})();

/* Explore 2: Make a Fossil Fuel */
(function(){
  const $ = id => document.getElementById(id), sl = $('fm-t'); let k = 'coal';
  const lab = (x, y, t, c) => `<text x="${x}" y="${y}" font-size="15" font-weight="800" fill="${c || '#fff'}" text-anchor="middle">${t}</text>`;
  const tree = (x, y, h) => `<path d="M${x - 4} ${y}L${x - 2} ${y - h}H${x + 2}L${x + 4} ${y}Z" fill="#8b6b45"/>` + [-60, -25, 25, 60, 0].map(a => `<path transform="translate(${x} ${y - h}) rotate(${a})" d="M0 0Q-7 -16 0 -32Q7 -16 0 0Z" fill="#4f9d3a"/>`).join('');
  function layer(y, h, c, t, tc){ return `<rect y="${y}" width="340" height="${h + 1}" fill="${c}"/>` + (t && h >= 17 ? lab(170, y + h / 2 + 5, t, tc) : ''); }
  function draw(){
    const n = +sl.value, coal = k === 'coal', L = T.fmLab; $('fm-l').textContent = `${T.fmL(n + 1)}: ${T.fmN[k][n]}`; $('fm-fb').innerHTML = T.fmF[k][n];
    let s = '<defs><clipPath id="fmc"><rect width="340" height="290" rx="12"/></clipPath></defs><g clip-path="url(#fmc)"><rect width="340" height="290" fill="#7cc3ea"/>';
    const down = (y) => n >= 3 ? [70, 170, 270].map(x => `<path d="M${x - 7} ${y}h14v16h9l-16 17l-16 -17h9Z" fill="#fde047" stroke="#713f12" stroke-width="1.5"/>`).join('') : '';
    if (n === 0 || n === 1) s += '<circle cx="296" cy="38" r="20" fill="#fde047"/>' + [[270, 52, 236, 74], [278, 62, 256, 96], [296, 68, 296, 104]].map(a => `<path d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>`).join('');
    if (coal) {
      if (n === 0) s += layer(190, 26, '#2f7fa8') + layer(216, 74, '#5b4636') + tree(48, 206, 120) + tree(112, 210, 92) + tree(176, 204, 130) + tree(238, 212, 84) + tree(304, 210, 74) + lab(271, 208, L.water);
      if (n === 1) s += layer(176, 44, '#2f7fa8') + layer(220, 28, '#3f5a2c', L.plants) + layer(248, 42, '#5b4636') + tree(60, 196, 90) + '<g transform="translate(150 208) rotate(84)">' + tree(0, 0, 80) + '</g><g transform="translate(320 214) rotate(-82)">' + tree(0, 0, 70) + '</g>' + lab(106, 203, L.water);
      if (n === 2) s += layer(110, 34, '#2f7fa8', L.water) + layer(144, 64, '#a8845a', L.mud, '#1f1408') + layer(208, 38, '#4a3018', L.peat) + layer(246, 44, '#5b4636');
      if (n === 3) s += layer(60, 60, '#c2a06c', L.mud, '#1f1408') + layer(120, 50, '#a8845a') + layer(170, 56, '#7a6a5c', L.rock) + layer(226, 26, '#33200f', L.peat) + layer(252, 38, '#5b4636') + down(124);
      if (n === 4) s += layer(60, 14, '#5f9a3f') + layer(74, 56, '#c2a06c', L.mud, '#1f1408') + layer(130, 92, '#7a6a5c', L.rock) + layer(222, 24, '#0b0b0f', L.coal) + layer(246, 44, '#5b4636') + '<rect x="262" y="60" width="26" height="186" fill="#1f2937"/><path d="M250 60L275 16L300 60M258 46H292M264 34H286" stroke="#334155" stroke-width="5" fill="none"/><path d="M275 20V214" stroke="#e2e8f0" stroke-width="2"/><rect x="266" y="212" width="18" height="22" fill="#facc15" stroke="#713f12" stroke-width="2"/>';
    } else {
      const dots = (y0, y1, m, c) => Array.from({ length: m }, (_, i) => `<circle cx="${(i * 67 + 23) % 330 + 5}" cy="${y0 + (i * 41) % (y1 - y0)}" r="${2.5 + i % 3}" fill="${c[i % c.length]}"/>`).join('');
      if (n === 0) s += layer(80, 166, '#1d6fa5') + layer(246, 44, '#5b4636') + dots(96, 190, 44, ['#86efac', '#86efac', '#fda4af']) + lab(170, 222, L.plank);
      if (n === 1) s += layer(80, 150, '#1d6fa5', L.water) + layer(230, 22, '#3f3a2c', L.ooze) + layer(252, 38, '#5b4636') + dots(96, 120, 8, ['#86efac']) + [60, 110, 230, 290].map(x => `<path d="M${x} 180v26m-6 -7l6 8l6 -8" stroke="#e2e8f0" stroke-width="3" fill="none"/>`).join('');
      if (n === 2) s += layer(60, 90, '#1d6fa5', L.water) + layer(150, 66, '#a8845a', L.mud, '#1f1408') + layer(216, 30, '#3f3a2c', L.ooze) + layer(246, 44, '#5b4636');
      if (n === 3) s += layer(40, 50, '#1d6fa5', L.water) + layer(90, 50, '#c2a06c', L.mud, '#1f1408') + layer(140, 76, '#7a6a5c', L.rock) + layer(216, 24, '#2a2317', L.ooze) + layer(240, 50, '#5b4636') + down(129);
      if (n === 4) s += layer(40, 50, '#1d6fa5', L.water) + layer(90, 200, '#a8845a') + '<path d="M0 186Q170 96 340 186V230Q170 140 0 230Z" fill="#57534e"/><path d="M0 230Q170 140 340 230V290H0Z" fill="#b89a6a"/><path d="M92 198Q170 172 248 198L248 206H92Z" fill="#fde68a"/><path d="M92 206H248L286 214L300 232H40L54 214Z" fill="#17120c"/><path d="M0 262H340V290H0Z" fill="#5b4636"/>' + `<text x="170" y="201" font-size="14" font-weight="900" fill="#1f1408" text-anchor="middle">${L.gas}</text>` + lab(170, 225, L.oil) + lab(170, 164, L.rock) + '<path d="M232 56V196" stroke="#e2e8f0" stroke-width="4"/><path d="M206 42H258L250 56H214ZM220 42L232 12L244 42" fill="#facc15" stroke="#1f2937" stroke-width="2.5"/>';
    }
    $('fm-svg').innerHTML = s + '</g>';
  }
  sl.addEventListener('input', draw); segOn($('fm-k'), v => { k = v; sl.value = 0; draw(); }); draw();
})();

/* Explore 3: Where Did the Energy Come from? */
(function(){
  const turb = '<svg viewBox="0 0 100 100"><path d="M47 40H53L56 96H44Z" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/><g fill="#f8fafc" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"><path d="M50 36Q42 20 50 2Q56 20 50 36Z"/><path d="M50 36Q70 38 82 54Q62 54 50 36Z"/><path d="M50 36Q30 38 18 54Q38 54 50 36Z"/></g><circle cx="50" cy="37" r="5" fill="#64748b" stroke="#334155" stroke-width="2"/></svg>';
  const ura = '<svg viewBox="0 0 100 100"><path d="M20 18H80V84Q50 96 20 84Z" fill="#facc15" stroke="#713f12" stroke-width="3"/><ellipse cx="50" cy="18" rx="30" ry="9" fill="#fde047" stroke="#713f12" stroke-width="3"/><g transform="translate(50 58)"><circle r="5" fill="#111"/>' + [0, 120, 240].map(a => `<path transform="rotate(${a})" d="M-4.5 -8L-11 -20A23 23 0 0 1 11 -20L4.5 -8A9 9 0 0 0 -4.5 -8Z" fill="#111"/>`).join('') + '</g></svg>';
  const hot = '<svg viewBox="0 0 100 100"><path d="M6 70Q20 56 50 58Q80 56 94 70Q90 90 50 92Q10 90 6 70Z" fill="#8b6b45" stroke="#3f2d18" stroke-width="3"/><ellipse cx="50" cy="72" rx="32" ry="10" fill="#38bdf8"/><path d="M34 54Q26 42 34 32Q42 22 34 10M52 52Q44 40 52 30Q60 20 52 8M70 54Q62 42 70 32Q78 22 70 12" stroke="#e2e8f0" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
  const P = { bread: 'bread-loaf', wood: 'firewood', wind: turb, river: 'river', coal: 'coal', pet: 'oil-drum', gas: 'gas-cylinder', ura, hot }, k = { bread: 'n', wood: 'n', wind: 'n', river: 'n', coal: 'o', pet: 'o', gas: 'o', ura: 'x', hot: 'x' };
  G7.sort('tc-box', { deck: Object.keys(P).map(x => ({ p: P[x], n: T.tcI[x][0], c: T.tcI[x][1], w: T.tcI[x][2], k: k[x] })), bins: T.tcB, ask: T.tcAsk, end: T.tcEnd, tip: T.tcTip }, T);
})();
