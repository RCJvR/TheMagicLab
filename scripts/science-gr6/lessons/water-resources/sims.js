/* Explore 1: What Is in the River? */
(function(){
  const A = { 'plastic-bottle': 'i', tyre: 'i', 'oil-drum': 'i', 'aluminium-can': 'i', soap: 's', fertiliser: 's', 'insect-spray': 's', baby: 'g', child: 'g' };
  const ICON = { child: '<svg viewBox="0 0 100 100" style="width:100%;height:100%"><path d="M6 34h50q12 0 12 12v10" fill="none" stroke="#94a3b8" stroke-width="20"/><path d="M58 56h20" stroke="#64748b" stroke-width="8" stroke-linecap="round"/><path d="M30 22l6 8-5 7 7 8" fill="none" stroke="#1e293b" stroke-width="3"/><path d="M68 62q-9 16 0 22 9-6 0-22z" fill="#a3855a"/><path d="M14 92q14-8 28 0t28 0 24 0" fill="none" stroke="#a3855a" stroke-width="5" stroke-linecap="round"/></svg>',
    baby: '<svg viewBox="0 0 100 100" style="width:100%;height:100%"><path d="M8 24h84v20q-26 4-30 40H38Q34 48 8 44z" fill="#f8fafc" stroke="#94a3b8" stroke-width="4" stroke-linejoin="round"/><path d="M8 34h16M76 34h16" stroke="#7dd3fc" stroke-width="9"/><ellipse cx="50" cy="62" rx="9" ry="12" fill="#a3855a"/></svg>' };
  const card = document.getElementById('po-card'), bins = document.querySelectorAll('#po-bins .bin'), fb = document.getElementById('po-fb'), prog = document.getElementById('po-prog'), score = document.getElementById('po-score'), next = document.getElementById('po-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = Object.keys(A).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('river')}<span>${T.poEnd(pts, deck.length)}</span></div>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.poTip; return; }
    const k = deck[i]; card.innerHTML = `<span class="e" aria-hidden="true">${ICON[k] || STK(k)}</span><span class="n">${T.poN[k][0]}</span><span class="d">${T.poN[k][1]}</span>`;
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; fb.innerHTML = T.poAsk;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true; const k = deck[i], ok = b.dataset.v === A[k]; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === A[k]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.poN[k][2]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 2: Sponge and Filter */
(function(){
  const V = { '1rain': [50, 25, 30, 35], '1dry': [35, 10, 15, 20], '0rain': [100, 95, 80, 85], '0dry': [6, 45, 70, 75] };
  const svg = document.getElementById('sg-svg'), box = document.getElementById('sg-g'), fb = document.getElementById('sg-fb');
  let w = '1', r = 'rain'; const seen = new Set();
  segOn(document.getElementById('sg-w'), v => { w = v; draw(); }); segOn(document.getElementById('sg-r'), v => { r = v; draw(); });
  const house = (x, y, c) => `<path d="M${x} ${y}h30v-20h-30z" fill="${c}"/><path d="M${x - 4} ${y - 20}l19-14 19 14z" fill="#b45309"/><path d="M${x + 12} ${y}v-11h7v11z" fill="#422006"/>`;
  const reed = (x, y, h) => `<path d="M${x} ${y}q-2-${h / 2} 0-${h}M${x} ${y}q5-${h / 2} 9-${h * .8}M${x} ${y}q-5-${h / 2} -8-${h * .7}" stroke="#4d7c0f" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="${x - 2}" y="${y - h - 8}" width="4.5" height="12" rx="2" fill="#78350f"/>`;
  function draw(){
    const k = w + r; seen.add(k); const v = V[k];
    box.innerHTML = T.sgG.map((n, i) => `<div class="gauge"><div class="gl"><span>${n}</span><span>${T.sgL[v[i] < 33 ? 0 : v[i] < 66 ? 1 : 2]}</span></div><div class="gt"><i style="width:${v[i]}%"></i></div></div>`).join('');
    fb.className = 's-fb ' + (w === '1' ? 'good' : 'bad'); fb.innerHTML = T.sgM[k] + (seen.size === 4 ? T.sgDone : '');
    const rain = r === 'rain', IN = rain ? '#a98b5d' : '#9aa77f', OUT = { '1rain': '#8fb8b5', '1dry': '#7cc7e8', '0rain': '#a98b5d', '0dry': '#a79f78' }[k];
    const a = rain ? 34 : 16, b = { '1rain': 24, '1dry': 15, '0rain': 50, '0dry': 4 }[k], base = 176; // depth of water in and out
    let s = `<clipPath id="sg-cp"><rect width="320" height="215" rx="12"/></clipPath><g clip-path="url(#sg-cp)"><rect width="320" height="215" fill="${rain ? '#64748b' : '#bae6fd'}"/>` + (rain ? '<g fill="#cbd5e1"><ellipse cx="60" cy="24" rx="44" ry="15"/><ellipse cx="110" cy="20" rx="36" ry="13"/><ellipse cx="190" cy="22" rx="46" ry="14"/></g><g stroke="#e0f2fe" stroke-width="2.4" stroke-linecap="round">' + Array.from({ length: 16 }, (_, i) => `<path d="M${24 + i * 14} ${44 + (i * 17) % 34}l-5 13"/>`).join('') + '</g>' : '<circle cx="62" cy="36" r="18" fill="#facc15"/>');
    s += `<path d="M0 112Q60 96 120 112T240 108T320 112V215H0z" fill="${rain || w === '1' ? '#65a30d' : '#a3a052'}"/>`;
    s += house(246, 124, '#fde68a') + house(284, 122, '#fecaca');
    s += `<path d="M0 ${base - 38}H90L104 ${base - 30}H206L220 ${base - 26}H320V215H0z" fill="#7c5a34"/>`;
    s += `<path d="M0 ${base + 6}V${base + 6 - a}H96V${base + 6}z" fill="${IN}"/>`;
    s += w === '1' ? `<path d="M94 ${base + 6}V${base + 6 - (rain ? 34 : 18)}H210V${base + 6}z" fill="url(#sg-gr)"/>` : `<path d="M94 ${base + 6}V${base + 6 - (rain ? 42 : 6)}H210V${base + 6}z" fill="${rain ? IN : OUT}"/>`;
    s += `<path d="M208 ${base + 6}V${base + 6 - b}H320V${base + 6}z" fill="${OUT}"/>` + `<linearGradient id="sg-gr"><stop offset="0" stop-color="${IN}"/><stop offset="1" stop-color="${OUT}"/></linearGradient>` + `<path d="M0 ${base + 6}H320V215H0z" fill="#5b3d1e"/>`;
    if (w === '1') { for (let i = 0; i < 9; i++) s += reed(104 + i * 12, base + 6, 44 + (i * 13) % 16); s += `<path d="M98 ${base + 6}q30-9 56-3t50 3z" fill="#3f2a14"/>` + SVGE(152, 98, 'weaver-bird', 26) + SVGE(212, 160, 'frog', 20); }
    else if (rain) s += '<g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"><path d="M110 152h26l-6-5m6 5l-6 5M160 158h26l-6-5m6 5l-6 5"/></g>';
    s += '</g>'; svg.innerHTML = s;
  }
  draw();
})();

/* Explore 3: The Town and the Wetland */
(function(){
  const svg = document.getElementById('tw-svg'), q = document.getElementById('tw-q'), o = document.getElementById('tw-o'), fb = document.getElementById('tw-fb'), next = document.getElementById('tw-next'), n = document.getElementById('tw-n'), N = T.tw.length;
  let i = 0, good = 0, bad = 0, done = false;
  function show(){
    done = false; draw(); fb.className = 's-fb info';
    if (i >= N) { n.textContent = ''; q.innerHTML = ''; o.innerHTML = ''; fb.className = 's-fb ' + (good > 2 ? 'good' : 'bad'); fb.innerHTML = `<b>${T.twEnd(good)}</b>`; next.textContent = T.again; next.disabled = false; return; }
    const d = T.tw[i]; n.textContent = T.twN(i + 1, N); q.textContent = d[0]; fb.innerHTML = d[0]; next.textContent = T.next; next.disabled = true;
    o.innerHTML = d[1].map((t, j) => `<button type="button" data-j="${j}">${t}</button>`).join('');
    o.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      if (done) return; done = true; const ok = +b.dataset.j === d[2]; if (ok) good++; else bad++;
      b.classList.add(ok ? 'good' : 'bad'); o.querySelectorAll('button').forEach(x => x.disabled = true);
      fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = d[ok ? 3 : 4]; next.disabled = false; draw();
    }));
  }
  next.addEventListener('click', () => { if (i >= N) { i = 0; good = 0; bad = 0; } else i++; show(); });
  function draw(){
    const h = good - bad, water = ['#8a7a4a', '#7d9a78', '#6fb7c9', '#5cc3ee'][Math.max(0, Math.min(3, h + 1))], reeds = Math.max(2, Math.min(14, 7 + h * 2));
    let s = `<rect width="320" height="200" rx="12" fill="#bae6fd"/><path d="M0 92Q80 74 160 90T320 84V188q0 12-12 12H12q-12 0-12-12z" fill="${h < 0 ? '#b3a35a' : '#84cc16'}"/><ellipse cx="160" cy="148" rx="${128 + Math.min(0, h) * 10}" ry="${38 + Math.min(0, h) * 4}" fill="${water}"/>`;
    for (let k = 0; k < reeds; k++) { const x = 42 + (k * 97) % 236, y = 124 + (k * 41) % 14 + (k % 2 ? 46 : 0); s += `<path d="M${x} ${y}q-2-18 0-34M${x} ${y}q5-14 9-26M${x} ${y}q-5-14-8-24" stroke="${h < 0 ? '#8a7a2a' : '#3f6212'}" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="${x - 2}" y="${y - 42}" width="4.5" height="12" rx="2" fill="#78350f"/>`; }
    ['frog', 'fish', 'weaver-bird', 'reeds', 'fish-eagle'].slice(0, good).forEach((k, j) => { const p = [[120, 162], [176, 150], [70, 66], [262, 112], [214, 46]][j]; s += SVGE(p[0], p[1], k, [34, 38, 40, 50, 58][j]); });
    ['tyre', 'plastic-bottle', 'aluminium-can', 'oil-drum', 'tyre'].slice(0, bad).forEach((k, j) => { const p = [[214, 160], [146, 134], [96, 142], [290, 150], [28, 160]][j]; s += SVGE(p[0], p[1], k, 34); });
    svg.innerHTML = s;
  }
  show();
})();
