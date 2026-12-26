/* The puzzles of Picture Robot (pictures.html), Grades 1-3. Checked by scripts/check-pictures.js.
   map: . free   # in the way   > < ^ v the robot   a b c things to fetch   x y sleeping animals: drive up to one and sing
   sol: f forward, b back, l r turn, s sing, 3[…] repeat. tray: the blocks to choose from (R is repeat). max: the most blocks that fit.
   pic: the picture on the map of puzzles, if it is not the first thing.
   start: a program that is already there and has a mistake in it. demo: a hand shows what to tap. */
(function () {
  const W = [
    { id: 'garden', block: ['rock', 'tree'], levels: [
      { map: ['....', '>a..', '....'], a: 'apple', tray: 'f', sol: 'f', demo: 1 },
      { map: ['....', '>..a', '....'], a: 'protea', tray: 'f', sol: 'fff', demo: 1 },
      { map: ['.>..', '....', '.a..'], a: 'sunflower', tray: 'fr', sol: 'rff', demo: 1 },
      { map: ['..a.', '....', '..>.'], a: 'orange', tray: 'flr', sol: 'lff', demo: 1 },
      { map: ['.....', '>.#..', '..a..'], a: 'daisy', tray: 'flr', sol: 'frflf' },
      { map: ['>.a..', '..#..', '#...b'], a: 'butterfly', b: 'bee', tray: 'flr', sol: 'ffffrff' }] },
    { id: 'farm', block: ['rock', 'thorn-tree'], levels: [
      { map: ['.....', 'a..>#', '.....'], a: 'carrot', tray: 'fblr', sol: 'bbb', demo: 1, say: 'back' },
      { map: ['....', '>..x', '....'], x: 'dog', tray: 'fbs', sol: 'ffs', demo: 1 },
      { map: ['>.a..', '.#...', '#.x..'], a: 'bone', x: 'dog', tray: 'fblrs', sol: 'ffrfs' },
      { map: ['>...', '..#a', '....'], a: 'mealie', tray: 'fblr', sol: 'fffrf', start: 'ffrf' },
      { map: ['.....', '...a.', '#....', '.^..#'], a: 'nest-eggs', tray: 'fblr', sol: 'ffrff', start: 'fflff' },
      { map: ['..x...', '#...#.', '>....y', '..#...'], x: 'sheep', y: 'cow', tray: 'fblrs', sol: 'fflfsbrffs' }] },
    { id: 'beach', block: ['rock', 'coconut'], levels: [
      { map: ['......', '>....a', '......'], a: 'fish', tray: 'fR', sol: '5[f]', max: 2, demo: 1, say: 'repeat' },
      { map: ['>....', '##...', '###..', '###.a'], a: 'ice-cream', tray: 'flrR', sol: '4[f]r3[f]', max: 5 },
      { map: ['>.#..', '...#.', '#...#', '.#.a.'], a: 'crab', tray: 'flrR', sol: '3[frfl]', max: 5 },
      { map: ['.xyz.', '>....', '..#..'], x: 'seal', y: 'penguin', z: 'seal', tray: 'flrsR', sol: '3[flsr]', max: 5 },
      { map: ['.>.a.', '..#..', '.c.b.', '#...#'], a: 'kite', b: 'snail-shell', c: 'banana', tray: 'flrR', sol: '3[ffr]', max: 4 },
      { map: ['>.....', '####.a', '......'], a: 'helium-balloon', tray: 'flrR', sol: '5[f]rf', start: '3[f]rf', max: 4 }] },
    { id: 'space', block: ['asteroid', 'asteroid'], levels: [
      { map: ['>.#.', '#.#a', '#...'], a: 'battery', tray: 'fblr', sol: 'frfflfflf' },
      { map: ['>.....', '####..', '###.#.', '##..#x'], x: 'astronaut', tray: 'flrsR', sol: '5[f]r2[f]s', max: 6 },
      { map: ['>.#...', '#..#..', '.#..#.', '..#..a'], a: 'rocket', tray: 'flrR', sol: '3[frfl]2[f]', max: 7 },
      { map: ['..x..', '.....', 'w.>.y', '.....', '..z..'], x: 'astronaut', y: 'mars-rover', z: 'astronaut', w: 'mars-rover', tray: 'fblrsR', sol: '4[fsbr]', max: 5, pic: 'mars-rover' },
      { map: ['.....', '.>.a.', '..#..', '.c.b.'], a: 'full-moon', b: 'earth', c: 'saturn', tray: 'flrR', sol: '3[ffr]', start: '3[ffl]', max: 4 },
      { map: ['>..a', 'x##.', '.##.', 'c..b'], a: 'battery', b: 'rocket', c: 'saturn', x: 'astronaut', tray: 'fblrsR', sol: '3[fffr]fs', max: 7, pic: 'saturn' }] }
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
      else if (/[abc]/.test(c)) s.things[k] = l[c];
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
