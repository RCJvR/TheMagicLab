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
/* fx(topic source): every 3/4 or 2 1/3 in the visible text becomes a stacked fraction. Typed answers stay 3/4. Drawings are left alone. */
const { F } = require('../math-gr5/sims_ch8.js');
const fs1 = s => s.split(/(<svg[\s\S]*?<\/svg>|<[^>]*>)/).map((p, i) => i % 2 ? p : p.replace(/(?:(\d+) )?(\d+)\/(\d+)(?!\d|\/)/g, (_, w, a, b) => w ? F(w, a, b) : F(a, b))).join('');
const deep = x => typeof x === 'string' ? fs1(x) : Array.isArray(x) ? x.map(deep) : x;
module.exports.F = F;
module.exports.fx = t => ({ ...t, intro: deep(t.intro), def: deep(t.def), ex: deep(t.ex), how: deep(t.how), tip: deep(t.tip), wb: deep(t.wb), qs: t.qs.map(q => ({ ...q, en: fs1(q.en), af: fs1(q.af), h: deep(q.h), s: deep(q.s), ...(q.o ? { o: deep(q.o) } : {}) })) });
