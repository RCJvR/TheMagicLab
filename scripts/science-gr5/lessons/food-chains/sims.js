/* Explore 1: Plant Food Factory */
(function(){
  const svg = document.getElementById('pf-svg'), fb = document.getElementById('pf-fb'), dayEl = document.getElementById('pf-day'), lvEl = document.getElementById('pf-leaves');
  const has = { sun: true, water: true, air: true };
  let day = 0, leaves = 2, health = 1, bubbles = false;
  document.querySelectorAll('#pf-needs button').forEach(b => b.addEventListener('click', () => {
    has[b.dataset.v] = !has[b.dataset.v]; b.setAttribute('aria-pressed', has[b.dataset.v]); draw();
    fb.className = 's-fb info'; fb.innerHTML = T.toggled(T['n' + b.dataset.v[0].toUpperCase() + b.dataset.v.slice(1)], has[b.dataset.v]);
  }));
  document.getElementById('pf-next').addEventListener('click', () => {
    day++;
    const miss = Object.keys(has).filter(k => !has[k]);
    if (!miss.length) { if (health < 1) health = Math.min(1, health + 0.4); else leaves = Math.min(14, leaves + 2); bubbles = true; fb.className = 's-fb good'; fb.innerHTML = T.grow(leaves); }
    else { health = Math.max(0.15, health - 0.3); bubbles = false; fb.className = 's-fb bad'; fb.innerHTML = T.cant(miss.map(k => T.missWhy[k]).join(' ')); }
    draw();
  });
  document.getElementById('pf-reset').addEventListener('click', () => { day = 0; leaves = 2; health = 1; bubbles = false; Object.keys(has).forEach(k => has[k] = true); document.querySelectorAll('#pf-needs button').forEach(b => b.setAttribute('aria-pressed', 'true')); fb.className = 's-fb info'; fb.innerHTML = T.s1start; draw(); });
  function draw(){
    dayEl.textContent = day; lvEl.textContent = leaves;
    const green = health > 0.7 ? '#22c55e' : health > 0.4 ? '#84cc16' : '#a16207';
    let s = `<rect width="300" height="280" rx="12" fill="${has.sun ? '#1e3a5f' : '#0b1220'}"/>`;
    if (has.sun) s += '<circle cx="250" cy="44" r="22" fill="#facc15"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<line x1="${250 + Math.cos(a) * 27}" y1="${44 + Math.sin(a) * 27}" x2="${250 + Math.cos(a) * 35}" y2="${44 + Math.sin(a) * 35}" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>`; }).join('') + '<path d="M228 66 L176 120 M240 72 L196 130" stroke="#fde047" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>';
    else s += '<circle cx="250" cy="44" r="16" fill="#e2e8f0" opacity=".25"/>';
    if (has.air) s += `<text x="24" y="70" font-size="13" font-weight="800" fill="#cbd5e1">CO₂</text><path d="M58 66 L104 96" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 4"/>`;
    // soil
    s += `<rect y="222" width="300" height="58" fill="${has.water ? '#5b3a1e' : '#a87c4f'}"/>`;
    if (has.water) s += [40, 90, 210, 260].map(x => `<circle cx="${x}" cy="${248 + (x % 3) * 6}" r="4" fill="#60a5fa"/>`).join('') + '<path d="M150 262 L150 236" stroke="#60a5fa" stroke-width="3" stroke-dasharray="4 4"/>';
    else s += [60, 130, 200, 250].map(x => `<path d="M${x} 230 l8 12 l-6 10" stroke="#5b3a1e" stroke-width="2" fill="none"/>`).join('');
    // roots, stem, leaves
    s += '<path d="M150 222 Q140 240 128 258 M150 222 Q160 244 176 256 M150 222 L150 262" stroke="#d6b88a" stroke-width="2.5" fill="none"/>';
    const h = 40 + leaves * 9, droop = (1 - health) * 40;
    s += `<path d="M150 222 Q${150 + droop / 3} ${222 - h / 2} ${150 + droop} ${222 - h}" stroke="${green}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    for (let i = 0; i < leaves; i++) {
      const t = (i + 1) / (leaves + 1), y = 222 - h * t, x = 150 + droop * t * t, side = i % 2 ? 1 : -1, ang = side * (40 + droop) ;
      s += `<ellipse cx="${x + side * 16}" cy="${y}" rx="16" ry="7" fill="${green}" transform="rotate(${ang} ${x} ${y})"/>`;
    }
    if (bubbles) s += [0, 1, 2].map(i => `<circle cx="${110 + i * 40}" cy="${222 - h - 10 - i * 8}" r="9" fill="none" stroke="#a7f3d0" stroke-width="2"/><text x="${110 + i * 40}" y="${222 - h - 6 - i * 8}" font-size="10" font-weight="800" fill="#a7f3d0" text-anchor="middle">O₂</text>`).join('');
    svg.innerHTML = s;
  }
  fb.innerHTML = T.s1start; draw();
})();

/* Explore 2: Who Eats What? */
(function(){
  const ALL = [['zebra', 'h'], ['giraffe', 'h'], ['springbok', 'h'], ['elephant', 'h'], ['rabbit', 'h'], ['grasshopper', 'h'], ['cow', 'h'],
    ['lion', 'c'], ['shark', 'c'], ['fish-eagle', 'c'], ['owl', 'c'], ['snake', 'c'], ['chameleon', 'c'], ['crocodile', 'c'],
    ['baboon', 'o'], ['chicken', 'o'], ['child', 'o'], ['mouse', 'o']];
  const card = document.getElementById('wd-card'), bins = document.querySelectorAll('#wd-bins .bin'), fb = document.getElementById('wd-fb'), prog = document.getElementById('wd-prog'), score = document.getElementById('wd-score'), next = document.getElementById('wd-next');
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = ALL.slice().sort(() => Math.random() - 0.5).slice(0, 10); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('lion')}<span>${T.end(pts, deck.length)}</span></div>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.endTip; return; }
    const [k] = deck[i];
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span><span class="n">${T.ani[k]}</span>`;
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    fb.className = 's-fb info'; fb.innerHTML = T.ask;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true;
    const [k, d] = deck[i], ok = b.dataset.v === d; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === d) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.eats[k]}`;
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 3: Chain Builder */
(function(){
  const CHAINS = [['grass', 'grasshopper', 'frog', 'snake'], ['grass', 'zebra', 'lion'], ['mealie', 'mouse', 'owl'], ['tree', 'caterpillar', 'sparrow', 'snake'], ['thorn-tree', 'giraffe', 'lion'], ['grass', 'rabbit', 'snake', 'owl']];
  const chainEl = document.getElementById('fc-chain'), cards = document.getElementById('fc-cards'), fb = document.getElementById('fc-fb'), score = document.getElementById('fc-score');
  let order = -1, chain = [], picked = [], done = 0, solved = false, shuffled = [];
  function newChain(){
    let n; do { n = Math.floor(Math.random() * CHAINS.length); } while (n === order && CHAINS.length > 1);
    order = n; chain = CHAINS[n]; picked = []; solved = false;
    do { shuffled = chain.slice().sort(() => Math.random() - 0.5); } while (shuffled.join() === chain.join());
    render();
    fb.className = 's-fb info'; fb.innerHTML = T.s3start(chain.length);
  }
  function render(){
    chainEl.innerHTML = chain.map((_, k) => {
      const v = picked[k];
      const slot = v ? `<div class="slot full">${STK(v)}<span>${T.org[v]}</span>${solved ? `<small>${k === 0 ? T.producer : T.consumer}</small>` : ''}</div>` : `<div class="slot">${k + 1}</div>`;
      return (k ? `<span class="arr${solved ? ' flow' : ''}" style="animation-delay:${k * 0.25}s">→</span>` : '') + slot;
    }).join('');
    cards.innerHTML = shuffled.map(v => `<button type="button" data-v="${v}" ${picked.includes(v) || solved ? 'disabled' : ''}><span class="e" aria-hidden="true">${STK(v)}</span>${T.org[v]}</button>`).join('');
    cards.querySelectorAll('button').forEach(b => b.addEventListener('click', () => place(b.dataset.v)));
    score.textContent = T.solved(done);
  }
  function place(v){
    const k = picked.length;
    if (chain[k] !== v) {
      fb.className = 's-fb bad';
      fb.innerHTML = k === 0 ? T.startPlant : T.wrongNext(T.org[picked[k - 1]], T.org[v]);
      return;
    }
    picked.push(v);
    if (picked.length === chain.length) {
      solved = true; done++;
      fb.className = 's-fb good';
      fb.innerHTML = T.done(chain.map(x => T.org[x].toLowerCase()).join(' → '), T.org[chain[0]].toLowerCase(), T.org[chain[chain.length - 1]].toLowerCase());
    } else { fb.className = 's-fb good'; fb.innerHTML = k === 0 ? T.firstOk(T.org[v]) : T.eatsOk(T.org[picked[k - 1]], T.org[v]); }
    render();
  }
  document.getElementById('fc-undo').addEventListener('click', () => { if (solved || !picked.length) return; picked.pop(); render(); fb.className = 's-fb info'; fb.innerHTML = T.undone; });
  document.getElementById('fc-new').addEventListener('click', newChain);
  newChain();
})();
