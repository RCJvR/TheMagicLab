#!/usr/bin/env node
/* Writes assets/building/maths.js: the maths rooms of the Grade 7–9 building, one floor part per chapter and one room per topic.
   Chapter and topic names come from math-magician/gr7–9. The strand (wall colour) and the five things on each chapter's bench are written here;
   the exhibits are in assets/building/exhibits-maths-7.js, -8.js and -9.js.
   Run: node scripts/build-maths-rooms.js (after adding or renaming a chapter or topic). It also checks that every topic has its exhibit. */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
// grade → chapter → [strand, bench]. Strands: num numbers, alg patterns and algebra, geo space and shape, mea measurement, dat data and chance.
const BENCH = {
  7: {
    1: ['num', 'abacus bus muffin-tray birthday-cake honeycomb'], 2: ['num', 'honeycomb frog muffin-tray sweets bell'], 3: ['num', 'coins paint toy-car percent-tag calendar'], 4: ['num', 'bacterium virus solid-shapes honeycomb seedling'],
    5: ['geo', 'protractor compass alarm scissors kite'], 6: ['geo', 'kite window stop-sign solid-shapes butterfly'], 7: ['num', 'pizza measuring-jug chocolate orange shared-biscuits'], 8: ['num', 'percent-tag cotton-tshirt coins leather-shoe bar-graph'],
    9: ['num', 'tape-measure stopwatch thermometer coins cotton-tshirt'], 10: ['alg', 'wind-up-robot pipe light-switch calendar robot'], 11: ['mea', 'vegetable-garden tape-measure window soccer-child paint'], 12: ['mea', 'solid-shapes juice-box measuring-jug sugar-bowl paint'],
    13: ['alg', 'bead-pattern honeycomb spider-web leg-rattles firewood'], 14: ['alg', 'balance-scale wind-up-robot sweets coins muffin-tray'], 15: ['alg', 'toy-car bicycle thermometer water-tap rocket'], 16: ['geo', 'butterfly window kite snail propeller-plane'],
    17: ['geo', 'solid-shapes soccer glass-jar juice-box sa-flag'], 18: ['num', 'thermometer ice-cream octopus bird coins'], 19: ['alg', 'thermometer robot balance-scale bead-pattern ice-cubes'], 20: ['dat', 'bar-graph magnifying-glass school pizza speech-bubbles'], 21: ['dat', 'spinner sweets coins soccer sun']
  },
  8: {
    1: ['num', 'abacus coins percent-tag paint toy-car'], 2: ['num', 'thermometer octopus ice-cubes coins balloon'], 3: ['num', 'saturn bacterium solid-shapes telescope honeycomb'], 4: ['alg', 'bead-pattern honeycomb firewood spinner snail-shell'], 5: ['alg', 'wind-up-robot robot light-switch coins calendar'],
    6: ['alg', 'apple banana solid-shapes balance-scale muffin-tray'], 7: ['alg', 'balance-scale scales robot sweets coins'], 8: ['geo', 'compass protractor drawing-pin window kite'], 9: ['geo', 'protractor kite window alarm guitar'], 10: ['geo', 'kite window solid-shapes butterfly biscuit'],
    11: ['num', 'pizza orange chocolate percent-tag measuring-jug'], 12: ['num', 'tape-measure stopwatch coins thermometer scales'], 13: ['mea', 'house tape-measure tv kite pole-transformer'], 14: ['mea', 'vegetable-garden tape-measure coins window bicycle'], 15: ['mea', 'juice-box solid-shapes measuring-jug paint cement-bag'],
    16: ['dat', 'bar-graph magnifying-glass pizza thermometer teens'], 17: ['dat', 'spinner coins sweets soccer-child sun'], 18: ['geo', 'butterfly window kite snail propeller-plane'], 19: ['geo', 'solid-shapes juice-box soccer glass-jar ice-cream'], 20: ['alg', 'thermometer walking-child water-tap toy-car sun']
  },
  9: {
    1: ['num', 'abacus paint coins toy-car calendar'], 2: ['num', 'thermometer cliff ice-cubes coins octopus'], 3: ['num', 'pizza percent-tag chocolate measuring-jug orange'], 4: ['num', 'sun saturn virus bacterium telescope'], 5: ['alg', 'bead-pattern honeycomb firewood bacterium snail-shell'], 6: ['alg', 'wind-up-robot robot rocket soccer-child light-switch'],
    7: ['alg', 'apple banana balance-scale muffin-tray solid-shapes'], 8: ['alg', 'solid-shapes chocolate muffin-tray balance-scale window'], 9: ['alg', 'balance-scale scales birthday-cake child coins'], 10: ['geo', 'compass protractor drawing-pin kite window'], 11: ['geo', 'kite honeycomb thorn-tree window butterfly'], 12: ['geo', 'protractor kite window guitar scissors'],
    13: ['mea', 'house tv tape-measure kite lighthouse'], 14: ['mea', 'vegetable-garden tape-measure pizza window bicycle'], 15: ['mea', 'cool-drink solid-shapes measuring-jug water paint'], 16: ['geo', 'butterfly window kite snail propeller-plane'], 17: ['geo', 'solid-shapes soccer cool-drink diamond juice-box'],
    18: ['dat', 'bar-graph magnifying-glass school pizza newspaper'], 19: ['dat', 'spinner coins sweets bicycle sun'], 20: ['alg', 'water-tap thermometer toy-car rocket bar-graph']
  }
};
const SWAP = { bus: 'car', scissors: 'clock', 'stop-sign': 'traffic-light', pipe: 'measuring-jug', 'spider-web': 'spider', soccer: 'soccer-child', bird: 'sparrow', clock: 'stopwatch', newspaper: 'paper', water: 'water-tap' };
const has = n => fs.existsSync(path.join(ROOT, `assets/stickers/${n}@2x.webp`)), sticker = n => { while (!has(n)) { if (!SWAP[n]) throw new Error('No sticker ' + n); n = SWAP[n]; } return n; };
const chapter = (g, f) => { let d; const M = new Proxy({}, { get: () => (...a) => { d = a[a.length - 1]; } }); new Function('MathMagician', 'window', 'document', read(`math-magician/gr${g}/${f}`))(M, {}, {}); return d.topics; };
const rooms = {}, floors = {};
for (const g of [7, 8, 9]) {
  const h = read(`math-magician/gr${g}/index.html`), i = h.indexOf('CHAPTER_MANIFEST = [') + 19, list = new Function('return ' + h.slice(i, h.indexOf('\n];', i) + 2))().filter(c => c.file);
  if (list.map(c => c.num).join() !== Object.keys(BENCH[g]).join()) throw new Error(`Grade ${g}: chapters ${list.map(c => c.num)}, benches ${Object.keys(BENCH[g])}`);
  const curl = s => s.replace(/(^|\s)'n(?=\s)/g, '$1’n').replace(/'/g, '’');
  rooms[g] = list.map(c => { const af = chapter(g, c.fileAf); return chapter(g, c.file).map((t, k) => { if (af[k].id !== t.id) throw new Error(`Grade ${g} topic ${t.id}: the Afrikaans page has ${af[k].id}`); return [String(t.id), curl(t.name), curl(af[k].name), 'mm', t.questions.length]; }); });
  floors[g] = list.map(c => [BENCH[g][c.num][0], curl(c.name), curl(c.nameAf), `Chapter ${c.num}`, `Hoofstuk ${c.num}`, [...new Set(BENCH[g][c.num][1].split(' ').map(sticker))].join(' ')]);
  floors[g].forEach(f => { if (f[5].split(' ').length !== 5) throw new Error(`Grade ${g} ${f[3]}: the bench needs five different things: ${f[5]}`); });
}
const out = o => Object.entries(o).map(([g, a]) => `${g}: [\n${a.map(x => '  ' + JSON.stringify(x)).join(',\n')}\n]`).join(',\n');
fs.writeFileSync(path.join(ROOT, 'assets/building/maths.js'), `/* The Magic Lab — the maths rooms of the Grade 7–9 building. Written by scripts/build-maths-rooms.js: edit that file, not this one.
   Room: [topic, name, name in Afrikaans, 'mm', practice questions], one list per chapter. Floor: [strand, chapter, the same in Afrikaans, number, number in Afrikaans, five things for the bench] */
window.ML_MATHS = {\n${out(rooms)}\n};\nwindow.ML_MATHS_FLOORS = {\n${out(floors)}\n};\n`);
global.window = global; const D = read('assets/building/data.js'); global.document = { addEventListener() {}, dispatchEvent() {} }; global.localStorage = { getItem() { return null; }, setItem() {} };
(0, eval)(D); global.MLRooms = window.MLRooms; ['code-kit', 'maths-kit'].forEach(f => (0, eval)(read(`assets/building/${f}.js`)));
for (const g of [7, 8, 9]) { const f = `assets/building/exhibits-maths-${g}.js`; if (fs.existsSync(path.join(ROOT, f))) (0, eval)(read(f)); const ids = rooms[g].flat().map(x => `m${g}-${x[0]}`), miss = ids.filter(x => !MLRooms.exhibits[x]); console.log(`Grade ${g}: ${floors[g].length} chapters, ${ids.length} topics, ${miss.length} without an exhibit ${miss.slice(0, 12).join(' ')}`); if (miss.length) process.exitCode = 1; }
