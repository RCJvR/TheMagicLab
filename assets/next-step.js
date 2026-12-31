/* ============================================================
   THE MAGIC LAB — assets/next-step.js
   One panel for a signed-in learner, drawn into every [data-next-step]:

   1. Nothing done yet  → "Start here": choose a subject, then a topic, then
      a lesson (asks the grade first when the account has none). The lists are
      in assets/first-steps/, one file per grade.
   2. Work done before  → "Carry on": the lesson they were in, or the one
      after it, and a lesson they scored low on to practise.
   3. The last week of a free trial, or after it → what they have done so
      far, what locks, and a message they can send to a parent.

   [data-next-step="trial"] shows only part 3 (the pricing page).
   Reads the learner's own rows: progress_events, lesson_results, mm_results.
   ============================================================ */
(function () {
  'use strict';
  if (window.MLNextStep) return;
  var PRICE = 'R45 a term', WARN_DAYS = 7, LAST = 'ml-last-lesson';

  // The first lesson offered per grade; the first in each list is the main one.
  var FIRST = {
    4: [['Science', 'ss:4:life/living-non-living', 'Living and non-living things'], ['Maths', 'mm:4:101', 'Counting in intervals'], ['Coding', 'cc:4:devices/phones-and-tablets', 'Phones and tablets']],
    5: [['Science', 'ss:5:life/animal-skeletons', 'Animal skeletons'], ['Maths', 'mm:5:101', 'Counting on and back']],
    6: [['Science', 'ss:6:life/photosynthesis', 'Photosynthesis'], ['Maths', 'mm:6:101', 'Place value to 9 digits']],
    7: [['Science', 'ss:7:life/biosphere', 'The biosphere'], ['Maths', 'mm:7:101', 'Ordering and comparing'], ['Coding', 'cc:7:coding7/your-first-block-programs', 'Your first block programs']],
    8: [['Science', 'ss:8:life/photosynthesis', 'Photosynthesis and respiration'], ['Maths', 'mm:8:101', 'The four operations'], ['Coding', 'cc:8:coding/what-is-an-operating-system', 'What is an operating system?']],
    9: [['Science', 'ss:9:life/cells', 'Cell structure and function'], ['Maths', 'mm:9:0', 'Number systems'], ['Coding', 'cc:8:coding/what-is-an-operating-system', 'What is an operating system?']],
    10: [['Maths', 'mm:10:100', 'Real numbers and surds'], ['Physical Sciences', 'ss:10:physics/vectors-scalars', 'Vectors and scalars'], ['Life Sciences', 'ss:10:life/cell-structure', 'The cell']],
    11: [['Maths', 'mm:11:100', 'Rational exponents and surds'], ['Physical Sciences', 'ss:11:physics/newtons-laws', 'Newton’s laws'], ['Life Sciences', 'ss:11:life/microorganisms-classification', 'Micro-organisms']],
    12: [['Maths', 'mm:12:100', 'Arithmetic and geometric sequences'], ['Physical Sciences', 'ss:12:physics/vertical-projectile', 'Vertical projectile motion'], ['Life Sciences', 'ss:12:life/dna-code-of-life', 'DNA, the code of life']]
  };
  // Tools without fixed lesson ids: "carry on" opens the tool.
  var TOOLS = { 'code-conjurer': ['Java for IT', '/code-conjurer.html'], 'java-genie': ['Java Drawing', '/java-genie.html'], 'web-wizard': ['Web Page Builder', '/web-wizard.html'],
    'ai-oracle': ['How AI Works', '/ai-oracle.html'], 'drawing-druid': ['Engineering Graphics and Design', '/drawing-druid/index.html'], 'robot-realm': ['Robot Simulator', '/robot-realm/'],
    'spike-spellcaster': ['SPIKE Robot Coding', '/spike-spellcaster/'], 'model-mage': ['Circuits and 3D Design', '/model-mage.html'] };
  var ID = { 'math-magician': 'mm', 'science-sage': 'ss', 'tech-tower': 'tt', 'computer-codex': 'cc' };

  // The homepage and the album pages switch language without a new page, so it is asked each time.
  function af() { return /^af/i.test(document.documentElement.lang || ''); }
  function L(en, a) { return af() ? a : en; }
  var SUBJ = { Science: 'Wetenskap', Maths: 'Wiskunde', Coding: 'Kodering' };
  function subj(s) { return af() && SUBJ[s] || s; }
  function nm(ref, label) { return ref && af() && window.MLLessonAf && window.MLLessonAf(ref) || label; }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function href(ref, first) {
    var m = String(ref).match(/^dd:(.+)$/); if (m) return '/drawing-druid/chapters/' + m[1] + '.html';
    m = String(ref).match(/^cj:(\d+):(.+)$/); if (m) return '/code-conjurer.html?grade=' + m[1] + '&lesson=' + encodeURIComponent(m[2]);
    m = String(ref).match(/^(mm|ss|tt|cc):(\d+):(.+)$/); if (!m) return null;
    var u = m[1] === 'cc' && m[2] < 7 ? '/coding-cauldron/gr' + m[2] + '/' + m[3] + (af() ? '.af' : '') + '.html' : m[1] === 'cc' ? '/computer-codex.html?key=' + encodeURIComponent(m[3])
      : m[1] === 'mm' ? '/math-magician/gr' + m[2] + '/index.html?topic=' + encodeURIComponent(m[3])
      : '/' + (m[1] === 'ss' ? 'science-sage' : 'tech-tower') + '/gr' + m[2] + '/' + m[3] + (af() ? '.af' : '') + '.html';
    return first ? u + (u.indexOf('?') < 0 ? '?' : '&') + 'first=1' : u;
  }
  function plural(n, one) { return af() ? n + ' ' + { lesson: n === 1 ? 'les' : 'lesse', question: n === 1 ? 'vraag' : 'vrae', day: n === 1 ? 'dag' : 'dae' }[one] : n + ' ' + one + (n === 1 ? '' : 's'); }
  function longDate(d) { return new Date(d).toLocaleDateString(L('en-ZA', 'af-ZA'), { day: 'numeric', month: 'long' }); }

  /* ── The lesson list, loaded only for learners with something to carry on ── */
  var catalogue = null;
  function loadCatalogue() {
    if (catalogue) return catalogue;
    catalogue = new Promise(function (res, rej) {
      if (window.ML_LESSON_CATALOG) return res();
      var s = document.createElement('script'); s.src = '/lesson-catalog.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
    catalogue.catch(function () { catalogue = null; });
    return catalogue;
  }
  function lessons() {
    var by = {}, list = [];
    Object.keys(ID).forEach(function (tool) {
      (window.ML_LESSON_CATALOG[tool] || []).forEach(function (g) {
        g.lessons.forEach(function (l) {
          if (!l.ref) return;
          var m = l.ref.match(/^(\w+):(\d+):(.+)$/);
          // "track" is what the next lesson has to share: the tool and grade, or the Codex track.
          var x = { ref: l.ref, tool: tool, grade: +m[2], label: l.label, value: l.value, group: g.group.replace(/ — Ch \d+ — /, ' · ').replace(/ — /g, ' · '), track: tool + (tool === 'computer-codex' ? m[3].split('/')[0] : '') + m[2], i: list.length };
          list.push(x); by[l.ref] = x;
          if (tool === 'computer-codex') by['cc:' + m[3]] = x;
        });
      });
    });
    return { list: list, by: by };
  }

  /* ── What this learner has done ── */
  async function history(uid) {
    var sb = window.MagicLabAuth._supabase();
    var r = await Promise.all([
      sb.from('progress_events').select('tool,event_type,topic,grade,metadata,created_at').eq('user_id', uid).neq('event_type', 'xp_earned').order('created_at', { ascending: false }).limit(1000),
      sb.from('lesson_results').select('tool,grade,data').eq('user_id', uid),
      sb.from('mm_results').select('grade,data').eq('user_id', uid)
    ]);
    // Better no panel than one that tells a learner with work behind them to start at the beginning.
    r.forEach(function (x) { if (x.error) throw x.error; });
    var ev = (r[0].data || []).filter(function (e) { return e.tool !== 'platform'; });
    var seen = {}, answered = 0, finished = {};
    (r[1].data || []).forEach(function (row) {
      var l = (row.data && row.data.l) || {};
      Object.keys(l).forEach(function (k) {
        var x = l[k] || {};
        answered += Object.keys(x.q || {}).length;
        if (ID[row.tool]) seen[row.tool === 'computer-codex' ? 'cc:' + k : ID[row.tool] + ':' + row.grade + ':' + k] = { r: x.r || [], at: x.t || 0, done: !!x.d };
      });
    });
    (r[2].data || []).forEach(function (row) {
      var d = row.data || {};
      answered += Object.keys(d.q || {}).length;
      Object.keys(d.t || {}).forEach(function (k) { seen['mm:' + row.grade + ':' + k] = { r: d.t[k] || [], at: 0, done: false }; });
    });
    ev.forEach(function (e) { if (e.event_type === 'lesson_complete' && e.topic) finished[e.tool + '|' + (e.grade || '') + '|' + e.topic] = 1; });
    return { events: ev, seen: seen, answered: answered, finished: Object.keys(finished).length };
  }
  function lastHere(uid) {
    try { var x = JSON.parse(localStorage.getItem(LAST) || 'null'); return x && x.uid === uid ? x : null; } catch (e) { return null; }
  }

  // The lesson to carry on with, and one to practise.
  async function plan(uid, h) {
    await loadCatalogue();
    var c = lessons(), out = {}, at = {}, open = null, tool = null, byName = {};
    function touch(x, when) { if (x && when > (at[x.ref] || 0)) at[x.ref] = when; }
    Object.keys(h.seen).forEach(function (ref) { var x = c.by[ref]; if (x) { x.s = h.seen[ref]; touch(x, x.s.at); } });
    c.list.forEach(function (x) { [x.label, x.value].forEach(function (n) { byName[x.tool + '|' + x.grade + '|' + String(n).toLowerCase()] = x; }); });
    h.events.forEach(function (e) {
      var when = Date.parse(e.created_at) || 0, m = e.metadata || {}, x = null;
      if (TOOLS[e.tool]) { if (!tool || when > tool.at) tool = { id: e.tool, at: when }; return; }
      if (e.tool === 'computer-codex') x = c.by['cc:' + m.lessonKey];
      else if (e.tool === 'math-magician' && m.topicId != null) x = c.by['mm:' + e.grade + ':' + m.topicId];
      if (!x) x = byName[e.tool + '|' + e.grade + '|' + String(e.topic || '').toLowerCase()];
      if (!x) return;
      touch(x, when);
      if (e.event_type === 'lesson_complete') { x.s = x.s || { r: [] }; x.s.done = true; }
    });
    var here = lastHere(uid);
    if (here) touch(c.by[here.ref] || c.by[String(here.ref).replace(/^cc:\d+:/, 'cc:')], here.at);
    Object.keys(at).forEach(function (ref) { if (!open || at[ref] > at[open.ref]) open = c.by[ref]; });
    if (tool && (!open || tool.at > at[open.ref])) out.go = { label: TOOLS[tool.id][0], href: TOOLS[tool.id][1], kind: 'tool' };
    else if (open) {
      var x = open, moved = false;
      // Finished: the next lesson in the same grade that isn't finished yet.
      while (x && x.s && x.s.done) { moved = true; x = c.list[x.i + 1]; if (x && x.track !== open.track) x = null; }
      out.go = x ? { label: x.label, href: href(x.ref), kind: moved ? 'next' : 'open', group: x.group, after: moved ? open.label : '', afterRef: open.ref } : null;
      if (x) out.goRef = x.ref;
    }
    var weak = c.list.filter(function (x) { return x.s && x.s.r && x.s.r.length >= 3 && x.ref !== out.goRef; }).map(function (x) {
      return { x: x, right: x.s.r.reduce(function (a, b) { return a + b; }, 0), n: x.s.r.length };
    }).filter(function (w) { return w.right / w.n < 0.6; }).sort(function (a, b) { return a.right / a.n - b.right / b.n || (at[b.x.ref] || 0) - (at[a.x.ref] || 0); })[0];
    if (weak) out.weak = { ref: weak.x.ref, label: weak.x.label, href: href(weak.x.ref), right: weak.right, n: weak.n };
    return out;
  }

  /* ── Drawing ── */
  function gradeCard() {
    return '<section class="ns-card" data-ns="grade" aria-label="' + L('Choose your grade', 'Kies jou graad') + '"><div class="ns-head"><h2 class="ns-title">' + L('Which grade are you in?', 'In watter graad is jy?') + '</h2><p class="ns-text">' + L('Choose it to see your first lesson.', 'Kies dit om jou eerste les te sien.') + '</p></div><div class="ns-grades">'
      + [4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (g) { return '<button type="button" class="ns-grade" data-ns-grade="' + g + '" aria-label="' + L('Grade ', 'Graad ') + g + '">' + g + '</button>'; }).join('') + '</div></section>';
  }
  // Only when the list of lessons could not be loaded.
  function startCard(g) {
    var f = FIRST[g], m = f[0];
    return '<section class="ns-card" data-ns="start" aria-label="' + L('Start here', 'Begin hier') + '"><div class="ns-head"><p class="ns-kicker">' + L('Start here: Grade ', 'Begin hier: Graad ') + g + ' ' + esc(subj(m[0])) + '</p><h2 class="ns-title">' + esc(nm(m[1], m[2])) + '</h2>'
      + '<p class="ns-text">' + L('Read a short lesson, then answer five questions.', 'Lees ’n kort les en beantwoord dan vyf vrae.') + '</p></div>'
      + '<div class="ns-row"><a class="ml-btn ml-btn--primary" href="' + esc(href(m[1], true)) + '">' + L('Start my first lesson', 'Begin my eerste les') + '</a></div>'
      + '<div class="ns-alt"><span>' + L('Or start with', 'Of begin met') + '</span>' + f.slice(1).map(function (x) { return '<a href="' + esc(href(x[1], true)) + '">' + esc(subj(x[0])) + ': ' + esc(nm(x[1], x[2])) + '</a>'; }).join('') + '</div></section>';
  }
  /* Subject → topic → lesson. "at" is where the learner is in it, kept while the panel is drawn again. */
  var steps = {}, at = { g: 0, s: -1, t: -1, more: false };
  function loadSteps(g) {
    if (window.ML_FIRST && window.ML_FIRST[g]) return Promise.resolve(window.ML_FIRST[g]);
    return steps[g] || (steps[g] = new Promise(function (res) {
      var s = document.createElement('script'); s.src = '/assets/first-steps/gr' + g + '.js';
      s.onload = function () { res(window.ML_FIRST && window.ML_FIRST[g]); }; s.onerror = function () { delete steps[g]; res(null); };
      document.head.appendChild(s);
    }));
  }
  function pickCard(g) {
    var all = window.ML_FIRST[g], a = af(); if (at.g !== g) at = { g: g, s: -1, t: -1, more: false };
    function name(x) { return esc(a ? x[2] : x[1]); }
    function topic(x) { return esc(a ? x[1] : x[0]); }
    function item(l, label) { return '<a class="ns-item" href="' + esc(href(l[0], true)) + '">' + (label || name(l)) + '</a>'; }
    var s = all[at.s], t = s && s[3][at.t], grade = L('Grade ', 'Graad ') + g, kicker, title, text, list, alt = '', big = '';
    if (!s) {
      var f = FIRST[g][0], few = all.length > 4 && !at.more ? 3 : all.length;
      kicker = L('Start here: ', 'Begin hier: ') + grade; title = L('Which subject do you want to start with?', 'Met watter vak wil jy begin?'); big = ' ns-big';
      text = L('Then choose a topic and your first lesson.', 'Kies dan ’n onderwerp en jou eerste les.');
      list = all.slice(0, few).map(function (x, i) { return '<button type="button" class="ns-item" data-ns-s="' + i + '">' + name(x) + '</button>'; }).join('')
        + (few < all.length ? '<button type="button" class="ns-item ns-more" data-ns-more>' + L('Another subject', '’n Ander vak') + '</button>' : '');
      alt = '<div class="ns-alt"><span>' + L('Not sure?', 'Nie seker nie?') + '</span><a href="' + esc(href(f[1], true)) + '">' + L('Start with ', 'Begin met ') + esc(subj(f[0])) + ': ' + esc(nameOf(all, f[1]) || nm(f[1], f[2])) + '</a></div>';
    } else if (!t) {
      kicker = grade + ' ' + name(s); title = L('Choose a topic', 'Kies ’n onderwerp');
      text = L('Begin at the top, or choose what your class is busy with now.', 'Begin heel bo, of kies waarmee jou klas nou besig is.');
      list = s[3].map(function (x, i) { return x[2].length === 1 ? item(x[2][0], topic(x)) : '<button type="button" class="ns-item" data-ns-t="' + i + '">' + topic(x) + '</button>'; }).join('');
    } else {
      kicker = grade + ' ' + name(s) + (s[3].length > 1 ? ': ' + topic(t) : ''); title = L('Choose a lesson', 'Kies ’n les');
      text = L('Read a short lesson, then answer five questions.', 'Lees ’n kort les en beantwoord dan vyf vrae.');
      list = t[2].map(function (x) { return item(x); }).join('');
    }
    return '<section class="ns-card ns-pick" data-ns="start" aria-label="' + L('Start here', 'Begin hier') + '"><div class="ns-head"><p class="ns-kicker">' + kicker + '</p><h2 class="ns-title" tabindex="-1">' + title + '</h2><p class="ns-text">' + text + '</p></div>'
      + (s ? '<div class="ns-row"><button type="button" class="ml-btn ml-btn--ghost" data-ns-back>' + L('Back', 'Terug') + '</button></div>' : '')
      + '<div class="ns-list' + big + '">' + list + '</div>' + alt + '</section>';
  }
  function nameOf(all, ref) {
    for (var i = 0; i < all.length; i++) for (var j = 0; j < all[i][3].length; j++) for (var k = 0, l = all[i][3][j][2]; k < l.length; k++) if (l[k][0] === ref) return l[k][af() ? 2 : 1];
  }
  // One step further or back: only this card is drawn again, and the keyboard and screen reader go to its heading.
  function step(card, change) {
    change();
    var d = document.createElement('div'); d.innerHTML = pickCard(at.g);
    var c = d.firstChild; card.replaceWith(c); wirePick(c);
    c.querySelector('.ns-title').focus({ preventScroll: true });
    if (c.getBoundingClientRect().top < 0) c.scrollIntoView({ block: 'start' });
  }
  function wirePick(card) {
    card.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.nsS) step(card, function () { at.s = +b.dataset.nsS; at.t = window.ML_FIRST[at.g][at.s][3].length === 1 ? 0 : -1; });
      else if (b.dataset.nsT) step(card, function () { at.t = +b.dataset.nsT; });
      else if ('nsMore' in b.dataset) step(card, function () { at.more = true; });
      else if ('nsBack' in b.dataset) step(card, function () { if (at.t >= 0 && window.ML_FIRST[at.g][at.s][3].length > 1) at.t = -1; else at.s = at.t = -1; });
    });
  }
  function carryCard(p) {
    var go = p.go, out = '<section class="ns-card" data-ns="' + (go ? 'carry' : 'weak') + '" aria-label="' + L('What to do next', 'Wat om volgende te doen') + '">';
    if (go) out += '<div class="ns-head"><p class="ns-kicker">' + esc((go.kind === 'next' ? L('Next lesson', 'Volgende les') : L('Carry on where you stopped', 'Gaan voort waar jy opgehou het')) + (go.kind === 'tool' || af() ? '' : ': ' + go.group.replace(/ · /g, ', '))) + '</p><h2 class="ns-title">' + esc(nm(p.goRef, go.label)) + '</h2>'
      + (go.after ? '<p class="ns-text">' + L('You finished ' + esc(go.after) + '.', 'Jy het ' + esc(nm(go.afterRef, go.after)) + ' klaargemaak.') + '</p>' : '') + '</div><div class="ns-row"><a class="ml-btn ml-btn--primary" href="' + esc(go.href) + '">' + (go.kind === 'next' ? L('Start this lesson', 'Begin hierdie les') : L('Carry on', 'Gaan voort')) + '</a></div>';
    if (p.weak) out += '<div class="' + (go ? 'ns-weak ' : '') + 'ns-head"><p class="ns-text">' + L('You got ' + p.weak.right + ' of your last ' + p.weak.n + ' answers right in <strong>' + esc(p.weak.label) + '</strong>.', 'Jy het ' + p.weak.right + ' van jou laaste ' + p.weak.n + ' antwoorde in <strong>' + esc(nm(p.weak.ref, p.weak.label)) + '</strong> reg gehad.') + '</p><div class="ns-alt"><a href="' + esc(p.weak.href) + '">' + L('Practise it again', 'Oefen dit weer') + '</a></div></div>';
    return out + '</section>';
  }
  function trial(profile) {
    if (!profile || profile.role !== 'student' || profile.package === 'pro' || profile.package === 'school' || profile.cdv_status === 'verified' || !profile.trial_ends_at) return null;
    var days = Math.ceil((new Date(profile.trial_ends_at) - Date.now()) / 864e5);
    return days > WARN_DAYS ? null : { days: Math.max(0, days), ends: profile.trial_ends_at };
  }
  function doneText(h) {
    var a = [];
    if (h.finished) a.push(L('finished ' + plural(h.finished, 'lesson'), plural(h.finished, 'lesson') + ' klaargemaak'));
    if (h.answered) a.push(L('answered ' + plural(h.answered, 'question'), plural(h.answered, 'question') + ' beantwoord'));
    return a.join(L(' and ', ' en '));
  }
  function trialCard(t, h) {
    var done = doneText(h), over = t.days === 0, when = longDate(t.ends);
    var url = 'https://themagiclab.co.za/pricing.html', cost = L(PRICE, PRICE.replace('a term', '’n kwartaal'));
    var msg = L('Hi. I’ve been using The Magic Lab for school.' + (done ? ' So far I’ve ' + done + '.' : '')
      + (over ? ' My free trial has ended.' : ' My free trial ends on ' + when + '.') + ' Pro costs ' + cost + '. Can we sign in to my account and pay for it together? ' + url,
      'Hallo. Ek gebruik The Magic Lab vir skool.' + (done ? ' Tot dusver het ek ' + done + '.' : '')
      + (over ? ' My gratis proeftydperk is verby.' : ' My gratis proeftydperk eindig op ' + when + '.') + ' Pro kos ' + cost + '. Kan ons saam by my rekening aanmeld en daarvoor betaal? ' + url);
    return '<section class="ns-card" data-ns="trial" aria-label="' + L('Your free trial', 'Jou gratis proeftydperk') + '"><div class="ns-head"><h2 class="ns-title">' + (over ? L('Your free trial has ended', 'Jou gratis proeftydperk is verby') : L('Your free trial ends in ', 'Jou gratis proeftydperk eindig oor ') + plural(t.days, 'day')) + '</h2>'
      + '<p class="ns-text">' + (done ? L('So far you’ve ', 'Tot dusver het jy ') + done + '. ' : '') + (over ? L('Full lessons, simulations and practice questions are locked. ', 'Volledige lesse, simulasies en oefenvrae is gesluit. ') : L('After ' + when + ', full lessons, simulations and practice questions lock. ', 'Ná ' + when + ' word volledige lesse, simulasies en oefenvrae gesluit. ')) + L('Your progress stays saved. Pro costs ', 'Jou vordering bly gestoor. Pro kos ') + cost + '.</p></div>'
      + '<div class="ns-row"><button type="button" class="ml-btn ml-btn--primary" data-ns-parent aria-expanded="false">' + L('Send this to a parent', 'Stuur dit vir ’n ouer') + '</button>' + (/^\/pricing/.test(location.pathname) ? '' : '<a class="ml-btn ml-btn--ghost" href="/pricing.html">' + L('See Pro', 'Sien Pro') + '</a>') + '</div>'
      + '<div class="ns-parent" hidden><textarea class="ns-msg" aria-label="' + L('Message to a parent', 'Boodskap aan ’n ouer') + '">' + esc(msg) + '</textarea><div class="ns-row">' + (navigator.share ? '<button type="button" class="ml-btn ml-btn--primary" data-ns-share>' + L('Share', 'Deel') + '</button>' : '')
      + '<button type="button" class="ml-btn ml-btn--ghost" data-ns-wa>WhatsApp</button><button type="button" class="ml-btn ml-btn--ghost" data-ns-copy>' + L('Copy', 'Kopieer') + '</button></div></div></section>';
  }
  function wire(box) {
    box.querySelectorAll('[data-ns-grade]').forEach(function (b) {
      b.addEventListener('click', async function () {
        var g = +b.dataset.nsGrade;
        box.querySelectorAll('[data-ns-grade]').forEach(function (x) { x.disabled = true; });
        chosen = g;
        var r = await window.MagicLabAuth.updateProfile({ grade: g });
        if (r && r.error) console.warn('[next-step] grade not saved', r.error);
        if (window.MLGrade) window.MLGrade.set(g);
        render();
      });
    });
    var pick = box.querySelector('.ns-pick'); if (pick) wirePick(pick);
    var pb = box.querySelector('[data-ns-parent]'); if (!pb) return;
    var pan = box.querySelector('.ns-parent'), ta = box.querySelector('.ns-msg');
    pb.addEventListener('click', function () { pan.hidden = !pan.hidden; pb.setAttribute('aria-expanded', String(!pan.hidden)); });
    var sh = box.querySelector('[data-ns-share]'); if (sh) sh.addEventListener('click', function () { navigator.share({ text: ta.value }).catch(function () {}); });
    box.querySelector('[data-ns-wa]').addEventListener('click', function () { window.open('https://wa.me/?text=' + encodeURIComponent(ta.value), '_blank', 'noopener'); });
    var cp = box.querySelector('[data-ns-copy]');
    cp.addEventListener('click', function () {
      function ok(t) { cp.textContent = t; setTimeout(function () { cp.textContent = L('Copy', 'Kopieer'); }, 1800); }
      ta.select();
      (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(function () { ok(L('Copied', 'Gekopieer')); }, function () { ok(document.execCommand('copy') ? L('Copied', 'Gekopieer') : L('Select and copy', 'Merk en kopieer')); });
    });
  }

  var run = 0, chosen = 0, last = '', wasOut = false;
  function who() { var p = window.MagicLabAuth && window.MagicLabAuth.getProfile && window.MagicLabAuth.getProfile(); return p ? [p.id, p.role, p.grade, p.package, p.cdv_status, p.trial_ends_at].join('|') : ''; }
  async function render() {
    var boxes = [].slice.call(document.querySelectorAll('[data-next-step]')); if (!boxes.length) return;
    var A = window.MagicLabAuth, p = A && A.getProfile && A.getProfile(), mine = ++run;
    last = who();
    function empty() { boxes.forEach(function (b) { b.innerHTML = ''; }); }
    if (!p || p.role !== 'student') return empty();
    try {
      var full = boxes.some(function (b) { return b.dataset.nextStep !== 'trial'; }), t = trial(p), card = '';
      if (!full && !t) return empty();
      var h = await history(p.id);
      if (mine !== run) return;
      if (full && !(t && t.days === 0)) {
        if (h.events.length || Object.keys(h.seen).length || lastHere(p.id)) { var pl = await plan(p.id, h); if (pl.go || pl.weak) card = carryCard(pl); }
        else { var g = +(chosen || p.grade || (window.MLGrade && window.MLGrade.get()) || 0); card = !FIRST[g] ? gradeCard() : await loadSteps(g) ? pickCard(g) : startCard(g); }
      }
      if (mine !== run) return;
      var tc = t ? trialCard(t, h) : '';
      boxes.forEach(function (b) { b.innerHTML = (b.dataset.nextStep === 'trial' ? '' : card) + tc; wire(b); });
      // Just signed up or signed in on this page: the panel is the first thing to see.
      if (wasOut && card && window.scrollY > 0) window.scrollTo(0, 0);
      wasOut = false;
    } catch (e) { console.warn('[next-step]', e); if (mine === run) empty(); }
  }
  window.MLNextStep = { render: render, href: href, FIRST: FIRST };
  document.addEventListener('magiclab:auth:ready', function () { wasOut = !who(); render(); });
  document.addEventListener('magiclab:auth:change', function (e) {
    var ev = e.detail && e.detail.event;
    if (ev === 'SIGNED_OUT') { chosen = 0; wasOut = true; }
    // Supabase says "signed in" again each time the tab comes back: only redraw for a real change.
    if (who() !== last) render();
  });
  // Coming back with the browser's Back button shows the page as it was: refresh it.
  window.addEventListener('pageshow', function (e) { if (e.persisted) render(); });
  if (window.MagicLabAuth && window.MagicLabAuth.getProfile && window.MagicLabAuth.getProfile()) render();
})();
