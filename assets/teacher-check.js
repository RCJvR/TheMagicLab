/* Skills Seer teacher check (teacher-check.html): check → support → try again → growth, for every topic on the site.
   Topics, questions and support come from assets/skills-seer/*.json, written by scripts/build-skills-seer.js.
   Results stay in this browser, under the signed-in teacher's own key; nothing is sent anywhere.
   Addresses: #<subject>/<grade>/<topic id>, …/support, …/sheet, and #growth. */
(function () {
  'use strict';
  const N = 5, PASS = 0.8;                       // questions per check; share that counts as "Ready"
  const CONF = ['', 'I couldn’t teach this yet', 'I’d need a lot of preparation', 'I can teach this', 'I could help a colleague'];
  const COLOUR = { maths: 'math', nst: 'science', ns: 'science', physical: 'science', life: 'science', technology: 'tech', coro: 'robot', cat: 'codex', it: 'java', egd: 'drawing', ai: 'oracle' };
  const app = document.getElementById('app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = (s, r) => (r || app).querySelector(s), $$ = (s, r) => [...(r || app).querySelectorAll(s)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const T = (q, s) => q.h ? s : esc(s);          // Math Magician questions are HTML from our own files; the rest is text

  /* ── this teacher's results ──
     topics[id] = { c: [[day, confidence]…], a: [[day, right, total]…], seen: [question keys, oldest first], miss: [keys] } */
  let KEY = 'ml_teacher_check:guest', state = { topics: {} };
  function open() {
    const A = window.MagicLabAuth, id = A && ((A.getProfile() || {}).id || (((A.getSession && A.getSession()) || {}).user || {}).id);
    KEY = 'ml_teacher_check:' + (id || 'guest');
    try { state = JSON.parse(localStorage.getItem(KEY)) || { topics: {} }; } catch (e) { state = { topics: {} }; }
    if (!state.topics) state.topics = {};
  }
  let saved = true;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); saved = true; } catch (e) { saved = false; } };
  const rec = id => state.topics[id] || {};
  const own = id => state.topics[id] = state.topics[id] || {};
  const today = () => new Date().toLocaleDateString('en-CA');
  const conf = id => { const c = rec(id).c; return c ? c[c.length - 1][1] : 0; };
  function setConf(id, v) {
    const r = own(id); r.c = r.c || [];
    const last = r.c[r.c.length - 1];
    // Correcting a rating on the same day, before a check, is not growth.
    if (last && last[0] === today() && r.cn === (r.a || []).length) last[1] = v; else r.c.push([today(), v]);
    r.cn = (r.a || []).length; save();
  }
  const best = id => Math.max(-1, ...(rec(id).a || []).map(x => x[1] / x[2]));
  const ready = id => best(id) >= PASS;
  const pct = x => Math.round(100 * x[1] / x[2]) + '%';
  const status = id => { const a = rec(id).a; return !a ? 'Not checked' : ready(id) ? 'Ready' : 'Best so far ' + Math.round(best(id) * 100) + '%'; };

  /* ── data ── */
  let IDX, files = {};
  const load = f => files[f] = files[f] || fetch('/assets/skills-seer/' + f).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).catch(e => { delete files[f]; throw e; });
  const topicsOf = g => g.areas.flatMap(a => a.topics);
  function find(sid, g, id) {
    const S = IDX.subjects.find(s => s.id === sid), G = S && (S.grades.find(x => x.g === g) || S.grades[0]);
    return { S, G, t: G && topicsOf(G).find(x => x.id === id) };
  }

  /* ── addresses ── */
  let run = 0;
  async function route() {
    const my = ++run, parts = decodeURIComponent(location.hash.slice(1)).split('/');
    try {
      IDX = IDX || await load('index.json');
      if (parts[0] === 'growth') { if (my === run) growth(); return done(); }
      const { S, G, t } = parts[0] ? find(parts[0], parts[1], parts[2]) : {};
      app.style.setProperty('--fam', S ? `var(--t-${COLOUR[S.id]})` : 'var(--t-codex)');
      if (!S) { home(); return done(); }
      if (!t) { subject(S, G); return done(); }
      const d = (await load(G.file))[t.id]; if (my !== run) return;
      const at = { S, G, t, d, base: `#${S.id}/${G.g}` }; at.url = `${at.base}/${t.id}`;
      (parts[3] === 'support' ? support : parts[3] === 'sheet' ? sheet : topic)(at); done();
    } catch (e) {
      if (my !== run) return;
      app.innerHTML = `<h1>This page could not load</h1><p class="lead">Check your internet connection and try again. Your results are safe.</p><p><button class="sk-btn primary" id="again">Try again</button></p>`;
      $('#again').onclick = route;
    }
  }
  let first = true;
  function done() { if (window.lucide) lucide.createIcons(); if (first) { first = false; return; } window.scrollTo(0, 0); const h = $('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); h.style.outline = 'none'; } }

  /* ── start page ── */
  function home() {
    const all = IDX.subjects.flatMap(s => s.grades.flatMap(g => topicsOf(g).map(t => ({ s, g, t }))));
    const recent = all.filter(x => rec(x.t.id).a && !ready(x.t.id)).sort((a, b) => rec(b.t.id).a.slice(-1)[0][0].localeCompare(rec(a.t.id).a.slice(-1)[0][0])).slice(0, 4);
    app.innerHTML = `<h1>What do you teach?</h1>
      <p class="lead">Choose a subject. See what you already know, get help with the parts you feel unsure of, and try again as often as you like.</p>
      ${recent.length ? `<h2>Carry on</h2><ul class="tc-links">${recent.map(x => `<li><a href="#${x.s.id}/${x.g.g}/${x.t.id}/support">${esc(x.t.name)} (${esc(x.s.name)}, ${esc(x.g.label)})</a></li>`).join('')}</ul>` : ''}
      <div class="tc-subjects">${IDX.subjects.map(s => { const ts = s.grades.flatMap(topicsOf), r = ts.filter(t => ready(t.id)).length;
        return `<a class="tc-subject" href="#${s.id}"><b>${esc(s.name)}</b>${r ? `${r} of ${ts.length} topics ready` : `${ts.length} topics`}</a>`; }).join('')}</div>
      <h2>How it works</h2>
      <ol class="tc-steps">
        <li><b>1. Check</b>Say how sure you feel, then answer ${N} questions.</li>
        <li><b>2. Get support</b>Refresh the topic, practise replying to wrong answers, and prepare a lesson.</li>
        <li><b>3. Try again</b>You get other questions. ${PASS * 100}% shows as Ready.</li>
        <li><b>4. See your growth</b>Compare how sure you were with how sure you are now.</li>
      </ol>
      <p class="small" style="margin-top:28px"><strong style="color:var(--paper)">Only you can see this.</strong> Your results are saved in this browser, on this device. Nobody is told how you did. <a class="link" href="#growth">See my growth</a></p>`;
  }

  /* ── topics of a grade ── */
  function subject(S, G) {
    const ts = topicsOf(G);
    app.innerHTML = `<a class="tc-back" href="#">← All subjects</a><h1>${esc(S.name)}</h1>
      ${S.grades.length > 1 ? `<nav class="sk-seg" style="margin-top:18px" aria-label="Grade">${S.grades.map(g => `<button type="button" data-g="${g.g}" aria-pressed="${g === G}">${esc(g.label)}</button>`).join('')}</nav>` : ''}
      <p class="lead">How sure do you feel about teaching each topic? Choose a number, then open the topic for a short check.</p>
      <p class="tc-key" style="margin-top:14px">${CONF.slice(1).map((c, i) => `<span><b>${i + 1}</b> ${esc(c)}</span>`).join('')}</p>
      <p class="small" id="next"></p>
      ${G.areas.map(a => `${G.areas.length > 1 ? `<h2>${esc(a.name)}</h2>` : ''}<div class="tc-topics">${a.topics.map(t => `<div class="tc-topic"><a href="#${S.id}/${G.g}/${t.id}">${esc(t.name)}</a>
        <div class="tc-mini" role="group" aria-label="How sure: ${esc(t.name)}">${[1, 2, 3, 4].map(v => `<button type="button" data-t="${t.id}" data-v="${v}" aria-pressed="${conf(t.id) === v}" aria-label="${v}: ${esc(CONF[v])}">${v}</button>`).join('')}</div>
        <span class="tc-status${ready(t.id) ? ' ready' : ''}">${status(t.id)}</span></div>`).join('')}</div>`).join('')}`;
    const next = () => {
      const x = ts.filter(t => conf(t.id) && !ready(t.id)).sort((a, b) => conf(a.id) - conf(b.id))[0];
      $('#next').innerHTML = x ? `Good place to start: <a class="link" href="#${S.id}/${G.g}/${x.id}">${esc(x.name)}</a>` : '';
    };
    $$('.sk-seg button').forEach(b => b.onclick = () => { location.hash = `${S.id}/${b.dataset.g}`; });
    $$('.tc-mini button').forEach(b => b.onclick = () => { setConf(b.dataset.t, +b.dataset.v); $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); next(); });
    next();
  }

  /* ── one topic: how sure, then the check ── */
  const head = (at, back) => `<a class="tc-back" href="${back || at.base}">← ${esc(back ? at.t.name : at.S.name + ', ' + at.G.label)}</a>`;
  const confButtons = v => `<div class="conf">${[1, 2, 3, 4].map(i => `<button type="button" data-v="${i}" aria-pressed="${v === i}"><b>${i}</b>${esc(CONF[i])}</button>`).join('')}</div>`;
  function topic(at) {
    const { t, d } = at, a = rec(t.id).a;
    app.innerHTML = `${head(at)}<h1>${esc(t.name)}</h1>
      ${a ? `<p class="lead">${ready(t.id) ? 'You are ready to teach this.' : 'You are on your way.'} Your last check: ${a[a.length - 1][1]} out of ${a[a.length - 1][2]}.</p>` : ''}
      <div class="tc-panel" id="panel"><h2>How sure do you feel about teaching this?</h2>${confButtons(conf(t.id))}
        <div class="tc-row" style="margin-top:20px"><button type="button" class="sk-btn primary" id="go" ${conf(t.id) ? '' : 'disabled'}>${a ? 'Try other questions' : 'Start the check'}</button>
        <a class="sk-btn" href="${at.url}/support">Get support first</a></div>
        <p class="small" style="margin-top:14px">${N} questions, with an explanation after each one. No time limit.</p></div>`;
    $$('.conf button').forEach(b => b.onclick = () => { setConf(t.id, +b.dataset.v); $$('.conf button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#go').disabled = false; });
    $('#go').onclick = () => check(at);
  }

  // Unseen questions first, then the ones seen longest ago; spread over the lessons of the topic; at most one true/false.
  function pick(d, id) {
    const seen = rec(id).seen || [], age = q => seen.indexOf(hash(q.q)), out = [], used = {};
    const pool = shuffle(d.q).sort((a, b) => age(a) - age(b));
    let tf = 0;
    const isTF = q => q.o && q.o.length === 2;
    while (out.length < N && pool.length) {
      const fresh = pool.filter(q => age(q) < 0), from = fresh.length ? fresh : [pool[0]];
      const ok = from.filter(q => !(tf && isTF(q))), list = ok.length ? ok : from;
      const low = Math.min(...list.map(q => used[q.l || 0] || 0)), q = list.find(x => (used[x.l || 0] || 0) === low);
      out.push(q); pool.splice(pool.indexOf(q), 1); used[q.l || 0] = (used[q.l || 0] || 0) + 1; if (isTF(q)) tf++;
    }
    return shuffle(out);
  }
  function rightTyped(v, q) {
    if (q.num === undefined) return window.MMAnswer.matches(v, { type: 'input', text: q.q, answer: q.in, altAnswers: q.alt });
    const x = parseFloat(String(v).replace(/\s/g, '').replace('−', '-').replace(',', '.'));
    return Math.abs(x - q.num) <= (q.tol || Math.abs(q.num) * 1e-6);
  }

  function check(at) {
    const { t, d } = at, qs = pick(d, t.id), before = conf(t.id), res = []; let n = 0;
    const panel = $('#panel');
    const show = () => {
      const q = qs[n];
      panel.innerHTML = `<div class="tc-row" style="justify-content:space-between"><span class="small" id="count" tabindex="-1">Question ${n + 1} of ${qs.length}</span></div>
        <div class="progress" style="margin-top:8px" aria-hidden="true"><i style="width:${100 * n / qs.length}%"></i></div>
        <div class="tc-q">${T(q, q.q)}</div>
        ${q.o ? `<div class="tc-opts">${(q.f ? q.o.map((x, i) => i) : shuffle(q.o.map((x, i) => i))).map(i => `<button type="button" data-i="${i}">${T(q, q.o[i])}</button>`).join('')}</div>`
          : `<form class="tc-in"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">${q.unit ? `<span>${esc(q.unit)}</span>` : ''}<button class="sk-btn">Check</button></form>`}
        <div class="tc-fb" role="status"></div><div class="tc-row" style="margin-top:16px" id="next" hidden><button type="button" class="sk-btn primary">${n + 1 < qs.length ? 'Next question' : 'See how it went'}</button></div>`;
      const mark = ok => {
        res.push(ok);
        $('.tc-fb').innerHTML = `<strong>${ok ? 'Correct.' : 'Not quite.'}</strong> ${!ok && !q.o ? `The answer is <strong>${T(q, q.in)}${q.unit ? ' ' + esc(q.unit) : ''}</strong>. ` : ''}${T(q, q.e || '')}`;
        $('#next').hidden = false; $('#next button').focus({ preventScroll: true });
      };
      if (q.o) $$('.tc-opts button').forEach(b => b.onclick = () => {
        const i = +b.dataset.i;
        $$('.tc-opts button').forEach(x => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        mark(i === q.a);
      });
      else $('.tc-in').onsubmit = e => { e.preventDefault(); const v = $('#ans').value; if (!v.trim() || $('#ans').disabled) return; $('#ans').disabled = true; $('.tc-in button').disabled = true; mark(rightTyped(v, q)); };
      $('#next button').onclick = () => { n++; if (n < qs.length) { show(); $('#count').focus({ preventScroll: true }); $('#count').style.outline = 'none'; } else finish(); };
    };
    const finish = () => {
      const r = own(t.id), right = res.filter(Boolean).length, keys = qs.map(q => hash(q.q));
      r.a = (r.a || []).concat([[today(), right, qs.length]]).slice(-30);
      r.seen = (r.seen || []).filter(k => !keys.includes(k)).concat(keys);
      r.miss = (r.miss || []).filter(k => !keys.includes(k)).concat(keys.filter((k, i) => !res[i]));
      save();
      const ok = right / qs.length >= PASS, sure = before >= 3;
      const msg = ok ? (sure ? 'Your confidence is well founded. You are ready to teach this.' : 'You may know more than you think. You are ready to teach this.')
        : sure ? 'You feel sure about this, and there are a few things to look at again before you teach it. The support page starts with them.' : 'You knew this one would take some work, and now you know where to start. Everyone begins somewhere.';
      const less = [...new Set(qs.filter((q, i) => !res[i]).map(q => q.l || 0))].map(i => d.lessons[i]).filter(Boolean);
      panel.innerHTML = `<div class="tc-score">${right}<small>out of ${qs.length}${ok ? ': Ready' : ''}</small></div><p class="tc-msg">${msg}</p>
        ${less.length && d.lessons.length > 1 ? `<h3>Look at these lessons first</h3>${links(less)}` : ''}
        <h3>How sure do you feel now?</h3>${confButtons(0)}
        <div class="tc-row" style="margin-top:20px">${ok ? `<a class="sk-btn primary" href="${at.url}/sheet">Prepare a lesson</a><a class="sk-btn" href="${at.url}/support">Open support</a>` : `<a class="sk-btn primary" href="${at.url}/support">Get support</a>`}
        <button type="button" class="sk-btn" id="more">Try other questions</button><a class="sk-btn" href="${at.base}">Choose another topic</a></div>
        ${saved ? '' : '<p class="small" style="margin-top:14px">This browser does not allow saving, so your result will be gone when you close the page.</p>'}`;
      $$('.conf button').forEach(b => b.onclick = () => { setConf(t.id, +b.dataset.v); $$('.conf button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
      $('#more').onclick = () => check(at);
      $('.tc-score').tabIndex = -1; $('.tc-score').focus({ preventScroll: true }); $('.tc-score').style.outline = 'none';
      panel.scrollIntoView({ block: 'nearest' });
    };
    show(); $('#count').focus({ preventScroll: true }); $('#count').style.outline = 'none';
  }

  /* ── support ── */
  const links = ls => `<ul class="tc-links">${ls.map(l => `<li><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a></li>`).join('')}</ul>`;
  function support(at) {
    const { t, d } = at, miss = rec(t.id).miss || [], seen = rec(t.id).seen || [];
    const facts = d.cards.filter(c => !c[0]), flip = d.cards.filter(c => c[0]);
    const missed = d.q.filter(q => miss.includes(hash(q.q)) && q.e);
    // Worked examples come from questions already used, so that the next check stays fresh.
    const worked = d.q.filter(q => q.h && q.e.includes('<br>') && !missed.includes(q)).sort((a, b) => seen.includes(hash(b.q)) - seen.includes(hash(a.q))).slice(0, 2);
    const ans = q => q.o ? q.o[q.a] : q.in;
    app.innerHTML = `${head(at, at.url)}<h1>Support: ${esc(t.name)}</h1>
      ${missed.length ? `<h2>Look at these again</h2>${missed.slice(-6).map(q => `<details class="card"><summary>${T(q, q.q)}</summary><p><strong style="color:var(--paper)">${T(q, ans(q))}${q.unit ? ' ' + esc(q.unit) : ''}</strong><br>${T(q, q.e)}</p></details>`).join('')}` : ''}
      ${d.cards.length ? `<h2>Refresh the topic</h2>${flip.length ? '<p class="small">Say the answer aloud before you open it.</p>' : ''}
        ${flip.map(c => `<details class="card"><summary>${esc(c[0])}</summary><p>${esc(c[1])}</p></details>`).join('')}
        ${facts.length ? `<ul class="points" style="margin-top:12px">${facts.map(c => `<li>${esc(c[1])}</li>`).join('')}</ul>` : ''}` : ''}
      <h2>When a learner says this</h2><p class="small" style="margin-bottom:16px">Write what you would say, then compare. There is more than one good reply.</p>
      ${d.says.map((s, i) => `<div class="tc-says"><blockquote>“${esc(s[0])}”</blockquote><textarea aria-label="Your reply to the learner" placeholder="What would you say?"></textarea>
        <div class="tc-row" style="margin-top:8px"><button type="button" class="sk-btn" data-say="${i}">Compare with a strong reply</button></div><div class="tc-reply" role="status"></div></div>`).join('')}
      ${worked.length || d.task ? `<h2>Practise</h2>${d.task ? `<p class="lead" style="margin:0">${esc(d.task)}</p>` : ''}
        ${worked.length ? `<p class="small">Solve it on paper and explain each step aloud, as if to a class. Then open it.</p>${worked.map(q => `<div class="tc-q">${q.q}</div><details class="card"><summary>Show the worked solution</summary><p>${q.e}<br><strong style="color:var(--paper)">${ans(q)}</strong></p></details>`).join('')}` : ''}` : ''}
      <h2>Teach it</h2>
      <p class="tc-row"><a class="sk-btn primary" href="${at.url}/sheet">Prepare a lesson for tomorrow</a></p>
      <h3>Lessons to use with your class</h3>${links(d.lessons)}
      ${d.guide.length ? `<h3>Teaching guides</h3>${links(d.guide.map(g => ({ t: g.t, u: '/dashboard-teacher.html#training=' + g.id })))}` : ''}
      <div class="tc-panel"><h2>Ready to try again?</h2><p class="small">You get other questions where there are any left. Each try counts only for you.</p><div class="tc-row" style="margin-top:14px"><a class="sk-btn primary" href="${at.url}">Check myself</a></div></div>`;
    $$('[data-say]').forEach(b => b.onclick = () => {
      const box = b.closest('.tc-says');
      $('.tc-reply', box).innerHTML = `${esc(d.says[+b.dataset.say][1])}<p class="small" style="margin-top:10px">Did your reply find out how the learner was thinking? Did it give them something to try or check?</p>`;
      b.parentNode.remove();
    });
  }

  /* ── one-page lesson sheet ── */
  function sheet(at) {
    const { t, d } = at, s = d.says[0];
    const mcs = shuffle(d.q.filter(q => q.o && !(q.f && q.o.length === 2) && q.q.length < 1500)), typed = shuffle(d.q.filter(q => !q.o && q.q.length < 1500));
    const ex = (typed.length ? [...mcs.slice(0, 2), ...typed.slice(0, 2)] : mcs.slice(0, 4)).slice(0, 4), out = ex.pop();
    const item = q => `<li>${T(q, q.q)}${q.o ? `<br>${shuffleOnce(q).map((i, k) => `<span style="margin-right:16px">${'ABCDE'[k]}. ${T(q, q.o[i])}</span>`).join(' ')}` : ''}</li>`;
    const orders = new Map(), shuffleOnce = q => { if (!orders.has(q)) orders.set(q, q.f ? q.o.map((x, i) => i) : shuffle(q.o.map((x, i) => i))); return orders.get(q); };
    const a = q => q.o ? 'ABCDE'[shuffleOnce(q).indexOf(q.a)] : T(q, q.in) + (q.unit ? ' ' + esc(q.unit) : '');
    app.innerHTML = `<div class="tc-noprint">${head(at, at.url)}<div class="tc-row"><button type="button" class="sk-btn primary" id="print">Print</button><button type="button" class="sk-btn" id="new">Use other questions</button></div>
        <p class="small" style="margin-top:12px">A plan for one lesson of about 45 minutes. Change what does not suit your class.</p></div>
      <article class="tc-sheet" data-ml-no-theme><p class="ans">${esc(at.S.name)}, ${esc(at.G.label)}</p><h1>${esc(t.name)}</h1>
        <h2>Before the lesson</h2><p>Open the lesson yourself and do the practice: ${d.lessons.slice(0, 3).map(l => esc(l.t)).join('; ')}${d.lessons.length > 3 ? '; and others (choose one)' : ''}. Mistakes that you make now are the ones to expect in class.</p>
        <h2>Start<span>5 minutes</span></h2><p>Write this on the board: <strong>“${esc(s[0])}”</strong> Who agrees, who disagrees, and why? Learners talk in pairs. Do not give the answer yet.</p>
        <h2>Explain and show<span>15 minutes</span></h2>${d.cards.length ? `<ul>${d.cards.slice(0, 4).map(c => `<li>${c[0] ? `${esc(c[0])} <strong>${esc(c[1])}</strong>` : esc(c[1])}</li>`).join('')}</ul>` : '<p>Work through the main part of the lesson together. Stop after each section and let a learner explain it in their own words.</p>'}
        <h2>Practise<span>15 minutes</span></h2><p>Do the first one together, the second in pairs and the rest alone.</p><ol>${ex.map(item).join('')}</ol>
        <h2>Back to the start<span>5 minutes</span></h2><p>Read the sentence on the board again. What would you say to this learner now? A strong reply: ${esc(s[1])}</p>
        <h2>Last question<span>5 minutes, on a slip of paper</span></h2><ol>${item(out)}</ol>
        <h2>After the lesson</h2><p>Sort the slips into right, almost and not yet. Which wrong answer came up most? Begin the next lesson with it.</p>
        <p class="ans" style="margin-top:18px">Answers: ${ex.map((q, i) => `${i + 1}. ${a(q)}`).join('  |  ')}  |  Last question: ${a(out)}</p></article>`;
    $('#print').onclick = () => window.print();
    $('#new').onclick = () => { sheet(at); $('#new').focus(); };
  }

  /* ── growth ── */
  function growth() {
    app.style.setProperty('--fam', 'var(--t-codex)');
    const rows = IDX.subjects.flatMap(s => s.grades.flatMap(g => topicsOf(g).filter(t => rec(t.id).a).map(t => ({ s, g, t, r: rec(t.id) }))));
    const n = rows.filter(x => ready(x.t.id)).length, up = rows.filter(x => x.r.c && x.r.c[x.r.c.length - 1][1] > x.r.c[0][1]).length;
    const change = (a, b) => a === b ? a : `${a} → ${b}`;
    app.innerHTML = `<div class="tc-noprint"><a class="tc-back" href="#">← All subjects</a></div><h1>My growth</h1>
      ${rows.length ? `<p class="lead">You have checked ${rows.length} ${rows.length === 1 ? 'topic' : 'topics'}. ${[n && `You are ready to teach ${n === rows.length && n > 1 ? 'all of them' : n === 1 && rows.length === 1 ? 'it' : n}.`, up && `You feel surer than at the start about ${up}.`].filter(Boolean).join(' ')}</p>
      <div class="tc-wrap" style="margin-top:24px"><table class="tc-growth"><thead><tr><th>Topic</th><th>How sure (1–4)</th><th>Score</th><th>Checks</th><th></th></tr></thead><tbody>
      ${rows.map(({ s, g, t, r }) => `<tr><td><a href="#${s.id}/${g.g}/${t.id}">${esc(t.name)}</a><br><span class="small">${esc(s.name)}, ${esc(g.label)}</span></td><td>${r.c ? change(r.c[0][1], r.c[r.c.length - 1][1]) : ''}</td><td>${change(pct(r.a[0]), pct(r.a[r.a.length - 1]))}</td><td>${r.a.length}</td><td class="tc-status${ready(t.id) ? ' ready' : ''}">${ready(t.id) ? 'Ready' : 'Keep going'}</td></tr>`).join('')}</tbody></table></div>
      <div class="tc-row tc-noprint" style="margin-top:24px"><button type="button" class="sk-btn" id="print">Print or save as PDF</button><button type="button" class="sk-btn" id="clear">Delete my results</button></div>
      <p class="small tc-noprint" style="margin-top:14px">These results are only in this browser, on this device. If you want to share them, for example in a talk with your head of department, print this page. A check has ${N} questions, so see it as an indication, not a final mark.</p>`
      : `<p class="lead">Your results will show here after your first check.</p><p style="margin-top:20px"><a class="sk-btn primary" href="#">Choose a subject</a></p>`}`;
    if (!rows.length) return;
    $('#print').onclick = () => window.print();
    $('#clear').onclick = () => { if (confirm('Delete all your Skills Seer results on this device? You cannot undo this.')) { state = { topics: {} }; save(); growth(); } };
  }

  /* ── start: wait for sign-in, so that results are kept per teacher ── */
  let started = false;
  const go = () => { open(); if (!started) { started = true; window.addEventListener('hashchange', route); } route(); };
  document.addEventListener('magiclab:auth:ready', go);
  setTimeout(() => { if (!started) go(); }, 2500);
  if (window.lucide) lucide.createIcons();
  const nav = document.getElementById('site-nav'), stick = () => nav.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', stick, { passive: true }); stick();
})();
