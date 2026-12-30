const txt = (x, y, t, s, a = 'middle', c = '#111827') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`;
/* The window of a presentation program, with room for the numbers */
const mini = (x, y, w, on) => `<rect x="${x}" y="${y}" width="${w}" height="${w * .5625}" fill="#fff" stroke="${on ? '#d97706' : '#8b95a7'}" stroke-width="${on ? 5 : 2}"/>`;
const WIN = hot => `<rect width="560" height="330" rx="12" fill="#e8edf5"/><rect x="14" y="14" width="532" height="302" rx="8" fill="#cfd6e2"/><rect x="14" y="14" width="532" height="58" rx="8" fill="#343c50"/>` +
  `<rect x="24" y="24" width="104" height="38" rx="7" fill="#fff"/>` + txt(76, 49, T.wiB[0], 15) +
  `<rect x="140" y="24" width="86" height="38" rx="5" fill="#fff"/>` + txt(149, 49, 'Arial', 16, 'start') + `<rect x="232" y="24" width="46" height="38" rx="5" fill="#fff"/>` + txt(255, 49, '44', 16) +
  ['#111827', '#c02626', '#1d4ed8'].map((c, i) => `<circle cx="${298 + i * 28}" cy="43" r="10" fill="${c}" stroke="#fff" stroke-width="2.5"/>`).join('') +
  [[376, 0], [410, 5]].map(([x, d]) => `<path d="M${x} 34h24M${x + d} 43h14M${x} 52h24" stroke="#fff" stroke-width="4"/>`).join('') +
  `<rect x="448" y="24" width="88" height="38" rx="7" fill="#2f8a48"/><path d="M459 35v16l13-8Z" fill="#fff"/>` + txt(504, 49, T.wiB[1], 16, 'middle', '#fff') +
  mini(46, 90, 96, 1) + txt(94, 122, T.wiB[2], 11) + mini(46, 158, 96) + txt(54, 174, T.wiB[3], 9, 'start') + `<path d="M54 184h60M54 193h72M54 202h44" stroke="#8b95a7" stroke-width="3"/>` + txt(34, 122, '1', 16) + txt(34, 190, '2', 16) +
  `<rect x="166" y="90" width="368" height="207" fill="#fff" stroke="#8b95a7" stroke-width="2"/>` + txt(350, 188, T.wiB[2], 40) + txt(350, 236, T.wiB[4], 21, 'middle', '#374151') +
  (hot ? `<rect x="${hot[0]}" y="${hot[1]}" width="${hot[2]}" height="${hot[3]}" rx="9" fill="none" stroke="#d6246e" stroke-width="7"/>` : [[30, 20], [150, 104], [285, 74], [522, 104], [542, 20]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="16" fill="#ffd23f" stroke="#14151c" stroke-width="2.5"/>` + txt(x, y + 7, i + 1, 19)).join(''));
const bigLay = (k, x) => `<g transform="translate(${x} 14)">` + CK.layPic(k).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/^/, '<g transform="scale(2.6)">') + `</g><rect width="166.400" height="93.600" rx="6" fill="none" stroke="#64748b" stroke-width="2.500"/></g>`;
TK.fill({
  window: () => TK.svg(560, 330, T.wiAria, WIN()),
  layouts: () => TK.svg(560, 160, T.laAria, '<rect width="560" height="160" rx="12" fill="#e8edf5"/>' + [0, 1, 2].map(k => bigLay(k, 14 + k * 183) + txt(97 + k * 183, 138, T.laP[k], 18)).join(''))
});

/* Explore 1: the parts of the window */
const HOT = { nieu: [19, 19, 114, 48], list: [22, 82, 128, 138], bar: [136, 19, 304, 48], slide: [160, 84, 380, 219], play: [443, 19, 98, 48] };
G7.cases('pa-box', { cases: T.paC.map(c => ({ p: `<svg viewBox="0 0 560 330" data-wide role="img" aria-label="${T.wiAria}" style="width:100%;max-width:440px;height:auto" data-ml-no-theme>${WIN(HOT[c[4]])}</svg>`, q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.paAsk, end: T.paEnd, tip: T.paTip }, T);

/* Explore 2: slides with a problem. A box is [text, size, colour]. */
const pic = ([lay, ...b]) => `<div style="width:272px;max-width:100%;margin:0 auto;text-align:left" data-ml-no-theme>${CK.slide({ lay, box: b.map(([t, z = 28, c = '#111827'], i) => ({ t, f: 0, z, c, al: lay || i > 1 ? 'left' : 'center' })) }, T)}</div>`;
G7.cases('do-box', { cases: T.doC.map(c => ({ p: pic(c[4]), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.doAsk, end: T.doEnd, tip: T.doTip }, T);

/* Explore 3: two slides of your own */
const words = b => b.t.trim().split(/\s+/).filter(Boolean).length;
CK.slides('sl-box', { slides: [{ lay: 0 }], todo: T.slTodo, done: T.slDone, check: (S, played) => {
  const h = S[0].box[0], two = S[1];
  return [words(h) > 0, words(h) > 0 && h.z > 44 && h.f !== 0 && h.c !== '#111827', !!two && words(two.box[0]) > 0 && two.box.slice(1).some(b => words(b) > 3), !!two && words(two.box[0]) > 0 && two.box[0].al === 'center', played && S.length > 1 && words(h) > 0];
} }, T);
