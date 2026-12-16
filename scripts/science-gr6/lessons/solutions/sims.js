const prnd = i => { const x = Math.sin(i * 127.1 + 3.3) * 43758.5; return x - Math.floor(x); };

/* Explore 1: Will It Dissolve? */
(function(){
  // soluble, water colour after stirring, piece colour, piece size, pieces on the bottom, cloudy
  const D = { salt: [1, '#7dd3fc', '#fff', 1.8, 0, 0], sugar: [1, '#7dd3fc', '#f8fafc', 2.4, 0, 0], sand: [0, '#86cfee', '#d9b779', 2.6, 150, 0], meal: [0, '#e9e2bf', '#f5e6a8', 2.2, 150, 1], flour: [0, '#eef0ec', '#fff', 1.4, 110, 1], samp: [0, '#8fd3f2', '#f8efcf', 6.5, 26, 0], curry: [0, '#e2b04a', '#d97706', 1.7, 120, 1], custard: [0, '#f6e7a1', '#fde68a', 1.5, 110, 1] };
  const pick = document.getElementById('ds-pick'), svg = document.getElementById('ds-svg'), fb = document.getElementById('ds-fb'), bins = document.querySelectorAll('#ds-bins .bin'), rows = document.getElementById('ds-rows'), keys = Object.keys(D);
  let cur, res, pts;
  pick.innerHTML = keys.map(k => `<button type="button" data-v="${k}" aria-pressed="false">${T.dsN8[k]}</button>`).join('');
  segOn(pick, v => { cur = v; fb.className = 's-fb info'; fb.innerHTML = v in res ? T.dsW[v] : T.dsReady(T.dsN8[v]); draw(); });
  bins.forEach(b => b.addEventListener('click', () => {
    if (!cur || cur in res) return; const ok = +b.dataset.v === D[cur][0]; res[cur] = ok; if (ok) pts++;
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); const n = Object.keys(res).length;
    fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.dsW[cur]}${n === keys.length ? T.dsDone(pts, n) : ''}`; draw(); if (!ok) b.classList.add('wrong');
  }));
  document.getElementById('ds-reset').addEventListener('click', start);
  function start(){ cur = null; res = {}; pts = 0; pick.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')); fb.className = 's-fb info'; fb.innerHTML = T.dsStart; draw(); }
  function draw(){
    const done = cur in res, d = cur && D[cur];
    bins.forEach(b => { b.disabled = !cur || done; b.classList.remove('wrong'); b.classList.toggle('right', !!done && +b.dataset.v === d[0]); });
    rows.innerHTML = Object.keys(res).map(k => `<tr><td>${T.dsN8[k]}</td><td>${D[k][0] ? T.dsClear : D[k][5] ? T.dsCloud : T.dsSink}</td><td>${D[k][0] ? T.dsYes : T.dsNo}</td></tr>`).join('') || '<tr><td>…</td><td></td><td></td></tr>';
    document.getElementById('ds-score').textContent = `${pts} / ${Object.keys(res).length}`;
    let s = '<rect width="260" height="210" rx="12" fill="#12202f"/>' + `<path d="M82 70h96l-6 116q-1 8-9 8H97q-8 0-9-8z" fill="${done ? d[1] : '#7dd3fc'}"/>`;
    if (done && d[5]) for (let i = 0; i < 60; i++) s += `<circle cx="${(90 + prnd(i) * 80).toFixed(1)}" cy="${(78 + prnd(i + 70) * 100).toFixed(1)}" r="${d[3]}" fill="${d[2]}" stroke="#0002"/>`;
    if (done) for (let i = 0; i < d[4]; i++) { const h = d[3]; s += `<circle cx="${(94 + prnd(i + 9) * 72).toFixed(1)}" cy="${(190 - h - prnd(i + 200) * (h > 5 ? 20 : 12)).toFixed(1)}" r="${h}" fill="${d[2]}" stroke="#8a6a35" stroke-width=".5"/>`; }
    s += '<path d="M78 34l10 152q1 8 9 8h66q8 0 9-8l10-152" fill="rgba(255,255,255,.05)" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
    if (cur && !done) { // a spoon with the solid, waiting above the water
      s += '<path d="M150 40L222 14" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/><ellipse cx="130" cy="47" rx="26" ry="9" fill="#cbd5e1"/>';
      for (let i = 0; i < (d[3] > 5 ? 7 : 46); i++) s += `<circle cx="${(112 + prnd(i) * 36).toFixed(1)}" cy="${(44 - prnd(i + 30) * (9 - Math.abs(prnd(i) - .5) * 12)).toFixed(1)}" r="${Math.min(d[3], 4.5)}" fill="${d[2]}" stroke="#64748b" stroke-width=".5"/>`;
    }
    if (done) s += '<path d="M140 168L196 18" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" opacity=".9"/><ellipse cx="137" cy="174" rx="7" ry="12" transform="rotate(20 137 174)" fill="#cbd5e1" opacity=".9"/>';
    svg.innerHTML = s;
  }
  start();
})();

/* Explore 2: Spoon by Spoon (about 36 g of salt dissolves in 100 ml of water) */
(function(){
  const svg = document.getElementById('sa-svg'), fb = document.getElementById('sa-fb'), add = document.getElementById('sa-add'), rows = document.getElementById('sa-rows');
  let w = 100, g = 0; const done = {}; const cap = () => w * .36;
  segOn(document.getElementById('sa-water'), v => { w = +v; reset(); });
  document.getElementById('sa-reset').addEventListener('click', reset);
  add.addEventListener('click', () => {
    const was = g > cap(); g += 5; const full = g > cap();
    if (full) done[w] = cap();
    fb.className = 's-fb ' + (full ? 'info' : 'good'); fb.innerHTML = full ? (was ? T.saMore : T.saFull(Math.round(cap()))) + (Object.keys(done).length > 1 && !was ? T.saRule : '') : T.saOk; draw();
  });
  function reset(){ g = 0; fb.className = 's-fb info'; fb.innerHTML = T.saStart; draw(); }
  function draw(){
    const un = Math.max(0, g - cap()), dis = Math.min(g, cap());
    document.getElementById('sa-n').textContent = g; document.getElementById('sa-b').textContent = Math.round(un); add.disabled = un >= 15;
    rows.innerHTML = [50, 100, 150].map(x => `<tr><td>${x} ml</td><td>${x in done ? T.saAbout(Math.round(done[x])) : '?'}</td></tr>`).join('');
    const h = w * .9, top = 190 - h;
    let s = '<rect width="300" height="220" rx="12" fill="#12202f"/>' + `<path d="M26 ${top}h98V182q0 8-8 8H34q-8 0-8-8z" fill="#7dd3fc"/>`;
    for (let i = 0; i < un * 9; i++) { const x = prnd(i + 4); s += `<rect x="${(34 + x * 78).toFixed(1)}" y="${(186 - prnd(i + 90) * (3 + un * .9) * (1 - Math.abs(x - .5) * 1.2)).toFixed(1)}" width="3" height="3" fill="#fff" stroke="#94a3b8" stroke-width=".4"/>`; }
    s += '<path d="M22 34v148q0 12 12 12h82q12 0 12-12V34" fill="rgba(255,255,255,.04)" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>' + [50, 100, 150].map(v => `<path d="M112 ${190 - v * .9}h16" stroke="#e2e8f0" stroke-width="2"/><text x="132" y="${194 - v * .9}" font-size="11" font-weight="700" fill="#e2e8f0">${v}</text>`).join('');
    // particle view: water particles with solute particles between them; the share of salt grows until saturated
    s += `<path d="M112 170L172 72M112 178L176 158" stroke="#64748b" stroke-dasharray="4 4"/><circle cx="222" cy="112" r="64" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/><clipPath id="sa-cp"><circle cx="222" cy="112" r="62"/></clipPath><g clip-path="url(#sa-cp)">`;
    let q = 0; const share = dis / cap() * 13;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const x = 162 + c * 17 + (r % 2 ? 8 : 0) + (prnd(r * 9 + c) - .5) * 3, y = 54 + r * 16.5 + (prnd(r * 5 + c * 3) - .5) * 3; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.6" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1"/>`; }
    [[222, 112], [196, 92], [248, 130], [206, 138], [240, 84], [182, 120], [262, 104], [222, 70], [226, 154], [198, 66], [252, 150], [180, 146], [262, 74]].forEach(p => { if (q++ < Math.round(share)) s += `<circle cx="${p[0]}" cy="${p[1]}" r="4.6" fill="#f472b6" stroke="#831843" stroke-width="1"/>`; });
    s += `</g><circle cx="182" cy="194" r="6" fill="#60a5fa"/><text x="192" y="198" font-size="12" font-weight="700" fill="#e2e8f0">${T.saLW}</text><circle cx="240" cy="194" r="5" fill="#f472b6"/><text x="249" y="198" font-size="12" font-weight="700" fill="#e2e8f0">${T.saLS}</text><text x="222" y="36" font-size="13" font-weight="800" fill="#e2e8f0" text-anchor="middle">${T.saView}</text>`;
    svg.innerHTML = s;
  }
  reset();
})();

/* Explore 3: Get the Salt Back */
(function(){
  const seg = document.getElementById('gb-seg'), svg = document.getElementById('gb-svg'), fb = document.getElementById('gb-fb'), go = document.getElementById('gb-go');
  let m = 'f', w, day;
  seg.innerHTML = Object.keys(T.gbM).map(k => `<button type="button" data-v="${k}" aria-pressed="${k === m}">${T.gbM[k]}</button>`).join('');
  segOn(seg, v => { m = v; reset(); }); document.getElementById('gb-reset').addEventListener('click', reset);
  const dis = () => Math.min(10, w * .36);
  go.addEventListener('click', () => {
    day++;
    if (m === 'f') { fb.className = 's-fb bad'; fb.innerHTML = T.gbF; }
    else if (m === 's') { fb.className = 's-fb bad'; fb.innerHTML = T.gbS; }
    else { w = Math.max(0, w - 20); const c = 10 - dis(); fb.className = 's-fb ' + (c ? 'good' : 'info'); fb.innerHTML = !w ? T.gbE3 : c > 0 ? T.gbE2 : T.gbE1; }
    draw();
  });
  function reset(){ w = 100; day = 0; fb.className = 's-fb info'; fb.innerHTML = T.gbStart; draw(); }
  function draw(){
    const c = 10 - dis(), f1 = x => String(Math.round(x * 10) / 10).replace('.', document.documentElement.lang === 'af' ? ',' : '.');
    document.getElementById('gb-w').textContent = w; document.getElementById('gb-d').textContent = f1(dis()); document.getElementById('gb-c').textContent = f1(c);
    go.textContent = T.gbGo[m]; go.disabled = (m === 'f' && day > 0) || (m === 's' && day > 2) || (m === 'e' && !w);
    let s = '<rect width="300" height="210" rx="12" fill="#12202f"/>';
    if (m === 'f') {
      s += '<path d="M96 30h108l-44 58v30h-20V88z" fill="rgba(226,232,240,.12)" stroke="#e2e8f0" stroke-width="3" stroke-linejoin="round"/><path d="M104 34h92l-46 52z" fill="#fff7ed" stroke="#d6d3d1"/>';
      s += day ? '<path d="M112 152h76v36q0 8-8 8h-60q-8 0-8-8z" fill="#7dd3fc"/><path d="M150 122q5 8 0 12q-5-4 0-12z" fill="#7dd3fc"/>' : '<path d="M114 45h72l-36 40z" fill="#7dd3fc" opacity=".85"/>';
      s += '<path d="M108 130v58q0 12 12 12h60q12 0 12-12v-58" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>';
    } else if (m === 's') {
      s += '<path d="M104 70h92v112q0 10-10 10h-72q-10 0-10-10z" fill="#7dd3fc"/><path d="M100 40v142q0 14 14 14h72q14 0 14-14V40" fill="none" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>' + `<text x="250" y="60" font-size="30" font-weight="800" fill="#fde047" text-anchor="middle">${day}</text><path d="M236 70h28" stroke="#fde047" stroke-width="3"/>`;
    } else {
      s += '<circle cx="252" cy="40" r="20" fill="#facc15"/>';
      const d = w / 100 * 46, y = 172 - d;
      if (w) s += `<path d="M${70 - d * .35} ${y}H${230 + d * .35}L226 172H74z" fill="#7dd3fc"/><g stroke="#bae6fd" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"><path d="M110 ${y - 14}q-6-8 0-16t0-16M150 ${y - 14}q-6-8 0-16t0-16M190 ${y - 14}q-6-8 0-16t0-16"/></g>`;
      for (let i = 0; i < Math.round(c * 5); i++) { const x = 80 + prnd(i + 6) * 134, z = 5 + prnd(i + 60) * 4, yy = 171 - z - prnd(i + 33) * c * .7; s += `<rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}" fill="#fff" stroke="#94a3b8" stroke-width="1"/>`; }
      s += '<path d="M50 120L70 176h160l20-56" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    svg.innerHTML = s;
  }
  reset();
})();
