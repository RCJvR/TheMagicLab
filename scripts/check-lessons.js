/* Content check, run in the browser on scripts/preview-server.js. Loads each lesson in a frame, once as it was and once in the new layout,
   and compares: every word of the old lesson page must be reachable in exactly the parts the new layout lists.
   await checkLessons(list) → problems. list items: '/science-sage/…html' or '/math-magician/gr12/index.html?topic=600' */
(() => {
const wait = ms => new Promise(r => setTimeout(r, ms));
const LET = /[\p{Extended_Pictographic}\uFE0F\u200D\u20E3\u2726]/gu;
const norm = t => t.replace(LET, ' ').replace(/\s+/g, ' ').trim();
const SKIP = 'script,style,noscript,template,.ml-check,.ex-card,.mlp-po,.mlp-ft,.mlp-mn,.mlp-top';
function text(el) { let o = ''; const w = el.ownerDocument.createTreeWalker(el, 4); while (w.nextNode()) if (!w.currentNode.parentElement.closest(SKIP)) o += w.currentNode.data + ' '; return norm(o); }
async function frame(url, w = 1360, h = 800) {
  const f = document.createElement('iframe'); f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;border:0;z-index:99999;background:#000`;
  f.src = url; document.body.append(f); await new Promise(r => { f.onload = r; }); return f;
}
const until = async (fn, n = 80) => { for (let i = 0; i < n; i++) { try { const v = fn(); if (v) return v; } catch (e) {} await wait(50); } return null; };
/* The lesson as the page's own file has it, without the new layout: read from the source, not from the running page. */
async function old(url) {
  const doc = new DOMParser().parseFromString(await (await fetch(url)).text(), 'text/html');
  return { header: text(doc.querySelector('.lesson-header')), panels: [...doc.querySelectorAll('.tab-panel')].map(p => ({ id: p.id, text: text(p), controls: p.querySelectorAll('button,input,select,canvas,svg,img,table').length })) };
}
window.checkLessons = async (list, w, h) => {
  const bad = []; let kept = null; // maths topics of one grade are opened one after the other in the same page, as a learner does
  for (const url of list) {
    const maths = /math-magician/.test(url), ai = /ai-oracle/.test(url), codex = ai || /computer-codex/.test(url), conj = /code-conjurer/.test(url), druid = /drawing-druid/.test(url), app = maths || codex || conj, at = url.split('?')[0], again = maths && kept && kept.at === at, f = again ? kept.f : await frame(url, w, h), win = f.contentWindow, d = win.document, say = t => bad.push([url, t]);
    win.onerror = e => /ResizeObserver/.test(e) || say('script error: ' + e);
    if (again) { win.MLParts.all(false); win.eval('selectTopic(' + new URL(url, location).searchParams.get('topic') + ')'); await until(() => { const q = win.MLParts.parts; return q.some(x => x.nodes.length) && q.every(x => x.nodes.every(n => n.isConnected)); }); } else if (kept) { kept.f.remove(); kept = null; }
    if (maths) kept = { at, f };
    const P = await until(() => win.MLParts && win.MLParts.parts && win.MLParts.parts.length && win.MLParts);
    if (!P) { say('layout did not start'); f.remove(); kept = null; continue; }
    await wait(maths ? 260 : 160); if (maths) await until(() => d.querySelector('.ex-predict'), 24); // the opening question arrives a moment later
    await wait(40);
    if (window.SABOTAGE) SABOTAGE(d, P); // to prove that the check can fail
    const parts = P.parts, list1 = parts.filter(p => p.nodes.length), body = maths ? d.querySelector('#lessonPanel') : codex ? d.querySelector('#lessonContent') : conj ? d.querySelector('#lessonContentInner') : d.querySelector('.tab-panel');
    // 0. As the page stands after opening, before anything is pressed: questions that arrived late have joined a part.
    const loose = [...body.querySelectorAll('.ex-card,.ml-check')].filter(n => !n.closest('[data-mlp]')); if (loose.length) say('a piece belongs to no part: .' + loose[0].className);
    // 1. Every piece of the lesson belongs to a part, once.
    const seen = new Map(); list1.forEach((p, i) => p.nodes.forEach(n => seen.set(n, (seen.get(n) || 0) + 1)));
    const words = list1.map(p => p.nodes.map(text).join(' ')).join(' '), whole = (app ? '' : text(d.querySelector('.lesson-header')) + ' ') + text(body);
    if (norm(words) !== norm(whole)) say('lesson words differ: ' + norm(words).length + ' in parts, ' + norm(whole).length + ' on the page');
    if ([...seen.values()].some(v => v > 1)) say('a piece is in two parts');
    // 2. The page still holds everything its source file has.
    if (codex || conj) {
      const l = win.eval(codex ? 'LESSONS[currentLesson]' : 'LESSONS[lessonGrade][lessonIndex]'), want = new URL(url, location).searchParams, got = codex ? l.key : l.title;
      if (got !== want.get(codex && !ai ? 'key' : 'lesson')) say('opened another lesson: ' + got);
      const src = new DOMParser().parseFromString('<body>' + (codex ? [l.unit, l.title, l.subtitle, (ai ? l.html : l.content).replace(/<div class="quiz-toggle[\s\S]*?<\/button>|<button class="quiz-toggle[\s\S]*?<\/button>/g, '')] : [l.title, l.body, l.challenge]).map(x => '<div>' + x + '</div>').join(' '), 'text/html').body;
      const have = new Map(); norm(whole).split(' ').forEach(x => have.set(x, (have.get(x) || 0) + 1));
      const lost = text(src).split(' ').filter(x => { const n = have.get(x) || 0; have.set(x, n - 1); return x && n <= 0; });
      if (lost.length) say('lesson lost words: ' + lost.slice(0, 12).join(' '));
    } else if (maths) {
      // The lesson exactly as stored in the chapter file, against what the page shows. Figures and calculators are filled in by the page, so words may be added, never lost.
      const t = win.eval('TOPICS.find(x => x.id === currentTopicId)'), src = new DOMParser().parseFromString('<body>' + [t.lesson.heading, t.lesson.sub, t.lesson.body].map(x => '<div>' + x + '</div>').join(' '), 'text/html').body;
      const have = new Map(); norm(whole).split(' ').forEach(x => have.set(x, (have.get(x) || 0) + 1));
      const lost = text(src).split(' ').filter(x => { const n = have.get(x) || 0; have.set(x, n - 1); return x && n <= 0; });
      if (lost.length) say('lesson lost words: ' + lost.slice(0, 12).join(' '));
      if (!['practicePanel', 'workbookPanel', 'answerKeyPrintPanel'].every(k => parts.some(q => q.panel.el.id === k))) say('practice, workbook or answers missing');
    } else {
      const o = await old(url);
      if (!text(d.querySelector('.lesson-header')).includes(o.header)) say('header text changed');
      for (const p of o.panels) {
        const el = d.getElementById(p.id), now = text(el).split(' '), have = new Map(); now.forEach(x => have.set(x, (have.get(x) || 0) + 1));
        const lost = p.text.split(' ').filter(x => { const n = have.get(x) || 0; have.set(x, n - 1); return x && n <= 0; });
        if (lost.length && !/explore|simulate/.test(p.id)) say(p.id + ' lost words: ' + lost.slice(0, 12).join(' '));
        if (!parts.some(q => q.panel.el === el)) say(p.id + ' is not in the list of parts');
      }
    }
    // 3. Walk through the parts as a learner would: each shows its own pieces, and nothing sticks out sideways.
    for (let i = 0; i < parts.length; i++) {
      if (again && /workbook|answerKey/.test(parts[i].panel.el.id)) continue; // the same for every topic of the grade
      P.show(i); await wait(20);
      const p = parts[i], el = p.panel.el, vis = n => n.getClientRects().length > 0;
      if (!vis(el)) { say(`part ${i + 1} panel hidden`); continue; }
      if (p.nodes.length) {
        const hid = p.nodes.filter(n => text(n) && !vis(n) && !n.matches('#goToPractice') && n.style.display !== 'none' && !n.closest('[hidden]') && !/ieb/.test(n.className)); if (hid.length) say(`part ${i + 1} (${p.title}) hides: ` + text(hid[0]).slice(0, 60) + ' .' + hid[0].className);
        const others = list1.flatMap((q, k) => k === i ? [] : q.nodes).filter(vis).filter(n => text(n)); if (others.length) say(`part ${i + 1} also shows: ` + text(others[0]).slice(0, 50));
      }
      // A box or button that sticks out of its own row covers whatever stands next to it.
      const out = [...el.querySelectorAll('input:not([type=range]),select,button')].filter(n => { if (!vis(n) || !n.closest('.lesson-body') || !/flex|grid/.test(win.getComputedStyle(n.parentElement).display)) return false; const x = n.getBoundingClientRect(), y = n.parentElement.getBoundingClientRect(); return win.getComputedStyle(n).position !== 'absolute' && x.right > y.right + 2; });
      if (out.length) say(`part ${i + 1} (${p.title}) ${out.length} controls stick out of their row: ` + (out[0].id || out[0].className || text(out[0])).slice(0, 40));
      if (d.documentElement.scrollWidth > win.innerWidth + 1) say(`part ${i + 1} (${p.title}) page is ${d.documentElement.scrollWidth - win.innerWidth}px too wide`);
      const box = app ? el : null; if (box && box.scrollWidth > box.clientWidth + 1) say(`part ${i + 1} (${p.title}) panel is ${box.scrollWidth - box.clientWidth}px too wide`);
      if (!p.title || p.title.length > 220) say(`part ${i + 1} title: "${p.title}"`);
    }
    const dr = d.querySelector('.mlp-dr svg'); if (!dr) say('no drawing'); if (maths && !again && +new URL(url, location).searchParams.get('topic') !== win.eval('currentTopicId')) say('opened another topic');
    // 4. Show all really shows the whole lesson.
    P.show(0); P.all(true); await wait(20); const gone = list1.flatMap(q => q.nodes).filter(n => n.classList.contains('mlp-off')); if (gone.length) say('Show all hides ' + gone.length);
    if (!maths) f.remove();
  }
  if (kept) kept.f.remove();
  return bad;
};
window.runCheck = async (list, n = 6, w, h) => { window.R = { done: 0, of: list.length, bad: [] }; const q = [...list]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) { const u = q.shift(); try { R.bad.push(...await checkLessons([u], w, h)); } catch (e) { R.bad.push([u, 'check failed: ' + e.message]); } R.done++; } })); R.finished = true; return R; };
})();
/* Every Grade 10–12 lesson the posters link to: allLessons('ss') science, allLessons('mm') maths. Needs topics.js (open /subjects.html). */
window.allLessons = (kind, af) => [...new Set([...Object.values(ML_TOPICS).flatMap(g => Object.values(g).flatMap(s => s.flatMap(t => t[4]))), ...Object.values(ML_TOPIC_EXTRA).flatMap(g => Object.values(g).flat())])].filter(r => r.startsWith(kind + ':')).map(r => { const [k, g, ...x] = r.split(':'); return k === 'ao' ? `/ai-oracle.html?g=10&lesson=${x[0]}` : k === 'cc' ? '/computer-codex.html?key=' + encodeURIComponent(x.join(':')) : k === 'cj' ? `/code-conjurer.html?grade=${g}&lesson=${encodeURIComponent(x.join(':'))}` : k === 'dd' ? `/drawing-druid/chapters/${g}.html` : k === 'ss' ? `/science-sage/gr${g}/${x.join(':')}${af ? '.af' : ''}.html` : `/math-magician/gr${g}/index.html?topic=${x[0]}`; });
