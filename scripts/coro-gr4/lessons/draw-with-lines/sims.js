const part = (x, y, w, t, X, Y) => `<path d="M${x + w / 2} ${y > Y ? y : y + 30}L${X} ${Y}" stroke="#d97706" stroke-width="3"/><circle cx="${X}" cy="${Y}" r="5" fill="#d97706"/><rect x="${x}" y="${y}" width="${w}" height="30" rx="7" fill="#12305c"/><text x="${x + w / 2}" y="${y + 21}" font-size="16" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">${t}</text>`;
let grid = ''; for (let x = 60; x <= 420; x += 20) grid += `M${x} 100V290`; for (let y = 100; y <= 290; y += 20) grid += `M50 ${y}H430`;
TK.fill({ screen: () => TK.svg(480, 370, T.scAria, `<rect width="480" height="370" rx="12" fill="#e8edf5"/><rect x="40" y="50" width="400" height="250" rx="10" fill="#fff" stroke="#334155" stroke-width="3"/><path d="M40 60a10 10 0 0 1 10-10H430a10 10 0 0 1 10 10V92H40Z" fill="#334155"/>` + [T.scB[0], T.scB[1], T.scB[2], T.scB[3]].map((t, i) => `<rect x="${52 + i * 96}" y="58" width="86" height="26" rx="6" fill="${i === 1 ? '#ffd23f' : '#64748b'}"/><text x="${95 + i * 96}" y="76" font-size="15" font-weight="700" text-anchor="middle" fill="${i === 1 ? '#111827' : '#fff'}" font-family="Arial">${t}</text>`).join('') + `<path d="${grid}" stroke="#cfe0f2" stroke-width="1.5"/><path d="M160 260V180H300V260Z" fill="none" stroke="#12305c" stroke-width="4"/>` + part(300, 10, 120, T.scP[0], 330, 60) + part(20, 330, 150, T.scP[1], 100, 240) + part(330, 330, 110, T.scP[2], 380, 220) + part(188, 330, 120, T.scP[3], 230, 260)) });

/* Explore 1: the line tool. A wall is found on the grid, so it does not matter how many lines the learner used for it. */
const near = (a, b) => a[0] === b[0] && a[1] === b[1];
function walls(L) {
  const s = new Set(), X = new Set(), Y = new Set(), out = [];
  L.forEach(([a, b, c, d]) => { X.add(a).add(c); Y.add(b).add(d); if (b === d) for (let x = Math.min(a, c); x < Math.max(a, c); x++) s.add('h' + x + ',' + b); if (a === c) for (let y = Math.min(b, d); y < Math.max(b, d); y++) s.add('v' + a + ',' + y); });
  const H = (x, x2, y) => { for (; x < x2; x++) if (!s.has('h' + x + ',' + y)) return false; return true; }, V = (x, y, y2) => { for (; y < y2; y++) if (!s.has('v' + x + ',' + y)) return false; return true; };
  for (const x of X) for (const x2 of X) if (x2 > x) for (const y of Y) for (const y2 of Y) if (y2 > y && H(x, x2, y) && H(x, x2, y2) && V(x, y, y2) && V(x2, y, y2)) out.push([x, y, x2, y2]);
  return out;
}
const tops = (L, p) => L.flatMap(([a, b, c, d]) => near([a, b], p) ? [[c, d]] : near([c, d], p) ? [[a, b]] : []).filter(q => q[1] < p[1] && q[0] !== p[0]);
CK.cad('dr-box', { todo: T.cdTodo, check(L, saved) {
  const w = walls(L);
  return [L.some(([a, b, c, d]) => Math.hypot(c - a, d - b) === 5), w.length > 0, w.some(([x, y, x2]) => tops(L, [x, y]).some(p => tops(L, [x2, y]).some(q => near(p, q)))), !!saved];
} }, T);

/* Explore 2: who uses CAD, and what is what on the screen? */
G7.cases('wh-box', { cases: T.whC.map(c => ({ p: c[4], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.whAsk, end: T.whEnd, tip: T.whTip }, T);

/* Explore 3: help another learner */
G7.cases('or-box', { cases: T.orC.map(c => ({ p: c[4], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.orAsk, end: T.orEnd, tip: T.orTip }, T);
