/* Explore 1: The Flag on the Moon. Seen from above, the Moon goes anticlockwise around the Earth. Sunlight from the left. */
(function(){
  const svg = document.getElementById('mm-svg'), sl = document.getElementById('mm-day'), lab = document.getElementById('mm-lab'), go = document.getElementById('mm-go'), tab = document.getElementById('mm-tab'), fb = document.getElementById('mm-fb');
  let d = 0, rot = true, run = false;
  const E = [180, 152], R = 112, r = 24;
  // the Moon from above: a light ball, a dark patch and a flag on the side that faced the Earth on day 0
  const moon = (x, y, face) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g transform="rotate(${(face * 180 / Math.PI).toFixed(1)})"><circle r="${r}" fill="#d9d6cf"/><path d="M8-20A22 22 0 0 1 8 20Q2 8 10 0 2-8 8-20z" fill="#8b8b90"/><circle cx="-10" cy="-7" r="4" fill="#bdb8ae"/><circle cx="-8" cy="9" r="3" fill="#bdb8ae"/><path d="M${r} 0h22" stroke="#f8fafc" stroke-width="3"/><path d="M${r + 22} 0v-13h-14v13z" fill="#ef4444"/></g><path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}z" fill="#020617" opacity=".5"/></g>`;
  function draw(){
    const a = d / 28 * Math.PI * 2, x = E[0] + Math.cos(-a) * R, y = E[1] + Math.sin(-a) * R, face = rot ? Math.PI - a : Math.PI;   // direction of the flag
    let s = '<rect width="360" height="400" rx="12" fill="#0b1020"/>';
    s += [40, 80, 225, 265].map(v => `<path d="M8 ${v}h26m-8-6l9 6-9 6" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + `<text x="8" y="22" font-size="14" font-weight="800" fill="#fde047">${T.mmSun}</text>`;
    s += `<circle cx="${E[0]}" cy="${E[1]}" r="${R}" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 6"/>`;
    s += `<g transform="translate(${E[0]} ${E[1]})"><circle r="34" fill="#1d6fd1"/><path d="M-18-12q10-14 22-6t2 18-18 4-6-16zM6 12q10-4 12 4t-8 8z" fill="#5b9a43"/><circle r="7" fill="#f1f5f9"/><path d="M0-34A34 34 0 0 1 0 34z" fill="#020617" opacity=".5"/><text y="52" font-size="14" font-weight="800" fill="#bfdbfe" text-anchor="middle">${T.mmEarth}</text></g>`;
    s += moon(x, y, face);
    // what an observer on the Earth sees: the flag moves across the disc by the angle between the flag and the line to the Earth
    const q = face - (Math.PI - a), vis = Math.cos(q) > 0.05, cx = 96, cy = 345, B = 38, off = -Math.sin(q) * B, sc = Math.max(0.12, Math.cos(q));
    s += `<rect y="298" width="360" height="102" fill="#111a2e"/><text x="150" y="338" font-size="14" font-weight="800" fill="#e2e8f0">${T.mmView}</text><text x="150" y="362" font-size="14" font-weight="800" fill="${vis ? '#4ade80' : '#fda4af'}">${T.mmK[2]} ${vis ? T.mmV[0] : T.mmV[1]}</text><clipPath id="mm-c"><circle cx="${cx}" cy="${cy}" r="${B}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${B}" fill="#d9d6cf"/><g clip-path="url(#mm-c)">`;
    s += vis ? `<g transform="translate(${(cx + off).toFixed(1)} ${cy}) scale(${sc.toFixed(2)} 1)"><path d="M-24-20q18-12 30 2t16 6 2 22-24 10-28-14-4-18 4-26z" fill="#8b8b90"/></g><path d="M${(cx + off).toFixed(1)} ${cy + 4}v-18" stroke="#f8fafc" stroke-width="2.500"/><path d="M${(cx + off).toFixed(1)} ${cy - 14}h13v10h-13z" fill="#ef4444"/>` : [[-14, -12, 7], [12, -16, 5], [4, 6, 9], [-18, 14, 5], [20, 14, 6]].map(c => `<circle cx="${cx + c[0]}" cy="${cy + c[1]}" r="${c[2]}" fill="#bdb8ae"/>`).join('');
    svg.innerHTML = s + '</g>';
    const f = T.mmFr[Math.floor(d / 7 + 1e-9)]; lab.textContent = T.mmDay(Math.floor(d)); sl.value = d;
    tab.innerHTML = [f, rot ? f : '0', vis ? T.mmV[0] : T.mmV[1]].map((v, i) => `<tr><td>${T.mmK[i]}</td><td>${v}</td></tr>`).join('');
    const end = d >= 28; fb.className = 's-fb ' + (end ? 'good' : 'info'); fb.innerHTML = !d && rot ? T.mmStart : rot ? (end ? T.mmEnd : T.mmOn) : (end ? T.mmOffEnd : T.mmOff);
  }
  const btn = () => { go.textContent = run ? T.mmPause : T.mmGo; };
  sl.addEventListener('input', () => { d = +sl.value; run = false; btn(); draw(); });
  go.addEventListener('click', () => { if (!run && d >= 28) d = 0; run = !run; btn(); });
  segOn(document.getElementById('mm-rot'), v => { rot = !!v; draw(); });
  setInterval(() => { if (!run || document.hidden || !svg.getClientRects().length) return; d = Math.min(28, d + 0.25); if (d >= 28) { run = false; btn(); } draw(); }, 70);
  btn(); draw();
})();

/* Explore 2: The Space Dance */
(function(){
  const svg = document.getElementById('sd-svg'), roles = document.getElementById('sd-roles'), tab = document.getElementById('sd-tab'), fb = document.getElementById('sd-fb');
  const v = ['e', 'm', 's'], GOOD = ['s', 'e', 'm']; let day = 0, run = false, ok = false;
  roles.innerHTML = T.sdR.map((t, i) => `<div><div class="ctl-l">${t}</div><div class="seg" data-i="${i}">${['s', 'e', 'm'].map(k => `<button type="button" data-v="${k}" aria-pressed="${v[i] === k}">${T.sdN[k]}</button>`).join('')}</div></div>`).join('');
  roles.querySelectorAll('.seg').forEach(el => segOn(el, k => { v[+el.dataset.i] = k; run = ok = false; day = 0; fb.className = 's-fb info'; fb.innerHTML = T.sdStart; draw(); }));
  document.getElementById('sd-go').addEventListener('click', () => { ok = v.every((x, i) => x === GOOD[i]); day = 0; run = ok; fb.className = 's-fb ' + (ok ? 'info' : 'bad'); fb.innerHTML = ok ? T.sdRun : `<b>${T.notQuite}</b> ${T.sdBad}`; draw(); });
  const body = (k, x, y, i) => { const z = { s: 30, e: 15, m: 8 }[k], c = { s: '#facc15', e: '#2563eb', m: '#d9d6cf' }[k]; return `<circle cx="${x}" cy="${y}" r="${z}" fill="${c}"/>` + (k === 'e' ? `<path d="M${x - 8} ${y - 5}q6-7 11-1t-2 8-9 1 0-8z" fill="#5b9a43"/>` : '') + (ok ? '' : `<text x="${x}" y="${y + z + 18}" font-size="15" font-weight="900" text-anchor="middle" fill="#e2e8f0">${'ABC'[i]}</text>`); };
  function draw(){
    const a = -Math.PI / 2 - day / 365.25 * Math.PI * 2, b = -Math.PI / 4 - day / 27.32 * Math.PI * 2, f = n => +n.toFixed(1), x = f(180 + Math.cos(a) * 122), y = f(180 + Math.sin(a) * 122), mx = f(x + Math.cos(b) * 36), my = f(y + Math.sin(b) * 36);
    let s = '<rect width="360" height="360" rx="12" fill="#0b1020"/>'; for (let k = 0; k < 40; k++) s += `<circle cx="${(k * 73) % 360}" cy="${(k * 149 + 20) % 360}" r="${k % 3 ? 0.7 : 1.2}" fill="#e2e8f0" opacity=".5"/>`;
    s += `<circle cx="180" cy="180" r="122" fill="none" stroke="#64748b" stroke-width="1.500" stroke-dasharray="5 6"/><circle cx="${x}" cy="${y}" r="36" fill="none" stroke="#64748b" stroke-width="1.500" stroke-dasharray="3 4"/>`;
    svg.innerHTML = s + body(v[0], 180, 180, 0) + body(v[1], x, y, 1) + body(v[2], mx, my, 2);
    const n = ok ? [Math.floor(day), Math.floor(day / 27.32), Math.floor(day / 365.25 + 1e-9)] : ['–', '–', '–'];
    tab.innerHTML = n.map((k, i) => `<tr><td>${T.sdK[i]}</td><td>${k}</td></tr>`).join('');
  }
  setInterval(() => { if (!run || document.hidden || !svg.getClientRects().length) return; day = Math.min(365.25, day + 1); if (day >= 365.25) { run = false; fb.className = 's-fb good'; fb.innerHTML = T.sdEnd; } draw(); }, 55);
  fb.innerHTML = T.sdStart; draw();
})();

/* Explore 3: Sun, Earth or Moon? */
(function(){
  const A = ['sun', 'full-moon', 'earth', 'sun', 'full-moon', 'earth', 'full-moon', 'sun', 'earth', 'full-moon'];
  const card = document.getElementById('sb-card'), bins = document.querySelectorAll('#sb-bins .bin'), fb = document.getElementById('sb-fb'), next = document.getElementById('sb-next'), score = document.getElementById('sb-score'), prog = document.getElementById('sb-prog');
  let i = 0, pts = 0, locked = false;
  bins.forEach(b => { b.querySelector('.p').innerHTML = STK(b.dataset.v); });
  function show(){
    locked = false; prog.style.width = (i / A.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; bins.forEach(b => { b.disabled = i >= A.length; b.classList.remove('right', 'wrong'); });
    if (i >= A.length) { card.innerHTML = ''; fb.innerHTML = `<b>${T.sbEnd(pts, A.length)}</b> ${T.sbTip}`; next.textContent = T.again; next.disabled = false; return; }
    card.innerHTML = `<div class="n" style="font-size:24px;line-height:1.35;min-height:70px;display:grid;place-items:center">${T.sbT[i]}</div>`; fb.innerHTML = T.sbAsk; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= A.length) return; locked = true; const a = A[i], ok = b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.sbW[i]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= A.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();
