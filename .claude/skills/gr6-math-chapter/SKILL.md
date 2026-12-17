---
name: gr6-math-chapter
description: Build, fix or extend a Grade 6 Math Magician chapter (math-magician/gr6, CAPS 2011 Intermediate Phase) from the bilingual generator in scripts/math-gr6. Use for "do Grade 6 maths Chapter N", changes to a Gr 6 maths lesson, sim, practice question, workbook or answer key.
---

# Grade 6 Math Magician chapter recipe

Built like Grade 5: read `.claude/skills/gr5-math-chapter/SKILL.md` (and the Grade 4 one it names) first. Only the differences are here.

- Source `scripts/math-gr6/gen_chN.js` + `sims_chN.js`; output `math-magician/gr6/chN.js`, `.af.js`, `.help.js`. Model chapter: `gen_ch4.js` / `sims_ch4.js`.
- `lib.js` has a shorter format: `topic({…})` and `Q(en, af, answer, level, [hintEn, hintAf], steps, options?, alt?)`. It adds the sim box
  (id `g6-sNNN`), the Check/New buttons and the out box itself. `btn: 'new'` hides Check. Steps are one string, or `[en, af]` when they hold words.
- **Check the answers:** `node scripts/math-gr6/check.js` works every sum out again (`-k` prints the answer key, `-v` the skipped text).
  The remaining "CHECK" lines are sums with □ or words like "6 tenths"; "ANSWER NOT IN STEPS" lines are for reading by eye.
- After a new chapter: set `file`, `fileAf` and `topics` in `CHAPTER_MANIFEST` (`gr6/index.html`), run `build-math-topic-index.js` and
  `build-math-catalog.js`, and set `data-total` on the Grade 6 hub card. Build chapters in order.
- The page has no Memory Mirror link, because there are no Grade 6 decks yet. Add it back (see gr5) with the decks.
- CAPS text: `caps-gr6.txt` here (local only). Fractions: lines 840–975 and 3332–3376.

| Ch | Topic | Ch | Topic |
|---|---|---|---|
| 1 | Whole Numbers — **built** | 10 | Multiplication, Ratio and Rate — **built** |
| 2 | Number Sentences — **built** | 11 | Long Division — **built** |
| 3 | Addition and Subtraction — **built** | 12 | Decimal Fractions — **built** |
| 4 | Common Fractions — **built** | 13 | 3-D Objects and Views — **built** |
| 5 | Adding and Subtracting Fractions — **built** | 14 | Symmetry, Transformations and Position — **built** |
| 6 | Time — **built** | 15 | Length, Mass, Capacity and Temperature — **built** |
| 7 | 2-D Shapes and Angles — **built** | 16 | Percentages — **built** |
| 8 | Data Handling — **built** | 17 | Financial Mathematics — **built** |
| 9 | Patterns — **built** | 18 | Perimeter, Area, Volume and Probability — **built** |

(List approved by the user 2026-12-17.)

## Lessons learned
- Copying a grade's `index.html`: also change `MMResults.record(5, …)` and the two `r.grade === 4` tests in `_restoreProgress`.
- Practice help loads a moment after the question: wait ~30 ms before testing level and hint.
- Carry digits in `.g4-col` need `font-size:inherit`, or they do not sit above their columns.
- Workbook answers: the key shows `ans` in bold and the note in small print below. Word answers go in `ans` as `[en, af]`; `'—'` promotes the note to the answer.
- `figs.css` inverts lesson SVGs in light mode. The gr6 page exempts any SVG that uses `stroke="currentColor"` or `fill="currentColor"`, so one drawing must use either currentColor or fixed light colours (#fff …), never both.
- Shared figures: Ch 6 `clock`; Ch 7 `fig` (polygon), `ang`, `flower`; Ch 8 `dbar`, `tally`, `picto`, `pie`; Ch 9 `flow`, `sticks`. `adapt()` in `sims_ch9.js` reuses a Grade 5 sim and throws if its source text changed.
- Time zones use standard time (no daylight saving). Angles: no degrees on screen.
- Number boxes inside tables need about 52 px and `padding:8px 3px` for 3 digits. The `alarm` sticker is a siren, not a clock.
- `MMAnswer.matches(answer, question)` takes the question object.
- Ch 11 `ld(N, d, rem)` draws a whole long division from the numbers. Ch 12 keeps decimals as whole hundredths: `S.d` (to text with a comma), `S.rd` (read typed), `S.dline` (number line).
- Ch 13 `solid(kind)` and `net(kind)` work from real corners (hidden edges computed): cube, box, pr3/5/6, py3–6, cyl, cone, sphere. `stack(H)` / `views(H)` / `vgrid`: H[a][b], a = left to right, b = front to back; heights must not drop towards the back or rise to the right.
- Ch 14 `shapeFig`, `mapFig`, `cellFig`, `frieze(moves)`, `gfig`; the generator computes lines of symmetry and stops if an answer is wrong.
- If a sim's text names a colour ("the orange shape"), draw it with `currentColor` lines: fixed light lines trigger the light-mode filter and orange turns brown.
- **All 18 chapters are built (77 topics).** Changes now are fixes: edit gen/sims, regenerate, run the two build scripts, keep the Grade 6 `data-total` on the hub card equal to the topic count.
- Ch 15-18 share one sim engine, `multi` in `sims_ch15.js`: `L.gen(rnd)` returns the data with `w` = the right answers in hundredths, `L.show` draws, `L.err(i, d, L)` explains box i. `inp` makes a typed row, `sel` (sims_ch17) a choice row. Use it for any new "read / work out" sim.
- Figures: `ruler`, `dial`, `jug`, `therm` (Ch 15), `pbar`, `ppie` (Ch 16), `slip` (Ch 17, till slip), `pfig` (polygon with side labels), `box`, `oval`, `spin` (Ch 18).
- The sticker `scales` is a reptile's scales, not a weighing scale. Arrows do not show in the small-capitals box titles.
- Flashcards: `scripts/math-gr6/flashcards.js` (18 decks, 197 cards, EN + AF) writes the Memory Mirror file and manifest entry, and recalculates every sum on a card. If a chapter's facts or terms change, change its cards too and run it.
