/* Explore 1: Where Does It Go? */
(function(){
  const battery = '<svg viewBox="0 0 100 100"><rect x="42" y="6" width="16" height="10" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/><rect x="30" y="15" width="40" height="78" rx="6" fill="#1f2937" stroke="#0f172a" stroke-width="2.5"/><path d="M31 15H69V40H31Z" fill="#d97706"/><path d="M50 22V34M44 28H56" stroke="#fff" stroke-width="4"/><path d="M54 48L42 66H50L46 82L60 62H51Z" fill="#fde047"/></svg>';
  const nappy = '<svg viewBox="0 0 100 100"><path d="M10 26H90V44Q70 48 66 80Q50 92 34 80Q30 48 10 44Z" fill="#f8fafc" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/><path d="M10 28H24V40H10ZM76 28H90V40H76Z" fill="#93c5fd" stroke="#64748b" stroke-width="2"/><path d="M34 56Q38 66 36 76M66 56Q62 66 64 76" stroke="#94a3b8" stroke-width="2.5" fill="none"/><path d="M42 70Q50 62 58 70Q56 78 50 78Q44 78 42 70Z" fill="#a98d5f"/></svg>';
  const chips = '<svg viewBox="0 0 100 100"><path d="M22 10L28 14L34 10L40 14L46 10L52 14L58 10L64 14L70 10L78 14Q72 50 80 88L72 92L66 88L60 92L54 88L48 92L42 88L36 92L30 88L20 92Q28 50 22 10Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="50" cy="52" rx="20" ry="15" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/><path d="M38 50Q50 60 62 48" stroke="#b45309" stroke-width="2" fill="none"/><path d="M24 22H76" stroke="#fecaca" stroke-width="3"/></svg>';
  const P = { can: 'aluminium-can', jar: 'glass-jar', bottle: 'plastic-bottle', paper: 'paper', banana: 'banana', leaf: 'dry-leaf', egg: 'boiled-egg', battery, bulb: 'bulb', oil: 'oil-drum', tv: 'tv', mug: 'ceramic-mug', nappy, chips };
  const K = { can: 'rec', jar: 'rec', bottle: 'rec', paper: 'rec', banana: 'com', leaf: 'com', egg: 'com', battery: 'drop', bulb: 'drop', oil: 'drop', tv: 'drop', mug: 'land', nappy: 'land', chips: 'land' };
  G7.sort('so-box', { n: 12, deck: Object.keys(P).map(k => ({ p: P[k], n: T.soI[k][0], c: T.soI[k][1], w: T.soI[k][2], k: K[k] })), bins: T.soBins, ask: T.soAsk, end: T.soEnd, tip: T.soTip }, T);
})();

/* Explore 2: Save the Landfill (model town: 35% recyclable, 40% organic, 25% other; full in 15 years without sorting) */
(function(){
  const $ = id => document.getElementById(id), r = $('la-r'), c = $('la-c'), bag = v => String(Math.round(v * 10) / 10).replace('.', document.documentElement.lang === 'af' ? ',' : '.');
  function draw(){
    const R = 35 * r.value / 100, C = 40 * c.value / 100, L = 100 - R - C, y = Math.round(1500 / L), col = ['#3b82f6', '#22c55e', '#b45309'];
    $('la-rl').textContent = T.laR(r.value); $('la-cl').textContent = T.laC(c.value); $('la-y').textContent = T.laY(y);
    let s = `<rect width="340" height="300" rx="12" fill="#12151d"/><text x="16" y="24" font-size="15" font-weight="800" fill="#e2e8f0">${T.laIn}</text>`, x = 16;
    [R, C, L].forEach((v, i) => { const w = v * 3.08; s += `<rect x="${x}" y="34" width="${w}" height="32" fill="${col[i]}"/>` + (v >= 7 ? `<text x="${x + w / 2}" y="56" font-size="15" font-weight="900" fill="#fff" text-anchor="middle">${bag(v)}</text>` : ''); x += w; });
    T.laParts.forEach((n, i) => { s += `<rect x="${16 + i * 108}" y="78" width="12" height="12" rx="2" fill="${col[i]}"/><text x="${33 + i * 108}" y="89" font-size="13.5" font-weight="700" fill="#e2e8f0">${n}</text>`; });
    s += `<text x="16" y="126" font-size="15" font-weight="800" fill="#e2e8f0">${T.laAfter}</text><rect y="180" width="340" height="120" fill="#5b4630"/><rect y="176" width="340" height="7" fill="#4d7c3a"/>`;
    const h = 92 * L / 100, w1 = 106 + 24 * L / 100, yt = 276 - h;
    s += `<path d="M40 176L64 276H276L300 176Z" fill="#12151d"/><path d="M${64 - 24 * h / 100} ${yt}L64 276H276L${276 + 24 * h / 100} ${yt}Z" fill="#8a5a2b"/>`;
    s += Array.from({ length: 46 }, (_, i) => { const px = 74 + i * 61 % 192, py = 270 - i * 37 % 88; return py > yt + 5 ? `<rect x="${px}" y="${py}" width="9" height="6" rx="1" fill="${['#e2e8f0', '#f59e0b', '#60a5fa', '#f87171', '#a3a3a3'][i % 5]}" transform="rotate(${i * 41 % 80 - 40} ${px} ${py})"/>` : ''; }).join('');
    s += '<path d="M40 176L64 276H276L300 176" stroke="#e2e8f0" stroke-width="4" fill="none"/>';
    s += '<g transform="translate(6 148)"><rect width="30" height="18" rx="2" fill="#16a34a"/><path d="M31 5H40L46 12V18H31Z" fill="#facc15"/><circle cx="10" cy="21" r="5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/><circle cx="37" cy="21" r="5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/></g>';
    $('la-svg').innerHTML = s; $('la-fb').innerHTML = T.laF(bag(L), y) + ' ' + (L === 25 ? T.laMax : T.laInfo);
  }
  [r, c].forEach(e => e.addEventListener('input', draw)); draw();
})();

/* Explore 3: Rain in a Littered Street (a clean drain takes 60 mm per hour in this model) */
(function(){
  const $ = id => document.getElementById(id), r = $('dr-r'), l = $('dr-l'), col = ['#f87171', '#60a5fa', '#facc15', '#f8fafc', '#a3e635'];
  const bit = (x, y, i, a) => `<rect x="${x}" y="${y}" width="${9 + i % 3 * 3}" height="7" rx="2" fill="${col[i % 5]}" stroke="#0f172a" transform="rotate(${a} ${x + 5} ${y + 3})"/>`;
  function draw(){
    const R = +r.value, L = +l.value, cap = Math.round(60 * (1 - L / 100)), over = Math.max(0, R - cap), flow = Math.min(R, cap), d = over * .62, n = Math.round(L / 10);
    $('dr-rl').textContent = T.drR(R); $('dr-ll').textContent = T.drL(L);
    let s = '<rect width="360" height="290" rx="12" fill="#1b2740"/><path d="M0 150H360V278Q360 290 348 290H12Q0 290 0 278Z" fill="#5b4630"/>';
    // houses, street, drain shaft, pipe and river
    s += '<path d="M14 150V100H74V150Z" fill="#d9b382"/><path d="M8 102L44 74L80 102Z" fill="#9f4a35"/><rect x="36" y="118" width="17" height="32" fill="#6b3f22"/><rect x="18" y="112" width="13" height="13" fill="#fde68a"/><path d="M0 150H92V160H252V150H262V176H0Z" fill="#6b7280"/><path d="M92 160H252V168H92Z" fill="#374151"/>';
    s += '<path d="M160 160H190V214H300V244H160Z" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><path d="M262 150H300L306 200H360V278Q360 290 348 290H296L300 150Z" fill="#4b6b3a"/><path d="M300 222H360V278Q360 290 348 290H300Z" fill="#2b6ca3"/>';
    if (flow) { const t = 4 + flow * .34; s += `<path d="M${190 - t} 168H190V214H${190 - t}ZM162 ${242 - t}H300V242H162Z" fill="#3b8fd0"/>`; }
    if (over) s += `<path d="M92 ${160 - d}H252V160H92Z" fill="#8a7a4a" opacity=".85"/>` + (d > 10 ? `<path d="M0 ${160 - d}H262V150H92V150H0Z" fill="#8a7a4a" opacity=".85"/>` : '');
    for (let i = 0; i < 6; i++) s += `<path d="M${162 + i * 5.4} 158V168" stroke="#cbd5e1" stroke-width="2"/>`;
    for (let i = 0; i < n * 2; i++) { const k = i % 2 ? 150 + i * 23 % 48 : 98 + i * 41 % 146; s += bit(k, (over ? Math.max(152 - d, 122) : 151) - (i % 2 ? i % 4 : 0), i, i * 47 % 60 - 30); }
    if (flow && L) for (let i = 0; i < Math.min(6, n); i++) s += bit(i % 2 ? 308 + i * 8 : 208 + i * 17, i % 2 ? 221 : 229, i + 2, i * 31 % 40 - 20);
    if (R) { for (let i = 0; i < R; i++) { const x = i * 67 % 352, y = i * 43 % 126; s += `<path d="M${x + 4} ${y + 24}l-3 10" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round"/>`; } s += '<path d="M0 0H348Q360 0 360 12V22Q340 36 318 24Q296 38 270 24Q244 38 218 24Q190 38 162 24Q134 38 108 24Q82 38 54 24Q26 38 0 22Z" fill="#64748b"/>'; }
    s += `<text x="100" y="196" font-size="15" font-weight="800" fill="#f1f5f9">${T.drStreet}</text><text x="331" y="262" font-size="15" font-weight="800" fill="#fff" text-anchor="middle">${T.drRiver}</text>`;
    $('dr-svg').innerHTML = s;
    const f = $('dr-fb'); f.className = 's-fb ' + (over ? 'bad' : R && !L ? 'good' : 'info');
    f.innerHTML = !R ? (L ? T.drDry : T.drDry0) : (over ? T.drFl(over, over > 16 ? T.drH2 : T.drH1) : T.drOk(cap)) + (L && flow ? ' ' + T.drRiv : '');
  }
  [r, l].forEach(e => e.addEventListener('input', draw)); $('dr-clean').addEventListener('click', () => { l.value = 0; draw(); }); draw();
})();
