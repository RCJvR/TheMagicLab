const wrnd = i => { const x = Math.sin(i * 127.1 + 5.5) * 43758.5; return x - Math.floor(x); };

/* Explore 1: Clean It Up */
(function(){
  const svg = document.getElementById('cl-svg'), tools = document.getElementById('cl-tools'), checks = document.getElementById('cl-checks'), fb = document.getElementById('cl-fb');
  let leaves, mud, germs; // mud 2 thick, 1 fine, 0 none
  tools.innerHTML = Object.keys(T.clT).map(k => `<button type="button" data-v="${k}">${T.clT[k]}</button>`).join('');
  tools.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.v; let m, ok = false;
    if (t === 'sieve') { if (leaves) { leaves = false; ok = true; m = t; } else m = 'sieve0'; }
    else if (leaves && t !== 'boil') m = 'leaves';
    else if (t === 'settle') { if (mud === 2) { mud = 1; ok = true; m = t; } else m = 'settle0'; }
    else if (t === 'filter') { if (mud === 1) { mud = 0; ok = true; m = t; } else m = mud ? 'thick' : 'filter0'; }
    else { if (leaves || mud) m = 'boilD'; else if (germs) { germs = false; ok = true; m = t; } else m = 'boil0'; }
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = T.clM[m] + (!germs && ok ? T.clDone : ''); draw();
  }));
  document.getElementById('cl-reset').addEventListener('click', reset);
  function draw(){
    const done = !germs; tools.querySelectorAll('button').forEach(b => b.disabled = done);
    checks.innerHTML = [!leaves, !mud, !germs].map((y, i) => `<div class="${y ? 'y' : ''}"><span>${T.clC[i]}</span><span>${y ? T.clY : T.clN}</span></div>`).join('');
    let s = '<rect width="320" height="220" rx="12" fill="#12202f"/>' + `<path d="M40 62h124v124q0 14-14 14H54q-14 0-14-14z" fill="${['#8fd6f7', '#b4c6bf', '#8a6a43'][mud]}"/>`;
    for (let i = 0; i < [0, 18, 80][mud]; i++) s += `<circle cx="${(46 + wrnd(i) * 112).toFixed(1)}" cy="${(68 + wrnd(i + 99) * 126).toFixed(1)}" r="${mud > 1 ? 2.5 : 1.5}" fill="#5b3d1e"/>`;
    if (leaves) s += SVGE(66, 70, 'dry-leaf', 42) + SVGE(104, 78, 'dry-leaf', 36) + SVGE(140, 68, 'dry-leaf', 42);
    s += '<path d="M32 32h140M40 32v154q0 14 14 14h96q14 0 14-14V32" fill="rgba(255,255,255,.04)" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    s += `<path d="M150 140L208 110" stroke="#94a3b8" stroke-dasharray="4 4"/><circle cx="246" cy="116" r="48" fill="${['#dff4ff', '#e3ebe6', '#d6c7ad'][mud]}" stroke="#cbd5e1" stroke-width="6"/><path d="M280 152l24 28" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round"/><text x="246" y="52" font-size="15" font-weight="800" fill="#e2e8f0" text-anchor="middle">${T.clLens}</text>`;
    if (germs) [[226, 98, 20], [262, 92, -30], [244, 122, 70], [222, 136, 0], [270, 126, 40]].forEach(p => { s += `<g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"><rect x="-10" y="-5" width="20" height="10" rx="5" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/><path d="M10 0q5-5 9 0M-6-5v-4M0-5v-4M6-5v-4M-6 5v4M0 5v4M6 5v4" stroke="#14532d" stroke-width="1.4" fill="none"/></g>`; });
    svg.innerHTML = s;
  }
  function reset(){ leaves = true; mud = 2; germs = true; fb.className = 's-fb info'; fb.innerHTML = T.clStart; draw(); }
  reset();
})();

/* Explore 2: The Sand Filter (cut bottle, neck down) */
(function(){
  const svg = document.getElementById('fi-svg'), L = document.getElementById('fi-layers'), go = document.getElementById('fi-go'), checks = document.getElementById('fi-checks'), fb = document.getElementById('fi-fb');
  const SZ = { f: 1, c: 2, s: 3, b: 4 }; let lay, out; // out: null or [clear, fast, noclog]
  L.innerHTML = Object.keys(SZ).map(k => `<button type="button" data-v="${k}">${T.fiN[k]}</button>`).join('');
  L.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { if (lay.length >= 4) return; lay.push(b.dataset.v); out = null; fb.className = 's-fb info'; fb.innerHTML = T.fiStart; draw(); }));
  document.getElementById('fi-reset').addEventListener('click', reset);
  go.addEventListener('click', () => {
    const fine = lay.filter(x => x === 'f').length, z = lay.map(x => SZ[x]), up = z.every((x, i) => !i || x >= z[i - 1]); let m;
    if (!lay.length) { m = 'fiEmpty'; out = [0, 1, 1]; }
    else if (!fine) { m = 'fiCoarse'; out = [0, 1, 1]; }
    else if (lay[0] !== 'f') { m = 'fiOrder'; out = [0, 1, 1]; }
    else if (fine > 1) { m = 'fiSlow'; out = [1, 0, lay[lay.length - 1] === 'f' ? 0 : 1]; }
    else if (lay.length === 1) { m = 'fiClog'; out = [1, 0, 0]; }
    else if (!up) { m = 'fiTop'; out = [1, 1, 0]; }
    else if (lay.length === 2 || z[z.length - 1] < 3) { m = 'fiMid'; out = [1, 1, 0]; }
    else { m = 'fiBest'; out = [1, 1, 1]; }
    fb.className = 's-fb ' + (m === 'fiBest' ? 'good' : 'bad'); fb.innerHTML = T[m]; draw();
  });
  const CX = 110, half = y => y > 152 ? Math.max(13, 54 - (y - 152) * 1.36) : 54; // bottle half-width at height y
  function layer(k, y1, y2){
    const c = { f: '#e8cf94', c: '#c99f5a', s: '#9ca3af', b: '#78818f' }[k], r = { f: 1.2, c: 2.6, s: 5.5, b: 9.5 }[k]; let s = `<path d="M${CX - half(y1)} ${y1}H${CX + half(y1)}${y1 < 152 && y2 > 152 ? `V152` : ''}L${CX + half(y2)} ${y2}H${CX - half(y2)}${y1 < 152 && y2 > 152 ? `L${CX - 54} 152` : ''}z" fill="${c}"/>`, n = 0;
    for (let y = y1 + r; y <= y2 - r + .5; y += r * 2.1) for (let x = CX - half(y) + r + 1; x <= CX + half(y) - r - 1; x += r * 2.15) { n++; const j = r * .18; s += `<circle cx="${(x + (wrnd(n) - .5) * j).toFixed(1)}" cy="${(y + (wrnd(n + 50) - .5) * j).toFixed(1)}" r="${(r * .97).toFixed(1)}" fill="${{ f: '#d4b36c', c: '#a97c3a', s: '#cbd5e1', b: '#aab4c2' }[k]}" stroke="${{ f: '#b08d45', c: '#7c5722', s: '#64748b', b: '#475569' }[k]}" stroke-width=".7"/>`; }
    return s;
  }
  function draw(){
    L.querySelectorAll('button').forEach(b => b.disabled = lay.length >= 4);
    checks.innerHTML = T.fiC.map((t, i) => `<div class="${out && out[i] ? 'y' : ''}"><span>${t}</span><span>${out ? (out[i] ? T.fiY : T.fiX) : '?'}</span></div>`).join('');
    let s = '<rect width="260" height="290" rx="12" fill="#12202f"/>', y = 176, lab = `<text x="170" y="188" font-size="12.5" font-weight="700" fill="#e2e8f0">${T.fiCloth}</text>`;
    s += `<path d="M${CX - half(176)} 176H${CX + half(176)}L${CX + 13} 196H${CX - 13}z" fill="#f8fafc" stroke="#cbd5e1"/>`;
    lay.forEach(k => { const t = y - 26; s += layer(k, t, y); lab += `<text x="170" y="${y - 9}" font-size="12.5" font-weight="700" fill="#e2e8f0">${T.fiN[k]}</text>`; y = t; });
    if (out && !out[2]) s += `<rect x="${CX - 54}" y="${y - 24}" width="108" height="24" fill="#8a6a43" opacity=".9"/><rect x="${CX - 54}" y="${y - 5}" width="108" height="5" fill="#4a3013"/>`;
    s += `<path d="M56 26V152L97 182V202H123V182L164 152V26" fill="rgba(186,230,253,.07)" stroke="#7dd3fc" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (out) { const c = out[0] ? '#a5dff9' : '#a08256', h = out[2] ? 40 : 22; s += `<path d="M60 ${268 - h}h100v${h - 6}q0 6-6 6H66q-6 0-6-6z" fill="${c}"/><path d="M110 208q6 10 0 14-6-4 0-14z" fill="${c}"/>`; }
    s += '<path d="M56 186V262q0 10 10 10h88q10 0 10-10V186" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>' + lab;
    svg.innerHTML = s;
  }
  function reset(){ lay = []; out = null; fb.className = 's-fb info'; fb.innerHTML = T.fiStart; draw(); }
  reset();
})();

/* Explore 3: The Water Works */
(function(){
  const svg = document.getElementById('wk-svg'), q = document.getElementById('wk-q'), o = document.getElementById('wk-o'), fb = document.getElementById('wk-fb');
  // nine stations along a path that snakes over three rows; "open" = stations revealed after i questions
  const P = [[56, 44], [160, 44], [264, 44], [264, 120], [160, 120], [56, 120], [56, 196], [160, 196], [264, 196]], OPEN = [1, 2, 3, 4, 6, 8, 9], COL = ['', '#8a7a4a', '#8a7a4a', '#a9a87c', '#7dd3fc', '#7dd3fc', '#7dd3fc', '#8f9a8a', '#7fc2cf'];
  let i = 0;
  const IC = [
    (x, y) => `<path d="M${x - 24} ${y - 4}q12-6 24 0t24 0v16h-48z" fill="#6b8f8a"/><path d="M${x + 18} ${y - 16}h8v28h-14z" fill="#94a3b8"/>`,
    (x, y) => Array.from({ length: 6 }, (_, k) => `<path d="M${x - 18 + k * 7} ${y - 16}v28" stroke="#cbd5e1" stroke-width="3"/>`).join('') + `<path d="M${x - 22} ${y - 16}h44M${x - 22} ${y + 12}h44" stroke="#cbd5e1" stroke-width="3"/>`,
    (x, y) => `<path d="M${x - 22} ${y - 12}h44v22h-44z" fill="#b9b28f"/><path d="M${x - 22} ${y + 10}v-7q22-5 44 0v7z" fill="#5b3d1e"/><path d="M${x - 22} ${y - 16}v28h44v-28" fill="none" stroke="#cbd5e1" stroke-width="3"/>`,
    (x, y) => `<path d="M${x - 20} ${y - 14}h40v9h-40z" fill="#a9cfd6"/><path d="M${x - 20} ${y - 5}h40v10h-40z" fill="#d4b36c"/><path d="M${x - 20} ${y + 5}h40v7h-40z" fill="#94a3b8"/><path d="M${x - 20} ${y - 17}v29h40v-29" fill="none" stroke="#cbd5e1" stroke-width="3"/>`,
    (x, y) => `<path d="M${x - 9} ${y - 10}h18v22h-18z" fill="#facc15"/><path d="M${x - 5} ${y - 17}h10v7h-10z" fill="#e2e8f0"/><path d="M${x} ${y - 5}q6 8 0 12-6-4 0-12z" fill="#0c4a6e"/>`,
    (x, y) => `<path d="M${x - 20} ${y - 10}h40v22h-40z" fill="#cbd5e1"/><ellipse cx="${x}" cy="${y - 10}" rx="20" ry="6" fill="#7dd3fc" stroke="#94a3b8" stroke-width="2"/>`,
    (x, y) => `<path d="M${x - 14} ${y - 4}h28v16h-28z" fill="#fde68a"/><path d="M${x - 19} ${y - 4}l19-14 19 14z" fill="#b45309"/><path d="M${x - 4} ${y + 12}v-10h8v10z" fill="#422006"/>`,
    (x, y) => `<circle cx="${x - 11}" cy="${y}" r="11" fill="#8f9a8a" stroke="#cbd5e1" stroke-width="3"/><circle cx="${x + 13}" cy="${y}" r="11" fill="#7fc2cf" stroke="#cbd5e1" stroke-width="3"/><path d="M${x - 11} ${y}l8-6M${x + 13} ${y}l8-6" stroke="#f8fafc" stroke-width="2"/>`,
    (x, y) => `<path d="M${x - 26} ${y - 6}q13-8 26 0t26 0v14q-13 8-26 0t-26 0z" fill="#7dd3fc"/><path d="M${x - 14} ${y + 2}q7-4 14 0t14 0" stroke="#f8fafc" stroke-width="2" fill="none"/>`];
  function show(msg){
    const d = T.wk[i];
    if (!d) { q.innerHTML = ''; o.innerHTML = ''; fb.className = 's-fb good'; fb.innerHTML = msg + ` <b>${T.wkDone}</b>`; draw(); return; }
    q.textContent = d[0]; o.innerHTML = d[1].map((t, j) => `<button type="button" data-j="${j}">${t}</button>`).join('');
    if (msg) { fb.className = 's-fb good'; fb.innerHTML = msg; } else { fb.className = 's-fb info'; fb.innerHTML = T.s3how; }
    o.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      if (+b.dataset.j === d[2]) { i++; show(`<b>${T.right}</b> ${d[3]}`); }
      else { b.classList.add('bad'); b.disabled = true; fb.className = 's-fb bad'; fb.innerHTML = `<b>${T.notQuite}</b> ${d[0]}`; }
    }));
    draw();
  }
  function draw(){
    const n = OPEN[i]; let s = '<rect width="320" height="230" rx="12" fill="#12202f"/>';
    for (let k = 0; k < 8; k++) { const a = P[k], b = P[k + 1], on = k < n - 1, c = on ? COL[k + 1] : '#334155'; s += a[1] === b[1] ? `<path d="M${a[0] + (b[0] > a[0] ? 34 : -34)} ${a[1]}H${b[0] + (b[0] > a[0] ? -34 : 34)}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` : `<path d="M${a[0]} ${a[1] + 36}V${b[1] - 26}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`; }
    P.forEach((p, k) => { const on = k < n; s += `<rect x="${p[0] - 32}" y="${p[1] - 23}" width="64" height="40" rx="9" fill="${on ? '#1e3a4f' : '#1b2836'}" stroke="${on ? '#7dd3fc' : '#475569'}" stroke-width="2"/>` + (on ? IC[k](p[0], p[1] - 1) : `<text x="${p[0]}" y="${p[1] + 5}" font-size="20" font-weight="800" fill="#94a3b8" text-anchor="middle">?</text>`) + (on ? `<text x="${p[0]}" y="${p[1] + 31}" font-size="12" font-weight="700" fill="#e2e8f0" text-anchor="middle">${T.wkS[k]}</text>` : ''); });
    svg.innerHTML = s;
  }
  document.getElementById('wk-reset').addEventListener('click', () => { i = 0; show(''); });
  show('');
})();
