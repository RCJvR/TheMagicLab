/* The eight planets, drawn around (x, y) with radius r. Bands and markings are simplified. */
let plId = 0;
function PL(k, x, y, r) {
  const B = { mercury: '#a8a29e', venus: '#e8b765', earth: '#2563eb', mars: '#c2562d', jupiter: '#d9b38c', saturn: '#e3c27a', uranus: '#8fdbe3', neptune: '#3f66d4' }, id = 'pl' + (++plId);
  const band = (y0, h, c) => `<rect x="-11" y="${y0}" width="22" height="${h}" fill="${c}"/>`, dot = (a, b, q, c) => `<circle cx="${a}" cy="${b}" r="${q}" fill="${c}"/>`;
  const F = {
    mercury: dot(-4, -3, 2, '#78716c') + dot(3, 4, 2.6, '#78716c') + dot(5, -4, 1.4, '#78716c') + dot(-3, 5, 1.2, '#78716c'),
    venus: '<path d="M-11-4q6-3 11 0t11 0v3q-6 3-11 0t-11 0zM-11 4q6-3 11 0t11 0v2.5q-6 3-11 0t-11 0z" fill="#f8dfa6"/>',
    earth: '<path d="M-3-6q4-2 6 0l2 4q-1 1-2 2l-1 4q-1 4-2 4t-2-4q0-2-1-3-3 0-3-3z" fill="#4d9a3b"/><path d="M6-7q3 2 4 5l-3-1zM-10-2q2 3 1 6l-2 1z" fill="#4d9a3b"/>' + band(-11, 2.2, '#f1f5f9') + band(8.8, 3, '#f1f5f9'),
    mars: '<path d="M-7-1q5-4 9 0t6 1q-3 4-7 2t-8-3z" fill="#8f3a1c"/><ellipse cy="-9.5" rx="4" ry="1.6" fill="#f8fafc"/>',
    jupiter: band(-6.5, 2.6, '#a86b43') + band(-1.5, 2, '#f0dcc0') + band(1.5, 2.8, '#a86b43') + band(6.5, 2, '#b98a63') + '<ellipse cx="4" cy="4.2" rx="2.8" ry="1.7" fill="#c2412d"/>',
    saturn: band(-5, 2, '#c99f55') + band(1, 1.8, '#f2dca6') + band(5, 2, '#c99f55'),
    uranus: band(-3, 6, '#a9e6ec'),
    neptune: band(-4, 2, '#5d82e6') + '<ellipse cx="-3" cy="2" rx="2.6" ry="1.5" fill="#2b48a3"/>' + band(6, 1.4, '#5d82e6') };
  const ring = f => k === 'saturn' ? `<g fill="none"><path d="M-21 0A21 6 0 0 ${f} 21 0" stroke="#d6bd85" stroke-width="2.6"/><path d="M-16.5 0A16.5 4.5 0 0 ${f} 16.5 0" stroke="#a98d57" stroke-width="3"/></g>` : '';
  return `<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) scale(${r / 10}) rotate(${k === 'saturn' ? -14 : k === 'uranus' ? 82 : 0})"><clipPath id="${id}"><circle r="10"/></clipPath>${ring(1)}<g clip-path="url(#${id})"><circle r="10" fill="${B[k]}"/>${F[k]}</g>${ring(0)}</g>`;
}
const PK = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

/* Explore 1: Turn the Earth. Seen from above the North Pole, the Earth turns anticlockwise. Sun on the left. */
(function(){
  const LON = [25, 138, -155, -50], COL = ['#f97316', '#f472b6', '#a3e635', '#facc15'];
  const svg = document.getElementById('dn-svg'), fb = document.getElementById('dn-fb'), task = document.getElementById('dn-task'), clocks = document.getElementById('dn-clocks'), next = document.getElementById('dn-next'), ok = document.getElementById('dn-ok'), score = document.getElementById('dn-score');
  let sa, i = 0, solved = false, shown, timer = null;   // sa = solar time in South Africa, in hours
  const at = (k, h) => (((h === undefined ? sa : h) + (LON[k] - LON[0]) / 15) % 24 + 24) % 24, day = t => t >= 6 && t < 18;
  const near = (t, h) => { const d = Math.abs(t - h) % 24; return Math.min(d, 24 - d) <= 0.6; };
  const TEST = [() => near(at(0), 12), () => near(at(0), 0), () => near(at(0), 6), () => near(at(1), 12), () => !day(at(0)) && day(at(3))];
  const two = n => String(n).padStart(2, '0'), say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  function draw(){
    const C = [220, 160], R = 104;
    let s = '<rect width="360" height="310" rx="12" fill="#0b1020"/><circle cx="-34" cy="160" r="70" fill="#facc15"/>';
    s += [100, 130, 190, 220].map(y => `<path d="M52 ${y}h40m-9-6l10 6-10 6" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + `<text x="14" y="30" font-size="15" font-weight="800" fill="#fde047">${T.dnSun}</text>`;
    s += `<g transform="translate(${C[0]} ${C[1]})"><circle r="${R}" fill="#1d6fd1"/><g transform="rotate(${(-(shown - 12) * 15).toFixed(1)})"><path d="M-26-30Q-44-8-34 16T-78 34Q-96 4-82-30T-26-30z" fill="#5b9a43"/><path d="M20-34Q52-16 44 22T62 70Q86 40 92 0T60-58 20-34z" fill="#5b9a43"/><path d="M-14 46q16-8 24 6t-4 30-20 2 0-38z" fill="#5b9a43"/></g><circle r="31" fill="#f1f5f9"/><path d="M0 ${-R}A${R} ${R} 0 0 1 0 ${R}z" fill="#020617" opacity=".62"/><circle r="31" fill="#f1f5f9" opacity=".55"/><circle r="3.500" fill="#dc2626"/><text y="-9" font-size="10.5" font-weight="800" text-anchor="middle" fill="#0f172a">${T.dnPole}</text></g>`;
    LON.forEach((_, k) => { const a = Math.PI - (at(k, shown) - 12) * Math.PI / 12, x = C[0] + Math.cos(a) * (R - 2), y = C[1] + Math.sin(a) * (R - 2); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${COL[k]}" stroke="#0b1020" stroke-width="2.500"/><text x="${x.toFixed(1)}" y="${(y + 4.500).toFixed(1)}" font-size="12.500" font-weight="900" text-anchor="middle" fill="#14171d">${T.dnS[k]}</text>`; });
    s += `<path d="M${C[0] + 66} 40A136 136 0 0 0 ${C[0] - 30} 31m10-8l-12 7 11 9" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    svg.innerHTML = s;
    clocks.innerHTML = LON.map((_, k) => { const t = Math.round(at(k)) % 24, d = day(at(k)); return `<div class="${d ? 'd' : 'n'}"><i style="background:${COL[k]}"></i>${T.dnP[k]}<b>${two(t)}:00</b><em>${d ? T.dnDay : T.dnNight}</em></div>`; }).join('') + `<span style="font-size:14px;color:var(--muted)">${T.dnNote}</span>`;
  }
  function turn(h){ if (timer) { clearInterval(timer); } sa = (sa + h) % 24; let left = h; shown = (sa - h + 24) % 24; timer = setInterval(() => { left = Math.max(0, left - h / 10); shown = (sa - left + 24) % 24; draw(); if (left < 1e-6) { clearInterval(timer); timer = null; } }, 35); if (!solved) say('info', T.dnStart); }
  function load(){ solved = false; next.disabled = true; next.textContent = T.next; ok.disabled = false; task.innerHTML = T.dnT[i]; score.textContent = T.dnScore(i); say('info', T.dnStart); }
  document.getElementById('dn-1').addEventListener('click', () => turn(1)); document.getElementById('dn-3').addEventListener('click', () => turn(3));
  ok.addEventListener('click', () => { if (TEST[i]()) { solved = true; ok.disabled = true; next.disabled = false; score.textContent = T.dnScore(i + 1); say('good', `<b>${T.right}</b> ${T.dnW[i]}` + (i === 4 ? ' ' + T.dnEnd : '')); if (i === 4) next.textContent = T.again; } else say('bad', `<b>${T.notQuite}</b> ${T.dnNo()}`); });
  next.addEventListener('click', () => { if (i === 4) { i = 0; sa = shown = 16; } else i++; load(); draw(); });
  sa = shown = 16; load(); draw();
})();

/* Explore 2: Rotation or Revolution? */
(function(){
  const A = ['r', 'v', 'v', 'r', 'r', 'v', 'r', 'r', 'v', 'r'], card = document.getElementById('rr-card'), bins = document.querySelectorAll('#rr-bins .bin'), fb = document.getElementById('rr-fb'), next = document.getElementById('rr-next'), score = document.getElementById('rr-score'), prog = document.getElementById('rr-prog'), svg = document.getElementById('rr-svg');
  let i = 0, pts = 0, locked = false;
  function pic(m){
    const earth = (x, y, r) => `<g class="${m === 'r' ? 'rr-spin' : ''}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#2563eb"/><path d="M${x - r * 0.6} ${y - r * 0.2}q${r * 0.4} ${-r * 0.6} ${r * 0.7} 0t${-r * 0.1} ${r * 0.6}-${r * 0.6} ${-r * 0.6}z" fill="#5b9a43"/><circle cx="${x + r * 0.45}" cy="${y + r * 0.5}" r="${r * 0.2}" fill="#5b9a43"/><circle cx="${x}" cy="${y}" r="${r * 0.14}" fill="#f8fafc"/></g>`;
    let s = '<rect width="340" height="190" rx="12" fill="#0b1020"/>';
    if (m === 'r') s += earth(170, 95, 58) + '<path d="M244 62A82 82 0 0 0 206 21m4 13l-5-13 14-2M96 128A82 82 0 0 0 134 169m-4-13l5 13-14 2" stroke="#93c5fd" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    else s += '<circle cx="170" cy="95" r="72" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 6"/><circle cx="170" cy="95" r="24" fill="#facc15"/>' + `<g class="${m === 'v' ? 'rr-orb' : ''}" style="transform-origin:170px 95px">${earth(242, 95, 14)}</g>`;
    svg.innerHTML = s;
  }
  function show(){
    locked = false; prog.style.width = (i / A.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; bins.forEach(b => { b.disabled = i >= A.length; b.classList.remove('right', 'wrong'); }); pic('');
    if (i >= A.length) { card.innerHTML = ''; fb.innerHTML = `<b>${T.rrEnd(pts, A.length)}</b> ${T.rrTip}`; next.textContent = T.again; next.disabled = false; return; }
    card.innerHTML = `<div class="n" style="font-size:23px;line-height:1.35;min-height:64px;display:grid;place-items:center">${T.rrT[i]}</div>`; fb.innerHTML = T.rrAsk; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= A.length) return; locked = true; const a = A[i], ok = b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    pic(a); fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.rrW[i]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= A.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();

/* Explore 3: Your Age on Other Planets */
(function(){
  const P = [0.2408, 0.6152, 1, 1.8808, 11.862, 29.457, 84.02, 164.8], A = [0, 4, 1, 3];
  const pick = document.getElementById('ag-pick'), age = document.getElementById('ag-age'), lab = document.getElementById('ag-lab'), tab = document.getElementById('ag-tab'), svg = document.getElementById('ag-svg'), q = document.getElementById('ag-quest'), ok = document.getElementById('ag-ok'), fb = document.getElementById('ag-fb'), score = document.getElementById('ag-score');
  let sel = 2, i = 0;
  pick.innerHTML = PK.map((k, n) => `<button type="button" data-v="${n}" aria-pressed="${n === 2}"><svg viewBox="-24 -19 48 38" aria-hidden="true">${PL(k, 0, 0, k === 'saturn' ? 10 : 15)}</svg><span>${T.pn[k]}</span></button>`).join('');
  segOn(pick, v => { sel = +v; draw(); }); age.addEventListener('input', draw);
  function draw(){
    const y = +age.value, n = Math.floor(y / P[sel] + 1e-9), name = T.pn[PK[sel]]; lab.textContent = T.agAge(y);
    tab.innerHTML = [T.agYr[sel], T.agDay[sel], `<b>${T.agN(n)}</b>`].map((v, k) => `<tr><td>${T.agK[k]}</td><td>${v}</td></tr>`).join('');
    let s = '<rect width="520" height="110" rx="12" fill="#0b1020"/><path d="M40 66H480" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>';
    for (let k = 1; k <= n; k++) { const x = 40 + 440 * k * P[sel] / y; s += `<path d="M${x.toFixed(1)} 48V66" stroke="#facc15" stroke-width="${n > 30 ? 3 : 4}" stroke-linecap="round"/>` + (n <= 20 ? `<circle cx="${x.toFixed(1)}" cy="41" r="5" fill="#fb923c"/>` : ''); }
    s += `<text x="30" y="92" font-size="14" font-weight="800" fill="#cbd5e1">${T.agBorn}</text><text x="490" y="92" font-size="14" font-weight="800" fill="#cbd5e1" text-anchor="end">${T.agNow}</text><text x="260" y="24" font-size="16" font-weight="800" fill="#fde047" text-anchor="middle">${T.agMarks(n, name)}</text>`;
    svg.innerHTML = s; ok.textContent = T.agOk(name); ok.disabled = i >= A.length; q.innerHTML = i >= A.length ? T.agDone : T.agQ[i]; score.textContent = T.agScore(i);
  }
  ok.addEventListener('click', () => { const g = sel === A[i]; fb.className = 's-fb ' + (g ? 'good' : 'bad'); fb.innerHTML = `<b>${g ? T.right : T.notQuite}</b> ${g ? T.agW[i] : T.agNo}`; if (g) { i++; if (i >= A.length) fb.innerHTML += ' ' + T.agEnd; draw(); } });
  fb.innerHTML = T.agStart; draw();
})();
