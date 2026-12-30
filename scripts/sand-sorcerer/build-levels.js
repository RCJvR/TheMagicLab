/* Deals the buckets for every Sand Sorcerer picture and writes sand-sorcerer/levels.js.
   node scripts/sand-sorcerer/build-levels.js
   For each picture it solves the sand once with a free choice of buckets, deals that
   order into queues, shuffles it a little, then has a careful bot and a careless bot
   play it. It keeps the deal the careful bot wins and the careless bot finds hardest. */
'use strict';
const fs = require('fs'), path = require('path');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const DIR = path.join(__dirname, '../../sand-sorcerer');
const E = require(path.join(DIR, 'engine.js')), { PICTURES } = require(path.join(DIR, 'pictures.js'));

const paint = pic => { const p = E.painter(); pic.paint(p); return p.g; };
const TRIES = +process.env.TRIES || 6, PLAYS = +process.env.PLAYS || 5;

function buckets(grid, pic) {
  const n = {}; grid.forEach(c => { n[c] = (n[c] || 0) + 1; });
  const by = {};
  pic.colours.forEach((_, i) => {
    const total = n[i + 1] || 0;
    if (total < 60) throw new Error(`${pic.name}: only ${total} grains of ${pic.colours[i]}`);
    const k = Math.max(1, Math.round(total / pic.cap));
    by[i + 1] = Array.from({ length: k }, (_, j) => Math.floor(total * (j + 1) / k) - Math.floor(total * j / k));
  });
  return by;
}

// free choice of colour, four buckets at a time (five when the four are waiting for
// sand that is still buried; one less of each on a four-place belt): gives an order that surely works
function solve(grid, by, r, slots) {
  for (let i = 0; i < 12; i++) { const order = attempt(grid, by, i ? r : () => 0.5, slots); if (order) return order; }
  throw new Error('could not solve');
}
function attempt(grid, by, r, slots) {
  const caps = {}; for (const c in by) caps[c] = by[c].slice();
  const game = new E.Game(grid, [[]], { slots }); game.waiting = () => 1;
  const order = [];
  for (let t = 0; t < 15000 && game.state === 'play'; t++) {
    const f = t % 20 === 0 && game.floor(), busy = game.slots.filter(Boolean);
    if (f && (busy.length < slots - 1 || (busy.length < slots && !busy.some(b => f[b.c])))) {
      const on = {};
      game.slots.forEach(b => { if (b) on[b.c] = (on[b.c] || 0) + 1; });
      let best = 0, score = 0;
      for (const c in caps) if (caps[c].length) { const s = (f[c] || 0) / (1 + 2 * (on[c] || 0)) * (0.5 + r()); if (s > score) { score = s; best = c; } }
      if (best) {
        const b = { c: +best, cap: caps[best].shift() };
        order.push(b); game.cols[0] = [{ ...b, got: 0 }]; game.send(0);
      }
    }
    game.step();
  }
  return game.state === 'won' ? order : null;
}

function deal(order, pic, r) {
  // each bucket's place moves by up to mix, then the order is dealt into the queues
  const o = order.map((b, i) => [i + r() * pic.mix, b]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const cols = Array.from({ length: pic.cols }, () => []);
  o.forEach((b, i) => {
    const min = Math.min(...cols.map(c => c.length));
    const open = cols.filter(c => c.length <= min);
    open[(r() * open.length) | 0].push({ ...b });
  });
  cols.forEach(c => c.forEach((b, i) => { b.hidden = i > 0 && r() < pic.hide; }));
  return cols;
}

function play(grid, cols, careful, r, slots) {
  const game = new E.Game(grid, cols, { seed: (r() * 1e9) | 0, slots });
  let next = 30;
  while (game.state === 'play' && game.t < 40000) {
    if (game.t >= next) {
      next = game.t + (careful ? 25 + r() * 45 : 8 + r() * 20);
      const busy = game.slots.filter(Boolean).length;
      const fronts = game.cols.map((q, i) => [i, q[0]]).filter(x => x[1]);
      if (busy < game.slots.length && fronts.length) {
        if (!careful) game.send(fronts[(r() * fronts.length) | 0][0]);
        else {
          const f = game.floor(), on = {};
          game.slots.forEach(b => { if (b) on[b.c] = (on[b.c] || 0) + 1; });
          let best = null, score = 0;
          fronts.forEach(([i, b]) => { const s = (f[b.c] || 0) / (1 + 2 * (on[b.c] || 0)); if (s > score) { score = s; best = i; } });
          const floorMoving = game.slots.some(b => b && f[b.c]);
          if (best !== null) game.send(best);
          else if (!floorMoving) game.send(fronts[(r() * fronts.length) | 0][0]);   // nothing useful to do: dig
        }
      }
    }
    game.step();
  }
  return { won: game.state === 'won', secs: game.t / 60, left: game.left / game.total };
}

function build(i) {
  const pic = PICTURES[i], grid = paint(pic), by = buckets(grid, pic), order = solve(grid, by, E.rng(i + 1), pic.slots || E.SLOTS);
  let best = null;
  for (let s = 0; s < TRIES; s++) {
    const r = E.rng(1000 * (i + 1) + s), cols = deal(order, pic, r);
    const good = [], bad = [];
    for (let k = 0; k < PLAYS; k++) { good.push(play(grid, cols, true, r, pic.slots)); bad.push(play(grid, cols, false, r, pic.slots)); }
    const win = good.filter(x => x.won).length / PLAYS, luck = bad.filter(x => x.won).length / PLAYS;
    // the first levels should be kind; after that prefer deals that punish random tapping
    const score = win * 10 + (i < 2 ? luck : -luck);
    if (!best || score > best.score) best = { score, win, luck, cols, secs: good.reduce((a, x) => a + x.secs, 0) / PLAYS };
  }
  return { i, name: pic.name, n: order.length, ...best };
}

if (!isMainThread) { parentPort.on('message', i => i === null ? parentPort.close() : parentPort.postMessage(build(i))); }
else {
  const jobs = Math.max(2, Math.min(6, require('os').cpus().length - 2)), out = [];
  const todo = PICTURES.map((_, i) => i).filter(i => !process.env.ONLY || process.env.ONLY.split(',').includes(String(i + 1)));
  const next = w => w.postMessage(todo.length ? todo.pop() : null);
  Promise.all(Array.from({ length: jobs }, () => new Promise((ok, no) => {
    const w = new Worker(__filename); next(w);
    w.on('message', m => { out.push(m); next(w); }); w.on('error', no); w.on('exit', ok);
  }))).then(() => {
    out.sort((a, b) => a.i - b.i);
    out.forEach(o => console.log(o.name.padEnd(16), String(o.n).padStart(3), 'buckets  careful', o.win.toFixed(2), ' random', o.luck.toFixed(2), ' about', Math.round(o.secs) + ' s'));
    if (process.env.ONLY) return;
    if (out.some(o => o.win < 0.6)) { console.log('A level is too hard for the careful bot: levels.js not written'); process.exitCode = 1; return; }
    const levels = out.map(o => o.cols.map(q => q.map(b => [b.c, b.cap, b.hidden ? 1 : 0])));
    fs.writeFileSync(path.join(DIR, 'levels.js'),
      '/* Made by scripts/sand-sorcerer/build-levels.js. One list per picture, one list per queue,\n   then [colour number, grains it holds, 1 if marked "?"] for each bucket. */\nself.SandLevels = [\n' +
      levels.map(l => '  ' + JSON.stringify(l)).join(',\n') + '\n];\n');
  });
}
