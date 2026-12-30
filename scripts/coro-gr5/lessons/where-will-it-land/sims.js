const { $, grid, mid, top, route, where } = CK, flag = ['ev_flag'], dir = n => ['mo_dir', { N: n }], mv = n => ['mo_move', { N: n }], cw = ['mo_right', { N: 90 }], ccw = ['mo_left', { N: 90 }], rep = (n, ...d) => ['co_repeat', { N: n, DO: d }], wait = n => ['co_wait', { S: n }];
const txt = (x, y, t, s = 18, c = '#111827', a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`, img = (n, x, y, w) => `<image href="/assets/stickers/${n}.webp" x="${x}" y="${y}" width="${w}" height="${w}"/>`;

/* Explore 1: trace the code. [column, row, direction at the start, blocks] */
const P = [[0, 2, 90, [mv(180), dir(180), mv(60)]], [7, 4, 90, [dir(-90), mv(240), cw, mv(180)]], [1, 5, 90, [rep(3, dir(90), mv(60), dir(0), mv(60))]], [2, 1, 90, [rep(4, mv(180), cw)]], [0, 0, 90, [rep(2, mv(120), cw, mv(60), ccw, mv(60))]]];
const fly = ([c, r, d, code]) => { const at = [[c, r, d]], go = l => l.forEach(([t, o]) => { let [x, y, a] = at[at.length - 1]; if (t === 'co_repeat') { for (let i = 0; i < o.N; i++) go(o.DO); return; } if (t === 'mo_dir') a = o.N; if (t === 'mo_right') a += 90; if (t === 'mo_left') a -= 90; if (t === 'mo_move') { const k = Math.round(o.N / 60), h = a * Math.PI / 180; for (let i = 0; i < k; i++) { x = Math.round(x + Math.sin(h)); y = Math.round(y - Math.cos(h)); at.push([x, y, a]); } return; } at.push([x, y, a]); }); go(code); return at; };

/* Explore 3: the reserve. [x, y, sticker] of every stop, and the roads between them */
const S = [[56, 338], [150, 286, 'baboon'], [96, 196, 'water-tap'], [62, 82, 'hippo'], [196, 100, 'giraffe'], [240, 206, 'zebra'], [342, 180, 'house'], [326, 60, 'elephant'], [462, 84, 'lion'], [474, 226, 'fish-eagle'], [408, 336, 'rhino'], [264, 338, 'crocodile']], ROAD = '1-2 1-3 2-6 2-12 3-4 3-5 4-5 5-6 5-8 8-9 7-8 6-7 7-10 9-10 10-11 11-12 7-11 6-12'.split(' ').map(r => r.split('-').map(Number)), near = (a, b) => ROAD.some(r => r.includes(a) && r.includes(b) && a !== b);
const map = (way, live) => {
  let s = `<svg viewBox="0 0 540 400" ${live ? 'role="group"' : 'role="img"'} aria-label="${T.mapA}" style="display:block;width:100%;max-width:620px;height:auto;margin:0 auto"><rect width="540" height="400" rx="12" fill="#dcebc8"/><path d="M0 372Q120 384 200 372T360 384T540 366V400H0Z" fill="#8cc4e0"/>`;
  s += ROAD.map(([a, b]) => `<path d="M${S[a - 1][0]} ${S[a - 1][1]}L${S[b - 1][0]} ${S[b - 1][1]}" stroke="#c9a36b" stroke-width="11" stroke-linecap="round"/>`).join('') + way.slice(1).map((b, i) => { const a = S[way[i] - 1], c = S[b - 1]; return `<path d="M${a[0]} ${a[1]}L${c[0]} ${c[1]}" stroke="#c2410c" stroke-width="7" stroke-linecap="round"/>`; }).join('');
  return s + S.map(([x, y, p], i) => { const n = i + 1, on = way.includes(n), col = n === 1 ? '#15603a' : n === 7 ? '#1d4ed8' : '#12305c'; return (p ? img(p, x + 14, y - 58, 48) : txt(x + 30, y + 6, T.gate, 17, '#111827', 'start')) + `<g ${live ? `class="ck-sq" role="button" tabindex="0" data-n="${n}" aria-label="${n}: ${T.stops[i]}"` : ''}><circle cx="${x}" cy="${y}" r="31" fill="#fff" opacity="0"/><circle cx="${x}" cy="${y}" r="20" fill="${on ? '#c2410c' : col}" stroke="#fff" stroke-width="3.5"/>${txt(x, y + 7, n, 20, '#fff')}</g>`; }).join('') + '</svg>';
};
CK.fig({ code: () => CK.prog([flag, rep(2, mv(120), ccw, mv(60))]) });
TK.fill({ map: () => map([], false), rose: () => { const c = [260, 124], a = (d, n, w, x, y, k) => `<g transform="rotate(${d} ${c[0]} ${c[1]})"><path d="M${c[0]} ${c[1] - 34}V${c[1] - 62}" stroke="#12305c" stroke-width="8"/><path d="M${c[0]} ${c[1] - 80}l-13 22h26Z" fill="#12305c"/></g>` + txt(x, y, n, 26, '#b3380c', k) + txt(x, y + 22, w, 18, '#111827', k); return `<svg viewBox="0 0 520 254" role="img" aria-label="${T.roA}"><rect width="520" height="254" rx="12" fill="#e8f1f8"/>${top('top-plane', c[0], c[1], 90, 60)}${a(0, '0', T.roN[0], 304, 36, 'start')}${a(90, '90', T.roN[1], 352, 120, 'start')}${a(180, '180', T.roN[2], 304, 216, 'start')}${a(-90, '−90', T.roN[3], 168, 120, 'end')}</svg>`; } });

{
  const root = $('tr-box'); let n = 0, got = 0, tries = 0, over = false, stop = null, at = null, mark = '';
  root.innerHTML = '<div class="ck-box"><div class="ck-two"><div class="tr-code"></div><div class="tr-map" data-ml-no-theme></div></div><div class="s-fb info" aria-live="polite"></div><div class="row"><button type="button" class="btn primary"></button><span class="score"></span></div></div>';
  const q = s => root.querySelector(s), say = (c, h) => { q('.s-fb').className = 's-fb ' + c; q('.s-fb').innerHTML = h; }, name = a => CK.sq(a[0], a[1]);
  const draw = () => { const f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.sq : ''; q('.tr-map').innerHTML = grid({ cols: 8, rows: 6, aria: T.trA, tap: (c, r) => CK.sq(c, r), draw: (c, r, x, y) => CK.sq(c, r) === mark ? `<rect x="${x - 26}" y="${y - 26}" width="52" height="52" rx="4" fill="none" stroke="#c2410c" stroke-width="5"/>` : '', over: `<g style="pointer-events:none">${top('top-plane', mid(at[0]), mid(at[1]), at[2])}</g>` }); if (f) { const e = q(`[data-sq="${f}"]`); if (e) e.focus({ preventScroll: true }); } };
  const show = () => { if (stop) stop(); over = false; tries = 0; mark = ''; const p = P[n]; at = p; q('.tr-code').innerHTML = CK.prog([flag, ...p[3]]); q('.btn').textContent = n === P.length - 1 ? T.again : T.next; q('.btn').disabled = true; q('.score').textContent = `${n + 1} / ${P.length}`; draw(); say('info', T.trAsk(name(p))); };
  root.addEventListener('click', e => { const s = e.target.closest('[data-sq]'); if (s) return pick(s.dataset.sq); if (e.target.closest('.btn')) { if (n === P.length - 1) { n = 0; got = 0; } else n++; show(); } });
  root.addEventListener('keydown', e => { const s = e.target.closest('[data-sq]'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(s.dataset.sq); } });
  function pick(s) {
    if (over) return; const way = fly(P[n]), end = name(way[way.length - 1]); mark = s; if (s !== end && ++tries < 2) { draw(); return say('bad', T.trNo[n]); }
    over = true; if (s === end && !tries) got++; let i = 0; draw(); say('info', T.trFly); if (matchMedia('(prefers-reduced-motion: reduce)').matches) i = way.length - 1;
    stop = TK.run(380, () => { at = way[i]; draw(); if (++i < way.length) return; stop = null; q('.btn').disabled = false; say(s === end ? 'good' : 'bad', (s === end ? `<b>${T.right}</b> ` : `<b>${T.trEnd(end)}</b> `) + T.trWhy[n] + (n === P.length - 1 ? ' ' + T.trAll(got, P.length) : '')); return false; });
  }
  show();
}

/* Explore 2: land on the green square, and stay out of the storm */
const pilot = (tiles, start, code) => CK.stage({ back: 'squares', tiles: tiles.map(([c, s]) => [c, ...where(s)]), sprites: [['p', 'top-plane', CK.W('Plane', 'Vliegtuig'), ...where(start), 56, [code], { rot: 'all' }]] });
const trip = r => { const t = CK.trial(r.project, { secs: 40 }), way = route(t.vm, 'p'); return { way, end: way[way.length - 1], storm: ST.some(s => way.includes(s)), out: way.includes('?') }; }, ST = ['C3', 'E5'], tools = ['mo_dir', 'mo_move', 'co_wait', 'co_repeat'];
const step = [dir(90), mv(60), wait(.3), dir(0), mv(60), wait(.3)], long = [...step, ...step, ...step, ...step, ...step];
CK.lab('la-box', { missions: [
  { ...T.m2[0], start: pilot([['green', 'E3'], ['red', 'C3'], ['red', 'E5']], 'A6', [flag, dir(0)]), tools, check: r => { if (!r.ended) return false; const w = trip(r); return w.end === 'E3' && !w.storm && !w.out; },
    hint: r => { const w = trip(r); return w.way.length < 2 ? T.m2[0].h[0] : w.out ? T.m2[0].h[1] : w.storm ? T.m2[0].h[2] : T.m2[0].h[3](w.end); }, sol: [[flag, dir(0), mv(120), wait(.5), dir(90), mv(240), wait(.5), dir(0), mv(60)]] },
  { ...T.m2[1], start: pilot([['green', 'F1']], 'A6', [flag, ...long]), tools, check: r => { if (!r.ended) return false; const w = trip(r); return w.end === 'F1' && w.way.length === 11 && !w.out && r.uses('co_repeat') > 0 && r.uses('mo_move') < 3; },
    hint: r => { const w = trip(r); return !r.uses('co_repeat') ? T.m2[1].h[0] : r.uses('mo_move') > 2 ? T.m2[1].h[1] : T.m2[1].h[2](w.end); }, sol: [[flag, rep(5, ...step)]] }
] });

{
  const root = $('ro-box'); let way = [1], was = false;
  root.innerHTML = `<div class="ck-box"><div data-ml-no-theme class="ro-map"></div><p style="font-size:20px;margin:0"><b>${T.roL}</b> <span class="ro-way"></span></p><div class="ck-bar">${T.roB.map((t, i) => `<button type="button" data-b="${i}">${t}</button>`).join('')}</div><ul class="ck-todo"></ul><div class="s-fb info" aria-live="polite"></div></div>`;
  const q = s => root.querySelector(s), say = (c, h) => { q('.s-fb').className = 's-fb ' + c; q('.s-fb').innerHTML = h; };
  const draw = f => { q('.ro-map').innerHTML = map(way, true); q('.ro-way').textContent = way.join(', '); const home = way.length > 2 && way[way.length - 1] === 1, ok = [home, way.includes(7), new Set(way).size >= 9]; CK.todo(q('.ck-todo'), T.roTodo, ok); if (ok.every(Boolean)) { if (!was) say('good', T.roDone(new Set(way).size)); was = true; } else was = false; if (f) { const e = q(`[data-n="${f}"]`); if (e) e.focus({ preventScroll: true }); } };
  const go = n => { const last = way[way.length - 1]; if (way.length > 2 && last === 1) return say('bad', T.roHome); if (n === last) return; if (!near(n, last)) return say('bad', T.roNo(last, n)); if (n !== 1 && way.includes(n)) return say('bad', T.roTwice(n)); if (n === 1 && way.length < 3) return say('bad', T.roTwice(n)); way.push(n); say('info', n === 1 ? T.roShort : T.roAt(n, T.stops[n - 1])); draw(n); };
  root.addEventListener('click', e => { const s = e.target.closest('[data-n]'), b = e.target.closest('[data-b]'); if (s) return go(+s.dataset.n); if (!b) return; if (b.dataset.b === '1') way = [1]; else if (way.length > 1) way.pop(); say('info', T.roStart); draw(); });
  root.addEventListener('keydown', e => { const s = e.target.closest('[data-n]'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(+s.dataset.n); } }); say('info', T.roStart); draw();
}
