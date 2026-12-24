/* Explore 1: Where Do I Live? */
(function(){
  const H = { r: ['hippo', 'reeds', 'crocodile'], s: ['crab', 'octopus', 'seal'], g: ['zebra', 'lion'], f: ['samango-monkey', 'turaco', 'bushbuck'], d: ['scorpion', 'meerkat', 'aloe'] };
  const card = document.getElementById('wl-card'), bins = document.querySelectorAll('#wl-bins .bin'), fb = document.getElementById('wl-fb'), prog = document.getElementById('wl-prog'), score = document.getElementById('wl-score'), next = document.getElementById('wl-next');
  const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = mix(Object.values(H).flatMap(a => mix(a).slice(0, 2))); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('tree')}<span>${T.wlEnd(pts, deck.length)}</span></div>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.wlTip; return; }
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(deck[i])}</span><span class="n">${T.wlI[deck[i]][0]}</span>`;
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    fb.className = 's-fb info'; fb.innerHTML = T.wlAsk;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true;
    const k = deck[i], d = Object.keys(H).find(h => H[h].includes(k)), ok = b.dataset.v === d; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === d) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.wlI[k][1]}`;
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

const onTap = (el, fn) => { el.addEventListener('click', fn); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); };

/* Explore 2: The Study Square */
(function(){
  // key: living?, x, y, size
  const P = { sun: [0, 42, 40, 0], air: [0, 148, 44, 0], tree: [1, 250, 92, 120], sparrow: [1, 160, 108, 52], grass: [1, 56, 168, 64], ant: [1, 128, 186, 42], snail: [1, 196, 176, 46], water: [0, 70, 236, 60], rock: [0, 250, 208, 58], soil: [0, 168, 268, 0] };
  const svg = document.getElementById('sq-svg'), card = document.getElementById('sq-card'), fb = document.getElementById('sq-fb'), bins = document.querySelectorAll('#sq-bins .bin'), all = Object.keys(P);
  const DRAW = {
    sun: '<circle cx="42" cy="40" r="17" fill="#facc15"/><g stroke="#facc15" stroke-width="4" stroke-linecap="round">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M42 16V10" transform="rotate(${a} 42 40)"/>`).join('') + '</g>',
    air: '<g stroke="#e0f2fe" stroke-width="4" fill="none" stroke-linecap="round"><path d="M112 36h52q12 0 12-11"/><path d="M120 48h66"/><path d="M112 60h42q11 0 11 10"/></g>',
    soil: '<rect x="122" y="250" width="92" height="36" rx="8" fill="#5b3a21"/><g fill="#8a5a36"><circle cx="140" cy="262" r="4"/><circle cx="166" cy="274" r="5"/><circle cx="190" cy="262" r="4"/><circle cx="203" cy="277" r="3"/></g>' };
  let cur = null, done = [];
  function card0(){ card.innerHTML = cur ? (P[cur][3] ? STK(cur) : '') + `<span>${T.sqI[cur][0]}</span>` : `<span>${T.sqPick}</span>`; }
  function draw(){
    let s = '<rect width="320" height="300" rx="12" fill="#7cc4ec"/><path d="M0 128Q160 108 320 128V288a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#5f9348"/>';
    s += '<path d="M14 140H306V292H14Z" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>';
    s += all.map(k => { const [l, x, y, z] = P[k], ok = done.includes(k);
      const bx = { sun: [42, 40, 36], air: [148, 46, 40], soil: [168, 268, 50] }[k] || [x, y, z / 2 + 2];
      return `<g class="hot" tabindex="0" role="button" data-k="${k}" aria-label="${T.sqI[k][0]}"><circle class="ring" cx="${bx[0]}" cy="${bx[1]}" r="${bx[2]}" fill="transparent" stroke="${k === cur ? '#fde047' : 'transparent'}" stroke-width="4"/>${z ? SVGE(x, y, k, z) : DRAW[k]}${ok ? `<circle cx="${bx[0] + bx[2] * .62}" cy="${bx[1] - bx[2] * .55}" r="10" fill="${l ? '#15803d' : '#1d4ed8'}" stroke="#fff" stroke-width="2"/><path d="M${bx[0] + bx[2] * .62 - 5} ${bx[1] - bx[2] * .55}l4 4 6-8" stroke="#fff" stroke-width="2.5" fill="none"/>` : ''}</g>`; }).join('');
    svg.innerHTML = s;
    svg.querySelectorAll('.hot').forEach(g => onTap(g, () => { const k = g.dataset.k; cur = k; fb.className = 's-fb info'; fb.innerHTML = done.includes(k) ? T.sqI[k][1] : T.sqAsk; draw(); const n = svg.querySelector(`[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); }));
    bins.forEach(b => b.disabled = !cur || done.includes(cur)); card0();
    document.getElementById('sq-score').textContent = T.sqScore(done.length, all.length);
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (!cur) return; const ok = +b.dataset.v === P[cur][0];
    if (ok) { done.push(cur); fb.className = 's-fb good'; fb.innerHTML = `<b>${T.right}</b> ${T.sqI[cur][1]}${done.length === all.length ? '<br>' + T.sqEnd : ''}`; }
    else { fb.className = 's-fb bad'; fb.innerHTML = `<b>${T.notQuite}</b> ${T.sqAsk}`; }
    draw();
  }));
  function reset(){ cur = null; done = []; fb.className = 's-fb info'; fb.innerHTML = T.sqPick; draw(); }
  document.getElementById('sq-reset').addEventListener('click', reset); reset();
})();

/* Explore 3: Food Web Builder */
(function(){
  const N = { owl: [270, 48], snake: [90, 48], frog: [72, 200], mouse: [286, 200], grasshopper: [100, 350], grass: [266, 350] };
  const L = [['grass', 'grasshopper'], ['grass', 'mouse'], ['grasshopper', 'frog'], ['frog', 'snake'], ['mouse', 'snake'], ['mouse', 'owl']];
  const OPT = [['grasshopper', 'mouse'], ['frog', 'owl'], ['snake', 'owl'], ['grasshopper', 'owl'], ['grasshopper', 'snake']];
  // first effects when one is taken away
  const EFF = { grass: { grasshopper: -1, mouse: -1, frog: -1, snake: -1, owl: -1 }, grasshopper: { frog: -1, grass: 1 }, mouse: { owl: -1, snake: -1, grass: 1 }, frog: { grasshopper: 1, snake: -1 }, snake: { frog: 1, mouse: 1, owl: 1 }, owl: { mouse: 1, grass: -1 } };
  const svg = document.getElementById('fw-svg'), fb = document.getElementById('fw-fb'), show = document.getElementById('fw-show'), has = (A, a, b) => A.some(l => l[0] === a && l[1] === b);
  let made = [], from = null, gone = null;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches; // dots of energy move along each link unless motion is reduced
  const say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  const full = () => made.length === L.length;
  function tap(k){
    if (full()) { gone = gone === k ? null : k; say('info', gone ? T.fwEff[k] : T.fwAll); return draw(k); }
    if (!from) { from = k; say('info', T.fwFrom(T.fwN[k])); return draw(k); }
    if (from === k) { from = null; say('info', T.fwStart); return draw(k); }
    const a = from, b = k; from = null;
    if (has(made, a, b)) say('info', T.fwHave);
    else if (has(L, a, b)) { made.push([a, b]); say('good', T.fwHit(T.fwN[a], T.fwN[b]) + (full() ? '<br>' + T.fwAll : '')); }
    else if (has(L, b, a) || has(OPT, b, a)) say('bad', T.fwBack(T.fwN[a], T.fwN[b]));
    else if (has(OPT, a, b)) say('info', T.fwOpt);
    else say('bad', T.fwNo(T.fwN[a], T.fwN[b]));
    draw(k);
  }
  function draw(focus){
    let s = '<rect width="360" height="484" rx="12" fill="#0f1a14"/><defs><marker id="fw-ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#facc15"/></marker><marker id="fw-ah2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#475569"/></marker></defs>';
    s += made.map(([a, b]) => { const [x1, y1] = N[a], [x2, y2] = N[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, off = gone === a || gone === b, r = 44, e = r + 20 * Math.max(0, -uy), way = `M${(x1 + ux * r).toFixed(1)} ${(y1 + uy * r).toFixed(1)}L${(x2 - ux * e).toFixed(1)} ${(y2 - uy * e).toFixed(1)}`; return `<path d="${way}" stroke="${off ? '#475569' : '#facc15'}" stroke-width="3.5" ${off ? 'stroke-dasharray="4 6"' : ''} marker-end="url(#fw-ah${off ? '2' : ''})"/>${off || still ? '' : `<circle r="5.5" fill="#fef9c3" stroke="#a16207" stroke-width="1.5"><animateMotion dur="2s" repeatCount="indefinite" path="${way}"/></circle>`}`; }).join('');
    s += Object.keys(N).map(k => { const [x, y] = N[k], e = gone ? (gone === k ? T.fwGone : EFF[gone][k] === 1 ? '▲ ' + T.fwUp : EFF[gone][k] === -1 ? '▼ ' + T.fwDown : '') : '', col = gone === k ? '#94a3b8' : EFF[gone] && EFF[gone][k] === 1 ? '#86efac' : '#fda4af';
      return `<g class="hot" tabindex="0" role="button" data-k="${k}" aria-label="${T.fwN[k]}${e ? ': ' + e : ''}"><circle class="ring" cx="${x}" cy="${y}" r="40" fill="#1d2b22" stroke="${from === k ? '#fde047' : '#3f5a49'}" stroke-width="${from === k ? 4 : 2}"/><g opacity="${gone === k ? .25 : 1}">${SVGE(x, y - 5, k, 50)}</g><text x="${x}" y="${y + 33}" font-size="14" font-weight="800" fill="#fff" text-anchor="middle" stroke="#0f1a14" stroke-width="3" paint-order="stroke">${T.fwN[k]}</text><text x="${x}" y="${y + 55}" font-size="13.5" font-weight="700" fill="${e ? col : '#a7c4b2'}" text-anchor="middle" stroke="#0f1a14" stroke-width="4" paint-order="stroke">${e || T.fwRole[k]}</text></g>`; }).join('');
    s += `<rect x="10" y="418" width="340" height="58" rx="10" fill="#2b2016" stroke="#7c5638" stroke-dasharray="5 4"/>${SVGE(38, 447, 'mushroom', 40)}<text x="66" y="436" font-size="14" font-weight="800" fill="#fde68a">${T.fwDec}</text><text x="66" y="452" font-size="13.5" fill="#e7d3b1">${T.fwDecT[0]}</text><text x="66" y="468" font-size="13.5" fill="#e7d3b1">${T.fwDecT[1]}</text>`;
    svg.innerHTML = s;
    svg.querySelectorAll('.hot').forEach(g => onTap(g, () => tap(g.dataset.k)));
    if (focus) svg.querySelector(`[data-k="${focus}"]`).focus({ preventScroll: true });
    document.getElementById('fw-score').textContent = T.fwScore(made.length, L.length); show.disabled = full();
  }
  show.addEventListener('click', () => { made = L.slice(); from = null; say('info', T.fwAll); draw(); });
  document.getElementById('fw-reset').addEventListener('click', () => { made = []; from = null; gone = null; say('info', T.fwStart); draw(); });
  say('info', T.fwStart); draw();
})();
