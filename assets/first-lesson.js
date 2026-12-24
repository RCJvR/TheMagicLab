/* ============================================================
   THE MAGIC LAB — assets/first-lesson.js
   The bar at the foot of a learner's first lesson (opened with ?first=1
   from the homepage or dashboard, see next-step.js). It points to the
   practice questions, counts five answers, then says how it went.
   Loaded by progress.js only when the address has first=1. Answers arrive as
   "ml:answer" events from lesson-results.js and practice-results.js.
   ============================================================ */
(function () {
  'use strict';
  if (window.__mlFirst) return; window.__mlFirst = true;
  var GOAL = 5, n = 0, right = 0, bar = null;
  // Science lessons have an Afrikaans page; Math Magician switches language in place.
  function af() {
    if ((document.documentElement.lang || '').indexOf('af') === 0) return true;
    try { return /\/math-magician\//.test(location.pathname) && localStorage.getItem('ml_lang') === 'af'; } catch (e) { return false; }
  }
  function t(en, a) { return af() ? a : en; }
  function css() {
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = '/assets/next-step.css'; l.setAttribute('data-ml-no-theme', '');
    document.head.appendChild(l);
  }
  function practiceBtn() {
    return document.getElementById('practiceTabBtn') ||
      [].slice.call(document.querySelectorAll('.tab-btn')).filter(function (b) { return /'practice'/.test(b.getAttribute('onclick') || ''); })[0] || null;
  }
  function toQuestions() {
    var b = practiceBtn();
    if (b) { b.click(); setTimeout(function () { b.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 60); draw(); return; }
    var q = [].slice.call(document.querySelectorAll('.quiz-q, .mc-options')).filter(function (x) { return x.offsetParent; })[0];
    if (q) q.scrollIntoView({ block: 'center', behavior: 'smooth' });
    draw();
  }
  var there = false;
  function draw() {
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'fl'; bar.setAttribute('role', 'status'); bar.setAttribute('data-ml-no-theme', '');
      document.body.appendChild(bar);
    }
    var text, btn = '';
    if (n >= GOAL) {
      text = t('You answered five questions and got ' + right + ' right. ', 'Jy het vyf vrae beantwoord en ' + right + ' reg gehad. ')
        + (right >= 4 ? t('Well done!', 'Mooi so!') : t('Do the rest here, or see what comes next.', 'Doen die res hier, of kyk wat volg.'));
      btn = '<a class="fl-btn" href="/dashboard-student.html">' + t('What’s next', 'Wat volg') + '</a>';
    } else if (n || there) text = t(n + ' of ' + GOAL + ' questions answered', n + ' van ' + GOAL + ' vrae beantwoord');
    else {
      text = t('Read the lesson, then answer five questions.', 'Lees die les en beantwoord dan vyf vrae.');
      btn = '<button type="button" class="fl-btn">' + t('Go to the questions', 'Gaan na die vrae') + '</button>';
    }
    bar.innerHTML = '<p>' + text + '</p>' + btn + '<button type="button" class="fl-x" aria-label="' + t('Close', 'Maak toe') + '">×</button>';
    bar.querySelector('.fl-x').addEventListener('click', stop);
    var b = bar.querySelector('button.fl-btn');
    if (b) b.addEventListener('click', function () { there = true; toQuestions(); });
  }
  function stop() { document.removeEventListener('ml:answer', onAnswer); if (bar) bar.remove(); }
  function onAnswer(e) {
    if (n >= GOAL) return;
    n++; if (e.detail && e.detail.ok) right++;
    draw();
  }
  function go() {
    var A = window.MagicLabAuth;
    if (!A || !A.isLoggedIn || !A.isLoggedIn()) return;
    css(); draw();
    document.addEventListener('ml:answer', onAnswer);
  }
  if (window.MagicLabAuth) go(); else document.addEventListener('magiclab:auth:ready', go, { once: true });
})();
