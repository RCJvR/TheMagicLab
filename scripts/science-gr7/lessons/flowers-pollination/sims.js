/* Explore 1: Inside a Flower (a half-flower) */
(function(){
  const S = { stigma: [180, 62], style: [180, 112], ovary: [160, 214], ovule: [194, 190], anther: [108, 88], filament: [248, 146], petal: [52, 104], sepal: [296, 232] };
  const svg = document.getElementById('fl-svg'), keys = Object.keys(S), seen = new Set();
  let mode = 'learn', cur = null, order = [], qi = 0, pts = 0, missed = false, msg = '', hit = null;
  const petal = d => `<g transform="translate(180 0) scale(${d} 1)"><path d="M26 246Q98 236 138 176Q176 108 150 40Q104 60 84 120Q66 184 22 226Z" fill="#f472b6" stroke="#9d174d" stroke-width="3"/><path d="M44 230Q108 180 138 66M56 226Q124 190 146 120" stroke="#be185d" stroke-width="1.8" fill="none" opacity=".7"/><path d="M28 250Q84 258 128 214Q100 280 24 272Z" fill="#4d9a3b" stroke="#1f5122" stroke-width="3"/></g>`;
  const stamen = d => `<g transform="translate(180 0) scale(${d} 1)"><path d="M24 238Q54 180 70 100" stroke="#fde68a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="72" cy="88" rx="12" ry="21" fill="#f59e0b" stroke="#92400e" stroke-width="2.5" transform="rotate(8 72 88)"/><path d="M72 70V106" stroke="#92400e" stroke-width="2"/></g>`;
  function draw(){
    let s = '<rect width="360" height="340" rx="12" fill="#12201a"/><path d="M180 270V332" stroke="#4d9a3b" stroke-width="13" stroke-linecap="round"/>' + petal(1) + petal(-1) + '<path d="M134 250Q180 238 226 250Q216 284 180 286Q144 284 134 250Z" fill="#5fae4a" stroke="#1f5122" stroke-width="3"/>' + stamen(1) + stamen(-1);
    s += '<path d="M172 70Q176 120 172 154Q138 172 140 210Q142 246 180 248Q218 246 220 210Q222 172 188 154Q184 120 188 70Z" fill="#a7d48a" stroke="#2f6b2a" stroke-width="3"/><path d="M154 206Q156 178 180 174Q204 178 206 206Q204 234 180 236Q156 234 154 206Z" fill="#e6f4d7" stroke="#2f6b2a" stroke-width="2"/><ellipse cx="180" cy="62" rx="24" ry="11" fill="#86b95a" stroke="#2f6b2a" stroke-width="3"/>';
    s += [[168, 190], [194, 190], [168, 218], [194, 218]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="11" fill="#fff" stroke="#92400e" stroke-width="2.5"/>`).join('');
    s += keys.map(k => { const [x, y] = S[k], on = mode === 'learn' ? cur === k : hit === k; return `<g class="hot" tabindex="0" role="button" data-k="${k}" aria-label="${mode === 'learn' ? T.flP[k][0] : '?'}"><circle cx="${x}" cy="${y}" r="19" fill="transparent"/><circle class="spot" cx="${x}" cy="${y}" r="9" fill="${on ? '#fff' : '#facc15'}" stroke="#12201a" stroke-width="3"/></g>`; }).join('');
    svg.innerHTML = s;
    svg.querySelectorAll('.hot').forEach(g => G7.tap(g, () => { tap(g.dataset.k); const n = svg.querySelector(`[data-k="${g.dataset.k}"]`); if (n) n.focus({ preventScroll: true }); }));
    const nm = document.getElementById('fl-name'), tx = document.getElementById('fl-txt'), sc = document.getElementById('fl-score');
    if (mode === 'learn') { nm.textContent = cur ? T.flP[cur][0] : T.flName; tx.innerHTML = cur ? T.flP[cur][1] : T.flStart; sc.textContent = T.flSeen(seen.size, keys.length); }
    else { nm.textContent = qi < keys.length ? T.flP[order[qi]][2] : T.flDone(pts, keys.length); tx.innerHTML = msg || '…'; sc.textContent = T.flPts(pts, keys.length); }
  }
  function tap(k){
    if (mode === 'learn') { cur = k; seen.add(k); return draw(); }
    if (qi >= keys.length) return;
    hit = k;
    if (k === order[qi]) { if (!missed) pts++; msg = `<b>${T.right}</b> ${T.flP[k][0]}: ${T.flP[k][1]}`; missed = false; qi++; }
    else { missed = true; msg = `<b>${T.notQuite}</b> ${T.flP[k][0]}: ${T.flP[k][1]}`; }
    draw();
  }
  segOn(document.getElementById('fl-mode'), v => { mode = v; cur = hit = null; msg = ''; order = G7.mix(keys); qi = 0; pts = 0; missed = false; draw(); });
  draw();
})();

/* Explore 2: Carry the Pollen */
(function(){
  const F = [['r', 62, 92], ['y', 152, 150], ['b', 250, 84], ['y', 342, 108], ['r', 300, 186], ['b', 70, 196]], C = { r: ['#ef4444', 5, 24, 15], y: ['#facc15', 9, 26, 8], b: ['#60a5fa', 4, 24, 19] };
  const svg = document.getElementById('po-svg'), fb = document.getElementById('po-fb');
  let at, load, done, visits;
  const say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  function flower([c, x, y], i){
    const [col, n, r, w] = C[c], ok = done.has(i);
    return `<g class="hot" tabindex="0" role="button" data-i="${i}" aria-label="${T.poN[c]} ${i + 1}${ok ? ' ✓' : ''}"><path d="M${x} ${y}Q${x + 4} ${y + 30} ${x - 2} ${y + 58}" stroke="#2f6b34" stroke-width="5" fill="none"/><path d="M${x + 2} ${y + 42}q16-14 22-4-8 12-22 4" fill="#2f6b34"/><circle class="spot" cx="${x}" cy="${y}" r="31" fill="transparent"/>`
      + Array.from({ length: n }, (_, k) => `<path d="M${x} ${y}Q${x - w} ${y - r * .7} ${x} ${y - r - 3}Q${x + w} ${y - r * .7} ${x} ${y}Z" fill="${col}" stroke="#1f2937" stroke-width="1.2" transform="rotate(${k * 360 / n} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="7" fill="${c === 'y' ? '#92400e' : '#fde68a'}" stroke="#1f2937" stroke-width="1.2"/>`
      + (ok ? `<circle cx="${x + 24}" cy="${y - 22}" r="10" fill="#15803d" stroke="#fff" stroke-width="2"/><path d="M${x + 19} ${y - 22}l4 4 7-8" stroke="#fff" stroke-width="2.5" fill="none"/>` : '') + '</g>';
  }
  function draw(f){
    const b = at == null ? [200, 36] : [F[at][1] - 4, F[at][2] - 34];
    svg.innerHTML = '<rect width="400" height="270" rx="12" fill="#9bd4f2"/><path d="M0 132Q200 96 400 138V258a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#7fb860"/>' + F.map(flower).join('') + `<g pointer-events="none">${SVGE(b[0], b[1], 'bee', 46)}${load ? [[-9, 18], [0, 21], [9, 18]].map(([x, y]) => `<circle cx="${b[0] + x}" cy="${b[1] + y}" r="4" fill="${C[load][0]}" stroke="#1f2937"/>`).join('') : ''}</g>`;
    svg.querySelectorAll('.hot').forEach(g => G7.tap(g, () => visit(+g.dataset.i)));
    if (f != null) svg.querySelector(`[data-i="${f}"]`).focus({ preventScroll: true });
    document.getElementById('po-score').textContent = T.poScore(done.size, visits);
  }
  function visit(i){
    if (done.size === F.length) return;
    const c = F[i][0];
    if (i === at) say('info', T.poSelf);
    else {
      visits++; at = i;
      if (!load) say('info', T.poTake(T.poN[c]));
      else if (load !== c) say('bad', T.poNo(T.poN[load], T.poN[c]));
      else if (done.has(i)) say('info', T.poDone);
      else { done.add(i); say('good', done.size === F.length ? T.poEnd(visits) : T.poYes(T.poN[c])); }
      load = c;
    }
    draw(i);
  }
  const reset = () => { at = null; load = null; done = new Set(); visits = 0; say('info', T.poStart); draw(); };
  document.getElementById('po-reset').addEventListener('click', reset); reset();
})();

/* Explore 3: Pollinator Match */
(function(){
  const K = { sunflower: 'i', daisy: 'i', apple: 'i', aloe: 'b', crane: 'b', baobab: 'm', pagoda: 'm', mealie: 'w', grass: 'w' };
  const pet = (n, r, w, c, s) => Array.from({ length: n }, (_, i) => `<path d="M50 50Q${50 - w} ${50 - r * .6} 50 ${50 - r}Q${50 + w} ${50 - r * .6} 50 50Z" fill="${c}" stroke="${s}" stroke-width="1.5" transform="rotate(${i * 360 / n} 50 50)"/>`).join('');
  const P = { apple: `<svg viewBox="0 0 100 100">${pet(5, 42, 32, '#fde2ec', '#be5b84')}${Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 36} 50 50)"><path d="M50 50V35" stroke="#a3a05a" stroke-width="1.5"/><circle cx="50" cy="34" r="2.2" fill="#eab308"/></g>`).join('')}</svg>`,
    crane: '<svg viewBox="0 0 100 100"><path d="M40 98Q42 78 46 64" stroke="#4d7c3a" stroke-width="6" fill="none"/><path d="M96 58Q66 52 40 66Q50 72 66 68Z" fill="#5b7f3f" stroke="#7f1d1d" stroke-width="2"/><g fill="#f97316" stroke="#9a3412" stroke-width="1.5"><path d="M48 62Q28 36 26 8Q46 30 54 60Z"/><path d="M52 62Q48 30 56 6Q66 32 58 62Z"/><path d="M56 62Q68 34 84 22Q80 46 62 64Z"/></g><path d="M56 62Q76 44 96 42Q84 54 62 65Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.5"/></svg>',
    baobab: `<svg viewBox="0 0 100 100"><path d="M50 2V20" stroke="#6b7f4a" stroke-width="5"/><g transform="translate(0 -8)">${pet(5, 40, 34, '#fffdf2', '#a8a29e')}</g><circle cx="50" cy="60" r="17" fill="#fde68a" stroke="#a16207" stroke-width="1.5"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${50 + 13 * Math.cos(i * .393)}" cy="${60 + 13 * Math.sin(i * .393)}" r="2" fill="#a16207"/>`).join('')}<path d="M50 74V94" stroke="#e7e5e4" stroke-width="3"/></svg>`,
    pagoda: `<svg viewBox="0 0 100 100"><path d="M6 90H94" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/><path d="M18 86Q14 44 50 28Q86 44 82 86Z" fill="#8c5a4a" stroke="#4a2a20" stroke-width="2.5"/>${[-26, -13, 0, 13, 26].map(x => `<path d="M${50 + x} 86Q${50 + x * .9} 54 ${50 + x * .5} 36" stroke="#4a2a20" stroke-width="1.5" fill="none"/>`).join('')}${[-18, -9, 0, 9, 18].map(x => `<path d="M${50 + x * .6} 44Q${50 + x} 30 ${50 + x * 1.2} 20" stroke="#f3e3c3" stroke-width="3" stroke-linecap="round" fill="none"/>`).join('')}</svg>` };
  G7.sort('pm-box', { deck: Object.keys(K).map(k => ({ p: P[k] || k, n: T.pmI[k][0], c: T.pmI[k][1], w: T.pmI[k][2], k: K[k] })), bins: T.pmBins, ask: T.pmAsk, end: T.pmEnd, tip: T.pmTip }, T);
})();
