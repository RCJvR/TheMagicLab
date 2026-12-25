// Browser tab icons, one per subject tool: the symbol the site shows for that
// tool (Lucide) in its own colour, on the logo's black tile.
//
//   node scripts/build-subject-icons.js
//
// Writes assets/subjects/<id>.svg. Pages link theirs with
//   <link rel="icon" type="image/svg+xml" href="/assets/subjects/<id>.svg">
// The colours are --t-* in assets/magic-lab.css. The Math Magician home screen
// PNGs beside them are screenshots of math-magician.svg with square corners.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const lucide = require(path.join(ROOT, 'assets/vendor/lucide-1.56.0.min.js'));
const ICONS = {
  'code-conjurer': ['Wand2', '#9b6bff'],
  'ai-oracle': ['Sparkles', '#7a7dff'],
  'java-genie': ['Code2', '#5b93ff'],
  'computer-codex': ['BookOpen', '#35a6f0'],
  'web-wizard': ['Globe', '#1fb8dc'],
  'model-mage': ['Hexagon', '#17c4c0'],
  'model-mage-cad': ['Box', '#17c4c0'],
  'model-mage-circuits': ['CircuitBoard', '#17c4c0'],
  'science-sage': ['Microscope', '#4acf6b'],
  'math-magician': ['Calculator', '#9ed43c'],
  'spike-spellcaster': ['Bot', '#e8c63a'],
  'tech-tower': ['Wrench', '#eda13c'],
};
// a 24-unit Lucide symbol centred on a 32-unit tile
function svg([name, colour], radius = 7, scale = 0.92) {
  const nodes = (lucide.icons || lucide)[name];
  if (!nodes) throw new Error('No Lucide icon called ' + name);
  const shapes = nodes.map(([tag, a]) =>
    `<${tag} ${Object.entries(a).filter(([k]) => k !== 'key').map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
  const at = 16 - 12 * scale;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32"${radius ? ` rx="${radius}"` : ''} fill="#0b0c0b"/>` +
    `<g transform="translate(${at.toFixed(2)} ${at.toFixed(2)}) scale(${scale})" fill="none" stroke="${colour}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${shapes}</g></svg>\n`;
}
module.exports = { ICONS, svg };
if (require.main === module) {
  const dir = path.join(ROOT, 'assets/subjects');
  fs.mkdirSync(dir, { recursive: true });
  for (const [id, icon] of Object.entries(ICONS)) fs.writeFileSync(path.join(dir, id + '.svg'), svg(icon));
}
