/* Explore 1: Kingdom Sorter */
(function(){
  const W = s => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#dbeafe" stroke="#f8fafc" stroke-width="4"/>${s}</svg>`;
  const P = {
    yog: W([[30, 34, 20], [62, 30, -30], [46, 56, 60], [70, 64, 10], [30, 72, -20]].map(([x, y, a]) => `<rect x="${x - 12}" y="${y - 5}" width="24" height="10" rx="5" fill="#7c3aed" transform="rotate(${a} ${x} ${y})"/>`).join('')),
    gut: W([[32, 40, 25], [64, 58, -35]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})"><path d="M${x + 15} ${y}q6-8 10 0t10 0" stroke="#15803d" stroke-width="2.5" fill="none"/><rect x="${x - 16}" y="${y - 8}" width="32" height="16" rx="8" fill="#22a052" stroke="#14532d" stroke-width="2"/></g>`).join('')),
    amo: W('<path d="M26 44Q14 24 34 26Q48 30 56 20Q72 14 72 32Q70 42 84 48Q90 62 72 62Q62 62 62 76Q52 88 44 74Q40 62 26 66Q10 62 26 44Z" fill="#a7c7e7" stroke="#1e3a8a" stroke-width="2.5"/><circle cx="50" cy="48" r="8" fill="#1e3a8a"/><circle cx="66" cy="50" r="4" fill="#f8fafc" stroke="#1e3a8a"/>'),
    par: W('<ellipse cx="50" cy="50" rx="33" ry="15" fill="#f3d9a4" stroke="#92400e" stroke-width="5" stroke-dasharray="1.5 2.5"/><ellipse cx="50" cy="50" rx="31" ry="13" fill="#f3d9a4" stroke="#92400e" stroke-width="1.5"/><path d="M44 38q8 8 14 10" stroke="#92400e" stroke-width="3" fill="none"/><ellipse cx="48" cy="54" rx="9" ry="5" fill="#92400e"/>'),
    yeast: W([[36, 42, 13], [64, 60, 14], [56, 32, 8], [40, 70, 9]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .85}" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/><circle cx="${x + 2}" cy="${y}" r="${r * .28}" fill="#a16207"/>`).join('')),
    mush: 'mushroom', mould: 'bread-mould', pro: 'protea', moss: 'moss', worm: 'earthworm', oct: 'octopus' };
  const K = { b: ['yog', 'gut'], o: ['amo', 'par'], f: ['mush', 'mould', 'yeast'], p: ['pro', 'moss'], a: ['worm', 'oct'] };
  const deck = Object.keys(K).flatMap(k => K[k].map(i => ({ p: P[i], n: T.kgI[i][0], c: T.kgI[i][1], w: T.kgI[i][2], k })));
  G7.sort('kg-box', { deck, bins: T.kgBins, n: 10, ask: T.kgAsk, end: T.kgEnd, tip: T.kgTip }, T);
})();

/* Explore 2: Zoom In on the Lion. Number = deepest level (0 kingdom … 6 species) shared with the lion */
(function(){
  const D = { lion: 6, leopard: 5, cheetah: 4, dog: 3, seal: 3, zebra: 2, baboon: 2, 'fish-eagle': 1, snake: 1, fish: 1, grasshopper: 0, octopus: 0 };
  const lad = document.getElementById('zm-lad'), zoo = document.getElementById('zm-zoo'), fb = document.getElementById('zm-fb');
  let lv = 0;
  zoo.innerHTML = Object.keys(D).map(k => `<div data-k="${k}">${STK(k)}<span>${T.zmA[k]}</span></div>`).join('');
  lad.innerHTML = T.zmL.map((l, i) => `<button type="button" data-i="${i}"><span>${l[0]}</span><i>${l[1]}</i></button>`).join('');
  function draw(){
    [...lad.children].forEach((b, i) => b.setAttribute('aria-pressed', i === lv));
    [...zoo.children].forEach(d => d.classList.toggle('out', D[d.dataset.k] < lv));
    document.getElementById('zm-n').textContent = T.zmN(Object.values(D).filter(v => v >= lv).length);
    fb.innerHTML = `<b>${T.zmL[lv][0]}: <em>${T.zmL[lv][1]}</em>.</b> ${T.zmL[lv][2]}`;
  }
  [...lad.children].forEach((b, i) => b.addEventListener('click', () => { lv = i; draw(); }));
  draw();
})();

/* Explore 3: Follow the Key */
(function(){
  const TREE = { q: 'metal', y: { q: 'flat', y: 'coins', n: { q: 'point', y: 'nail', n: 'paper-clip' } }, n: { q: 'wood', y: { q: 'legs', y: 'wooden-chair', n: 'wooden-spoon' }, n: { q: 'clear', y: 'glass-jar', n: 'cotton-tshirt' } } };
  const has = (t, k) => typeof t === 'string' ? t === k : has(t.y, k) || has(t.n, k);
  const ALL = Object.keys(T.kyN), card = document.getElementById('ky-card'), q = document.getElementById('ky-q'), y = document.getElementById('ky-y'), n = document.getElementById('ky-n'), fb = document.getElementById('ky-fb'), tr = document.getElementById('ky-trail'), next = document.getElementById('ky-next');
  let order = G7.mix(ALL), i = 0, node, trail;
  const say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  function show(){
    const done = typeof node === 'string';
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(order[i])}</span><span class="n">${done ? T.kyN[node] : T.kyWhat}</span>`;
    q.textContent = done ? '' : T.kyQ[node.q]; y.disabled = n.disabled = done; next.disabled = !done; next.textContent = i === ALL.length - 1 ? T.again : T.kyNext;
    tr.innerHTML = trail.map(t => `<span>${T.kyQ[t[0]]} <b>${t[1] ? T.kyYes : T.kyNo}</b></span>`).join('');
    document.getElementById('ky-score').textContent = T.kyScore(i + (done ? 1 : 0), ALL.length);
  }
  function go(yes){
    const to = yes ? node.y : node.n;
    if (!has(to, order[i])) return say('bad', T.kyBad);
    trail.push([node.q, yes]); node = to;
    if (typeof node === 'string') say('good', T.kyFound(T.kyN[node]) + (i === ALL.length - 1 ? '<br>' + T.kyAll : '')); else say('good', T.kyOk);
    show();
  }
  const load = () => { node = TREE; trail = []; say('info', T.kyStart); show(); };
  y.addEventListener('click', () => go(true)); n.addEventListener('click', () => go(false));
  next.addEventListener('click', () => { i++; if (i >= ALL.length) { i = 0; order = G7.mix(ALL); } load(); });
  load();
})();
