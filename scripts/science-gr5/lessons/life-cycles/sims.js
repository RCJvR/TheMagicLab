/* Explore 1: Many Eggs or Much Care? */
(function(){
  const DATA = { frog: [200, 60, 12, 2], elephant: [1, 1, 1, 1] };
  const svg = document.getElementById('sv-svg'), fb = document.getElementById('sv-fb'), stageEl = document.getElementById('sv-stage'), alive = document.getElementById('sv-alive'), next = document.getElementById('sv-next');
  let a = 'frog', st = 0;
  segOn(document.getElementById('sv-animal'), v => { a = v; st = 0; draw(); });
  next.addEventListener('click', () => { if (st < 3) { st++; draw(); } });
  document.getElementById('sv-reset').addEventListener('click', () => { st = 0; draw(); });
  function draw(){
    const n = DATA[a][st], start = DATA[a][0];
    stageEl.textContent = `${st + 1} / 4 · ${T.stages[a][st]}`;
    alive.textContent = `${n} / ${start}`;
    next.disabled = st >= 3;
    fb.className = 's-fb ' + (st === 3 ? 'good' : 'info'); fb.innerHTML = T.say[a][st];
    let s = `<rect width="320" height="230" rx="12" fill="${a === 'frog' ? '#123326' : '#3a3220'}"/>`;
    if (a === 'frog') {
      // one marker per egg/tadpole/froglet/frog: alive ones bright, lost ones faded
      const order = []; for (let k = 0; k < 200; k++) order.push(k);
      const keep = new Set(order.filter(k => (k * 37) % 200 < n));
      for (let k = 0; k < 200; k++) {
        const x = 20 + (k % 20) * 14.5, y = 22 + Math.floor(k / 20) * 19, on = keep.has(k);
        if (st === 0) s += `<circle cx="${x}" cy="${y}" r="5" fill="#d9f99d" opacity=".9"/><circle cx="${x}" cy="${y}" r="2" fill="#1a2e05"/>`;
        else if (!on) s += `<circle cx="${x}" cy="${y}" r="3" fill="#64748b" opacity=".25"/>`;
        else if (st === 1) s += `<ellipse cx="${x}" cy="${y}" rx="4" ry="3.2" fill="#422006"/><path d="M${x + 3} ${y} q5 -3 8 1" stroke="#422006" stroke-width="1.6" fill="none"/>`;
        else s += SVGE(x, y, 'frog', st === 2 ? 16 : 30);
      }
    } else {
      s += SVGE(200, 120, 'elephant', 74) + SVGE(110, 128, 'elephant', 66) + SVGE(260, 140, 'elephant', 58);
      s += st < 2 ? SVGE(160, 168, 'elephant-calf', st === 0 ? 34 : 42) : SVGE(160, 160, 'elephant', st === 2 ? 44 : 54);
      s += `<circle cx="160" cy="${st < 2 ? 168 : 160}" r="${st === 0 ? 30 : 36}" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="5 5"/>`;
    }
    svg.innerHTML = s;
  }
  draw();
})();

/* Explore 2: Grow a Bean Plant */
(function(){
  const PROC = ['germinate', 'grow', 'flower', 'pollinate', 'disperse'];
  const svg = document.getElementById('bn-svg'), fb = document.getElementById('bn-fb'), stageEl = document.getElementById('bn-stage'), procs = document.getElementById('bn-procs'), gen = document.getElementById('bn-gen');
  let st = 0, g = 1;
  const shuffled = PROC.slice().sort(() => Math.random() - 0.5);
  function render(){
    stageEl.textContent = T.beanStages[st];
    procs.innerHTML = shuffled.map(p => `<button type="button" data-p="${p}" class="${PROC.indexOf(p) < st ? 'used' : ''}">${T.proc[p]}</button>`).join('');
    procs.querySelectorAll('button').forEach(b => b.addEventListener('click', () => choose(b.dataset.p)));
    gen.textContent = T.gen(g);
    draw();
  }
  function choose(p){
    if (st === 5) { st = 0; g++; fb.className = 's-fb good'; fb.innerHTML = T.newGen; render(); return; }
    if (PROC[st] !== p) { fb.className = 's-fb bad'; fb.innerHTML = T.notYet(T.proc[p], T.beanStages[st], T.hintProc[st]); return; }
    st++; fb.className = 's-fb good'; fb.innerHTML = T.did[p]; render();
  }
  function leaf(x, y, r, ang, c){ return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.55}" fill="${c || '#22c55e'}" transform="rotate(${ang} ${x} ${y})"/>`; }
  function draw(){
    let s = '<rect width="300" height="260" rx="12" fill="#1b2a3b"/><rect y="200" width="300" height="60" fill="#5b3a1e"/>';
    const seed = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.65}" fill="#f5e6c8" stroke="#a16207" stroke-width="1.5"/><path d="M${x - r * 0.3} ${y} q${r * 0.3} -3 ${r * 0.6} 0" stroke="#a16207" stroke-width="1.2" fill="none"/>`;
    if (st === 0) s += seed(150, 222, 14);
    if (st >= 1) s += '<path d="M150 214 Q146 232 140 252 M150 220 Q160 236 168 248 M150 222 L152 256" stroke="#f1e3c4" stroke-width="2.4" fill="none"/>';
    if (st === 1) { s += seed(150, 210, 11) + '<path d="M150 204 L150 150" stroke="#4ade80" stroke-width="4"/>' + leaf(136, 150, 14, -25) + leaf(164, 150, 14, 25); }
    if (st >= 2) {
      s += '<path d="M150 204 Q146 140 150 60" stroke="#16a34a" stroke-width="5" fill="none"/>';
      [[170, 112], [130, 128], [176, 84], [124, 98], [168, 150], [132, 164]].forEach(([x, y], k) => { const side = x > 150 ? 1 : -1; s += leaf(x, y, 18, side * 20) + leaf(x + side * 10, y - 12, 13, side * 50) ; });
      s += leaf(150, 54, 12, 0);
    }
    if (st === 3) { [[178, 92], [122, 106], [170, 122]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="7" fill="#e9d5ff"/><circle cx="${x}" cy="${y}" r="3" fill="#a855f7"/>`; }); s += SVGE(206, 76, 'bee', 26); }
    if (st >= 4) {
      [[180, 96], [120, 110], [172, 128], [126, 142]].forEach(([x, y]) => {
        s += st === 4 ? `<path d="M${x} ${y} q${x > 150 ? 6 : -6} 18 ${x > 150 ? 2 : -2} 40" stroke="#65a30d" stroke-width="7" fill="none" stroke-linecap="round"/>`
          : `<path d="M${x} ${y} q${x > 150 ? 6 : -6} 18 ${x > 150 ? 2 : -2} 40" stroke="#a16207" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="9 4"/>`;
      });
    }
    if (st === 5) [[196, 168], [104, 182], [212, 204], [90, 210], [240, 214]].forEach(([x, y]) => { s += seed(x, y, 7); });
    svg.innerHTML = s;
  }
  fb.innerHTML = T.s2start; render();
})();

/* Explore 3: Animal life cycle wheel */
(function(){
  const ANI = {
    chicken: [['nest-eggs'], ['chick'], ['chicken', 'rooster']],
    elephant: [['elephant-calf'], ['elephant'], ['elephant', 'elephant']],
    human: [['baby'], ['child'], ['🧑‍🤝‍🧑']]
  };
  const wheel = document.getElementById('cy-wheel'), cards = document.getElementById('cy-cards'), fb = document.getElementById('cy-fb'), host = document.getElementById('cy-animal');
  let a = 'chicken', placed = [], order = [];
  host.innerHTML = Object.keys(ANI).map(k => `<button type="button" data-v="${k}" aria-pressed="${k === a}">${STK(ANI[k][k === 'human' ? 0 : 2][0])}${T.cyAni[k]}</button>`).join('');
  host.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { a = b.dataset.v; host.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); }));
  document.getElementById('cy-reset').addEventListener('click', reset);
  const POS = [[50, 16], [84, 74], [16, 74]];
  const pics = (k, n) => `<span style="display:flex;justify-content:center;gap:2px">${ANI[a][n].map(e => `<span class="pic${ANI[a][n].length > 1 ? ' two' : ''}${n === 1 && a === 'elephant' ? ' small' : ''}">${STK(e)}</span>`).join('')}</span>`;
  function reset(){ placed = []; do { order = [0, 1, 2].sort(() => Math.random() - 0.5); } while (order.join() === '0,1,2'); fb.className = 's-fb info'; fb.innerHTML = T.s3start; render(); }
  function render(){
    const full = placed.length === 3;
    let svgs = '<svg viewBox="0 0 100 100" aria-hidden="true">';
    if (full) [[0, 1], [1, 2], [2, 0]].forEach(([p, q]) => {
      const [x1, y1] = POS[p], [x2, y2] = POS[q], mx = (x1 + x2) / 2 + (50 - (x1 + x2) / 2) * -0.25, my = (y1 + y2) / 2 + (55 - (y1 + y2) / 2) * -0.25;
      svgs += `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" stroke="#f9a8d4" stroke-width=".8" fill="none" stroke-dasharray="2 1.6"/>`;
    });
    svgs += '</svg>';
    let h = svgs;
    POS.forEach(([x, y], n) => {
      h += `<div class="st" style="left:${x}%;top:${y}%">${placed[n] !== undefined ? pics(a, n) + `<span>${T.cyStage[a][n]}</span>` : `<div class="dash">${n + 1}</div>`}</div>`;
    });
    if (full) [[0, 1], [1, 2], [2, 0]].forEach(([p, q], k) => { const [x1, y1] = POS[p], [x2, y2] = POS[q], mx = (x1 + x2) / 2, my = (y1 + y2) / 2; const f = p === 1 ? -0.6 : 0.5; h += `<span class="pr" style="left:${mx + (mx - 50) * f}%;top:${my + (my - 55) * f}%">${T.cyProc[a][k]}</span>`; });
    wheel.innerHTML = h;
    cards.innerHTML = order.map(n => `<button type="button" data-n="${n}" ${placed.includes(n) ? 'disabled' : ''}><span class="e" aria-hidden="true">${STK(ANI[a][n][0])}</span>${T.cyStage[a][n]}</button>`).join('');
    cards.querySelectorAll('button').forEach(b => b.addEventListener('click', () => put(+b.dataset.n)));
  }
  function put(n){
    const k = placed.length;
    if (n !== k) { fb.className = 's-fb bad'; fb.innerHTML = k === 0 ? T.startYoung : T.notNext(T.cyStage[a][placed[k - 1]]); return; }
    placed.push(n);
    if (placed.length === 3) { fb.className = 's-fb good'; fb.innerHTML = T.cyDone[a]; }
    else { fb.className = 's-fb good'; fb.innerHTML = T.cyOk(T.cyStage[a][n]); }
    render();
  }
  reset();
})();
