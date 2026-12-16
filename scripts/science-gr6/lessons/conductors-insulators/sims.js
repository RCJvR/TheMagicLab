const cellP = (x, y) => `<rect x="${x}" y="${y}" width="46" height="28" rx="4" fill="#15803d" stroke="#e2e8f0" stroke-width="1.5"/><rect x="${x + 33}" y="${y}" width="12" height="28" fill="#d4a017"/><rect x="${x + 45}" y="${y + 8}" width="6" height="12" rx="1.5" fill="#e2e8f0"/><text x="${x + 10}" y="${y + 20}" font-size="17" font-weight="900" fill="#fff" text-anchor="middle">−</text><text x="${x + 39}" y="${y + 20}" font-size="15" font-weight="900" fill="#14171d" text-anchor="middle">+</text>`;
const bulbP = (x, y, on) => (on ? `<circle cx="${x}" cy="${y}" r="42" fill="#fde047" opacity=".25"/>` : '') + `<circle cx="${x}" cy="${y}" r="20" fill="${on ? '#facc15' : '#293241'}" stroke="#e2e8f0" stroke-width="2"/><path d="M${x - 8} ${y + 20}V${y + 2}q4-8 8 0 4-8 8 0V${y + 20}" stroke="${on ? '#b45309' : '#cbd5e1'}" stroke-width="2" fill="none"/><rect x="${x - 14}" y="${y + 18}" width="28" height="19" rx="3" fill="#94a3b8"/><path d="M${x - 14} ${y + 24}h28M${x - 14} ${y + 30}h28" stroke="#475569" stroke-width="1.5"/>`;
const wireP = d => `<path d="${d}" stroke="#ef4444" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;

/* Explore 1: The Gap Tester */
(function(){
  const A = { 'paper-clip': 1, 'plastic-bottle': 0, 'copper-wire': 1, 'glass-jar': 0, coins: 1, 'wooden-spoon': 0, nail: 1, tyre: 0, 'ceramic-mug': 0, 'gold-ring': 1, chalk: 0, paper: 0 }, keys = Object.keys(A);
  const pick = document.getElementById('te-pick'), svg = document.getElementById('te-svg'), fb = document.getElementById('te-fb'), bins = document.querySelectorAll('#te-bins .bin'); let cur, res, pts;
  pick.innerHTML = keys.map(k => `<button type="button" data-v="${k}" aria-pressed="false"><span class="e" aria-hidden="true">${STK(k)}</span>${T.teN[k]}</button>`).join('');
  const msg = k => (A[k] ? T.teY : T.teX)(T.teN[k]);
  segOn(pick, v => { cur = v; fb.className = 's-fb info'; fb.innerHTML = v in res ? msg(v) : T.teAsk(T.teN[v]); draw(); });
  bins.forEach(b => b.addEventListener('click', () => {
    if (!cur || cur in res) return; const ok = +b.dataset.v === A[cur]; res[cur] = 1; if (ok) pts++;
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${msg(cur)}${Object.keys(res).length === keys.length ? T.teDone(pts) : ''}`; draw(); if (!ok) b.classList.add('wrong');
  }));
  document.getElementById('te-reset').addEventListener('click', start);
  function start(){ cur = null; res = {}; pts = 0; pick.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')); fb.className = 's-fb info'; fb.innerHTML = T.teStart; draw(); }
  function draw(){
    const done = cur in res, on = done && A[cur];
    bins.forEach(b => { b.disabled = !cur || done; b.classList.remove('wrong'); b.classList.toggle('right', done && +b.dataset.v === A[cur]); });
    ['c', 'i'].forEach((id, n) => { document.getElementById('te-' + id).innerHTML = Object.keys(res).filter(k => A[k] === 1 - n).map(k => T.teN[k]).join('<br>') || '…'; });
    document.getElementById('te-score').textContent = `${pts} / ${Object.keys(res).length}`;
    const clip = (x, r) => `<g transform="translate(${x} 178) rotate(${r})"><path d="M-6 0h12l-3 22h-6z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.5"/><path d="M-5 22v9M5 22v9" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/></g>`;
    svg.innerHTML = '<rect width="320" height="232" rx="12" fill="#14171d"/>' + wireP('M146 72H50V178H86') + wireP('M174 72H270V178H234') + cellP(27, 100) .replace(/^/, '<g transform="rotate(-90 50 114)">') + '</g>' + bulbP(160, 38, on) + (cur ? SVGE(160, 178, cur, 78) : '<rect x="122" y="152" width="76" height="52" rx="8" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="6 5"/><text x="160" y="187" font-size="26" font-weight="900" fill="#fde047" text-anchor="middle">?</text>') + clip(88, -90) + clip(232, 90);
  }
  start();
})();

/* Explore 2: Which Part Is Which? */
(function(){
  const svg = document.getElementById('pt-svg'), bins = document.querySelectorAll('#pt-bins .bin'), fb = document.getElementById('pt-fb'), next = document.getElementById('pt-next'), score = document.getElementById('pt-score'), prog = document.getElementById('pt-prog'), name = document.getElementById('pt-name');
  const A = [1, 0, 1, 0, 1, 0, 1, 0], O = [2, 5, 1, 6, 0, 7, 3, 4], AT = [[128, 100], [84, 68], [309, 66], [226, 66], [39, 196], [98, 196], [194, 196], [284, 196]];
  const ART = `<rect width="340" height="260" rx="12" fill="#1e293b"/><path d="M170 8V252M8 130H332" stroke="#475569" stroke-width="2"/>
    <g><path d="M12 20H120M12 34H96M20 20L34 34 48 20 62 34 76 20 90 34 104 20M12 20V122M30 34V122M12 50L30 66M30 50L12 66M12 82L30 98M30 82L12 98" stroke="#94a3b8" stroke-width="4" fill="none"/><path d="M84 34V100" stroke="#64748b" stroke-width="3"/>${[44, 56, 68, 80].map(y => `<path d="M70 ${y + 5}q14-14 28 0z" fill="#c2723a" stroke="#f5d0b0" stroke-width="1.5"/>`).join('')}<path d="M40 112Q84 92 164 102" stroke="#e2e8f0" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g><rect x="184" y="50" width="76" height="32" rx="5" fill="#f1f5f9"/><rect x="250" y="55" width="26" height="9" fill="#3b82f6"/><rect x="250" y="67" width="26" height="9" fill="#a16207"/>${[57, 59.5, 62, 69, 71.5, 74].map((y, i) => `<path d="M276 ${y}q18 ${(i % 3 - 1) * 4} 38 ${(i % 3 - 1) * 5}" stroke="#f59e0b" stroke-width="2.4" fill="none"/>`).join('')}<path d="M184 56h62" stroke="#fff" stroke-width="3" opacity=".7"/></g>
    <g><path d="M22 168h44v10H22zM22 214h44v10H22z" fill="#d4a94a" stroke="#fef3c7" stroke-width="1.2"/><path d="M14 190h52v13H14z" fill="#d4a94a" stroke="#fef3c7" stroke-width="1.2"/><path d="M64 156h46q16 0 20 22l2 18-2 18q-4 22-20 22H64z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><path d="M132 196h32" stroke="#f1f5f9" stroke-width="11"/><path d="M76 166v60" stroke="#cbd5e1" stroke-width="3"/></g>
    <g><path d="M182 190l12-2h52v16h-52l-12-2z" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.5"/><rect x="244" y="178" width="80" height="36" rx="13" fill="#facc15" stroke="#fef9c3" stroke-width="2"/><path d="M258 188h54M258 196h54M258 204h54" stroke="#a16207" stroke-width="3" stroke-linecap="round"/></g>`;
  let i = 0, pts = 0, locked = false;
  function show(){
    locked = false; prog.style.width = (i / O.length * 100) + '%'; score.textContent = `${pts} / ${i}`; fb.className = 's-fb info'; bins.forEach(b => { b.disabled = i >= O.length; b.classList.remove('right', 'wrong'); });
    if (i >= O.length) { svg.innerHTML = ART; name.textContent = ''; fb.innerHTML = `<b>${T.ptEnd(pts, O.length)}</b> ${T.ptTip}`; next.textContent = T.again; next.disabled = false; return; }
    const p = AT[O[i]]; svg.innerHTML = ART + `<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="none" stroke="#0f172a" stroke-width="8"/><circle cx="${p[0]}" cy="${p[1]}" r="24" fill="none" stroke="#fde047" stroke-width="4.5"/>`;
    name.textContent = T.ptN[O[i]]; fb.innerHTML = T.s2how; next.textContent = T.next; next.disabled = true;
  }
  bins.forEach(b => b.addEventListener('click', () => {
    if (locked || i >= O.length) return; locked = true; const a = A[O[i]], ok = +b.dataset.v === a; if (ok) pts++;
    bins.forEach(x => { x.disabled = true; if (+x.dataset.v === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
    fb.className = 's-fb ' + (ok ? 'good' : 'bad'); fb.innerHTML = `<b>${ok ? T.right : T.notQuite}</b> ${T.ptW[O[i]]}`; score.textContent = `${pts} / ${i + 1}`; next.disabled = false;
  }));
  next.addEventListener('click', () => { if (i >= O.length) { i = 0; pts = 0; } else i++; show(); });
  show();
})();

/* Explore 3: The Switch Maker */
(function(){
  const OPT = { a: ['cb', 'cu', 'pl'], b: ['mt', 'wd', 'cb'], c: ['pp', 'mp'] }, COL = { cu: '#d97706', cb: '#b08968', pl: '#38bdf8', wd: '#a16207', mt: '#94a3b8', mp: '#e2e8f0', pp: '#f472b6' };
  const svg = document.getElementById('sm-svg'), fb = document.getElementById('sm-fb'), go = document.getElementById('sm-go'), checks = document.getElementById('sm-checks');
  const v = { a: 'cb', b: 'wd', c: 'mp' }; let down = false, seen = {};
  Object.keys(OPT).forEach(p => { const el = document.getElementById('sm-' + p); el.innerHTML = OPT[p].map(k => `<button type="button" data-v="${k}" aria-pressed="${k === v[p]}">${T.smM[k]}</button>`).join(''); segOn(el, x => { v[p] = x; down = false; seen = {}; fb.className = 's-fb info'; fb.innerHTML = T.smStart; draw(); }); });
  const lit = d => v.c === 'mp' && (v.b === 'mt' || (d && v.a === 'cu'));
  go.addEventListener('click', () => {
    down = !down; seen[down ? 'p' : 'r'] = lit(down); const all = 'p' in seen && 'r' in seen;
    const k = v.c === 'pp' ? 'pins' : v.b === 'mt' ? 'base' : v.a !== 'cu' ? 'strip' : 'good';
    if (!all) { fb.className = 's-fb info'; fb.innerHTML = T.smHalf; } else { fb.className = 's-fb ' + (k === 'good' ? 'good' : 'bad'); fb.innerHTML = T.smW[k]; } draw();
  });
  function draw(){
    const on = lit(down); go.textContent = down ? T.smR : T.smP;
    checks.innerHTML = [['p', seen.p === true], ['r', seen.r === false]].map(([k, ok], i) => `<div class="${k in seen ? (ok ? 'y' : 'x') : ''}"><span>${T.smK[i]}</span><span>${k in seen ? (ok ? T.smY : T.smX) : '?'}</span></div>`).join('');
    let s = '<rect width="320" height="240" rx="12" fill="#14171d"/>' + wireP('M36 84V164H92') + wireP('M60 70H206') + wireP('M234 70H290V164H228') + wireP('M36 84V70H64') + cellP(86, 56) + bulbP(220, 36, on);
    s += `<rect x="62" y="186" width="196" height="30" rx="5" fill="${COL[v.b]}" stroke="#e2e8f0" stroke-width="1.5"/>` + (v.b === 'wd' ? '<path d="M70 196h180M70 206h180" stroke="#713f12" stroke-width="1.5" opacity=".7"/>' : v.b === 'mt' ? '<path d="M70 192h180" stroke="#f1f5f9" stroke-width="3" opacity=".8"/>' : '<path d="M70 201h180" stroke="#7c5c3e" stroke-width="5" stroke-dasharray="6 4"/>');
    if (on && v.b === 'mt') s += '<path d="M96 201H224" stroke="#fde047" stroke-width="4" stroke-dasharray="8 6"/>';
    [96, 224].forEach(x => { s += `<path d="M${x} 170v20" stroke="${COL[v.c]}" stroke-width="6"/><path d="M${x - 13} 170q13-14 26 0z" fill="${COL[v.c]}" stroke="#0f172a"/>`; });
    s += `<path d="M96 162Q150 ${down ? 160 : 150} 232 ${down ? 162 : 124}" stroke="${COL[v.a]}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    if (down) s += '<path d="M214 104v34m-10-11l10 12 10-12" stroke="#e2e8f0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    svg.innerHTML = s;
  }
  fb.innerHTML = T.smStart; draw();
})();
