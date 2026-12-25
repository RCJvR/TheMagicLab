/* The Magic Lab — what the three Test Tome teacher pages share: Version dashboard, Results by version, Compare versions.
   Load it after auth.js and before the page's own script. */
window.TomeTeacher = (function () {
  'use strict';
  var BASE = 'assets/test-tome/';
  // for the tests that do not carry their own topic names
  var TOPICS = { html: 'HTML & CSS', excel: 'Excel', ct: 'Computational thinking', java: 'Java (jGRASP)', freecad: 'FreeCAD', tinkercad: 'TinkerCAD & Arduino', other: 'Other', life: 'Life and Living', matter: 'Matter and Materials', energy: 'Energy and Change', earth: 'Planet Earth and Beyond' };
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function cls(p) { return p >= 70 ? 'p-hi' : p >= 50 ? 'p-mid' : 'p-lo'; }
  function median(a) { var s = a.slice().sort(function (x, y) { return x - y; }), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : Math.round((s[n / 2 - 1] + s[n / 2]) / 2)) : 0; }
  function mean(a) { return Math.round(a.reduce(function (s, x) { return s + x; }, 0) / a.length); }
  function passed(a) { return pct(a.filter(function (x) { return x >= 50; }).length, a.length); }
  function day(d) { return d ? new Date(d).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; }
  function meter(p, plain) { return '<span class="tp-m"><i style="width:' + p + '%"></i></span><span' + (plain ? '' : ' class="' + cls(p) + '"') + '>' + p + '%</span>'; }
  function json(f) { return fetch(BASE + f, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(f); return r.json(); }); }
  // the same rule as maxMarks in test-tome.html: change both together
  function maxMarks(q) {
    var n = q.type === 'match' || q.type === 'pairs' ? q.pairs.length : q.type === 'order' ? q.steps.length : q.type === 'fill' || q.type === 'blank' ? q.blanks.length :
      q.type === 'label' ? q.labels.length : q.type === 'written' ? (q.pointMarks ? q.pointMarks.reduce(function (a, b) { return a + b; }, 0) : (q.points || []).length) || 1 : 1;
    return q.marks || n;
  }
  function topic(k, qz) { return (qz && qz.topics && qz.topics[k]) || TOPICS[k] || k; }
  function db() {
    return new Promise(function (res) {
      if (window.MagicLabAuth && MagicLabAuth._supabase) return res(MagicLabAuth._supabase());
      document.addEventListener('magiclab:auth:ready', function () { res(MagicLabAuth._supabase()); }, { once: true });
    });
  }
  // a wide table scrolls sideways, also with the keyboard
  function table(label, head, rows) {
    return '<div class="tp-scroll" tabindex="0" role="region" aria-label="' + esc(label) + '"><table class="tp-t"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }
  function heads(a) { return a.map(function (x) { return '<th scope="col">' + x + '</th>'; }).join(''); }
  function sortHeads(cols, sort) {
    return cols.map(function (c) {
      var on = sort.k === c[0];
      return '<th scope="col"' + (on ? ' aria-sort="' + (sort.d > 0 ? 'ascending' : 'descending') + '"' : '') + '><button type="button" data-k="' + c[0] + '">' + c[1] + (on ? (sort.d > 0 ? ' ▲' : ' ▼') : '') + '</button></th>';
    }).join('');
  }
  function onSort(box, f) {
    [].forEach.call(box.querySelectorAll('th button[data-k]'), function (b) {
      b.addEventListener('click', function () { f(b.dataset.k); var again = box.querySelector('th button[data-k="' + b.dataset.k + '"]'); if (again) again.focus({ preventScroll: true }); });
    });
  }
  // the tests with versions, in the order of the manifest: { set, grade, title, versions: [{ id, version, file }] }
  function sets() {
    return json('manifest.json').then(function (m) {
      var by = {}, order = [];
      (m.quizzes || []).filter(function (x) { return x.set && x.version; }).forEach(function (x) {
        if (!by[x.set]) { by[x.set] = { set: x.set, grade: +x.grade, title: String(x.title || x.subject).replace(/^Grade \d+ /, '').replace(/ \(?Version [A-Z]\)?$/, ''), versions: [] }; order.push(x.set); }
        by[x.set].versions.push({ id: x.id, version: x.version, file: x.file });
      });
      return order.map(function (k) { by[k].versions.sort(function (a, b) { return a.version < b.version ? -1 : 1; }); return by[k]; });
    });
  }
  function find(list, id) { return list.filter(function (s) { return s.set === id; })[0]; }
  // The list of tests, grouped by grade. The chosen test goes into the address and the links, so it stays chosen on the next page.
  function picker(sel, list, first, f) {
    var g = {}; list.forEach(function (s) { (g[s.grade] = g[s.grade] || []).push(s); });
    sel.innerHTML = Object.keys(g).sort(function (a, b) { return a - b; }).map(function (k) {
      return '<optgroup label="Grade ' + k + '">' + g[k].map(function (s) { return '<option value="' + esc(s.set) + '">Grade ' + k + ' ' + esc(s.title) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
    var asked = new URLSearchParams(location.search).get('set');
    sel.value = (find(list, asked) || find(list, first) || list[0]).set;
    function keep() {
      var q = '?set=' + encodeURIComponent(sel.value);
      history.replaceState(null, '', location.pathname + q);
      [].forEach.call(document.querySelectorAll('[data-keep]'), function (a) { a.setAttribute('href', a.dataset.keep + q); });
    }
    keep();
    sel.addEventListener('change', function () { keep(); f(); });
  }
  function sessionPicker(sel, sessions, set, results, ids) {
    var used = {}; results.forEach(function (r) { if (ids[r.quiz_id]) used[r.session_id] = 1; });
    var was = sel.value, mine = sessions.filter(function (s) { return s.quiz_set === set || used[s.id]; });
    sel.innerHTML = '<option value="">All sessions</option>' + mine.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(s.title) + '</option>'; }).join('');
    sel.value = mine.some(function (s) { return String(s.id) === was; }) ? was : '';
  }
  // the test that was written last, so the page opens on something to look at
  function latestSet(list, results) {
    var of = {}, r = results.filter(Boolean).slice().sort(function (a, b) { return a.created_at < b.created_at ? 1 : -1; });
    list.forEach(function (s) { s.versions.forEach(function (v) { of[v.id] = s.set; }); });
    r = r.filter(function (x) { return of[x.quiz_id]; })[0];
    return r && of[r.quiz_id];
  }
  function results() {
    return db().then(function (c) { return Promise.all([c.from('tome_sessions').select('id,title,quiz_set,created_at'), c.from('tome_results').select('*').order('created_at', { ascending: false })]); }).then(function (r) {
      if (r[0].error || r[1].error) throw (r[0].error || r[1].error);
      return { sessions: r[0].data || [], results: r[1].data || [] };
    });
  }
  // run the page once the account is known, for teachers only
  function start(msg, run) {
    var done = false;
    function failed() { msg.textContent = 'This page could not load. Check your internet connection and reload the page.'; }
    function go() {
      if (done || !(window.MagicLabAuth && MagicLabAuth.isTeacher)) return;
      done = true;
      if (!MagicLabAuth.isTeacher()) { msg.textContent = 'This page is for teachers.'; return; }
      run().then(function () { msg.textContent = ''; }).catch(failed);
    }
    document.addEventListener('magiclab:auth:ready', go);
    document.addEventListener('magiclab:auth:change', go);
    setTimeout(go, 1500);
  }
  return { $: $, esc: esc, pct: pct, cls: cls, median: median, mean: mean, passed: passed, day: day, meter: meter, json: json, maxMarks: maxMarks, topic: topic, table: table, heads: heads, sortHeads: sortHeads, onSort: onSort,
    sets: sets, find: find, picker: picker, sessionPicker: sessionPicker, latestSet: latestSet, results: results, start: start };
})();
