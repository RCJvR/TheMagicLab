/* Deals the buckets for every Sand Sorcerer level and writes sand-sorcerer/levels.js.
     node scripts/sand-sorcerer/build-levels.js            all 300, about four minutes
     node scripts/sand-sorcerer/build-levels.js 41-60,75   only those levels (counted from 1)
   For each level it solves the sand once with a free choice of buckets, deals that order
   into queues, shuffles it a little and adds the obstacles. Then a careful bot and a
   careless bot play it. It keeps a deal the careful bot wins without tools and the careless
   bot finds hard, and makes the level easier if there is none. */
'use strict';
const fs = require('fs'), path = require('path');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const DIR = path.join(__dirname, '../../sand-sorcerer');
const E = require(path.join(DIR, 'engine.js')), A = require(path.join(DIR, 'art.js'));
fs.readdirSync(path.join(DIR, 'rooms')).sort().forEach(f => require(path.join(DIR, 'rooms', f)));
const TRIES = 2, PLAYS = 3;

/* where each obstacle first turns up (levels from 0). The page tells the same story: see NEWS in game.js */
const START = { hide: 10, ice: 20, tie: 60, pins: 100 };

function plan(n, colours) {
  const k = n % 20, hard = k === 19 ? 2 : k === 9 ? 1 : 0;
  const d = Math.min(1, (n / 300) ** 0.6 * 0.78 + (k / 20) * 0.14 + hard * 0.1);
  const first = Object.values(START).includes(n);          // a gentle level to meet something new
  const o = { n, hard, d, cap: 820 - 440 * d, cols: n < 6 ? 3 : 4, slots: 5, mix: 1.5 + 13 * d, hide: 0, ice: 0, tie: 0, pins: 0 };
  if (colours >= 7 && n % 3 !== 0) o.cols = 5;
  if (hard && n > 60 && colours < 7) o.cols = 3;
  if ((colours <= 4 && n >= 12) || (n > 40 && n % 7 === 3 && colours <= 6)) o.slots = 4;
  if (n >= START.hide && (n % 2 === 0 || hard)) o.hide = 0.1 + 0.3 * d;
  if (n >= START.ice && (n % 3 === 2 || hard === 2)) o.ice = 0.08 + 0.12 * d;
  if (n >= START.tie && (n % 3 === 0 || hard === 2)) o.tie = 1 + Math.floor(3.4 * d);
  if (n >= START.pins && (n % 4 === 0 || hard)) o.pins = 1 + (n * 7) % 5;
  if (first) Object.assign(o, { mix: 2, hide: 0, ice: 0, tie: 0, pins: 0, slots: 5 }, n === START.hide ? { hide: 0.2 } : n === START.ice ? { ice: 0.12 } : n === START.tie ? { tie: 2 } : { pins: 1 });
  return o;
}

// free choice of colour, one bucket short of a full belt unless those are all waiting for
// sand that is still buried: gives an order that surely works
function solve(grid, by, slots, r) {
  for (let i = 0; i < 8; i++) { const order = attempt(grid, by, slots, i ? r : () => 0.5); if (order) return order; }
  return null;
}
function attempt(grid, by, slots, r) {
  const caps = {}; for (const c in by) caps[c] = by[c].slice();
  const game = new E.Game(grid, [[]], { slots }); game.waiting = () => Object.values(caps).reduce((n, q) => n + q.length, 0);
  game.judge = () => {};                         // the engine sees no queue here, so jams are spotted below
  const order = [];
  for (let t = 0; t < 20000 && game.state === 'play'; t++) {
    if (t % 20 === 0) {
      const f = game.floor(), busy = game.slots.filter(Boolean);
      if (busy.length === slots && !game.moving && !busy.some(b => b.fly || f[b.c])) return null;
      if (busy.length < slots - 1 || (busy.length < slots && !busy.some(b => f[b.c]))) {
        const room = {}, near = {}; busy.forEach(b => { room[b.c] = (room[b.c] || 0) + b.cap - b.got; });
        for (let i = (E.H - 32) * E.W; i < E.W * E.H; i++) near[game.g[i]] = (near[game.g[i]] || 0) + 1;
        let best = 0, score = 0;
        for (const c in caps) if (caps[c].length && f[c]) {
          const s = Math.min(1.2, Math.max(0.03, (near[c] - (room[c] || 0)) / caps[c][0])) * (4 + Math.sqrt(f[c])) * (room[c] ? 0.35 : 1) * (0.6 + 0.8 * r());
          if (s > score) { score = s; best = c; }
        }
        if (best) { const b = { c: +best, cap: caps[best].shift() }; order.push(b.c); game.cols[0] = [{ ...b, got: 0 }]; game.send(0); }
      }
    }
    game.step();
  }
  return game.state === 'won' ? order : null;
}

function deal(order, o, r) {
  // each bucket's place moves by up to mix, then the order is dealt into the queues
  const list = order.map((c, i) => [i + r() * o.mix, c]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const cols = Array.from({ length: o.cols }, () => []);
  list.forEach(c => {
    const min = Math.min(...cols.map(q => q.length)), open = cols.filter(q => q.length <= min);
    open[(r() * open.length) | 0].push({ c });
  });
  const all = [].concat(...cols.map((q, i) => q.map((b, k) => ({ b, i, k })))).filter(x => x.k > 0);
  all.forEach(x => { x.b.hidden = r() < o.hide; });
  const shuffled = () => all.map(x => [r(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  if (o.ice) shuffled().slice(0, Math.max(1, Math.round(all.length * o.ice))).forEach(x => { x.b.ice = 2 + ((r() * (1 + 2 * o.d)) | 0); });
  let ties = o.tie;
  shuffled().forEach(({ b, i, k }) => {
    const m = cols[i + 1] && cols[i + 1][k];
    if (ties > 0 && m && !b.tied && !m.tied && !b.ice && !m.ice) { b.next = b.tied = m.tied = true; ties--; }
  });
  return E.pack(cols);
}

function play(grid, text, o, careful, r, limit) {
  const game = new E.Game(grid, E.unpack(text, grid), { seed: (r() * 1e9) | 0, slots: o.slots });
  let next = 30;
  while (game.state === 'play' && game.t < 24000) {
    if (game.t >= next) {
      next = game.t + (careful ? 25 + r() * 45 : 8 + r() * 20);
      const can = game.cols.map((q, i) => i).filter(i => !game.why(i)), busy = game.slots.length - game.free();
      if (can.length && !(limit && busy >= limit)) {
        const f = game.floor(), on = {};
        game.slots.forEach(b => { if (b) on[b.c] = (on[b.c] || 0) + 1; });
        const worth = b => (f[b.c] || 0) / (1 + 2 * (on[b.c] || 0));
        const mates = i => { const t = game.cols[i][0].tie; return t ? game.cols.filter(q => q[0] && q[0].tie === t).map(q => q[0]) : [game.cols[i][0]]; };
        if (!careful) game.send(can[(r() * can.length) | 0]);
        else {
          let best = -1, score = 0;
          can.forEach(i => { const m = mates(i); if (limit && busy + m.length > limit) return; const s = m.reduce((a, b) => a + worth(b), 0) / m.length; if (s > score) { score = s; best = i; } });
          // nothing useful in front: dig where the next bucket is useful, if the belt has nothing left to do
          if (best < 0 && !game.slots.some(b => b && f[b.c])) {
            best = can.map(i => { const b = game.cols[i][1]; return [b && !b.hidden && !b.ice ? worth(b) + r() : r(), i]; }).sort((a, b) => b[0] - a[0])[0][1];
          }
          if (best >= 0) game.send(best);
        }
      }
    }
    game.step();
  }
  return { won: game.state === 'won', secs: game.t / 60 };
}

function build(n) {
  const pic = A.picture(n), o = plan(n, pic.colours.length), r = E.rng(7000 + n * 13);
  let order, grid;
  const setUp = () => {
    grid = o.pins ? E.pin(pic.grid, o.pins) : pic.grid;
    const total = {}, by = {}; grid.forEach(c => { total[c] = (total[c] || 0) + 1; });
    pic.colours.forEach((_, i) => { const t = total[i + 1] || 0; if (!t) return; const k = Math.max(1, Math.round(t / o.cap)); by[i + 1] = Array.from({ length: k }, (_, j) => Math.floor(t * (j + 1) / k) - Math.floor(t * j / k)); });
    order = solve(grid, by, o.slots, r);
  };
  setUp();
  // busy pictures: five places, then smaller buckets, then a sixth and a seventh place, then no pins
  if (!order && o.slots < 5) { o.slots = 5; setUp(); }
  if (!order) { o.cap *= 0.72; setUp(); }
  if (!order) { o.slots = 6; setUp(); }
  if (!order) { o.slots = 7; setUp(); }
  if (!order) { o.pins = 0; setUp(); }
  if (!order) throw new Error(`level ${n + 1} (${pic.name}) could not be solved`);
  const need = o.hard === 2 ? 0.3 : o.hard ? 0.6 : 0.6;
  let best = null, slow = null;
  for (let round = 0; round < 7 && !best; round++) {
    for (let s = 0; s < TRIES; s++) {
      const text = deal(order, o, r), good = [];
      for (let k = 0; k < PLAYS; k++) good.push(play(grid, text, o, true, r));
      const wins = good.filter(x => x.won), win = wins.length / PLAYS;
      if (win < need) continue;
      let luck = 0; for (let k = 0; k < 2; k++) luck += play(grid, text, o, false, r).won / 2;
      const secs = wins.reduce((a, x) => a + x.secs, 0) / wins.length;
      const score = win * 0.3 - luck + (n < 5 ? 2 * luck : 0) - Math.max(0, secs - 170) / 60;
      const deal1 = { score, text, win, luck, secs, slots: o.slots };
      if (secs > 210 && round < 6) { if (!slow || secs < slow.secs) slow = deal1; continue; }   // too long: keep looking
      if (!best || score > best.score) best = deal1;
    }
    if (!best) { o.mix *= 0.6; o.tie = Math.floor(o.tie * 0.7); o.ice *= 0.7; if (round % 2) o.slots = Math.min(7, o.slots + 1); if (round === 3) o.cols = Math.min(5, o.cols + 1); if (round === 5) o.mix = 0; }
  }
  best = best || slow;
  if (!best) throw new Error(`level ${n + 1} (${pic.name}) is too hard`);
  o.slots = best.slots;
  let belt = 0;
  for (let k = 0; k < PLAYS && !belt; k++) if (play(grid, best.text, o, true, r, o.slots - 1).won) belt = o.slots - 1;
  return { n, name: pic.name, colours: pic.colours.length, buckets: order.length, win: best.win, luck: best.luck, secs: best.secs,
    level: [o.slots, Math.ceil(best.secs * (1.38 - 0.28 * o.d) / 5) * 5, belt, o.pins, o.hard, best.text] };
}

if (!isMainThread) {
  parentPort.on('message', n => { if (n === null) return parentPort.close(); try { parentPort.postMessage(build(n)); } catch (e) { parentPort.postMessage({ n, error: e.message }); } });
} else {
  const FILE = path.join(DIR, 'levels.js'), levels = [], todo = [];
  (process.argv[2] || `1-${A.count}`).split(',').forEach(p => { const [a, b] = p.split('-').map(Number); for (let n = a; n <= (b || a); n++) todo.push(n - 1); });
  if (todo.length < A.count) { global.self = {}; require(FILE); levels.push(...self.SandLevels); }
  const jobs = Math.max(2, Math.min(6, require('os').cpus().length - 2)), out = [], t0 = Date.now();
  const next = w => w.postMessage(todo.length ? todo.shift() : null);
  Promise.all(Array.from({ length: jobs }, () => new Promise((ok, no) => {
    const w = new Worker(__filename); next(w);
    w.on('message', m => { out.push(m); if (out.length % 50 === 0) console.log(out.length, 'done,', Math.round((Date.now() - t0) / 1000) + ' s'); next(w); }); w.on('error', no); w.on('exit', ok);
  }))).then(() => {
    out.sort((a, b) => a.n - b.n);
    const bad = out.filter(o => o.error); bad.forEach(o => console.log('FAILED', o.error));
    const good = out.filter(o => !o.error);
    for (let i = 0; i < good.length; i += 20) {
      const g = good.slice(i, i + 20), avg = k => g.reduce((a, o) => a + o[k], 0) / g.length;
      console.log(`${g[0].n + 1}-${g[g.length - 1].n + 1}`.padEnd(9), 'buckets', avg('buckets').toFixed(0), ' careful', avg('win').toFixed(2), ' careless', avg('luck').toFixed(2), ' about', avg('secs').toFixed(0) + ' s', ' longest', Math.max(...g.map(o => o.secs)).toFixed(0) + ' s', ' belt goals', g.filter(o => o.level[2]).length);
    }
    const places = {}; good.forEach(o => { places[o.level[0]] = (places[o.level[0]] || 0) + 1; }); console.log('places on the belt', places);
    for (let n = 0; n < A.count; n++) levels[n] = levels[n] || null;       // null = still to be dealt
    bad.forEach(o => { levels[o.n] = null; process.exitCode = 1; });
    good.forEach(o => { levels[o.n] = o.level; });
    fs.writeFileSync(FILE,
      '/* Made by scripts/sand-sorcerer/build-levels.js. For each level: places on the belt, seconds for the\n   time bonus, most buckets on the belt for the third bonus (0 = win without tools instead), pins,\n   1 hard or 2 very hard, and the queues (see unpack in engine.js). */\nself.SandLevels = [\n' +
      levels.map(l => '  ' + JSON.stringify(l)).join(',\n') + '\n];\n');
    const gaps = levels.flatMap((l, n) => l ? [] : n + 1); if (gaps.length) { console.log('STILL TO DEAL', gaps.join()); process.exitCode = 1; }
    console.log('levels.js written in', Math.round((Date.now() - t0) / 1000) + ' s');
  });
}
