/* The circuit picture: device on top, cells at the bottom, switch on the right.
   o = { dev, cells, sw (undefined: none, 0 open, 1 closed), gap, blown, same, on } */
const WIRE = '#ef4444';
function realC(o, tick){
  const n = o.cells, w = 46, xL = 160 - n * w / 2, xR = 160 + n * w / 2; let s = '<rect width="320" height="232" rx="12" fill="#14171d"/>';
  const L = n ? xL : 160, Rr = n ? xR + 6 : 160, P = [];
  if (o.same) P.push('M146 66H50V218H214V190H' + Rr); else if (o.gap) P.push('M146 66H50V104', `M50 150V190H${L}`); else P.push(`M146 66H50V190H${L}`);
  if (o.sw === undefined) P.push(`M174 66H270V190H${Rr}`); else P.push('M174 66H270V104', `M270 152V190H${Rr}`);
  s += P.map(d => `<path d="${d}" stroke="${WIRE}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
  if (o.on) { const C = [[270, 190], [270, 66], [50, 66], [50, 190], [270, 190]], len = [124, 220, 124, 220], tot = 688; for (let d = (tick || 0) * 2 % 43; d < tot; d += 43) { let r = d, k = 0; while (r > len[k]) { r -= len[k]; k++; } const x = C[k][0] + (C[k + 1][0] - C[k][0]) * r / len[k], y = C[k][1] + (C[k + 1][1] - C[k][1]) * r / len[k]; if ((y === 66 && x > 140 && x < 180) || (y === 190 && x > xL - 4 && x < xR + 8)) continue; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#fde047"/>`; } }
  for (let k = 0; k < n; k++) { const x = xL + k * w; s += `<rect x="${x}" y="176" width="${w - 1}" height="28" rx="4" fill="#15803d" stroke="#e2e8f0" stroke-width="1.5"/><rect x="${x + w - 13}" y="176" width="12" height="28" fill="#d4a017"/><rect x="${x + w - 1}" y="184" width="6" height="12" rx="1.5" fill="#e2e8f0"/><text x="${x + 10}" y="196" font-size="17" font-weight="900" fill="#fff" text-anchor="middle">−</text><text x="${x + w - 7}" y="196" font-size="15" font-weight="900" fill="#14171d" text-anchor="middle">+</text>`; }
  if (o.sw !== undefined) s += `<circle cx="270" cy="104" r="5.5" fill="#e2e8f0"/><circle cx="270" cy="152" r="5.5" fill="#e2e8f0"/><path d="M270 152L${o.sw ? '270 104' : '298 112'}" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/>`;
  const hot = o.on ? n : 0;
  if (o.dev === 'buzzer') { s += '<rect x="136" y="28" width="48" height="40" rx="9" fill="#334155" stroke="#e2e8f0" stroke-width="2"/><circle cx="160" cy="48" r="11" fill="#0f172a"/><circle cx="160" cy="48" r="4" fill="#94a3b8"/>'; if (hot) for (let k = 0; k < 1 + hot; k++) s += `<path d="M${128 - k * 9} ${36 - k * 3}q-7 12 0 ${24 + k * 6}M${192 + k * 9} ${36 - k * 3}q7 12 0 ${24 + k * 6}" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round" opacity="${(tick || 0) % 6 < 3 ? 1 : .45}"/>`; }
  else if (o.dev === 'motor') { const c = Math.abs(Math.cos((hot ? (tick || 0) * (hot > 1 ? .9 : .4) : 0))) * 30 + 5; s += `<path d="M160 40V20" stroke="#cbd5e1" stroke-width="4"/><rect x="138" y="38" width="44" height="32" rx="7" fill="#64748b" stroke="#e2e8f0" stroke-width="2"/><text x="160" y="60" font-size="16" font-weight="900" fill="#fff" text-anchor="middle">M</text><ellipse cx="${160 - c / 2}" cy="19" rx="${(c / 2).toFixed(1)}" ry="5" fill="#38bdf8"/><ellipse cx="${160 + c / 2}" cy="19" rx="${(c / 2).toFixed(1)}" ry="5" fill="#0ea5e9"/><circle cx="160" cy="19" r="4" fill="#e2e8f0"/>`; }
  else { if (hot) s += `<circle cx="160" cy="36" r="${hot > 1 ? 52 : 38}" fill="#fde047" opacity="${hot > 1 ? .34 : .2}"/>`; s += `<circle cx="160" cy="34" r="20" fill="${hot ? (hot > 1 ? '#fef08a' : '#facc15') : '#293241'}" stroke="#e2e8f0" stroke-width="2"/>` + (o.blown ? '<path d="M152 54V38l5-5M168 54V38l-3-9" stroke="#cbd5e1" stroke-width="2" fill="none"/><path d="M148 22q12-8 24 0" stroke="#0f172a" stroke-width="5" opacity=".6" fill="none"/>' : `<path d="M152 54V36q4-8 8 0 4-8 8 0V54" stroke="${hot ? '#b45309' : '#cbd5e1'}" stroke-width="2" fill="none"/>`) + '<rect x="146" y="52" width="28" height="19" rx="3" fill="#94a3b8"/><path d="M146 58h28M146 64h28" stroke="#475569" stroke-width="1.5"/>'; }
  return s;
}
/* Symbols, drawn on a 100 x 60 tile with the wire at y = 34 */
const ln = (d, w) => `<path d="${d}" stroke="currentColor" stroke-width="${w || 3}" fill="none"/>`;
const SYM = {
  cell: ln('M0 34H45M54 34H100') + ln('M45 16V52', 2.6) + ln('M55 25V43', 6.5),
  battery: ln('M0 34H30M40 34H58M68 34H100') + ln('M30 16V52M58 16V52', 2.6) + ln('M41 25V43M69 25V43', 6.5),
  bulb: ln('M0 34H33M67 34H100') + '<circle cx="50" cy="34" r="17" stroke="currentColor" stroke-width="3" fill="none"/>' + ln('M38 22L62 46M62 22L38 46'),
  wire: ln('M0 34H100'),
  open: ln('M0 34H27M73 34H100') + ln('M30 33L68 13') + '<circle cx="30" cy="34" r="4.5" fill="currentColor"/><circle cx="70" cy="34" r="4.5" fill="currentColor"/>',
  closed: ln('M0 34H100') + '<circle cx="30" cy="34" r="4.5" fill="currentColor"/><circle cx="70" cy="34" r="4.5" fill="currentColor"/>',
  buzzer: ln('M0 34H41V25M59 25V34H100') + '<path d="M30 25A20 20 0 0 1 70 25Z" stroke="currentColor" stroke-width="3" fill="none"/>',
  motor: ln('M0 34H33M67 34H100') + '<circle cx="50" cy="34" r="17" stroke="currentColor" stroke-width="3" fill="none"/><text x="50" y="41" font-size="20" font-weight="800" fill="currentColor" text-anchor="middle">M</text>'
};

/* Explore 1: Shine, Buzz, Spin */
(function(){
  const svg = document.getElementById('ou-svg'), fb = document.getElementById('ou-fb'), sw = document.getElementById('ou-sw'), ch = document.getElementById('ou-chain');
  let dev = 'bulb', cells = 1, on = 0, tick = 0; const seen = new Set();
  segOn(document.getElementById('ou-dev'), v => { dev = v; upd(); }); segOn(document.getElementById('ou-src'), v => { cells = +v; upd(); });
  sw.addEventListener('click', () => { on = 1 - on; upd(); });
  function upd(){
    if (on) seen.add(dev); sw.textContent = on ? T.ouOpen : T.ouClose; document.getElementById('ou-score').textContent = T.ouScore(seen.size);
    ch.className = 'chain' + (on ? ' on' : ''); ch.innerHTML = [...T.ouCh, on ? T.ouO[dev] : '?'].map(t => `<span>${t}</span>`).join('→');
    fb.className = 's-fb ' + (on ? 'good' : 'info'); fb.innerHTML = on ? T.ouOn[dev] + (cells > 1 ? T.ouMore[dev] : '') + (seen.size === 3 ? T.ouAll : '') : T.ouOff; draw();
  }
  const draw = () => { svg.innerHTML = realC({ dev, cells, sw: on, on }, tick); };
  setInterval(() => { if (on && !document.hidden && svg.getClientRects().length) { tick++; draw(); } }, 70); upd();
})();

/* Explore 2: Will It Light Up? */
(function(){
  const R = [[{ cells: 1 }, 1], [{ cells: 1, gap: 1 }, 0], [{ cells: 1, sw: 1 }, 1], [{ cells: 2, sw: 0 }, 0], [{ cells: 0, sw: 1 }, 0], [{ cells: 1, same: 1 }, 0], [{ cells: 1, sw: 1, blown: 1 }, 0], [{ cells: 2, sw: 1, flip: 1 }, 1]];
  const svg = document.getElementById('wl-svg'), bins = document.querySelectorAll('#wl-bins .bin'), fb = document.getElementById('wl-fb'), next = document.getElementById('wl-next'), score = document.getElementById('wl-score'), prog = document.getElementById('wl-prog');
  let i = 0, pts = 0, locked = false;
  function draw(on){ const o = R[i][0], p = realC({ dev: 'bulb', ...o, on }); svg.innerHTML = o.flip ? `<g transform="translate(320 0) scale(-1 1)">${p.replace(/<text x="([\d.]+)"/g, (m, x) => `<text transform="translate(${2 * x} 0) scale(-1 1)" x="${x}"`)}</g>` : p; }
  function show(){
    locked = false; prog.style.width = (i / R.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info';
    bins.forEach(b => { b.disabled = i >= R.length; b.classList.remove('right', 'wrong'); });
    if (i >= R.length) { fb.innerHTML = `<b>${T.wlEnd(pts, R.length)}</b> ${T.wlTip}`; next.textContent = T.again; next.disabled = false; return; }
    draw(0); fb.innerHTML = T.wlAsk; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= R.length) return; locked = true; const a = R[i][1], ok = +b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (+x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    draw(a); fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.wlW[i]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= R.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();

/* Explore 3: Picture to Diagram */
(function(){
  const R = [['cell', 'bulb', 'closed'], ['battery', 'bulb', 'open'], ['battery', 'buzzer', 'closed'], ['cell', 'motor', 'open']];
  const pal = document.getElementById('dg-pal'), real = document.getElementById('dg-real'), svg = document.getElementById('dg-svg'), fb = document.getElementById('dg-fb'), ask = document.getElementById('dg-ask'), next = document.getElementById('dg-next'), score = document.getElementById('dg-score');
  let i = 0, step = 0, miss = 0;
  pal.innerHTML = Object.keys(T.dgS).map(k => `<button type="button" data-v="${k}"><svg viewBox="0 0 100 60" aria-hidden="true">${SYM[k]}</svg>${T.dgS[k]}</button>`).join('');
  const btns = pal.querySelectorAll('button');
  btns.forEach(b => b.addEventListener('click', () => {
    if (step > 2) return; const k = b.dataset.v, ok = k === R[i][step];
    if (ok) step++; else miss++;
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = ok ? T.dgYes(T.dgS[k]) + (step > 2 ? ' ' + T.dgDone(R[i][2] === 'closed') + (i === R.length - 1 ? ' <b>' + T.dgEnd(miss) + '</b>' : '') : '') : `<b>${T.notQuite}</b> ${T.dgNo(T.dgS[k])}`; draw();
  }));
  next.addEventListener('click', () => { if (i === R.length - 1) { i = 0; miss = 0; } else i++; step = 0; fb.className = 's-fb info'; fb.innerHTML = T.s3how; draw(); });
  function draw(){
    const [src, dev, sw] = R[i], done = step > 2, on = done && sw === 'closed';
    real.innerHTML = realC({ dev, cells: src === 'cell' ? 1 : 2, sw: sw === 'closed' ? 1 : 0, on });
    // slots: source at the bottom, device on top, switch on the right (turned a quarter)
    const tile = (k, n, tr) => `<g transform="${tr}">` + (step > n ? SYM[k] : `<rect x="8" y="6" width="84" height="54" rx="8" fill="${step === n ? '#fde047' : '#e2e8f0'}" stroke="${step === n ? '#a16207' : '#94a3b8'}" stroke-width="2" stroke-dasharray="5 4"/><path d="M0 34H8M92 34H100" stroke="#111827" stroke-width="3"/>`) + '</g>';
    let s = '<rect width="320" height="232" rx="12" fill="#f8fafc"/><g color="#111827" stroke-linecap="square"><path d="M110 46H50V186H110M210 46H270V66M270 166V186H210" stroke="#111827" stroke-width="3" fill="none"/>';
    s += tile(src, 0, 'translate(210 220) scale(-1 -1)') + tile(dev, 1, 'translate(110 12)') + tile(sw, 2, 'translate(304 66) rotate(90)') + '</g>';
    ['160,192', '160,52', '270,122'].forEach((p, n) => { if (step <= n) { const [x, y] = p.split(','); s += `<text x="${x}" y="${y}" font-size="24" font-weight="900" fill="${step === n ? '#713f12' : '#94a3b8'}" text-anchor="middle">?</text>`; } });
    svg.innerHTML = s; ask.textContent = done ? '' : T.dgAsk[step]; score.textContent = T.dgN(i + 1, R.length);
    btns.forEach(b => b.disabled = done); next.disabled = !done; next.textContent = i === R.length - 1 ? T.again : T.next;
  }
  fb.innerHTML = T.s3how; draw();
})();
