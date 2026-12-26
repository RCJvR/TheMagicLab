/* Checks the worked examples of every Math Magician lesson, Grades 4-12, in both languages (math-magician/lesson-explore.js):
   each starts at step 1, opens one step per press, ends with everything open, starts again, and shows it all when the switch is off.
   Run: node scripts/preview-server.js &   then   node scripts/check-steps.js [grade …] */
const { chromium } = require('playwright');
const base = process.env.BASE || 'http://localhost:3005', grades = process.argv.slice(2).length ? process.argv.slice(2) : [4, 5, 6, 7, 8, 9, 10, 11, 12];

const inPage = async lang => {
  const out = { topics: 0, boxes: 0, plain: 0, steps: 0, bad: [] };
  try { localStorage.setItem('mm-steps', 'on'); } catch (e) { /* private */ }
  currentLang = lang;
  for (const c of CHAPTER_MANIFEST) {
    const ch = await MathMagician.load(c.num, lang);
    for (const t of (ch && ch.topics) || []) {
      out.topics++;
      const panel = document.createElement('div'), raw = document.createElement('div');
      raw.innerHTML = t.lesson.body; panel.innerHTML = `<div class="lesson-body">${t.lesson.body}</div>`;
      panel.style.cssText = 'position:absolute;left:0;top:0;width:700px';
      const bad = m => out.bad.push(`${lang} ch${c.num} ${t.id}: ${m}`);
      document.body.append(panel);
      MMExplore.decorate({ grade: window.G, topic: t, lang, panel });
      const boxes = [...panel.querySelectorAll('.example-box')], was = [...raw.querySelectorAll('.example-box')];
      boxes.forEach((b, i) => {
        const steps = [...b.querySelectorAll(':scope > .example-step')], bar = b.querySelector('.sbs'), next = bar && bar.querySelector('.sbs-next');
        if (!bar) { out.plain++; if (steps.length > 1 && /^\d/.test(steps[0].textContent)) bad('numbered steps without a button'); return; }
        out.boxes++; out.steps += steps.length;
        const open = () => steps.filter(s => getComputedStyle(s).display !== 'none').length, hidden = () => [...b.children].filter(k => getComputedStyle(k).display === 'none').length;
        if (steps.some((s, k) => s.querySelector('.step-num').textContent !== String(k + 1))) bad('steps are not numbered 1, 2, 3 …');
        for (let k = 1; k < steps.length; k++) { if (open() !== k) bad(`${open()} open, expected ${k}`); next.click(); }
        if (open() !== steps.length || hidden()) bad('something stays hidden at the end');
        const copy = b.cloneNode(true); copy.querySelector('.sbs').remove(); copy.querySelectorAll('.mf-fig').forEach(f => { f.innerHTML = ''; });
        if (copy.textContent !== was[i].textContent) bad('the words have changed');
        next.click(); if (open() !== 1) bad('does not start again');
      });
      const sw = panel.querySelector('.sbs-switch');
      if (sw) {
        sw.click(); if (panel.querySelector('.sbs-wait')) bad('switched off, but steps are hidden');
        if ([...panel.querySelectorAll('.sbs-switch')].some(x => x.getAttribute('aria-checked') !== 'false')) bad('the switches disagree');
        sw.click(); if (!panel.querySelector('.sbs-wait')) bad('switched on, but nothing waits');
      }
      panel.remove();
    }
  }
  return out;
};

(async () => {
  const b = await chromium.launch(); let bad = 0, boxes = 0, steps = 0;
  await Promise.all(grades.flatMap(g => ['en', 'af'].map(async lang => {
    const p = await (await b.newContext({ serviceWorkers: 'block' })).newPage(), errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(`${base}/math-magician/gr${g}/index.html`, { waitUntil: 'load' });
    await p.evaluate(x => { window.G = x; }, +g);
    const r = await p.evaluate(inPage, lang);
    r.bad.push(...errors); bad += r.bad.length; boxes += r.boxes; steps += r.steps;
    console.log(`Grade ${g} ${lang}: ${r.topics} lessons, ${r.boxes} worked examples (${r.steps} steps), ${r.plain} without numbered steps, ${r.bad.length} problems`);
    [...new Set(r.bad)].slice(0, 8).forEach(x => console.log('   ' + x));
  })));
  console.log(`${boxes} worked examples, ${steps} steps, ${bad} problems`);
  await b.close(); process.exit(bad ? 1 : 0);
})();
