/* Explore 1: Back to the Sun */
(function(){
  const svg = document.getElementById('tr-svg'), q = document.getElementById('tr-q'), opts = document.getElementById('tr-opts'), fb = document.getElementById('tr-fb'), next = document.getElementById('tr-next'), score = document.getElementById('tr-score');
  // node 0 is the TV; node k is found by question k - 1
  const AT = [[502, 178], [470, 190], [420, 176], [340, 106], [256, 178], [210, 178], [146, 160], [92, 256], [44, 178], [44, 40]];
  const pyl = x => `<path d="M${x - 14} 212L${x} 96l14 116M${x - 10} 180h20M${x - 6} 146h12M${x - 20} 110h40M${x - 10} 180L${x + 6} 146M${x + 10} 180L${x - 6} 146" stroke="#cbd5e1" stroke-width="2.500" fill="none"/>`;
  const tree = (x, h) => `<path d="M${x} 212V${212 - h}" stroke="#92733f" stroke-width="5"/>${[-62, -30, 30, 62].map(a => `<path d="M${x} ${212 - h}q0-16 2-22" stroke="#4ade80" stroke-width="5" stroke-linecap="round" fill="none" transform="rotate(${a} ${x} ${212 - h})"/>`).join('')}`;
  const ART = [
    '<rect x="486" y="164" width="34" height="23" rx="2" fill="#38bdf8" stroke="#0f172a" stroke-width="3"/><path d="M497 192h12M503 188v4" stroke="#0f172a" stroke-width="3"/>',
    '<path d="M460 132V190H482V178" stroke="#fde047" stroke-width="3" fill="none"/><rect x="463" y="183" width="14" height="14" rx="2" fill="#f8fafc" stroke="#334155"/><circle cx="467.500" cy="192" r="1.500" fill="#334155"/><circle cx="472.500" cy="192" r="1.500" fill="#334155"/><circle cx="470" cy="187" r="1.500" fill="#334155"/>',
    '<rect x="402" y="176" width="36" height="36" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/><path d="M410 176v-16M420 176v-16M430 176v-16" stroke="#e2e8f0" stroke-width="3"/><path d="M406 162h8M416 162h8M426 162h8M406 168h8M416 168h8M426 168h8" stroke="#c2723a" stroke-width="3"/><path d="M422 182l-8 13h7l-4 11 11-15h-7l5-9z" fill="#fde047"/>',
    pyl(316) + pyl(366) + '<path d="M268 160Q284 130 296 110Q316 124 336 110T386 110Q398 140 410 158" stroke="#fbbf24" stroke-width="2.500" fill="none"/>',
    '<rect x="238" y="164" width="38" height="34" rx="6" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2"/><path d="M260 168l-10 14h8l-4 12 12-16h-8l5-10z" fill="#fde047"/><path d="M244 198v8M270 198v8" stroke="#e0f2fe" stroke-width="4"/>',
    '<path d="M222 181h18" stroke="#e2e8f0" stroke-width="6"/><path d="M190 172v18l32 12v-42z" fill="#475569" stroke="#e2e8f0" stroke-width="2"/><path d="M197 170v22M204 167v28M211 165v32M217 162v38" stroke="#cbd5e1" stroke-width="3"/>',
    '<path d="M164 152q12-10 26 22" stroke="#f1f5f9" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="3 9"/><rect x="126" y="142" width="40" height="36" rx="6" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/><circle cx="138" cy="166" r="3" fill="#e0f2fe"/><circle cx="150" cy="158" r="4" fill="#e0f2fe"/><circle cx="157" cy="170" r="2.500" fill="#e0f2fe"/><path d="M128 204q-2-14 8-20 0 8 6 10 4-10 10-12-2 10 6 12 6-4 4 10z" fill="#f97316"/><path d="M136 204q0-8 6-10 4 4 8 0 4 4 4 10z" fill="#fde047"/>',
    '<path d="M8 244q60-10 170 2v26q-90 8-170 0z" fill="#0b0d11" stroke="#64748b" stroke-width="2"/><path d="M24 256l10-5 8 7-8 7zM64 262l9-6 9 5-6 8zM112 254l12-4 7 7-9 8zM150 260l8-5 8 6-8 6z" fill="#334155"/><path d="M110 238V216h28" stroke="#f59e0b" stroke-width="3" fill="none" stroke-dasharray="5 4"/>',
    tree(26, 44) + tree(56, 58) + tree(78, 34) + '<path d="M6 214q20-5 40 0t42 0" stroke="#38bdf8" stroke-width="4" fill="none"/>',
    '<g stroke="#fde047" stroke-width="4" stroke-linecap="round">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M44 12v-6" transform="rotate(${a} 44 40)"/>`).join('') + '</g><circle cx="44" cy="40" r="20" fill="#facc15"/><path d="M44 78V112m-7-9l7 10 7-10" stroke="#fde047" stroke-width="3.500" fill="none" stroke-linecap="round"/>'
  ];
  let i, miss, ok;
  const N = T.trQ.length;
  function start(){ i = 0; miss = 0; show(); fb.className = 's-fb info'; fb.innerHTML = T.trTv; }
  function show(){
    ok = false; q.textContent = T.trQ[i]; opts.innerHTML = T.trO[i].map((t, k) => `<button type="button" data-v="${k}">${t}</button>`).join(''); next.disabled = true; next.textContent = T.next; draw();
    opts.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      if (ok) return; ok = +b.dataset.v === T.trA[i]; b.classList.add(ok ? 'good' : 'bad'); fb.className = 's-fb ' + (ok ? 'good' : 'bad');
      if (!ok) { miss++; b.disabled = true; fb.innerHTML = `<b>${T.notQuite}</b> ${T.s1how}`; return; }
      const end = i === N - 1; fb.innerHTML = `<b>${T.right}</b> ${T.trW[i]}${end ? ' ' + T.trEnd(miss) : ''}`; opts.querySelectorAll('button').forEach(x => { x.disabled = true; }); next.disabled = false; if (end) next.textContent = T.again; draw();
    }));
  }
  next.addEventListener('click', () => { if (i === N - 1) start(); else { i++; show(); fb.className = 's-fb info'; fb.innerHTML = T.s1how; } });
  function draw(){
    const f = i + (ok ? 1 : 0);
    let s = '<rect width="540" height="300" rx="12" fill="#172033"/><path d="M0 212H540V288q0 12-12 12H12Q0 300 0 288z" fill="#4a3826"/><path d="M0 212H540v9H0z" fill="#3f6212"/>';
    // power station building and house
    s += '<path d="M104 212V134h74v16h104v62z" fill="#2b3548" stroke="#64748b" stroke-width="2"/><path d="M108 134l4-62h14l4 62z" fill="#57534e"/><path d="M119 66q-8-12 4-20t2-20" stroke="#94a3b8" stroke-width="6" fill="none" opacity=".5" stroke-linecap="round"/><path d="M452 212V150h80v62z" fill="#e8d3ae"/><path d="M444 152l48-40 48 40z" fill="#b45309"/>';
    ART.forEach((a, k) => { s += `<g opacity="${k <= f ? 1 : .22}">${a}</g>`; });
    if (f > 0) s += `<path d="${'M' + AT.slice(0, f + 1).map(p => p.join(' ')).join('L')}" stroke="#4ade80" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>`;
    AT.forEach((p, k) => { const y = p[1] + (k === 9 ? 0 : k === 8 ? 8 : k === 7 ? 4 : 44 - Math.max(0, p[1] + 44 - 222)); const X = p[0]; if (k <= f) s += `<circle cx="${X}" cy="${y}" r="11" fill="#166534" stroke="#86efac" stroke-width="2"/><text x="${X}" y="${y + 5}" font-size="14" font-weight="900" fill="#fff" text-anchor="middle">${k}</text>`; else if (k === f + 1) s += `<circle cx="${X}" cy="${y}" r="12" fill="#fde047" stroke="#713f12" stroke-width="2"/><text x="${X}" y="${y + 6}" font-size="17" font-weight="900" fill="#713f12" text-anchor="middle">?</text>`; });
    svg.innerHTML = s; score.textContent = T.trScore(f, N);
  }
  start();
})();

/* Explore 2: The Electricity Bill */
(function(){
  // key, sticker, watts, hours a day
  const A = [['geyser', 'geyser', 3000, 3], ['heater', 'heater', 2000, 3], ['stove', 'stove', 2000, 1.5], ['bulb', 'bulb', 360, 5], ['fridge', 'fridge', 150, 8], ['kettle', 'kettle', 2200, .5], ['tv', 'tv', 100, 5], ['radio', 'radio', 15, 5]];
  const use = document.getElementById('bl-use'), fb = document.getElementById('bl-fb'), heap = document.getElementById('bl-heap');
  const on = {}, save = {}; A.forEach(a => { on[a[0]] = true; });
  const kwh = a => { let [k, , w, h] = a; if (k === 'geyser' && save.sun) h = .5; if (k === 'bulb' && save.led) w = 54; if (k === 'heater' && save.warm) h = 0; return [w, h, w * h / 1000]; }, MAX = 9;
  const full = A.reduce((s, a) => s + a[2] * a[3] / 1000, 0), num = x => String(x).replace('.', T.dec);
  use.innerHTML = A.map(a => `<button type="button" data-k="${a[0]}"><span aria-hidden="true" style="grid-row:span 2">${STK(a[1])}</span><span class="nm"></span><small></small><span class="bar"><i></i></span></button>`).join('');
  const rows = use.querySelectorAll('button');
  rows.forEach(b => b.addEventListener('click', () => { on[b.dataset.k] = !on[b.dataset.k]; draw(); }));
  document.querySelectorAll('#bl-save button').forEach(b => b.addEventListener('click', () => { save[b.dataset.v] = !save[b.dataset.v]; b.setAttribute('aria-pressed', String(!!save[b.dataset.v])); draw(); }));
  function draw(){
    let sum = 0;
    rows.forEach((b, i) => { const k = A[i][0], [w, h, e] = kwh(A[i]), yes = on[k] && h > 0; if (yes) sum += e; b.setAttribute('aria-pressed', String(yes)); b.querySelector('.nm').textContent = T.blN[k === 'bulb' && save.led ? 'led' : k]; b.querySelector('small').textContent = T.blH(w, num(yes ? h : 0)); b.querySelector('.bar i').style.width = (yes ? Math.max(1, e / MAX * 100) : 0) + '%'; });
    const r = Math.round(sum * 3), kg = sum / 2, cut = Math.round(full * 3) - r, allOn = A.every(a => on[a[0]]), any = save.sun || save.led || save.warm;
    document.getElementById('bl-r').textContent = 'R' + r; document.getElementById('bl-c').textContent = num(kg.toFixed(1)) + ' kg'; heap.innerHTML = Array.from({ length: Math.round(kg) }, () => STK('coal')).join('');
    const win = allOn && r < 30; fb.className = 's-fb ' + (win ? 'good' : 'info'); fb.innerHTML = !allOn ? T.blOff : win ? T.blWin(cut) : any ? T.blMid(cut) : T.blStart;
  }
  draw();
})();

/* Explore 3: Will It Run Out? */
(function(){
  const W = s => `<svg viewBox="0 0 160 130" width="190" aria-hidden="true" data-ml-no-theme><rect width="160" height="130" rx="12" fill="#1e3a5f"/>${s}</svg>`;
  const SUN = '<circle cx="132" cy="26" r="13" fill="#facc15"/>';
  const ART = {
    wind: W('<path d="M0 108q40-16 80-4t80-4v18q0 12-12 12H12q-12 0-12-12z" fill="#4d7c0f"/><path d="M77 108l2-58h3l2 58z" fill="#f1f5f9"/>' + [0, 120, 240].map(a => `<path d="M80 50q-7-18 0-42 7 24 0 42z" fill="#f8fafc" stroke="#94a3b8" transform="rotate(${a + 20} 80 50)"/>`).join('') + '<circle cx="80" cy="50" r="4" fill="#64748b"/><path d="M10 34h26q8-1 6-8M14 46h34" stroke="#bae6fd" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    hydro: W('<path d="M0 40h72v78H12q-12 0-12-12z" fill="#0ea5e9"/><path d="M72 30h14l24 88H72z" fill="#cbd5e1"/><path d="M72 84h26v8H72z" fill="#0369a1"/><path d="M110 104h50v4q0 12-12 12h-38z" fill="#0ea5e9"/><circle cx="108" cy="94" r="11" fill="#475569" stroke="#f8fafc" stroke-width="2"/><path d="M108 85v18M99 94h18M102 88l12 12M114 88l-12 12" stroke="#f8fafc" stroke-width="2"/><path d="M6 48q10-5 20 0t20 0 20 0" stroke="#e0f2fe" stroke-width="2.500" fill="none"/>'),
    geys: W(SUN + '<path d="M0 118L42 58h118v60q0 12-12 12H12q-12 0-12-12z" fill="#9a3412"/><path d="M44 106l22-40h54l14 40z" fill="#0f172a" stroke="#e2e8f0" stroke-width="3"/><path d="M62 104l12-36M76 104l7-36M91 104V68M106 104l-5-36M120 104l-12-36" stroke="#f97316" stroke-width="2.500"/><rect x="58" y="48" width="70" height="20" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/><path d="M82 62q0-5 4-8 4 4 4 8a4 4 0 0 1-8 0z" fill="#0ea5e9"/>'),
    pv: W(SUN + '<path d="M0 112h160v6q0 12-12 12H12q-12 0-12-12z" fill="#4d7c0f"/><path d="M56 100v14M106 100v14" stroke="#94a3b8" stroke-width="5"/><path d="M22 102L46 50h76l-10 52z" fill="#1d4ed8" stroke="#e2e8f0" stroke-width="3"/><path d="M34 76h83M71 50L52 102M97 50L82 102" stroke="#93c5fd" stroke-width="2"/><path d="M134 86l-9 14h8l-5 13 13-17h-8l6-10z" fill="#fde047"/>') };
  const IT = [['wind', 'r'], ['coal', 'n'], ['hydro', 'r'], ['gas-cylinder', 'n'], ['geys', 'x'], ['oil-drum', 'n'], ['pv', 'r']];
  const card = document.getElementById('re-card'), bins = document.querySelectorAll('#re-bins .bin'), fb = document.getElementById('re-fb'), next = document.getElementById('re-next'), score = document.getElementById('re-score'), prog = document.getElementById('re-prog');
  let i = 0, pts = 0, locked = false;
  function show(){
    locked = false; prog.style.width = (i / IT.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; bins.forEach(b => { b.disabled = i >= IT.length; b.classList.remove('right', 'wrong'); });
    if (i >= IT.length) { card.innerHTML = ''; fb.innerHTML = `<b>${T.reEnd(pts, IT.length)}</b> ${T.reTip}`; next.textContent = T.again; next.disabled = false; return; }
    const k = IT[i][0]; card.innerHTML = `<div class="e" aria-hidden="true">${ART[k] || STK(k)}</div><div class="n">${T.reI[i]}</div>`; fb.innerHTML = T.reAsk; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= IT.length) return; locked = true; const a = IT[i][1], ok = b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.reW[i]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= IT.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();
