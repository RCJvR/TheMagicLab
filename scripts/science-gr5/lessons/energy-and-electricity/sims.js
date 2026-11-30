/* Explore 1: Circuit Builder */
(function(){
  // loop corners: cell on the left side, bulb on top, switch on the right; three wire gaps
  const GAPS = [['g1', 'M60 60 L140 60'], ['g2', 'M260 140 L260 200'], ['g3', 'M180 210 L90 210']];
  const svg = document.getElementById('ck-svg'), fb = document.getElementById('ck-fb'), tag = document.getElementById('ck-tag');
  let wires = {}, closed = false, cells = 1, tick = 0, timer = null;
  segOn(document.getElementById('ck-cells'), v => { cells = +v; update(); });
  document.getElementById('ck-switch').addEventListener('click', () => { closed = !closed; update(); });
  document.getElementById('ck-reset').addEventListener('click', () => { wires = {}; closed = false; update(); });
  svg.addEventListener('click', e => {
    const g = e.target.closest('[data-gap]'); if (g) { wires[g.dataset.gap] = !wires[g.dataset.gap]; update(); return; }
    if (e.target.closest('[data-sw]')) { closed = !closed; update(); }
  });
  const on = () => GAPS.every(([id]) => wires[id]) && closed && cells > 0;
  function update(){
    const n = GAPS.filter(([id]) => wires[id]).length;
    tag.textContent = T.gapsLeft(3 - n);
    if (n < 3) { fb.className = 's-fb info'; fb.innerHTML = n === 0 ? T.s1start : T.gaps(3 - n); }
    else if (!closed) { fb.className = 's-fb info'; fb.innerHTML = T.swOpen; }
    else if (cells === 0) { fb.className = 's-fb bad'; fb.innerHTML = T.flatMsg; }
    else { fb.className = 's-fb good'; fb.innerHTML = cells === 2 ? T.bright : T.lit; }
    if (on() && !timer) timer = setInterval(() => { tick = (tick + 1) % 40; draw(); }, 80);
    if (!on() && timer) { clearInterval(timer); timer = null; }
    draw();
  }
  function draw(){
    const lit = on();
    let s = '<rect width="320" height="260" rx="12" fill="#14171d"/>';
    // fixed wire pieces
    const fixed = 'M60 110 L60 60 M140 60 L150 60 M190 60 L260 60 L260 100 M260 200 L260 210 L180 210 M90 210 L60 210 L60 160';
    s += `<path d="${fixed}" stroke="#ef4444" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    GAPS.forEach(([id, d]) => {
      s += wires[id] ? `<path d="${d}" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>` : `<path d="${d}" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>`;
      s += `<path data-gap="${id}" d="${d}" stroke="transparent" stroke-width="26" stroke-linecap="round"/>`;
    });
    // cell(s)
    const cy = cells === 2 ? [96, 128] : [116];
    cy.forEach(y => { s += `<rect x="44" y="${y - 4}" width="32" height="34" rx="5" fill="${cells === 0 ? '#57534e' : '#16a34a'}" stroke="#e2e8f0" stroke-width="2"/><rect x="54" y="${y - 10}" width="12" height="6" rx="2" fill="#e2e8f0"/><text x="60" y="${y + 18}" font-size="14" font-weight="900" fill="#fff" text-anchor="middle">+</text>`; });
    if (cells === 2) s += '<path d="M60 130 L60 124" stroke="#ef4444" stroke-width="5"/>';
    s += `<text x="20" y="${cells === 2 ? 180 : 168}" font-size="12" font-weight="800" fill="#e2e8f0">${T.lab.cell}</text>`;
    // bulb
    const bright = lit ? (cells === 2 ? 1 : 0.6) : 0;
    if (lit) s += `<circle cx="170" cy="46" r="${30 + bright * 18}" fill="#fde047" opacity="${0.18 + bright * 0.2}"/>`;
    s += `<circle cx="170" cy="46" r="18" fill="${lit ? '#fde047' : 'rgba(255,255,255,.12)'}" stroke="#e2e8f0" stroke-width="2"/><path d="M162 50 Q166 38 170 50 Q174 38 178 50" stroke="${lit ? '#b45309' : '#94a3b8'}" stroke-width="2" fill="none"/><rect x="160" y="62" width="20" height="10" rx="2" fill="#94a3b8"/><path d="M150 60 L160 66 M190 60 L180 66" stroke="#ef4444" stroke-width="4"/>`;
    s += `<text x="170" y="98" font-size="12" font-weight="800" fill="#e2e8f0" text-anchor="middle">${T.lab.bulb}</text>`;
    // switch
    s += `<g data-sw="1"><rect x="240" y="96" width="44" height="50" fill="transparent"/><circle cx="260" cy="102" r="4" fill="#e2e8f0"/><circle cx="260" cy="140" r="4" fill="#e2e8f0"/><path d="M260 102 L${closed ? 260 : 282} ${closed ? 140 : 128}" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/></g>`;
    s += `<text x="272" y="176" font-size="12" font-weight="800" fill="#e2e8f0">${T.lab.sw}</text>`;
    // moving dots show the flow around the loop
    if (lit) {
      const P = [[60, 110], [60, 60], [260, 60], [260, 210], [60, 210], [60, 110]];
      const segLen = P.slice(1).map((p, k) => Math.hypot(p[0] - P[k][0], p[1] - P[k][1])), total = segLen.reduce((a, b) => a + b, 0);
      for (let d = (tick / 40) * 60; d < total; d += 60) {
        let r = d, k = 0; while (r > segLen[k]) { r -= segLen[k]; k++; }
        const t = r / segLen[k], x = P[k][0] + (P[k + 1][0] - P[k][0]) * t, y = P[k][1] + (P[k + 1][1] - P[k][1]) * t;
        s += `<circle cx="${x}" cy="${y}" r="3.5" fill="#fde047"/>`;
      }
    }
    svg.innerHTML = s;
  }
  update();
})();

/* Explore 2: Power Journey */
(function(){
  // stops along the path from the power station to the kettle
  const STOPS = [[46, 120], [118, 96], [196, 96], [274, 120], [340, 150], [404, 150], [450, 150], [494, 150]];
  const svg = document.getElementById('pj-svg'), fb = document.getElementById('pj-fb'), tag = document.getElementById('pj-tag');
  let i = 0;
  document.getElementById('pj-next').addEventListener('click', () => { i = (i + 1) % (STOPS.length + 1); draw(); });
  document.getElementById('pj-back').addEventListener('click', () => { i = (i + STOPS.length) % (STOPS.length + 1); draw(); });
  function draw(){
    const done = i === STOPS.length;
    let s = '<rect width="520" height="240" rx="12" fill="#14171d"/><rect y="186" width="520" height="54" fill="#2a2620"/>';
    // power station
    s += '<rect x="18" y="110" width="58" height="76" fill="#57534e"/><rect x="28" y="70" width="14" height="40" fill="#78716c"/><rect x="50" y="80" width="14" height="30" fill="#78716c"/><path d="M35 66 q-6 -12 4 -22 q10 -10 2 -22" stroke="#94a3b8" stroke-width="5" fill="none" opacity=".6"/><rect x="2" y="168" width="22" height="18" fill="#1f2937"/>';
    // pylons and lines
    [118, 196].forEach(x => { s += `<path d="M${x - 14} 186 L${x} 70 L${x + 14} 186 M${x - 10} 150 L${x + 10} 150 M${x - 6} 116 L${x + 6} 116 M${x - 22} 84 L${x + 22} 84" stroke="#cbd5e1" stroke-width="2.5" fill="none"/>`; });
    s += '<path d="M76 112 Q97 92 96 84 M140 84 Q157 96 174 84 M218 84 Q240 100 262 120" stroke="#fbbf24" stroke-width="2.5" fill="none"/>';
    // substation
    s += '<rect x="250" y="120" width="50" height="66" fill="#334155" stroke="#94a3b8" stroke-width="2"/><path d="M262 132 l8 16 h-8 l8 16" stroke="#fde047" stroke-width="3" fill="none"/>';
    // street line and house
    s += '<path d="M300 140 L340 140 L340 150 L384 150" stroke="#fbbf24" stroke-width="2.5" fill="none"/><path d="M384 186 V120 L440 90 L496 120 V186Z" fill="#7c5a3c"/><rect x="392" y="140" width="22" height="22" rx="3" fill="#e2e8f0"/><rect x="440" y="150" width="14" height="18" rx="2" fill="#f8fafc"/><rect x="470" y="140" width="22" height="30" rx="4" fill="#94a3b8"/><path d="M414 150 L440 156 M454 160 L470 156" stroke="#fbbf24" stroke-width="2.5"/>';
    // return path back to the power station
    s += `<path d="M496 182 L496 206 L10 206 L10 170" stroke="${done ? '#60a5fa' : 'rgba(96,165,250,.35)'}" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/>`;
    // highlight the current stop
    if (!done) { const [x, y] = STOPS[i]; s += `<circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#fde047" stroke-width="3"/>`; for (let k = 0; k <= i; k++) { const [px, py] = STOPS[k]; s += `<circle cx="${px}" cy="${py - 30}" r="5" fill="#fde047"/>`; } }
    T.stopLabels.forEach((l, k) => { const [x] = STOPS[k]; s += `<text x="${x}" y="228" font-size="10.5" font-weight="800" fill="${k === i ? '#fde047' : '#cbd5e1'}" text-anchor="middle">${l}</text>`; });
    svg.innerHTML = s;
    tag.textContent = done ? T.loopTag : `${i + 1} / ${STOPS.length}`;
    fb.className = 's-fb ' + (done ? 'good' : 'info');
    fb.innerHTML = done ? T.loop : T.stops[i];
  }
  draw();
})();

/* Explore 3: Safe or Dangerous? */
(function(){
  const ALL = [['wet', 'droplets', 'danger'], ['adapter', 'plug-zap', 'danger'], ['kite', 'wind', 'danger'], ['cord', 'unplug', 'danger'], ['pylon', 'utility-pole', 'danger'], ['illegal', 'cable', 'danger'], ['bath', 'bath', 'danger'],
    ['switchoff', 'power-off', 'safe'], ['covers', 'baby', 'safe'], ['plugpull', 'plug', 'safe'], ['storm', 'cloud-lightning', 'safe'], ['report', 'phone', 'safe']];
  const card = document.getElementById('sf-card'), bins = document.querySelectorAll('#sf-bins .bin'), fb = document.getElementById('sf-fb'), prog = document.getElementById('sf-prog'), score = document.getElementById('sf-score'), next = document.getElementById('sf-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = ALL.slice().sort(() => Math.random() - 0.5).slice(0, 10); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<span>${T.end(pts, deck.length)}</span>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.endTip; return; }
    const [k, icon] = deck[i];
    card.innerHTML = `<div class="ic"><i data-lucide="${icon}"></i></div><span>${T.card[k]}</span>`;
    lucide.createIcons();
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    fb.className = 's-fb info'; fb.innerHTML = T.ask;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true;
    const [k, , v] = deck[i], ok = b.dataset.v === v; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === v) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.why[k]}`;
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();
