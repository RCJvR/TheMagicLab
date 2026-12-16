const LANG_AF = document.documentElement.lang === 'af';
// what each food mainly supplies: c carbohydrates, p proteins, f fats, v vitamins and minerals, w water, b fibre
const GIVES = { 'pap-bowl': 'c', 'bread-loaf': 'cb', rice: 'c', potato: 'c', 'boiled-egg': 'p', beans: 'pb', fish: 'p', meat: 'p', cheese: 'p', milk: 'vp', butter: 'f', peanut: 'fp', apple: 'vb', orange: 'vb', carrot: 'vb', spinach: 'vb', water: 'w', 'cool-drink': 'c', chocolate: 'cf' };
const SIX = ['c', 'p', 'f', 'v', 'w', 'b'];
const gname = k => T.grp[k].replace(/&shy;/g, '').replace(', ', LANG_AF ? ' en ' : ' and ').toLowerCase();

/* Explore 1: Plan a Day */
(function(){
  const MAX = 7, IC = { c: 'wheat', p: 'egg', f: 'droplet', v: 'carrot', w: 'glass-water', b: 'salad' };
  const pick = document.getElementById('pl-foods'), tray = document.getElementById('pl-tray'), lights = document.getElementById('pl-lights'), fb = document.getElementById('pl-fb');
  let sel = [];
  pick.innerHTML = Object.keys(GIVES).map(k => `<button type="button" data-v="${k}" aria-pressed="false"><span class="e" aria-hidden="true">${STK(k)}</span>${T.food[k]}</button>`).join('');
  lights.innerHTML = SIX.map(k => `<div data-k="${k}"><i data-lucide="${IC[k]}"></i>${T.grp[k]}</div>`).join('');
  pick.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.v;
    if (sel.includes(v)) sel = sel.filter(x => x !== v);
    else if (sel.length >= MAX) { fb.className = 's-fb bad'; fb.innerHTML = T.plFull; return; }
    else sel.push(v);
    draw();
  }));
  document.getElementById('pl-reset').addEventListener('click', () => { sel = []; draw(); });
  function draw(){
    pick.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', sel.includes(b.dataset.v)));
    tray.innerHTML = sel.length ? sel.map(k => STK(k)).join('') : `<p>${T.plEmpty}</p>`;
    document.getElementById('pl-count').textContent = T.plCount(sel.length, MAX);
    const on = SIX.filter(k => sel.some(f => GIVES[f].includes(k))), off = SIX.filter(k => !on.includes(k));
    lights.querySelectorAll('div').forEach(d => d.classList.toggle('on', on.includes(d.dataset.k)));
    const treat = sel.includes('cool-drink') || sel.includes('chocolate') ? T.plSugar : '';
    if (!sel.length) { fb.className = 's-fb info'; fb.innerHTML = T.plStart; }
    else if (off.length) { fb.className = 's-fb info'; fb.innerHTML = T.plNeed(off.map(gname).join(', ')) + treat; }
    else { fb.className = 's-fb good'; fb.innerHTML = T.plGood + treat; }
  }
  draw();
})();

/* Explore 2: What Is Missing? */
(function(){
  const D = [['pap-bowl', 'bread-loaf', 'butter', 'potato', 'beans', 'water'], ['rice', 'apple', 'orange', 'carrot', 'spinach', 'water'], ['boiled-egg', 'cheese', 'meat', 'butter', 'milk', 'water'], ['bread-loaf', 'peanut', 'fish', 'orange', 'spinach', 'cool-drink']];
  const miss = D.map(d => SIX.filter(k => !d.some(f => GIVES[f].includes(k))));
  const chips = document.getElementById('dc-chips'), fb = document.getElementById('dc-fb'), solved = new Set();
  let i = 0;
  function show(){
    document.getElementById('dc-who').textContent = T.dcWho(T.dcNames[i]);
    document.getElementById('dc-menu').innerHTML = D[i].map(f => `<span>${STK(f)}${T.food[f]}</span>`).join('');
    chips.innerHTML = SIX.map(k => `<button type="button" data-v="${k}" aria-pressed="false">${T.grp[k]}</button>`).join('');
    chips.querySelectorAll('button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));
    fb.className = 's-fb info'; fb.innerHTML = T.dcStart; document.getElementById('dc-score').textContent = T.dcSolved(solved.size);
  }
  document.getElementById('dc-check').addEventListener('click', () => {
    const sel = [...chips.querySelectorAll('[aria-pressed="true"]')].map(b => b.dataset.v), hit = sel.filter(k => miss[i].includes(k)), extra = sel.filter(k => !miss[i].includes(k));
    if (hit.length === miss[i].length && !extra.length) { solved.add(i); fb.className = 's-fb good'; fb.innerHTML = `<b>${T.right}</b> ${T.dcWhy[i]}`; }
    else { fb.className = 's-fb bad'; fb.innerHTML = `<b>${T.notQuite}</b> ${extra.length ? T.dcExtra(extra.map(gname).join(', ')) : T.dcMore(hit.length, miss[i].length)}`; }
    document.getElementById('dc-score').textContent = T.dcSolved(solved.size);
  });
  document.getElementById('dc-next').addEventListener('click', () => { i = (i + 1) % D.length; show(); });
  show();
})();

/* Explore 3: Health Detective */
(function(){
  const ANS = [0, 1, 2, 0, 1, 2];
  const box = document.getElementById('hd-case'), opts = document.getElementById('hd-opts'), fb = document.getElementById('hd-fb'), next = document.getElementById('hd-next'), score = document.getElementById('hd-score'), prog = document.getElementById('hd-prog');
  const n = ANS.length; let i = 0, pts = 0;
  function show(){
    prog.style.width = (i / n * 100) + '%'; score.textContent = `${pts} / ${i}`;
    if (i >= n) { box.innerHTML = `<div class="end-card"><span>${T.hdEnd(pts, n)}</span></div>`; opts.innerHTML = ''; next.textContent = T.again; next.disabled = false; fb.className = 's-fb info'; fb.innerHTML = T.hdTip; return; }
    box.innerHTML = `<b>${T.hdCase(i + 1, n)}</b>${T.hd[i][0]}`;
    opts.innerHTML = T.hd[i][1].map((o, k) => `<button type="button" data-v="${k}">${o}</button>`).join('');
    next.textContent = T.next; next.disabled = true; fb.className = 's-fb info'; fb.innerHTML = T.hdAsk;
    const bs = opts.querySelectorAll('button');
    bs.forEach(b => b.addEventListener('click', () => {
      const ok = +b.dataset.v === ANS[i]; if (ok) pts++;
      bs.forEach(x => { x.disabled = true; if (+x.dataset.v === ANS[i]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.hd[i][2]}`;
      score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
    }));
  }
  next.addEventListener('click', () => { if (i >= n) { i = 0; pts = 0; } else i++; show(); });
  show();
})();
