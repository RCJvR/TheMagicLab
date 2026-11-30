/* Explore 1: Fuel Lab */
(function(){
  // [sticker, input level needed (1 match, 2 hold longer, 3 hot fire), heat, light, time] out of 5
  const F = [['candle', 1, 1, 3, 4], ['paraffin-lamp', 1, 3, 4, 4], ['gas-cylinder', 1, 4, 1, 3], ['peanut', 2, 2, 2, 1], ['biscuit', 2, 1, 1, 1], ['firewood', 3, 4, 3, 4], ['coal', 3, 5, 2, 5]];
  const pick = document.getElementById('fl-pick'), svg = document.getElementById('fl-svg'), fb = document.getElementById('fl-fb'), table = document.getElementById('fl-table');
  const ins = document.querySelectorAll('#fl-in button');
  let cur = 0, lit = false, tried = 0;
  const rows = {};
  F.forEach(([k], i) => {
    const b = document.createElement('button'); b.type = 'button';
    b.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span>${T.fuel[k]}`;
    b.addEventListener('click', () => { cur = i; lit = false; tried = 0; fb.className = 's-fb info'; fb.innerHTML = T.picked(T.fuel[k]); ins.forEach(x => x.setAttribute('aria-pressed', 'false')); draw(); });
    pick.appendChild(b);
  });
  ins.forEach(b => b.addEventListener('click', () => {
    ins.forEach(x => x.setAttribute('aria-pressed', x === b));
    const [k, need, h, l, t] = F[cur], lv = +b.dataset.v;
    if (lv < need) { lit = false; fb.className = 's-fb bad'; fb.innerHTML = T.notLit[need]; }
    else {
      lit = true; fb.className = 's-fb good'; fb.innerHTML = T.burns[k] + (lv > need ? ' ' + T.tooMuch : '');
      rows[k] = { need, h, l, t }; drawTable();
    }
    draw();
  }));
  function bar(id, v){ document.getElementById(id).style.width = (v * 20) + '%'; }
  function draw(){
    const [k, need, h, l, t] = F[cur];
    pick.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === cur));
    bar('fl-heat', lit ? h : 0); bar('fl-light', lit ? l : 0); bar('fl-time', lit ? t : 0);
    let s = '<rect width="300" height="220" rx="12" fill="#14171d"/><rect x="60" y="176" width="180" height="20" rx="4" fill="#a8a29e"/><rect x="60" y="170" width="180" height="8" rx="3" fill="#d6c7a1"/>';
    s += SVGE(150, 128, k, 70);
    if (lit) {
      const size = 0.6 + h * 0.18, glow = l * 0.06;
      s += `<circle cx="150" cy="80" r="${40 + l * 10}" fill="#fde047" opacity="${glow}"/>`;
      s += `<g transform="translate(150 ${k === 'gas-cylinder' ? 70 : 82}) scale(${size})"><path d="M0 -40 Q22 -12 14 10 Q8 24 0 24 Q-8 24 -14 10 Q-22 -12 0 -40Z" fill="${k === 'gas-cylinder' ? '#60a5fa' : '#f97316'}"/><path d="M0 -18 Q10 -2 6 10 Q3 16 0 16 Q-3 16 -6 10 Q-10 -2 0 -18Z" fill="${k === 'gas-cylinder' ? '#bfdbfe' : '#fde047'}"/></g>`;
      if (k === 'firewood' || k === 'coal' || k === 'biscuit') s += '<path d="M140 30 q-8 -10 0 -20 q8 -10 0 -20 M162 34 q-8 -10 0 -20" stroke="#64748b" stroke-width="4" fill="none" opacity=".7"/>';
    }
    svg.innerHTML = s;
  }
  function drawTable(){
    const ks = Object.keys(rows);
    table.innerHTML = `<tr><th>${T.thFuel}</th><th>${T.thIn}</th><th>${T.thOut}</th></tr>` + ks.map(k => `<tr><td>${T.fuel[k]}</td><td>${T.inShort[rows[k].need]}</td><td>${T.outShort(rows[k])}</td></tr>`).join('');
  }
  fb.innerHTML = T.s1start; draw();
})();

/* Explore 2: Candle Jar */
(function(){
  const TIMES = [8, 16, 31];  // seconds until the flame goes out (illustrative: about double each time the jar doubles)
  const svg = document.getElementById('cj-svg'), fb = document.getElementById('cj-fb'), tEl = document.getElementById('cj-time'), log = document.getElementById('cj-log'), go = document.getElementById('cj-go');
  let size = 1, t = 0, timer = null, state = 'open';
  segOn(document.getElementById('cj-size'), v => { size = +v; reset(); });
  go.addEventListener('click', () => {
    if (state !== 'open') return;
    state = 'covered'; t = 0; fb.className = 's-fb info'; fb.innerHTML = T.covered;
    timer = setInterval(() => {
      t += 0.5; draw();
      if (t >= TIMES[size]) { clearInterval(timer); timer = null; state = 'out'; fb.className = 's-fb good'; fb.innerHTML = T.wentOut(T[['small', 'medium', 'large'][size]], TIMES[size]); log.innerHTML += `<div><b>${T[['small', 'medium', 'large'][size]]}:</b> ${TIMES[size]} s</div>`; draw(); }
    }, 125);
  });
  document.getElementById('cj-reset').addEventListener('click', reset);
  function reset(){ if (timer) clearInterval(timer); timer = null; state = 'open'; t = 0; fb.className = 's-fb info'; fb.innerHTML = T.s2start; draw(); }
  function draw(){
    tEl.textContent = `${t.toFixed(t % 1 ? 1 : 0)} s`;
    const W = [70, 96, 128][size], H = [90, 120, 158][size], left = 150 - W / 2, top = 200 - H;
    let s = '<rect width="300" height="240" rx="12" fill="#14171d"/><ellipse cx="150" cy="204" rx="80" ry="8" fill="#57534e"/>';
    s += '<rect x="140" y="160" width="20" height="40" rx="3" fill="#f5f5f4"/><path d="M150 160 v-8" stroke="#1f2937" stroke-width="2"/>';
    const left2 = state === 'out' ? 0 : state === 'covered' ? 1 - t / TIMES[size] : 1;
    if (left2 > 0) { const sc = 0.4 + left2 * 0.6; s += `<g transform="translate(150 146) scale(${sc})"><path d="M0 -22 Q12 -6 8 6 Q4 13 0 13 Q-4 13 -8 6 Q-12 -6 0 -22Z" fill="#f97316"/><path d="M0 -10 Q5 -2 3 5 Q1 8 0 8 Q-1 8 -3 5 Q-5 -2 0 -10Z" fill="#fde047"/></g>`; }
    else s += '<path d="M150 150 q-6 -10 0 -20 q6 -10 0 -20" stroke="#94a3b8" stroke-width="3" fill="none" opacity=".6"/>';
    if (state !== 'open') s += `<path d="M${left} 200 V${top + 10} Q${left} ${top} ${left + 10} ${top} H${left + W - 10} Q${left + W} ${top} ${left + W} ${top + 10} V200" fill="rgba(186,230,253,.10)" stroke="#bae6fd" stroke-width="3"/>`;
    else s += `<path d="M${left + 180} 200 V${top + 10} Q${left + 180} ${top} ${left + 190} ${top} H${left + W + 170} Q${left + W + 180} ${top} ${left + W + 180} ${top + 10} V200" fill="rgba(186,230,253,.06)" stroke="#bae6fd" stroke-width="2" stroke-dasharray="6 5" opacity=".5"/>`;
    if (state === 'covered') { const o2 = Math.max(0, 1 - t / TIMES[size]); for (let k = 0; k < Math.round(o2 * 12); k++) s += `<text x="${left + 10 + (k * 23) % (W - 20)}" y="${top + 22 + (k * 17) % (H - 70)}" font-size="9" font-weight="800" fill="#a7f3d0">O₂</text>`; }
    svg.innerHTML = s;
  }
  reset();
})();

/* Explore 3: What Would You Do? (fire safety) */
(function(){
  const SC = [['pot', 'cooking-pot'], ['clothes', 'person-standing'], ['smoke', 'cloud'], ['candle', 'flame-kindling'], ['matches', 'baby'], ['paraffin', 'lamp'], ['veld', 'trees']];
  const card = document.getElementById('fs-card'), opts = document.getElementById('fs-opts'), fb = document.getElementById('fs-fb'), prog = document.getElementById('fs-prog'), score = document.getElementById('fs-score'), next = document.getElementById('fs-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = SC.slice().sort(() => Math.random() - 0.5); i = 0; pts = 0; show(); }
  function show(){
    locked = false;
    if (i >= deck.length) { card.innerHTML = `<span>${T.end(pts, deck.length)}</span>`; opts.innerHTML = ''; next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.endTip; return; }
    const [k, icon] = deck[i], q = T.sc[k];
    card.innerHTML = `<div class="ic"><i data-lucide="${icon}"></i></div><span>${q.q}</span>`;
    opts.innerHTML = q.o.map((o, n) => [o, n]).sort(() => Math.random() - 0.5).map(([o, n]) => `<button type="button" data-n="${n}">${o}</button>`).join('');
    opts.querySelectorAll('button').forEach(b => b.addEventListener('click', () => choose(b)));
    lucide.createIcons();
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    fb.className = 's-fb info'; fb.innerHTML = T.ask;
  }
  function choose(b){
    if (locked) return; locked = true;
    const q = T.sc[deck[i][0]], ok = b.dataset.n === '0'; if (ok) pts++;
    opts.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.n === '0') x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = (ok ? `<b>${T.right}</b> ` : `<b>${T.notQuite}</b> `) + q.why;
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();
