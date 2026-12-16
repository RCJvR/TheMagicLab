/* Explore 1: The Mixing Table */
(function(){
  const L = ['water', 'cooking-oil'], ORDER = ['peanut', 'beans', 'coins', 'sand', 'spice-bowl', 'water', 'cooking-oil'];
  const pick = document.getElementById('mx-pick'), svg = document.getElementById('mx-svg'), fb = document.getElementById('mx-fb'), kindEl = document.getElementById('mx-kind'), score = document.getElementById('mx-score');
  let sel = []; const kinds = new Set();
  pick.innerHTML = ORDER.map(k => `<button type="button" data-v="${k}" aria-pressed="false"><span class="e" aria-hidden="true">${STK(k)}</span>${T.mxN[k]}</button>`).join('');
  pick.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { const v = b.dataset.v; if (sel.includes(v)) sel = sel.filter(x => x !== v); else { if (sel.length === 2) sel = []; sel.push(v); } upd(); }));
  document.getElementById('mx-reset').addEventListener('click', () => { sel = []; upd(); });
  const liq = k => L.includes(k), COL = { water: '#7dd3fc', 'cooking-oil': '#facc15' };
  // deterministic scatter so that the jar does not flicker
  const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5; return x - Math.floor(x); };
  function piece(k, x, y, i){
    if (k === 'peanut') return `<g transform="translate(${x} ${y}) rotate(${rnd(i) * 180})"><ellipse cx="-5" rx="7.5" ry="6" fill="#d6a15c" stroke="#7c4a1e" stroke-width="1.2"/><ellipse cx="5" rx="7.5" ry="6" fill="#d6a15c" stroke="#7c4a1e" stroke-width="1.2"/></g>`;
    if (k === 'beans') return `<g transform="translate(${x} ${y}) rotate(${rnd(i + 5) * 180})"><ellipse rx="10" ry="6.2" fill="#8b2e22" stroke="#451a12" stroke-width="1.2"/><ellipse cy="-3" rx="3" ry="1.3" fill="#fde2d2"/></g>`;
    if (k === 'coins') return `<circle cx="${x}" cy="${y}" r="9.5" fill="${i % 2 ? '#cbd5e1' : '#d4a94a'}" stroke="#57534e" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#57534e" stroke-width=".8"/>`;
    return `<circle cx="${x}" cy="${y}" r="${k === 'sand' ? 2.6 : 1.9}" fill="${k === 'sand' ? '#d9b779' : '#f59e0b'}" stroke="${k === 'sand' ? '#8a6a35' : '#b45309'}" stroke-width=".5"/>`;
  }
  const fine = k => k === 'sand' || k === 'spice-bowl';
  function heap(ks, n, top){ // pieces lying in the bottom of the jar (x 72..188, floor y 190)
    let s = '';
    ks.forEach((k, q) => { const c = fine(k) ? n * 6 : n; for (let i = 0; i < c; i++) { const h = fine(k) ? 3 : 10, x = 78 + rnd(i * 3 + q * 50) * 104, y = 187 - h / 2 - rnd(i * 7 + q * 31) * top; s += piece(k, +x.toFixed(1), +y.toFixed(1), i); } });
    return s;
  }
  function draw(){
    let s = '<rect width="260" height="210" rx="12" fill="#12202f"/>';
    const lq = sel.filter(liq), so = sel.filter(k => !liq(k));
    if (lq.length === 2) s += '<rect x="66" y="118" width="128" height="74" fill="#7dd3fc"/><rect x="66" y="72" width="128" height="46" fill="#facc15" opacity=".92"/><path d="M66 118h128" stroke="#fff" stroke-width="1.5" opacity=".6"/>';
    else if (lq.length) s += `<rect x="66" y="72" width="128" height="120" fill="${so[0] === 'spice-bowl' ? (lq[0] === 'water' ? '#e2b04a' : '#e9a713') : COL[lq[0]]}" opacity=".92"/>`;
    if (lq.length && so.length) s += so[0] === 'spice-bowl' ? Array.from({ length: 90 }, (_, i) => piece('spice-bowl', +(72 + rnd(i) * 116).toFixed(1), +(80 + Math.sqrt(rnd(i + 40)) * 106).toFixed(1), i)).join('') : heap(so, so[0] === 'sand' ? 40 : 9, so[0] === 'sand' ? 22 : 16);
    else if (so.length) s += heap(so, so.length === 2 ? 14 : 20, 62);
    s += '<path d="M62 34h136M70 34v12q-8 4-8 14v124q0 12 12 12h112q12 0 12-12V60q0-10-8-14V34" fill="rgba(255,255,255,.05)" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 66v96" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".25"/>';
    svg.innerHTML = s;
  }
  function upd(){
    pick.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', sel.includes(b.dataset.v)));
    let kind = null;
    if (sel.length === 2) {
      const n = sel.filter(liq).length; kind = ['ss', 'sl', 'll'][n]; kinds.add(kind);
      const so = sel.find(k => !liq(k));
      fb.className = 's-fb good';
      fb.innerHTML = (kind === 'ss' ? T.mxW.ss(T.mxN[sel[0]], T.mxN[sel[1]].toLowerCase()) : kind === 'll' ? T.mxW.ll : so === 'sand' ? T.mxW.sand : so === 'spice-bowl' ? T.mxW.curry : T.mxW.big(T.mxN[so].toLowerCase())) + (kinds.size === 3 ? T.mxAll : '');
    } else { fb.className = 's-fb info'; fb.innerHTML = sel.length ? T.mxOne(T.mxN[sel[0]]) : T.mxStart; }
    kindEl.textContent = kind ? T.mxKind[kind] : T.mxNone; score.textContent = T.mxScore(kinds.size); draw();
  }
  upd();
})();

/* Explore 2: Choose the Method */
(function(){
  const A = { coins: 'h', sweets: 'h', peanut: 'h', rock: 's', tea: 's', flour: 's', chalk: 'f', 'spice-bowl': 'f', sand: 'df', 'cooking-oil': 'd' };
  const card = document.getElementById('cm-card'), bins = document.querySelectorAll('#cm-bins .bin'), fb = document.getElementById('cm-fb'), prog = document.getElementById('cm-prog'), score = document.getElementById('cm-score'), next = document.getElementById('cm-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = Object.keys(A).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('sieve')}<span>${T.cmEnd(pts, deck.length)}</span></div>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.cmTip; return; }
    const k = deck[i]; card.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span><span class="n">${T.cmI[k][0]}</span><span class="d">${T.cmI[k][1]}</span>`;
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; fb.innerHTML = T.cmAsk;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true;
    const k = deck[i], ok = A[k].includes(b.dataset.v), best = ok ? b.dataset.v : A[k][0]; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === best) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.cmI[k][2]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 3: The Separation Station */
(function(){
  const svg = document.getElementById('sp-svg'), tools = document.getElementById('sp-tools'), log = document.getElementById('sp-log'), fb = document.getElementById('sp-fb');
  let leaves, mud, steps; // mud: mixed, settled, fine, none
  tools.innerHTML = Object.keys(T.spT).map(k => `<button type="button" data-v="${k}">${T.spT[k]}</button>`).join('');
  tools.querySelectorAll('button').forEach(b => b.addEventListener('click', () => use(b.dataset.v)));
  document.getElementById('sp-reset').addEventListener('click', reset);
  function use(t){
    if (!leaves && mud === 'none') return;
    let m, ok = false;
    if (t === 'sieve') { if (leaves) { leaves = false; if (mud === 'settled') mud = 'mixed'; m = 'sieve1'; ok = true; } else m = 'sieve0'; }
    if (t === 'settle') { if (mud === 'mixed') { mud = 'settled'; m = 'settle1'; ok = true; } else m = 'settle0'; }
    if (t === 'decant') { if (leaves) { if (mud === 'settled') mud = 'mixed'; m = 'decantL'; } else if (mud === 'mixed') m = 'decantM'; else if (mud === 'settled') { mud = 'fine'; m = 'decant1'; ok = true; } else m = 'decant0'; }
    if (t === 'filter') { if (leaves) m = 'filterL'; else if (mud === 'fine') { mud = 'none'; m = 'filter1'; ok = true; } else { mud = 'mixed'; m = 'filterM'; } }
    steps.push(T.spT[t] + (ok ? ' ✓' : ' ✗'));
    const done = !leaves && mud === 'none';
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = T.spM[m] + (done ? ' <b>' + T.spM.done + '</b>' : ''); draw();
  }
  function draw(){
    log.innerHTML = steps.length ? steps.map((s, i) => `<span>${i + 1}. ${s}</span>`).join('') : T.spEmpty;
    tools.querySelectorAll('button').forEach(b => b.disabled = !leaves && mud === 'none');
    const col = { mixed: '#8a6a43', settled: '#b9b28f', fine: '#b4c6bf', none: '#8fd6f7' }[mud];
    let s = '<rect width="300" height="230" rx="12" fill="#12202f"/>' + `<path d="M84 66h132v130q0 14-14 14H98q-14 0-14-14z" fill="${col}"/>`;
    if (mud === 'mixed' || mud === 'fine') for (let i = 0; i < (mud === 'mixed' ? 70 : 16); i++) { const a = Math.sin(i * 91.7) * 1e4, b = Math.sin(i * 37.3 + 2) * 1e4; s += `<circle cx="${(90 + (a - Math.floor(a)) * 120).toFixed(1)}" cy="${(74 + (b - Math.floor(b)) * 128).toFixed(1)}" r="${mud === 'mixed' ? 2.4 : 1.4}" fill="#5b3d1e"/>`; }
    if (mud === 'settled') s += '<path d="M84 178q34-8 66 0t66-2v20q0 14-14 14H98q-14 0-14-14z" fill="#5b3d1e"/>';
    if (leaves) s += SVGE(112, 72, 'dry-leaf', 44) + SVGE(156, 80, 'dry-leaf', 38) + SVGE(192, 70, 'dry-leaf', 42);
    s += '<path d="M76 34h148M84 34v162q0 14 14 14h104q14 0 14-14V34" fill="rgba(255,255,255,.04)" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    if (!leaves && mud === 'none') s += '<g stroke="#fde047" stroke-width="3" stroke-linecap="round"><path d="M44 70v18M35 79h18M256 108v18M247 117h18M250 52v12M244 58h12"/></g>';
    svg.innerHTML = s;
  }
  function reset(){ leaves = true; mud = 'mixed'; steps = []; fb.className = 's-fb info'; fb.innerHTML = T.spStart; draw(); }
  reset();
})();
