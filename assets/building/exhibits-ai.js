/* The Magic Lab — the working exhibits in the nine AI rooms (AI Oracle, Grades 8 and 9). Same form as exhibits-code-7.js: at(v) gives [picture, caption].
   Needs data.js and code-kit.js. The lessons are in English only. Grades 10 to 12 see the poster drawings instead: 'ai:0' to 'ai:8' in assets/posters/drawings.js. */
(function () {
'use strict';
const { c, p, l, st, step, INK, CREAM, SUN, RED, BLUE, GREEN } = MLRooms.kit, { t, tx, r, rr, arrow, wide, para, phone, tick, cross, bulb, page, lines } = MLRooms.kit.code;
const room = (file, bg, on, at) => { MLRooms.exhibits[file] = { bg, on, at }; }, DIM = '#5b6678';
const star = (x, y, R, f) => p('M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .44 : R; return (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); }).join('L') + 'Z', f);
const say = (x, y, w, h, s, f, left, z = 17) => rr(x, y, w, h, f, 9) + (left ? p(`M${x + 14} ${y + h - 1}v14l16 -14Z`, f) : p(`M${x + w - 14} ${y + h - 1}v14l-16 -14Z`, f)) + para(s, x + 12, y + 8 + z * .85, w - 20, z, INK, null, 1.2);

/* ── How AI works ── */
room('what-is-ai', '#2a2350', 'robot dog eyes-front paper microphone', v => {
  const i = step(v, 4), F = ['#5b4aa8', '#2f7f9c', '#2f8f63', '#d9861c'], R = [143, 111, 79, 47], N = ['artificial intelligence', 'machine learning', 'deep learning', ''];
  return [R.map((q, k) => c(170, 293 - q, q, F[k], k === i ? CREAM : '#ffffff40', k === i ? 6 : 2) + (N[k] ? t(170, 293 - 2 * q + [52, 49, 46][k], N[k], [18, 18, 17][k], k === i ? SUN : '#fff') : t(170, 243, 'generative', 17.5, k === i ? INK : '#fff') + t(170, 262, 'AI', 17.5, k === i ? INK : '#fff'))).join(''),
    ['Artificial intelligence is the whole family: every machine that appears intelligent.', 'Machine learning is the part that learns from data. Nobody writes its rules by hand.', 'Deep learning is machine learning with neural networks that have many layers.', 'Generative AI is deep learning that creates something new: text, images, code or audio.'][i]];
});
room('neural-networks', '#1d3548', 'light-switch battery bulb copper-wire scales', v => {
  const w = Math.round(-10 + v * 20) / 10, s = 5 * w + 2.5, o = Math.max(0, s), n = x => x.toFixed(1).replace('-', '−'), wire = (y, k) => l(70, y, 172, 150, 4 + Math.abs(k) * 13, k < 0 ? RED : k > 0 ? SUN : DIM);
  return [wire(82, w) + wire(218, .5) + l(208, 150, 262, 150, 4 + o * 1.4, o ? SUN : DIM) + c(52, 82, 34, BLUE, CREAM) + c(52, 218, 34, BLUE, CREAM) + t(52, 91, '5', 27, INK) + t(52, 227, '5', 27, INK) + t(52, 36, 'input 1', 17, CREAM) + t(52, 277, 'input 2', 17, CREAM)
    + rr(92, 40, 122, 32, w < 0 ? RED : SUN, 5) + t(153, 62, 'weight ' + n(w), 19, INK) + rr(92, 232, 122, 32, SUN, 5) + t(153, 254, 'weight 0.5', 19, INK) + c(190, 150, 40, CREAM) + t(190, 144, 'sum', 16, INK) + t(190, 166, n(s), 23, INK) + bulb(292, 146, Math.min(1, o / 7.5), '255,214,92', 24) + t(290, 208, o ? 'fires' : 'silent', 20, o ? SUN : CREAM),
    `5 × ${n(w)} + 5 × 0.5 = ${n(s)}. ${o ? 'The sum is more than 0, so the neuron fires.' : 'The sum is not more than 0, so the neuron stays silent.'} Training is changing weights like this one.`];
});
/* A real next-word model, only a very small one: it has read four sentences and counts which word came next. */
const TEXT = 'the cat sat on the mat . the cat sat on the chair . the dog slept on the mat . the cat drank the milk .'.split(' ');
const next = w => { const n = {}; TEXT.forEach((q, i) => { if (q === w) n[TEXT[i + 1]] = (n[TEXT[i + 1]] || 0) + 1; }); return Object.entries(n).sort((a, b) => b[1] - a[1]); };
room('large-language-models', '#3a2743', 'speech-bubbles paper reading-child dog wooden-chair', v => {
  const S = ['the', 'cat', 'sat', 'on', 'the', 'mat'], i = step(v, 5), a = next(S[i]), n = a.reduce((q, x) => q + x[1], 0), pick = S[i + 1]; let X = 14;
  return [S.map((w, k) => { const W = wide(w, 21) + 16, s = k <= i ? rr(X, 24, W, 40, k === i ? SUN : CREAM, 5) + t(X + W / 2, 51, k ? w : 'The', 21, INK) : k === i + 1 ? `<rect x="${X}" y="24" width="${W}" height="40" rx="5" fill="none" stroke="${SUN}" stroke-width="3" stroke-dasharray="6 6"/>` + t(X + W / 2, 52, '?', 25, SUN) : ''; X += W + 6; return s; }).join('')
    + a.map((x, k) => { const y = 88 + k * 40, on = x[0] === pick; return t(74, y + 23, x[0], 20, on ? SUN : CREAM, 'end') + rr(84, y, 186 * x[1] / n, 31, on ? SUN : '#8f7bb0', 4) + tx(92 + 186 * x[1] / n, y + 22, `${x[1]} of ${n}`, 17, on ? SUN : CREAM); }).join(''),
    `This tiny model has read four sentences. After “${S[i]}” came “${pick}”, ${a.find(x => x[0] === pick)[1]} ${n === 1 ? 'time' : 'times'} out of ${n}. It picks a next word that way, adds it, and starts again.`];
});

/* ── Prompts: the four parts keep one colour each, as in the lessons ── */
const PART = [['Role', '#b48bf0'], ['Context', '#5cc3d6'], ['Task', '#5fc98a'], ['Format', '#f0b13c']];
room('anatomy-of-a-prompt', '#22303f', 'teens speech-bubbles paper protractor bar-graph', v => {
  const i = step(v, 4), S = ['You are a patient maths tutor.', 'I am in Grade 11. I find exponents hard.', 'Explain how to solve this equation.', 'Use numbered steps.'];
  return [PART.map((q, k) => { const y = 12 + k * 70, on = k === i; return `<g opacity="${k <= i ? 1 : .34}">` + rr(12, y, 92, 62, q[1], 6) + t(58, y + 38, q[0], 21, INK) + rr(108, y, 220, 62, on ? CREAM : '#d5cdb6', 6) + para(S[k], 118, y + (S[k].length > 24 ? 27 : 38), 206, 18, INK) + '</g>' + (on ? `<rect x="10" y="${y - 2}" width="320" height="66" rx="8" fill="none" stroke="${SUN}" stroke-width="5"/>` : ''); }).join(''),
    ['Role: who the AI must be. It sets the level and the way it speaks to you.', 'Context: what the AI cannot know about you, such as your grade and what you find hard.', 'Task: exactly what you want. A vague task gets a vague answer.', 'Format: what the answer must look like, such as steps, a table or a word limit.'][i]];
});
room('prompt-techniques', '#1f3d3a', 'speech-bubbles spinner spade toy-car solid-shapes', v => {
  const i = step(v, 4), k = Math.min(1, (v * 4) % 1 || (v >= 1 ? 1 : 0)), pair = (y, a, b) => rr(26, y, 118, 48, BLUE, 6) + t(85, y + 32, a, 24, INK) + arrow(152, y + 24, 188, y + 24, 6, CREAM) + rr(196, y, 118, 48, b === '?' ? SUN : CREAM, 6) + t(255, y + 32, b, 24, INK);
  return [i === 0 ? [['speed = distance ÷ time', 24], ['= 120 ÷ 1.5', 24], ['= 80 km/h', 27]].map((q, j) => rr(12 + j * 36, 206 - j * 66, 316 - j * 36, 58, j === 2 ? SUN : [BLUE, '#8fc7f2'][j], 6) + t(170 + j * 18, 243 - j * 66, q[0], q[1], INK)).join('') + t(170, 44, '120 km in 1.5 hours', 23, CREAM)
    : i === 1 ? pair(54, 'happy', 'sad') + pair(120, 'hot', 'cold') + pair(186, 'fast', '?') + t(170, 34, 'examples first', 21, SUN)
    : i === 2 ? [0, 1, 2].map(j => { const w = 88 - j * 14, x = 12 + j * 112 + j * 7; return page(x, 74 + j * 9, w, '', BLUE, 16, j === 2 ? SUN : CREAM) + lines(x + 10, 74 + j * 9 + w * .42, w - 20, 5 - j * 2, 13, INK); }).join('') + arrow(100, 134, 126, 134, 6, CREAM) + arrow(208, 134, 234, 134, 6, CREAM) + t(170, 240, '“Make it shorter.”', 24, SUN)
    : rr(12, 40, 316, 60, RED, 6) + t(170, 78, 'write my whole essay', 24, '#fff') + cross(312, 40, 1.3, CREAM) + [['ideas', 12], ['plan', 93], ['draft', 174], ['check', 255]].map((q, j) => rr(q[1], 176, 73, 66, [BLUE, '#5cc3d6', '#5fc98a', SUN][j], 6) + t(q[1] + 36, 216, q[0], 21, INK) + arrow(q[1] + 36, 110, q[1] + 36, 168, 5, CREAM)).join(''),
    ['Ask for steps: “Think step by step.” You can follow the working and see where it goes wrong.', 'Give one to three examples of what you want, and the AI follows the same pattern. This is few-shot prompting.', 'Don’t stop at the first answer. Say what is wrong with it and ask again.', 'Cut a big task into small ones. You stay in control at every step.'][i]];
});
room('build-your-own-prompt', '#45303a', 'speech-bubbles wind-up-robot paper stopwatch teens', v => {
  const k = Math.round(v * 4), S = ['You are my science teacher.', 'I am in Grade 8.', 'Explain how a battery works.', 'Use 5 short sentences.'];
  return [rr(16, 14, 308, 206, CREAM, 14) + p('M70 216V256L112 216Z', CREAM) + S.map((s, j) => j < k ? rr(28, 26 + j * 47, 284, 40, PART[j][1], 5) + tx(40, 53 + j * 47, s, 19.5, INK) : `<rect x="29" y="${27 + j * 47}" width="282" height="38" rx="5" fill="none" stroke="#a59b80" stroke-width="3" stroke-dasharray="7 7"/>` + tx(42, 53 + j * 47, PART[j][0].toLowerCase() + '?', 19.5, '#6d6550')).join('') + [0, 1, 2, 3].map(j => star(176 + j * 40, 258, 18, j < k ? SUN : '#6b525e')).join(''),
    ['An empty prompt. Move the slider to add one part at a time.', 'The role is in. Now tell the AI something about yourself.', 'Role and context. The AI knows who it is and who you are, but not what you want.', 'Role, context and task. This already works well.', 'All four parts are in. Now build one of your own in the lesson.'][k]];
});

/* ── Honest use ── */
room('academic-integrity', '#33383f', 'traffic-light paper school teens scales', v => {
  const A = [[2, 'Quiz me on my notes.', 'You do the thinking. This is fine.'], [2, 'Explain this idea to me.', 'You learn from it and make your own notes. This is fine.'], [1, 'Improve my grammar.', 'It depends. Ask your teacher first.'], [1, 'Give me an outline for my essay.', 'It depends. Ask your teacher first.'], [0, 'Write my essay for me.', 'Handing that in as your own work is cheating.']], i = step(v, 5), a = A[i], F = ['#ff5a44', '#ffc23d', '#5fd67f'];
  return [r(58, 258, 14, 42, '#8b94a3') + rr(20, 16, 90, 244, '#14181d', 14, 'stroke="#8b94a3" stroke-width="4"') + F.map((f, j) => (j === a[0] ? c(65, 58 + j * 80, 40, f + '55') : '') + c(65, 58 + j * 80, 30, j === a[0] ? f : '#343a42')).join('') + say(130, 52, 196, a[1].length > 24 ? 92 : 68, a[1], CREAM, false, 22) + A.map((q, j) => c(152 + j * 38, 246, j === i ? 14 : 9, F[q[0]], j === i ? CREAM : '', 4)).join('') + t(228, 38, 'you ask the AI:', 18, CREAM), `“${a[1]}” ${a[2]}`];
});
room('verify-question-think', '#28384c', 'spider magnifying-glass hand paper reading-child', v => {
  const i = step(v, 4), claim = f => say(16, 84, 176, 72, 'A spider has 6 legs.', f, true, 22);
  return [['Stop', 'Investigate', 'Find', 'Trace'].map((s, j) => rr(16 + j * 79, 14, 71, 52, j === i ? SUN : '#4a5b70', 6) + t(51 + j * 79, 52, s[0], 36, j === i ? INK : CREAM)).join('')
    + claim(i === 3 ? '#e9a59a' : CREAM) + (i === 0 ? st('hand', 196, 92, 136) + t(88, 232, 'the AI says', 20, CREAM) : i === 1 ? st('magnifying-glass', 184, 84, 146) + t(170, 262, 'Where does it come from?', 22, SUN) : i === 2 ? p('M204 104Q236 92 266 106Q296 92 328 104V226Q296 214 266 228Q236 214 204 226Z', CREAM) + l(266, 108, 266, 224, 4, '#b9ae90') + [0, 1, 2, 3].map(q => l(215, 126 + q * 20, 254, 126 + q * 20, 4, '#8b94a3')).join('') + t(297, 158, '8', 34, RED) + t(297, 188, 'legs', 20, INK) + t(170, 268, 'Look in your textbook.', 22, SUN) : st('spider', 198, 82, 134) + t(265, 244, '8 legs', 27, SUN) + cross(182, 148, 1.6)) + (i === 3 ? t(104, 214, 'The AI was sure,', 20, CREAM) + t(104, 239, 'and it was wrong.', 20, CREAM) : ''),
    ['Stop before you use or share it. It sounds sure, but that proves nothing.', 'Investigate the source. Did the AI say where it found this? Can you find that yourself?', 'Find better coverage: your textbook, a website you trust, or your teacher.', 'Trace the claim. A spider has 8 legs, so the AI was wrong. Check every fact, date and number.'][i]];
});
room('study-partner', '#243c33', 'teens seedling speech-bubbles stopwatch paper', v => {
  const i = step(v, 5), M = [[1, 'Which gas do plants take in to make food?', 86], [0, 'Oxygen?', 40], [1, 'Not quite. You breathe it out.', 66], [0, 'Carbon dioxide!', 40], [1, 'Yes. Next question.', 40]], a = M.slice(Math.max(0, i - 2), i + 1); let y = 30;
  return [phone(24, 6, 292, 288, a.map(m => { const w = m[0] ? 214 : wide(m[1], 19) + 26, s = say(m[0] ? 42 : 298 - w, y, w, m[2] - 4, m[1], m[0] ? '#bfe4fb' : SUN, !!m[0], 19); y += m[2] + 13; return s; }).join('')),
    ['Tell the AI to ask you questions, one at a time.', 'You answer first. A wrong answer is useful: it shows what to learn.', 'The AI gives a hint, not the answer. You asked it to.', 'You found the answer yourself, so you are more likely to remember it.', 'The AI asks and checks. The learning is yours.'][i]];
});
})();
