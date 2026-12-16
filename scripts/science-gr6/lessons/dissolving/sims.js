const drnd = i => { const x = Math.sin(i * 127.1 + 8.1) * 43758.5; return x - Math.floor(x); };

/* Explore 1: The Dissolving Race (teaching model: times in seconds) */
(function(){
  const svg = document.getElementById('rc-svg'), go = document.getElementById('rc-go'), fb = document.getElementById('rc-fb'), clock = document.getElementById('rc-clock'), rows = document.getElementById('rc-rows');
  let t = 'c', s = 0, g = 'k', left = 1, tm = null, k = 0; const res = [];
  const time = () => Math.round(80 * { c: 1, w: .6, h: .4 }[t] * (s ? 1 : 6) * (g === 'k' ? 1 : .4));
  const segs = [['rc-t', v => t = v], ['rc-s', v => s = +v], ['rc-g', v => g = v]];
  segs.forEach(([id, f]) => segOn(document.getElementById(id), v => { f(v); reset(); }));
  function lock(on){ go.disabled = on; segs.forEach(([id]) => document.querySelectorAll(`#${id} button`).forEach(b => b.disabled = on)); }
  function reset(){ left = 1; clock.textContent = '0 s'; fb.className = 's-fb info'; fb.innerHTML = T.rcStart; draw(); }
  go.addEventListener('click', () => {
    const N = time(); let i = 0; const steps = Math.max(14, Math.min(60, Math.round(N / 5))); lock(true); fb.className = 's-fb info'; fb.innerHTML = T.rcBusy;
    tm = setInterval(() => {
      i++; left = 1 - i / steps; k++; clock.textContent = Math.round(N * i / steps) + ' s'; draw();
      if (i >= steps) {
        clearInterval(tm); tm = null; lock(false); left = 0; draw();
        const key = t + s + g, old = res.findIndex(r => r[0] === key); if (old >= 0) res.splice(old, 1);
        res.push([key, [{ c: T.rcC, w: T.rcW, h: T.rcH }[t], s ? T.rcYes : T.rcNo, g === 'k' ? T.rcK : T.rcF].join(', '), N]); res.sort((a, b) => b[2] - a[2]); table();
        fb.className = 's-fb good'; fb.innerHTML = key === 'h1f' ? T.rcBest(N) : T.rcDone(N);
      }
    }, 90);
  });
  function table(){ rows.innerHTML = res.length ? res.map(r => `<tr><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('') : `<tr><td>${T.rcEmpty}</td><td></td></tr>`; }
  function draw(){
    const col = { c: '#7dd3fc', w: '#93d7e8', h: '#a9d8d0' }[t], n = Math.ceil((g === 'k' ? 34 : 170) * left), z = g === 'k' ? 7 : 2.8;
    let o = '<rect width="260" height="210" rx="12" fill="#12202f"/>' + `<path d="M70 70h112l-6 116q-1 8-9 8H85q-8 0-9-8z" fill="${col}"/>`;
    for (let i = 0; i < n; i++) {
      const q = g === 'k' ? z * (.6 + .4 * left) : z; let x, y;
      if (tm && s) { x = 84 + ((drnd(i) * 82 + k * 9) % 82); y = 92 + ((drnd(i + 300) * 88 + k * 5 * (i % 2 ? 1 : -1) + 880) % 88); }
      else { x = 84 + drnd(i) * 80; y = 190 - q - drnd(i + 300) * (6 + 16 * (1 - Math.abs(drnd(i) - .5) * 1.6)); }
      o += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${q.toFixed(1)}" height="${q.toFixed(1)}" fill="#fff" stroke="#64748b" stroke-width=".6"/>`;
    }
    if (s) o += `<path d="M${120 + (tm ? Math.sin(k) * 14 : 0)} 160L178 16" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>`;
    o += '<path d="M66 34l10 152q1 8 9 8h82q8 0 9-8l10-152" fill="rgba(255,255,255,.04)" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
    if (t === 'h') o += '<g stroke="#e2e8f0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"><path d="M98 60q-6-8 0-15t0-15M124 60q-6-8 0-15t0-15"/></g>';
    const L = { c: 22, w: 48, h: 74 }[t];
    o += `<rect x="218" y="46" width="14" height="118" rx="7" fill="#f8fafc"/><circle cx="225" cy="172" r="13" fill="#ef4444"/><rect x="221" y="${160 - L}" width="8" height="${L + 8}" rx="4" fill="#ef4444"/>`;
    svg.innerHTML = o;
  }
  table(); reset();
})();

/* Explore 2: Is It a Fair Test? */
(function(){
  // [water ml, temperature, stirred, grain, teaspoons]
  const R = [[[125, 'c', 1, 'k', 1], [125, 'h', 1, 'k', 1], 't'], [[125, 'c', 0, 'f', 1], [125, 'h', 1, 'f', 1], 'x'], [[125, 'c', 1, 'k', 1], [125, 'c', 1, 'f', 1], 'g'], [[125, 'c', 0, 'k', 1], [125, 'c', 1, 'k', 1], 's'], [[125, 'c', 1, 'f', 1], [125, 'h', 1, 'f', 3], 'x'], [[125, 'c', 1, 'k', 1], [250, 'c', 1, 'f', 1], 'x'], [[125, 'h', 0, 'f', 1], [125, 'h', 1, 'f', 1], 's']];
  const pair = document.getElementById('fr-pair'), bins = document.querySelectorAll('#fr-bins .bin'), fb = document.getElementById('fr-fb'), next = document.getElementById('fr-next'), score = document.getElementById('fr-score'), prog = document.getElementById('fr-prog');
  let i = 0, pts = 0, locked = false;
  const glass = (g, q) => `<div><b>${T.frGl[q]}</b>${[T.frV.w(g[0]), T.frV[g[1]], T.frV[g[3]](g[4]), T.frV[g[2]]].join('<br>')}</div>`;
  function show(){
    locked = false; prog.style.width = (i / R.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info';
    bins.forEach(b => { b.disabled = i >= R.length; b.classList.remove('right', 'wrong'); });
    if (i >= R.length) { pair.innerHTML = `<div style="grid-column:1/-1;text-align:center"><b>${T.frEnd(pts, R.length)}</b></div>`; fb.innerHTML = T.frTip; next.textContent = T.again; next.disabled = false; return; }
    pair.innerHTML = glass(R[i][0], 0) + glass(R[i][1], 1); fb.innerHTML = T.frAsk; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= R.length) return; locked = true; const a = R[i][2], ok = b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.frW[i]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= R.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();

/* Explore 3: Draw the Graph */
(function(){
  const D = [[80, 50, 30], [90, 60, 40]], COL = ['#60a5fa', '#facc15', '#fb7185'];
  const seg = document.getElementById('gr-seg'), svg = document.getElementById('gr-svg'), fb = document.getElementById('gr-fb'), adj = document.getElementById('gr-adj'), rows = document.getElementById('gr-rows');
  let d = 0; const v = [[10, 10, 10], [10, 10, 10]];
  seg.innerHTML = T.grSet.map((n, i) => `<button type="button" data-v="${i}" aria-pressed="${!i}">${n}</button>`).join('');
  segOn(seg, x => { d = +x; show(); });
  function show(){
    document.getElementById('gr-h1').textContent = T.grSet[d]; rows.innerHTML = D[d].map((n, i) => `<tr><td>${T.grL[d][i]}</td><td>${n}</td></tr>`).join('');
    adj.innerHTML = D[d].map((_, i) => `<div class="adj"><span>${T.grL[d][i]}</span><span><button type="button" data-i="${i}" data-s="-10" aria-label="${T.grLess(T.grL[d][i])}">−</button><button type="button" data-i="${i}" data-s="10" aria-label="${T.grMore(T.grL[d][i])}">+</button></span></div>`).join('');
    adj.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; v[d][i] = Math.max(0, Math.min(100, v[d][i] + +b.dataset.s)); fb.className = 's-fb info'; fb.innerHTML = T.grStart; draw(); }));
    fb.className = 's-fb info'; fb.innerHTML = T.grStart; draw();
  }
  document.getElementById('gr-check').addEventListener('click', () => { const i = D[d].findIndex((n, j) => n !== v[d][j]); fb.className = 's-fb ' + (i < 0 ? 'good' : 'bad'); fb.innerHTML = i < 0 ? T.grOk[d] : T.grBad(T.grL[d][i]); });
  function draw(){
    const Y = n => 198 - n * 1.64;
    let s = '<rect width="300" height="240" rx="12" fill="#0b1220"/>' + Array.from({ length: 11 }, (_, i) => `<path d="M48 ${Y(i * 10)}H288" stroke="${i ? '#334155' : '#cbd5e1'}"/><text x="42" y="${Y(i * 10) + 4}" font-size="11.5" fill="#cbd5e1" text-anchor="end">${i * 10}</text>`).join('');
    s += v[d].map((n, i) => `<rect x="${66 + i * 76}" y="${Y(n)}" width="50" height="${Math.max(0, 198 - Y(n))}" fill="${COL[i]}" style="transition:all .15s"/><text x="${91 + i * 76}" y="215" font-size="13" font-weight="700" fill="#e2e8f0" text-anchor="middle">${T.grL[d][i]}</text>`).join('');
    s += `<text x="10" y="19" font-size="12" font-weight="700" fill="#e2e8f0">${T.grY}</text><text x="168" y="233" font-size="12.5" font-weight="700" fill="#fde047" text-anchor="middle">${T.grSet[d]}</text>`;
    svg.innerHTML = s;
  }
  show();
})();
