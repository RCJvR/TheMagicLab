/* shared rock drawing: a rough rock outline filled with the rock's texture */
const ROCK = {
  shale: { fill: '#4b5563', line: '#1f2937' },
  sandstone: { fill: '#d6a76a', line: '#92400e' },
  limestone: { fill: '#e7e1cf', line: '#a8a29e' }
};
function rockTexture(kind, x, y, w, h, id){
  let s = '';
  if (kind === 'shale') for (let k = 1; k < 14; k++) s += `<path d="M${x} ${y + k * h / 14} q${w / 4} -3 ${w / 2} 0 t${w / 2} 0" stroke="#1f2937" stroke-width="1.6" fill="none"/>`;
  if (kind === 'sandstone') {
    for (let k = 0; k < 110; k++) s += `<circle cx="${x + (k * 53) % w}" cy="${y + (k * 31) % h}" r="${1 + k % 3 * 0.6}" fill="${k % 2 ? '#a16207' : '#fde68a'}"/>`;
    for (let k = 1; k < 4; k++) s += `<path d="M${x} ${y + k * h / 4} q${w / 2} 6 ${w} 0" stroke="#b45309" stroke-width="2" fill="none" opacity=".7"/>`;
  }
  if (kind === 'limestone') {
    for (let k = 1; k < 4; k++) s += `<path d="M${x} ${y + k * h / 4} q${w / 2} -4 ${w} 0" stroke="#a8a29e" stroke-width="2" fill="none"/>`;
    [[0.25, 0.3], [0.62, 0.55], [0.4, 0.8], [0.8, 0.22]].forEach(([fx, fy]) => { const cx = x + fx * w, cy = y + fy * h; s += `<path d="M${cx - 9} ${cy + 5} Q${cx} ${cy - 12} ${cx + 9} ${cy + 5}Z M${cx} ${cy + 5} L${cx} ${cy - 4} M${cx - 5} ${cy + 5} L${cx - 3} ${cy - 2} M${cx + 5} ${cy + 5} L${cx + 3} ${cy - 2}" stroke="#78716c" stroke-width="1.4" fill="#f5f5f4"/>`; });
  }
  return s;
}

/* Explore 1: How sedimentary rock forms */
(function(){
  const svg = document.getElementById('sd-svg'), fb = document.getElementById('sd-fb'), prog = document.getElementById('sd-prog'), stepEl = document.getElementById('sd-step'), next = document.getElementById('sd-next'), back = document.getElementById('sd-back');
  let st = 0, tick = 0, timer = null;
  next.addEventListener('click', () => { if (st < 4) { st++; go(); } else { st = 0; go(); } });
  back.addEventListener('click', () => { if (st > 0) { st--; go(); } });
  function go(){
    if (timer) clearInterval(timer); timer = null;
    if (st === 1 || st === 2) timer = setInterval(() => { tick++; draw(); }, 90);
    next.textContent = st === 4 ? T.again : T.next; back.disabled = st === 0;
    fb.className = 's-fb ' + (st === 4 ? 'good' : 'info'); fb.innerHTML = T.steps[st].say;
    prog.style.width = ((st + 1) / 5 * 100) + '%';
    stepEl.textContent = T.stepOf(st + 1);
    draw();
  }
  const LAY = ['#e3c48a', '#8b6b4a', '#c2b59b', '#a1785a', '#d6c08f'];
  function draw(){
    let s = '<rect width="520" height="260" rx="12" fill="#bae6fd"/>';
    // sea on the right, with its floor
    s += '<rect x="300" y="110" width="220" height="150" fill="#0284c7" opacity=".75"/><path d="M300 110 H520" stroke="#e0f2fe" stroke-width="2"/>';
    s += '<path d="M0 260 L0 150 L120 150 L300 252 L520 252 L520 260Z" fill="#78716c"/>';
    // mountain on the left
    s += `<path d="M0 150 L0 74 L40 30 L58 50 L80 62 L110 40 L136 74 L160 112 L176 150Z" fill="#9aa6b5"/><path d="M40 30 L58 50 L80 62 L70 96 L84 150 L34 150 L48 100 L36 70Z M110 40 L136 74 L160 112 L176 150 L122 150 L130 112 L108 80Z" fill="#74808f"/><path d="M40 30 L58 50 L50 58 L42 50 L32 58 L26 45Z M110 40 L126 61 L116 60 L110 68 L102 58 L94 51Z" fill="#fff"/><path d="M0 150 C40 138 120 140 186 150 L196 156 H0Z" fill="#7a9a4a"/>`;
    if (st === 0) {
      s += '<path d="M40 34 L48 70 L40 100 M110 44 L104 80 M80 62 L90 96" stroke="#334155" stroke-width="2.5" fill="none"/>';
      s += '<circle cx="230" cy="40" r="20" fill="#facc15"/><path d="M190 70 l-5 10 M205 64 l-5 10 M220 72 l-5 10" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>';
      [[150, 140, 8], [176, 146, 6], [130, 146, 5]].forEach(([x, y, r]) => s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#94a3b8" stroke="#64748b"/>`);
    }
    // river from the mountain down to the sea
    if (st >= 1) s += '<path d="M150 118 C190 140 220 150 250 170 S290 190 306 196" stroke="#38bdf8" stroke-width="12" fill="none" stroke-linecap="round"/>';
    if (st === 1) for (let k = 0; k < 14; k++) { const f = ((k / 14) + tick * 0.012) % 1; const x = 150 + f * 156, y = 118 + f * 78 + Math.sin(f * 9) * 4; s += `<circle cx="${x}" cy="${y}" r="${k % 3 ? 2.2 : 3.2}" fill="${k % 2 ? '#92400e' : '#fde68a'}"/>`; }
    // layers on the sea floor
    const n = st < 2 ? 0 : st === 2 ? 1 : 5;
    const th = st === 4 ? 10 : 15;
    for (let i = 0; i < n; i++) { const y = 252 - (i + 1) * th; s += `<rect x="300" y="${y}" width="220" height="${th}" fill="${LAY[i]}" stroke="${st === 4 ? '#57534e' : 'none'}" stroke-width="1.5"/>`; }
    if (st === 2) for (let k = 0; k < 18; k++) { const f = ((k / 18) + tick * 0.01) % 1; s += `<circle cx="${320 + (k * 41) % 190}" cy="${200 + f * 36}" r="2.3" fill="${k % 2 ? '#92400e' : '#fde68a'}"/>`; }
    if (st >= 3) {
      s += `<text x="512" y="${252 - th / 2 + 4}" font-size="12" font-weight="800" fill="#0f172a" text-anchor="end">${T.oldest}</text><text x="512" y="${252 - 4.5 * th + 4}" font-size="12" font-weight="800" fill="#0f172a" text-anchor="end">${T.youngest}</text>`;
    }
    if (st === 4) {
      for (let k = 0; k < 4; k++) s += `<path d="M${330 + k * 50} 140 v32" stroke="#fff" stroke-width="3" marker-end="url(#dn)"/>`;
      s += '<defs><marker id="dn" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#fff"/></marker></defs>';
      s += `<rect x="318" y="118" width="184" height="20" rx="6" fill="#0f172a" opacity=".8"/><text x="410" y="132" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">${T.squeeze}</text>`;
      s += `<rect x="306" y="226" width="140" height="20" rx="6" fill="#0f172a" opacity=".8"/><text x="376" y="240" font-size="12" font-weight="800" fill="#fde68a" text-anchor="middle">${T.sedRock}</text>`;
    }
    s += `<text x="16" y="248" font-size="13" font-weight="800" fill="#fff">${T.steps[st].name}</text>`;
    svg.innerHTML = s;
  }
  go();
})();

/* Explore 2: Rock detective */
(function(){
  const KINDS = ['shale', 'sandstone', 'limestone'], TESTS = ['look', 'feel', 'vinegar'];
  const svg = document.getElementById('id-svg'), fb = document.getElementById('id-fb'), samp = document.getElementById('id-sample'), tests = document.getElementById('id-tests'), names = document.getElementById('id-names'), score = document.getElementById('id-score');
  let map = [], cur = 0, solved = {}, fizz = false;
  samp.innerHTML = ['A', 'B', 'C'].map((l, i) => `<button type="button" data-v="${i}" aria-pressed="${i === 0}">${T.sample} ${l}</button>`).join('');
  tests.innerHTML = TESTS.map(t => `<button type="button" data-v="${t}">${T.test[t]}</button>`).join('');
  names.innerHTML = KINDS.map(k => `<button type="button" data-v="${k}">${T.rn[k]}</button>`).join('');
  segOn(samp, v => { cur = +v; fizz = false; fb.className = 's-fb info'; fb.innerHTML = solved[cur] ? T.already(T.rn[map[cur]]) : T.pickTest; draw(); });
  tests.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const k = map[cur], t = b.dataset.v;
    fizz = t === 'vinegar' && k === 'limestone';
    fb.className = 's-fb info'; fb.innerHTML = `<b>${T.test[t]}:</b> ${T.obs[k][t]}`; draw();
  }));
  names.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const k = map[cur];
    if (b.dataset.v === k) {
      solved[cur] = true; fb.className = 's-fb good';
      fb.innerHTML = Object.keys(solved).length === 3 ? T.allSolved : T.yes(T.rn[k]);
    } else { fb.className = 's-fb bad'; fb.innerHTML = T.no(T.rn[b.dataset.v]); }
    draw();
  }));
  function draw(){
    const k = map[cur], R = ROCK[k];
    let s = '<rect width="300" height="240" rx="12" fill="#f1f5f9"/>';
    s += '<defs><clipPath id="rk-clip"><path d="M60 150 L52 104 L80 70 L150 58 L222 72 L250 110 L240 156 L200 178 L110 180Z"/></clipPath></defs>';
    s += `<path d="M60 150 L52 104 L80 70 L150 58 L222 72 L250 110 L240 156 L200 178 L110 180Z" fill="${R.fill}"/>`;
    s += `<g clip-path="url(#rk-clip)">${rockTexture(k, 50, 56, 205, 126)}</g>`;
    s += `<path d="M60 150 L52 104 L80 70 L150 58 L222 72 L250 110 L240 156 L200 178 L110 180Z" fill="none" stroke="${R.line}" stroke-width="3"/>`;
    if (fizz) for (let i = 0; i < 16; i++) s += `<circle cx="${120 + (i * 37) % 70}" cy="${54 + (i * 23) % 30 - 10}" r="${2 + i % 3}" fill="#fff" stroke="#94a3b8"/>`;
    if (fizz) s += `<text x="150" y="28" font-size="16" font-weight="900" fill="#0369a1" text-anchor="middle">${T.fizzWord}</text>`;
    s += `<rect x="20" y="196" width="${solved[cur] ? 200 : 100}" height="30" rx="8" fill="#0f172a"/><text x="${solved[cur] ? 120 : 70}" y="216" font-size="14" font-weight="800" fill="#fff" text-anchor="middle">${T.sample} ${'ABC'[cur]}${solved[cur] ? ': ' + T.rn[k] : ''}</text>`;
    svg.innerHTML = s;
    score.textContent = T.solved(Object.keys(solved).length);
  }
  function reset(){ map = KINDS.slice().sort(() => Math.random() - 0.5); solved = {}; cur = 0; fizz = false; fb.className = 's-fb info'; fb.innerHTML = T.s2start; draw(); }
  reset();
})();

/* Explore 3: Read the cliff */
(function(){
  // bottom (oldest) to top (youngest)
  const L = ['sandstone', 'shale', 'limestone', 'sandstone', 'shale'];
  const svg = document.getElementById('cl-svg'), fb = document.getElementById('cl-fb'), q = document.getElementById('cl-q'), opts = document.getElementById('cl-opts'), score = document.getElementById('cl-score');
  let order = [], uq = 0, phase = 'order', right = 0;
  document.getElementById('cl-reset').addEventListener('click', reset);
  svg.addEventListener('click', e => {
    const g = e.target.closest('[data-l]'); if (!g || phase !== 'order') return;
    const i = +g.dataset.l;
    if (order.includes(i)) return;
    if (i !== order.length) { fb.className = 's-fb bad'; fb.innerHTML = T.notOldest; return; }
    order.push(i);
    if (order.length === 5) { phase = 'uses'; fb.className = 's-fb good'; fb.innerHTML = T.orderDone; askUse(); }
    else { fb.className = 's-fb good'; fb.innerHTML = T.layerOk(order.length, T.rn[L[i]]); }
    draw();
  });
  function askUse(){
    const U = T.uses[uq];
    q.innerHTML = T.useQ(uq + 1, U.q);
    opts.innerHTML = ['limestone', 'sandstone', 'shale'].map(k => `<button type="button" data-v="${k}">${T.rn[k]}</button>`).join('');
    opts.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.v === U.a) {
        right++; fb.className = 's-fb good'; fb.innerHTML = U.why;
        uq++;
        if (uq < T.uses.length) setTimeout(askUse, 50); else { q.innerHTML = T.allDoneQ; opts.innerHTML = ''; }
      } else { fb.className = 's-fb bad'; fb.innerHTML = T.tryAgainUse; }
      score.textContent = T.usesScore(uq, T.uses.length);
    }));
    score.textContent = T.usesScore(uq, T.uses.length);
  }
  function draw(){
    let s = '<rect width="300" height="300" rx="12" fill="#bae6fd"/>';
    const top = 40, H = 240, h = H / 5;
    for (let i = 0; i < 5; i++) {
      const y = top + H - (i + 1) * h, k = L[i];
      s += `<g data-l="${i}"><rect x="10" y="${y}" width="280" height="${h}" fill="${ROCK[k].fill}"/>${rockTexture(k, 10, y, 280, h)}<rect x="10" y="${y}" width="280" height="${h}" fill="transparent" stroke="${ROCK[k].line}" stroke-width="1.5"/>`;
      if (order.includes(i)) s += `<circle cx="36" cy="${y + h / 2}" r="14" fill="#0f172a"/><text x="36" y="${y + h / 2 + 5}" font-size="14" font-weight="900" fill="#fff" text-anchor="middle">${order.indexOf(i) + 1}</text><rect x="${290 - 12 - T.rn[k].length * 8}" y="${y + h / 2 - 12}" width="${T.rn[k].length * 8 + 8}" height="24" rx="6" fill="#0f172a" opacity=".85"/><text x="${286 - 4}" y="${y + h / 2 + 5}" font-size="13" font-weight="800" fill="#fff" text-anchor="end">${T.rn[k]}</text>`;
      s += '</g>';
    }
    s += `<path d="M10 ${top} q30 -14 60 -4 t70 -6 t80 4 t70 -2 V${top}Z" fill="#65a30d"/>`;
    s += `<text x="150" y="24" font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle">${phase === 'order' ? T.tapOldest : T.cliffDone}</text>`;
    svg.innerHTML = s;
  }
  function reset(){ order = []; uq = 0; right = 0; phase = 'order'; q.innerHTML = T.orderQ; opts.innerHTML = ''; score.textContent = ''; fb.className = 's-fb info'; fb.innerHTML = T.s3start; draw(); }
  reset();
})();
