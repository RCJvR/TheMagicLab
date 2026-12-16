/* Explore 1: Food Group Sorter */
(function(){
  const G = { c: ['bread-loaf', 'rice', 'potato', 'pap-bowl', 'sugar-bowl'], p: ['boiled-egg', 'beans', 'meat', 'fish', 'cheese'], f: ['butter', 'cooking-oil'], v: ['orange', 'carrot', 'spinach', 'apple', 'tomato'] };
  const card = document.getElementById('fg-card'), bins = document.querySelectorAll('#fg-bins .bin'), fb = document.getElementById('fg-fb'), prog = document.getElementById('fg-prog'), score = document.getElementById('fg-score'), next = document.getElementById('fg-next');
  const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  let deck = [], i = 0, pts = 0, locked = false;
  function start(){ deck = mix([...mix(G.c).slice(0, 3), ...mix(G.p).slice(0, 3), ...G.f, ...mix(G.v).slice(0, 2)]); i = 0; pts = 0; show(); }
  function show(){
    locked = false; bins.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('carrot')}<span>${T.fgEnd(pts, deck.length)}</span></div>`; bins.forEach(b => b.disabled = true); next.textContent = T.again; next.disabled = false; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.fgTip; return; }
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(deck[i])}</span><span class="n">${T.fgN[deck[i]]}</span>`;
    next.textContent = T.next; next.disabled = true; prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    fb.className = 's-fb info'; fb.innerHTML = T.fgAsk;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= deck.length) return; locked = true;
    const k = deck[i], d = Object.keys(G).find(g => G[g].includes(k)), ok = b.dataset.v === d; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === d) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.fgW[k]}`;
    score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 2: Look Inside (rounded food-table values, g per 100 g) */
(function(){
  const F = { 'boiled-egg': [1, 13, 11, 75], milk: [5, 3, 3, 88], peanut: [16, 26, 49, 6], 'bread-loaf': [49, 9, 3, 36], beans: [23, 9, 1, 66], apple: [14, 0, 0, 85], meat: [0, 18, 9, 72] };
  const ANS = ['peanut', 'bread-loaf', 'milk', 'apple'], COL = ['#facc15', '#f472b6', '#fb923c', '#60a5fa'];
  const pick = document.getElementById('in-foods'), fb = document.getElementById('in-fb'), ansB = document.getElementById('in-ans'), next = document.getElementById('in-next');
  let cur = 'boiled-egg', q = 0, done = [];
  pick.innerHTML = Object.keys(F).map(k => `<button type="button" data-v="${k}" aria-pressed="${k === cur}"><span class="e" aria-hidden="true">${STK(k)}</span>${T.inN[k]}</button>`).join('');
  segOn(pick, v => { cur = v; draw(); });
  ansB.addEventListener('click', () => {
    const ok = cur === ANS[q]; if (ok && !done.includes(q)) done.push(q);
    fb.className = 's-fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = ok ? `<b>${T.right}</b> ${T.inOk[q]}${done.length === ANS.length ? '<br>' + T.inEnd : ''}` : `<b>${T.notQuite}</b> ${T.inNo}`;
    draw();
  });
  next.addEventListener('click', () => { q = (q + 1) % ANS.length; fb.className = 's-fb info'; fb.innerHTML = T.inAlso; draw(); });
  function draw(){
    document.getElementById('in-q').textContent = `${q + 1}. ${T.inQ[q]}`;
    document.getElementById('in-name').innerHTML = STK(cur) + `<span>${T.inN[cur]}</span>`;
    document.getElementById('in-bars').innerHTML = [T.inC, T.inP, T.inF, T.inW].map((n, i) => `<div class="nb"><span>${n}</span><i><b style="width:${F[cur][i]}%;background:${COL[i]}"></b></i><em>${F[cur][i] ? F[cur][i] + ' g' : '0 g'}</em></div>`).join('');
    ansB.textContent = T.inAns(T.inN[cur]);
    document.getElementById('in-score').textContent = T.inScore(done.length, ANS.length);
  }
  fb.innerHTML = T.inAlso; draw();
})();

/* Explore 3: Label Detective */
(function(){
  const seg = document.getElementById('lb-seg'), pack = document.getElementById('lb-pack'), fb = document.getElementById('lb-fb'), score = document.getElementById('lb-score');
  const found = [new Set(), new Set(), new Set()], tried = [new Set(), new Set(), new Set()];
  let p = 0;
  seg.innerHTML = T.lbPacks.map((n, i) => `<button type="button" data-v="${i}" aria-pressed="${!i}">${n}</button>`).join('');
  segOn(seg, v => { p = +v; show(); });
  const total = () => T.lbList[p].filter(x => x[1]).length;
  function show(){
    pack.innerHTML = `<h3>${T.lbPacks[p]}</h3><div class="pk">${T.lbSub[p]}</div><div class="il">${T.lbIng}:</div><div class="ings">${T.lbList[p].map((x, i) => `<button type="button" data-v="${i}" class="${found[p].has(i) ? 'add' : tried[p].has(i) ? 'plain' : ''}">${x[0]}</button>`).join('')}</div>`;
    score.textContent = T.lbScore(found[p].size, total());
    const n = total(); fb.className = 's-fb ' + (found[p].size === n ? 'good' : 'info'); fb.innerHTML = found[p].size === n ? T.lbDone[p] : n === 1 ? T.lbStart1 : T.lbStart(n);
    pack.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.v, [n, w] = T.lbList[p][i], nm = n[0].toUpperCase() + n.slice(1);
      (w ? found : tried)[p].add(i); show();
      if (w) { fb.className = 's-fb good'; fb.innerHTML = T.lbHit(nm, w) + (found[p].size === total() ? '<br>' + T.lbDone[p] : ''); }
      else { fb.className = 's-fb bad'; fb.innerHTML = T.lbMiss(nm); }
    }));
  }
  show();
})();
