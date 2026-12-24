/* IEB switch for lessons where the IEB asks for more than CAPS.
   Shows .ieb-block content and builds practice questions from
   window.ML_IEB_QUESTIONS = [{ text, opts, ans, exp }]. */
(function () {
  var af = /\.af\.html$/.test(location.pathname);
  var T = af
    ? { more: 'Kies IEB vir die ekstra eksameninhoud', on: 'Ekstra IEB-inhoud word gewys', head: 'IEB-eksamenvrae', q: 'IEB-vraag ', ok: '✓ Reg! ', bad: '✗ Nie heeltemal nie. ', label: 'Kurrikulum' }
    : { more: 'Choose IEB for the extra exam content', on: 'Extra IEB content is showing', head: 'IEB exam questions', q: 'IEB question ', ok: '✓ Correct! ', bad: '✗ Not quite. ', label: 'Curriculum' };

  var tabs = document.querySelector('.tabs');
  if (!tabs) return;
  var bar = document.createElement('div');
  bar.className = 'ieb-switch';
  bar.innerHTML = '<div class="ieb-switch-wrap" role="group" aria-label="' + T.label + '">' +
    '<button type="button" aria-pressed="true">CAPS</button><button type="button" aria-pressed="false">IEB</button></div><span aria-live="polite">' + T.more + '</span>';
  tabs.parentNode.insertBefore(bar, tabs);
  var btns = bar.querySelectorAll('button'), note = bar.querySelector('span');
  btns.forEach(function (b, i) {
    b.addEventListener('click', function () {
      document.body.classList.toggle('ieb-mode', i === 1);
      btns[0].setAttribute('aria-pressed', String(i === 0));
      btns[1].setAttribute('aria-pressed', String(i === 1));
      note.textContent = i ? T.on : T.more;
    });
  });

  var qs = window.ML_IEB_QUESTIONS || [], host = document.getElementById('questions');
  if (!host || !qs.length) return;
  var box = document.createElement('div');
  box.className = 'ieb-practice';
  box.innerHTML = '<div class="ieb-practice-title">' + T.head + '</div>' + qs.map(function (q, i) {
    return '<div class="q-card"><div class="q-num">' + T.q + (i + 1) + '</div><div class="q-text">' + q.text + '</div><div class="mc-options">' +
      q.opts.map(function (o, k) { return '<button class="mc-opt" data-q="' + i + '" data-o="' + k + '"><span class="opt-letter">' + 'ABCD'[k] + '</span>' + o + '</button>'; }).join('') +
      '</div><div class="feedback"></div></div>';
  }).join('');
  host.parentNode.insertBefore(box, host.nextSibling);
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.mc-opt');
    if (!b || b.disabled) return;
    var q = qs[+b.dataset.q], card = b.closest('.q-card'), all = card.querySelectorAll('.mc-opt'), fb = card.querySelector('.feedback');
    all.forEach(function (x) { x.disabled = true; });
    all[q.ans].classList.add('correct');
    var ok = +b.dataset.o === q.ans;
    if (!ok) b.classList.add('wrong');
    fb.className = 'feedback show ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = (ok ? T.ok : T.bad) + q.exp;
  });
})();
