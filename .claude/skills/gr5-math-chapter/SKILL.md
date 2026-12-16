---
name: gr5-math-chapter
description: Build, fix or extend a Grade 5 Math Magician chapter (math-magician/gr5, CAPS 2011 Intermediate Phase) from the bilingual generator in scripts/math-gr5. Use for "do Grade 5 maths Chapter N", changes to a Gr 5 maths lesson, sim, practice question, workbook or answer key.
---

# Grade 5 Math Magician chapter recipe

Grade 5 is built exactly like Grade 4. **Read `.claude/skills/gr4-math-chapter/SKILL.md` first**: its rules on sims, MC answers,
workbook answers, typed answers, `same()`, Afrikaans terms, stickers, diagrams, build, verify and ship all apply.
This file lists only what is different for Grade 5.

## Files

- Source: `scripts/math-gr5/gen_chN.js` + `sims_chN.js`. Output: `math-magician/gr5/chN.js`, `chN.af.js`, `chN.help.js` (never edit by hand).
- **Model chapter: `gen_ch1.js` / `sims_ch1.js`** (5 topics, 40 questions).
- `scripts/math-gr5/lib.js` re-exports the Grade 4 helpers with grade 5 and the gr5 output folder. Its `ex`, `def` and `tip`
  also put a no-break space inside "427 315"-style numbers (text only, never inside tags), so 6-digit numbers do not wrap.
- Sims keep the `.g4-*` classes and `window.G4` helpers; give sim boxes ids `g5-sNNN`. Topic ids `N01…N0k`.
- Shell: `math-magician/gr5/index.html` (copy of gr4 with `GRADE = 5`; help, results, explore and assignments all read `GRADE`).
  The lesson page links to the chapter's Memory Mirror deck. The decks (16, EN + AF) come from `scripts/math-gr5/flashcards.js`:
  if you change a chapter's facts or terms, change its cards there too and run `node scripts/math-gr5/flashcards.js`. The 16-chapter `CHAPTER_MANIFEST` sits at about line 617.
- `scripts/build-math-topic-index.js` and `build-math-catalog.js` already include grade 5. The topic index assumes the chapter
  files are contiguous (ch1…chN), so build chapters in order.

## Curriculum (decided with the user 2026-11-29)

- Official **2011 CAPS Gr 4–6** (`Downloads\CAPS IP  MATHEMATICS GR 4-6 web.pdf`), not the "Final Draft" Grade 4 used.
  Grade 5 extract: `caps-gr5.txt` next to this file (local only, git-ignored). Term blocks: T1 lines 187–1950, T2 1951–3034,
  T3 3035–4133, T4 4134–4873; grep inside the term for your topic. Re-extract with pypdf from PDF pages 127–216 if missing.
- Grade 5 rules from CAPS: **no calculating with decimals** (½ ℓ = 0,5 ℓ only as reading off packaging); fractions are added
  and subtracted with the **same denominator** only (related denominators are Grade 6); multiplication 2-digit × 2-digit (T1),
  3-digit × 2-digit (T2–T3); division 3-digit ÷ 1-digit (T1), 3-digit ÷ 2-digit (T3), 4-digit ÷ 2-digit (T4);
  place value to 6 digits; rounding to 5, 10, 100, 1 000; angles only as right / bigger / smaller than a right angle.

| Ch | Name (EN / AF) | Terms |
|---|---|---|
| 1 | Whole Numbers / Heelgetalle — **built** | T1–T4 |
| 2 | Addition and Subtraction / Optel en Aftrek — **built** | T1–T4 |
| 3 | Multiplication and Division / Vermenigvuldiging en Deling — **built** | T1 |
| 4 | Number Sentences / Getallesinne — **built** | T1–T2 |
| 5 | Time / Tyd — **built** | T1 |
| 6 | 2-D Shapes and Angles / 2D-vorms en Hoeke — **built** | T1–T2 |
| 7 | Length, Mass, Capacity and Temperature / Lengte, Massa, Inhoudsmaat en Temperatuur — **built** | T1–T3 |
| 8 | Common Fractions / Gewone Breuke (fractions of wholes and collections, compare, equivalent, mixed numbers) — **built** | T2–T4 |
| 9 | Adding and Subtracting Fractions / Breuke Optel en Aftrek (same denominator, mixed numbers) — **built** | T2–T4 |
| 10 | Long Multiplication and Division / Lang Vermenigvuldiging en Deling (3×2, 3÷2, 4÷2) — **built** | T2–T4 |
| 11 | Financial Mathematics / Finansiële Wiskunde (added at the user's request to match Grade 4; whole rand and cents) — **built** | — |
| 12 | 3-D Objects and Views / 3D-voorwerpe en Aansigte — **built** | T2–T3 |
| 13 | Symmetry, Transformations and Position / Simmetrie, Transformasies en Posisie — **built** | T2–T4 |
| 14 | Numeric and Geometric Patterns / Getal- en Meetkundige Patrone — **built** | T1–T4 |
| 15 | Perimeter, Area and Volume / Omtrek, Oppervlakte en Volume — **built** | T4 |
| 16 | Data Handling and Probability / Datahantering en Waarskynlikheid — **built** | T1, T3–T4 |

## Lessons learned on Chapter 1

- **Phone-size drawings:** at 375 px a sim's SVG is only about 280 px wide. Draw number lines and diagrams about **400 units
  wide** (not 640) with text of at least 19–24 units, or labels end up 8–10 px. Check `svg.getBoundingClientRect().width`.
- **MC balance:** `spread()` rotates answers, but 2- and 3-option questions never land in slot D. Use 4 options where it is natural.
- On the mobile layout there is no `.topic-item` list: drive the page with `selectTopic(id)` (e.g. `selectTopic(104)`).
- Check help in the browser: a practice question must show the level label (e.g. ROETINE) and a 💡 hint button; a wrong
  answer must show the worked steps. If it shows only "The correct answer is …", the help grade or fingerprint is wrong.
- `same()` steps with words (e.g. "3 HTh, 7 TTh …") leak English into Afrikaans: write both languages.
- Typed questions may carry `alt: ['21h15']` (extra accepted answers, passed to the page as altAnswers). Times type as 15:40 and only match exactly, so give an alt.
- A sim can draw something heavier/lighter (seesaw, bars): check the direction in a screenshot, not just the numbers.
- A sim is serialised with `fn.toString()`, so it cannot call another export. Pass a shared helper in through `L`
  (e.g. `L.geo = S.geo` in Ch 6), since functions at the top level of `L` survive.
- Don't name a local the same as a `data-k` element you still use (Ch 7's `pan` helper shadowed the pan label).
- A balance/seesaw needs a minimum visible tilt (Ch 7 uses 3°), or a 50 g difference looks level.
- `MLLang.setLang()` only takes effect after a reload when testing in `_test.html`.
- Ch 6 has `S.poly(pts, {ra, u})` and `S.angle(deg, rot)` figure helpers; Ch 7 has `S.thermo(t)` and `S.jug(ml, max)`.
- Fractions: `sims_ch8.js` exports `F(a, b)` / `F(w, a, b)` (stacked fraction / mixed number), `bar`, `pie`, `dots`, `nline`;
  Ch 9 reuses them. The answer checker accepts a simpler form (1/3 for 4/12) but not an unsimplified one, so give
  `alt` for those (e.g. `alt: ['1 1/2']` for 1 2/4, `alt: ['8/8']` for 1). Write "Type it like 2 1/4", not "mixed
  number": with "mixed number" in the text a whole-number answer is rejected.
- `sims_ch9.js` `exports.mix` is one mixed-number workspace for both topics (`L.op` '+' make a whole, '−' break a whole).
- **Only top-level functions in `L` survive serialisation.** A function inside a nested object (`L.bad = { est: () => … }`)
  is lost and the sim throws on Check (Ch 10 had this). Use one top-level function with a key argument instead.
- Chapters load asynchronously in `_test.html`: wait for `getTopicById(id)` before calling `selectTopic(id)`.
- Money (Ch 11): write R12,50 with a decimal comma; the checker accepts R83,50 / 83,50 / 83.5 for 'R83,50'.
- Ch 12 helpers: `S.solid(kind)` draws cube/rprism/tprism/cyl/cone/pyr/tpyr/sphere; the 1203 sim folds a net by rolling a
  cube (no hard-coded list of the 11 nets). Ch 13: `S.shapeFig(pts, lines)` and `S.mapFig(cols, rows, marks)`; the 1301 sim
  computes symmetry by reflecting the vertices, so any new shape just needs its points.
- The page shows a "Welcome to Math Magician" pop-up a moment after load in `_test.html`; dismiss it ("Got it") before screenshots.
- All 16 chapters were built by 2026-11-30 (66 topics). Changes now are fixes: edit the gen/sims source, regenerate, re-run
  the build scripts, and keep `data-total` on the hub card (math-magician/index.html) equal to the topic count.
- Cube-stack drawings must keep every back stack at least as tall as the one in front of it, or a stack is hidden (Ch 15).
- Tables with 6+ columns overflow at 375 px with 58–64 px inputs; use about 50 px inputs and 3 px cell padding (Ch 14).
