const { $ } = CK, img = (n, x, y, w, more = '') => `<image href="/assets/stickers/${n}.webp" x="${x}" y="${y}" width="${w}" height="${w}" ${more}/>`;
const label = (x, y, t, s = 17, c = '#111827', w = 700, a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`;
const PHONE = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect width="34" height="58" rx="7" fill="#20242d"/><rect x="4" y="7" width="26" height="42" rx="2" fill="#8fd0f2"/><path d="M8 15H26V30H17L12 35V30H8Z" fill="#fff"/></g>`;
/* Small drawings for the timeline, each about 60 by 60 */
const ART = [
  (x, y) => img('kudu-horn', x, y, 62),
  (x, y) => `<g transform="translate(${x} ${y})"><path d="M2 14Q31 26 60 14" stroke="#374151" stroke-width="3" fill="none"/><path d="M31 6V60M17 15H45" stroke="#7c5031" stroke-width="6"/><circle cx="19" cy="11" r="4" fill="#6b7280"/><circle cx="43" cy="11" r="4" fill="#6b7280"/></g>`,
  (x, y) => `<g transform="translate(${x} ${y})"><path d="M14 58L20 30H42L48 58Z" fill="#20242d"/><circle cx="31" cy="43" r="10" fill="#e5e7eb"/><circle cx="31" cy="43" r="4" fill="#20242d"/><path d="M6 24Q4 8 31 8T56 24L45 27L42 19H20L17 27Z" fill="#20242d"/></g>`,
  (x, y) => img('radio', x, y, 62), (x, y) => img('tv', x, y, 62),
  (x, y) => `<g transform="translate(${x} ${y})">` + img('earth', 12, 12, 38) + `<g fill="#1d4ed8">${[[2, 4], [44, 2], [0, 44], [46, 46]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="16" height="12" rx="2"/>`).join('')}</g></g>`,
  (x, y) => PHONE(x + 14, y + 2)
];
TK.fill({ line: () => TK.svg(560, 548, T.lnAria, `<rect width="560" height="548" rx="12" fill="#fff"/><path d="M142 38V510" stroke="#d97706" stroke-width="6"/>` + T.lnR.map((r, i) => { const y = 38 + i * 78.6; return `<circle cx="142" cy="${y}" r="11" fill="#ffd23f" stroke="#d97706" stroke-width="5"/>` + label(118, y + 7, r[0], i ? 24 : 18, '#12305c', 800, 'end') + ART[i](172, y - 31) + label(252, y - 5, r[1], 19, '#111827', 800, 'start') + label(252, y + 18, r[2], 16, '#374151', 500, 'start'); }).join('')) });

/* Explore 1: which way suits the message? */
G7.cases('wa-box', { cases: T.waC.map(c => ({ p: c[4], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.waAsk, end: T.waEnd, tip: T.waTip }, T);

/* Explore 2: the timeline */
TK.order('li-box', { steps: T.liS, ask: T.liAsk, not: T.liNot, end: T.liEnd }, T);

/* Explore 3: a message over 1 km, 40 km or 1 400 km. Sound goes 340 m in a second, somebody walks 5 km in an hour and 40 km in a day, and a car does 100 km in an hour. */
{
  const REACH = { horn: [1, 0, 0], walk: [1, 1, 1], car: [1, 1, 1], phone: [1, 1, 1] }, MS = { horn: 1100, walk: 4200, car: 2200, phone: 500 }; let d = 0, m = 'horn', p = 0, raf = 0, ok = [false, false, false, false];
  const X0 = 78, X1 = 430, scene = () => {
    const reach = REACH[m][d], x = X0 + (X1 - X0) * (reach ? p : Math.min(p, .3)), there = p >= 1 && reach;
    $('ra-svg').innerHTML = `<rect width="520" height="250" fill="#bfe3f5"/><path d="M0 128Q130 88 260 122T520 112V250H0Z" fill="#a9c77f"/><path d="M0 176H520V214H0Z" fill="#6b7280"/><path d="M8 195H520" stroke="#fff" stroke-width="3" stroke-dasharray="20 14"/>` +
      img('child', 8, 88, 82) + img('kraal', 424, 74, 94) + label(260, 34, T.raD[d][1], 21, '#12305c', 800) + `<path d="M96 48H420" stroke="#12305c" stroke-width="3"/><path d="M104 41L94 48L104 55M412 41L422 48L412 55" stroke="#12305c" stroke-width="3" fill="none"/>` +
      (m === 'horn' ? img('kudu-horn', 70, 92, 54) + (p ? [0, 1, 2, 3, 4, 5].map(i => { const r = 24 + i * 56, seen = reach ? r < 24 + 330 * p : r < 24 + 112 * Math.min(1, p * 3); return seen ? `<path d="M${112 + r} ${118 - 16 - i * 5}Q${128 + r + i * 3} 118 ${112 + r} ${134 + i * 5}" stroke="#b3261e" stroke-width="5" fill="none" stroke-linecap="round" opacity="${1 - i * .1}"/>` : ''; }).join('') : '') :
        m === 'walk' ? img('walking-child', x - 34, 132, 78) : m === 'car' ? img('toy-car', x - 34, 142, 70) : PHONE(94, 96, .95) + PHONE(404, 96, .95) + (p ? `<path d="M134 122Q265 52 ${134 + 264 * p} ${122 - (p < 1 ? 30 : 0)}" stroke="#7e22ce" stroke-width="5" fill="none" stroke-dasharray="4 11" stroke-linecap="round"/>` : '')) +
      (there ? `<rect x="348" y="222" width="164" height="26" rx="8" fill="#14612d"/>` + label(430, 241, T.raOk, 16, '#fff') : '');
  };
  const list = () => { $('ra-todo').innerHTML = '<ul class="ck-todo"></ul>'; CK.todo($('ra-todo').firstChild, T.raTodo, ok); };
  const reset = () => { cancelAnimationFrame(raf); p = 0; scene(); TK.say('ra-fb', 'info', T.raStart); };
  function done() {
    if (!REACH[m][d]) return TK.say('ra-fb', 'bad', T.raFar);
    if (d === 0 && m === 'horn') ok[0] = true; if (d === 1 && m === 'walk') ok[1] = true; if (d === 2 && m === 'car') ok[2] = true; if (d === 2 && m === 'phone') ok[3] = true; list();
    TK.say('ra-fb', 'good', T.raT[m][d] + (ok.every(Boolean) ? ' ' + T.raDone : ''));
  }
  TK.seg('ra-d', T.raD.map((x, i) => [i, x[0]]), () => d, v => { d = +v; reset(); }); TK.seg('ra-m', T.raM, () => m, v => { m = v; reset(); });
  $('ra-go').addEventListener('click', () => { cancelAnimationFrame(raf); p = 0; const t0 = performance.now(), f = t => { p = Math.min(1, Math.max(0, (t - t0) / MS[m])); scene(); if (p < 1) raf = requestAnimationFrame(f); else done(); }; TK.say('ra-fb', 'info', T.raRun); raf = requestAnimationFrame(f); });
  list(); reset();
}
