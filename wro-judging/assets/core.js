// WRO scoring — shared by the judges' desk, the results page and the organiser
// page: points, ranking, times, and talking to the server. Exposes: window.WROJ

window.WROJ = (function () {
  'use strict';

  var URL_BASE = 'https://hrnodxqvyxzhfexkzeji.supabase.co';
  // The site's public key (same as auth.js). Judges need no account, so these
  // pages call the database functions directly instead of loading auth.js.
  var ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhybm9keHF2eXh6aGZleGt6ZWppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3MDc3NTQsImV4cCI6MjA5NTI4Mzc1NH0.wT1QoZZITE0iMYnievwSEDhiFU1wtV2Y3lmzGDVgzWI';

  var CATEGORIES = [
    { id: 'elementary', hue: 'var(--t-math)' },
    { id: 'junior',     hue: 'var(--t-web)' },
    { id: 'senior',     hue: 'var(--t-robot)' }
  ];
  function info(season, cat) {
    var s = (window.WRO_SHEETS[season] || {})[cat] || { name: cat, theme: '', sheet: null };
    return { id: cat, name: s.name, title: s.theme || 'RoboMission ' + s.name, sheet: s.sheet };
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function uuid() {
    if (window.crypto.randomUUID) return window.crypto.randomUUID();
    var b = window.crypto.getRandomValues(new Uint8Array(16));
    b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
    var h = [].map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join('-');
  }

  // ---- times: whole milliseconds inside, m:ss.hh on screen ----
  function fmtTime(ms) {
    if (ms == null) return '–:––';
    var cs = Math.round(ms / 10), m = Math.floor(cs / 6000), s = Math.floor(cs / 100) % 60, h = cs % 100;
    return m + ':' + ('0' + s).slice(-2) + '.' + ('0' + h).slice(-2);
  }
  // Accepts 1:41, 1:41.35, 101 or 101.35 (also with a decimal comma).
  function parseTime(text) {
    var m = String(text).trim().replace(',', '.').match(/^(?:(\d{1,2}):([0-5]?\d)|(\d{1,3}))(\.\d{1,3})?$/);
    if (!m) return null;
    var sec = m[3] != null ? +m[3] : +m[1] * 60 + +m[2];
    return Math.round((sec + (m[4] ? +('0' + m[4]) : 0)) * 100) * 10;
  }

  // ---- points ----
  function itemPoints(item, v) {
    if (v == null) return 0;
    if (item.type === 'tristate') return (item.states.filter(function (s) { return s.value === v; })[0] || { points: 0 }).points;
    if (item.type === 'counter') return Math.max(0, Math.min(item.maxCount, v)) * item.points;
    return v ? item.points : 0;
  }
  function evaluate(sheet, answers) {
    var out = { points: 0, taskPoints: 0, missing: [], problems: [], byCat: {} };
    sheet.categories.forEach(function (c) {
      var sum = 0;
      c.items.forEach(function (it) {
        if (answers[it.id] == null) out.missing.push(it.id);
        sum += itemPoints(it, answers[it.id]);
      });
      out.byCat[c.id] = sum; out.points += sum;
      if (!c.bonus) out.taskPoints += sum;
    });
    (sheet.limits || []).forEach(function (l) {
      var n = l.items.reduce(function (a, id) { return a + (answers[id] || 0); }, 0);
      if (n > l.max) out.problems.push(l.message);
    });
    return out;
  }
  // NO_TASK_TIME: a run that solves no task is recorded at the full time, so a
  // quick empty run can't win a tie on time.
  function finalTime(sheet, result, timeMs) { return result.taskPoints > 0 ? Math.min(timeMs, sheet.timeMs) : sheet.timeMs; }

  // ---- ranking: best round's points, then its time, then the second-best
  // round's points and time, and so on. Still level = same place. ----
  function rank(teams, runs) {
    var rows = teams.map(function (t) {
      var mine = runs.filter(function (r) { return r.team_id === t.id && r.outcome !== 'void'; });
      return { team: t, runs: mine, order: mine.slice().sort(byRun), place: null };
    });
    function byRun(a, b) { return b.points - a.points || a.time_ms - b.time_ms; }
    function cmp(a, b) {
      for (var i = 0; i < Math.max(a.order.length, b.order.length); i++) {
        if (!a.order[i]) return 1;
        if (!b.order[i]) return -1;
        var d = byRun(a.order[i], b.order[i]); if (d) return d;
      }
      return 0;
    }
    rows.sort(function (a, b) { return cmp(a, b) || a.team.no - b.team.no; });
    rows.forEach(function (r, i) {
      if (r.order.length) r.place = i && cmp(rows[i - 1], r) === 0 ? rows[i - 1].place : i + 1;
    });
    return rows;
  }

  // ---- server ----
  // Rejects with { offline: true } when it couldn't be reached (try again
  // later) or { code: '...' } when it answered no.
  function rpc(name, args, token) {
    var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, 12000);
    return fetch(URL_BASE + '/rest/v1/rpc/' + name, {
      method: 'POST', signal: ctl.signal,
      headers: { 'Content-Type': 'application/json', apikey: ANON, Authorization: 'Bearer ' + (token || ANON) },
      body: JSON.stringify(args || {})
    }).then(function (r) {
      return r.text().then(function (t) {
        clearTimeout(timer);
        var body = null; try { body = t ? JSON.parse(t) : null; } catch (e) { /* a proxy or login page */ }
        if (r.ok && (body !== null || t === 'null')) return body;
        if (r.status >= 500 || r.status === 429 || r.ok || !body) throw { offline: true };
        throw { code: body.message || 'error' };
      });
    }, function () { clearTimeout(timer); throw { offline: true }; });
  }
  // The signed-in organiser's token, where auth.js keeps it.
  function token() {
    try { return JSON.parse(localStorage.getItem('sb-' + URL_BASE.split('/')[2].split('.')[0] + '-auth-token')).access_token || null; }
    catch (e) { return null; }
  }
  var MESSAGES = {
    bad_code: 'That judge code isn’t in use. Check it with the organiser.',
    event_closed: 'The organiser has closed scoring for this event.',
    no_team: 'This team has been removed from the event.',
    bad_round: 'This event has fewer rounds than that.',
    not_organiser: 'Only teacher accounts can run events.',
    round_has_scores: 'That round already has scores, so it can’t be removed.',
    team_has_scores: 'A team that already has scores can’t be removed.',
    no_event: 'That event no longer exists.'
  };
  function message(err) {
    if (err && err.offline) return 'No connection to the server. Check the Wi-Fi and try again.';
    var c = err && (err.code in MESSAGES ? err.code : err.message);
    if (MESSAGES[c]) return MESSAGES[c];
    if (/could not find the function|PGRST202/i.test(c || '')) return 'Shared scoring hasn’t been switched on for this site yet.';
    if (/duplicate key.*no|wro_teams_event_id/i.test(c || '')) return 'Two teams have the same number.';
    return 'Something went wrong. Please try again.';
  }

  var CHEV = '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3600);
  }
  // One team per line, optionally "12 Team name". Unnumbered lines get the next free number.
  function parseTeams(text, category, old) {
    var used = {}, left = old.slice(), rows = [], errors = [];
    text.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (line) {
      var m = line.match(/^(\d{1,4})[\s.,;:)\t-]+(.+)$/);
      rows.push({ no: m ? +m[1] : null, name: (m ? m[2] : line).trim().slice(0, 80) });
    });
    rows.forEach(function (r) { if (r.no != null) { if (!r.no || used[r.no]) errors.push(r.no); used[r.no] = true; } });
    var next = 1;
    rows.forEach(function (r) { if (r.no == null) { while (used[next]) next++; r.no = next; used[next] = true; } });
    // Keep a team's identity (and scores) through a rename or a renumber:
    // same number and name first, then same name, then same number.
    [function (r, o) { return o.no === r.no && o.name === r.name; },
     function (r, o) { return o.name === r.name; },
     function (r, o) { return o.no === r.no; }].forEach(function (same) {
      rows.forEach(function (r) {
        if (r.id) return;
        for (var i = 0; i < left.length; i++) if (same(r, left[i])) { r.id = left.splice(i, 1)[0].id; return; }
      });
    });
    rows.forEach(function (r) { if (!r.id) r.id = uuid(); r.category = category; });
    return { teams: rows, duplicate: errors.length ? errors[0] : null, removed: left };
  }

  return { CATEGORIES: CATEGORIES, info: info, esc: esc, uuid: uuid, fmtTime: fmtTime, parseTime: parseTime,
    itemPoints: itemPoints, evaluate: evaluate, finalTime: finalTime, rank: rank, rpc: rpc, token: token, message: message,
    toast: toast, CHEV: CHEV, parseTeams: parseTeams, STORE: 'wro-desk-v2' };
})();
