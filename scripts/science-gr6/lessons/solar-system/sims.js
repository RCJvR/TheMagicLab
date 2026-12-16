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

/* Explore 1: The Planet Race (periods in Earth years; orbit distances and sizes not to scale) */
(function(){
  const P = [0.241, 0.615, 1, 1.881, 11.86, 29.45, 84.02, 164.8], R = [30, 44, 59, 74, 108, 130, 150, 168], Z = [3.5, 5, 5.5, 4.5, 11, 8, 6.5, 6.5];
  const svg = document.getElementById('rc-svg'), fb = document.getElementById('rc-fb'), yr = document.getElementById('rc-yr'), go = document.getElementById('rc-go'), laps = document.getElementById('rc-laps');
  let t = 0, sp = 0.01, run = false, seen = new Set();
  laps.innerHTML = PK.map(k => `<div><svg viewBox="-24 -14 48 28" aria-hidden="true">${PL(k, 0, 0, k === 'saturn' ? 9 : 11)}</svg><span>${T.pn[k]}</span><b>0</b></div>`).join('');
  const L = laps.children;
  // the still background: stars, orbits and the Sun
  let bg = '<rect width="360" height="360" rx="12" fill="#0b1020"/>';
  for (let k = 0; k < 50; k++) bg += `<circle cx="${(k * 73) % 360}" cy="${(k * 149 + 20) % 360}" r="${k % 3 ? 0.7 : 1.2}" fill="#e2e8f0" opacity=".5"/>`;
  R.forEach(r => bg += `<circle cx="180" cy="180" r="${r}" fill="none" stroke="#475569" stroke-width="1"/>`);
  bg += '<circle cx="180" cy="180" r="17" fill="#facc15"/><circle cx="180" cy="180" r="13" fill="#fb923c" opacity=".45"/>';
  const ROCKS = Array.from({ length: 90 }, (_, i) => [i / 90 * Math.PI * 2, 85 + (i * 37 % 11), 0.8 + (i * 7 % 5) * 0.25]);
  function draw(){
    let s = bg;
    ROCKS.forEach(([a, r, z]) => { const q = a - t / 4.6 * Math.PI * 2; s += `<circle cx="${(180 + Math.cos(q) * r).toFixed(1)}" cy="${(180 + Math.sin(q) * r).toFixed(1)}" r="${z}" fill="#a8a29e"/>`; });
    s += `<text x="180" y="274" font-size="12" font-weight="800" text-anchor="middle" fill="#e7e5e4" paint-order="stroke" stroke="#0b1020" stroke-width="7">${T.rcBelt}</text>`;
    PK.forEach((k, i) => { const a = -Math.PI / 2 - t / P[i] * Math.PI * 2; s += PL(k, 180 + Math.cos(a) * R[i], 180 + Math.sin(a) * R[i], Z[i]); const n = Math.floor(t / P[i] + 1e-9); L[i].lastChild.textContent = n; L[i].className = n ? 'y' : ''; });
    svg.innerHTML = s; yr.textContent = t < 10 ? t.toFixed(1) : Math.floor(t);
  }
  function tick(){
    t += sp; PK.forEach((k, i) => { if (t >= P[i] && !seen.has(k)) { seen.add(k); fb.className = 's-fb good'; fb.innerHTML = T.rcFirst(T.pn[k], T.rcT[k]); } });
    if (t >= 165.2) { run = false; go.disabled = true; btn(); } draw();
  }
  const btn = () => { go.textContent = run ? T.rcPause : T.rcGo; };
  go.addEventListener('click', () => { run = !run; btn(); if (run && !t) { fb.className = 's-fb info'; fb.innerHTML = T.rcRun; } });
  document.getElementById('rc-reset').addEventListener('click', () => { t = 0; run = false; go.disabled = false; seen = new Set(); fb.className = 's-fb info'; fb.innerHTML = T.rcStart; btn(); draw(); });
  segOn(document.getElementById('rc-speed'), v => { sp = +v; });
  setInterval(() => { if (run && !document.hidden && svg.getClientRects().length) tick(); }, 60);
  fb.innerHTML = T.rcStart; btn(); draw();
})();

/* Explore 2: Planet Detective */
(function(){
  const W = ['4 900 km', '12 100 km', '12 800 km', '6 800 km', '143 000 km', '120 500 km', '51 100 km', '49 500 km'], C = ['167 °C', '464 °C', '15 °C', '−65 °C', '−110 °C', '−140 °C', '−195 °C', '−200 °C'], A = [1, 3, 4, 2, 0, 7, 5, 6];
  const pick = document.getElementById('pd-pick'), file = document.getElementById('pd-file'), cs = document.getElementById('pd-case'), ans = document.getElementById('pd-ans'), next = document.getElementById('pd-next'), fb = document.getElementById('pd-fb'), prog = document.getElementById('pd-prog'), score = document.getElementById('pd-score');
  let i = 0, sel = 0, pts = 0, tried = false, solved = false;
  pick.innerHTML = PK.map((k, n) => `<button type="button" data-v="${n}" aria-pressed="${!n}"><svg viewBox="-24 -19 48 38" aria-hidden="true">${PL(k, 0, 0, k === 'saturn' ? 10 : 15)}</svg><span>${T.pn[k]}</span></button>`).join('');
  segOn(pick, v => { sel = +v; show(); });
  function show(){
    const v = [T.pn[PK[sel]], sel < 4 ? T.pdRock : T.pdGas, T.pdPlace[sel], W[sel], C[sel], T.pdMoons[sel], T.pdYear[sel]];
    file.innerHTML = T.pdK.map((k, n) => `<tr><td>${k}</td><td>${v[n]}</td></tr>`).join('');
    ans.textContent = T.pdAns(T.pn[PK[sel]]); ans.disabled = solved || i >= A.length;
  }
  function start(){
    tried = solved = false; prog.style.width = (i / A.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info';
    if (i >= A.length) { cs.innerHTML = `<b>${T.pdEnd(pts, A.length)}</b>`; fb.innerHTML = T.pdTip; next.textContent = T.again; next.disabled = false; }
    else { cs.innerHTML = T.pdCase(i + 1, T.pdC[i]); fb.innerHTML = T.pdAsk; next.textContent = T.next; next.disabled = true; }
    show();
  }
  ans.addEventListener('click', () => {
    const ok = sel === A[i]; if (ok) { solved = true; if (!tried) pts++; score.textContent = `${pts} / ${i + 1}`; next.disabled = false; ans.disabled = true; } else tried = true;
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${ok ? T.pdW[i] : T.pdTry(T.pn[PK[sel]])}`;
  });
  next.addEventListener('click', () => { if (i >= A.length) { i = 0; pts = 0; } else i++; start(); });
  start();
})();

/* Explore 3: Moon Explorer. The map is drawn north up and turned around, because that is how South Africans see the Moon. */
(function(){
  const svg = document.getElementById('me-svg'), fb = document.getElementById('me-fb'), task = document.getElementById('me-task'), score = document.getElementById('me-score'), seg = document.getElementById('me-sun');
  const NEED = ['c', 'd', 'l']; let step = 0, sun = true, hit = null;
  const SEAS = '<path d="M-58-52q22-24 46-12 14 8 6 24-10 18-30 16-24-2-22-28zM4-56q20-10 32 4 8 16-8 24-20 8-28-6-4-12 4-22zM30-22q20-8 34 6 8 16-6 26-20 8-30-4-8-16 2-28zM70-34q12-4 18 8 2 12-8 14-12 0-14-10 0-8 4-12zM62 10q14 0 14 16-2 14-14 12-10-4-8-16 2-10 8-12zM-92-22q10-14 24-4 8 12 18 22 8 12-6 22-12 12-24 4-18-16-12-44zM-66 34q10-8 18 2 4 12-8 16-14 0-10-18zM-38 22q14-8 26 2 6 14-8 22-16 4-20-8-2-10 2-16z"/>';
  const CR = [[-10, 68, 7], [-34, -14, 6], [-62, -20, 4.5]], SMALL = [[20, 40, 5], [32, 62, 6], [2, 50, 4], [48, 52, 4], [14, 84, 4], [-30, 80, 4], [36, 34, 4], [12, 22, 5], [-40, 62, 4], [58, -60, 3.5], [10, -82, 4], [-20, -82, 3], [4, 2, 4], [60, 66, 3]];
  function draw(){
    let s = '<rect width="340" height="300" rx="12" fill="#070a12"/>';
    for (let k = 0; k < 34; k++) s += `<circle cx="${(k * 73) % 340}" cy="${(k * 131 + 12) % 300}" r="${k % 3 ? 0.8 : 1.3}" fill="#e2e8f0" opacity=".6"/>`;
    s += '<g transform="translate(190 150) rotate(180) scale(1.18)"><circle data-m="l" tabindex="0" role="button" r="100" fill="#d9d6cf"/>';
    s += '<g pointer-events="none">' + SMALL.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#bdb8ae"/><path d="M${x - r} ${y}a${r} ${r} 0 0 0 ${2 * r} 0" fill="#efece5"/>`).join('') + '</g>';
    s += `<g data-m="d" tabindex="0" role="button" fill="#8b8b90">${SEAS}</g>`;
    s += '<clipPath id="me-clip"><circle r="100"/></clipPath><g clip-path="url(#me-clip)">' + CR.map(([x, y, r], n) => `<g data-m="c" tabindex="0" role="button"><circle cx="${x}" cy="${y}" r="${r + 8}" fill="transparent" stroke="none"/><g stroke="#f8f6f0" stroke-width="1.5" opacity=".9">${Array.from({ length: 9 }, (_, k) => { const a = k * 0.7 + n, l = r * (n ? 2.3 : 3 + (k % 3) * 1.6); return `<path d="M${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}L${(x + Math.cos(a) * l).toFixed(1)} ${(y + Math.sin(a) * l).toFixed(1)}"/>`; }).join('')}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#a8a39a" stroke="#fffdf7" stroke-width="2"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fffdf7"/></g>`).join('') + '</g>';
    if (hit) s += `<circle cx="${hit[0]}" cy="${hit[1]}" r="13" fill="none" stroke="#f472b6" stroke-width="3.5" pointer-events="none"/>`;
    s += (sun ? '' : '<circle r="101.5" fill="#05070c" opacity=".93" pointer-events="none"/>') + '</g>';
    if (sun) s += [70, 110, 150, 190, 230].map(y => `<path d="M10 ${y}h32m-9-6l10 6-10 6" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + `<text x="10" y="42" font-size="14" font-weight="800" fill="#fde047">${T.meSun}</text>`;
    svg.innerHTML = s;
    svg.querySelectorAll('[data-m]').forEach(g => { g.setAttribute('aria-label', T.meN[g.dataset.m]); g.addEventListener('click', e => tap(g.dataset.m, e)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g.dataset.m); } }); });
    task.innerHTML = step > 3 ? `<b>${T.meDone}</b>` : T.meT[step]; score.textContent = T.meScore(Math.min(step, 4));
  }
  const say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  function tap(m, e){
    if (!sun) return say('info', T.meDark); if (step > 2) return;
    if (m !== NEED[step]) { say('bad', `<b>${T.notQuite}</b> ${T.meMiss(T.meN[m])}`); return; }
    if (e && e.clientX) { const b = svg.getBoundingClientRect(); hit = [-((e.clientX - b.left) * 340 / b.width - 190) / 1.18, -((e.clientY - b.top) * 300 / b.height - 150) / 1.18]; } else hit = null;
    say('good', `<b>${T.right}</b> ${T.meR[step]}`); step++; draw();
  }
  segOn(seg, v => { sun = !!v; if (!sun) { hit = null; if (step === 3) { step = 4; say('good', T.meR[3] + ' ' + T.meEnd); } else say('info', T.meR[3]); } draw(); });
  document.getElementById('me-again').addEventListener('click', () => { step = 0; sun = true; hit = null; seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(!!b.dataset.v))); say('info', T.meStart); draw(); });
  say('info', T.meStart); draw();
})();
