/* Explore 1: Which Method? */
(function(){
  const P = { wool: 'sheep', beans: 'beans', stones: ['rock', 'sand'], flour: 'flour', mud: ['sand', 'water'], chalk: ['chalk', 'water'], iron: 'sand', nails: 'nail', salt: 'salt-shaker', sugar: 'sugar-bowl' };
  const K = { wool: 'hand', beans: 'hand', stones: 'sieve', flour: 'sieve', mud: 'filter', chalk: 'filter', iron: 'mag', nails: 'mag', salt: 'evap', sugar: 'evap' };
  G7.sort('me-box', { deck: Object.keys(P).map(k => ({ p: P[k], n: T.meI[k][0], c: T.meI[k][1], w: T.meI[k][2], k: K[k] })), bins: T.meBins, ask: T.meAsk, end: T.meEnd, tip: T.meTip }, T);
})();

/* Explore 2: Pure Water from Sea Water (temperatures at sea level; 100 ml of salt water) */
(function(){
  const $ = id => document.getElementById(id), N = [[95, 222], [152, 268], [70, 60], [222, 112], [264, 222], [392, 294]];
  let step = 0, got = 0, left = 100, cool = true, hotOnce = false, part = -1;
  const temp = () => Math.min(100, 22 + step * 26);
  const say = (c, h) => { $('di-fb').className = 's-fb ' + c; $('di-fb').innerHTML = h; };
  const pick = i => { part = i; say('info', `<b>${i + 1}. ${T.diParts[i][0]}:</b> ${T.diParts[i][1]}`); draw(); };
  $('di-parts').innerHTML = T.diParts.map((p, i) => `<button type="button" data-v="${i}" aria-pressed="false">${i + 1}. ${p[0]}</button>`).join('');
  $('di-parts').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.v); });
  function draw(f){
    const t = temp(), boil = t >= 100, on = step > 0 && left > 10, lv = 226 - left * .62, top = Math.max(lv, 160);
    let s = '<rect width="440" height="330" rx="12" fill="#12151d"/><path d="M20 318H420" stroke="#475569" stroke-width="4"/><path d="M50 238H140M60 238L46 316M130 238L144 316" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>';
    s += '<rect x="84" y="276" width="22" height="40" rx="3" fill="#64748b"/>' + (on ? '<path d="M95 276Q76 258 95 238Q114 258 95 276Z" fill="#f97316"/><path d="M95 276Q87 265 95 254Q103 265 95 276Z" fill="#fde047"/>' : '');
    // flask, side arm and condenser
    s += `<clipPath id="di-c"><circle cx="95" cy="186" r="46"/></clipPath><rect x="45" y="${top}" width="100" height="80" fill="${left <= 10 ? '#e2e8f0' : '#3b82c4'}" clip-path="url(#di-c)" opacity=".85"/>`;
    if (left <= 10) s += '<rect x="45" y="218" width="100" height="20" fill="#f8fafc" clip-path="url(#di-c)"/>';
    else if (boil) s += [[76, 206, 6], [95, 214, 7], [112, 204, 6], [88, 196, 5], [104, 192, 5]].map(([x, y, r]) => y - r > top ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#e0f2fe" fill-opacity=".5" stroke="#f0f9ff"/>` : '').join('');
    s += '<path d="M83 142V62M107 142V100L356 204M107 88V62M107 88L360 193" stroke="#dbeafe" stroke-width="3" fill="none"/><path d="M83 142A46 46 0 1 0 107 142" stroke="#dbeafe" stroke-width="3" fill="none"/><rect x="80" y="54" width="30" height="13" rx="3" fill="#a16207"/>';
    s += `<path d="M158 95L170 78L318 140L306 180L156 118Z" fill="${cool ? '#38bdf8' : '#f87171'}" opacity=".28"/><path d="M156 106L166 76L320 140L306 186L150 121Z" stroke="${cool ? '#7dd3fc' : '#fca5a5'}" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
    s += `<path d="M300 182L294 206M180 82L188 58" stroke="${cool ? '#7dd3fc' : '#64748b'}" stroke-width="9" stroke-linecap="round"/>` + (cool ? '<path d="M294 236V216M288 223L294 214L300 223M188 48V32M182 39L188 30L194 39" stroke="#7dd3fc" stroke-width="3" fill="none" stroke-linecap="round"/>' : '');
    s += `<path d="M95 40V128" stroke="#f1f5f9" stroke-width="7" stroke-linecap="round"/><path d="M95 ${126 - t * .7}V128" stroke="#dc2626" stroke-width="3.5"/><circle cx="95" cy="128" r="5" fill="#dc2626"/><text x="112" y="46" font-size="17" font-weight="800" fill="#fff">${t} °C</text>`;
    if (boil && on) { s += [[90, 112], [100, 98], [130, 106], [150, 114]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f0f9ff" opacity=".8"/>`).join('');
      if (cool) s += [[200, 137], [235, 152], [270, 166], [310, 183], [345, 197]].map(([x, y]) => `<path d="M${x} ${y - 5}q-5 7 0 9q5 -2 0 -9z" fill="#7dd3fc"/>`).join('') + '<path d="M362 214q-6 9 0 12q6 -3 0 -12z" fill="#7dd3fc"/>';
      else s += [[200, 134], [240, 151], [280, 167], [320, 184]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#f0f9ff"/>`).join('') + [366, 384, 402].map(x => `<path d="M${x} 190q-9 -11 0 -21t0 -22" stroke="#e2e8f0" stroke-width="3" fill="none" opacity=".65" stroke-linecap="round"/>`).join(''); }
    // receiving beaker
    s += `<rect x="340" y="${312 - got * .72}" width="56" height="${got * .72}" fill="#60a5fa" opacity=".85"/><path d="M336 240V308Q336 314 342 314H394Q400 314 400 308V240" stroke="#dbeafe" stroke-width="3" fill="none"/>`;
    s += N.map(([x, y], i) => `<g class="hot" tabindex="0" role="button" data-k="${i}" aria-label="${i + 1}. ${T.diParts[i][0]}"><circle cx="${x}" cy="${y}" r="20" fill="transparent"/><circle cx="${x}" cy="${y}" r="13" fill="${part === i ? '#facc15' : '#1e293b'}" stroke="#facc15" stroke-width="2"/><text x="${x}" y="${y + 5.5}" font-size="16" font-weight="900" text-anchor="middle" fill="${part === i ? '#111' : '#fde047'}">${i + 1}</text></g>`).join('');
    $('di-svg').innerHTML = s;
    $('di-svg').querySelectorAll('.hot').forEach(g => G7.tap(g, () => { pick(+g.dataset.k); $('di-svg').querySelector(`[data-k="${g.dataset.k}"]`).focus({ preventScroll: true }); }));
    $('di-parts').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === part));
    $('di-cool').textContent = T.diCool(cool); $('di-cool').setAttribute('aria-pressed', cool); $('di-go').disabled = left <= 10;
  }
  $('di-go').addEventListener('click', () => {
    if (left <= 10) return; part = -1; step++;
    if (temp() < 100) { say('info', T.diWarm(temp())); return draw(); }
    left -= 15; got += cool ? 15 : 3; if (!cool) hotOnce = true;
    if (left <= 10) say(hotOnce ? 'bad' : 'good', hotOnce ? T.diLost(got) : T.diDone(got)); else say(cool ? 'info' : 'bad', cool ? T.diRun(got) : T.diHot);
    draw();
  });
  $('di-cool').addEventListener('click', () => { cool = !cool; draw(); });
  const reset = () => { step = 0; got = 0; left = 100; cool = true; hotOnce = false; part = -1; say('info', T.diStart); draw(); };
  $('di-new').addEventListener('click', reset); reset();
})();

/* Explore 3: Rescue All Five */
(function(){
  const $ = id => document.getElementById(id), J = ['iron', 'sand', 'eth', 'water', 'salt'], C = { iron: '#94a3b8', sand: '#d6a55c', eth: '#c4b5fd', water: '#60a5fa', salt: '#f8fafc' };
  let M, P, G, n; // in the beaker, on the filter paper, collected
  $('al-tools').innerHTML = T.alTools.map(([k, l]) => `<button class="btn" type="button" data-v="${k}">${l}</button>`).join('');
  const say = (c, h) => { $('al-fb').className = 's-fb ' + c; $('al-fb').innerHTML = h; };
  const dots = (x, y, w, h, k, c, r) => Array.from({ length: k }, (_, i) => `<circle cx="${(x + (i * 37 % 97) / 97 * w).toFixed(1)}" cy="${(y + (i * 53 % 89) / 89 * h).toFixed(1)}" r="${r}" fill="${c}"/>`).join('');
  function draw(){
    const liq = M.has('water'), lv = M.has('eth') ? 52 : 78;
    let s = '<rect width="420" height="300" rx="12" fill="#12151d"/>';
    if (liq) s += `<rect x="44" y="${lv}" width="132" height="${158 - lv}" fill="${M.has('eth') ? '#6f8fd6' : '#4f9bd9'}" opacity=".7"/>`;
    if (M.has('sand')) s += '<path d="M44 158V138Q80 126 112 134T176 136V158Z" fill="#d6a55c"/>';
    if (M.has('iron')) s += dots(50, 128, 120, 26, 34, '#374151', 2.4) + dots(50, 128, 120, 26, 12, '#e5e7eb', 1.2);
    if (M.has('salt')) s += dots(52, lv + 8, 116, (M.has('sand') ? 120 : 146) - lv, 16, '#fff', 1.6);
    s += '<path d="M38 30H182M44 30V152Q44 160 52 160H168Q176 160 176 152V30" stroke="#dbeafe" stroke-width="3" fill="none"/>';
    s += '<path d="M236 40H372L314 112V150H294V112Z" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linejoin="round"/>';
    if (P.size) s += '<path d="M250 46H358L304 108Z" fill="#f1f5f9"/>' + (P.has('sand') ? '<path d="M272 72H336L304 106Z" fill="#d6a55c"/>' : '') + (P.has('iron') ? dots(284, 74, 38, 14, 20, '#374151', 2.2) : '');
    J.forEach((k, i) => { const x = 20 + i * 78, g = G.has(k); s += (g ? `<rect x="${x + 3}" y="${k === 'salt' || k === 'iron' ? 240 : 222}" width="62" height="${k === 'salt' || k === 'iron' ? 27 : 45}" rx="4" fill="${C[k]}"/>` : '') + `<path d="M${x + 6} 192H${x + 62}M${x + 10} 192V200Q${x} 204 ${x} 212V262Q${x} 270 ${x + 8} 270H${x + 60}Q${x + 68} 270 ${x + 68} 262V212Q${x + 68} 204 ${x + 58} 200V192" stroke="${g ? '#4ade80' : '#64748b'}" stroke-width="3" fill="none"/><text x="${x + 34}" y="290" font-size="15" font-weight="800" fill="${g ? '#86efac' : '#cbd5e1'}" text-anchor="middle">${T.alN[k]}</text>`; });
    $('al-svg').innerHTML = s; $('al-n').textContent = T.alSteps(n);
    $('al-tools').querySelectorAll('button').forEach(b => { b.disabled = G.size === 5; });
  }
  const take = (...k) => k.forEach(x => { M.delete(x); P.delete(x); G.add(x); });
  const A = {
    mag(){ if (M.has('iron')) { take('iron'); return ['good', T.alMag]; } if (P.has('iron')) { take('iron', 'sand'); return ['good', T.alMagP]; } return ['bad', T.alMagNo]; },
    sieve: () => ['bad', T.alSieve], evap: () => ['bad', T.alEvap],
    filter(){ if (!M.has('sand')) return ['bad', T.alFilNo]; if (M.has('iron')) { ['sand', 'iron'].forEach(k => { M.delete(k); P.add(k); }); return ['info', T.alFilB]; } take('sand'); return ['good', T.alFil]; },
    d78(){ if (M.has('sand')) return ['bad', T.alSolid]; if (!M.has('eth')) return ['bad', T.alD78No]; take('eth'); return ['good', T.alD78]; },
    d100(){ if (M.has('sand')) return ['bad', T.alSolid]; if (M.has('eth')) return ['bad', T.alEth]; if (!M.has('water')) return ['bad', T.alD78No]; take('water', 'salt'); return ['good', T.alD100]; }
  };
  $('al-tools').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || G.size === 5) return; n++; const [c, h] = A[b.dataset.v](); say(c, h + (G.size === 5 ? ' ' + T.alEnd(n) : '')); draw(); });
  const reset = () => { M = new Set(J); P = new Set(); G = new Set(); n = 0; say('info', T.alStart); draw(); };
  $('al-new').addEventListener('click', reset); reset();
})();

/* Explore 4: The Case of the Black Pen (each dye: colour, share of the solvent's height) */
(function(){
  const $ = id => document.getElementById(id), B = '#2f7bff', R = '#f43f5e', Y = '#facc15', V = '#a855f7', E = '#22c55e';
  const INK = [[[B, .88], [R, .55], [Y, .3]], [[B, .88], [V, .62]], [[E, .74], [R, .55], [V, .28]], [[B, .7], [R, .45], [Y, .9]]], L = 'ABCD';
  let inks, guilty, done, last = -1;
  const say = (c, h) => { $('cr-fb').className = 's-fb ' + c; $('cr-fb').innerHTML = h; };
  function draw(){
    const t = +$('cr-s').value, front = 176 * Math.sqrt(t / 20), y0 = 214;
    let s = '<rect width="420" height="290" rx="12" fill="#12151d"/><rect x="14" y="228" width="392" height="30" fill="#7c8fb8" opacity=".55"/>';
    s += [...inks, inks[guilty]].map((ink, i) => {
      const x = i < 4 ? 28 + i * 74 : 338, note = i === 4;
      let g = `<rect x="${x}" y="20" width="54" height="226" fill="${note ? '#fff3c9' : '#f8fafc'}"/><rect x="${x}" y="${y0 - front}" width="54" height="${246 - y0 + front}" fill="#93a8d0" opacity="${t ? .28 : 0}"/><path d="M${x} ${y0}H${x + 54}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>`;
      if (t < 2) g += `<circle cx="${x + 27}" cy="${y0}" r="7" fill="#111827"/>`;
      else g += ink.map(([c, f]) => `<ellipse cx="${x + 27}" cy="${y0 - front * f}" rx="${8 + t * .35}" ry="${6 + t * .16}" fill="${c}" opacity=".9"/>`).join('');
      return g + `<text x="${x + 27}" y="278" font-size="16" font-weight="900" fill="${note ? '#fde047' : '#e2e8f0'}" text-anchor="middle">${note ? T.crNote : L[i]}</text>`;
    }).join('');
    s += '<path d="M14 190V250Q14 260 24 260H396Q406 260 406 250V190M322 16V250" stroke="#94a3b8" stroke-width="2" fill="none" opacity=".7"/>';
    $('cr-svg').innerHTML = s; $('cr-s').setAttribute('aria-valuetext', t + ' min');
  }
  const ready = () => +$('cr-s').value >= 14;
  $('cr-ans').innerHTML = [...L].map((l, i) => `<button class="btn" type="button" data-v="${i}">${T.crPen} ${l}</button>`).join('');
  $('cr-ans').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || done) return; if (!ready()) return say('bad', T.crWait); const i = +b.dataset.v; if (i === guilty) { done = true; say('good', T.crOk(L[i])); } else say('bad', T.crBad(L[i])); });
  $('cr-s').addEventListener('input', () => { if (!done) say('info', +$('cr-s').value < 2 ? T.crStart : ready() ? T.crReady : T.crRun); draw(); });
  function fresh(){ inks = G7.mix(INK); do guilty = Math.floor(Math.random() * 4); while (guilty === last); last = guilty; done = false; $('cr-s').value = 0; say('info', T.crStart); draw(); }
  $('cr-new').addEventListener('click', fresh); fresh();
})();
