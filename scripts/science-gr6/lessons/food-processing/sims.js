/* Explore 1: Why Was It Processed? */
(function(){
  const WHY = { 'pap-bowl': 'e', beans: 'e', potato: 'e', dough: 'e', biltong: 'l', fish: 'l', carrot: 'l', apple: 'l', milk: 'n', mealie: 'n' };
  const card = document.getElementById('wp-card'), bins = document.querySelectorAll('#wp-bins .bin'), fb = document.getElementById('wp-fb'), prog = document.getElementById('wp-prog'), score = document.getElementById('wp-score'), next = document.getElementById('wp-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = Object.keys(WHY).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('bread-loaf')}<span>${T.wpEnd(pts, deck.length)}</span></div>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.wpTip; return; }
    const k = deck[i];
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span><span class="n">${T.wpI[k][0]}</span><span class="d">${T.wpI[k][1]}</span>`;
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    fb.className = 's-fb info'; fb.innerHTML = T.wpAsk;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true;
    const k = deck[i], d = WHY[k], ok = b.dataset.v === d; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === d) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.wpI[k][2]}`;
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 2: Keep-It-Fresh Lab */
(function(){
  // last step at which the food is still good (steps: today, 1 day, 3 days, 1 week, 1 month, 3 months)
  const OK = { fish: { table: 0, fridge: 1, freezer: 5, dry: 5, pickle: 3 }, tomato: { table: 3, fridge: 3, freezer: 5, dry: 5, pickle: 5 } };
  const svg = document.getElementById('kf-svg'), fb = document.getElementById('kf-fb'), meth = document.getElementById('kf-meth'), go = document.getElementById('kf-go');
  let food = 'fish', m = 'table', step = 0;
  const res = { fish: {}, tomato: {} };
  meth.innerHTML = Object.keys(T.kfM).map(k => `<button type="button" data-v="${k}" aria-pressed="${k === m}">${T.kfM[k]}</button>`).join('');
  segOn(meth, v => { m = v; reset(); }); segOn(document.getElementById('kf-food'), v => { food = v; reset(); });
  function reset(){ step = 0; go.disabled = false; fb.className = 's-fb info'; fb.innerHTML = T.kfStart; draw(); }
  go.addEventListener('click', () => {
    step++; const last = OK[food][m], bad = step > last;
    if (bad) { res[food][m] = last; go.disabled = true; fb.className = 's-fb bad'; fb.innerHTML = `<b>${T.kfTimes[step]}:</b> ${T.kfBad} ${T.kfWhy[m]}`; }
    else if (step === 5) { res[food][m] = 5; go.disabled = true; fb.className = 's-fb good'; fb.innerHTML = `${T.kfLong} ${T.kfWhy[m]}`; }
    else { fb.className = 's-fb good'; fb.innerHTML = `<b>${T.kfTimes[step]}:</b> ${T.kfOk}`; }
    draw();
  });
  function draw(){
    document.getElementById('kf-time').textContent = T.kfTimes[step];
    document.getElementById('kf-rows').innerHTML = Object.keys(T.kfM).map(k => `<tr><td>${T.kfM[k]}</td><td>${k in res[food] ? T.kfLast[res[food][k]] : '?'}</td></tr>`).join('');
    const last = OK[food][m], bad = step > last, bg = { table: '#3b2a1a', fridge: '#173247', freezer: '#12324f', dry: '#3a2f14', pickle: '#1f3524' }[m];
    let s = `<rect width="300" height="220" rx="12" fill="${bg}"/>`;
    if (m === 'table') s += '<rect x="20" y="176" width="260" height="14" rx="4" fill="#92694a"/><rect x="46" y="190" width="12" height="30" fill="#7c5638"/><rect x="242" y="190" width="12" height="30" fill="#7c5638"/>';
    if (m === 'fridge' || m === 'freezer') s += '<rect x="44" y="14" width="212" height="196" rx="12" fill="#e2e8f0"/><rect x="56" y="26" width="188" height="172" rx="8" fill="#bfdbfe"/><rect x="56" y="174" width="188" height="5" fill="#94a3b8"/>';
    if (m === 'freezer') s += [[78, 50], [222, 56], [84, 138], [218, 132]].map(p => `<g stroke="#fff" stroke-width="3" stroke-linecap="round" transform="translate(${p[0]} ${p[1]})"><path d="M-9 0H9M-4.5 -7.8L4.5 7.8M4.5 -7.8L-4.5 7.8"/></g>`).join('');
    if (m === 'dry') s += '<circle cx="256" cy="38" r="20" fill="#facc15"/><path d="M20 46 Q150 66 224 46" stroke="#e7d3b1" stroke-width="4" fill="none"/><path d="M150 56v22" stroke="#e7d3b1" stroke-width="3"/>';
    if (m === 'pickle') s += '<rect x="84" y="20" width="132" height="22" rx="6" fill="#b45309"/><path d="M92 42h116q18 10 18 30v112q0 18-18 18H92q-18 0-18-18V72q0-20 18-30z" fill="rgba(217,249,157,.22)" stroke="#d9f99d" stroke-width="3"/>';
    s += SVGE(150, m === 'dry' ? 124 : 118, food, 112);
    const n = bad ? 34 : Math.min(3 + (last < 5 ? Math.round(step / Math.max(1, last) * 9) : 0), 14);
    for (let i = 0; i < n; i++) { const a = i * 2.4, r = 8 + Math.sqrt(i) * 9.5; s += `<circle cx="${(150 + r * Math.cos(a)).toFixed(1)}" cy="${(120 + r * .72 * Math.sin(a)).toFixed(1)}" r="4.5" fill="${bad ? '#65a30d' : '#a3e635'}" stroke="#1a2e05" stroke-width="1"/>`; }
    svg.innerHTML = s;
  }
  reset();
})();

/* Explore 3: The Drying Yard */
(function(){
  const RATE = { thin: { sun: 0.6, damp: 0.2 }, thick: { sun: 0.3, damp: 0.1 } }, SOLID = 75, FRESH = 500, DRY = 112;
  const svg = document.getElementById('dr-svg'), gr = document.getElementById('dr-graph'), fb = document.getElementById('dr-fb'), go = document.getElementById('dr-go'), seg = [document.getElementById('dr-cut'), document.getElementById('dr-place')];
  let cut = 'thin', place = 'sun', mass, log, end;
  segOn(seg[0], v => { cut = v; reset(); }); segOn(seg[1], v => { place = v; reset(); });
  document.getElementById('dr-reset').addEventListener('click', reset);
  go.addEventListener('click', () => {
    const was = Math.round(mass); mass = SOLID + (mass - SOLID) * (1 - RATE[cut][place]); log.push(mass);
    const d = log.length - 1, lost = was - Math.round(mass);
    if (mass <= DRY) { end = 'dry'; fb.className = 's-fb good'; fb.innerHTML = T.drDone(d); }
    else if (d >= 5 && mass > 200) { end = 'mould'; fb.className = 's-fb bad'; fb.innerHTML = T.drMould; }
    else { fb.className = 's-fb info'; fb.innerHTML = place === 'sun' ? T.drLess(lost) : T.drSlow(lost); }
    go.disabled = !!end; draw();
  });
  function reset(){ mass = FRESH; log = [FRESH]; end = null; go.disabled = false; fb.className = 's-fb info'; fb.innerHTML = T.drStart; draw(); }
  function draw(){
    document.getElementById('dr-day').textContent = log.length - 1; document.getElementById('dr-mass').textContent = Math.round(mass); document.getElementById('dr-lost').textContent = FRESH - Math.round(mass);
    const wet = (mass - SOLID) / (FRESH - SOLID);
    let s = `<rect width="300" height="190" rx="12" fill="${place === 'sun' ? '#1e4468' : '#2b3440'}"/>`;
    s += place === 'sun' ? '<circle cx="262" cy="30" r="17" fill="#facc15"/><path d="M14 30h44q10 0 10-9M8 46h62q11 0 11 10" stroke="#dbeafe" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>' : '<path d="M206 46h56a14 14 0 0 0 0-28a22 22 0 0 0-42-5a17 17 0 0 0-14 33z" fill="#94a3b8"/><g stroke="#93c5fd" stroke-width="3" stroke-linecap="round"><path d="M216 56l-4 10M236 56l-4 10M256 56l-4 10"/></g>';
    s += '<rect x="16" y="70" width="8" height="112" fill="#7c5638"/><rect x="276" y="70" width="8" height="112" fill="#7c5638"/><path d="M20 78 Q150 96 280 78" stroke="#e7d3b1" stroke-width="3" fill="none"/>';
    const w = cut === 'thin' ? 5 : 13, k = 0.72 + 0.28 * wet;
    for (let i = 0; i < 5; i++) {
      const x = 56 + i * 47, y = 88 + Math.sin(i / 4 * Math.PI) * 5, r = 20 * k, cy = y + r + 2, flesh = end === 'mould' ? '#c7cfa0' : wet > .5 ? '#fef9c3' : wet > .12 ? '#fde68a' : '#e8b860';
      s += `<circle cx="${x + w * .6}" cy="${cy}" r="${r}" fill="#9f2d2d"/><circle cx="${x}" cy="${cy}" r="${r}" fill="${flesh}" stroke="#b91c1c" stroke-width="3"/><circle cx="${x}" cy="${cy}" r="${6 * k}" fill="${place === 'sun' ? '#1e4468' : '#2b3440'}"/>`;
      if (end === 'mould') s += [[-9, -8], [9, -6], [7, 10], [-8, 9]].map(p => `<circle cx="${x + p[0]}" cy="${cy + p[1]}" r="4.5" fill="#4d7c0f"/>`).join('');
      else if (wet > .35) s += `<path d="M${x} ${cy + r + 8}c4 6 4 10 0 10s-4-4 0-10z" fill="#93c5fd"/>`;
    }
    // net
    s += '<g stroke="#e2e8f0" stroke-width="1" opacity=".28">' + Array.from({ length: 13 }, (_, i) => `<path d="M${28 + i * 20} 74V180"/>`).join('') + Array.from({ length: 6 }, (_, i) => `<path d="M24 ${80 + i * 20}H276"/>`).join('') + '</g>';
    svg.innerHTML = s;
    const X = d => 52 + d * 29, Y = v => 146 - v / 500 * 112;
    let g = '<rect width="300" height="190" rx="12" fill="#0b1220"/>' + [0, 100, 200, 300, 400, 500].map(v => `<path d="M52 ${Y(v)}H284" stroke="#334155" stroke-width="1"/><text x="46" y="${Y(v) + 4}" font-size="12" fill="#cbd5e1" text-anchor="end">${v}</text>`).join('');
    g += [0, 1, 2, 3, 4, 5, 6, 7, 8].map(d => `<text x="${X(d)}" y="162" font-size="12" fill="#cbd5e1" text-anchor="middle">${d}</text>`).join('') + `<text x="168" y="181" font-size="13" font-weight="700" fill="#e2e8f0" text-anchor="middle">${T.drAxD}</text><text x="12" y="22" font-size="13" font-weight="700" fill="#e2e8f0">${T.drAxM}</text>`;
    g += `<polyline points="${log.map((v, i) => X(i) + ',' + Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#facc15" stroke-width="3"/>` + log.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v).toFixed(1)}" r="4.5" fill="#facc15"/>`).join('');
    gr.innerHTML = g;
  }
  reset();
})();
