/* The Magic Lab — the learner's own grade ("I'm in Grade…" on the homepage).
 *
 * One value, kept in this browser as `ml-grade`: 4–12, or 0 for "show all grades".
 *   MLGrade.get()       the grade, or 0 when none is chosen
 *   MLGrade.set(g)      store it and fire `ml-grade` on document
 *   MLGrade.once(tool)  the grade, but only the first time this tool asks after it changed.
 *                       A tool with its own grade menu uses this, so the homepage choice opens the
 *                       right grade once and the tool's own menu wins after that.
 * A signed-in learner who has chosen nothing yet starts at the grade on their profile.
 */
(function () {
  'use strict';
  var KEY = 'ml-grade';
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function clean(g) { g = parseInt(g, 10); return g >= 4 && g <= 12 ? g : 0; }
  window.MLGrade = {
    get: function () { return clean(read(KEY)); },
    set: function (g) {
      write(KEY, String(clean(g)));
      document.dispatchEvent(new CustomEvent('ml-grade', { detail: { grade: clean(g) } }));
    },
    once: function (tool) {
      var g = clean(read(KEY)), k = KEY + ':' + tool;
      if (!g || read(k) === String(g)) return 0;
      write(k, String(g));
      return g;
    }
  };
  document.addEventListener('magiclab:auth:ready', function (e) {
    var p = e.detail && e.detail.profile;
    if (read(KEY) === null && p && p.role === 'student' && clean(p.grade)) window.MLGrade.set(p.grade);
  });
})();
