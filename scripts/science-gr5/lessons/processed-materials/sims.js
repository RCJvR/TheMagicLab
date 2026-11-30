/* Explore 1: Material for the Job */
(function(){
  // [job, lucide icon, right material, two wrong materials]
  const JOBS = [['raincoat', 'cloud-rain', 'plastic', 'paper', 'cotton'], ['window', 'app-window', 'glass', 'concrete', 'ceramic'], ['bridge', 'landmark', 'concrete', 'glass', 'plastic'],
    ['mug', 'coffee', 'ceramic', 'paper', 'cotton'], ['cast', 'bandage', 'plaster', 'glass', 'paint'], ['firesuit', 'flame', 'fireFabric', 'plastic', 'paper'],
    ['wall', 'paintbrush', 'paint', 'plaster', 'cotton'], ['jersey', 'shirt', 'wool', 'plastic', 'concrete']];
  const card = document.getElementById('jb-card'), opts = document.getElementById('jb-opts'), fb = document.getElementById('jb-fb'), prog = document.getElementById('jb-prog'), score = document.getElementById('jb-score'), next = document.getElementById('jb-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = JOBS.slice().sort(() => Math.random() - 0.5).slice(0, 6); i = 0; pts = 0; show(); }
  function show(){
    locked = false;
    if (i >= deck.length) { card.innerHTML = `<span>${T.end(pts, deck.length)}</span>`; opts.innerHTML = ''; next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.endTip; return; }
    const [job, icon, right, w1, w2] = deck[i];
    card.innerHTML = `<div class="ic"><i data-lucide="${icon}"></i></div><span>${T.job[job]}</span>`;
    opts.innerHTML = [right, w1, w2].sort(() => Math.random() - 0.5).map(m => `<button type="button" data-m="${m}">${T.mat[m]}</button>`).join('');
    opts.querySelectorAll('button').forEach(b => b.addEventListener('click', () => choose(b)));
    lucide.createIcons();
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    fb.className = 's-fb info'; fb.innerHTML = T.ask;
  }
  function choose(b){
    if (locked) return; locked = true;
    const [job, , right] = deck[i], ok = b.dataset.m === right; if (ok) pts++;
    opts.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.m === right) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = (ok ? `<b>${T.right}</b> ` : `<b>${T.notQuite}</b> `) + T.why[job];
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 2: Clay Pot Maker */
(function(){
  const STEPS = ['knead', 'coils', 'stack', 'smooth', 'decorate', 'dry', 'fire'];
  const svg = document.getElementById('pt-svg'), fb = document.getElementById('pt-fb'), procs = document.getElementById('pt-procs'), stageEl = document.getElementById('pt-stage'), water = document.getElementById('pt-water');
  let st = 0, tested = null;
  const order = STEPS.slice().sort(() => Math.random() - 0.5);
  function render(){
    stageEl.textContent = T.stage[st];
    procs.innerHTML = order.map(p => `<button type="button" data-p="${p}" class="${STEPS.indexOf(p) < st ? 'used' : ''}">${T.step[p]}</button>`).join('');
    procs.querySelectorAll('button').forEach(b => b.addEventListener('click', () => go(b.dataset.p)));
    water.disabled = st < 6;
    draw();
  }
  function go(p){
    if (st >= STEPS.length) { fb.className = 's-fb info'; fb.innerHTML = T.finished; return; }
    if (STEPS[st] !== p) { fb.className = 's-fb bad'; fb.innerHTML = T.notYet(T.step[p], T.hint[st]); return; }
    st++; tested = null; fb.className = 's-fb good'; fb.innerHTML = T.did[p]; render();
  }
  water.addEventListener('click', () => { tested = st >= 7 ? 'fired' : 'dried'; fb.className = 's-fb ' + (tested === 'fired' ? 'good' : 'bad'); fb.innerHTML = T.water[tested]; draw(); });
  document.getElementById('pt-reset').addEventListener('click', () => { st = 0; tested = null; fb.className = 's-fb info'; fb.innerHTML = T.s2start; render(); });
  function draw(){
    const clay = st >= 7 ? '#b4532a' : st >= 6 ? '#c9a27a' : '#9c6b45';
    let s = '<rect width="300" height="240" rx="12" fill="#14171d"/><rect y="200" width="300" height="40" fill="#2a2620"/>';
    if (st === 0) s += '<path d="M100 200 Q96 160 150 158 Q204 160 200 200Z" fill="#9c6b45"/>';
    else if (st === 1) { s += '<ellipse cx="150" cy="196" rx="54" ry="6" fill="#9c6b45"/>'; for (let k = 0; k < 4; k++) s += `<rect x="70" y="${120 + k * 18}" width="160" height="12" rx="6" fill="#9c6b45"/>`; }
    else {
      const smooth = st >= 4, rows = 7;
      s += `<ellipse cx="150" cy="196" rx="54" ry="6" fill="${clay}"/>`;
      if (tested === 'dried') s += `<path d="M90 200 Q80 186 104 176 Q150 186 196 176 Q220 186 210 200Z" fill="${clay}"/><path d="M60 204 Q150 196 240 204" stroke="#60a5fa" stroke-width="5" fill="none"/>`;
      else {
        if (smooth) s += `<path d="M104 196 Q86 150 110 112 Q118 98 112 86 L188 86 Q182 98 190 112 Q214 150 196 196Z" fill="${clay}"/>`;
        else for (let k = 0; k < rows; k++) { const y = 188 - k * 15, w = 46 + Math.sin(k / rows * Math.PI) * 26 - (k > 5 ? 8 : 0); s += `<rect x="${150 - w}" y="${y}" width="${w * 2}" height="13" rx="6.5" fill="${clay}" stroke="#7c4a2a" stroke-width="1"/>`; }
        if (st >= 5) for (let k = 0; k < 7; k++) s += `<path d="M${112 + k * 12} 128 l6 10 l6 -10" stroke="${st >= 7 ? '#1f2937' : '#5b3a1e'}" stroke-width="3" fill="none"/>`;
        if (st === 7 || (st > 7)) {}
        if (tested === 'fired') s += '<ellipse cx="150" cy="88" rx="36" ry="5" fill="#60a5fa"/>';
      }
    }
    if (st === 6 && !tested) s += '<circle cx="250" cy="44" r="16" fill="#facc15" opacity=".5"/>';
    if (st >= 7 && !tested) s += '<path d="M60 206 q10 -20 20 0 q10 -26 20 0 M200 206 q10 -20 20 0 q10 -26 20 0" fill="#f97316" opacity=".8"/>';
    svg.innerHTML = s;
  }
  fb.innerHTML = T.s2start; render();
})();

/* Explore 3: Weave a Grass Mat */
(function(){
  const N = 7, CELL = 40, OFF = 20;
  const svg = document.getElementById('wv-svg'), fb = document.getElementById('wv-fb'), score = document.getElementById('wv-score');
  let pattern = 'plain', grid = [], marks = false;
  const target = (r, c) => pattern === 'plain' ? (r + c) % 2 === 0 : ((c + r) % 4) < 2;
  segOn(document.getElementById('wv-pattern'), v => { pattern = v; clear(); });
  document.getElementById('wv-clear').addEventListener('click', clear);
  document.getElementById('wv-check').addEventListener('click', () => {
    marks = true; const wrong = count(false);
    fb.className = 's-fb ' + (wrong ? 'bad' : 'good'); fb.innerHTML = wrong ? T.wrongN(wrong) : T.perfect[pattern]; draw();
  });
  document.getElementById('wv-hint').addEventListener('click', () => {
    for (let r = 0; r < N; r++) if (grid[r].some((v, c) => v !== target(r, c))) { grid[r] = grid[r].map((_, c) => target(r, c)); fb.className = 's-fb info'; fb.innerHTML = T.hinted(r + 1); break; }
    marks = false; draw();
  });
  function clear(){ grid = Array.from({ length: N }, () => Array(N).fill(false)); marks = false; fb.className = 's-fb info'; fb.innerHTML = T.s3start[pattern]; draw(); }
  function count(right){ let n = 0; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if ((grid[r][c] === target(r, c)) === right) n++; return n; }
  svg.addEventListener('click', e => { const t = e.target.closest('[data-c]'); if (!t) return; const r = +t.dataset.r, c = +t.dataset.c; grid[r][c] = !grid[r][c]; marks = false; draw(); });
  function draw(){
    const WEFT = ['#facc15', '#a3e635'];
    let s = '<rect width="320" height="320" rx="12" fill="#14171d"/>';
    // weft (horizontal) strands under everything first
    for (let r = 0; r < N; r++) s += `<rect x="${OFF - 8}" y="${OFF + r * CELL + 6}" width="${N * CELL + 16}" height="${CELL - 12}" rx="6" fill="${WEFT[r % 2]}"/>`;
    // warp (vertical reeds)
    for (let c = 0; c < N; c++) s += `<rect x="${OFF + c * CELL + 6}" y="${OFF - 8}" width="${CELL - 12}" height="${N * CELL + 16}" rx="6" fill="#a16207"/>`;
    // where the weft goes OVER, draw it on top
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const x = OFF + c * CELL, y = OFF + r * CELL;
      if (grid[r][c]) s += `<rect x="${x + 2}" y="${y + 6}" width="${CELL - 4}" height="${CELL - 12}" fill="${WEFT[r % 2]}"/><path d="M${x + 4} ${y + CELL / 2} h${CELL - 8}" stroke="rgba(0,0,0,.15)" stroke-width="2"/>`;
      else s += `<path d="M${x + CELL / 2} ${y + 4} v${CELL - 8}" stroke="rgba(0,0,0,.18)" stroke-width="2"/>`;
      if (marks && grid[r][c] !== target(r, c)) s += `<rect x="${x + 3}" y="${y + 3}" width="${CELL - 6}" height="${CELL - 6}" rx="6" fill="none" stroke="#fb7185" stroke-width="3"/>`;
      s += `<rect data-r="${r}" data-c="${c}" x="${x}" y="${y}" width="${CELL}" height="${CELL}" fill="transparent"/>`;
    }
    svg.innerHTML = s;
    score.textContent = T.score(count(true), N * N);
  }
  clear();
})();
