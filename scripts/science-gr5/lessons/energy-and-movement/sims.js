/* Explore 1: Elastic Launcher */
(function(){
  const svg = document.getElementById('el-svg'), fb = document.getElementById('el-fb'), log = document.getElementById('el-log'), pull = document.getElementById('el-pull');
  let bands = 1, x = 0, target = 0, timer = null, launched = false;
  const POST = 70, SCALE = 5.2;  // px per cm of pull
  segOn(document.getElementById('el-bands'), v => { bands = +v; reset(); });
  pull.addEventListener('input', reset);
  document.getElementById('el-reset').addEventListener('click', reset);
  document.getElementById('el-go').addEventListener('click', () => {
    if (timer || launched) return;
    const p = +pull.value;
    if (!p) { fb.className = 's-fb bad'; fb.innerHTML = T.noPull; return; }
    target = Math.min(400, p * p * 1.4 * bands + p * 4);  // more stretch stores much more energy
    launched = true; x = -p * SCALE;
    timer = setInterval(() => {
      const v = Math.max(1.2, (target - x) * 0.09);
      x += v; if (x >= target) { x = target; clearInterval(timer); timer = null; done(p); }
      draw();
    }, 30);
  });
  function done(p){
    const cm = Math.round(target / 2);
    log.innerHTML += `<div><b>${T.row(p, bands)}</b> → ${cm} cm</div>`;
    fb.className = 's-fb good'; fb.innerHTML = T.went(cm, p, bands);
  }
  function reset(){ if (timer) clearInterval(timer); timer = null; launched = false; x = -(+pull.value) * SCALE; fb.className = 's-fb info'; fb.innerHTML = +pull.value ? T.ready(+pull.value) : T.s1start; draw(); }
  function draw(){
    const carX = POST + 24 + x;
    let s = '<rect width="520" height="180" rx="12" fill="#14171d"/><rect y="130" width="520" height="50" fill="#2a2620"/>';
    for (let m = 0; m <= 400; m += 50) s += `<path d="M${POST + 24 + m} 130 v8" stroke="#94a3b8" stroke-width="2"/><text x="${POST + 24 + m}" y="152" font-size="10" fill="#94a3b8" text-anchor="middle">${m / 2} cm</text>`;
    s += `<rect x="${POST - 6}" y="70" width="10" height="62" fill="#a16207"/><rect x="${POST - 6}" y="70" width="10" height="62" fill="#a16207" transform="translate(0 0)"/>`;
    // elastic band(s): from the post top/bottom to the car's back (or straight if released)
    const bx = launched ? POST + 4 : carX - 2;
    for (let k = 0; k < bands; k++) s += `<path d="M${POST} ${84 + k * 6} L${bx} ${104 + k * 3} L${POST} ${122 - k * 6}" stroke="${k ? '#fb7185' : '#f472b6'}" stroke-width="3" fill="none"/>`;
    // toy car
    s += `<g transform="translate(${carX} 100)"><rect x="0" y="0" width="54" height="20" rx="6" fill="#38bdf8"/><path d="M10 0 L18 -12 H38 L46 0Z" fill="#7dd3fc"/><circle cx="12" cy="24" r="7" fill="#1f2937" stroke="#94a3b8" stroke-width="2"/><circle cx="42" cy="24" r="7" fill="#1f2937" stroke="#94a3b8" stroke-width="2"/></g>`;
    svg.innerHTML = s;
  }
  reset();
})();

/* Explore 2: Twist-up Plane */
(function(){
  const SNAP = 140;
  const svg = document.getElementById('tw-svg'), fb = document.getElementById('tw-fb'), tEl = document.getElementById('tw-turns');
  let turns = 0, flying = false, px = 40, py = 120, ang = 0, timer = null, left = 0, snapped = false;
  document.getElementById('tw-wind').addEventListener('click', () => {
    if (flying) return;
    if (snapped) { fb.className = 's-fb bad'; fb.innerHTML = T.newBand; return; }
    turns += 10;
    if (turns > SNAP) { snapped = true; turns = 0; fb.className = 's-fb bad'; fb.innerHTML = T.snap; }
    else { fb.className = 's-fb info'; fb.innerHTML = turns >= 110 ? T.careful(turns) : T.wound(turns); }
    draw();
  });
  document.getElementById('tw-fly').addEventListener('click', () => {
    if (flying || snapped) return;
    if (!turns) { fb.className = 's-fb bad'; fb.innerHTML = T.noTurns; return; }
    flying = true; left = turns; const start = turns;
    timer = setInterval(() => {
      left = Math.max(0, left - 1.4); ang += left > 0 ? 40 : 0;
      const power = left / 140;
      px += 1.2 + power * 6; py += left > 0 ? -power * 1.6 + 0.35 : 1.8;
      if (py > 150 || px > 500) { py = Math.min(py, 150); clearInterval(timer); timer = null; flying = false; const d = Math.round((px - 40) / 4.6); fb.className = 's-fb good'; fb.innerHTML = T.flew(start, d); turns = 0; }
      draw();
    }, 30);
  });
  document.getElementById('tw-reset').addEventListener('click', () => { if (timer) clearInterval(timer); timer = null; flying = false; snapped = false; turns = 0; px = 40; py = 120; fb.className = 's-fb info'; fb.innerHTML = T.s2start; draw(); });
  function draw(){
    tEl.textContent = turns;
    const stored = flying ? left : turns;
    document.getElementById('tw-stored').style.width = Math.min(100, stored / SNAP * 100) + '%';
    document.getElementById('tw-move').style.width = flying ? Math.min(100, 30 + left / SNAP * 70) + '%' : '0%';
    let s = '<rect width="520" height="200" rx="12" fill="#1b2a3b"/><rect y="160" width="520" height="40" fill="#3f6b2a"/>';
    if (!flying && px === 40) s += '';
    // plane: body, wing, propeller, elastic underneath
    s += `<g transform="translate(${px} ${py})"><rect x="0" y="-3" width="70" height="6" rx="3" fill="#a16207"/><path d="M24 -3 L40 -24 L48 -24 L40 -3Z" fill="#fde68a"/><path d="M60 -3 L68 -14 L72 -14 L70 -3Z" fill="#fde68a"/>`;
    s += snapped ? '<path d="M8 6 q6 10 0 18 M50 6 q-4 10 4 16" stroke="#f472b6" stroke-width="2.5" fill="none"/>' : `<path d="M6 4 ${Array.from({ length: 8 }, (_, k) => `L${10 + k * 6} ${k % 2 ? 4 : 4 + Math.min(10, stored / 14)}`).join(' ')} L60 4" stroke="#f472b6" stroke-width="2.5" fill="none"/>`;
    s += `<g transform="translate(-4 0) rotate(${ang})"><rect x="-2" y="-16" width="4" height="32" rx="2" fill="#e2e8f0"/></g></g>`;
    svg.innerHTML = s;
  }
  fb.innerHTML = T.s2start; draw();
})();

/* Explore 3: Spring Launcher */
(function(){
  const svg = document.getElementById('sp-svg'), fb = document.getElementById('sp-fb'), log = document.getElementById('sp-log'), press = document.getElementById('sp-press');
  let kind = 'soft', by = 0, timer = null, phase = 'ready';
  segOn(document.getElementById('sp-kind'), v => { kind = v; reset(); });
  press.addEventListener('input', reset);
  document.getElementById('sp-go').addEventListener('click', () => {
    if (timer) return;
    const c = +press.value;
    if (!c) { fb.className = 's-fb bad'; fb.innerHTML = T.noPress; return; }
    const k = kind === 'stiff' ? 2.2 : 1, h = Math.min(190, c * c * 6 * k);   // stored energy grows fast with squash
    let v = Math.sqrt(2 * 0.6 * h), y = 0; phase = 'fly';
    timer = setInterval(() => {
      y += v; v -= 0.6;
      if (y <= 0) { y = 0; clearInterval(timer); timer = null; phase = 'ready'; const cm = Math.round(h / 1.9); log.innerHTML += `<div><b>${T.rowS(c, T[kind])}</b> → ${cm} cm</div>`; fb.className = 's-fb good'; fb.innerHTML = T.jumped(cm, c, kind); }
      by = y; draw();
    }, 30);
  });
  function reset(){ if (timer) clearInterval(timer); timer = null; phase = 'ready'; by = 0; fb.className = 's-fb info'; fb.innerHTML = +press.value ? T.squashed(+press.value) : T.s3start; draw(); }
  function draw(){
    const c = phase === 'ready' ? +press.value : 0, coils = 7, top = 200 + c * 12, base = 270, h = base - top;
    let s = '<rect width="300" height="300" rx="12" fill="#14171d"/><rect y="270" width="300" height="30" fill="#2a2620"/>';
    for (let m = 0; m <= 100; m += 25) { const y = 200 - m * 1.9; s += `<path d="M250 ${y} h12" stroke="#94a3b8" stroke-width="2"/><text x="266" y="${y + 4}" font-size="10" fill="#94a3b8">${m}</text>`; }
    let d = `M150 ${base}`; for (let k = 1; k <= coils * 2; k++) d += ` L${k % 2 ? 128 : 172} ${base - h * k / (coils * 2)}`;
    s += `<path d="${d}" stroke="${kind === 'stiff' ? '#94a3b8' : '#fbbf24'}" stroke-width="${kind === 'stiff' ? 5 : 3}" fill="none" stroke-linejoin="round"/>`;
    s += `<rect x="116" y="${top - 8}" width="68" height="8" rx="3" fill="#e2e8f0"/>`;
    const ballY = top - 24 - by;
    s += `<circle cx="150" cy="${ballY}" r="16" fill="#f472b6"/><circle cx="144" cy="${ballY - 5}" r="4" fill="#fff" opacity=".6"/>`;
    if (phase === 'ready' && c) s += `<path d="M150 ${top - 60} v20 M142 ${top - 48} l8 8 l8 -8" stroke="#e2e8f0" stroke-width="3" fill="none" opacity=".7"/>`;
    svg.innerHTML = s;
  }
  reset();
})();
