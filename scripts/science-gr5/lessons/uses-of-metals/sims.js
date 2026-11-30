/* Explore 1: Hot Spoon Race */
(function(){
  // seconds for the heat to reach the top of each handle (null = not within 5 minutes)
  const SP = [['metal', 70, '#cbd5e1'], ['wood', null, '#b07a45'], ['plastic', null, '#60a5fa']];
  const svg = document.getElementById('hs-svg'), fb = document.getElementById('hs-fb'), log = document.getElementById('hs-log'), tEl = document.getElementById('hs-time'), play = document.getElementById('hs-play');
  let t = 0, timer = null, melted = {};
  play.addEventListener('click', () => { if (timer) { stop(); return; } if (t >= 300) reset(); timer = setInterval(step, 160); play.textContent = T.pause; });
  document.getElementById('hs-reset').addEventListener('click', reset);
  function stop(){ clearInterval(timer); timer = null; play.textContent = T.start; }
  function reset(){ stop(); t = 0; melted = {}; log.innerHTML = ''; fb.className = 's-fb info'; fb.innerHTML = T.s1start; draw(); }
  function frac(sp){ const [, full] = sp; return full ? Math.min(1, t / full) : Math.min(0.32, t / 900); }
  function step(){
    t += 5;
    SP.forEach(sp => { if (!melted[sp[0]] && frac(sp) >= 1) { melted[sp[0]] = t; log.innerHTML += `<div><b>${T.at(t)}</b> ${T.melt(T.sp[sp[0]])}</div>`; fb.className = 's-fb good'; fb.innerHTML = T.metalWins; } });
    if (t >= 300) { stop(); fb.className = 's-fb good'; fb.innerHTML = T.end; }
    draw();
  }
  function draw(){
    tEl.textContent = `${t} s`;
    let s = '<rect width="320" height="260" rx="12" fill="#14171d"/>';
    SP.forEach((sp, i) => {
      const x = 104 + i * 56, top = 46, bot = 196, f = frac(sp), hy = bot - (bot - top) * f;
      s += `<rect x="${x - 6}" y="${top}" width="12" height="${bot - top}" rx="6" fill="${sp[2]}"/>`;
      s += `<defs><linearGradient id="hg${i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#f97316" stop-opacity=".2"/></linearGradient></defs>`;
      if (f > 0) s += `<rect x="${x - 6}" y="${hy}" width="12" height="${bot - hy}" rx="6" fill="url(#hg${i})" opacity=".85"/>`;
      s += melted[sp[0]] ? `<path d="M${x - 9} ${top + 4} Q${x} ${top - 4} ${x + 9} ${top + 4} L${x + 5} ${top + 22} Q${x + 3} ${top + 30} ${x} ${top + 22} L${x - 5} ${top + 12}Z" fill="#fde047" opacity=".9"/>` : `<ellipse cx="${x}" cy="${top + 2}" rx="11" ry="8" fill="#fde047"/>`;
      s += `<text x="${x}" y="${top - 14}" font-size="12" font-weight="800" fill="#f1f5f9" text-anchor="middle">${T.sp[sp[0]]}</text>`;
    });
    // mug with hot water
    s += '<path d="M78 160 L82 236 Q84 246 96 246 L224 246 Q236 246 238 236 L242 160Z" fill="#475569" opacity=".9"/><rect x="82" y="172" width="156" height="60" fill="#60a5fa" opacity=".55"/><path d="M242 176 Q272 180 268 204 Q264 222 240 222" stroke="#475569" stroke-width="8" fill="none"/>';
    s += [110, 160, 210].map(x => `<path d="M${x - 14} 150 q-6 -10 0 -20 q6 -10 0 -20" stroke="#e2e8f0" stroke-width="2.5" fill="none" opacity=".5"/>`).join('');
    svg.innerHTML = s;
  }
  reset();
})();

/* Explore 2: Magnet Test */
(function(){
  const OBJ = [['paper-clip', 1], ['nail', 1], ['drawing-pin', 1], ['copper-wire', 0], ['aluminium-can', 0], ['gold-ring', 0], ['plastic-bottle', 0], ['wooden-spoon', 0], ['glass-jar', 0]];
  const svg = document.getElementById('mg-svg'), pick = document.getElementById('mg-pick'), fb = document.getElementById('mg-fb'), count = document.getElementById('mg-count');
  const tested = {};
  let cur = -1;
  OBJ.forEach(([k, m], i) => {
    const b = document.createElement('button'); b.type = 'button';
    b.innerHTML = `<span class="e" aria-hidden="true">${STK(k)}</span>${T.obj[k]}`;
    b.addEventListener('click', () => test(i));
    pick.appendChild(b);
  });
  function test(i){
    cur = i; const [k, m] = OBJ[i]; tested[k] = m;
    const b = pick.children[i]; b.classList.remove('yes', 'no'); b.classList.add(m ? 'yes' : 'no');
    draw(false);
    setTimeout(() => draw(true), 60);
    fb.className = 's-fb ' + (m ? 'good' : 'info'); fb.innerHTML = T.why[k];
    const n = Object.keys(tested).length;
    count.textContent = n === OBJ.length ? T.allDone(Object.values(tested).filter(Boolean).length) : T.count(n, OBJ.length);
  }
  function draw(moved){
    let s = '<rect width="300" height="220" rx="12" fill="#14171d"/><rect y="170" width="300" height="50" fill="#2a2620"/>';
    s += SVGE(70, 120, 'magnet', 70);
    if (cur >= 0) {
      const [k, m] = OBJ[cur], x = moved && m ? 128 : 220;
      s += `<g style="transition:transform .6s cubic-bezier(.5,0,.75,0);transform:translateX(${x - 220}px)">${SVGE(220, 128, k, 54)}</g>`;
      if (moved && m) s += '<path d="M104 92 l8 -8 M104 152 l8 8 M100 122 l12 0" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>';
      if (moved && !m) s += '<path d="M120 122 Q160 110 186 122" stroke="#64748b" stroke-width="2" stroke-dasharray="4 5" fill="none"/>';
    } else s += `<text x="210" y="125" font-size="14" font-weight="800" fill="#94a3b8" text-anchor="middle">${T.pickOne}</text>`;
    svg.innerHTML = s;
  }
  fb.innerHTML = T.s2start; count.textContent = T.count(0, OBJ.length); draw(false);
})();

/* Explore 3: Rust Jars */
(function(){
  // [sticker, rust per day in tap water (0..1)]
  const JARS = [['nail', 0.16], ['paper-clip', 0.09], ['copper-wire', 0], ['aluminium-can', 0], ['gold-ring', 0]];
  const MULT = { dry: 0, tap: 1, salt: 1.9 };
  const svg = document.getElementById('rs-svg'), slider = document.getElementById('rs-day'), table = document.getElementById('rs-table'), fb = document.getElementById('rs-fb');
  let water = 'tap';
  segOn(document.getElementById('rs-water'), v => { water = v; draw(); });
  slider.addEventListener('input', draw);
  const amount = (rate, d) => Math.min(1, rate * MULT[water] * d);
  function obs(k, a, d){
    if (d === 0) return T.oStart;
    if (a === 0) return k === 'copper-wire' && d >= 5 && water !== 'dry' ? T.oCopper : T.oNone;
    return a < 0.35 ? T.oLittle : a < 0.75 ? T.oSome : T.oLots;
  }
  function draw(){
    const d = +slider.value;
    let s = '<rect width="400" height="200" rx="12" fill="#14171d"/>';
    JARS.forEach(([k, rate], i) => {
      const x = 44 + i * 78, a = amount(rate, d);
      s += `<rect x="${x - 30}" y="40" width="60" height="130" rx="8" fill="rgba(148,163,184,.10)" stroke="#94a3b8" stroke-width="2"/>`;
      if (water !== 'dry') s += `<rect x="${x - 28}" y="70" width="56" height="98" rx="6" fill="${a > 0.5 ? '#b45309' : '#60a5fa'}" opacity="${a > 0.5 ? 0.35 : 0.3}"/>`;
      s += SVGE(x, 128, k, 36);
      for (let r = 0; r < Math.round(a * 14); r++) { const px = x - 14 + ((r * 37) % 28), py = 112 + ((r * 23) % 34); s += `<circle cx="${px}" cy="${py}" r="${2.5 + (r % 3)}" fill="#c2410c" opacity=".9"/>`; }
      s += `<text x="${x}" y="190" font-size="11" font-weight="800" fill="#e2e8f0" text-anchor="middle">${T.short[k]}</text>`;
    });
    s += `<text x="16" y="26" font-size="13" font-weight="800" fill="#94a3b8">${T.dayL(d)} · ${T['w' + water[0].toUpperCase() + water.slice(1)]}</text>`;
    svg.innerHTML = s;
    table.innerHTML = `<tr><th>${T.thObj}</th><th>${T.thSee}</th></tr>` + JARS.map(([k, rate]) => `<tr><td>${T.obj[k]}</td><td>${obs(k, amount(rate, d), d)}</td></tr>`).join('');
    fb.className = 's-fb ' + (d >= 5 ? 'good' : 'info');
    fb.innerHTML = d === 0 ? T.s3start : water === 'dry' ? T.dryMsg : d >= 5 ? (water === 'salt' ? T.saltMsg : T.tapMsg) : T.waiting;
  }
  draw();
})();
