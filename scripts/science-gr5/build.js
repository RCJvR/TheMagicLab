#!/usr/bin/env node
/* Grade 5 Science Sage (CAPS NS&Tech) lesson builder.
 *
 *   node scripts/science-gr5/build.js            build every lesson
 *   node scripts/science-gr5/build.js food-chains   build one lesson
 *
 * Each lesson is a folder in scripts/science-gr5/lessons/<slug>/:
 *   meta.json            { dir, slug, num, term, bodyClass, strand: {en, af}, css?, checks? }
 *   explore.html         Explore tab markup, shared by both languages (words come from T via data-t / data-ta)
 *   sims.js              sim code, shared by both languages (all words read from T)
 *   style.css            optional, instead of css in meta.json
 *   en.json / af.json    { title, kicker, sub }
 *   en.lesson.html / af.lesson.html      lesson tab (keep the h2s as direct children)
 *   en.t.js / af.t.js                    the T strings object literal (may hold functions)
 *   en.quiz.js / af.quiz.js              QUESTIONS array literal (6 questions, 2 per section)
 *   en.workbook.html / af.workbook.html  workbook questions
 * Output: science-sage/gr5/<dir>/<slug>.html and .af.html. Then run scripts/seo-build.py.
 */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
// scripts/science-gr6/build.js reuses this file: it sets SCIENCE_GRADE=6 and keeps its lessons in its own folder
const GRADE = process.env.SCIENCE_GRADE || '5';
// scripts/tech-gr7/build.js sets LESSON_TOOL=tech-tower: the same lesson page, in Tech Tower
const TECH = process.env.LESSON_TOOL === 'tech-tower';
// scripts/coro-gr4/build.js sets LESSON_TOOL=coding-cauldron: Coding & Robotics for Grades 4–6, in the sticker album like the science lessons
const CORO = process.env.LESSON_TOOL === 'coding-cauldron';
const TOOL = CORO ? { tool: 'coding-cauldron', brand: 'Coding Cauldron', navicon: 'blocks' } : TECH ? { tool: 'tech-tower', brand: 'Tech Tower', navicon: 'cog' } : { tool: 'science-sage', brand: 'Science Sage', navicon: 'microscope' };
const KIT = path.join(ROOT, 'scripts', (CORO ? 'coro-gr' : TECH ? 'tech-gr' : 'science-gr') + GRADE);
const TPL = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8').replace(/\r\n/g, '\n');

const UI = {
  en: {
    skip: 'Skip to content', back: 'Back', lesson: 'Lesson', explore: 'Explore', practice: 'Practice', workbook: 'Workbook',
    again: 'Go back to the Explore tab to play the sims again.', print: 'Print Workbook',
    wbintro: 'Answer in your exercise book. Draw pictures where it asks you to.',
    qnum: 'Question', of: 'of', correct: 'Correct!', notquite: 'Not quite.',
    scoremsg: "'Perfect score! Super scientist!':score>=4?'Well done!':'Good try! Read the lesson again and have another go.'",
    grade: 'Grade ' + GRADE, term: 'Term', les: 'Lesson', subject: `Grade ${GRADE} Natural Sciences`
  },
  af: {
    skip: 'Gaan na inhoud', back: 'Terug', lesson: 'Les', explore: 'Verken', practice: 'Oefening', workbook: 'Werkboek',
    again: 'Gaan terug na die Verken-oortjie en speel die simulasies weer.', print: 'Druk Werkboek',
    wbintro: 'Beantwoord die vrae in jou oefeningboek. Teken prente waar dit gevra word.',
    qnum: 'Vraag', of: 'van', correct: 'Reg!', notquite: 'Nie heeltemal reg nie.',
    scoremsg: "'Volpunte! Jy is ’n super wetenskaplike!':score>=4?'Goed gedaan!':'Goeie poging! Lees die les weer en probeer nog ’n keer.'",
    grade: 'Graad ' + GRADE, term: 'Kwartaal', les: 'Les', subject: `Graad ${GRADE} Natuurwetenskappe`
  }
};

Object.assign(UI.en, TOOL); Object.assign(UI.af, TOOL);
if (TECH) {
  UI.en.subject = `Grade ${GRADE} Technology`; UI.af.subject = `Graad ${GRADE} Tegnologie`;
  UI.en.scoremsg = UI.en.scoremsg.replace('Super scientist!', 'You think like an engineer!'); UI.af.scoremsg = UI.af.scoremsg.replace('Jy is ’n super wetenskaplike!', 'Jy dink soos ’n ingenieur!');
}
if (CORO) {
  UI.en.subject = `Grade ${GRADE} Coding & Robotics`; UI.af.subject = `Graad ${GRADE} Kodering en Robotika`;
  UI.en.scoremsg = UI.en.scoremsg.replace('Super scientist!', 'Super coder!'); UI.af.scoremsg = UI.af.scoremsg.replace('Jy is ’n super wetenskaplike!', 'Jy is ’n superkodeerder!');
}

function read(dir, f, fallback) {
  const p = path.join(dir, f);
  if (!fs.existsSync(p)) { if (fallback !== undefined) return fallback; throw new Error('missing ' + p); }
  return fs.readFileSync(p, 'utf8').replace(/\s+$/, '');
}

function build(slugDir) {
  const dir = path.join(KIT, 'lessons', slugDir);
  const meta = JSON.parse(read(dir, 'meta.json'));
  const explore = read(dir, 'explore.html'), sims = read(dir, 'sims.js');
  for (const lang of ['en', 'af']) {
    const ui = UI[lang], m = JSON.parse(read(dir, lang + '.json'));
    const strand = meta.strand[lang];
    const vals = {
      LANG: lang,
      PAGETITLE: m.title.replace(/<[^>]+>/g, '') + ' — ' + ui.subject + ' | ' + ui.brand,
      CSS: read(dir, 'style.css', meta.css || ''),
      HEAD: (meta.head || []).map(src => '\n<script src="' + src + '"></script>').join(''),
      STRAND: strand,
      TAG: `${ui.grade} · ${strand} · ${ui.term} ${meta.term} · ${ui.les} ${meta.num}`,
      TITLE: m.title, KICKER: m.kicker, SUB: m.sub,
      BODYCLASS: meta.bodyClass || 'third-yellow',
      LESSON: read(dir, lang + '.lesson.html'),
      EXPLORE: explore,
      WORKBOOK: read(dir, lang + '.workbook.html'),
      T: read(dir, lang + '.t.js').replace(/;$/, ''),
      SIMS: process.env.LESSON_TOOL === 'coding-cauldron' ? '{ // (own scope: names here must not clash with the site scripts)\n' + sims.trim() + '\n}' : sims,
      QUESTIONS: read(dir, lang + '.quiz.js').replace(/;$/, ''),
      CHECKS: meta.checks || '{ 0: [0, 1], 1: [2, 3], 2: [4, 5] }', // which question stands after which section: only ask what has been taught by then
      LAYOUT: (GRADE === '7' ? ['building/data', TECH ? 'building/exhibits-tech' : 'building/exhibits-7', 'building/lesson', 'posters/lesson'] : ['album/data', 'album/lesson', 'posters/lesson']).map(x => `\n<script src="/assets/${x}.js"></script>`).join('')
    };
    let html = TPL.replace(/\{\{UI\.(\w+)\}\}/g, (_, k) => { if (!(k in ui)) throw new Error('UI.' + k); return ui[k]; });
    // single pass so inserted content is never re-scanned for placeholders
    html = html.replace(/\{\{([A-Z]+)\}\}/g, (_, k) => { if (!(k in vals)) throw new Error(k); return vals[k]; });
    const outDir = path.join(ROOT, ui.tool, 'gr' + GRADE, meta.dir);
    fs.mkdirSync(outDir, { recursive: true });
    const out = path.join(outDir, meta.slug + (lang === 'af' ? '.af.html' : '.html'));
    // keep the seo-build.py block if the page was already processed
    if (fs.existsSync(out)) {
      const old = fs.readFileSync(out, 'utf8').replace(/\r\n/g, '\n'); // Git gives these files Windows line endings
      const seo = old.match(/<!-- ml-seo:[\s\S]*?<!-- \/ml-seo -->\n?/);
      const flag = old.match(/<script>window\.ML\w+ = true;<\/script>/);
      if (seo) html = html.replace(/(<title>.*<\/title>\n)/, (_, t) => t + seo[0]);
      if (flag) html = html.replace(/<script>window\.ML\w+ = true;<\/script>/, flag[0]);
    }
    fs.writeFileSync(out, html);
    console.log('wrote', path.relative(ROOT, out));
  }
}

const only = process.argv[2];
const all = fs.readdirSync(path.join(KIT, 'lessons')).filter(d => fs.existsSync(path.join(KIT, 'lessons', d, 'meta.json')));
(only ? [only] : all).forEach(build);
