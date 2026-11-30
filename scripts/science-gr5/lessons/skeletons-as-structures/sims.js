/* Explore 1: Frame or Shell? */
(function(){
  const ALL = [['crab', 'shell'], ['snail-shell', 'shell'], ['nest-eggs', 'shell'], ['dung-beetle', 'shell'], ['grasshopper', 'shell'], ['🥣', 'shell'], ['⛑️', 'shell'],
    ['bicycle', 'frame'], ['wooden-chair', 'frame'], ['bird-cage', 'frame'], ['⛺', 'frame'], ['bone', 'frame'], ['🏗️', 'frame']];
  const card = document.getElementById('fs-card'), bins = document.querySelectorAll('#fs-bins .bin'), fb = document.getElementById('fs-fb'), prog = document.getElementById('fs-prog'), score = document.getElementById('fs-score'), next = document.getElementById('fs-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = ALL.slice().sort(() => Math.random() - 0.5).slice(0, 10); i = 0; pts = 0; show(); }
  function show(){
    locked = false;
    bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) {
      card.innerHTML = `<div class="end-card">${STK('crab')}<span>${T.end(pts, deck.length)}</span></div>`;
      bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%';
      fb.className = 's-fb info'; fb.innerHTML = T.endTip; return;
    }
    const [k] = deck[i];
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span><span class="n">${T.items[k]}</span>`;
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%';
    score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; fb.innerHTML = T.ask;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true;
    const [k, kind] = deck[i], ok = b.dataset.v === kind; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === kind) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.why[k]}`;
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 2: Shell Strength Test */
(function(){
  const CAP = { flat: 3, arch: 9, dome: 24 };
  const svg = document.getElementById('sh-svg'), fb = document.getElementById('sh-fb'), cnt = document.getElementById('sh-count'), log = document.getElementById('sh-log');
  let shape = 'flat', coins = 0, broken = false;
  const best = {};
  segOn(document.getElementById('sh-shape'), v => { shape = v; reset(); });
  document.getElementById('sh-add1').addEventListener('click', () => add(1));
  document.getElementById('sh-add5').addEventListener('click', () => add(5));
  document.getElementById('sh-reset').addEventListener('click', reset);
  function reset(){ coins = 0; broken = false; fb.className = 's-fb info'; fb.innerHTML = T.s2start(T[shape]); draw(); }
  function add(n){
    if (broken) { fb.className = 's-fb bad'; fb.innerHTML = T.alreadyBroken; return; }
    for (let k = 0; k < n; k++) { coins++; if (coins > CAP[shape]) { broken = true; break; } }
    if (broken) {
      const held = coins - 1; best[shape] = held;
      fb.className = 's-fb bad'; fb.innerHTML = T.broke(T[shape], held) + ' ' + T.shapeWhy[shape];
      log.innerHTML = ['flat', 'arch', 'dome'].filter(s => s in best).map(s => `<div><b>${T[s]}:</b> ${T.held(best[s])}</div>`).join('');
    } else { fb.className = 's-fb good'; fb.innerHTML = T.holding(coins); }
    draw();
  }
  function draw(){
    cnt.textContent = broken ? coins - 1 : coins;
    const sag = shape === 'flat' && !broken ? Math.min(coins, 3) * 4 : 0;
    let s = '<rect width="320" height="240" rx="12" fill="#0d1016"/><rect x="0" y="206" width="320" height="34" fill="#3f3a33"/>';
    s += '<rect x="44" y="160" width="34" height="46" rx="4" fill="#78716c"/><rect x="242" y="160" width="34" height="46" rx="4" fill="#78716c"/>';
    let topY;
    if (shape === 'flat') {
      if (broken) s += '<path d="M60 160 L150 200 M170 200 L260 160" stroke="#e7e5e4" stroke-width="5" stroke-linecap="round"/>';
      else s += `<path d="M50 160 Q160 ${160 + sag * 2} 270 160" stroke="#e7e5e4" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      topY = 160 + sag;
    } else if (shape === 'arch') {
      if (broken) s += '<path d="M66 160 Q90 120 140 150 M180 150 Q230 120 254 160" stroke="#fcd34d" stroke-width="6" fill="none" stroke-linecap="round"/>';
      else s += '<path d="M66 160 Q160 52 254 160" stroke="#fcd34d" stroke-width="6" fill="none" stroke-linecap="round"/>';
      topY = 106;
    } else {
      if (broken) s += '<path d="M66 160 L110 128 L140 150 L176 116 L204 148 L254 160 Z" fill="#fef3c7" opacity=".7"/><path d="M110 128 L126 160 M176 116 L170 160" stroke="#0d1016" stroke-width="3"/>';
      else s += '<path d="M66 160 Q66 64 160 64 Q254 64 254 160 Z" fill="#fef3c7"/><path d="M90 120 Q120 84 160 80" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>';
      topY = 66;
    }
    if (!broken) {
      const n = coins, y0 = topY - 6;
      s += `<rect x="128" y="${y0}" width="64" height="6" rx="2" fill="#94a3b8"/>`;
      for (let k = 0; k < n; k++) { const y = y0 - 5 - k * 5; if (y < 6) break; s += `<ellipse cx="160" cy="${y}" rx="18" ry="4" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/>`; }
    } else {
      for (let k = 0; k < Math.min(coins, 14); k++) s += `<ellipse cx="${110 + (k * 37) % 100}" cy="${200 - (k % 3) * 5}" rx="14" ry="3.5" fill="#fbbf24" stroke="#b45309" stroke-width="1"/>`;
    }
    svg.innerHTML = s;
  }
  reset();
})();

/* Explore 3: Model Maker (plan a straw model of a dog skeleton) */
(function(){
  // slots: [id, type, path]
  const SLOTS = [
    ['skull', 'tri', 'M298 70 L352 84 L300 104 Z'],
    ['back', 'long', 'M126 102 L300 88'],
    ['tail', 'thin', 'M126 102 L70 136'],
    ['rib1', 'short', 'M262 92 L258 140'],
    ['rib2', 'short', 'M236 94 L232 142'],
    ['rib3', 'short', 'M210 96 L206 140'],
    ['front', 'mid', 'M282 90 L286 196'],
    ['hind', 'mid', 'M140 100 L136 196']
  ];
  const TRAY = [['tri', 1], ['long', 1], ['mid', 2], ['thin', 1], ['short', 3]];
  const svg = document.getElementById('mk-svg'), panel = document.getElementById('mk-panel'), fb = document.getElementById('mk-fb'), steps = document.getElementById('mk-steps');
  let placed = {}, left = {}, sel = null, step = 1, joint = null, testing = false;
  function reset(){ placed = {}; left = Object.fromEntries(TRAY); sel = null; step = 1; joint = null; testing = false; fb.className = 's-fb info'; fb.innerHTML = T.mk1; render(); }
  function strutIcon(t){
    const L = { tri: '', long: 'M4 9 L42 9', mid: 'M10 9 L34 9', thin: 'M12 9 L32 9', short: 'M16 9 L28 9' }[t];
    return `<svg viewBox="0 0 46 18" aria-hidden="true">${t === 'tri' ? '<path d="M14 3 L34 9 L14 15 Z" fill="#fde68a"/>' : `<path d="${L}" stroke="#fde68a" stroke-width="${t === 'thin' ? 3 : 5}" stroke-linecap="round"/>`}</svg>`;
  }
  function render(){
    steps.innerHTML = T.steps.map((n, k) => `<span class="${k + 1 === step ? 'on' : k + 1 < step ? 'done' : ''}">${k + 1} · ${n}</span>`).join('');
    if (step === 1) {
      panel.innerHTML = `<div class="ctl-l">${T.trayHead}</div><div class="tray">${TRAY.map(([t]) => `<button type="button" data-k="${t}" aria-pressed="${sel === t}" ${left[t] ? '' : 'disabled'}>${strutIcon(t)}${T.struts[t]} × ${left[t]}</button>`).join('')}</div>`;
      panel.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { sel = b.dataset.k; fb.className = 's-fb info'; fb.innerHTML = T.picked(T.struts[sel]); render(); }));
    } else if (step === 2) {
      panel.innerHTML = `<div class="ctl-l">${T.jointHead}</div><div class="seg"><button type="button" data-v="tape" aria-pressed="${joint === 'tape'}">${T.tape}</button><button type="button" data-v="pin" aria-pressed="${joint === 'pin'}">${T.pin}</button></div>`;
      panel.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { joint = b.dataset.v; step = 3; fb.className = 's-fb info'; fb.innerHTML = T.mk3; render(); }));
    } else {
      panel.innerHTML = `<div class="row"><button class="btn" id="mk-test" type="button">${T.test}</button><button class="btn ghost" id="mk-joint" type="button">${T.changeJoint}</button><button class="btn ghost" id="mk-reset" type="button">${T.restart}</button></div>`;
      document.getElementById('mk-test').addEventListener('click', () => { testing = true; fb.className = 's-fb ' + (joint === 'pin' ? 'good' : 'bad'); fb.innerHTML = joint === 'pin' ? T.testPin : T.testTape; render(); });
      document.getElementById('mk-joint').addEventListener('click', () => { step = 2; testing = false; fb.className = 's-fb info'; fb.innerHTML = T.mk2; render(); });
      document.getElementById('mk-reset').addEventListener('click', reset);
    }
    draw();
  }
  function draw(){
    let s = '<rect width="400" height="230" rx="12" fill="#14161c"/><rect y="196" width="400" height="34" fill="#2a2620"/>';
    s += `<text x="16" y="24" font-size="13" font-weight="800" fill="#94a3b8">${T.planLabel}</text>`;
    SLOTS.forEach(([id, type, d]) => {
      const has = placed[id];
      const swing = testing && joint === 'pin' && (id === 'front' || id === 'hind');
      const origin = id === 'front' ? '282px 90px' : '140px 100px';
      if (type === 'tri') s += has ? `<path d="${d}" fill="#fde68a" stroke="#a16207" stroke-width="2"/>` : `<path data-slot="${id}" d="${d}" fill="rgba(253,230,138,.06)" stroke="#fde68a" stroke-width="2" stroke-dasharray="5 4"/>`;
      else if (has) s += `<path class="${swing ? 'swing' : ''}" style="transform-origin:${origin}" d="${d}" stroke="#fde68a" stroke-width="${type === 'thin' ? 4 : 7}" stroke-linecap="round"/>`;
      else s += `<path d="${d}" stroke="rgba(253,230,138,.5)" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/><path data-slot="${id}" d="${d}" stroke="transparent" stroke-width="22" stroke-linecap="round"/>`;
    });
    if (step >= 3 || (step === 2)) [[282, 90], [140, 100]].forEach(([x, y]) => {
      s += joint === 'pin' ? `<circle cx="${x}" cy="${y}" r="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2" fill="#475569"/>` : joint === 'tape' ? `<rect x="${x - 9}" y="${y - 6}" width="18" height="12" rx="2" fill="#bae6fd" opacity=".75"/>` : `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 3"/>`;
    });
    svg.innerHTML = s;
  }
  svg.addEventListener('click', e => {
    const g = e.target.closest('[data-slot]'); if (!g || step !== 1) return;
    const slot = SLOTS.find(x => x[0] === g.dataset.slot);
    if (!sel) { fb.className = 's-fb info'; fb.innerHTML = T.pickFirst; return; }
    if (slot[1] !== sel) { fb.className = 's-fb bad'; fb.innerHTML = T.wrongSlot(T.struts[sel], T.slotName[slot[0]], T.hint[slot[1]]); return; }
    placed[slot[0]] = true; left[sel]--; if (!left[sel]) sel = null;
    fb.className = 's-fb good'; fb.innerHTML = T.placedOk(T.slotName[slot[0]]);
    if (SLOTS.every(([id]) => placed[id])) { step = 2; fb.innerHTML = T.mk2; }
    render();
  });
  reset();
})();
