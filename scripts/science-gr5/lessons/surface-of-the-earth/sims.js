/* Explore 1: Rock to soil */
(function(){
  const svg = document.getElementById('rk-svg'), fb = document.getElementById('rk-fb'), slider = document.getElementById('rk-step'), tEl = document.getElementById('rk-time'), tag = document.getElementById('rk-tag');
  let st = 0;
  slider.addEventListener('input', () => { st = +slider.value; draw(); });
  document.getElementById('rk-next').addEventListener('click', () => { st = Math.min(4, st + 1); slider.value = st; draw(); });
  document.getElementById('rk-reset').addEventListener('click', () => { st = 0; slider.value = 0; draw(); });
  const rock = '#94a3b8', rockD = '#64748b';
  function grass(x, y){ return `<path d="M${x} ${y} l-4 -12 M${x} ${y} l0 -15 M${x} ${y} l5 -12" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round"/>`; }
  function draw(){
    const S = T.stages[st];
    tEl.textContent = S.time; tag.textContent = S.tag;
    fb.className = 's-fb ' + (st === 4 ? 'good' : 'info'); fb.innerHTML = S.say;
    let s = '<rect width="300" height="260" rx="12" fill="#bae6fd"/>';
    if (st < 4) {
      s += '<rect y="200" width="300" height="60" fill="' + rockD + '"/><rect y="196" width="300" height="8" fill="#a8a29e"/>';
      if (st === 0 || st === 1) {
        s += `<path d="M64 200 L56 164 L68 132 L92 106 L128 92 L166 90 L206 106 L232 138 L244 168 L238 200Z" fill="${rock}"/><path d="M92 106 L128 92 L166 90 L206 106 L172 124 L118 122Z" fill="#c3cedb"/><path d="M206 106 L232 138 L244 168 L238 200 L176 200 L186 160 L172 124Z" fill="#74839a"/><path d="M68 132 L92 106 L118 122 L108 164 L116 200 L64 200 L56 164Z" fill="#a7b3c3"/><path d="M84 150 l8 5 M96 178 l9 3 M140 142 l10 4 M146 176 l8 -4 M206 150 l8 5 M212 182 l9 -2 M136 104 l12 2" stroke="#5d6b80" stroke-width="2.5" stroke-linecap="round"/><path d="M52 200 q6 -10 14 -8 q8 -8 16 8Z M222 200 q8 -12 16 -6 q10 -2 14 6Z" fill="#7a9a4a"/>`;
        if (st === 1) {
          s += '<path d="M150 92 L140 130 L158 160 L148 198 M95 110 L112 150 M212 112 L196 150 L205 180" stroke="#334155" stroke-width="3" fill="none"/>';
          s += '<circle cx="40" cy="40" r="18" fill="#facc15"/><text x="250" y="52" font-size="30" fill="#0ea5e9">❄</text>';
          s += '<path d="M146 128 q4 6 0 10 q-4 -4 0 -10Z M112 148 q4 6 0 10 q-4 -4 0 -10Z" fill="#38bdf8"/>';
        }
      }
      if (st === 2) {
        s += `<path d="M64 200 L56 152 L86 110 L132 98 L138 132 L122 200Z" fill="${rock}" stroke="${rockD}" stroke-width="3"/>`;
        s += `<path d="M152 96 L208 110 L236 150 L230 200 L160 200 L170 150Z" fill="${rock}" stroke="${rockD}" stroke-width="3"/>`;
        s += `<path d="M30 200 L40 178 L60 186 L58 200Z M250 200 L258 182 L278 188 L276 200Z" fill="${rock}" stroke="${rockD}" stroke-width="2"/>`;
        s += '<path d="M146 200 C142 170 150 140 146 110" stroke="#78350f" stroke-width="3" fill="none"/><path d="M146 160 l-10 12 M146 140 l9 14 M146 180 l12 10" stroke="#78350f" stroke-width="2"/>';
        s += '<path d="M146 108 q-14 -14 -24 -6 q10 10 24 6Z M146 108 q12 -18 24 -10 q-10 12 -24 10Z" fill="#22c55e"/>';
      }
      if (st === 3) {
        const P = [[50, 190, 14], [90, 186, 18], [130, 192, 10], [170, 184, 20], [215, 190, 13], [250, 188, 16], [110, 178, 9], [195, 174, 8]];
        P.forEach(([x, y, r]) => s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="${rock}" stroke="${rockD}" stroke-width="2"/>`);
        for (let k = 0; k < 90; k++) s += `<circle cx="${(k * 37) % 290 + 5}" cy="${196 - (k * 13) % 14}" r="1.6" fill="#d6b77a"/>`;
        s += '<path d="M200 60 q30 -10 60 0 M210 76 q28 -8 50 0" stroke="#64748b" stroke-width="3" fill="none" stroke-linecap="round"/>';
        s += '<path d="M40 70 l-6 12 M60 60 l-6 12 M80 72 l-6 12" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>';
      }
    } else {
      // soil profile: topsoil, subsoil, rock
      s += '<rect y="70" width="300" height="50" fill="#4a2c17"/><rect y="120" width="300" height="70" fill="#a16207"/><rect y="190" width="300" height="70" fill="' + rockD + '"/>';
      for (let k = 0; k < 40; k++) s += `<circle cx="${(k * 53) % 210 + 6}" cy="${76 + (k * 17) % 40}" r="2" fill="#1c1208"/>`;
      for (let k = 0; k < 12; k++) s += `<ellipse cx="${(k * 61) % 200 + 12}" cy="${132 + (k * 23) % 50}" rx="${5 + k % 4}" ry="4" fill="#d6d3d1" stroke="#78716c"/>`;
      s += '<path d="M190 200 L210 190 M60 230 L100 215 M140 250 L170 235" stroke="#334155" stroke-width="2"/>';
      s += '<path d="M60 70 C58 90 64 100 58 118 M60 92 l-10 10 M60 100 l10 10 M140 70 C142 86 136 96 140 112" stroke="#d6b77a" stroke-width="2" fill="none"/>';
      s += '<path d="M150 96 q8 -6 16 0 q8 6 16 0" stroke="#f9a8d4" stroke-width="4" fill="none" stroke-linecap="round"/>';
      for (let x = 14; x < 300; x += 22) s += grass(x, 70);
      s += '<path d="M60 70 v-26 M60 52 q-12 -10 -18 -2 q8 8 18 2Z M60 46 q12 -12 20 -4 q-8 10 -20 4Z" stroke="#16a34a" stroke-width="3" fill="#22c55e"/>';
      const L = (y, t) => `<rect x="214" y="${y - 13}" width="82" height="22" rx="6" fill="#0f172a" opacity=".82"/><text x="255" y="${y + 3}" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">${t}</text>`;
      s += L(96, T.topsoil) + L(156, T.subsoil) + L(226, T.rockL);
    }
    svg.innerHTML = s;
  }
  draw();
})();

/* Explore 2: Save the topsoil */
(function(){
  const svg = document.getElementById('er-svg'), fb = document.getElementById('er-fb'), score = document.getElementById('er-score'), btn = document.getElementById('er-rain');
  let soil = [18, 18], storms = 0, anim = null, frame = 0;
  btn.addEventListener('click', rain);
  document.getElementById('er-reset').addEventListener('click', () => { if (anim) clearInterval(anim); anim = null; soil = [18, 18]; storms = 0; btn.disabled = false; fb.className = 's-fb info'; fb.innerHTML = T.s2start; draw(false); });
  function rain(){
    if (anim) return;
    btn.disabled = true; frame = 0;
    anim = setInterval(() => {
      frame++;
      soil[0] = Math.max(0, soil[0] - 0.025); soil[1] = Math.max(0, soil[1] - 0.3);
      draw(true);
      if (frame >= 14) {
        clearInterval(anim); anim = null; storms++; btn.disabled = soil[1] <= 0;
        const left = soil.map(v => Math.round(v / 18 * 100));
        fb.className = 's-fb ' + (soil[1] <= 0 ? 'good' : 'info');
        fb.innerHTML = soil[1] <= 0 ? T.allGone(storms, left[0]) : T.afterStorm(storms, left[0], left[1]);
        draw(false);
      }
    }, 70);
  }
  function panel(ox, t, plants, label, raining){
    const lost = 18 - t;
    let s = `<text x="${ox + 110}" y="24" font-size="14" font-weight="800" fill="#0f172a" text-anchor="middle">${label}</text>`;
    s += `<path d="M${ox + 10} 70 L${ox + 200} 180 L${ox + 200} 215 L${ox + 10} 215Z" fill="#94a3b8"/>`;
    if (t > 0.2) s += `<path d="M${ox + 10} ${70 - t} L${ox + 200} ${180 - t} L${ox + 200} 180 L${ox + 10} 70Z" fill="#5b3a1e"/>`;
    if (plants) for (let k = 0; k < 9; k++) { const x = ox + 22 + k * 20, y = 70 + (x - ox - 10) * 110 / 190 - t; s += `<path d="M${x} ${y} l-5 -13 M${x} ${y} l0 -16 M${x} ${y} l6 -13" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/><path d="M${x} ${y} l-3 ${t * 0.8} M${x} ${y} l3 ${t * 0.7}" stroke="#d6b77a" stroke-width="1.5"/>`; }
    // tray catching the run-off
    const mud = Math.min(22, lost * 1.3 + (raining ? 3 : 0));
    s += `<rect x="${ox + 200}" y="${205 - mud}" width="44" height="${mud}" fill="${lost > 2 ? '#8b5a2b' : '#7dd3fc'}"/><path d="M${ox + 198} 182 L${ox + 198} 207 L${ox + 246} 207 L${ox + 246} 182" stroke="#e2e8f0" stroke-width="3" fill="none"/>`;
    if (raining) for (let k = 0; k < 16; k++) { const x = ox + 10 + ((k * 47 + frame * 13) % 230), y = 34 + ((k * 29 + frame * 17) % 60); s += `<path d="M${x} ${y} l-3 9" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/>`; }
    return s;
  }
  function draw(raining){
    let s = '<rect width="520" height="230" rx="12" fill="#e0f2fe"/>';
    s += panel(0, soil[0], true, T.withPlants, raining) + panel(268, soil[1], false, T.bare, raining);
    svg.innerHTML = s;
    score.textContent = T.storms(storms);
  }
  fb.innerHTML = T.s2start; draw(false);
})();

/* Explore 3: Soil lab, which soil holds the most water? */
(function(){
  const D = { sandy: { drain: 80, ms: 1400, col: '#e3c48a' }, clayey: { drain: 30, ms: 5200, col: '#b45f3a' }, loamy: { drain: 50, ms: 2800, col: '#5b3a1e' } };
  const svg = document.getElementById('sl-svg'), graph = document.getElementById('sl-graph'), fb = document.getElementById('sl-fb'), tbl = document.getElementById('sl-tbl'), pour = document.getElementById('sl-pour');
  let kind = 'sandy', res = {}, got = 0, timer = null, pouring = false;
  segOn(document.getElementById('sl-kind'), v => { if (pouring) return; kind = v; got = res[v] != null ? D[v].drain : 0; fb.className = 's-fb info'; fb.innerHTML = T.feel[v]; draw(); });
  pour.addEventListener('click', () => {
    if (pouring) return;
    pouring = true; got = 0; pour.disabled = true;
    fb.className = 's-fb info'; fb.innerHTML = T.dripping;
    const t0 = Date.now(), d = D[kind];
    timer = setInterval(() => {
      const f = Math.min(1, (Date.now() - t0) / d.ms);
      got = Math.round(d.drain * (1 - Math.pow(1 - f, 2)));
      draw(f);
      if (f >= 1) {
        clearInterval(timer); timer = null; pouring = false; pour.disabled = false;
        res[kind] = 100 - d.drain;
        fb.className = 's-fb good';
        fb.innerHTML = Object.keys(res).length === 3 ? T.conclude : T.result(T.full[kind], d.drain, 100 - d.drain);
        draw(); table(); bars();
      }
    }, 60);
  });
  document.getElementById('sl-reset').addEventListener('click', () => { if (timer) clearInterval(timer); timer = null; pouring = false; pour.disabled = false; res = {}; got = 0; fb.className = 's-fb info'; fb.innerHTML = T.s3start; draw(); table(); bars(); });
  function draw(f){
    const d = D[kind];
    let s = '<rect width="300" height="280" rx="12" fill="#f8fafc"/>';
    // stand
    s += '<path d="M40 268 H260 M60 268 V30 M60 40 H110 M60 92 H110" stroke="#94a3b8" stroke-width="4"/>';
    // funnel
    s += '<path d="M90 32 L210 32 L165 104 L165 128 L135 128 L135 104Z" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>';
    s += `<path d="M104 54 L196 54 L170 94 L130 94Z" fill="${d.col}"/>`;
    if (f != null && f < 0.6) s += `<path d="M98 42 L202 42 L196 54 L104 54Z" fill="#38bdf8" opacity="${0.9 - f}"/>`;
    s += '<path d="M130 94 L170 94" stroke="#f1f5f9" stroke-width="3" stroke-dasharray="4 3"/>';
    // drips
    if (f != null && f < 1) for (let k = 0; k < 3; k++) s += `<circle cx="150" cy="${138 + ((k * 26 + Date.now() / 12) % 70)}" r="3.5" fill="#0ea5e9"/>`;
    // measuring cylinder 0 to 100 ml
    const top = 150, bot = 262, h = bot - top;
    s += `<rect x="120" y="${top}" width="60" height="${h}" rx="4" fill="#fff" stroke="#475569" stroke-width="2.5"/>`;
    s += `<rect x="122" y="${bot - h * got / 100}" width="56" height="${h * got / 100}" fill="#38bdf8" opacity=".85"/>`;
    for (let m = 0; m <= 100; m += 20) { const y = bot - h * m / 100; s += `<path d="M180 ${y} h10" stroke="#475569" stroke-width="2"/><text x="194" y="${y + 4}" font-size="11" font-weight="700" fill="#334155">${m}</text>`; }
    s += `<text x="194" y="${top - 8}" font-size="12" font-weight="800" fill="#334155">ml</text>`;
    s += `<text x="150" y="22" font-size="14" font-weight="800" fill="#0f172a" text-anchor="middle">${T[kind]}</text>`;
    s += `<rect x="220" y="200" width="74" height="44" rx="8" fill="#0f172a"/><text x="257" y="218" font-size="10" font-weight="700" fill="#cbd5e1" text-anchor="middle">${T.through}</text><text x="257" y="236" font-size="15" font-weight="900" fill="#fff" text-anchor="middle">${got} ml</text>`;
    svg.innerHTML = s;
  }
  function table(){
    tbl.innerHTML = `<tr><th>${T.thSoil}</th><th>${T.thThrough}</th><th>${T.thHeld}</th></tr>` + ['sandy', 'clayey', 'loamy'].map(k => `<tr><td>${T[k]}</td><td>${res[k] != null ? D[k].drain + ' ml' : '?'}</td><td>${res[k] != null ? res[k] + ' ml' : '?'}</td></tr>`).join('');
  }
  function bars(){
    let s = '<rect width="360" height="200" rx="12" fill="#f8fafc"/>';
    const x0 = 56, y0 = 160, H = 120;
    for (let m = 0; m <= 100; m += 25) { const y = y0 - H * m / 100; s += `<path d="M${x0} ${y} H340" stroke="#e2e8f0"/><text x="${x0 - 6}" y="${y + 4}" font-size="11" font-weight="700" fill="#475569" text-anchor="end">${m}</text>`; }
    s += `<path d="M${x0} 32 V${y0} H340" stroke="#334155" stroke-width="2" fill="none"/>`;
    s += `<text x="14" y="100" font-size="11" font-weight="800" fill="#334155" transform="rotate(-90 14 100)" text-anchor="middle">${T.axisY}</text>`;
    ['sandy', 'clayey', 'loamy'].forEach((k, i) => {
      const x = x0 + 30 + i * 92, v = res[k];
      if (v != null) s += `<rect x="${x}" y="${y0 - H * v / 100}" width="56" height="${H * v / 100}" fill="${D[k].col}"/><text x="${x + 28}" y="${y0 - H * v / 100 - 6}" font-size="12" font-weight="900" fill="#0f172a" text-anchor="middle">${v}</text>`;
      s += `<text x="${x + 28}" y="${y0 + 18}" font-size="12" font-weight="800" fill="#334155" text-anchor="middle">${T[k]}</text>`;
    });
    s += `<text x="198" y="192" font-size="11" font-weight="700" fill="#64748b" text-anchor="middle">${T.graphTitle}</text>`;
    graph.innerHTML = s;
  }
  fb.innerHTML = T.s3start; draw(); table(); bars();
})();
