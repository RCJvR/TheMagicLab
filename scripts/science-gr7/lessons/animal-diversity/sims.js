/* Explore 1: Backbone or No Backbone? */
(function(){
  const V = ['snake', 'dolphin', 'tortoise', 'frog', 'bat', 'fish'];
  G7.sort('bb-box', { deck: Object.keys(T.bbI).map(k => ({ p: k, n: T.bbI[k][0], w: T.bbI[k][1], k: V.includes(k) ? 'v' : 'i' })), bins: T.bbBins, n: 10, ask: T.bbAsk, end: T.bbEnd, tip: T.bbTip }, T);
})();

/* Explore 2: Class Detective (3 points after one clue, 2 after two, 1 after three) */
(function(){
  const $ = i => document.getElementById(i), clues = $('cd-clues'), bins = $('cd-bins'), more = $('cd-more'), next = $('cd-next'), fb = $('cd-fb');
  bins.innerHTML = T.cdB.map(b => `<button class="bin k-${b[2]}" type="button" data-v="${b[0]}">${b[1]}</button>`).join('');
  const bs = [...bins.children], say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  let deck, i, n, pts, done;
  const start = () => { deck = G7.mix(T.cdC); i = 0; pts = 0; load(); };
  function load(){ n = 1; done = false; bs.forEach(b => b.classList.remove('right', 'wrong')); draw(); if (i < deck.length) say('info', T.cdAsk); }
  function draw(){
    const over = i >= deck.length, c = deck[i];
    $('cd-prog').style.width = (i / deck.length * 100) + '%'; $('cd-score').textContent = T.cdPts(pts);
    clues.innerHTML = over ? `<div class="end-card">${T.cdEnd(pts, deck.length * 3)}</div>` : c[3].slice(0, n).map((t, k) => `<div>${k + 1}. ${t}</div>`).join('');
    $('cd-left').textContent = over ? '' : T.cdLeft(3 - n); more.disabled = over || done || n > 2; bs.forEach(b => b.disabled = over || done);
    $('cd-ans').innerHTML = done && !over ? STK(c[0]) + ' ' + c[2] : ''; next.disabled = !done && !over; next.textContent = over ? T.again : T.next;
    if (over) say('info', T.cdTip);
  }
  more.addEventListener('click', () => { n++; draw(); });
  bs.forEach(b => b.addEventListener('click', () => {
    const c = deck[i], ok = b.dataset.v === c[1], p = ok ? 4 - n : 0; pts += p; done = true; n = 3;
    bs.forEach(x => { if (x.dataset.v === c[1]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    say(ok ? 'good' : 'bad', `<b>${ok ? T.right : T.notQuite}</b> ${c[4]} ${ok ? T.cdGot(n, p) : ''}`); draw();
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; load(); } });
  start();
})();

/* Explore 3: The Land Snail (head to the left) and the invertebrate sorter */
(function(){
  const S = { shell: [226, 92], eye: [58, 44], feel: [42, 130], mouth: [58, 170], foot: [176, 206], pore: [142, 152] }, svg = document.getElementById('sn-svg'), seen = new Set();
  let cur = null;
  function draw(){
    let s = '<rect width="360" height="250" rx="12" fill="#16311f"/><path d="M0 206Q180 194 360 206V238a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#2f6b34"/>';
    // body: foot along the ground, head raised on the left
    s += '<path d="M344 206Q300 178 230 172Q160 168 128 150Q108 112 78 112Q46 114 44 146Q44 168 62 182Q84 204 130 208Q240 216 344 206Z" fill="#c9a987" stroke="#6b4a2f" stroke-width="3"/><path d="M70 190Q150 214 336 206" stroke="#e8d3ba" stroke-width="7" fill="none" stroke-linecap="round"/>';
    s += '<g stroke="#a88562" stroke-width="2" fill="none" stroke-linecap="round"><path d="M84 134l8 8M100 150l8 8M80 156l9 7M110 172l9 6M150 182l9 6M250 188l9 5M290 194l9 4"/></g>';
    s += '<g stroke="#b48f6c" stroke-linecap="round" fill="none"><path d="M76 116Q70 84 60 50" stroke-width="8"/><path d="M92 118Q96 84 100 56" stroke-width="8"/><path d="M50 138Q40 138 32 148" stroke-width="7"/><path d="M52 150Q44 156 40 164" stroke-width="6"/></g><circle cx="59" cy="46" r="7" fill="#2b1c10"/><circle cx="100" cy="52" r="7" fill="#2b1c10"/><path d="M50 172q8 6 16 4" stroke="#4a2f1b" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    // shell: one widening spiral
    s += '<circle cx="222" cy="104" r="76" fill="#a5672f" stroke="#4a2f1b" stroke-width="3.5"/><path d="M152 134Q134 156 160 172Q200 182 246 176" fill="#8b5426" stroke="#4a2f1b" stroke-width="3"/><path d="M222 104q4-9-5-11-13 0-13 14 2 20 22 20 28-3 28-32-4-36-42-36-46 6-46 52 6 50 58 54" fill="none" stroke="#4a2f1b" stroke-width="4" stroke-linecap="round"/><g stroke="#d9a066" stroke-width="3" opacity=".7" fill="none"><path d="M268 48l-12 12M292 90l-17 3M288 130l-16-7M262 164l-9-14M222 34v12M178 46l8 12"/></g>';
    s += '<ellipse cx="148" cy="154" rx="6" ry="4" fill="#2b1c10"/>';
    s += Object.keys(S).map(k => { const [x, y] = S[k]; return `<g class="hot" tabindex="0" role="button" data-k="${k}" aria-label="${T.snP[k][0]}"><circle cx="${x}" cy="${y}" r="20" fill="transparent"/><circle class="spot" cx="${x}" cy="${y}" r="10" fill="${k === cur ? '#fff' : '#facc15'}" stroke="#16311f" stroke-width="3"/>${seen.has(k) ? `<path d="M${x - 4} ${y}l3 4 5-7" stroke="#16311f" stroke-width="2.5" fill="none"/>` : ''}</g>`; }).join('');
    svg.innerHTML = s;
    svg.querySelectorAll('.hot').forEach(g => G7.tap(g, () => { cur = g.dataset.k; seen.add(cur); draw(); svg.querySelector(`[data-k="${cur}"]`).focus({ preventScroll: true }); }));
    document.getElementById('sn-name').textContent = cur ? T.snP[cur][0] : T.snName; document.getElementById('sn-txt').innerHTML = cur ? T.snP[cur][1] : T.snStart;
    document.getElementById('sn-seen').textContent = T.snSeen(seen.size, 6);
  }
  draw();
  const G = { grasshopper: 'n', bee: 'n', 'dung-beetle': 'n', spider: 's', scorpion: 's', crab: 'c', snail: 'm', octopus: 'm' };
  G7.sort('iv-box', { deck: Object.keys(G).map(k => ({ p: k, n: T.ivI[k][0], w: T.ivI[k][1], k: G[k] })), bins: T.ivBins, ask: T.ivAsk, end: T.ivEnd, tip: T.ivTip }, T);
})();
