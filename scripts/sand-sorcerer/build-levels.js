/* Deals the buckets for every Sand Sorcerer level and writes sand-sorcerer/levels.js.
     node scripts/sand-sorcerer/build-levels.js            all 1 000, about ten minutes
     node scripts/sand-sorcerer/build-levels.js 41-60,75   only those levels (counted from 1)
     node scripts/sand-sorcerer/build-levels.js rooms      only the list of rooms, rooms.js
   Players have already won some of these, so after adding rooms deal only the new levels.
   How a level is dealt is in sand-sorcerer/dealer.js. */
'use strict';
const fs = require('fs'), path = require('path');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const DIR = path.join(__dirname, '../../sand-sorcerer');
const E = require(path.join(DIR, 'engine.js')), A = require(path.join(DIR, 'art.js')), D = require(path.join(DIR, 'dealer.js'));
fs.readdirSync(path.join(DIR, 'rooms')).sort().forEach(f => require(path.join(DIR, 'rooms', f)));

/* where each obstacle first turns up (levels from 0). The page tells the same story: see NEWS in game.js */
const START = { hide: 10, ice: 20, tie: 60, pins: 100 };

/* From level 301 every obstacle is known, so each room leans on one of them and uses the others
   lightly; the room after it leans on another. Rooms start a little easier than the last one ended. */
const LEAN = ['hide', 'ice', 'tie', 'pins'];
function later(n, colours) {
  const k = n % 20, room = (n / 20) | 0, lean = LEAN[room % 4], hard = k === 19 ? 2 : k === 9 ? 1 : 0;
  const d = Math.min(1, 0.68 + 0.2 * (n - 300) / 700 + (k / 20) * 0.14 + hard * 0.1 - (k < 2 ? 0.12 : 0));
  const o = { n, hard, d, cap: 820 - 440 * d, cols: hard && colours < 7 ? 3 : colours >= 7 && n % 3 ? 5 : 4, slots: colours <= 4 || (n % 7 === 3 && colours <= 6) ? 4 : 5, kind: false, need: hard === 2 ? 0.3 : 0.6, mix: 1.5 + 13 * d, hide: 0, ice: 0, tie: 0, pins: 0 };
  const on = (what, turn) => lean === what ? k % 3 !== 1 || hard : k % 5 === turn || hard === 2;
  if (on('hide', 0)) o.hide = 0.1 + 0.3 * d;
  if (on('ice', 2)) o.ice = 0.08 + 0.12 * d;
  if (on('tie', 3)) o.tie = 1 + Math.floor(3.4 * d);
  if (on('pins', 4)) o.pins = 1 + (n * 7) % 5;
  return o;
}

function plan(n, colours) {
  if (n >= 300) return later(n, colours);
  const k = n % 20, hard = k === 19 ? 2 : k === 9 ? 1 : 0;
  const d = Math.min(1, (n / 300) ** 0.6 * 0.78 + (k / 20) * 0.14 + hard * 0.1);
  const first = Object.values(START).includes(n);          // a gentle level to meet something new
  const o = { n, hard, d, cap: 820 - 440 * d, cols: n < 6 ? 3 : 4, slots: 5, kind: n < 5, need: hard === 2 ? 0.3 : 0.6, mix: 1.5 + 13 * d, hide: 0, ice: 0, tie: 0, pins: 0 };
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

function build(n) {
  const pic = A.picture(n), o = plan(n, pic.colours.length);
  return Object.assign({ n, name: pic.name }, D.build(pic, o, E.rng(7000 + n * 13)));
}

if (!isMainThread) {
  parentPort.on('message', n => { if (n === null) return parentPort.close(); try { parentPort.postMessage(build(n)); } catch (e) { parentPort.postMessage({ n, error: e.message }); } });
} else {
  const quote = s => "'" + s.replace(/'/g, "\\'") + "'", files = fs.readdirSync(path.join(DIR, 'rooms')).sort();
  fs.writeFileSync(path.join(DIR, 'rooms.js'), '/* Made by scripts/sand-sorcerer/build-levels.js: every room with the names of its pictures. The drawings\n   themselves are in rooms/ and are fetched when a room is opened (see need in art.js). */\nSandArt.list([\n' +
    A.ROOMS.map((r, i) => `  [${[files[i].replace('.js', ''), r.name, r.wall].map(quote).join(', ')}, [${r.names.map(quote).join(', ')}]]`).join(',\n') + "\n], (document.currentScript.src.match(/\\?.*/) || [''])[0]);\n");
  if (process.argv[2] === 'rooms') process.exit();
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
