/* Explore 1: The Leaf Factory */
(function(){
  const svg = document.getElementById('lf-svg'), fb = document.getElementById('lf-fb');
  let light = 2, hour = 0, glu = 0, starch = 0, ran = false;
  const has = { water: true, air: true };
  segOn(document.getElementById('lf-light'), v => { light = +v; ran = false; draw(); });
  document.querySelectorAll('#lf-needs button').forEach(b => b.addEventListener('click', () => { has[b.dataset.v] = !has[b.dataset.v]; b.setAttribute('aria-pressed', has[b.dataset.v]); ran = false; draw(); }));
  document.getElementById('lf-go').addEventListener('click', () => {
    hour++;
    const why = []; if (!light) why.push(T.lfWhy.light); if (!has.water) why.push(T.lfWhy.water); if (!has.air) why.push(T.lfWhy.air);
    ran = !why.length;
    if (ran) {
      glu += light;
      let msg = T.lfMade(light) + (light === 1 ? ' ' + T.lfShadeMore : '');
      if (glu >= 6) { glu -= 4; starch++; msg += ' ' + T.lfStore; }
      fb.className = 's-fb good'; fb.innerHTML = msg;
    } else { fb.className = 's-fb bad'; fb.innerHTML = T.lfNone(why.join(' ')); }
    draw();
  });
  document.getElementById('lf-reset').addEventListener('click', () => { hour = glu = starch = 0; ran = false; fb.className = 's-fb info'; fb.innerHTML = T.lfStart; draw(); });
  const hex = (x, y, r) => `<polygon points="${[0, 1, 2, 3, 4, 5].map(i => (x + r * Math.cos(i * Math.PI / 3)).toFixed(1) + ',' + (y + r * Math.sin(i * Math.PI / 3)).toFixed(1)).join(' ')}" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>`;
  const arrow = (d, c, on) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" marker-end="url(#lf-${c.slice(1)})" opacity="${on ? 1 : 0.15}"/>`;
  const mk = c => `<marker id="lf-${c.slice(1)}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
  function draw(){
    document.getElementById('lf-hour').textContent = hour; document.getElementById('lf-glu').textContent = glu; document.getElementById('lf-st').textContent = starch;
    let s = `<defs>${['#fde047', '#cbd5e1', '#60a5fa', '#a7f3d0'].map(mk).join('')}</defs><rect width="300" height="290" rx="12" fill="${['#0b1220', '#17293f', '#1e3a5f'][light]}"/>`;
    s += light ? `<circle cx="50" cy="42" r="${light === 2 ? 24 : 18}" fill="#facc15" opacity="${light === 2 ? 1 : 0.6}"/>${light === 1 ? '<path d="M34 60h44a12 12 0 0 0 0-24a18 18 0 0 0-34-4a15 15 0 0 0-10 28z" fill="#94a3b8"/>' : ''}` : '<circle cx="50" cy="42" r="18" fill="#e2e8f0" opacity=".55"/><circle cx="58" cy="37" r="15" fill="#0b1220"/>';
    if (light) s += arrow('M78 58 L112 92', '#fde047', true) + (light === 2 ? arrow('M62 72 L92 108', '#fde047', true) : '');
    // stem and leaf
    s += '<path d="M150 282 L150 226" stroke="#15803d" stroke-width="10" stroke-linecap="round"/>';
    s += '<path d="M150 232 C 60 226 40 150 70 108 C 110 84 220 78 262 96 C 262 160 232 226 150 232Z" fill="#22a052" stroke="#14532d" stroke-width="3"/>';
    s += '<path d="M150 232 C 160 180 200 130 252 102 M158 200 C 130 180 100 160 78 152 M176 165 C 150 145 130 125 118 100 M172 178 C 200 178 224 170 240 160" fill="none" stroke="#14532d" stroke-width="2.5" opacity=".6"/>';
    s += arrow('M18 176 L58 166', '#cbd5e1', has.air) + `<text x="12" y="200" font-size="13" font-weight="800" fill="#cbd5e1" opacity="${has.air ? 1 : 0.3}">${T.lfCo2}</text>`;
    s += arrow('M172 280 L172 244', '#60a5fa', has.water) + `<text x="184" y="272" font-size="13" font-weight="800" fill="#93c5fd" opacity="${has.water ? 1 : 0.3}">${T.lfH2o}</text>`;
    s += arrow('M232 92 L256 58', '#a7f3d0', ran) + `<text x="288" y="44" font-size="13" font-weight="800" fill="#a7f3d0" text-anchor="end" opacity="${ran ? 1 : 0.3}">${T.lfO2}</text>`;
    for (let i = 0; i < glu; i++) s += hex(104 + (i % 3) * 26, 130 + Math.floor(i / 3) * 24, 9);
    for (let i = 0; i < Math.min(starch, 6); i++) { const x = 182 + (i % 3) * 24 - (i > 2 ? 8 : 0), y = 122 + Math.floor(i / 3) * 26; s += `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/><path d="M${x - 5} ${y}h10" stroke="#94a3b8" stroke-width="1.5"/>`; }
    svg.innerHTML = s;
  }
  fb.innerHTML = T.lfStart; draw();
})();

/* Explore 2: The Starch Lab */
(function(){
  const F = { rice: ['rice', 1], egg: ['boiled-egg', 0], potato: ['potato', 1], oil: ['cooking-oil', 0], bread: ['bread-loaf', 1], cheese: ['cheese', 0], flour: ['flour', 1], glucose: [null, 0] };
  const pick = document.getElementById('st-foods'), svg = document.getElementById('st-svg'), fb = document.getElementById('st-fb'), rows = document.getElementById('st-rows'), guess = document.querySelectorAll('#st-guess .bin');
  let cur = null, shown = false, res = {}, pts = 0, anim = 0;
  const sweet = (x, y, r) => `<rect x="${x - r}" y="${y - r * .6}" width="${r * 2}" height="${r * 1.2}" rx="${r * .35}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M${x - r * .5} ${y}h${r}" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>`;
  pick.innerHTML = Object.keys(F).map(k => `<button type="button" data-v="${k}" aria-pressed="false"><span class="e" aria-hidden="true">${F[k][0] ? STK(F[k][0]) : `<svg viewBox="0 0 46 46" width="46" height="46">${sweet(23, 23, 17)}</svg>`}</span>${T.stFoods[k]}</button>`).join('');
  pick.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    cur = b.dataset.v; shown = !!res[cur]; pick.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    guess.forEach(g => { g.disabled = shown; g.classList.remove('right', 'wrong'); });
    fb.className = 's-fb info'; fb.innerHTML = shown ? T.stWhy[cur] : T.stReady(T.stFoods[cur]); draw();
  }));
  guess.forEach(g => g.addEventListener('click', () => {
    if (!cur || shown) return; shown = true;
    const st = F[cur][1], ok = +g.dataset.v === st; if (ok) pts++;
    res[cur] = { st, ok };
    guess.forEach(x => { x.disabled = true; if (+x.dataset.v === st) x.classList.add('right'); else if (x === g) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad');
    const n = Object.keys(res).length;
    fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.stWhy[cur]}` + (n === Object.keys(F).length ? '<br>' + T.stDone(pts, n) : '');
    draw(); table();
  }));
  document.getElementById('st-reset').addEventListener('click', start);
  function table(){
    const ks = Object.keys(res);
    rows.innerHTML = ks.map(k => `<tr><td>${T.stFoods[k]}</td><td><i class="dot" style="background:${res[k].st ? '#1e1b4b' : '#a16207'}"></i>${res[k].st ? T.stBB : T.stBr}</td><td>${res[k].st ? T.stY : T.stN}</td></tr>`).join('') || '<tr><td>…</td><td></td><td></td></tr>';
    document.getElementById('st-score').textContent = `${pts} / ${ks.length}`;
  }
  function draw(){
    let s = '<rect width="300" height="220" rx="12" fill="#12202f"/><ellipse cx="150" cy="186" rx="112" ry="20" fill="#e2e8f0"/><ellipse cx="150" cy="182" rx="88" ry="13" fill="#cbd5e1"/>';
    // dropper with iodine solution
    s += '<g transform="translate(150 8)"><rect x="-9" y="0" width="18" height="20" rx="8" fill="#ef4444"/><path d="M-6 20h12v24l-4 12h-4l-4-12z" fill="#fef3c7" opacity=".95"/><path d="M-6 30h12v14l-4 12h-4l-4-12z" fill="#a16207"/></g>';
    if (cur) {
      s += F[cur][0] ? SVGE(150, 130, F[cur][0], 112) : sweet(150, 146, 42);
      if (shown) { const c = F[cur][1] ? '#1e1b4b' : '#a16207'; s += `<g class="pop-in" style="transform-origin:150px 132px"><path d="M130 128c-4-12 10-18 20-14c8-8 26 0 22 12c8 8-2 20-14 16c-8 8-30 2-28-14z" fill="${c}" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/></g>`; }
      else s += '<path d="M150 72c5 7 5 13 0 13s-5-6 0-13z" fill="#a16207"/>';
    }
    svg.innerHTML = s;
  }
  function start(){ cur = null; shown = false; res = {}; pts = 0; pick.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false')); guess.forEach(g => { g.disabled = false; g.classList.remove('right', 'wrong'); }); fb.className = 's-fb info'; fb.innerHTML = T.stStart; table(); draw(); }
  start();
})();

/* Explore 3: The Sealed Dome */
(function(){
  const svg = document.getElementById('dm-svg'), fb = document.getElementById('dm-fb'), g = document.getElementById('dm-g'), btns = document.querySelectorAll('#dm-needs button');
  let has, o, hour;
  const sync = () => btns.forEach(b => b.setAttribute('aria-pressed', has[b.dataset.v]));
  btns.forEach(b => b.addEventListener('click', () => { has[b.dataset.v] = !has[b.dataset.v]; if (b.dataset.v === 'mouse' && has.mouse && o < 5) o = 5; sync(); draw(); }));
  document.getElementById('dm-go').addEventListener('click', () => {
    hour++; let cls = 'info', m;
    const lit = has.plant && has.light;
    if (lit && has.mouse) { m = T.dmBal; cls = 'good'; }
    else if (lit) { if (o >= 9) { o = 9.5; m = T.dmFull; } else { o += 1; m = T.dmUp; cls = 'good'; } }
    else if (has.mouse) { o -= has.plant ? 1.5 : 1; m = has.plant ? T.dmBoth : T.dmUse; cls = 'bad'; if (o <= 2) { o = 2; has.mouse = false; sync(); m = T.dmOut; } }
    else if (has.plant) { o = Math.max(1, o - 0.5); m = T.dmPdark; }
    else m = T.dmNone;
    fb.className = 's-fb ' + cls; fb.innerHTML = m; draw();
  });
  document.getElementById('dm-reset').addEventListener('click', start);
  function draw(){
    document.getElementById('dm-hour').textContent = T.dmHour(hour);
    g.innerHTML = [[T.dmO, o, '#34d399'], [T.dmC, 10 - o, '#94a3b8']].map(r => `<div class="gauge"><span>${r[0]}</span><i><b style="width:${r[1] * 10}%;background:${r[2]}"></b></i></div>`).join('');
    let s = `<rect width="300" height="240" rx="12" fill="${has.light ? '#1e3a5f' : '#0b1220'}"/>`;
    if (has.light) s += '<circle cx="268" cy="32" r="18" fill="#facc15"/>';
    s += '<path d="M50 206 V110 a100 88 0 0 1 200 0 V206Z" fill="rgba(186,230,253,.10)" stroke="#bae6fd" stroke-width="3"/><path d="M74 108a78 66 0 0 1 40-50" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".4"/><rect x="38" y="206" width="224" height="14" rx="7" fill="#92694a"/>';
    // gas dots: green oxygen, grey carbon dioxide
    const n = Math.round(o * 1.6);
    for (let i = 0; i < 16; i++) { const x = 76 + (i * 47) % 150, y = 66 + (i * 31) % 66; s += `<circle cx="${x}" cy="${y}" r="4.5" fill="${i < n ? '#34d399' : '#94a3b8'}" opacity=".85"/>`; }
    if (has.plant) s += '<path d="M104 178 V120" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/><path d="M104 158c-30 2-36-18-34-26c22 0 34 10 34 26zM104 146c28 2 38-16 36-26c-24 0-36 10-36 26zM104 124c-12-8-12-22-4-30c12 6 14 20 4 30z" fill="#22c55e"/><path d="M84 178h40l-5 28h-30z" fill="#c2410c"/>';
    if (has.mouse) s += SVGE(196, 172, 'mouse', 72);
    svg.innerHTML = s;
  }
  function start(){ has = { plant: true, mouse: true, light: true }; o = 6; hour = 0; sync(); fb.className = 's-fb info'; fb.innerHTML = T.dmStart; draw(); }
  start();
})();
