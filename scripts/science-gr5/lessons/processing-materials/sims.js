/* Explore 1: Concrete Mixer */
(function(){
  const ING = [['cement', 'cement-bag', 1], ['sand', 'sand', 2], ['gravel', 'rock', 3], ['water', 'water', 1]];
  const svg = document.getElementById('cm-svg'), fb = document.getElementById('cm-fb'), ctl = document.getElementById('cm-controls');
  const amt = { cement: 1, sand: 2, gravel: 3, water: 1 };
  let state = 'mix', result = null;
  ctl.insertAdjacentHTML('afterbegin', ING.map(([k, st]) => `<div class="mixrow"><span>${STK(st)}${T.ing[k]}</span><input class="slider" type="range" min="0" max="${k === 'water' ? 4 : 6}" step="1" value="${amt[k]}" data-k="${k}" aria-label="${T.ing[k]}"><b id="cm-${k}">${amt[k]}</b></div>`).join('') + `<div class="ctl-l" data-k="unit">${T.unit}</div>`);
  ctl.querySelectorAll('input[data-k]').forEach(inp => inp.addEventListener('input', () => { amt[inp.dataset.k] = +inp.value; document.getElementById('cm-' + inp.dataset.k).textContent = inp.value; state = 'mix'; result = null; fb.className = 's-fb info'; fb.innerHTML = T.s1start; draw(); }));
  document.getElementById('cm-mix').addEventListener('click', () => { result = judge(); state = 'set'; fb.className = 's-fb ' + (result === 'good' ? 'good' : 'bad'); fb.innerHTML = T.res[result]; draw(); });
  document.getElementById('cm-reset').addEventListener('click', () => { Object.assign(amt, { cement: 1, sand: 2, gravel: 3, water: 1 }); ctl.querySelectorAll('input[data-k]').forEach(i => { i.value = amt[i.dataset.k]; document.getElementById('cm-' + i.dataset.k).textContent = i.value; }); state = 'mix'; result = null; fb.className = 's-fb info'; fb.innerHTML = T.s1start; draw(); });
  function judge(){
    const { cement: c, sand: s, gravel: g, water: w } = amt;
    if (!c) return 'noCement';
    if (!w) return 'noWater';
    if (w > c * 1.5) return 'tooWet';
    if (w < c * 0.6) return 'tooDry';
    if (s + g === 0) return 'onlyCement';
    if ((s + g) / c > 7) return 'weak';
    return 'good';
  }
  function draw(){
    let s = '<rect width="300" height="240" rx="12" fill="#14171d"/><rect y="200" width="300" height="40" fill="#2a2620"/>';
    if (state === 'mix') {
      // wheelbarrow mix
      const wet = amt.water / Math.max(1, amt.cement), col = !amt.water ? '#a8a29e' : wet > 1.5 ? '#78716c' : '#8f8a84';
      s += '<path d="M60 120 L240 120 L220 176 L80 176Z" fill="#dc2626"/><circle cx="150" cy="196" r="14" fill="#1f2937" stroke="#94a3b8" stroke-width="3"/><path d="M60 120 L30 100 M240 120 L270 100" stroke="#a16207" stroke-width="6" stroke-linecap="round"/>';
      s += `<path d="M72 122 Q150 ${wet > 1.5 ? 118 : 96} 228 122Z" fill="${col}"/>`;
      for (let k = 0; k < amt.gravel * 4; k++) s += `<circle cx="${84 + (k * 29) % 140}" cy="${114 - (k * 7) % 12}" r="3" fill="#57534e"/>`;
      if (wet > 1.5) s += '<path d="M90 120 Q150 126 210 120" stroke="#93c5fd" stroke-width="3" fill="none" opacity=".7"/>';
      s += `<text x="150" y="40" font-size="14" font-weight="800" fill="#e2e8f0" text-anchor="middle">${T.ratio(amt.cement, amt.sand, amt.gravel, amt.water)}</text>`;
    } else {
      // set block and a load test
      const good = result === 'good', loose = result === 'noCement' || result === 'noWater';
      if (loose) { for (let k = 0; k < 40; k++) s += `<circle cx="${90 + (k * 31) % 120}" cy="${196 - (k * 13) % 26}" r="${3 + k % 3}" fill="${k % 3 ? '#a8a29e' : '#57534e'}"/>`; }
      else {
        s += `<rect x="80" y="120" width="140" height="80" rx="4" fill="${good ? '#9ca3af' : '#a8a29e'}"/>`;
        if (!good) s += '<path d="M110 120 L124 150 L114 176 L130 200 M180 120 L170 146 L188 170" stroke="#1f2937" stroke-width="3" fill="none"/>';
        s += `<rect x="110" y="${good ? 86 : 100}" width="80" height="${good ? 34 : 20}" rx="3" fill="#475569"/><text x="150" y="${good ? 108 : 114}" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">${good ? '500 kg' : '50 kg'}</text>`;
      }
      s += `<text x="150" y="40" font-size="14" font-weight="800" fill="${good ? '#86efac' : '#fda4af'}" text-anchor="middle">${T.after7}</text>`;
    }
    svg.innerHTML = s;
  }
  fb.innerHTML = T.s1start; draw();
})();

/* Explore 2: Kitchen Lab */
(function(){
  const R = {
    glue: { ing: ['flour', 'water'], steps: ['mix'], out: 'glass-jar' },
    bread: { ing: ['flour', 'water', '🧂'], steps: ['mix', 'knead', 'bake'], out: 'bread-loaf' },
    jelly: { ing: ['🍓', 'water'], steps: ['mix', 'cool'], out: 'jelly' }
  };
  const ALLP = ['mix', 'knead', 'bake', 'cool'];
  const stage = document.getElementById('kl-stage'), ing = document.getElementById('kl-ing'), procs = document.getElementById('kl-procs'), fb = document.getElementById('kl-fb'), table = document.getElementById('kl-table');
  let r = 'glue', done = 0;
  segOn(document.getElementById('kl-recipe'), v => { r = v; done = 0; render(); fb.className = 's-fb info'; fb.innerHTML = T.s2start(T['r' + v[0].toUpperCase() + v.slice(1)]); });
  function render(){
    const rec = R[r];
    ing.innerHTML = rec.ing.map(k => `<span>${STK(k === 'flour' ? 'flour' : k)}${T.ingK[k]}</span>`).join('<b>+</b>');
    procs.innerHTML = ALLP.map(p => `<button type="button" data-p="${p}" class="${rec.steps.indexOf(p) > -1 && rec.steps.indexOf(p) < done ? 'used' : ''}">${T.proc[p]}</button>`).join('');
    procs.querySelectorAll('button').forEach(b => b.addEventListener('click', () => go(b.dataset.p)));
    const stageKey = done === 0 ? 'start' : done >= rec.steps.length ? 'end' : 'mid';
    const pic = stageKey === 'end' ? rec.out : (r === 'bread' && done >= 1 ? 'dough' : stageKey === 'start' ? rec.ing[0] === 'flour' ? 'flour' : rec.ing[0] : r === 'jelly' ? 'water' : 'flour');
    stage.innerHTML = `<span class="e" aria-hidden="true">${STK(pic)}</span><span class="n">${T.stageName[r][Math.min(done, rec.steps.length)]}</span>`;
    table.innerHTML = done >= rec.steps.length ? `<tr><th></th><th>${T.before}</th><th>${T.after}</th></tr><tr><td>${T['r' + r[0].toUpperCase() + r.slice(1)]}</td><td>${T.props[r][0]}</td><td>${T.props[r][1]}</td></tr>` : '';
  }
  function go(p){
    const rec = R[r];
    if (done >= rec.steps.length) { fb.className = 's-fb info'; fb.innerHTML = T.finished; return; }
    if (rec.steps[done] !== p) { fb.className = 's-fb bad'; fb.innerHTML = T.wrong[r]; return; }
    done++; fb.className = 's-fb good'; fb.innerHTML = T.did[r][done - 1]; render();
  }
  fb.innerHTML = T.s2start(T.rGlue); render();
})();

/* Explore 3: Brick Maker */
(function(){
  const svg = document.getElementById('bm-svg'), fb = document.getElementById('bm-fb'), table = document.getElementById('bm-table'), drop = document.getElementById('bm-drop'), rain = document.getElementById('bm-rain');
  let straw = false, dry = 'sun', made = null, test = null;
  const log = [];
  segOn(document.getElementById('bm-straw'), v => { straw = v === '1'; made = null; test = null; draw(); });
  segOn(document.getElementById('bm-dry'), v => { dry = v; made = null; test = null; draw(); });
  document.getElementById('bm-make').addEventListener('click', () => {
    made = dry === 'kiln' ? 'fired' : straw ? 'mud' : 'cracked'; test = null;
    drop.disabled = rain.disabled = false;
    fb.className = 's-fb ' + (made === 'cracked' ? 'bad' : 'good'); fb.innerHTML = T.made[made]; draw();
  });
  drop.addEventListener('click', () => { test = 'drop'; fb.className = 's-fb ' + (made === 'cracked' ? 'bad' : 'good'); fb.innerHTML = T.dropRes[made]; record(); draw(); });
  rain.addEventListener('click', () => { test = 'rain'; fb.className = 's-fb ' + (made === 'fired' ? 'good' : 'bad'); fb.innerHTML = T.rainRes[made]; record(); draw(); });
  function record(){
    const key = made;
    let row = log.find(x => x.k === key); if (!row) { row = { k: key }; log.push(row); }
    row[test] = test === 'drop' ? T.dropShort[made] : T.rainShort[made];
    table.innerHTML = `<tr><th>${T.thBrick}</th><th>${T.drop}</th><th>${T.rain}</th></tr>` + log.map(x => `<tr><td>${T.brickName[x.k]}</td><td>${x.drop || ''}</td><td>${x.rain || ''}</td></tr>`).join('');
  }
  function draw(){
    let s = '<rect width="300" height="220" rx="12" fill="#14171d"/><rect y="176" width="300" height="44" fill="#2a2620"/>';
    if (!made) {
      s += '<rect x="80" y="110" width="140" height="66" rx="4" fill="none" stroke="#a16207" stroke-width="6"/><rect x="86" y="116" width="128" height="60" fill="#8b5a3c"/>';
      if (straw) for (let k = 0; k < 18; k++) s += `<path d="M${92 + (k * 23) % 116} ${122 + (k * 11) % 46} l${10 - k % 4 * 5} ${4 - k % 3 * 3}" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>`;
      s += dry === 'sun' ? '<circle cx="250" cy="44" r="20" fill="#facc15"/>' : '<rect x="214" y="20" width="70" height="56" rx="8" fill="#57534e"/><path d="M234 64 q8 -14 0 -26 q10 10 14 26 Z" fill="#f97316"/>';
      s += `<text x="20" y="34" font-size="13" font-weight="800" fill="#94a3b8">${T.wetClay}</text>`;
    } else {
      const col = made === 'fired' ? '#b4532a' : '#a87c4f';
      const wet = test === 'rain' && made !== 'fired';
      s += wet ? '<path d="M70 176 Q90 150 120 156 Q150 140 180 154 Q214 146 232 176Z" fill="#7c5a3c"/>' : `<rect x="86" y="${test === 'drop' && made === 'cracked' ? 140 : 116}" width="128" height="${test === 'drop' && made === 'cracked' ? 36 : 60}" rx="4" fill="${col}"/>`;
      if (made === 'cracked' && !wet) s += '<path d="M110 116 L122 140 L112 166 M170 118 L160 142 L176 170 M140 116 L144 150" stroke="#2a2620" stroke-width="3" fill="none"/>';
      if (made === 'mud' && !wet) for (let k = 0; k < 10; k++) s += `<path d="M${94 + (k * 23) % 112} ${124 + (k * 11) % 44} l7 3" stroke="#d6b05a" stroke-width="2" stroke-linecap="round"/>`;
      if (test === 'rain') s += [60, 100, 140, 180, 220, 250].map((x, k) => `<line x1="${x}" y1="${20 + k % 2 * 14}" x2="${x - 6}" y2="${60 + k % 2 * 14}" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>`).join('');
      if (test === 'drop') s += '<path d="M150 40 L150 90 M140 80 L150 92 L160 80" stroke="#e2e8f0" stroke-width="3" fill="none"/>';
      s += `<text x="20" y="34" font-size="13" font-weight="800" fill="#94a3b8">${T.brickName[made]}</text>`;
    }
    svg.innerHTML = s;
    drop.disabled = rain.disabled = !made;
  }
  fb.innerHTML = T.s3start; draw();
})();
