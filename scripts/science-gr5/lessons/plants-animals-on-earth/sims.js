/* Explore 1: Plant Count (a square of veld with four kinds of plants) */
(function(){
  const COL = ['#84cc16', '#22c55e', '#f8fafc', '#a3a635'];
  function shape(t){
    if (t === 0) return '<path d="M-8 10 Q-9 -2 -13 -13 M-3 10 Q-3 -4 -4 -17 M2 10 Q3 -3 6 -16 M7 10 Q9 0 14 -9" stroke="#a3e635" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (t === 1) return '<path d="M0 12 V2" stroke="#15803d" stroke-width="2.5"/>' + [-90, 30, 150].map(a => { const r = a * Math.PI / 180; return `<circle cx="${(Math.cos(r) * 7).toFixed(1)}" cy="${(Math.sin(r) * 7 - 2).toFixed(1)}" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.2"/>`; }).join('');
    if (t === 2) return '<path d="M0 14 V2 M0 9 Q-7 6 -9 9 M0 9 Q7 6 9 9" stroke="#16a34a" stroke-width="2.5" fill="none"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="0" cy="-8" rx="2.6" ry="5.5" fill="#f8fafc" transform="rotate(${a} 0 -2)"/>`).join('') + '<circle cx="0" cy="-2" r="3.6" fill="#facc15"/>';
    return '<path d="M0 -15 L4 -6 L13 -9 L8 -1 L15 5 L5 5 L3 14 L-2 6 L-11 11 L-8 2 L-15 -3 L-6 -5 Z" fill="#65a30d" stroke="#365314" stroke-width="1.2"/><circle cx="0" cy="-1" r="4" fill="#c084fc"/>';
  }
  const icon = t => `<svg class="chip-ic" viewBox="-17 -19 34 34" aria-hidden="true">${shape(t)}</svg>`;
  const svg = document.getElementById('pc-svg'), chips = document.getElementById('pc-type'), tally = document.getElementById('pc-tally'), fb = document.getElementById('pc-fb');
  let plants = [], sel = 0, found = [0, 0, 0, 0], tot = [0, 0, 0, 0], done = false;
  T.ptypes.forEach((n, t) => {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = icon(t) + n;
    b.addEventListener('click', () => { sel = t; paintChips(); fb.className = 's-fb info'; fb.innerHTML = T.s1find(n, T.plook[t]); });
    chips.appendChild(b);
  });
  function paintChips(){ chips.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === sel)); }
  function newSquare(){
    plants = []; found = [0, 0, 0, 0]; tot = [0, 0, 0, 0]; done = false;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
      if (Math.random() < 0.22) continue;
      const t = Math.floor(Math.random() * 4);
      plants.push({ x: 30 + c * 48 + (Math.random() - 0.5) * 20, y: 32 + r * 47 + (Math.random() - 0.5) * 18, t, f: false });
      tot[t]++;
    }
    if (tot.some(n => n === 0)) return newSquare();
    fb.className = 's-fb info'; fb.innerHTML = T.s1start; draw();
  }
  function draw(){
    let s = '<rect width="300" height="300" fill="#2f4a1f"/>';
    for (let i = 0; i < 60; i++) { const x = (i * 97) % 300, y = (i * 53) % 300; s += `<circle cx="${x}" cy="${y}" r="1.6" fill="#4d6b2c"/>`; }
    s += '<rect x="4" y="4" width="292" height="292" fill="none" stroke="#e7c58a" stroke-width="3" stroke-dasharray="10 5"/>';
    [[4, 4], [296, 4], [4, 296], [296, 296]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="5" fill="#b45309"/>`; });
    plants.forEach((p, i) => {
      s += `<g data-i="${i}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><circle r="19" fill="transparent"/>${shape(p.t)}`;
      if (p.f) s += '<circle r="18" fill="none" stroke="#fde047" stroke-width="2.5"/>';
      s += '</g>';
    });
    svg.innerHTML = s;
    tally.innerHTML = T.ptypes.map((n, t) => `<div>${icon(t)}<span>${n}</span><b>${found[t]}</b></div>`).join('');
    paintChips();
  }
  svg.addEventListener('click', e => {
    const g = e.target.closest('[data-i]'); if (!g || done) return;
    const p = plants[+g.dataset.i]; if (p.f) return;
    if (p.t !== sel) { fb.className = 's-fb bad'; fb.innerHTML = T.s1wrong(T.ptypes[sel], T.plook[sel]); return; }
    p.f = true; found[sel]++;
    fb.className = 's-fb good';
    fb.innerHTML = found[sel] === tot[sel] ? T.s1allOf(tot[sel], T.ptypes[sel]) : T.s1got(found[sel], T.ptypes[sel]);
    if (found.every((n, t) => n === tot[t])) {
      done = true;
      const top = Math.max(...tot), most = T.ptypes.filter((n, t) => tot[t] === top).map(n => n.toLowerCase());
      fb.innerHTML = T.s1done(plants.length, most.length > 1 ? most.slice(0, -1).join(', ') + T.and + most[most.length - 1] : most[0]);
    }
    draw();
  });
  document.getElementById('pc-new').addEventListener('click', newSquare);
  newSquare();
})();

/* Explore 2: Bushveld Web (who depends on whom) */
(function(){
  const N = { sun: [46, 42], water: [40, 178], flower: [146, 46], bee: [250, 40], tree: [348, 78], bird: [250, 140], grass: [130, 170], giraffe: [356, 200], zebra: [214, 230], lion: [88, 268], beetle: [306, 278] };
  const STKN = { sun: '☀️', water: 'water', flower: 'sunflower', bee: 'bee', tree: 'thorn-tree', bird: 'weaver-bird', grass: 'grass', giraffe: 'giraffe', zebra: 'zebra', lion: 'lion', beetle: 'dung-beetle' };
  // [who, depends on]
  const E = [['grass', 'sun'], ['grass', 'water'], ['tree', 'sun'], ['tree', 'water'], ['flower', 'sun'], ['flower', 'bee'], ['bee', 'flower'],
    ['zebra', 'grass'], ['zebra', 'water'], ['giraffe', 'tree'], ['giraffe', 'water'], ['lion', 'zebra'], ['lion', 'water'],
    ['bird', 'tree'], ['bird', 'grass'], ['beetle', 'zebra'], ['grass', 'beetle']];
  const svg = document.getElementById('wb-svg'), fb = document.getElementById('wb-fb'), tag = document.getElementById('wb-tag');
  let sel = null, gone = false;
  function draw(){
    let s = '<rect width="400" height="330" rx="10" fill="#3b3a1e"/><rect y="150" width="400" height="180" fill="#4a4a22"/>';
    E.forEach(([a, b]) => {
      const [x1, y1] = N[a], [x2, y2] = N[b];
      let col = 'rgba(255,255,255,.14)', w = 2;
      if (sel && a === sel) { col = gone ? 'rgba(255,255,255,.14)' : '#93c5fd'; w = 3.5; }
      if (sel && b === sel) { col = gone ? '#fb7185' : '#fde047'; w = 3.5; }
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${gone && b === sel ? ' stroke-dasharray="6 5"' : ''}/>`;
    });
    Object.keys(N).forEach(k => {
      const [x, y] = N[k], on = k === sel, hurt = gone && sel && E.some(([a, b]) => a === k && b === sel);
      const off = gone && on;
      s += `<g data-n="${k}" opacity="${off ? 0.35 : 1}"><circle cx="${x}" cy="${y}" r="27" fill="#1a1d14" stroke="${hurt ? '#fb7185' : on ? '#fde047' : 'rgba(255,255,255,.35)'}" stroke-width="${on || hurt ? 3.5 : 1.5}"/>`;
      s += k === 'sun' ? `<circle cx="${x}" cy="${y}" r="13" fill="#facc15"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<line x1="${x + Math.cos(a) * 16}" y1="${y + Math.sin(a) * 16}" x2="${x + Math.cos(a) * 21}" y2="${y + Math.sin(a) * 21}" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>`; }).join('') : SVGE(x, y, STKN[k], 32);
      s += `<text x="${x}" y="${y + 40}" font-size="12" font-weight="800" fill="#f1f5f9" text-anchor="middle" paint-order="stroke" stroke="#1a1d14" stroke-width="3">${T.nodes[k]}</text>`;
      if (off) s += `<path d="M${x - 14} ${y - 14} L${x + 14} ${y + 14} M${x + 14} ${y - 14} L${x - 14} ${y + 14}" stroke="#fb7185" stroke-width="4" stroke-linecap="round"/>`;
      s += '</g>';
    });
    svg.innerHTML = s;
    document.getElementById('wb-gone').disabled = !sel || gone || sel === 'sun' || sel === 'water';
    document.getElementById('wb-back').disabled = !gone;
  }
  const say = (a, b) => `<b>${T.nodes[a]}</b> ${T.e[a + '>' + b].n}`;
  function explain(){
    if (!sel) { fb.className = 's-fb info'; fb.innerHTML = T.s2start; tag.textContent = ''; return; }
    const needs = E.filter(([a]) => a === sel), by = E.filter(([, b]) => b === sel);
    tag.textContent = T.nodes[sel];
    if (gone) {
      fb.className = 's-fb bad';
      fb.innerHTML = `<b>${T.goneHead(T.nodes[sel])}</b><ul style="margin:6px 0 0 20px">${by.map(([a, b]) => `<li><b>${T.nodes[a]}</b> ${T.e[a + '>' + b].l}</li>`).join('')}</ul>`;
      return;
    }
    fb.className = 's-fb info';
    fb.innerHTML = `<div class="web-cols"><div><h4>${T.needsHead(T.nodes[sel])}</h4>${needs.length ? '<ul>' + needs.map(([a, b]) => `<li>${say(a, b)}</li>`).join('') + '</ul>' : T.nothing}</div>` +
      `<div><h4>${T.neededHead(T.nodes[sel])}</h4>${by.length ? '<ul>' + by.map(([a, b]) => `<li>${say(a, b)}</li>`).join('') + '</ul>' : T.nobody}</div></div>`;
  }
  svg.addEventListener('click', e => { const g = e.target.closest('[data-n]'); if (!g) return; sel = g.dataset.n; gone = false; draw(); explain(); });
  document.getElementById('wb-gone').addEventListener('click', () => { gone = true; draw(); explain(); });
  document.getElementById('wb-back').addEventListener('click', () => { gone = false; draw(); explain(); });
  draw(); explain();
})();

/* Explore 3: Bones or No Bones? */
(function(){
  // [sticker, group]  groups: soft, hard | fish, frog, reptile, bird, mammal
  const ALL = [['earthworm', 'soft'], ['octopus', 'soft'], ['millipede', 'hard'], ['spider', 'hard'], ['scorpion', 'hard'], ['crab', 'hard'], ['ant', 'hard'], ['snail', 'hard'], ['grasshopper', 'hard'], ['dung-beetle', 'hard'],
    ['fish', 'fish'], ['shark', 'fish'], ['frog', 'frog'], ['snake', 'reptile'], ['crocodile', 'reptile'], ['tortoise', 'reptile'], ['chameleon', 'reptile'],
    ['penguin', 'bird'], ['fish-eagle', 'bird'], ['sparrow', 'bird'], ['elephant', 'mammal'], ['meerkat', 'mammal'], ['dolphin', 'mammal'], ['bat', 'mammal'], ['seal', 'mammal'], ['springbok', 'mammal']];
  const VERT = ['fish', 'frog', 'reptile', 'bird', 'mammal'];
  const card = document.getElementById('bs-card'), bins = document.getElementById('bs-bins'), q = document.getElementById('bs-q'), fb = document.getElementById('bs-fb'), prog = document.getElementById('bs-prog'), score = document.getElementById('bs-score'), next = document.getElementById('bs-next');
  let deck = [], i = 0, step = 1, pts = 0, max = 0, locked = false;
  function shuffle(a){ for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
  function start(){ deck = shuffle(ALL.slice()).slice(0, 10); i = 0; pts = 0; max = 0; show(); }
  function show(){
    step = 1; locked = false;
    if (i >= deck.length) {
      card.innerHTML = `<div class="end-card">${STK('bone')}<span>${T.s3end(pts, max)}</span></div>`;
      bins.innerHTML = ''; q.textContent = ''; next.textContent = T.again; next.disabled = false;
      fb.className = 's-fb info'; fb.innerHTML = T.s3endTip; prog.style.width = '100%'; score.textContent = `${pts} / ${max}`;
      return;
    }
    const [k] = deck[i];
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span><span class="n">${T.animals[k]}</span>`;
    prog.style.width = (i / deck.length * 100) + '%';
    next.textContent = T.next; next.disabled = true;
    fb.className = 's-fb info'; fb.innerHTML = T.s3ask;
    score.textContent = `${pts} / ${max}`;
    setBins(1);
  }
  function setBins(st){
    step = st; locked = false;
    const vert = VERT.includes(deck[i][1]);
    let opts;
    if (st === 1) { q.textContent = T.q1; opts = [['v', T.vert, 'k-green'], ['i', T.invert, 'k-blue']]; bins.className = 'bins two'; }
    else if (vert) { q.textContent = T.q2v; opts = VERT.map((g, n) => [g, T.groups[g], ['k-blue', 'k-green', 'k-yellow', 'k-pink', 'k-green'][n]]); bins.className = 'bins five'; }
    else { q.textContent = T.q2i; opts = [['soft', T.groups.soft, 'k-pink'], ['hard', T.groups.hard, 'k-yellow']]; bins.className = 'bins two'; }
    bins.innerHTML = opts.map(([v, n, c]) => `<button class="bin ${c}" type="button" data-v="${v}">${n}</button>`).join('');
  }
  bins.addEventListener('click', e => {
    const b = e.target.closest('.bin'); if (!b || locked) return;
    const [k, g] = deck[i], vert = VERT.includes(g), name = T.animals[k];
    const right = step === 1 ? (vert ? 'v' : 'i') : g;
    const ok = b.dataset.v === right; max++; if (ok) pts++;
    locked = true;
    bins.querySelectorAll('.bin').forEach(x => { x.disabled = true; if (x.dataset.v === right) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    score.textContent = `${pts} / ${max}`;
    if (step === 1) {
      fb.className = 's-fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = (ok ? `<b>${T.right}</b> ` : `<b>${T.notQuite}</b> `) + (vert ? T.isVert(name) : T.isInvert(name));
      setTimeout(() => setBins(2), 1100);
    } else {
      fb.className = 's-fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = (ok ? `<b>${T.right}</b> ` : `<b>${T.notQuite}</b> `) + (T.why[k] || T.groupWhy[g](name));
      next.disabled = false;
    }
  });
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();
