const { $, grid, mid, sq, arrowIn, top, route, where } = CK, DX = { R: [1, 0], D: [0, 1], L: [-1, 0], U: [0, -1] }, NEXT = { R: 'D', D: 'L', L: 'U', U: 'R' }, DEG = { R: 90, D: 180, L: 270, U: 0 }, same = (a, b) => a[0] === b[0] && a[1] === b[1], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const T1 = (x, y, t, s = 17, c = '#111827') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}" font-family="Arial">${t}</text>`;
/* The way from a square: until the house, off the grid or a square it has seen before */
const walk = (g, a, home) => { const out = [a]; let p = a; for (;;) { if (home && same(p, home)) return { out, why: 'home' }; const d = DX[g[p[1]][p[0]]], q = [p[0] + d[0], p[1] + d[1]]; if (!g[q[1]] || !g[q[1]][q[0]]) return { out: [...out, q], why: 'off' }; const seen = out.some(o => same(o, q)); out.push(q); if (seen) return { out, why: 'loop' }; p = q; } };
const pad = g => (c, r, x, y) => `<path d="M${x} ${y}L${x + 25} ${y - 9}A26.5 26.5 0 1 1 ${x + 19} ${y - 18}Z" fill="#8fce7e" stroke="#3f7f3a" stroke-width="1.5"/>` + arrowIn(g[r][c], x, y);
/* The arrow under a frog or a robot, in a white circle in the corner of the square */
const under = (d, x, y) => `<circle cx="${x + 16}" cy="${y + 15}" r="13" fill="#fff" stroke="#12305c" stroke-width="2"/>${arrowIn(d, x + 16, y + 15, '#12305c', .52)}`;
const frog = (n, [c, r], both, d) => { const x = mid(c), y = mid(r), k = both && n === 2 ? 14 : 0; return `<g><image href="/assets/stickers/frog.webp" x="${x - 26 + k}" y="${y - 24}" width="40" height="40"/><circle cx="${x - 18}" cy="${y - 17 + k * 2.2}" r="10" fill="${n === 1 ? '#12305c' : '#b3380c'}"/>${T1(x - 18, y - 12 + k * 2.2, n, 14, '#fff')}${under(d, x, y)}</g>`; };
const pond = (g, a, b, tap, mark) => grid({ cols: g[0].length, rows: g.length, aria: T.frA, bg: '#bfe0ee', cell: '#a9d5e8', tap: tap ? (c, r) => sq(c, r) : null, draw: (c, r, x, y) => pad(g)(c, r, x, y) + (sq(c, r) === mark ? `<rect x="${x - 27}" y="${y - 27}" width="54" height="54" rx="5" fill="none" stroke="#c2410c" stroke-width="5"/>` : ''), over: `<g style="pointer-events:none">${frog(1, a, same(a, b), g[a[1]][a[0]])}${frog(2, b, same(a, b), g[b[1]][b[0]])}</g>` });
const maze = (g, at, dir, tap, hot) => { const Q = g.length, C = g[0].length; return grid({ cols: C, rows: Q, aria: T.mzA, tap: tap && ((c, r) => c === C - 1 && r === Q - 1 ? '' : `${sq(c, r)}: ${T.dirs[g[r][c]]}`), draw: (c, r, x, y) => c === C - 1 && r === Q - 1 ? `<image href="/assets/stickers/house.webp" x="${x - 26}" y="${y - 26}" width="52" height="52"/>` : (hot && same(hot, [c, r]) ? `<rect x="${x - 27}" y="${y - 27}" width="54" height="54" rx="5" fill="#ffe08a"/>` : '') + arrowIn(g[r][c], x, y), over: at ? `<g style="pointer-events:none" opacity=".93">${top('top-robot', mid(at[0]), mid(at[1]), dir, 46)}</g><g style="pointer-events:none">${at[0] === C - 1 && at[1] === Q - 1 ? '' : under(g[at[1]][at[0]], mid(at[0]), mid(at[1]))}</g>` : '' }); };
const G = s => s.split('/').map(r => r.split('')), small = h => h.replace(/max-width:\d+(\.\d+)?px/, 'max-width:320px');
TK.fill({ pond: () => small(pond(G('RDLL/RRDL/ULRU'), [0, 0], [3, 0])), maze: () => small(maze(G('RDL/ULD/ULR'))) });

/* A row of puzzles in one box: the picture, a message, buttons and the count */
const frame = (id, btns) => { const root = $(id); root.innerHTML = `<div class="ck-box"><div data-ml-no-theme class="pic"></div><div class="s-fb info" aria-live="polite"></div><div class="row">${btns.map((b, i) => `<button type="button" class="btn${i ? '' : ' primary'}" data-b="${i}">${b}</button>`).join('')}<span class="score"></span></div></div>`; const q = s => root.querySelector(s); return { root, q, say: (c, h) => { q('.s-fb').className = 's-fb ' + c; q('.s-fb').innerHTML = h; }, pic(h) { const f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.sq : ''; q('.pic').innerHTML = h; const e = f && q(`[data-sq="${f}"]`); if (e) e.focus({ preventScroll: true }); }, on(f) { root.addEventListener('click', e => { const s = e.target.closest('[data-sq]'), b = e.target.closest('[data-b]'); if (s) f(s.dataset.sq); else if (b) f(+b.dataset.b); }); root.addEventListener('keydown', e => { const s = e.target.closest('[data-sq]'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); f(s.dataset.sq); } }); } }; };

{
  const P = [['RDLLLD/URRRUD/RRRUDD/DLURUL/RRRURU', [0, 4], [5, 0]], ['RRDDDL/UDURDU/URLDLL/RDDDDD/URRRLU', [0, 4], [5, 0]], ['RDLLDL/RDDULL/UUDULD/UDURRD/ULRLRU', [0, 4], [5, 0]]], F = frame('fr-box', [T.next]); let n = 0, tries = 0, over = false, stop = null, got = 0;
  const show = () => { if (stop) stop(); stop = null; tries = 0; over = false; const [g, a, b] = P[n]; F.pic(pond(G(g), a, b, true)); F.q('.btn').disabled = true; F.q('.btn').textContent = n === P.length - 1 ? T.again : T.next; F.q('.score').textContent = `${n + 1} / ${P.length}`; F.say('info', T.frAsk(sq(...a), sq(...b))); };
  F.on(k => {
    if (k === 0) { if (n === P.length - 1) { n = 0; got = 0; } else n++; return show(); } if (over) return;
    const [s, a, b] = P[n], g = G(s), A = walk(g, a).out, Bw = walk(g, b).out, i = A.findIndex(p => Bw.some(q => same(p, q))), j = Bw.findIndex(q => same(q, A[i])), end = sq(...A[i]);
    if (k !== end && ++tries < 2) { F.pic(pond(g, a, b, true, k)); const on = l => l.some(p => sq(...p) === k); return F.say('bad', on(A) && on(Bw) ? T.frLate : on(A) || on(Bw) ? T.frOne(on(A) ? 1 : 2) : T.frNone); }
    over = true; const ok = k === end; if (ok && !tries) got++; let t = calm ? 99 : 0; F.say('info', T.frGo);
    stop = TK.run(430, () => { F.pic(pond(g, A[Math.min(t, i)], Bw[Math.min(t, j)], true, end)); if (t++ < Math.max(i, j)) return; stop = null; F.q('.btn').disabled = false; F.say(ok ? 'good' : 'bad', `<b>${ok ? T.right : T.frEnd(end)}</b> ${T.frWhy(i, j, end)}${n === P.length - 1 ? ' ' + T.frAll(got, P.length) : ''}`); return false; });
  }); show();
}
{
  const P = ['DRD/DRU/DDL/RUL', 'DDDL/RDRD/DLLD/URUU', 'RRRRD/URRDL/URDRU/RRLUL'], F = frame('fx-box', [T.fxGo, T.next]); let n = 0, g, hot = null, won = false, busy = false, stop = null, walks = 0;
  const at = [0, 0], show = () => { if (stop) stop(); stop = null; busy = won = false; hot = null; walks = 0; g = G(P[n]); F.pic(maze(g, at, 180, true)); F.root.querySelectorAll('.btn')[1].disabled = true; F.root.querySelectorAll('.btn')[1].textContent = n === P.length - 1 ? T.again : T.next; F.q('.score').textContent = `${n + 1} / ${P.length}`; F.say('info', T.fxAsk); };
  F.on(k => {
    if (k === 1) { n = (n + 1) % P.length; return show(); } if (busy || won) return;
    if (k !== 0) { const p = ['ABCDEFGH'.indexOf(k[0]), k[1] - 1], o = G(P[n]); const now = g[p[1]][p[0]]; g = o; g[p[1]][p[0]] = NEXT[now]; hot = NEXT[now] === G(P[n])[p[1]][p[0]] ? null : p; F.pic(maze(g, at, 180, true, hot)); return F.say('info', hot ? T.fxOne(k, T.dirs[g[p[1]][p[0]]]) : T.fxNone); }
    const w = walk(g, at, [g[0].length - 1, g.length - 1]); let i = calm ? w.out.length - 1 : 0; busy = true; walks++; F.say('info', T.fxWalk);
    stop = TK.run(360, () => { const p = w.out[i], q = w.out[i + 1] || p, z = w.out[i - 1], d = same(p, q) ? z ? [p[0] - z[0], p[1] - z[1]] : [0, 1] : [q[0] - p[0], q[1] - p[1]], key = Object.keys(DX).find(x => same(DX[x], d)); if (g[p[1]] && g[p[1]][p[0]]) F.pic(maze(g, p, DEG[key], true, hot)); if (++i < w.out.length) return; stop = null; busy = false; won = w.why === 'home';
      if (won) F.root.querySelectorAll('.btn')[1].disabled = false; F.say(won ? 'good' : 'bad', won ? T.fxWin(sq(...hot), n === P.length - 1) : (w.why === 'off' ? T.fxOff : T.fxLoop) + ' ' + (walks > 2 ? T.fxHint[n] : T.fxTry)); return false; });
  }); show();
}

/* Explore 3: turn the arrows into blocks */
const flag = ['ev_flag'], dir = x => ['mo_dir', { N: x }], mv = x => ['mo_move', { N: x }], wait = ['co_wait', { S: .3 }], MARK = { R: '→', D: '↓', L: '←', U: '↑' };
const home = (tiles, start, end, code) => CK.stage({ back: 'squares', tiles: [...tiles.map(([s, d]) => ['white', ...where(s), 60, MARK[d]]), ['green', ...where(end)]], sprites: [['r', 'top-robot', 'Robot', ...where(start), 50, [code], { rot: 'all', dir: 180 }], ['h', 'house', CK.W('House', 'Huis'), ...where(end), 52, []]] });
const A = [['A2', 'R'], ['B2', 'R'], ['C2', 'D'], ['C3', 'D'], ['C4', 'R'], ['D4', 'R']], M = G('DLLD/RLDL/RDRD/URLL').flatMap((r, q) => r.map((d, c) => [sq(c + 2, q + 1), d])).slice(0, -1);
const trip = r => route(CK.trial(r.project, { secs: 40 }).vm, 'r'), tools = ['mo_dir', 'mo_move', 'mo_right', 'mo_left', 'co_wait'];
const mission = (t, way, start, sol) => ({ ...t, start, tools, check: r => r.ended && trip(r).join() === way.join(), hint: r => { const w = trip(r), i = way.findIndex((s, k) => w[k] !== s); return i < 0 ? t.h[2](way[way.length - 1]) : i >= w.length ? t.h[0](w[w.length - 1]) : t.h[1](way[Math.max(0, i - 1)], w[i]); }, sol });
CK.lab('co-box', { missions: [
  mission(T.m3[0], ['A2', 'B2', 'C2', 'C3', 'C4', 'D4', 'E4'], home(A, 'A2', 'E4', [flag, dir(90)]), [[flag, dir(90), mv(120), wait, dir(180), mv(120), wait, dir(90), mv(120)]]),
  mission(T.m3[1], ['C2', 'C3', 'D3', 'E3', 'E4', 'F4', 'F5'], home(M, 'C2', 'F5', [flag, dir(180), mv(60), wait, dir(90), mv(60), wait, dir(-90), mv(60)]), [[flag, dir(180), mv(60), wait, dir(90), mv(120), wait, dir(180), mv(60), wait, dir(90), mv(60), wait, dir(180), mv(60)]])
] });
