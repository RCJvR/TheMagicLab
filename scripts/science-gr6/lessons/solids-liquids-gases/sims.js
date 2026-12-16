// 16 particles (radius 7.4) in a box of 130 x 170
const PR = 7.4;
const PPOS = {
  s: Array.from({ length: 16 }, (_, i) => [42 + (i % 4) * 15.4, 115.6 + Math.floor(i / 4) * 15.4]),
  l: [[12, 160], [33, 157], [54, 161], [76, 158], [97, 161], [119, 157], [140, 160], [163, 158], [20, 139], [44, 137], [67, 140], [90, 138], [112, 139], [133, 138], [156, 138], [101, 119]].map(p => [p[0] * .74, 43 + p[1] * .74]),
  g: [[16, 20], [52, 12], [90, 26], [118, 14], [34, 48], [70, 50], [112, 54], [12, 78], [50, 84], [88, 82], [119, 94], [26, 116], [66, 118], [104, 130], [16, 152], [58, 154]]
};
const ball = (x, y, r, c) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c || '#60a5fa'}" stroke="#1e3a8a" stroke-width="1.2"/>`;
const pbox = (x, y, pts, r, c) => `<g transform="translate(${x} ${y})"><rect width="130" height="170" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>${pts.map(p => ball(p[0], p[1], r || PR, c)).join('')}</g>`;

/* Explore 1: Zoom Right In */
(function(){
  const K = { 'ice-cubes': 's', water: 'l', kettle: 'g', coins: 's', 'cooking-oil': 'l', balloon: 'g' };
  const pick = document.getElementById('zm-items'), svg = document.getElementById('zm-svg'), fb = document.getElementById('zm-fb'), bins = document.querySelectorAll('#zm-bins .bin'), score = document.getElementById('zm-score');
  let cur = null; const done = new Set(), N = Object.keys(K).length;
  pick.innerHTML = Object.keys(K).map(k => `<button type="button" data-v="${k}" aria-pressed="false"><span class="e" aria-hidden="true">${STK(k)}</span>${T.zmN[k]}</button>`).join('');
  segOn(pick, v => { cur = v; fb.className = 's-fb info'; fb.innerHTML = done.has(v) ? T.zmW[v] : T.zmReady(T.zmN[v]); draw(); });
  bins.forEach(b => b.addEventListener('click', () => {
    if (!cur || done.has(cur)) return;
    const ok = b.dataset.v === K[cur]; if (ok) done.add(cur);
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = ok ? `<b>${T.right}</b> ${T.zmW[cur]}${done.size === N ? T.zmDone : ''}` : `<b>${T.notQuite}</b> ${T.zmReady(T.zmN[cur])}`;
    draw(); if (!ok) b.classList.add('wrong');
  }));
  function draw(){
    let s = '<rect width="300" height="210" rx="12" fill="#12202f"/>';
    if (cur) {
      s += SVGE(72, 108, cur, 96) + `<path d="M84 88L152 22M84 112L152 188" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="76" cy="100" r="14" fill="none" stroke="#fde047" stroke-width="3"/>` + pbox(152, 20, PPOS[K[cur]]);
    } else s += '<rect x="152" y="20" width="130" height="170" rx="6" fill="#f8fafc" opacity=".25"/>';
    svg.innerHTML = s; score.textContent = T.zmScore(done.size, N);
    bins.forEach(b => { b.disabled = !cur || done.has(cur); b.classList.remove('wrong'); b.classList.toggle('right', done.has(cur) && b.dataset.v === K[cur]); });
  }
  fb.innerHTML = T.zmStart; draw();
})();

/* Explore 2: The Particle Dance */
(function(){
  const svg = document.getElementById('dn-svg'), go = document.getElementById('dn-go'), fb = document.getElementById('dn-fb');
  let st = 's', P, V, trail, swap = null, tick = 0, timer = null;
  const HOT = 5;
  segOn(document.getElementById('dn-seg'), v => { st = v; init(); });
  document.getElementById('dn-clear').addEventListener('click', () => { trail = []; draw(P); });
  go.addEventListener('click', () => { if (timer) { clearInterval(timer); timer = null; } else timer = setInterval(step, 50); lab(); });
  function lab(){ go.textContent = timer ? T.dnStop : T.dnGo; }
  function init(){
    P = PPOS[st].map(p => p.slice()); trail = []; swap = null; tick = 0;
    V = P.map((_, i) => { const a = i * 2.39 + .5; return [2.6 * Math.cos(a), 2.6 * Math.sin(a)]; });
    document.getElementById('dn-kv').innerHTML = T.dnK.map((k, i) => `<tr><td>${k}</td><td>${T.dnV[st][i]}</td></tr>`).join('');
    fb.innerHTML = T.dnW[st]; draw(P);
  }
  function step(){
    if (!svg.isConnected || document.hidden) return; tick++;
    let show;
    if (st === 'g') {
      P.forEach((p, i) => { p[0] += V[i][0]; p[1] += V[i][1]; if (p[0] < PR || p[0] > 130 - PR) { V[i][0] *= -1; p[0] = Math.min(130 - PR, Math.max(PR, p[0])); } if (p[1] < PR || p[1] > 170 - PR) { V[i][1] *= -1; p[1] = Math.min(170 - PR, Math.max(PR, p[1])); } });
      show = P;
    } else {
      if (st === 'l') {
        // two neighbours slip around each other and change places
        if (!swap) {
          const pairs = []; P.forEach((a, i) => P.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 19.5) pairs.push([i, j]); }));
          const hot = pairs.filter(q => q.includes(HOT)), from = tick % 2 || !hot.length ? pairs : hot; swap = { p: from[Math.floor(Math.random() * from.length)], t: 0 };
        }
        const [i, j] = swap.p, a = P[i], b = P[j];
        if (!swap.m) swap.m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a.slice(), b.slice()];
        swap.t++; const q = swap.t / 10 * Math.PI, rot = c => [swap.m[0] + (c[0] - swap.m[0]) * Math.cos(q) - (c[1] - swap.m[1]) * Math.sin(q), swap.m[1] + (c[0] - swap.m[0]) * Math.sin(q) + (c[1] - swap.m[1]) * Math.cos(q)];
        P[i] = rot(swap.m[2]); P[j] = rot(swap.m[3]); if (swap.t >= 10) swap = null;
      }
      show = P.map(p => [p[0] + (Math.random() - .5) * 2.4, p[1] + (Math.random() - .5) * 2.4]);
    }
    trail.push(show[HOT].slice()); if (trail.length > 160) trail.shift(); draw(show);
  }
  function draw(pts){
    svg.innerHTML = `<rect width="170" height="190" rx="10" fill="#12202f"/><g transform="translate(20 10)"><rect width="130" height="170" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>${pts.map((p, i) => i === HOT ? '' : ball(Math.min(130 - PR, Math.max(PR, p[0])), Math.min(170 - PR, Math.max(PR, p[1])), PR)).join('')}${trail.length > 1 ? `<polyline points="${trail.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="#b45309" stroke-width="1.6" opacity=".75"/>` : ''}${ball(pts[HOT][0], pts[HOT][1], PR, '#facc15')}</g>`;
  }
  init(); lab();
})();

/* Explore 3: Check the Drawing */
(function(){
  const far = PPOS.g.slice(0, 16), R = [['g', far, PR, 'ok'], ['g', far.filter((_, i) => i % 5 !== 1 && i % 2 === 0 || i === 15 ), PR, 'n'], ['l', far.map(p => [p[0], 78 + p[1] * .5]).filter((_, i) => true), PR, 'p'], ['g', far, 11.5, 'z'], ['l', PPOS.l, PR, 'ok'], ['g', PPOS.s, PR, 'p']];
  R[1][1] = [0, 3, 5, 8, 10, 11, 13].map(i => far[i]);
  R[2][1] = far;
  const svg = document.getElementById('ck-svg'), bins = document.querySelectorAll('#ck-bins .bin'), fb = document.getElementById('ck-fb'), next = document.getElementById('ck-next'), score = document.getElementById('ck-score'), prog = document.getElementById('ck-prog');
  let i = 0, pts = 0, locked = false;
  function show(){
    locked = false; prog.style.width = (i / R.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    bins.forEach(b => { b.disabled = i >= R.length; b.classList.remove('right', 'wrong'); }); fb.className = 's-fb info';
    if (i >= R.length) { fb.innerHTML = `<b>${T.ckEnd(pts, R.length)}</b> ${T.ckTip}`; next.textContent = T.again; next.disabled = false; return; }
    const [k, p, r] = R[i];
    svg.innerHTML = '<rect width="310" height="225" rx="12" fill="#12202f"/>' + pbox(14, 40, PPOS.s) + pbox(166, 40, p, r) + `<text x="79" y="27" font-size="14" font-weight="800" fill="#e2e8f0" text-anchor="middle">${T.ckT[0]}</text><text x="231" y="27" font-size="14" font-weight="800" fill="#fde047" text-anchor="middle">${T.ckT[1][k]}</text>`;
    fb.innerHTML = T.ckAsk; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= R.length) return; locked = true;
    const a = R[i][3], ok = b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.ckW[i]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= R.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();
