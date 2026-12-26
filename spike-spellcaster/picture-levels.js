/* The puzzles of Picture Robot (pictures.html), Grades 1-3. Checked by scripts/check-pictures.js.
   map: . free   # in the way   > < ^ v the robot   a b c d things to fetch   w x y z sleeping animals: drive up to one and sing
   id: never changes and is never used again: the browser keeps the ids of the puzzles that are done. A new puzzle gets the next free number.
   sol: f forward, b back, l r turn, s sing, 3[…] repeat. tray: the blocks to choose from (R is repeat). max: the most blocks that fit.
   pic: the picture on the map of puzzles, if it is not the first thing.
   start: a program that is already there and has a mistake in it. demo: a hand shows what to tap. */
(function () {
  const W = [
    { id: 'garden', block: ['rock', 'tree'], levels: [
      { id: 0, map: ['....', '>a..', '....'], a: 'apple', tray: 'f', sol: 'f', demo: 1 },
      { id: 1, map: ['....', '>..a', '....'], a: 'protea', tray: 'f', sol: 'fff', demo: 1 },
      { id: 2, map: ['.>..', '....', '.a..'], a: 'sunflower', tray: 'fr', sol: 'rff', demo: 1 },
      { id: 3, map: ['..a.', '....', '..>.'], a: 'orange', tray: 'flr', sol: 'lff', demo: 1 },
      { id: 24, map: ['>...#', '...#.', '..a#.', '....#'], a: 'tomato', tray: 'flr', sol: 'ffrff' },
      { id: 25, map: ['#....', '#.#..', '.a...', '.#..^'], a: 'pea-pod', tray: 'flr', sol: 'flfff' },
      { id: 4, map: ['.....', '>.#..', '..a..'], a: 'daisy', tray: 'flr', sol: 'frflf' },
      { id: 26, map: ['#....', '..>.#', '.....', '#..#a'], a: 'caterpillar', tray: 'flr', sol: 'frflfrf' },
      { id: 5, map: ['>.a..', '..#..', '#...b'], a: 'butterfly', b: 'bee', tray: 'flr', sol: 'ffffrff' },
      { id: 27, map: ['a....', '..b.#', '>..#.', '.#..#'], a: 'snail', b: 'protea', tray: 'flr', sol: 'lffrffrf' }] },
    { id: 'farm', block: ['rock', 'thorn-tree'], levels: [
      { id: 6, map: ['.....', 'a..>#', '.....'], a: 'carrot', tray: 'fblr', sol: 'bbb', demo: 1, say: 'back' },
      { id: 7, map: ['....', '>..x', '....'], x: 'dog', tray: 'fbs', sol: 'ffs', demo: 1 },
      { id: 28, map: ['#.#..', 'v..x.', '#.#..'], x: 'chicken', tray: 'flrs', sol: 'lffs' },
      { id: 8, map: ['>.a..', '.#...', '#.x..'], a: 'bone', x: 'dog', tray: 'fblrs', sol: 'ffrfs' },
      { id: 29, map: ['#..>#', '....#', '.a...', '..#..'], a: 'milk', tray: 'fblr', sol: 'bbrff' },
      { id: 9, map: ['>...', '..#a', '....'], a: 'mealie', tray: 'fblr', sol: 'fffrf', start: 'ffrf' },
      { id: 30, map: ['#>..x', '..#..', '....#', '...y#'], x: 'horse', y: 'sheep', tray: 'fblrs', sol: 'ffsrffs' },
      { id: 10, map: ['.....', '...a.', '#....', '.^..#'], a: 'nest-eggs', tray: 'fblr', sol: 'ffrff', start: 'fflff' },
      { id: 31, map: ['....#', '..#.a', '.#.#.', '.x.<.'], a: 'cheese', x: 'cow', tray: 'fblrs', sol: 'fsbbrff' },
      { id: 11, map: ['..x...', '#...#.', '>....y', '..#...'], x: 'sheep', y: 'cow', tray: 'fblrs', sol: 'fflfsbrffs' }] },
    { id: 'bush', block: ['thorn-tree', 'aloe'], levels: [
      { id: 32, map: ['>...#', '....#', '.....', '.#x.#'], x: 'lion', tray: 'flrs', sol: 'ffrffs' },
      { id: 33, map: ['...#.', '#...a', '...#.', '.>.#.'], a: 'feather', tray: 'flr', sol: 'flffrff' },
      { id: 34, map: ['....#', '.>.#.', '#..#.', '....x'], x: 'zebra', tray: 'fblrs', sol: 'rfflffs' },
      { id: 35, map: ['......', '#.>..a', '#...#.', '.#..b.'], a: 'nest-eggs', b: 'feather', tray: 'fblr', sol: 'fffrffrf' },
      { id: 36, map: ['.#...x', '..#...', '.>...#', '.....#'], x: 'giraffe', tray: 'fblrs', sol: 'fflffrfs', start: 'ffrffrfs' },
      { id: 37, map: ['.>x...', '...#.#', '#...y.', '....#.'], x: 'elephant', y: 'rhino', tray: 'fblrs', sol: 'srfflffs' },
      { id: 38, map: ['#....#', '..a.>#', '....#.', '....b.'], a: 'bone', b: 'feather', tray: 'fblr', sol: 'bbrfflff' },
      { id: 39, map: ['.#....', '>..#..', '.#....', '...#a.'], a: 'honeycomb', tray: 'fblr', sol: 'ffrflffrf' },
      { id: 40, map: ['.#....', '>.#.#.', '.....#', '....x.'], x: 'hippo', tray: 'fblrs', sol: 'frfflffs', start: 'frfflfs' },
      { id: 41, map: ['.#....', '#.#>.x', '......', '#z....', '....y.'], x: 'meerkat', y: 'leopard', z: 'springbok', tray: 'fblrs', sol: 'fsrffsrffs' }] },
    { id: 'beach', block: ['rock', 'coconut'], levels: [
      { id: 12, map: ['......', '>....a', '......'], a: 'fish', tray: 'fR', sol: '5[f]', max: 2, demo: 1, say: 'repeat' },
      { id: 42, map: ['#..a.', '.....', '.#..#', '#....', '...<.'], a: 'sweets', tray: 'flrR', sol: 'r4[f]', max: 3 },
      { id: 43, map: ['.#...#', '>....x', '.#.#..'], x: 'dolphin', tray: 'fsR', sol: '4[f]s', max: 3 },
      { id: 44, map: ['#...', '.>a#', '#cb#'], a: 'snail-shell', b: 'fish', c: 'crab', tray: 'flrR', sol: '3[fr]', max: 3 },
      { id: 13, map: ['>....', '##...', '###..', '###.a'], a: 'ice-cream', tray: 'flrR', sol: '4[f]r3[f]', max: 5 },
      { id: 45, map: ['.>..a', '.#.#.', '.#...', '#...b', '.....'], a: 'cool-drink', b: 'ice-cream', tray: 'flrR', sol: '2[fffr]', max: 5 },
      { id: 16, map: ['.>.a.', '..#..', '.c.b.', '#...#'], a: 'kite', b: 'snail-shell', c: 'banana', tray: 'flrR', sol: '3[ffr]', max: 4 },
      { id: 14, map: ['>.#..', '...#.', '#...#', '.#.a.'], a: 'crab', tray: 'flrR', sol: '3[frfl]', max: 5 },
      { id: 17, map: ['>.....', '####.a', '......'], a: 'helium-balloon', tray: 'flrR', sol: '5[f]rf', start: '3[f]rf', max: 4 },
      { id: 15, map: ['.xyz.', '>....', '..#..'], x: 'seal', y: 'penguin', z: 'seal', tray: 'flrsR', sol: '3[flsr]', max: 5 }] },
    { id: 'town', block: ['house', 'truck'], levels: [
      { id: 46, map: ['...#.#', '#...#.', 'a....>'], a: 'pizza', tray: 'fbR', sol: '5[b]', max: 2 },
      { id: 47, map: ['c.b..', '#...#', '>.a.#', '...#.'], a: 'toy-car', b: 'drum', c: 'bell', tray: 'flrR', sol: '3[ffl]', max: 4 },
      { id: 52, map: ['>.....', '...#..', '....a#', '#....#'], a: 'bread-loaf', tray: 'flrR', sol: '4[f]rff', start: '3[f]rff', max: 5 },
      { id: 51, map: ['#..#.', '#>...', '#.xyz'], x: 'baby', y: 'budgie', z: 'mouse', tray: 'flrsR', sol: '3[frsl]', max: 5 },
      { id: 48, map: ['....<#', '......', '....#.', '..#...', 'a..#..'], a: 'bicycle', tray: 'flrR', sol: '4[f]l4[f]', max: 5 },
      { id: 53, map: ['.#...', '.>..x', '#....', '.#...', '#..y.'], x: 'dog', y: 'baby', tray: 'flrsR', sol: '2[ffsr]', max: 5 },
      { id: 55, map: ['...d.', '#.c>a', '#..b.', '#....', '....#'], a: 'sweets', b: 'drum', c: 'toy-car', d: 'bell', tray: 'fblrR', sol: '4[fbr]', max: 4 },
      { id: 54, map: ['#..x.', '#...#', '#....', '.....', '>....'], x: 'budgie', tray: 'flrsR', sol: '3[f]l3[f]s', max: 6 },
      { id: 50, map: ['>...#', '..#..', '...#.', '.#.a.', '.....'], a: 'guitar', tray: 'flrR', sol: '3[rflf]', max: 5 },
      { id: 49, map: ['.#.#b.', '..a...', '>...#.', '..#...'], a: 'juice-box', b: 'birthday-cake', tray: 'flrR', sol: '2[fflfr]', max: 6 }] },
    { id: 'space', block: ['asteroid', 'asteroid'], levels: [
      { id: 18, map: ['>.#.', '#.#a', '#...'], a: 'battery', tray: 'fblr', sol: 'frfflfflf' },
      { id: 19, map: ['>.....', '####..', '###.#.', '##..#x'], x: 'astronaut', tray: 'flrsR', sol: '5[f]r2[f]s', max: 6 },
      { id: 22, map: ['.....', '.>.a.', '..#..', '.c.b.'], a: 'full-moon', b: 'earth', c: 'saturn', tray: 'flrR', sol: '3[ffr]', start: '3[ffl]', max: 4 },
      { id: 21, map: ['..x..', '.....', 'w.>.y', '.....', '..z..'], x: 'astronaut', y: 'mars-rover', z: 'astronaut', w: 'mars-rover', tray: 'fblrsR', sol: '4[fsbr]', max: 5, pic: 'mars-rover' },
      { id: 57, map: ['..#..', '.....', 'c#a.>', '.#...', '..b.#'], a: 'battery', b: 'sun', c: 'saturn', tray: 'fblrR', sol: 'bb3[rff]', max: 6, pic: 'sun' },
      { id: 56, map: ['>..a#', '#.#..', '.#...', '.b...'], a: 'space-telescope', b: 'rocket', tray: 'flrR', sol: '3[f]r3[f]r2[f]', max: 8 },
      { id: 20, map: ['>.#...', '#..#..', '.#..#.', '..#..a'], a: 'rocket', tray: 'flrR', sol: '3[frfl]2[f]', max: 7 },
      { id: 59, map: ['...#.b', '.#a..#', '>.....', '.....#'], a: 'full-moon', b: 'earth', tray: 'flrR', sol: '2[fflfr]f', start: '2[fflfl]f', max: 7, pic: 'earth' },
      { id: 23, map: ['>..a', 'x##.', '.##.', 'c..b'], a: 'battery', b: 'rocket', c: 'saturn', x: 'astronaut', tray: 'fblrsR', sol: '3[fffr]fs', max: 7, pic: 'saturn' },
      { id: 58, map: ['>..#.#', '..a..#', '..#..x', '......'], a: 'moon-lander', x: 'astronaut', tray: 'flrsR', sol: '2[ffrfl]s', max: 7 }] }
  ];
  const LEVELS = W.flatMap(w => w.levels.map(l => Object.assign(l, { world: w.id, block: w.block })));

  // 'ff3[fl]' → [{t:'f'},{t:'f'},{t:'R',n:3,b:[{t:'f'},{t:'l'}]}]
  function parse(s) {
    const top = []; let into = top;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === ']') into = top;
      else if (/\d/.test(s[i])) { const r = { t: 'R', n: +s[i], b: [] }; top.push(r); into = r.b; i++; }
      else into.push({ t: s[i] });
    }
    return top;
  }
  const count = p => p.reduce((n, b) => n + 1 + (b.b ? count(b.b) : 0), 0);

  // The rules, without any pictures: the same for the page and for the checker
  const DIR = { '^': 0, '>': 1, 'v': 2, '<': 3 }, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  function setUp(l) {
    const s = { cols: l.map[0].length, rows: l.map.length, wall: {}, things: {}, asleep: {}, awake: {} };
    l.map.forEach((row, y) => [...row].forEach((c, x) => {
      const k = x + ',' + y;
      if (c in DIR) Object.assign(s, { x, y, d: DIR[c] });
      else if (c === '#' || c === '%') s.wall[k] = c === '#' ? 1 : 2; // % is a tree on the learner's own mat
      else if (/[a-d]/.test(c)) s.things[k] = l[c];
      else if (/[wxyz]/.test(c)) s.asleep[k] = l[c];
    }));
    return s;
  }
  // Does one block. Answers what happened: { bump }, { got: 'x,y' }, { woke: 'x,y' } or {}
  function step(s, t) {
    if (t === 'l' || t === 'r') { s.d = (s.d + (t === 'r' ? 1 : 3)) % 4; return {}; }
    if (t === 'f' || t === 'b') {
      const m = t === 'f' ? 1 : -1, x = s.x + DX[s.d] * m, y = s.y + DY[s.d] * m, k = x + ',' + y;
      if (x < 0 || y < 0 || x >= s.cols || y >= s.rows || s.wall[k] || s.asleep[k] || s.awake[k]) return { bump: [DX[s.d] * m, DY[s.d] * m] };
      s.x = x; s.y = y;
      if (s.things[k]) { delete s.things[k]; return { got: k }; }
      return {};
    }
    if (t === 's') { const k = (s.x + DX[s.d]) + ',' + (s.y + DY[s.d]); if (s.asleep[k]) { s.awake[k] = s.asleep[k]; delete s.asleep[k]; return { woke: k }; } }
    return {};
  }
  const won = s => !Object.keys(s.things).length && !Object.keys(s.asleep).length;

  const API = { WORLDS: W, LEVELS, parse, count, setUp, step, won };
  if (typeof module !== 'undefined') module.exports = API; else window.PictureLevels = API;
})();
