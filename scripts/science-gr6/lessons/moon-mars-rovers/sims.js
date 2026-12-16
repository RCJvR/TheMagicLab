/* Explore 1: Mission Control */
(function(){
  const A = ['wheels', 'camera', 'arm', 'panel', 'antenna', 'computer', 'antenna'];
  const svg = document.getElementById('rp-svg'), task = document.getElementById('rp-task'), fb = document.getElementById('rp-fb'), next = document.getElementById('rp-next'), score = document.getElementById('rp-score'), prog = document.getElementById('rp-prog');
  let i = 0, pts = 0, locked = false, mark = null, pick = null;
  const wheel = x => `<circle cx="${x}" cy="238" r="26" fill="#3f3f46" stroke="#d4d4d8" stroke-width="3"/>${[0, 60, 120].map(a => `<path d="M${x} 214v48" stroke="#71717a" stroke-width="4" transform="rotate(${a} ${x} 238)"/>`).join('')}<circle cx="${x}" cy="238" r="8" fill="#e4e4e7"/>`;
  const PART = {
    arm: '<rect x="20" y="120" width="88" height="112" fill="transparent"/><path d="M116 174L66 142L44 194" stroke="#e7e5e4" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="66" cy="142" r="9" fill="#57534e"/><circle cx="114" cy="173" r="9" fill="#57534e"/><rect x="28" y="190" width="32" height="18" rx="5" fill="#57534e"/><path d="M38 208h12l-6 18z" fill="#cbd5e1"/>',
    wheels: '<rect x="112" y="212" width="236" height="52" fill="transparent"/><path d="M142 238L184 198H268L316 238M184 198L229 238" stroke="#a8a29e" stroke-width="9" fill="none" stroke-linejoin="round"/>' + wheel(142) + wheel(229) + wheel(316),
    computer: '<rect x="112" y="152" width="214" height="46" rx="8" fill="#f1efe9" stroke="#a8a29e" stroke-width="2.500"/><rect x="186" y="161" width="66" height="28" rx="5" fill="#0f766e"/><path d="M196 161v-5m12 5v-5m12 5v-5m12 5v-5m10 5v-5M196 189v5m12-5v5m12-5v5m12-5v5m10-5v5" stroke="#eab308" stroke-width="3"/><rect x="203" y="168" width="32" height="14" rx="2" fill="#1e293b"/>',
    panel: '<path d="M176 148l22-24h172l-22 24z" fill="#1d4ed8" stroke="#e2e8f0" stroke-width="2.500"/><path d="M187 136h172M220 124l-22 24M255 124l-22 24M290 124l-22 24M325 124l-22 24" stroke="#93c5fd" stroke-width="1.500"/><path d="M262 152v-4" stroke="#a8a29e" stroke-width="6"/>',
    camera: '<rect x="116" y="34" width="66" height="112" fill="transparent"/><path d="M150 152V74" stroke="#d6d3d1" stroke-width="10"/><rect x="118" y="42" width="62" height="34" rx="6" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2.500"/><circle cx="134" cy="59" r="10" fill="#1e293b"/><circle cx="134" cy="59" r="4.500" fill="#38bdf8"/><circle cx="162" cy="59" r="7" fill="#1e293b"/><circle cx="162" cy="59" r="3" fill="#38bdf8"/>',
    antenna: '<rect x="336" y="56" width="76" height="102" fill="transparent"/><path d="M318 160h44V112" stroke="#d6d3d1" stroke-width="7" fill="none"/><path d="M334 84q12 40 56 34z" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2.500" stroke-linejoin="round"/><path d="M360 103l22-28" stroke="#a8a29e" stroke-width="3.500"/><circle cx="383" cy="73" r="5" fill="#f97316"/>' };
  function draw(){
    let s = '<rect width="440" height="300" rx="12" fill="#3b1a12"/><path d="M0 120q60-40 120-14t130-22 110 20 80-12v208H0z" fill="#7c3420"/><path d="M0 252q110-16 220 0t220-6v54H0z" fill="#a24a2b"/><circle cx="406" cy="30" r="9" fill="#fde9c8"/><path d="M14 262q6-22 28-20t24 22z" fill="#6b2d1b"/>';
    s += ['panel', 'computer', 'camera', 'antenna', 'arm', 'wheels'].map(k => `<g data-p="${k}" tabindex="0" role="button" aria-label="${T.rpN[k]}">${PART[k]}</g>`).join('');
    const BOX = { arm: [18, 126, 92, 106], wheels: [110, 208, 238, 58], computer: [108, 148, 222, 52], panel: [172, 118, 202, 36], camera: [112, 36, 74, 112], antenna: [326, 60, 82, 104] };
    [[pick, '#fb7185'], [mark, '#4ade80']].forEach(([k, c]) => { if (k) { const b = BOX[k]; s += `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="10" fill="none" stroke="${c}" stroke-width="4" pointer-events="none"/>`; } });
    svg.innerHTML = s; svg.querySelectorAll('[data-p]').forEach(g => { g.addEventListener('click', () => tap(g.dataset.p)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g.dataset.p); } }); });
  }
  function show(){
    locked = false; mark = pick = null; prog.style.width = (i / A.length * 100) + '%'; score.textContent = T.rpScore(pts, i); fb.className = 's-fb info';
    if (i >= A.length) { task.innerHTML = `<b>${T.rpEnd(pts, A.length)}</b>`; fb.innerHTML = T.rpTip; next.textContent = T.again; next.disabled = false; locked = true; }
    else { task.innerHTML = `<b>${i + 1}.</b> ${T.rpT[i]}`; fb.innerHTML = T.rpAsk; next.textContent = T.next; next.disabled = true; }
    draw();
  }
  function tap(p){
    if (locked) return; locked = true; const ok = p === A[i]; if (ok) pts++; mark = A[i]; pick = ok ? null : p;
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${ok ? '' : T.rpMiss(T.rpN[p]) + ' '}${T.rpW[i]}`; score.textContent = T.rpScore(pts, i + 1); next.disabled = false; draw();
  }
  next.addEventListener('click', () => { if (i >= A.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();

/* Explore 2: Drive the Mars Rover */
(function(){
  const MAP = [['........', '........', 'S...G...', '..#.....', '......#.'], ['......#.', '.....G..', 'S..#....', '...#....', '.#......'], ['....#...', 'S.#.#.G.', '..#.....', '..#.#...', '....#...']];
  const svg = document.getElementById('dr-svg'), fb = document.getElementById('dr-fb'), list = document.getElementById('dr-prog'), lv = document.getElementById('dr-lv'), cmd = document.getElementById('dr-cmd'), send = document.getElementById('dr-send'), undo = document.getElementById('dr-undo'), clear = document.getElementById('dr-clear');
  const IC = { F: '↑', L: '↰', R: '↱' }, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]; let m = 0, prog = [], pos, busy = false, step = -1, bad = -1, rot, timer = null; const done = new Set();
  lv.querySelectorAll('button').forEach((b, i) => { b.textContent = T.drLv(i + 1); });
  cmd.querySelectorAll('button').forEach(b => { b.textContent = IC[b.dataset.v] + ' ' + T['dr' + b.dataset.v]; b.addEventListener('click', () => { if (busy) return; if (prog.length >= 20) return say('bad', T.drFull); prog.push(b.dataset.v); home(); say('info', T.drStart); }); });
  const say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  const find = c => { for (let y = 0; y < 5; y++) { const x = MAP[m][y].indexOf(c); if (x >= 0) return [x, y]; } };
  function home(){ const [x, y] = find('S'); pos = { x, y, d: 1 }; rot = 90; step = bad = -1; draw(); }
  segOn(lv, v => { clearTimeout(timer); busy = false; m = +v; prog = []; home(); say('info', T.drStart); });
  undo.addEventListener('click', () => { if (!busy) { prog.pop(); home(); } }); clear.addEventListener('click', () => { if (!busy) { prog = []; home(); say('info', T.drStart); } });
  send.addEventListener('click', () => { if (busy) return; if (!prog.length) return say('bad', T.drEmpty); home(); busy = true; say('info', T.drWait); draw(); timer = setTimeout(() => { say('info', T.drGo); next(); }, 1600); });
  const stop = (c, h) => { busy = false; say(c, h); draw(); };
  function next(){
    step++; const [gx, gy] = find('G');
    if (step >= prog.length) { step = -1; if (pos.x === gx && pos.y === gy) { done.add(m); return stop('good', `<b>${T.drWin(prog.length)}</b>` + (done.size === 3 ? T.drAll : '')); } return stop('bad', T.drShort); }
    const c = prog[step];
    if (c === 'F') { const x = pos.x + DX[pos.d], y = pos.y + DY[pos.d]; const out = x < 0 || y < 0 || x > 7 || y > 4; if (out || MAP[m][y][x] === '#') { bad = step; return stop('bad', out ? T.drEdge : T.drRock); } pos.x = x; pos.y = y; }
    else { const k = c === 'R' ? 1 : -1; pos.d = (pos.d + k + 4) % 4; rot += 90 * k; }
    draw(); timer = setTimeout(next, 420);
  }
  function draw(){
    let s = '<rect width="416" height="266" rx="10" fill="#3b1a12"/>';
    MAP[m].forEach((row, y) => [...row].forEach((c, x) => {
      const X = 8 + x * 50, Y = 8 + y * 50; s += `<rect x="${X + 1}" y="${Y + 1}" width="48" height="48" rx="5" fill="${(x + y) % 2 ? '#8f4127' : '#9c4a2d'}"/>`;
      if (c === '#') s += `<path d="M${X + 8} ${Y + 40}l4-20 11-11 14 5 7 16-4 11z" fill="#57423a" stroke="#2b1c17" stroke-width="2"/><path d="M${X + 15} ${Y + 21}l8-8 10 4-8 7z" fill="#8a6f63"/>`;
      if (c === 'S') s += `<circle cx="${X + 25}" cy="${Y + 25}" r="20" fill="none" stroke="#fed7aa" stroke-width="2" stroke-dasharray="4 4"/>`;
      if (c === 'G') s += `<path d="M${X + 16} ${Y + 43}V${Y + 7}" stroke="#f8fafc" stroke-width="3"/><path d="M${X + 17} ${Y + 8}l22 8-22 9z" fill="#4ade80"/>`;
    }));
    const cx = 8 + pos.x * 50 + 25, cy = 8 + pos.y * 50 + 25;
    s += `<g transform="translate(${cx} ${cy}) rotate(${rot})">${[-13, 0, 13].map(y => `<rect x="-19" y="${y - 5}" width="8" height="10" rx="2" fill="#18181b"/><rect x="11" y="${y - 5}" width="8" height="10" rx="2" fill="#18181b"/>`).join('')}<rect x="-12" y="-17" width="24" height="33" rx="4" fill="#f5f5f4" stroke="#78716c" stroke-width="1.500"/><rect x="-9" y="-3" width="18" height="15" rx="2" fill="#1d4ed8"/><path d="M-3-3v15M3-3v15M-9 4.500H9" stroke="#93c5fd" stroke-width="1"/><circle cx="-7" cy="-16" r="4" fill="#fde047" stroke="#a16207"/><circle cx="7" cy="-16" r="4" fill="#fde047" stroke="#a16207"/></g>`;
    svg.innerHTML = s;
    list.innerHTML = prog.map((c, i) => `<span class="${i === bad ? 'x' : i === step && busy ? 'on' : ''}" title="${T['dr' + c]}">${IC[c]}</span>`).join('');
    [send, undo, clear, ...cmd.querySelectorAll('button')].forEach(b => { b.disabled = busy; });
  }
  home(); say('info', T.drStart);
})();

/* Explore 3: The Ramp Test. Simple model: distance grows with height; sticking axles waste most of the energy. */
(function(){
  const svg = document.getElementById('rm-svg'), gr = document.getElementById('rm-gr'), fb = document.getElementById('rm-fb'), go = document.getElementById('rm-go');
  const v = { h: 10, w: 's', a: 't' }, runs = [], WOB = [2, -3, 4, 0, -4, 3, -1]; let k = 0, p = 0, dist = 0, run = false, last = null;
  segOn(document.getElementById('rm-h'), x => { v.h = +x; reset(); }); segOn(document.getElementById('rm-w'), x => { v.w = x; reset(); }); segOn(document.getElementById('rm-a'), x => { v.a = x; reset(); });
  const calc = () => Math.round(v.h * 10 * (v.a === 'f' ? 1 : 0.3) * (v.w === 'l' ? 1 : 0.75) + WOB[k % 7]);
  function reset(){ p = 0; dist = 0; draw(); }
  const CM = 1, X0 = 150, G = 158;   // the ramp ends at X0; 1 cm = 1 unit on the floor
  function draw(){
    const r = v.w === 'l' ? 13 : 8, hy = G - v.h * 2.600, ang = Math.atan2(G - hy, 118);
    let s = `<rect width="520" height="190" rx="12" fill="#1c2230"/><rect y="${G}" width="520" height="32" fill="#57493a"/><path d="M${X0 - 118} ${G}V${hy}L${X0} ${G}z" fill="#b98b4e" stroke="#e7c58b" stroke-width="2"/><text x="${X0 - 112}" y="${G + 20}" font-size="13" font-weight="800" fill="#fde9c8">${v.h} cm</text>`;
    for (let c = 0; c <= 340; c += 20) s += `<path d="M${X0 + c * CM} ${G}v${c % 100 ? 6 : 11}" stroke="#fde047" stroke-width="2"/>` + (c % 100 ? '' : `<text x="${X0 + c}" y="${G + 25}" font-size="13" font-weight="800" fill="#fde047" text-anchor="middle">${c}</text>`);
    s += `<path d="M${X0 + 100} 60V${G}" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 5"/>`;
    // the model: p 0..1 on the ramp, 1..2 on the floor. The front wheel marks the distance.
    let x, y, a; if (p < 1) { const q = 0.34 + 0.66 * p; x = X0 - 118 * (1 - q); y = hy + (G - hy) * q; a = ang * 180 / Math.PI; } else { x = X0 + dist * (1 - Math.pow(2 - p, 2)); y = G; a = 0; }
    s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><rect x="-38" y="${-r - 20}" width="44" height="18" rx="3" fill="#f5f5f4" stroke="#78716c" stroke-width="1.500"/><path d="M-8 ${-r - 20}v-12h-7" stroke="#d6d3d1" stroke-width="3" fill="none"/><rect x="-20" y="${-r - 37}" width="11" height="8" rx="2" fill="#f97316"/><path d="M-32 ${-r - 20}v-9" stroke="#d6d3d1" stroke-width="2.500"/><circle cx="-32" cy="${-r - 31}" r="3.500" fill="#38bdf8"/>${[-30, 0].map(w => `<circle cx="${w}" cy="${-r}" r="${r}" fill="#be123c" stroke="#fecdd3" stroke-width="2"/><path d="M${w} ${-r}l${(Math.cos(p * 14) * r * 0.75).toFixed(1)} ${(Math.sin(p * 14) * r * 0.75).toFixed(1)}" stroke="#fecdd3" stroke-width="2"/><circle cx="${w}" cy="${-r}" r="2.500" fill="#fde68a"/>`).join('')}</g>`;
    svg.innerHTML = s; go.disabled = run; graph();
  }
  function graph(){
    let s = '<rect width="360" height="260" rx="12" fill="#14171d"/>';
    for (let c = 0; c <= 300; c += 50) { const y = 190 - c * 0.5; s += `<path d="M50 ${y}H346" stroke="${c === 100 ? '#4ade80' : '#334155'}" stroke-width="${c === 100 ? 2 : 1}"${c === 100 ? ' stroke-dasharray="5 5"' : ''}/><text x="44" y="${y + 4.500}" font-size="13" font-weight="700" fill="#cbd5e1" text-anchor="end">${c}</text>`; }
    s += `<text x="50" y="20" font-size="13.500" font-weight="800" fill="#f9a8d4">${T.rmY}</text>`;
    runs.forEach((o, i) => { const x = 60 + i * 48, h = o.d * 0.5; s += `<rect x="${x}" y="${190 - h}" width="34" height="${h}" rx="3" fill="${o.d >= 100 ? '#4ade80' : '#f472b6'}"/><text x="${x + 17}" y="${184 - h}" font-size="13" font-weight="900" fill="#f8fafc" text-anchor="middle">${o.d}</text><text x="${x + 17}" y="207" font-size="13.500" font-weight="900" fill="#e2e8f0" text-anchor="middle">${o.n}</text><text x="${x + 17}" y="224" font-size="12" font-weight="700" fill="#cbd5e1" text-anchor="middle">h${o.h}</text><text x="${x + 17}" y="239" font-size="12" font-weight="700" fill="#cbd5e1" text-anchor="middle">${T.rmSL[o.w]} ${o.a === 'f' ? '○' : '×'}</text>`; });
    s += `<text x="200" y="255" font-size="12.500" font-weight="800" fill="#94a3b8" text-anchor="middle">${T.rmX}</text>`; gr.innerHTML = s;
  }
  go.addEventListener('click', () => { if (run) return; p = 0; dist = calc(); run = true; draw(); });
  document.getElementById('rm-0').addEventListener('click', () => { if (run) return; runs.length = 0; k = 0; last = null; fb.className = 's-fb info'; fb.innerHTML = T.rmStart; reset(); });
  document.querySelectorAll('#rm-h button,#rm-w button,#rm-a button').forEach(b => b.addEventListener('click', e => { if (run) { run = false; } draw(); }));
  function finish(){
    run = false; k++; const n = last ? ['h', 'w', 'a'].filter(q => last[q] !== v[q]).length : -1; last = { ...v }; runs.push({ ...v, d: dist, n: k }); if (runs.length > 6) runs.shift();
    fb.className = 's-fb ' + (dist >= 100 ? 'good' : 'info'); fb.innerHTML = T.rmRes(dist) + (dist >= 100 ? T.rmOk : T.rmNo) + (n === 0 ? T.rmSame : n === 1 ? T.rmFair : n > 1 ? T.rmUnfair : ''); draw();
  }
  setInterval(() => { if (!run || document.hidden || !svg.getClientRects().length) return; p = Math.min(2, p + (p < 1 ? 0.06 : 0.035)); if (p >= 2) finish(); else draw(); }, 45);
  fb.innerHTML = T.rmStart; const key = document.createElement('p'); key.textContent = T.rmKey; key.style.cssText = 'font-size:14px;color:var(--muted);margin:8px 0 0;text-align:center'; gr.parentNode.after(key); gr.parentNode.parentNode.style.alignItems = 'start'; const box = document.createElement('div'); gr.parentNode.before(box); box.append(gr.parentNode, key);
  draw();
})();
