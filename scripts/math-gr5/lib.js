// Grade 5 Math Magician generator helpers: the Grade 4 helpers (scripts/math-gr4/lib.js), writing to math-magician/gr5.
// Sims keep the .g4-* classes and window.G4 helpers; the Grade 5 page shell carries the same CSS block.
const path = require('path');
const base = require('../math-gr4/lib.js');
// Grade 5 numbers run to 6 digits: keep "427 315" on one line in the lesson boxes. Only text between tags is touched,
// so SVG attributes such as viewBox="0 0 640 110" are left alone.
const nb = html => html.split(/(<[^>]*>)/).map((p, i) => i % 2 ? p : p.replace(/(\d) (?=\d{3}\b)/g, '$1&nbsp;')).join('');
module.exports = {
  ...base,
  ex: (title, steps) => base.ex(title, steps.map(nb)),
  def: (title, html) => base.def(title, nb(html)),
  tip: html => base.tip(nb(html)),
  writeChapter: (num, CH, TOPICS, OUT) => base.writeChapter(num, CH, TOPICS, OUT, 5),
  OUT_DEFAULT: path.join(__dirname, '..', '..', 'math-magician', 'gr5')
};
