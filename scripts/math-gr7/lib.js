// Grade 7 Math Magician generator helpers: the Grade 6 ones, writing to math-magician/gr7, plus ms() for compact bilingual sims.
const path = require('path');
const g6 = require('../math-gr6/lib.js');
const topic = t => { const r = g6.topic(t), b = r.body; r.body = lang => b(lang).split('g6-s' + t.id).join('g7-s' + t.id); return r; };
/* ms(fns, en, af): L for both languages. fns = the shared functions (gen, show, err, ok and helpers); en / af = { ask, t: [strings] }.
   L.f(i, a, b, …) gives string i with {0}, {1} … filled in. */
const f = function (i) { const a = arguments; return this.t[i].replace(/\{(\d)\}/g, (_, n) => a[+n + 1]); };
const ms = (fns, en, af) => { if (en.t.length !== af.t.length) throw new Error('ms: EN and AF have different numbers of strings: ' + en.t[0]); return { en: { f, ...fns, ...en }, af: { f, ...fns, ...af } }; };
const st = () => '<div data-k="st"></div>';
module.exports = { ...g6, topic, ms, st, OUT_DEFAULT: path.join(__dirname, '..', '..', 'math-magician', 'gr7'),
  writeChapter: (n, CH, T) => require('../math-gr4/lib.js').writeChapter(n, CH, T, module.exports.OUT_DEFAULT, 7) };
