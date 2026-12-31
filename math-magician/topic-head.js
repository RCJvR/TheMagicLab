/* The Magic Lab — math-magician/topic-head.js
   A grade page holds every topic at its own address (?topic=101). This gives
   each address its own title, description and canonical link, so that search
   engines and shared links see the topic and not only "Grade 10 Mathematics".
   scripts/seo-build.py lists the same addresses in sitemap.xml. */
(function () {
  var g = (/\/gr(\d+)\//.exec(location.pathname) || [])[1];
  if (!g) return;
  var q = new URLSearchParams(location.search).get('topic'), asked = /^\d+$/.test(q || '');
  var link = document.createElement('link');
  link.rel = 'canonical';
  link.href = 'https://themagiclab.co.za/math-magician/gr' + g + '/index.html' + (asked ? '?topic=' + q : '');
  document.head.appendChild(link);
  function paint(panel) {
    var h = panel.querySelector('.lesson-heading'), p = panel.querySelector('.lesson-body p');
    if (!h || !asked) return;
    var af = window.MLLang && MLLang.getLang() === 'af', name = h.textContent.trim();
    document.title = name + (af ? ' | Graad ' + g + ' Wiskunde' : ' | Grade ' + g + ' Maths') + ' | The Magic Lab';
    var d = document.querySelector('meta[name="description"]'), t = p ? p.textContent.trim().replace(/\s+/g, ' ') : '';
    if (!d || !t) return;
    t = (af ? 'Graad ' + g + ' Wiskunde: ' : 'Grade ' + g + ' Maths: ') + name + '. ' + t;
    d.content = t.length > 180 ? t.slice(0, 180).replace(/\s+\S*$/, '…') : t;
  }
  document.addEventListener('DOMContentLoaded', function () {
    var panel = document.getElementById('lessonPanel');
    if (!panel) return;
    new MutationObserver(function () {
      // choosing another topic in the page: the title follows it from here on
      paint(panel);
    }).observe(panel, { childList: true });
  });
})();
