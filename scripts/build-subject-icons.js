// Browser tab icons, one per tool: the homepage's own drawing of that tool
// (assets/home/objects.js) in three colours, on a tile in the tool's colour.
//
//   node scripts/build-subject-icons.js
//
// Writes assets/subjects/<id>.svg, with the ids and colours of the list on the
// homepage (index.html: data-id, data-color). Pages link theirs with
//   <link rel="icon" type="image/svg+xml" href="/assets/subjects/<id>.svg">
// `model-mage` is the Circuit Simulator and `model-mage-cad` is 3D Design. The
// Math Magician home screen PNGs beside them are screenshots of
// math-magician.svg with square corners.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const win = {};
new Function('window', read('assets/home/objects.js'))(win);
const TOOLS = [...read('index.html').matchAll(/<li class="li" data-id="([^"]+)" data-color="([^"]+)"/g)].map(m => [m[1], m[2]]);

// The drawing stands on the bottom edge of the tile, as on the homepage.
function svg(id, colour, { radius = 34, size = 160, floor = 180 } = {}) {
  const paint = { '--t1': '#10130f', '--t2': '#fbf6ea', '--t3': colour };
  const art = win.MLObjects.two(id).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/ class="[^"]*"/g, '')
    .replace(/var\((--t[123])\)/g, (_, v) => paint[v]);
  const k = size / 180, x = (180 - size) / 2;
  const clip = radius ? `<clipPath id="t"><rect width="180" height="180" rx="${radius}"/></clipPath>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">${clip}<g${radius ? ' clip-path="url(#t)"' : ''}>` +
    `<path fill="${colour}" d="M0 0H180V180H0Z"/><g transform="translate(${x.toFixed(2)} ${(floor - size).toFixed(2)}) scale(${k.toFixed(4)})">${art}</g></g></svg>\n`;
}
module.exports = { TOOLS, svg };
if (require.main === module) {
  const dir = path.join(ROOT, 'assets/subjects');
  fs.mkdirSync(dir, { recursive: true });
  if (TOOLS.length < 21) throw new Error('Expected at least 21 tools on the homepage, found ' + TOOLS.length);
  for (const [id, colour] of TOOLS) fs.writeFileSync(path.join(dir, id + '.svg'), svg(id, colour));
}
