// Checks the Teacher Training quizzes: four different options, a valid answer, no option that depends on its
// position ("both of the above"), and no give-away length (the right answer must not usually be the longest).
// Run: node scripts/check-training-quizzes.js (after changing TRAINING_MODULES in assets/dashboard-teacher.js).
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '../assets/dashboard-teacher.js'), 'utf8');
const from = src.indexOf('const TRAINING_MODULES'), to = src.indexOf('\n};', from) + 3;
const MODULES = vm.runInNewContext(src.slice(from, to).replace('const TRAINING_MODULES =', 'T =') + ';T', {});
const bad = [];
let total = 0, longest = 0;
for (const mod of Object.values(MODULES).flat()) (mod.quiz || []).forEach((q, i) => {
  const at = `${mod.id} question ${i + 1}`, len = q.opts.map(o => o.length), right = len[q.ans];
  total++;
  if (q.opts.length !== 4 || new Set(q.opts).size !== 4) bad.push(at + ': needs four different options');
  if (!(q.ans in q.opts)) bad.push(at + ': the answer is not one of the options');
  if (!q.q || !q.exp) bad.push(at + ': needs a question and an explanation');
  if (q.opts.some(o => /\b(above|below) (are|is)|of the above|of these\b/i.test(o))) bad.push(at + ': options are shuffled, so none may refer to another');
  const others = len.filter((_, j) => j !== q.ans), next = Math.max(...others);
  if (right > next) longest++;
  if (right > next * 1.3 && right - next > 10) bad.push(at + ': the right answer is much longer than the others');
});
if (longest / total > 0.35) bad.push(`the right answer is the longest in ${longest} of ${total} questions (chance is about a quarter)`);
console.log(bad.length ? bad.join('\n') : `${total} questions fine; the right answer is the longest in ${longest}.`);
process.exit(bad.length ? 1 : 0);
