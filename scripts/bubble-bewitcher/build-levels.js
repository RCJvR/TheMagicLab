/* Makes the 300 levels of Bubble Bewitcher and test-plays each of them.
   node scripts/bubble-bewitcher/build-levels.js          all worlds, a few at a time, about two minutes
   The test player aims a little unsteadily and never uses power-ups. A level's bubbles are what it needed, plus
   some to spare: plenty at the start, less later on. */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { fork } = require('child_process');
const E = require('../../bubble-bewitcher/engine.js'), WORLDS = require('../../bubble-bewitcher/worlds.js');
const PER = 25, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* pictures: the left half of each row, the last of an even row being the middle. 0 is the background */
const PICTURES = {
  garden: ['000000 00011 001111 00112 001122 00112 001111 00011 000003 03003 003333', '000000 01001 011002 01113 011123 00113 001123 01113 011003 01000', '000000 00011 001121 01121 011211 11111 000222 00022 000222 00022 003333'],
  reef: ['000000 01000 011011 01111 011112 01111 011011 01000', '000001 00001 000112 00112 111122 01122 001111 00110 001100 01100', '000000 00111 001111 01131 011111 11111 010101 01010 101010 10010'],
  sweets: ['000000 00011 001122 01123 011233 01123 001122 00011 000003 00003 000003', '000000 00022 002222 02222 011111 01133 001113 00111 000111 00011', '000003 00033 001111 00121 011211 01111 022222 02222 022222'],
  lake: ['100001 01001 001011 00101 111111 00101 001011 01001 100001', '000000 00001 000011 00111 011111 00011 001111 01111 111111 00003 000003', '000000 00011 000111 00121 000113 00111 001111 01111 011111 01111 001111'],
  wood: ['000001 00011 000111 00111 001111 01111 011111 11111 000003 00003 000003', '000000 01001 011011 01211 012211 01111 001131 00111 000110 00100', '000001 00011 000122 00122 001222 00122 000122 00011 000001'],
  peak: ['000000 00111 011111 11111 111111 00022 000220 00222 000022 00020 000200', '000001 00001 000011 00111 001112 01122 012222 12222 222222', '000000 02002 022022 02222 000200 11011 111011 00111 000110 00010'],
  jungle: ['000000 01111 012112 01111 011311 01111 022222 02020 022222 00222 000222', '000001 00001 000222 00222 002112 02222 022222 21111 222222', '011001 11101 100111 00011 110111 11111 100011 00033 000033 00003'],
  volcano: ['000000 00020 000202 00002 000222 00111 001111 01111 011111 11111 111111', '000002 00020 000022 00222 002212 02212 022112 02112 002112 00222', '000000 01000 011100 00110 111111 01211 011111 00111 001010 01010'],
  moor: ['000000 00011 000111 01111 011211 01111 011111 01111 010101', '000000 00001 000111 00111 111111 01111 000222 00202 000220 00022', '000011 00110 001100 01100 011000 01100 001100 00111 000011'],
  clock: ['000111 00111 011000 01002 110002 10002 110022 01000 011000 00111 000111', '010101 01111 001111 01111 111122 11220 111122 01111 001111 01111 010101', '111111 01111 001222 00122 000012 00001 000010 00100 001022 01222 111111'],
  cave: ['000000 00111 001211 01211 012111 01211 001211 00111 000111 00011 000001', '000100 00100 001102 01102 011022 11022 110222 10222 112222', '000001 00001 010012 01012 011122 01122 001122 00122 000012'],
  moon: ['000011 00111 001110 01110 011100 01110 011110 00111 000111', '000000 10001 110011 11011 111111 11111 121112 11111 111111', '000001 00002 001012 01112 011222 11122 122221 12211 111111']
};
const mirror = (s, r) => r % 2 ? s + [...s].reverse().join('') : s + [...s.slice(0, 5)].reverse().join('');

/* ---- patterns and outlines: x runs from -1 to 1, r is the row ---- */
const PATTERNS = [
  (x, r, n, k) => (r / k | 0) % n,
  (x, r, n) => ((x + 1) * 2.6 | 0) % n,
  (x, r, n, k) => ((x * 5 + r * 0.9 + 40) / (k + 0.6) | 0) % n,
  (x, r, n, k) => ((Math.abs(x) * 5 + r * 0.9) / (k + 0.4) | 0) % n,
  (x, r, n, k, h) => (Math.hypot(x * 5.5, (r - h / 2) * 0.87) / 1.7 | 0) % n,
  (x, r, n) => (((x + 1) * 1.9 | 0) + (r / 2 | 0)) % n,
  (x, r, n) => ((r + 1.4 * Math.sin(x * 4.2) + 4) / 1.9 | 0) % n,
  (x, r, n) => ((40 - Math.abs(x) * 5 + r * 0.9) / 1.9 | 0) % n
];
const SHAPES = [
  () => true,
  (x, r, h) => Math.abs(x) <= 1.05 - 0.75 * r / h,
  (x, r, h) => r < h * 0.45 || Math.abs(x) > 0.34,
  (x, r, h) => r < h * 0.45 || Math.abs(x) < 0.5,
  (x, r, h) => r < h * (0.68 + 0.32 * Math.cos(x * 9.4)),
  (x, r, h) => r < 2 || Math.abs(Math.abs(x) - 0.5) < 0.36,
  (x, r, h) => r < h * (0.6 + 0.4 * x),
  (x, r, h) => r < h * (0.6 - 0.4 * x),
  (x, r) => r % 5 !== 4 || Math.abs(x) < 0.25 || Math.abs(x) > 0.75,
  (x, r, h) => Math.hypot(x * 1.15, (r - h * 0.55) / h * 1.5) > 0.42
];

function make(w, i, seed) {
  const R = E.rng(seed), W = WORLDS[w], along = i / (PER - 1), hard = (w + along) / WORLDS.length, last = i === PER - 1, rest = i % 6 === 5 && !last, all = w * PER + i;
  let n = w === 0 ? (i < 9 ? 3 : 4) : w < 3 ? (w === 2 && i > 11 ? 5 : 4) : w < 9 ? 5 : w === 9 ? 5 : i % 3 ? 6 : 5;
  if (rest) n = Math.max(3, n - 1);
  let tall = Math.round(w === 0 ? 4 + along * 5 : 7 + hard * 4 + along * 2 + (R() * 2 | 0)); if (last) tall += 3 + (w / 3 | 0); if (rest) tall -= 1;
  const paint = [0, 1, 2, 3, 4, 5].slice(0, 6); for (let k = 5; k; k--) { const j = R() * (k + 1) | 0; [paint[k], paint[j]] = [paint[j], paint[k]]; }
  const use = w === 0 && i < 9 ? [0, 1, 2] : paint.slice(0, n), turnable = use.slice().sort();
  const pictureNo = [4, 12, 20].indexOf(i), noise = clamp(0.03 + hard * 0.3 + (R() - 0.5) * 0.06, 0.02, 0.32) * (rest ? 0.6 : 1);
  let g = [];
  if (pictureNo >= 0) {
    const half = PICTURES[W.id][pictureNo].split(' ');
    g = half.map((s, r) => [...mirror(s, r)].map((ch, c) => { const d = +ch; return d ? use[d % n] : n > 3 && (Math.floor((c + (r >> 1)) / 3) + (r / 3 | 0)) % 2 ? use[n - 1 > 3 ? 4 % n : 0] : use[0]; }));
  } else {
    const p = PATTERNS[(all * 5 + (R() * 3 | 0)) % PATTERNS.length], m = SHAPES[i < 3 && w === 0 ? 0 : (all * 3 + (R() * 3 | 0)) % SHAPES.length], k = 1 + (R() * 2 | 0);
    for (let r = 0; r < tall; r++) { g.push([]); for (let c = 0; c < E.size(r); c++) { const x = (2 * c + r % 2 - 10) / 10; g[r].push(r === 0 || m(x, r, tall) ? use[p(x, r, n, k, tall) % n] : -9); } }
  }
  // stray bubbles make it harder: first single ones, later small patches
  g.forEach((q, r) => q.forEach((v, c) => { if (v >= 0 && R() < noise) { q[c] = use[R() * n | 0]; if (R() < 0.4) E.around(r, c).slice(0, 2).forEach(([a, b]) => { if (g[a] && g[a][b] >= 0) g[a][b] = q[c]; }); } }));
  const level = { rows: g.map(q => q.map(v => v < 0 ? '.' : E.letter({ c: v, k: '' })).join('')), colours: 6, shots: 999, seed, goal: 'clear' };

  /* the world's own twist, and now and then an older one */
  const amount = { stone: 0.04 + along * 0.08, wild: 0.03 + along * 0.02, ice: 0.08 + along * 0.17, bolt: 0.02 + along * 0.02, hide: 0.14 + along * 0.26, turn: 0.08 + along * 0.18 };
  const kinds = [], older = ['stone', 'wild', 'ice', 'star', 'bolt', 'seed', 'press', 'hide', 'turn', 'fuse'];
  if (W.kind === 'mix') { const a = R() * 10 | 0; kinds.push([older[a], 0.8], [older[(a + 1 + (R() * 9 | 0)) % 10], 0.6]); }
  else if (W.kind) { kinds.push([W.kind, 1]); if (w > 2 && (i % 3 === 2 || last)) kinds.push([older[(all * 7 + 3) % (w - 1)], 0.5]); }
  const game = new E.Game(level), cells = game.each();
  const some = (count, ok) => { const pool = cells.filter(q => !q[2].k && ok(q)); while (count-- > 0 && pool.length) { const q = pool.splice(R() * pool.length | 0, 1)[0]; count = q[2].then ? count : count; q[2].k = some.kind; if (some.kind === 'stone' || some.kind === 'wild') q[2].c = -1; if (some.kind === 'turn') q[2].c = turnable[R() * n | 0]; } };
  kinds.forEach(([k, much]) => {
    some.kind = k;
    if (k === 'press') { level.press = Math.round((10 - along * 3) / Math.sqrt(much)); return; }
    if (k === 'star') { level.goal = 'free'; some(Math.round((3 + along * 5) * much) || 2, q => q[0] < tall * 0.7); return; }
    if (k === 'seed') { some(Math.max(1, Math.round((1 + along * 3) * much)), q => q[0] > 1); return; }
    if (k === 'fuse') { some(Math.max(1, Math.round((1 + along * 3) * much)), q => q[0] > 1); return; }
    some(Math.max(1, Math.round(cells.length * amount[k] * much)), q => k !== 'stone' || q[0] > 0);
  });
  game.fall({ fell: [] });
  // clockwork goes round the colours in use, so give those the lowest numbers
  if (kinds.some(q => q[0] === 'turn') || n < 6) {
    const map = {}; turnable.forEach((c, j) => { map[c] = kinds.some(q => q[0] === 'turn') ? j : c; });
    if (kinds.some(q => q[0] === 'turn')) { level.colours = n; game.each().forEach(q => { if (q[2].c >= 0) q[2].c = map[q[2].c]; }); }
  }
  level.rows = game.rows.map(q => q.map(E.letter).join('')); while (/^\.*$/.test(level.rows[level.rows.length - 1])) level.rows.pop();
  return level;
}

/* ---- the test player ---- */
const ANGLES = Array.from({ length: 84 }, (_, i) => 0.17 + (Math.PI - 0.34) * i / 83);
function hanging(g, set) {                       // what falls, and what it is worth, if these go
  const kept = set.map(([r, c]) => { const b = g.at(r, c); if (b) g.rows[r][c] = null; return b; }), held = new Set(), line = [];
  (g.rows[0] || []).forEach((b, c) => { if (b) { held.add(c); line.push([0, c]); } });
  while (line.length) { const [r, c] = line.pop(); E.around(r, c).forEach(([p, q]) => { const k = p * 11 + q; if (g.at(p, q) && !held.has(k)) { held.add(k); line.push([p, q]); } }); }
  let worth = 0; g.each().forEach(([r, c, b]) => { if (!held.has(r * 11 + c)) worth += b.k === 'star' ? 9 : 2; });
  set.forEach(([r, c], i) => { if (kept[i]) g.rows[r][c] = kept[i]; }); return worth;
}
function choose(g, R) {
  const spots = new Map(); ANGLES.forEach(a => { const t = g.trace(a); if (t.cell) { const k = t.cell[0] * 11 + t.cell[1]; if (!spots.has(k)) spots.set(k, [a, t.cell]); } });
  const list = [];
  spots.forEach(([a, [r, c]]) => [g.now, g.next].forEach((colour, w) => {
    if (w && (colour === g.now || g.shots < 2)) return;
    const set = g.group(r, c, colour); let v = -w * 0.1;
    if (set.length >= 3) { v += 6 + set.length + hanging(g, set); set.forEach(([p, q]) => { const b = g.at(p, q); if (b) v += b.k === 'star' ? 9 : b.k === 'bolt' ? 7 : b.k === 'seed' || b.k === 'fuse' ? 6 : 0; }); }
    else {
      const near = E.around(r, c).map(([p, q]) => g.at(p, q)).filter(Boolean);
      v += (set.length - 1) * 2.5 + near.filter(b => b.k === 'ice' || b.k === 'hide').length * 1.6 - (r - g.shift) * 0.35 - (set.length === 1 ? near.length * 0.3 : 0);
      if (r - g.shift >= E.DEAD) v -= 99;
    }
    list.push([v, a, w]);
  }));
  list.sort((a, b) => b[0] - a[0]); if (!list.length) return null;
  return list[R() < 0.12 && list[1] && list[1][0] > -50 ? 1 : 0];
}
function play(level, turn, shots) {
  const g = new E.Game(Object.assign({}, level, { shots: shots || 150 }), turn), R = E.rng(level.seed * 31 + turn + 5);
  while (g.state === 'play') { const m = choose(g, R); if (!m) return { won: false, used: 999 }; if (m[2]) g.swap(); if (!g.shoot(m[1] + (R() - 0.5) * 0.024)) return { won: false, used: 999 }; }
  return { won: g.state === 'won', used: g.fired };
}
function world(w) {
  const out = [];
  for (let i = 0; i < PER; i++) {
    if (w === 0 && i === 0) { out.push({ rows: ['cc.bb..aa..', '..cc...a..', '...c.......'], shots: 12, seed: 1, goal: 'clear', press: 0, colours: 6, bag: [0, 1, 0, 2, 2, 2], s: [6, 3], test: [6, 6, 4] }); continue; }
    const hard = (w + i / PER) / WORLDS.length, rest = i % 6 === 5;
    let best = null;
    for (let t = 0; t < 60 && !best; t++) {
      const level = make(w, i, 1000 + w * 997 + i * 31 + t * 100003), runs = [0, 1, 2, 3, 4, 5].map(k => play(level, k)), good = runs.filter(r => r.won).map(r => r.used).sort((a, b) => a - b);
      if (good.length < (t < 20 ? 5 : 4)) continue;
      const usual = good[good.length >> 1], spare = (1.7 - hard * 0.5) * (rest ? 1.12 : 1) * (i === 24 ? 0.95 : 1);
      if (usual < (w ? 8 + hard * 10 : 5) || (t < 24 && usual > (w ? 58 : 28))) continue;
      level.shots = Math.max(usual + 3, Math.ceil(usual * spare)); const over = level.shots - usual;
      level.s = [Math.max(2, Math.round(over * 0.9)), Math.max(1, Math.round(over * 0.4))];
      level.test = [good.filter(u => u <= level.shots).length, 6, usual]; best = level;
    }
    if (!best) throw new Error('no level for ' + w + ' ' + i);
    out.push(best);
  }
  return out;
}
module.exports = { make, play, choose, world, PICTURES, PER };

if (process.argv[2] === 'world') process.send({ w: +process.argv[3], levels: world(+process.argv[3]) }, () => process.exit(0));
else if (require.main === module) {
  const todo = WORLDS.map((_, w) => w), done = [], from = Date.now();
  const next = () => {
    if (!todo.length) return;
    const w = todo.shift(), kid = fork(__filename, ['world', w]); let ok = false;
    kid.on('message', m => {
      ok = true; done[m.w] = m.levels; const t = m.levels.map(l => l.test);
      console.log(WORLDS[m.w].name.padEnd(15), 'bubbles to shoot', Math.min(...m.levels.map(l => l.shots)) + '-' + Math.max(...m.levels.map(l => l.shots)), '| test player won', t.reduce((s, q) => s + q[0], 0), 'of', t.length * 6, '| rows up to', Math.max(...m.levels.map(l => l.rows.length)));
      if (done.filter(Boolean).length === WORLDS.length) {
        const list = done.flat().map(l => [l.rows.map(r => r.replace(/\.+$/, '')).join('/'), l.shots, l.seed, l.goal === 'free' ? 1 : 0, l.press || 0, l.s[0], l.s[1], l.colours].concat(l.bag ? [l.bag] : []));
        fs.writeFileSync(path.join(__dirname, '../../bubble-bewitcher/levels.js'), '/* Made by scripts/bubble-bewitcher/build-levels.js. Do not edit by hand.\n   [rows, bubbles to shoot, seed, 1 = free the fireflies, shots between ceiling drops, bubbles left for 3 stars, for 2 stars, colours, first bubbles] */\n(function (root, all) { if (typeof module === "object" && module.exports) module.exports = all; else root.BubbleLevels = all; })(typeof self !== "undefined" ? self : this, [\n' + list.map(l => JSON.stringify(l)).join(',\n') + '\n]);\n');
        console.log(list.length, 'levels in', Math.round((Date.now() - from) / 1000), 's');
      }
    });
    kid.on('exit', code => { if (!ok) { console.log('world', w, 'failed', code); process.exitCode = 1; } next(); });
  };
  for (let i = 0; i < Math.max(2, Math.min(5, os.cpus().length >> 1)); i++) next();
}
