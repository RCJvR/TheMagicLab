const { $ } = CK;
/* The four steps of the year */
TK.fill({ steps: () => TK.svg(560, 170, T.stAria, `<rect width="560" height="170" rx="12" fill="#fff"/>` + T.stP.map((t, i) => `<rect x="${12 + i * 137}" y="${i ? 34 : 20}" width="125" height="${i ? 112 : 130}" rx="12" fill="${i ? '#e5e7eb' : '#ffd23f'}"/><text x="${74 + i * 137}" y="${i ? 72 : 64}" font-size="36" font-weight="800" text-anchor="middle" fill="#111827" font-family="Arial">${i + 1}</text>` + t.map((l, k) => `<text x="${74 + i * 137}" y="${(i ? 100 : 98) + k * 22}" font-size="16" font-weight="700" text-anchor="middle" fill="#111827" font-family="Arial">${l}</text>`).join('')).join('')) });

/* Explore 1: an intersection with and without a traffic light. Cars keep left. The same twelve cars come every time. */
{
  const IN = { e: [208, 296], s: [90, 178] }, COL = ['#d23c32', '#2f6fd0', '#f1a81f', '#7a3fb0', '#1f8a55', '#e4577a'], V = 95, DUE = [['e', 0], ['s', .9], ['e', 2.2], ['s', 4.2], ['e', 3.6], ['s', 6.3], ['e', 6.6], ['s', 8.4], ['e', 8.8], ['s', 10.2], ['e', 10.8], ['s', 12.6]];
  let mode = 'no', cars = [], t = 0, near = 0, bang = 0, run = 0, last = 0; const got = {};
  const light = () => { const k = t % 9; return { e: k < 3.2 ? 'g' : k < 4.4 ? 'y' : 'r', s: k >= 4.6 && k < 7.8 ? 'g' : k >= 7.8 ? 'y' : 'r' }; };
  const lamp = (x, y, c) => `<rect x="${x}" y="${y}" width="22" height="58" rx="6" fill="#14171f" stroke="#fff" stroke-width="1.5"/>` + [['r', '#ff4438'], ['y', '#ffc928'], ['g', '#35d06a']].map(([k, f], i) => `<circle cx="${x + 11}" cy="${y + 11 + i * 18}" r="7" fill="${c === k ? f : '#3a3f4b'}"/>`).join('');
  const inside = d => cars.some(c => c.d === d && c.p + 20 > IN[d][0] + 4 && c.p - 20 < IN[d][1]);
  function step(dt) {
    t += dt; bang = Math.max(0, bang - dt); const L = light();
    DUE.forEach(([d, at], i) => { if (at <= t && !cars.some(c => c.i === i)) cars.push({ i, d, p: -30, go: false, c: COL[i % 6] }); });
    cars.forEach(c => {
      const next = c.p + V * dt, ahead = cars.filter(o => o.d === c.d && o.i < c.i && o.p > c.p).reduce((a, o) => Math.min(a, o.p), 1e9); if (ahead - next < 52) return;
      const line = IN[c.d][0] - 8, other = c.d === 'e' ? 's' : 'e';
      if (!c.go && next + 20 >= line) { if (mode === 'yes' && L[c.d] !== 'g') return; if (inside(other)) { if (mode === 'no' && !c.near) { c.near = true; near++; bang = 1; } return; } c.go = true; }
      c.p = next;
    });
  }
  function draw() {
    const L = light(), car = c => `<g transform="translate(${c.d === 'e' ? c.p + ' 120' : '268 ' + c.p + ''}) rotate(${c.d === 'e' ? 0 : 90})"><rect x="-20" y="-11" width="40" height="22" rx="7" fill="${c.c}"/><rect x="2" y="-9" width="9" height="18" rx="3" fill="#dff1ff"/><rect x="-15" y="-8" width="7" height="16" rx="2" fill="#dff1ff"/></g>`;
    $('ro-svg').innerHTML = `<rect width="480" height="300" fill="#7fb069"/><path d="M0 104H480V164H0Z" fill="#4b5160"/><path d="M222 0H282V300H222Z" fill="#4b5160"/><path d="M0 134H210M294 134H480M252 0V92M252 176V300" stroke="#fff" stroke-width="3" stroke-dasharray="14 11"/><path d="M206 104V134M252 92H282" stroke="#fff" stroke-width="5"/>` +
      `<image href="/assets/stickers/school.webp" x="330" y="184" width="104" height="104"/><image href="/assets/stickers/tree.webp" x="60" y="190" width="84" height="84"/><image href="/assets/stickers/child.webp" x="292" y="168" width="44" height="62"/>` + cars.map(car).join('') +
      (mode === 'yes' ? lamp(182, 36, L.e) + lamp(292, 30, L.s) : '') + (bang ? `<path d="M268 74l12 26 27-10-11 27 27 12-28 10 9 28-25-14-16 24-9-28-29 7 16-24-24-16 29-6-3-29 21 18Z" fill="#ffd23f" stroke="#111827" stroke-width="3" transform="translate(27 13) scale(.9)"/><text x="268" y="146" font-size="34" font-weight="900" text-anchor="middle" fill="#b3261e" font-family="Arial">!</text>` : '');
    const n = cars.filter(c => c.go).length; $('ro-sum').innerHTML = T.roSum(n, near);
  }
  function frame(now) { if (!run) return; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; step(dt); draw(); if (cars.length === DUE.length && cars.every(c => c.p > 520)) { run = 0; got[mode] = near; $('ro-go').textContent = T.roGo; TK.say('ro-fb', 'yes' in got && 'no' in got ? 'good' : 'info', 'yes' in got && 'no' in got ? T.roBoth(got.no, got.yes) : mode === 'no' ? T.roNo(near) : T.roYes(near)); return; } requestAnimationFrame(frame); }
  const reset = () => { run = 0; cars = []; t = near = bang = 0; $('ro-go').textContent = T.roGo; draw(); };
  TK.seg('ro-mode', T.roM.map((n, i) => [['no', 'yes'][i], n]), () => mode, v => { mode = v; reset(); TK.say('ro-fb', 'info', T.roStart); });
  $('ro-go').addEventListener('click', () => { if (run) { reset(); return; } reset(); run = 1; last = performance.now(); $('ro-go').textContent = T.roStop; TK.say('ro-fb', 'info', T.roWatch); requestAnimationFrame(frame); });
  TK.say('ro-fb', 'info', T.roStart); draw();
}

/* Explore 2: a good problem statement or not? */
G7.sort('go-box', { deck: T.goD.map(d => ({ n: d[0], k: d[1], w: d[2] })), bins: [['y', T.goB[0], 'green'], ['n', T.goB[1], 'pink']], ask: T.goAsk, end: T.goEnd, tip: T.goTip }, T);

/* Explore 3: build the sentence */
{
  const root = $('bu-box'), at = [null, null, null]; root.className = 'ck-box';
  root.innerHTML = `<div class="ck-pick">${T.buP.map((p, i) => `<div role="group" aria-label="${T.buH[i]}"><b>${T.buH[i]}</b><div class="g7-opts">${p.map((o, k) => `<button type="button" data-i="${i}" data-k="${k}" aria-pressed="false">${o[0]}</button>`).join('')}</div></div>`).join('')}</div><div class="bubble" aria-live="polite"></div><div class="s-fb info" aria-live="polite"></div>`;
  const out = root.querySelector('.bubble'), fb = root.querySelector('.s-fb');
  const draw = i => {
    root.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', at[b.dataset.i] === +b.dataset.k)); const part = k => at[k] == null ? '…' : T.buP[k][at[k]][1];
    out.innerHTML = T.buS(part(0), part(1), part(2)).replace('….', '…'); const good = at.every(k => k === 0), w = i == null ? T.buStart : T.buP[i][at[i]][2]; fb.className = 's-fb ' + (good ? 'good' : i != null && at[i] ? 'bad' : 'info'); fb.innerHTML = good ? T.buDone : w;
  };
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; at[b.dataset.i] = +b.dataset.k; draw(+b.dataset.i); }); draw();
}
