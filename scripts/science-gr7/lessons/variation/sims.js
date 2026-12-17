/* Explore 1: Same Species or Not? */
(function(){
  const dog = (curly) => curly
    ? '<svg viewBox="0 0 100 100"><g fill="#f5f0e6" stroke="#6b6256" stroke-width="2.5"><path d="M30 58V88M62 58V88" stroke-width="9" stroke="#6b6256"/><path d="M30 58V88M62 58V88" stroke-width="5" stroke="#f5f0e6"/><circle cx="30" cy="84" r="7"/><circle cx="62" cy="84" r="7"/><path d="M18 48L10 32" stroke-width="4"/><circle cx="10" cy="28" r="7"/><ellipse cx="44" cy="54" rx="27" ry="14"/><circle cx="30" cy="52" r="13"/><circle cx="62" cy="50" r="13"/><path d="M62 42L70 24" stroke-width="12"/><path d="M62 42L70 24" stroke-width="8" stroke="#f5f0e6"/><ellipse cx="82" cy="28" rx="13" ry="6"/><circle cx="70" cy="20" r="12"/><ellipse cx="64" cy="30" rx="6" ry="11"/></g><circle cx="76" cy="22" r="2" fill="#1f2937"/><circle cx="94" cy="27" r="3" fill="#1f2937"/></svg>'
    : '<svg viewBox="0 0 100 100"><g stroke="#3b2413" stroke-width="2.5" stroke-linejoin="round"><path d="M16 46Q2 58 8 76Q16 66 22 56Z" fill="#4a3322"/><path d="M14 44Q36 34 62 38L72 18L74 8L80 17Q90 20 97 28L95 34Q84 38 78 40L72 60L70 90H62L60 64Q44 68 32 62L28 74L32 90H24L18 74Q12 58 14 44Z" fill="#c08552"/><path d="M14 44Q36 34 62 38L64 34Q66 48 52 52Q32 56 18 54Z" fill="#4a3322"/></g><circle cx="83" cy="25" r="2" fill="#111"/><circle cx="96" cy="29" r="3" fill="#111"/></svg>';
  const cab = '<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="38" fill="#7fb860" stroke="#2f6b2a" stroke-width="3"/><path d="M50 14Q20 40 30 84M50 14Q80 40 70 84M50 14V88M36 26Q10 44 16 66M64 26Q90 44 84 66" stroke="#dcefc6" stroke-width="3" fill="none"/></svg>';
  const broc = '<svg viewBox="0 0 100 100"><path d="M42 92V60L24 46M58 92V60L76 46M50 70V40" stroke="#8fc06a" stroke-width="13" stroke-linecap="round"/><path d="M44 92H56V56H44Z" fill="#8fc06a"/>' + [[24, 40, 15], [76, 40, 15], [40, 26, 16], [60, 26, 16], [50, 42, 15]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f7d3a" stroke="#14532d" stroke-width="2.5" stroke-dasharray="4 2"/>`).join('') + '</svg>';
  const cob = c => `<svg viewBox="0 0 100 100"><path d="M50 6Q70 20 68 60Q64 88 50 92Q36 88 32 60Q30 20 50 6Z" fill="${c}" stroke="#92702a" stroke-width="2.5"/><path d="M34 34H66M33 46H67M33 58H67M36 70H64M39 22H61M42 12V86M50 8V90M58 12V86" stroke="#92702a" stroke-width="1.5" opacity=".7"/><path d="M32 52Q18 74 48 96Q44 76 32 52ZM68 52Q82 74 52 96Q56 76 68 52Z" fill="#6fae4c" stroke="#2f6b2a" stroke-width="2.5"/></svg>`;
  const man = (h, c) => { const t = 94 - h; return `<svg viewBox="0 0 100 100"><circle cx="50" cy="${t + 9}" r="9" fill="${c}" stroke="#1f2937" stroke-width="2"/><path d="M50 ${t + 18}V${t + h * .58}M50 ${t + 26}L34 ${t + h * .5}M50 ${t + 26}L66 ${t + h * .5}M50 ${t + h * .58}L40 94M50 ${t + h * .58}L60 94" stroke="${c}" stroke-width="7" stroke-linecap="round"/></svg>`; };
  const donkey = '<svg viewBox="0 0 100 100"><path d="M12 44Q6 58 10 70" stroke="#57534e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M12 44Q36 36 58 42L70 26L64 2Q74 6 76 20L80 4Q88 14 82 24Q94 34 96 44L86 48Q80 42 78 40L72 58L72 92H64L62 66Q44 72 30 66L28 92H20L16 64Q10 54 12 44Z" fill="#a8a29e" stroke="#44403c" stroke-width="2.5" stroke-linejoin="round"/><path d="M92 40l4 4-10 4-3-4z" fill="#f5f5f4"/><circle cx="81" cy="31" r="2" fill="#111"/></svg>';
  const toad = '<svg viewBox="0 0 100 100"><path d="M16 78Q12 40 44 34Q52 22 62 32Q84 36 88 54Q84 66 70 68L76 84H60L54 72Q44 84 16 84Z" fill="#8a6a43" stroke="#3f2d18" stroke-width="3" stroke-linejoin="round"/><circle cx="62" cy="38" r="6" fill="#facc15" stroke="#3f2d18" stroke-width="2"/><path d="M59 38H65" stroke="#111" stroke-width="3"/><path d="M64 56Q78 58 87 54" stroke="#3f2d18" stroke-width="2.5" fill="none"/><g fill="#5b4327"><circle cx="30" cy="58" r="4"/><circle cx="42" cy="48" r="4"/><circle cx="46" cy="62" r="3.5"/><circle cx="26" cy="72" r="3.5"/></g></svg>';
  const dairy = 'cow', nguni = '<svg viewBox="0 0 100 100"><path d="M10 40Q4 56 8 72" stroke="#3b2413" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M10 38Q36 30 64 34L74 26Q84 22 92 32L97 46Q92 52 84 48L76 50Q74 62 70 66L70 92H61L59 68Q44 76 28 68L26 92H17L14 64Q8 52 10 38Z" fill="#f5efe4" stroke="#3b2413" stroke-width="2.5" stroke-linejoin="round"/><path d="M78 26Q74 10 84 6M86 26Q92 14 88 6" stroke="#d6c7a1" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#7a3b1c"><ellipse cx="30" cy="48" rx="12" ry="9"/><ellipse cx="52" cy="44" rx="7" ry="6"/><circle cx="46" cy="60" r="4"/><circle cx="20" cy="60" r="3"/><circle cx="62" cy="54" r="4"/><circle cx="24" cy="80" r="2"/><circle cx="66" cy="76" r="2"/></g><circle cx="85" cy="34" r="2" fill="#111"/></svg>';
  const P = { dogs: [dog(true), dog(false)], cows: [nguni, dairy], cab: [cab, broc], maize: [cob('#fbf6e3'), cob('#f2c230')], people: [man(88, '#c68642'), man(64, '#e0ac69')], mule: ['horse', donkey], cats: ['leopard', 'cheetah'], zebra: ['zebra', 'horse'], frogs: ['frog', toad], citrus: ['daisy', 'sunflower'] };
  const S = ['dogs', 'cows', 'cab', 'maize', 'people'];
  G7.sort('pr-box', { deck: Object.keys(P).map(k => ({ p: P[k], n: T.prI[k][0], c: T.prI[k][1], w: T.prI[k][2], k: S.includes(k) ? 's' : 'd' })), bins: T.prBins, ask: T.prAsk, end: T.prEnd, tip: T.prTip }, T);
})();

/* Explore 2: Class Height Graph (made-up classes; most learners near the middle) */
(function(){
  const G = [135, 140, 145, 150, 155, 160, 165], N = 30, name = g => `${g}–${g + 4}`;
  const svg = document.getElementById('hg-svg'), all = document.getElementById('hg-all'), fb = document.getElementById('hg-fb');
  let hs = [], i = 0, cnt = [];
  const say = (c, h) => { fb.className = 's-fb ' + c; fb.innerHTML = h; };
  const idx = h => Math.floor((h - 135) / 5);
  function make(){
    // fixed shape, so that the middle is always the most common; only the heights inside each group vary
    const shape = G7.mix([[1, 3, 6, 9, 6, 4, 1], [1, 4, 6, 8, 7, 3, 1], [2, 3, 7, 9, 5, 3, 1], [1, 2, 6, 9, 7, 3, 2]])[0];
    hs = G7.mix(shape.flatMap((n, g) => Array.from({ length: n }, () => G[g] + Math.floor(Math.random() * 5))));
    i = 0; cnt = G.map(() => 0); say('info', T.hgStart); draw();
  }
  function draw(f){
    const X = k => 48 + k * 52, Y = n => 206 - n * 18; let s = '<rect width="420" height="260" rx="12" fill="#12151d"/>';
    for (let n = 0; n <= 10; n += 2) s += `<path d="M46 ${Y(n)}H412" stroke="#263044"/><text x="40" y="${Y(n) + 4}" font-size="12" fill="#cbd5e1" text-anchor="end">${n}</text>`;
    s += G.map((g, k) => `<g class="bar-hit" tabindex="0" role="button" data-k="${k}" aria-label="${T.hgBar(name(g), cnt[k])}"><rect x="${X(k)}" y="26" width="52" height="200" fill="transparent"/><rect x="${X(k)}" y="${Y(cnt[k])}" width="52" height="${cnt[k] * 18}" fill="#3b82f6" stroke="#dbeafe" stroke-width="${cnt[k] ? 1.5 : 0}"/><text x="${X(k) + 26}" y="222" font-size="12" font-weight="700" fill="#e2e8f0" text-anchor="middle">${name(g)}</text></g>`).join('');
    s += `<path d="M46 24V206H412" stroke="#94a3b8" stroke-width="1.5" fill="none" pointer-events="none"/><text x="8" y="16" font-size="12" font-weight="700" fill="#e2e8f0">${T.hgY}</text><text x="412" y="246" font-size="12" font-weight="700" fill="#e2e8f0" text-anchor="end">${T.hgX}</text>`;
    svg.innerHTML = s;
    svg.querySelectorAll('.bar-hit').forEach(g => G7.tap(g, () => place(+g.dataset.k)));
    if (f != null) svg.querySelector(`[data-k="${f}"]`).focus({ preventScroll: true });
    document.getElementById('hg-ask').textContent = i < N ? T.hgAsk(i + 1, hs[i]) : T.hgDone; document.getElementById('hg-n').textContent = T.hgN(i, N); all.disabled = i >= N;
  }
  function end(){ const m = Math.max(...cnt), k = cnt.indexOf(m); say('good', T.hgEnd(name(G[k]), m, Math.min(...hs), Math.max(...hs))); }
  function place(k){
    if (i >= N) return;
    const h = hs[i], r = idx(h);
    if (k !== r) return say('bad', `<b>${T.notQuite}</b> ${T.hgBad(h)}`);
    cnt[r]++; i++; say('good', `<b>${T.right}</b> ${T.hgOk(h, name(G[r]))}`); draw(k); if (i >= N) end();
  }
  all.addEventListener('click', () => { while (i < N) cnt[idx(hs[i++])]++; draw(); end(); });
  document.getElementById('hg-new').addEventListener('click', make); make();
})();

/* Explore 3: Class Survey */
(function(){
  const a = document.getElementById('sv-a'), b = document.getElementById('sv-b'), svg = document.getElementById('sv-svg'), D = { tongue: [14, 6], hand: [3, 27], lobe: [18, 12] };
  let tr = 'tongue';
  const num = v => { const t = v.toFixed(1).replace('.0', ''); return document.documentElement.lang === 'af' ? t.replace('.', ',') : t; };
  function draw(){
    const x = +a.value, y = +b.value, n = x + y, p = n ? x / n * 100 : 0, L = T.svL[tr], fill = Math.round(p);
    document.getElementById('sv-al').textContent = `${L[0]}: ${x}`; document.getElementById('sv-bl').textContent = `${L[1]}: ${y}`;
    document.getElementById('sv-sum').textContent = n ? `${x} ÷ ${n} × 100 = ${num(p)}%` : T.svNone;
    svg.innerHTML = '<rect width="300" height="250" rx="12" fill="#12151d"/>' + Array.from({ length: 100 }, (_, i) => `<rect x="${52 + i % 10 * 20}" y="${202 - Math.floor(i / 10) * 20 - 8}" width="17" height="17" rx="3" fill="${n && i < fill ? '#facc15' : '#334155'}"/>`).join('') + (n ? `<text x="52" y="236" font-size="15" font-weight="800" fill="#fde047">${L[0]} ${num(p)}%</text>` : '');
    document.getElementById('sv-fb').innerHTML = T.svF[tr] + (n && n < 20 ? ' ' + T.svSmall : '');
  }
  [a, b].forEach(e => e.addEventListener('input', draw));
  segOn(document.getElementById('sv-trait'), v => { tr = v; [a.value, b.value] = D[v]; draw(); });
  draw();
})();
