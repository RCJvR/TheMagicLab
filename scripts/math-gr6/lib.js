// Grade 6 Math Magician generator helpers: the Grade 4/5 helpers, writing to math-magician/gr6, plus a compact source format.
//   topic({...})  one topic: lesson parts, sim, questions and workbook, each bilingual as [en, af] pairs
//   Q(...)        one practice question; wb rows keep every answer next to its question part
const path = require('path');
const base = require('../math-gr4/lib.js');
const nbsp = s => s.split(/(<[^>]*>)/).map((p, i) => i % 2 ? p : p.replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ')).join('');
const two = x => Array.isArray(x) ? x : [x, x];

/* Q(en, af, answer, level, [hintEn, hintAf], steps, options?, alt?)
   steps: 'pure arithmetic' (both languages) or [en, af]. options: ['a','b'] (both languages) or [[en…],[af…]].
   With options, answer is the index of the right one. */
const Q = (en, af, a, lv, h, s, o, alt) => ({
  en: nbsp(en), af: nbsp(af), a, lv, h: h.map(nbsp), s: two(s).map(x => [nbsp(x)]),
  ...(o ? { o: (Array.isArray(o[0]) ? o : [o, o]).map(x => x.map(nbsp)) } : {}), // 2,5 kg may also be typed as 2.5 kg
  ...(alt ? { alt: alt.flatMap(x => /\d,\d.*[a-zA-Zℓ°]/.test(x) ? [x, x.replace(',', '.')] : [x]) } : {})
});

/* topic: { id, name, full, sticker, intro, def:[title, html], ex:[title, steps], title, how, mk(lang), L:{en,af}, fn, btn, tip, qs, wb } */
function topic(t) {
  return {
    id: t.id, name: { en: t.name[0], af: t.name[1] }, full: { en: t.full[0], af: t.full[1] },
    body: lang => {
      const i = lang === 'en' ? 0 : 1, W = base.W[lang];
      const btns = `<div class="g4-row">${t.btn === 'new' ? '' : `<button class="g4-btn" data-k="check">${W.check}</button>`}<button class="g4-btn ghost" data-k="new">${W.newQ}</button></div>`;
      const m = `<h4>🎮 ${t.title[i]}</h4><p class="how">${t.how[i]}</p>${t.mk(lang)}${btns}<div class="g4-out" data-k="out" aria-live="polite"></div>`;
      return base.hero(t.sticker, t.intro[i]) + t.def.map(d => base.def(d[i][0], nbsp(d[i][1]))).join('') +
        t.ex.map(e => base.ex(e[i][0], e[i][1].map(nbsp))).join('') + base.sim('g6-s' + t.id, t.fn, t.L[lang], m) + base.tip(nbsp(t.tip[i]));
    },
    qs: t.qs,
    wb: {
      en: t.wb.map(w => ({ t: nbsp(w[0]), p: w[2].map(p => nbsp(p[0])), m: w[2].map(p => p[2]) })),
      af: t.wb.map(w => ({ t: nbsp(w[1]), p: w[2].map(p => nbsp(p[1] === null ? p[0] : p[1])), m: w[2].map(p => p[2]) })),
      // An answer may be [en, af]. '—' means: there is no short answer, so the note itself becomes the answer.
      ans: t.wb.flatMap(w => w[2].map(p => { const n = [nbsp(p[4] || ''), nbsp(p[5] === undefined ? p[4] || '' : p[5])]; return p[3] === '—' ? [n, '', ''] : [Array.isArray(p[3]) ? p[3].map(nbsp) : p[3], ...n]; }))
    }
  };
}
module.exports = { ...base, nbsp, Q, topic, writeChapter: (n, CH, T, OUT) => base.writeChapter(n, CH, T, OUT || module.exports.OUT_DEFAULT, 6),
  OUT_DEFAULT: path.join(__dirname, '..', '..', 'math-magician', 'gr6') };
