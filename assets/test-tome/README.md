# Test Tome quiz files

`manifest.json` lists the quizzes; each quiz is one JSON file in this folder.
Adding a file plus a manifest entry is all it takes.

```json
{
  "id": "gr8-example", "title": "Grade 8 Example Test", "grade": 8,
  "subject": "Natural Sciences", "minutes": 45,
  "sections": [
    { "title": "Multiple choice", "intro": "Choose the best answer.",
      "questions": [ ...question objects... ] }
  ]
}
```

Every question can carry `"skill": "knowledge"` (the default) or
`"application"`, and an `"explain"` shown in the review after the test.

| type | fields | marks |
|---|---|---|
| `mcq` | `q`, `options` [..], `answer` (0-based index); options are shuffled per attempt unless `"keepOrder": true` | `marks`, default 1 |
| `tf` | `q` (a statement), `answer` true/false | `marks`, default 1 |
| `match` | `q`, `pairs` [[A, B], ..], optional `extra` [B distractors] | 1 per pair |
| `order` | `q`, `steps` [in the correct order] | 1 per step in its right place |
| `pairs` | `q`, `pairs` [[term, partner], ..] (cards, find the pairs) | 1 per pair |
| `fill` | `q`, `fill` (code with `[[]]` for each blank), `blanks` [answer, or [accepted, …]] | 1 per blank; exact match, spaces ignored, case counts |
| `scenario` | `scenario` (text), `questions` [any of the types above] | the sum of its parts |
| `word` | `q`, `answer` (a word/term, or [accepted, …]); one typing box | `marks`, default 1 |
| `blank` | `q` (instruction), `text` (a sentence with `[[]]` per missing word), `blanks` [answer, or [accepted, …]] | 1 per blank |
| `num` | `q`, `answer` (a number), optional `unit` (shown after the box) and `tol` (allowed error; default 1% of the answer) | `marks`, default 1 |
| `label` | `q`, `svg` (the diagram), `labels` [[tag, accepted, …], ..] | 1 per label |
| `written` | `q`, `points` [memo points]; the learner types a full answer and, after handing in, ticks the memo points they earned | 1 per point (or `marks`) |

`word`, `blank` and `label` answers ignore capitals, accents, extra spaces, hyphens and a
leading article (the, a, an, die, 'n), but the spelling must be right; list every
acceptable form (plurals, synonyms, British/American spelling). Symbols are read as words
(θ = theta, π = pi, Ω = ohm, σ = sigma, × = x, Δ = delta), and ½, x² and θ₂ count as plain digits. `num` accepts a
decimal comma or point and a unit typed after the number. Give each of these an
Afrikaans twin: `answerAf`, `textAf`, `blanksAf`, `labelsAf`, `pointsAf`, `unitAf`.
`written` questions are never queued as revisits, and a paper with written questions
shows a "Mark your written answers" step before the result.

Natural Sciences blueprint (rev 2): 10 multiple choice, 6 one-word terms, 3 missing-word
sentences (6 blanks), up to 5 true/false, matching, steps in order, one calculation
(`num`) plus one written explanation, then scenarios. Minutes = about one per mark.

Mathematics term test blueprint (Grade 7, `scripts/math-gr7/tests.js`): 8 multiple choice, 10 `num`
(14 marks), one `match` and one `order` = 30 marks, 40 minutes. Exact answers need `"tol": 0`, because the
default tolerance is 1%. Topics are the term's chapters (`m1` to `m21`).

Scenario sub-questions count as application unless they say otherwise.
A test file's `"rev"` number goes up when its questions change; an attempt saved
for an older rev starts again instead of mixing old answers with new questions.

Blueprint (rev 2, 50 marks): Java 10 (loops weighted most), HTML & CSS 8 (incl.
the three comment styles), Excel 8 (formulas + charts), computational thinking 8
(pillars + IPO), FreeCAD 8 (DOF; fully/under/over constrained), TinkerCAD 8
(Ohm's law resistor for an LED with a 2 V drop; digital vs analog, PWM in Gr 9).
`match`, `order` and `pairs` may set `marks` to scale their total.
## Afrikaans

Every text field can have an Afrikaans twin with `Af` on the end, in the same
order as the English: `titleAf`, `subjectAf`, `introAf`, `qAf`, `optionsAf`,
`pairsAf`, `extraAf`, `stepsAf`, `scenarioAf`, `explainAf` (and `titleAf` /
`subjectAf` in manifest.json). The EN/AF toggle swaps them in; a field without
a twin stays English. Code, formulas and tags stay as they are. Use a decimal
comma in Afrikaans text (0,03 A), but keep the point inside code (1.65).

A question or a scenario may add `"code"`: a block of program code shown
exactly as written (keep the indentation; use \n for new lines).

## Versions

Entries in manifest.json that share a `"set"` are versions of one paper, each
with a `"version"` letter (A, B, C, D). The list shows the set once; the start
screen lets the learner pick a version, and the results suggest the next one.
Share links point to the set's first version.

## Topics and class results

Every top-level question has a `"topic"` key (scenario sub-questions inherit
it). The teacher's Class results view groups marks by topic. A test names its
own topics with `"topics": {"life": "Life and Living", …}` plus a `topicsAf`
twin; the Natural Sciences papers use life, matter, energy and earth (the four
CAPS strands). Without `"topics"`, the built-in Coding & Robotics names apply
(html, excel, ct, java, freecad, tinkercad). Results reach a teacher through a
class code; see supabase-test-tome-results.sql.

## Practice (learner side)

Everything here is kept in the learner's browser and never changes a mark or
goes to a teacher.

- `"confidence": true` on a paper adds "How sure are you?" ticks under each
  question. Off unless a paper sets it. The result shows sure-but-wrong
  questions first.
- A question can carry `"working": [steps]` and `"workingAf": [steps]`. The
  review shows them under the answer as Working. Calculation questions
  (`"calc": true`) should have them.
- `"whyWrong": {"1": "…"}` and `"whyWrongAf"` (keyed by option index) say why a wrong
  option is tempting. The review shows the reason under an option the learner picked.
- Missed questions come back as revisits (2, then 5, 12 and 30 days after each
  correct practice). Practice runs from the saved copy of each question, so it
  works across tests.
- Topic lessons are listed by topic in `LESSONS` and `NS_LESSONS` in
  test-tome.html. Add a lesson there, with its Afrikaans title.

## Drafts and the answer key

A manifest entry with `"draft": true` is listed only for teacher accounts, and
a learner's link to it falls back to the list. Remove the flag to publish it.
Teachers also get a "Print answer key" button on every test's start screen:
each question with its correct answer, marks, topic, skill and explanation.

## Open tests (no sign-in)

`window.TT_OPEN` at the top of `test-tome.html` lists the tests that work
without signing in, through their own link (`/test-tome?quiz=<id>`). The list
of tests and every other test stay behind the login. The Share button on a
test shows its link as a QR code for a projector.

These JSON files can be opened by anyone who knows their address, gated or
not, so write practice questions here, never a copy of a real exam paper.
