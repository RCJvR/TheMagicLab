/* Explore 1: Look Closer */
(function(){
  const svg = document.getElementById('lk-svg'), foc = document.getElementById('lk-foc'), fb = document.getElementById('lk-fb'), score = document.getElementById('lk-score'), objs = document.getElementById('lk-obj'), tools = document.getElementById('lk-tool');
  const KT = ['eye', 'small', 'big'], BEST = { moon: [0, 13, 7], saturn: [0, 6, 15], stars: [0, 16, 10] }; let o = 'moon', t = 0; const done = new Set();
  const fill = (el, d) => { el.innerHTML = Object.keys(d).map((k, i) => `<button type="button" data-v="${k}" aria-pressed="${!i}">${d[k]}</button>`).join(''); };
  fill(objs, T.lkO); fill(tools, T.lkT);
  segOn(objs, k => { o = k; start(); }); segOn(tools, k => { t = KT.indexOf(k); start(); }); foc.addEventListener('input', draw);
  function start(){ foc.value = BEST[o][t] > 10 ? 1 : 19; foc.disabled = !t; draw(); }
  // the same pseudo-random sky every time
  const RND = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const CRAT = Array.from({ length: 46 }, (_, i) => { const a = RND(i) * 6.283, q = Math.sqrt(RND(i + 90)) * 0.9; return [Math.cos(a) * q, Math.sin(a) * q, 0.025 + RND(i + 40) * 0.055]; });
  const SEA = '<path d="M-.58-.52q.22-.24.46-.12.14.08.06.24-.1.18-.3.16-.24-.02-.22-.28zM.04-.56q.2-.1.32.04.08.16-.08.24-.2.08-.28-.06-.04-.12.04-.22zM.3-.22q.2-.08.34.06.08.16-.06.26-.2.08-.3-.04-.08-.16.02-.28zM-.92-.22q.1-.14.24-.04.08.12.18.22.08.12-.06.22-.12.12-.24.04-.18-.16-.12-.44zM-.38.22q.14-.08.26.02.06.14-.08.22-.16.04-.2-.08-.02-.1.02-.16z" fill="#8b8b90"/>';
  function moon(r, dx, dy, n){
    return `<g transform="translate(${160 + dx} ${160 + dy}) scale(${r})"><circle r="1" fill="#d9d6cf"/>${SEA}${CRAT.slice(0, n).map(c => `<circle cx="${c[0].toFixed(3)}" cy="${c[1].toFixed(3)}" r="${c[2].toFixed(3)}" fill="#b5afa4"/><path d="M${(c[0] - c[2]).toFixed(3)} ${c[1].toFixed(3)}a${c[2].toFixed(3)} ${c[2].toFixed(3)} 0 0 0 ${(c[2] * 2).toFixed(3)} 0" fill="#f4f1ea"/>`).join('')}</g>`;
  }
  const saturn = r => `<g transform="translate(160 160) rotate(-16) scale(${r})"><path d="M-2.300 0A2.300.75 0 0 1 2.300 0" stroke="#d6bd85" stroke-width=".24" fill="none"/><path d="M-1.800 0A1.800.56 0 0 1 1.800 0" stroke="#a98d57" stroke-width=".3" fill="none"/><circle r="1" fill="#e3c27a"/>${r > 20 ? '<path d="M-.9-.42H.9V-.25H-.95zM-1 .08H1V.22H-.97zM-.86.5H.86L.75.66H-.75z" fill="#c99f55"/>' : ''}<path d="M-2.300 0A2.300.75 0 0 0 2.300 0" stroke="#d6bd85" stroke-width=".24" fill="none"/><path d="M-1.800 0A1.800.56 0 0 0 1.800 0" stroke="#a98d57" stroke-width=".3" fill="none"/></g>`;
  const stars = (n, a) => Array.from({ length: n }, (_, i) => `<circle cx="${(26 + RND(i + 7) * 268).toFixed(1)}" cy="${(26 + RND(i + 300) * 268).toFixed(1)}" r="${(i < 7 ? 3.200 + RND(i) * 1.600 : i < 60 ? 1.700 : 1).toFixed(1)}" fill="${i % 5 === 2 ? '#fed7aa' : i % 4 === 1 ? '#bfdbfe' : '#f8fafc'}" opacity="${a}"/>`).join('');
  function draw(){
    const off = t ? Math.abs(+foc.value - BEST[o][t]) : 0, sharp = off <= 0;
    const pic = o === 'moon' ? [moon(17, 0, 0, 0), moon(92, 0, 0, 18), moon(340, 130, -90, 46)][t] : o === 'saturn' ? [stars(6, 0.6) + '<circle cx="160" cy="160" r="4" fill="#fde68a"/>', stars(14, 0.5) + saturn(13), stars(40, 0.5) + saturn(50)][t] : [stars(7, 1), stars(60, 1), stars(320, 1)][t];
    svg.innerHTML = `<defs><clipPath id="lk-c"><circle cx="160" cy="160" r="${t ? 140 : 152}"/></clipPath><filter id="lk-b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${(off * 1.100).toFixed(1)}"/></filter></defs><rect width="320" height="320" rx="12" fill="#14171d"/><g clip-path="url(#lk-c)"><rect width="320" height="320" fill="#070b18"/><g${off ? ' filter="url(#lk-b)"' : ''}>${pic}</g></g><circle cx="160" cy="160" r="${t ? 144 : 154}" fill="none" stroke="${t ? '#475569' : '#1e293b'}" stroke-width="${t ? 9 : 4}"/>`;
    if (t && sharp) done.add(o + t);
    fb.className = 's-fb ' + (t && sharp ? 'good' : 'info'); fb.innerHTML = sharp ? T.lkS[o][t] + (t && done.size === 6 ? T.lkAll : '') : T.lkBlur; score.textContent = T.lkScore(done.size);
  }
  start();
})();

/* Explore 2: The 91-Piece Mirror (a hexagon of hexagons with five rings around the middle) */
(function(){
  const hex = document.getElementById('sm-hex'), sky = document.getElementById('sm-sky'), fb = document.getElementById('sm-fb'), score = document.getElementById('sm-score');
  const R = 15, CELLS = [];
  for (let q = -5; q <= 5; q++) for (let r = Math.max(-5, -q - 5); r <= Math.min(5, -q + 5); r++) CELLS.push([q, r]);
  CELLS.sort((a, b) => { const d = c => Math.max(Math.abs(c[0]), Math.abs(c[1]), Math.abs(c[0] + c[1])); return d(a) - d(b) || Math.atan2(a[1] + a[0] / 2, a[0]) - Math.atan2(b[1] + b[0] / 2, b[0]); });
  const on = new Set(), path = ([q, r]) => { const x = 160 + R * 1.500 * q, y = 150 + R * Math.sqrt(3) * (r + q / 2); return 'M' + [0, 1, 2, 3, 4, 5].map(k => (x + (R - 1) * Math.cos(k * Math.PI / 3)).toFixed(1) + ' ' + (y + (R - 1) * Math.sin(k * Math.PI / 3)).toFixed(1)).join('L') + 'z'; };
  const RND = n => { const v = Math.sin(n * 91.7 + 3.300) * 43758.5453; return v - Math.floor(v); };
  function add(n){ for (let i = 0; i < CELLS.length && n > 0; i++) if (!on.has(i)) { on.add(i); n--; } draw(); }
  function draw(){
    const n = on.size, f = n / 91;
    hex.innerHTML = '<rect width="320" height="300" rx="12" fill="#14171d"/>' + CELLS.map((c, i) => `<path data-i="${i}" d="${path(c)}" fill="${on.has(i) ? ['#bfe3f5', '#a9d5ec', '#d3ecf8'][i % 3] : '#232a36'}" stroke="${on.has(i) ? '#f8fafc' : '#475569'}" stroke-width="1"/>`).join('');
    hex.querySelectorAll('path').forEach(p => p.addEventListener('click', () => { const i = +p.dataset.i; if (on.has(i)) on.delete(i); else on.add(i); draw(); }));
    let s = `<defs><radialGradient id="sm-g"><stop offset="0" stop-color="#fff7ed"/><stop offset=".25" stop-color="#fde68a" stop-opacity=".8"/><stop offset="1" stop-color="#93c5fd" stop-opacity="0"/></radialGradient></defs><rect width="320" height="300" rx="12" fill="#060a16"/>`;
    for (let i = 0; i < Math.round(4 + 150 * f) && n; i++) s += `<circle cx="${(8 + RND(i) * 304).toFixed(1)}" cy="${(8 + RND(i + 500) * 284).toFixed(1)}" r="${i < 4 ? 2.200 : 1.100}" fill="#e2e8f0" opacity="${i < 4 ? 0.9 : 0.75}"/>`;
    // a spiral galaxy: a bright centre with two arms made of stars
    s += `<g transform="translate(160 150) rotate(-24) scale(1 .5)" opacity="${n ? (0.05 + 0.95 * f).toFixed(2) : 0}"><circle r="118" fill="url(#sm-g)"/>`;
    for (let i = 0; i < 170; i++) { const a = i / 170 * 8.500, q = 16 + a * 12, j = RND(i + 60) * 14 - 7, w = (i % 2) * Math.PI; s += `<circle cx="${(Math.cos(a + w) * (q + j)).toFixed(1)}" cy="${(Math.sin(a + w) * (q + j)).toFixed(1)}" r="${(1.200 + RND(i) * 2).toFixed(1)}" fill="${i % 3 ? '#bfdbfe' : '#fbcfe8'}"/>`; }
    sky.innerHTML = s + '</g>'; score.textContent = T.smScore(n);
    fb.className = 's-fb ' + (n === 91 ? 'good' : 'info'); fb.innerHTML = T.smS[!n ? 0 : n < 5 ? 1 : n < 46 ? 2 : n < 91 ? 3 : 4];
  }
  document.getElementById('sm-1').addEventListener('click', () => add(1)); document.getElementById('sm-10').addEventListener('click', () => add(10)); document.getElementById('sm-all').addEventListener('click', () => add(91)); document.getElementById('sm-0').addEventListener('click', () => { on.clear(); draw(); });
  draw();
})();

/* Explore 3: Which Telescope Is It? */
(function(){
  const A = ['observatory', 'radio-dish', 'telescope', 'observatory', 'radio-dish', 'telescope', 'radio-dish', 'observatory', 'telescope', 'radio-dish'];
  const card = document.getElementById('wt-card'), bins = document.querySelectorAll('#wt-bins .bin'), fb = document.getElementById('wt-fb'), next = document.getElementById('wt-next'), score = document.getElementById('wt-score'), prog = document.getElementById('wt-prog');
  let i = 0, pts = 0, locked = false;
  bins.forEach(b => { b.querySelector('.p').innerHTML = STK(b.dataset.v); });
  function show(){
    locked = false; prog.style.width = (i / A.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; bins.forEach(b => { b.disabled = i >= A.length; b.classList.remove('right', 'wrong'); });
    if (i >= A.length) { card.innerHTML = ''; fb.innerHTML = `<b>${T.wtEnd(pts, A.length)}</b> ${T.wtTip}`; next.textContent = T.again; next.disabled = false; return; }
    card.innerHTML = `<div class="n" style="font-size:23px;line-height:1.35;min-height:70px;display:grid;place-items:center">${T.wtT[i]}</div>`; fb.innerHTML = T.wtAsk; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= A.length) return; locked = true; const a = A[i], ok = b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.wtW[i]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= A.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();
