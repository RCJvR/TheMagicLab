/* Explore 1: Count the Wheels and Axles */
(function(){
  // [key, picture (sticker name or emoji), wheels, axles]
  const V = [['bicycle', 'bicycle', 2, 2], ['car', 'car', 4, 2], ['tractor', 'tractor', 4, 2], ['pram', 'pram', 4, 2], ['motorbike', 'motorbike', 2, 2], ['truck', 'truck', 6, 3], ['wheelbarrow', 'wheelbarrow', 1, 1]];
  const card = document.getElementById('wc-card'), fb = document.getElementById('wc-fb'), prog = document.getElementById('wc-prog'), score = document.getElementById('wc-score');
  let deck = [], i = 0, w = 0, a = 0, pts = 0, checked = false;
  const set = () => { document.getElementById('wc-w').textContent = w; document.getElementById('wc-a').textContent = a; };
  [['wc-w-', () => w = Math.max(0, w - 1)], ['wc-w+', () => w = Math.min(10, w + 1)], ['wc-a-', () => a = Math.max(0, a - 1)], ['wc-a+', () => a = Math.min(6, a + 1)]].forEach(([id, f]) => document.getElementById(id).addEventListener('click', () => { if (!checked) { f(); set(); } }));
  function start(){ deck = V.slice().sort(() => Math.random() - 0.5); i = 0; pts = 0; show(); }
  function show(){
    checked = false; w = 0; a = 0; set();
    if (i >= deck.length) { card.innerHTML = `<div class="end-card">${STK('bicycle')}<span>${T.end(pts, deck.length)}</span></div>`; prog.style.width = '100%'; fb.className = 's-fb info'; fb.innerHTML = T.endTip; document.getElementById('wc-next').textContent = T.again; return; }
    const [k, pic] = deck[i];
    card.innerHTML = `<span class="e" aria-hidden="true">${STK(pic)}</span><span class="n">${T.veh[k]}</span>`;
    prog.style.width = (i / deck.length * 100) + '%'; score.textContent = `${pts} / ${i}`;
    document.getElementById('wc-next').textContent = T.next;
    fb.className = 's-fb info'; fb.innerHTML = T.ask;
  }
  document.getElementById('wc-check').addEventListener('click', () => {
    if (checked || i >= deck.length) return; checked = true;
    const [k, , W, A] = deck[i], ok = w === W && a === A; if (ok) pts++;
    fb.className = 's-fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = (ok ? `<b>${T.right}</b> ` : `<b>${T.notQuite}</b> `) + T.has(T.veh[k], W, A) + (T.extra[k] ? ' ' + T.extra[k] : '');
    score.textContent = `${pts} / ${i + 1}`;
  });
  document.getElementById('wc-next').addEventListener('click', () => { if (i >= deck.length) start(); else { i++; show(); } });
  start();
})();

/* Explore 2: Drag or Roll? */
(function(){
  const PULL = { drag: 40, rollers: 12, wheels: 6 };   // size of pull needed (spring balance units)
  const svg = document.getElementById('dr-svg'), fb = document.getElementById('dr-fb'), table = document.getElementById('dr-table');
  let way = 'drag', x = 0, timer = null, res = {}, ang = 0;
  segOn(document.getElementById('dr-way'), v => { way = v; reset(); });
  document.getElementById('dr-reset').addEventListener('click', () => { res = {}; reset(); });
  document.getElementById('dr-pull').addEventListener('click', () => {
    if (timer) return; x = 0;
    timer = setInterval(() => {
      x += way === 'drag' ? 2 : 5; ang += way === 'drag' ? 0 : 10;
      if (x >= 240) { x = 240; clearInterval(timer); timer = null; res[way] = PULL[way]; fb.className = 's-fb good'; fb.innerHTML = T.res[way]; drawTable(); }
      draw();
    }, 30);
  });
  function reset(){ if (timer) clearInterval(timer); timer = null; x = 0; fb.className = 's-fb info'; fb.innerHTML = T.s2start; draw(); drawTable(); }
  function drawTable(){ const ks = ['drag', 'rollers', 'wheels'].filter(k => k in res); table.innerHTML = ks.length ? `<tr><th>${T.thWay}</th><th>${T.thPull}</th></tr>` + ks.map(k => `<tr><td>${T[k === 'wheels' ? 'wheelsOpt' : k]}</td><td>${'■'.repeat(Math.round(res[k] / 4))} ${res[k]}</td></tr>`).join('') : ''; }
  function draw(){
    const bx = 60 + x, pull = timer || x ? PULL[way] : 0;
    let s = '<rect width="520" height="200" rx="12" fill="#14171d"/><rect y="150" width="520" height="50" fill="#57534e"/>';
    for (let k = 0; k < 26; k++) s += `<path d="M${k * 20} 150 l10 6" stroke="#44403c" stroke-width="2"/>`;
    const base = way === 'drag' ? 150 : 132;
    if (way === 'rollers') [bx + 10, bx + 50, bx + 90].forEach(cx => { s += `<circle cx="${cx}" cy="141" r="9" fill="#a16207" stroke="#78350f" stroke-width="2"/><path d="M${cx} 141 l${Math.cos(ang / 57) * 8} ${Math.sin(ang / 57) * 8}" stroke="#78350f" stroke-width="2"/>`; });
    if (way === 'wheels') { s += `<rect x="${bx}" y="124" width="100" height="8" fill="#334155"/>`; [bx + 18, bx + 82].forEach(cx => { s += `<circle cx="${cx}" cy="138" r="12" fill="#1f2937" stroke="#94a3b8" stroke-width="3"/><path d="M${cx} 138 l${Math.cos(ang / 57) * 10} ${Math.sin(ang / 57) * 10}" stroke="#94a3b8" stroke-width="2"/>`; }); }
    s += `<rect x="${bx}" y="${base - 54}" width="100" height="54" rx="4" fill="#c2410c"/><rect x="${bx + 10}" y="${base - 46}" width="80" height="12" rx="2" fill="#fde68a" opacity=".6"/><rect x="${bx + 10}" y="${base - 28}" width="80" height="12" rx="2" fill="#fde68a" opacity=".6"/>`;
    if (way === 'drag' && (timer || x)) s += `<path d="M${bx - 10} 150 l-14 -4 M${bx - 12} 146 l-12 -8" stroke="#a8a29e" stroke-width="2"/>`;
    // spring balance
    const hx = bx + 100, len = 30 + pull * 1.6;
    s += `<path d="M${hx} ${base - 27} L${hx + 14} ${base - 27}" stroke="#e2e8f0" stroke-width="2"/><rect x="${hx + 14}" y="${base - 34}" width="${len}" height="14" rx="4" fill="#475569"/>`;
    let coil = `M${hx + 18} ${base - 27}`; for (let k = 1; k <= 10; k++) coil += ` L${hx + 18 + k * (len - 8) / 10} ${base - 27 + (k % 2 ? -5 : 5)}`;
    s += `<path d="${coil}" stroke="#fbbf24" stroke-width="2" fill="none"/><path d="M${hx + 14 + len} ${base - 27} L${hx + 40 + len} ${base - 27}" stroke="#e2e8f0" stroke-width="2"/><circle cx="${hx + 48 + len}" cy="${base - 27}" r="8" fill="#fbbf24"/>`;
    if (pull) s += `<text x="${hx + 14 + len / 2}" y="${base - 42}" font-size="13" font-weight="800" fill="#fde047" text-anchor="middle">${T.pullTxt(pull)}</text>`;
    svg.innerHTML = s;
  }
  reset();
})();

/* Explore 3: Vehicle Lab */
(function(){
  const svg = document.getElementById('vd-svg'), fb = document.getElementById('vd-fb'), table = document.getElementById('vd-table');
  const D = { wheel: 'caps', hole: 'centre', fix: 'straw' };
  let x = 0, timer = null, ang = 0, tests = [];
  segOn(document.getElementById('vd-wheel'), v => { D.wheel = v; ready(); });
  segOn(document.getElementById('vd-hole'), v => { D.hole = v; ready(); });
  segOn(document.getElementById('vd-fix'), v => { D.fix = v; ready(); });
  document.getElementById('vd-test').addEventListener('click', () => {
    if (timer) return;
    const d = dist(); x = 0; let v = 0;
    timer = setInterval(() => {
      const onRamp = x < 90;
      v = onRamp ? v + 0.25 : Math.max(0, v - (0.25 * 140 / Math.max(1, d)) );
      if (D.wheel === 'square') v = Math.min(v, 0.6);
      x += v; ang += v * (D.wheel === 'card' ? 4 : 6);
      if ((!onRamp && v <= 0) || x >= 90 + d) { x = Math.min(x, 90 + d); clearInterval(timer); timer = null; finish(d); }
      draw();
    }, 30);
  });
  function dist(){
    if (D.wheel === 'square') return 0;
    let d = D.wheel === 'card' ? 300 : 260;
    if (D.hole === 'off') d *= 0.35;
    if (D.fix === 'tape') d *= 0.25;
    return Math.round(d);
  }
  function finish(d){
    const cm = Math.round(d / 2);
    tests.push([T[D.wheel], T[D.hole], D.fix === 'straw' ? T.straw : T.tapeFix, cm]);
    table.innerHTML = `<tr><th>${T.s3wheel}</th><th>${T.s3hole}</th><th>${T.s3fix}</th><th>${T.thDist}</th></tr>` + tests.slice(-6).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]} cm</td></tr>`).join('');
    const why = D.wheel === 'square' ? T.why.square : D.fix === 'tape' ? T.why.tape : D.hole === 'off' ? T.why.off : T.why.good(D.wheel);
    fb.className = 's-fb ' + (cm > 100 ? 'good' : 'bad'); fb.innerHTML = T.rolled(cm) + ' ' + why;
  }
  function ready(){ if (timer) clearInterval(timer); timer = null; x = 0; fb.className = 's-fb info'; fb.innerHTML = T.s3start; draw(); }
  function wheel(cx, cy){
    const r = D.wheel === 'card' ? 15 : 11, off = D.hole === 'off' ? 5 : 0;
    const a = ang / 57;
    const hx = cx + Math.cos(a) * off, hy = cy + Math.sin(a) * off;   // hole stays on the axle; the wheel centre wobbles round it
    const wx = cx - Math.cos(a) * off, wy = cy - Math.sin(a) * off;
    let s = D.wheel === 'square' ? `<rect x="${wx - r}" y="${wy - r}" width="${r * 2}" height="${r * 2}" fill="#d6b88a" stroke="#78350f" stroke-width="2" transform="rotate(${ang} ${wx} ${wy})"/>` : `<circle cx="${wx}" cy="${wy}" r="${r}" fill="${D.wheel === 'caps' ? '#ef4444' : '#d6b88a'}" stroke="${D.wheel === 'caps' ? '#991b1b' : '#78350f'}" stroke-width="2"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="2.5" fill="#1f2937"/>`;
    return s;
  }
  function draw(){
    let s = '<rect width="520" height="220" rx="12" fill="#14171d"/><path d="M0 110 L110 180 L0 180Z" fill="#a16207"/><rect y="180" width="520" height="40" fill="#57534e"/>';
    for (let m = 0; m <= 400; m += 50) s += `<path d="M${110 + m} 180 v8" stroke="#94a3b8" stroke-width="2"/><text x="${110 + m}" y="202" font-size="10" fill="#94a3b8" text-anchor="middle">${m / 2} cm</text>`;
    // position: down the ramp for the first 90 px, then along the floor
    let px, py, rot = 0;
    if (x < 90) { px = 20 + x; py = 110 + (px) * 70 / 110 - 18; rot = 32; } else { px = 20 + 90 + (x - 90); py = 162; }
    const r = D.wheel === 'card' ? 15 : 11, bump = D.hole === 'off' ? Math.sin(ang / 57) * 4 : 0;
    s += `<g transform="translate(${px} ${py + (x >= 90 ? 18 - r + bump : 0)}) rotate(${x < 90 ? rot : 0})"><rect x="-6" y="-26" width="64" height="20" rx="4" fill="#38bdf8"/>${D.fix === 'straw' ? '<rect x="2" y="-8" width="6" height="6" fill="#fde047"/><rect x="44" y="-8" width="6" height="6" fill="#fde047"/>' : '<rect x="0" y="-9" width="10" height="8" fill="#bae6fd" opacity=".8"/><rect x="42" y="-9" width="10" height="8" fill="#bae6fd" opacity=".8"/>'}${wheel(5, 0)}${wheel(47, 0)}</g>`;
    svg.innerHTML = s;
  }
  ready();
})();
