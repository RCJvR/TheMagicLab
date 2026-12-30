/* Sand Sorcerer: deals the containers for a picture. It solves the sand once with a free choice of
   containers, deals that order into queues, shuffles it a little and adds the obstacles. Then a careful
   bot and a careless bot play it. It keeps a deal the careful bot wins without tools and the careless bot
   finds hard, and makes the level easier if there is none.
   Used by scripts/sand-sorcerer/build-levels.js and, for photo levels, by photo-worker.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else root.SandDealer = factory(root.SandEngine);
})(typeof self !== 'undefined' ? self : this, function (E) {
'use strict';

// free choice of colour, one bucket short of a full belt unless those are all waiting for
// sand that is still buried: gives an order that surely works
// single: never two of one colour at once, which cannot jam when there is a place for every colour
function solve(grid, by, slots, r, turns, single) {
  for (let i = 0; i < turns; i++) { const order = attempt(grid, by, slots, i ? r : () => 0.5, single); if (order) return order; }
  return null;
}
function attempt(grid, by, slots, r, single) {
  const caps = {}; for (const c in by) caps[c] = by[c].slice();
  const game = new E.Game(grid, [[]], { slots }); game.waiting = () => Object.values(caps).reduce((n, q) => n + q.length, 0);
  game.judge = () => {};                         // the engine sees no queue here, so jams are spotted below
  const order = [];
  for (let t = 0; t < (single ? 60000 : 20000) && game.state === 'play'; t++) {
    if (t % 20 === 0) {
      const f = game.floor(), busy = game.slots.filter(Boolean);
      if (busy.length === slots && !game.moving && !busy.some(b => b.fly || f[b.c])) return null;
      if (busy.length < slots - 1 || single || (busy.length < slots && !busy.some(b => f[b.c]))) {
        const room = {}, near = {}; busy.forEach(b => { room[b.c] = (room[b.c] || 0) + b.cap - b.got; });
        for (let i = (E.H - 32) * E.W; i < E.W * E.H; i++) near[game.g[i]] = (near[game.g[i]] || 0) + 1;
        let best = 0, score = 0;
        for (const c in caps) if (caps[c].length && f[c] && !(single && room[c])) {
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

// pic: { grid, colours }. o: cap (grains in a container), cols, slots, mix, hide, ice, tie, pins, d and
// hard (see plan in build-levels.js), need (how often the careful bot must win), tries, plays and
// sure (for photos: ease off until something works, and say so soon if the picture is too busy;
// last: take what there is).
// step(part) is told how far it is, 0 to 1. Gives back the level, or throws if it cannot be done
function build(pic, o, r, step) {
  const TRIES = o.tries || 2, PLAYS = o.plays || 3, tell = step || (() => {}), size = pic.colours.length;
  let order, grid;
  const setUp = () => {
    grid = o.pins ? E.pin(pic.grid, o.pins) : pic.grid;
    const total = {}, by = {}; grid.forEach(c => { total[c] = (total[c] || 0) + 1; });
    pic.colours.forEach((_, i) => { const t = total[i + 1] || 0; if (!t) return; const k = Math.max(1, Math.round(t / o.cap)); by[i + 1] = Array.from({ length: k }, (_, j) => Math.floor(t * (j + 1) / k) - Math.floor(t * j / k)); });
    order = solve(grid, by, o.slots, r, o.sure ? 2 : 8, o.sure && o.slots === 8);
  };
  setUp();
  // busy pictures, for the 300 levels: five places, then smaller buckets, then a sixth and a seventh place, then no pins
  if (o.sure) { for (const n of [7, 8]) if (!order) { o.slots = n; setUp(); } }
  if (!o.sure) {
    if (!order && o.slots < 5) { o.slots = 5; setUp(); }
    if (!order) { o.cap *= 0.72; setUp(); }
    if (!order) { o.slots = 6; setUp(); }
    if (!order) { o.slots = 7; setUp(); }
    if (!order) { o.pins = 0; setUp(); }
    if (!order && size <= 8) { o.slots = 8; setUp(); }   // a place for every colour cannot jam
  }
  if (!order || (o.sure && o.slots === 8 && !o.last && size > 3)) throw new Error(`${pic.name} could not be solved`);
  tell(0.3);
  let best = null, slow = null;
  for (let round = 0; round < (o.sure ? 5 : 12) && !best; round++) {
    for (let s = 0; s < TRIES; s++) {
      const text = deal(order, o, r), good = [];
      for (let k = 0; k < PLAYS; k++) good.push(play(grid, text, o, true, r));
      const wins = good.filter(x => x.won), win = wins.length / PLAYS;
      tell(0.3 + 0.6 * (round * TRIES + s + 1) / (7 * TRIES));
      if (win < o.need) continue;
      let luck = 0; for (let k = 0; k < 2; k++) luck += play(grid, text, o, false, r).won / 2;
      const secs = wins.reduce((a, x) => a + x.secs, 0) / wins.length;
      const score = win * 0.3 - luck + (o.kind ? 2 * luck : 0) - Math.max(0, secs - 170) / 60;
      const deal1 = { score, text, win, luck, secs, slots: o.slots };
      if (secs > 210 && round < 6) { if (!slow || secs < slow.secs) slow = deal1; continue; }   // too long: keep looking
      if (!best || score > best.score) best = deal1;
    }
    if (!best) { o.mix *= 0.6; o.tie = Math.floor(o.tie * 0.7); o.ice *= 0.7; if (round % 2) o.slots = Math.min(round > 6 ? 8 : 7, o.slots + 1); if (round === 3) o.cols = Math.min(5, o.cols + 1); if (round === 5) o.mix = 0; }
  }
  best = best || slow;
  if (!best && o.sure) {                         // a photo must always work: a place for every colour, nothing in the way
    Object.assign(o, { slots: 8, mix: 0, hide: 0, ice: 0, tie: 0, pins: 0 }); setUp();
    for (let k = 0; k < 4 && order && !(best && best.win); k++) {
      const text = deal(order, o, r), x = play(grid, text, o, true, r);
      best = { text, win: +x.won, luck: 0, secs: x.secs, slots: 8 };
    }
  }
  if (!best) throw new Error(`${pic.name} is too hard`);
  o.slots = best.slots;
  if (o.sure && !best.win && !o.last) throw new Error('too busy');
  let belt = 0;
  for (let k = 0; k < PLAYS && !belt; k++) if (play(grid, best.text, o, true, r, o.slots - 1).won) belt = o.slots - 1;
  return { colours: size, buckets: order.length, win: best.win, luck: best.luck, secs: best.secs,
    level: [o.slots, Math.ceil(best.secs * (1.38 - 0.28 * o.d) / 5) * 5, belt, o.pins, o.hard, best.text] };
}

return { build, play };
});
