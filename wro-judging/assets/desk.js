// WRO judges' desk. Everything a judge does is written to this device first and
// sent to the server when it can be reached, so losing the venue's Wi-Fi never
// loses a score. A run is { team_id, round, outcome, answers, points, time_ms,
// judge, save_id, version } plus, on this device only:
//   pending: true   not yet on the server
//   clash: {run}    someone else saved this round first; a judge must choose
//   refused: code   the server said no (event closed, team removed)
(function () {
  'use strict';
  var W = window.WROJ, esc = W.esc, $ = function (id) { return document.getElementById(id); };

  // ---- state ----
  var state;
  try { state = JSON.parse(localStorage.getItem(W.STORE)); } catch (e) { state = null; }
  if (!state) state = { judge: '', open: null, practice: null, event: null };
  function save() {
    try { localStorage.setItem(W.STORE, JSON.stringify(state)); }
    catch (e) { W.toast('This device can’t store scores. Turn off private browsing or free up space.'); }
  }
  function D() { return state.open && state[state.open]; }           // what's open: { event, teams, runs, drafts, code? }
  function shared() { return state.open === 'event'; }
  function key(team, round) { return team + ':' + round; }
  function run(team, round) { var r = D().runs[key(team, round)]; return r && r.outcome !== 'void' ? r : null; }
  function newPractice() {
    var teams = [];
    W.CATEGORIES.forEach(function (c) { for (var i = 1; i <= 6; i++) teams.push({ id: W.uuid(), category: c.id, no: i, name: 'Team ' + i }); });
    // Keep team names typed into the first version of this page.
    try {
      var old = JSON.parse(localStorage.getItem('wro-judging-v1'));
      if (old && old.teams) {
        teams = [];
        Object.keys(old.teams).forEach(function (cat) { old.teams[cat].forEach(function (n, i) { teams.push({ id: W.uuid(), category: cat, no: i + 1, name: n }); }); });
        state.judge = state.judge || old.judge || '';
      }
    } catch (e) { /* start with the samples */ }
    return { event: { name: 'Practice', season: '2026', rounds: 2 }, teams: teams, runs: {}, drafts: {} };
  }

  // ---- talking to the server ----
  var offline = false, flushing = false;
  function waiting() { return Object.keys(state.event ? state.event.runs : {}).map(function (k) { return state.event.runs[k]; }).filter(function (r) { return r.pending; }); }
  function flush() {
    if (flushing || !state.event) return Promise.resolve();
    var ev = state.event, next = waiting().filter(function (r) { return !r.clash && !r.refused; })[0];
    if (!next) return Promise.resolve();
    flushing = true;
    var k = key(next.team_id, next.round), sent = next.save_id;
    var body = {}; ['team_id', 'round', 'outcome', 'answers', 'points', 'time_ms', 'judge', 'save_id', 'version'].forEach(function (f) { body[f] = next[f]; });
    return W.rpc('wro_judge_save', { p_code: ev.code, p_run: body }).then(function (res) {
      offline = false;
      var now = ev.runs[k];
      if (now.save_id !== sent) {             // edited again while this was on its way
        if (res.ok) now.version = res.run.version;
      } else if (res.ok) ev.runs[k] = res.run;
      else if (!res.run || res.run.outcome === 'void') now.version = res.run ? res.run.version : 0; // deleted meanwhile: ours stands
      else now.clash = res.run;
      return true;
    }, function (e) {
      if (e.offline) { offline = true; return false; }
      ev.runs[k].refused = e.code; return true;
    }).then(function (more) {
      flushing = false; save(); refresh();
      return more ? flush() : null;
    });
  }
  function pull() {
    var ev = state.event; if (!ev || !shared()) return Promise.resolve();
    return W.rpc('wro_judge_open', { p_code: ev.code }).then(function (res) {
      if (state.event !== ev) return;
      offline = false; ev.lost = false;
      merge(ev, res); save(); refresh();
    }, function (e) { if (e.offline) offline = true; else if (e.code === 'bad_code') ev.lost = true; refresh(); });
  }
  function merge(ev, res) {
    if (ev.event && ev.event.closed && !res.event.closed) waiting().forEach(function (r) { if (r.refused === 'event_closed') delete r.refused; });
    ev.event = res.event; ev.teams = res.teams;
    var runs = {};
    res.runs.forEach(function (r) { runs[key(r.team_id, r.round)] = r; });
    Object.keys(ev.runs).forEach(function (k) {
      var mine = ev.runs[k];
      if (mine.pending && !(runs[k] && runs[k].save_id === mine.save_id)) runs[k] = mine;
    });
    ev.runs = runs;
  }
  function tick() { if (shared() && !document.hidden) flush().then(pull); }
  setInterval(tick, 10000);
  window.addEventListener('online', tick);
  document.addEventListener('visibilitychange', tick);

  function renderSync() {
    var el = $('sync'); el.hidden = !state.open; if (!state.open) return;
    var cls = '', text = 'This device only';
    if (shared()) {
      var w = waiting(), stuck = w.filter(function (r) { return r.clash; }).length, no = w.filter(function (r) { return r.refused; }).length;
      if (state.event.lost) { cls = 'bad'; text = 'Judge code changed'; }
      else if (stuck) { cls = 'bad'; text = stuck + (stuck === 1 ? ' score needs' : ' scores need') + ' a decision'; }
      else if (no) { cls = 'bad'; text = no + (no === 1 ? ' score' : ' scores') + ' not accepted' + (state.event.event.closed ? ': scoring closed' : ''); }
      else if (w.length) { cls = 'wait'; text = w.length + (offline ? ' saved here, no connection' : ' sending'); }
      else if (offline) { cls = 'wait'; text = 'No connection'; }
      else { cls = 'ok'; text = 'All scores sent'; }
    }
    el.className = 'sync ' + cls; if (el.textContent !== text) el.textContent = text;
  }

  // ---- start ----
  $('joinForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var code = $('codeIn').value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    if (code.length !== 8) { $('joinErr').textContent = 'A judge code has 8 letters and numbers.'; return; }
    $('joinErr').textContent = ''; $('joinBtn').disabled = true;
    W.rpc('wro_judge_open', { p_code: code }).then(function (res) {
      var ev = { code: code, event: null, teams: [], runs: {}, drafts: {} };
      merge(ev, res); state.event = ev; state.open = 'event'; offline = false; save(); $('codeIn').value = ''; go('');
    }).catch(function (err) { $('joinErr').textContent = W.message(err); })
      .then(function () { $('joinBtn').disabled = false; });
  });
  $('practiceBtn').addEventListener('click', function () {
    if (!state.practice) state.practice = newPractice();
    state.open = 'practice'; save(); go('');
  });
  $('leaveBtn').addEventListener('click', function () {
    if (shared()) {
      var n = waiting().filter(function (r) { return !r.refused; }).length, d = Object.keys(state.event.drafts).length, no = waiting().length - n;
      if (n) { W.toast(n + (n === 1 ? ' score hasn’t' : ' scores haven’t') + ' reached the server yet. Stay in the event until they have.'); return; }
      if (no && !confirm('The server didn’t accept ' + no + (no === 1 ? ' score' : ' scores') + '. Leave and lose ' + (no === 1 ? 'it' : 'them') + '?')) return;
      if (d && !confirm('You have ' + d + (d === 1 ? ' unfinished score sheet' : ' unfinished score sheets') + '. Leave and discard?')) return;
      state.event = null;
    }
    state.open = null; save(); go('');
  });

  // ---- age groups ----
  function counts(cat) {
    var d = D(), teams = d.teams.filter(function (t) { return t.category === cat; }), done = 0;
    teams.forEach(function (t) { for (var r = 1; r <= d.event.rounds; r++) if (run(t.id, r)) done++; });
    return { teams: teams.length, done: done, total: teams.length * d.event.rounds };
  }
  function renderCats() {
    var ev = D().event;
    $('eventName').textContent = ev.name;
    $('eventLede').textContent = shared()
      ? (ev.closed ? 'Scoring is closed for this event.' : 'Pick the age group you’re judging. Scores are shared with every judge at this event.')
      : 'Try the score sheet out. These scores stay on this device.';
    if (document.activeElement !== $('judgeName')) $('judgeName').value = state.judge;
    $('leaveBtn').textContent = shared() ? 'Leave this event' : 'Stop practising';
    $('catList').innerHTML = W.CATEGORIES.map(function (c) {
      var i = W.info(ev.season, c.id), n = counts(c.id), pct = n.total ? Math.round(100 * n.done / n.total) : 0;
      return '<button type="button" class="cat' + (i.sheet ? '' : ' off') + '" data-cat="' + c.id + '" style="--cat:' + c.hue + '"><div>' +
        '<div class="cat-name"><i></i>' + esc(i.name) + '</div><span class="cat-theme">' + esc(i.title) + '</span>' +
        '<div class="cat-meta"><span>' + n.teams + (n.teams === 1 ? ' team' : ' teams') + '</span>' +
        (i.sheet ? '<span class="meter" aria-hidden="true"><b style="width:' + pct + '%"></b></span><span>' + n.done + ' of ' + n.total + ' rounds scored</span>' : '<span>Score sheet not added yet</span>') +
        '</div></div>' + W.CHEV + '</button>';
    }).join('');
  }
  $('catList').addEventListener('click', function (e) { var b = e.target.closest('.cat'); if (b) go(b.dataset.cat); });
  $('judgeName').addEventListener('input', function (e) { state.judge = e.target.value; $('judgeErr').textContent = ''; save(); });

  // ---- teams ----
  var cat = null, filter = 'all';
  function renderTeams() {
    var d = D(), i = W.info(d.event.season, cat), n = counts(cat), q = $('search').value.trim().toLowerCase(), html = '';
    $('teamsTitle').textContent = i.title; $('crumbNow').textContent = i.name;
    $('tallyNum').textContent = n.done + ' / ' + n.total;
    $('noSheet').hidden = !!i.sheet; $('closedNote').hidden = !d.event.closed; $('editBtn').hidden = shared();
    d.teams.filter(function (t) { return t.category === cat; }).sort(function (a, b) { return a.no - b.no; }).forEach(function (t) {
      var done = 0, runs = '';
      for (var r = 1; r <= d.event.rounds; r++) {
        var ru = run(t.id, r), label = 'Not started', cls = '';
        if (ru) { done++; label = ru.outcome === 'scored' ? ru.points + ' pts' : outcomeName(ru.outcome); cls = ' done'; }
        if (d.drafts[key(t.id, r)]) { label = 'In progress'; cls = ' live'; }
        if (ru && ru.pending && !ru.clash && shared()) cls += ' sending';
        if (ru && ru.clash) { label = 'Two scores'; cls = ' clash'; }
        runs += '<span class="run' + cls + '"><small>Round ' + r + '</small><b>' + esc(label) + '</b></span>';
      }
      var all = done === d.event.rounds;
      if (filter === 'todo' && all || filter === 'done' && !all) return;
      if (q && (t.no + ' ' + t.name).toLowerCase().indexOf(q) < 0) return;
      html += '<li><button type="button" class="team" data-t="' + t.id + '"><span class="team-no">' + t.no + '</span><span class="team-name">' + esc(t.name) +
        '</span><span class="runs">' + runs + '</span>' + W.CHEV + '</button></li>';
    });
    $('teamList').innerHTML = html;
    $('emptyMsg').hidden = !!html;
    $('emptyMsg').textContent = n.teams ? 'No teams match.' : shared() ? 'The organiser hasn’t added teams for this age group yet.' : 'No teams yet.';
  }
  $('search').addEventListener('input', renderTeams);
  document.querySelector('.chips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    filter = b.dataset.f; chips(); renderTeams();
  });
  function chips() { document.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.f === filter)); }); }
  function teamById(id) { return D().teams.filter(function (t) { return t.id === id; })[0]; }
  function outcomeName(o) { return { absent: 'Didn’t run', disqualified: 'Disqualified', scored: 'Scored' }[o]; }
  function runText(r) { return (r.outcome === 'scored' ? r.points + ' pts · ' + W.fmtTime(r.time_ms) : outcomeName(r.outcome)); }

  $('teamList').addEventListener('click', function (e) {
    var b = e.target.closest('.team'); if (!b) return;
    var t = teamById(b.dataset.t), d = D(), html = '';
    if (!W.info(d.event.season, cat).sheet) { W.toast('The score sheet for this age group hasn’t been added yet.'); return; }
    $('runSub').textContent = 'Team ' + t.no; $('runTitle').textContent = t.name;
    for (var r = 1; r <= d.event.rounds; r++) {
      var ru = run(t.id, r), st = d.drafts[key(t.id, r)] ? 'In progress' : ru ? (ru.clash ? 'Two scores: choose one' : runText(ru)) : 'Not started';
      html += '<button type="button" data-r="' + r + '">Round ' + r + '<span>' + esc(st) + '</span></button>';
    }
    $('runPick').innerHTML = html; $('runDialog').dataset.t = t.id; $('runDialog').showModal();
  });
  $('runPick').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var id = $('runDialog').dataset.t, r = +b.dataset.r, ru = run(id, r);
    $('runDialog').close();
    if (ru && ru.clash) return openClash(id, r);
    if (!state.judge.trim()) { go(''); $('judgeErr').textContent = 'Fill in your name first. It’s kept with each score.'; $('judgeName').focus(); return; }
    go(cat + '/' + id + '/' + r);
  });

  function openClash(id, r) {
    var ru = run(id, r), t = teamById(id);
    $('clashSub').textContent = t.name + ' · Round ' + r;
    $('clashPick').innerHTML = [['theirs', ru.clash], ['mine', ru]].map(function (x) {
      return '<button type="button" data-pick="' + x[0] + '">' + esc(x[1].judge) + (x[0] === 'mine' ? ' (this device)' : '') + '<span>' + esc(runText(x[1])) + '</span></button>';
    }).join('');
    $('clashDialog').dataset.k = key(id, r); $('clashDialog').showModal();
  }
  $('clashPick').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = $('clashDialog').dataset.k, ru = D().runs[k];
    if (b.dataset.pick === 'theirs') D().runs[k] = ru.clash;
    else { ru.version = ru.clash.version; ru.save_id = W.uuid(); delete ru.clash; }
    save(); $('clashDialog').close(); refresh(); flush();
  });

  // ---- score sheet ----
  var cur = null; // { team, round, k, sheet }
  function draft() { return D().drafts[cur.k]; }
  function openSheet(teamId, round) {
    var team = teamById(teamId), i = team && W.info(D().event.season, team.category);
    if (!team || !i.sheet || !(round >= 1 && round <= D().event.rounds)) return false;
    cur = { team: team, round: round, k: key(teamId, round), sheet: i.sheet };
    if (!draft()) {
      var ru = D().runs[cur.k], live = run(teamId, round);
      // Not saved as a draft until something is changed, so looking is harmless.
      cur.fresh = { answers: live && live.outcome === 'scored' ? Object.assign({}, live.answers) : {},
        timeMs: live && live.outcome === 'scored' ? live.time_ms : null, startedAt: null, version: ru ? ru.version : 0 };
    }
    return true;
  }
  function sheetData() { return draft() || cur.fresh; }
  function change(fn) {
    if (D().event.closed) { W.toast(W.message({ code: 'event_closed' })); renderSheet(); return; }
    var s = sheetData(); fn(s); D().drafts[cur.k] = s; save(); renderSheet();
  }
  function renderSheet() {
    var s = sheetData(), res = W.evaluate(cur.sheet, s.answers), saved = run(cur.team.id, cur.round), focus = document.activeElement && document.activeElement.dataset.f;
    $('crumbCat').textContent = W.info(D().event.season, cat).name; $('crumbCat').dataset.go = cat;
    $('sheetSub').textContent = 'Team ' + cur.team.no + ' · Round ' + cur.round + (saved ? ' · saved: ' + runText(saved) + ' by ' + saved.judge : '');
    $('sheetTeam').textContent = cur.team.name;
    $('sheetBody').innerHTML = cur.sheet.categories.map(function (c) {
      return '<div class="sec"><div class="sec-head"><h3>' + esc(c.name) + '</h3><span>' + res.byCat[c.id] + ' pts</span></div>' + c.items.map(function (it) {
        var v = s.answers[it.id], ctl, sub = '';
        function opt(val, big, small, on) {
          return '<button type="button" role="radio" aria-checked="' + on + '" data-id="' + it.id + '" data-v="' + val + '" data-f="' + it.id + '|' + val + '"><b>' + big + '</b>' + esc(small) + '</button>';
        }
        if (it.type === 'tristate') ctl = it.states.map(function (x) { return opt(x.value, x.points, x.label, v === x.value); }).join('');
        else if (it.type === 'checkbox') ctl = opt('0', 0, 'No', v === false) + opt('1', it.points, 'Yes', v === true);
        if (ctl) ctl = '<div class="opts" role="radiogroup" aria-label="' + esc(it.label) + '">' + ctl + '</div>';
        else {
          sub = '<small>' + it.points + (it.points === 1 ? ' point' : ' points') + ' each, up to ' + it.maxCount + '</small>';
          ctl = '<div class="count"><button type="button" data-id="' + it.id + '" data-step="-1" data-f="' + it.id + '|-" aria-label="One fewer: ' + esc(it.label) + '"' + (v === 0 ? ' disabled' : '') + '>−</button>' +
            '<input inputmode="numeric" data-id="' + it.id + '" data-f="' + it.id + '|n" value="' + (v == null ? '' : v) + '" aria-label="' + esc(it.label) + '" placeholder="–">' +
            '<button type="button" data-id="' + it.id + '" data-step="1" data-f="' + it.id + '|+" aria-label="One more: ' + esc(it.label) + '"' + (v >= it.maxCount ? ' disabled' : '') + '>+</button><span>' + W.itemPoints(it, v) + ' pts</span></div>';
        }
        return '<div class="item' + (cur.showMissing && v == null ? ' missing' : '') + '"><div class="item-label">' + esc(it.label) + sub + '</div>' + ctl + '</div>';
      }).join('') + '</div>';
    }).join('');
    if (focus) { var f = document.querySelector('[data-f="' + CSS.escape(focus) + '"]'); if (f) f.focus({ preventScroll: true }); }
    $('totalNum').textContent = res.points;
    $('totalSub').textContent = 'of ' + cur.sheet.maxScore + (res.missing.length ? ' · ' + res.missing.length + ' still to fill in' : '');
    $('discardBtn').hidden = !draft(); $('voidBtn').hidden = !saved;
    if (document.activeElement !== $('timeIn')) $('timeIn').value = s.timeMs == null ? '' : W.fmtTime(s.timeMs);
    renderClock();
  }
  function itemById(id) { var hit; cur.sheet.categories.forEach(function (c) { c.items.forEach(function (it) { if (it.id === id) hit = it; }); }); return hit; }
  $('sheetBody').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var it = itemById(b.dataset.id);
    change(function (s) {
      // The first tap on − records a definite 0.
      if (b.dataset.step) s.answers[it.id] = Math.max(0, Math.min(it.maxCount, (s.answers[it.id] || 0) + +b.dataset.step));
      else s.answers[it.id] = it.type === 'checkbox' ? b.dataset.v === '1' : b.dataset.v;
    });
  });
  $('sheetBody').addEventListener('change', function (e) {
    var it = itemById(e.target.dataset.id), t = e.target.value.trim(); if (!it) return;
    change(function (s) {
      if (!/^\d+$/.test(t)) delete s.answers[it.id];
      else { s.answers[it.id] = Math.min(it.maxCount, +t); if (+t > it.maxCount) W.toast('There are only ' + it.maxCount + '.'); }
    });
  });
  $('sheetBody').addEventListener('focusin', function (e) { if (e.target.select) e.target.select(); });
  $('restBtn').addEventListener('click', function () {
    change(function (s) {
      W.evaluate(cur.sheet, s.answers).missing.forEach(function (id) {
        var it = itemById(id);
        s.answers[id] = it.type === 'counter' ? 0 : it.type === 'checkbox' ? false : it.states.filter(function (x) { return !x.points; })[0].value;
      });
    });
  });

  // timer: start moment is stored, so a refresh doesn't stop the clock
  function elapsed(s) { return Math.min(cur.sheet.timeMs, Math.max(0, Date.now() - s.startedAt)); }
  function renderClock() {
    if (!cur) return;
    var s = sheetData(), ms = s.startedAt ? elapsed(s) : s.timeMs || 0;
    $('clock').textContent = W.fmtTime(ms); $('clock').classList.toggle('up', ms >= cur.sheet.timeMs);
    $('timerBtn').textContent = s.startedAt ? 'Stop' : 'Start timer';
    $('timerBtn').hidden = !s.startedAt && s.timeMs != null;
    if (s.startedAt && ms >= cur.sheet.timeMs) { stopTimer(); W.toast('Time’s up.'); }
  }
  function stopTimer() { change(function (s) { s.timeMs = Math.round(elapsed(s) / 10) * 10; s.startedAt = null; }); $('timeErr').textContent = ''; }
  setInterval(function () { if (cur && sheetData().startedAt) renderClock(); }, 50);
  $('timerBtn').addEventListener('click', function () {
    if (sheetData().startedAt) stopTimer();
    else change(function (s) { s.startedAt = Date.now(); s.timeMs = null; });
  });
  $('timerReset').addEventListener('click', function () {
    var s = sheetData(); if (!s.startedAt && s.timeMs == null) return;
    if (!confirm('Clear the time for this round?')) return;
    change(function (x) { x.startedAt = null; x.timeMs = null; });
  });
  $('timeIn').addEventListener('change', function () {
    var t = this.value.trim(), ms = t ? W.parseTime(t) : null;
    if (t && ms == null) { $('timeErr').textContent = 'Write the time like 1:41 or 1:41.35.'; return; }
    if (ms > cur.sheet.timeMs) { $('timeErr').textContent = 'A run can’t be longer than ' + W.fmtTime(cur.sheet.timeMs) + '.'; return; }
    $('timeErr').textContent = ''; this.blur();
    change(function (s) { s.timeMs = ms; s.startedAt = null; });
  });

  // ---- check and save ----
  var toSave = null;
  $('reviewBtn').addEventListener('click', function () {
    var s = sheetData(), res = W.evaluate(cur.sheet, s.answers);
    if (D().event.closed) return W.toast(W.message({ code: 'event_closed' }));
    if (s.startedAt) return W.toast('Stop the timer first.');
    if (res.missing.length) {
      cur.showMissing = true; renderSheet();
      document.querySelector('.item.missing').scrollIntoView({ block: 'center' });
      return W.toast(res.missing.length + (res.missing.length === 1 ? ' item' : ' items') + ' still to fill in.');
    }
    if (res.problems.length) return W.toast(res.problems[0]);
    if ($('timeErr').textContent) return $('timeIn').focus();
    if (s.timeMs == null) { $('timeErr').textContent = 'Fill in the time.'; $('timeIn').focus(); return; }
    review('scored', res, W.finalTime(cur.sheet, res, s.timeMs), s);
  });
  document.querySelectorAll('[data-out]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (D().event.closed) return W.toast(W.message({ code: 'event_closed' }));
      review(b.dataset.out, { points: 0 }, cur.sheet.timeMs, sheetData());
    });
  });
  function review(outcome, res, ms, s) {
    var gone = outcome === 'void';
    toSave = { outcome: outcome, points: res.points, time_ms: ms, answers: outcome === 'scored' ? s.answers : {}, version: s.version };
    $('reviewSub').textContent = 'Team ' + cur.team.no + ' · Round ' + cur.round;
    $('reviewTitle').textContent = cur.team.name;
    $('reviewBig').hidden = gone;
    $('reviewBig').innerHTML = '<div>Points<b>' + res.points + '</b></div><div>Time<b>' + W.fmtTime(ms) + '</b></div>';
    $('reviewNote').textContent = gone ? 'This removes the saved score, and the round goes back to not started.'
      : outcome === 'absent' ? 'The team didn’t run this round. It counts as 0 points at full time.'
      : outcome === 'disqualified' ? 'This round counts as 0 points at full time.'
      : ms !== s.timeMs ? 'No task was solved, so the round is recorded at full time.' : '';
    $('reviewNote').hidden = !$('reviewNote').textContent;
    $('reviewSum').innerHTML = outcome !== 'scored' ? '' : cur.sheet.categories.map(function (c) {
      return '<tr class="cat-row"><td>' + esc(c.name) + '</td><td>' + res.byCat[c.id] + '</td></tr>' + c.items.map(function (it) {
        var v = s.answers[it.id], say = it.type === 'counter' ? v + ' × ' + it.points : it.type === 'checkbox' ? (v ? 'Yes' : 'No') : it.states.filter(function (x) { return x.value === v; })[0].label;
        return '<tr class="sub-row"><td>' + esc(it.label) + ': ' + esc(say) + '</td><td>' + W.itemPoints(it, v) + '</td></tr>';
      }).join('');
    }).join('');
    $('agreeText').textContent = outcome === 'scored' ? 'The team has seen this score and agrees' : 'I’m sure';
    $('agree').checked = false; $('saveBtn').disabled = true;
    $('saveBtn').textContent = gone ? 'Delete score' : 'Save score';
    $('reviewDialog').showModal(); $('reviewDialog').scrollTop = 0;
  }
  $('agree').addEventListener('change', function () { $('saveBtn').disabled = !this.checked; });
  $('saveBtn').addEventListener('click', function () {
    var d = D();
    d.runs[cur.k] = Object.assign(toSave, { team_id: cur.team.id, round: cur.round, judge: state.judge.trim() || 'Judge', save_id: W.uuid(), updated_at: new Date().toISOString() });
    if (shared()) d.runs[cur.k].pending = true;
    delete d.drafts[cur.k];
    save(); $('reviewDialog').close();
    W.toast(cur.team.name + ', round ' + cur.round + (toSave.outcome === 'void' ? ': score deleted.' : ': ' + toSave.points + ' points saved.'));
    go(cat); flush();
  });
  $('discardBtn').addEventListener('click', function () {
    if (!confirm('Discard what you’ve filled in on this sheet?')) return;
    delete D().drafts[cur.k]; save(); go(cat);
  });

  // ---- practice teams ----
  $('editBtn').addEventListener('click', function () {
    $('editText').value = D().teams.filter(function (t) { return t.category === cat; }).sort(function (a, b) { return a.no - b.no; }).map(function (t) { return t.no + ' ' + t.name; }).join('\n');
    $('editErr').textContent = ''; $('editDialog').showModal();
  });
  $('editSave').addEventListener('click', function () {
    var d = D(), p = W.parseTeams($('editText').value, cat, d.teams.filter(function (t) { return t.category === cat; }));
    if (p.duplicate != null) { $('editErr').textContent = 'Team number ' + p.duplicate + ' can’t be used twice.'; return; }
    d.teams = d.teams.filter(function (t) { return t.category !== cat; }).concat(p.teams);
    p.removed.forEach(function (t) { Object.keys(d.runs).forEach(function (k) { if (k.indexOf(t.id) === 0) delete d.runs[k]; }); });
    save(); $('editDialog').close(); renderTeams();
  });

  // ---- moving around ----
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]'); if (g) go(g.dataset.go);
    if (e.target.closest('[data-close]') || e.target.tagName === 'DIALOG') e.target.closest('dialog').close();
  });
  function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
  function show(id) { ['viewStart', 'viewCats', 'viewTeams', 'viewSheet'].forEach(function (v) { $(v).hidden = v !== id; }); }
  function route() {
    document.querySelectorAll('dialog[open]').forEach(function (d) { d.close(); });
    cur = null; $('timeErr').textContent = '';
    var p = location.hash.slice(1).split('/');
    if (!D()) show('viewStart');
    else if (!W.CATEGORIES.some(function (c) { return c.id === p[0]; })) show('viewCats');
    else {
      if (cat !== p[0]) { filter = 'all'; $('search').value = ''; chips(); }
      cat = p[0]; show(p[1] && openSheet(p[1], +p[2]) ? 'viewSheet' : 'viewTeams');
    }
    refresh(); window.scrollTo(0, 0);
  }
  // Redraws whichever view is showing. The open sheet is left alone: fresh data
  // from other judges must never disturb one being filled in.
  function refresh() {
    var d = D();
    renderSync();
    $('brandSub').textContent = d ? d.event.name : 'WRO scoring';
    $('resultsLink').href = 'results.html' + (shared() ? '?desk' : d ? '?practice' : '') + (d && cat ? '#' + cat : '');
    if (!d) return;
    if (!$('viewCats').hidden) renderCats();
    else if (!$('viewTeams').hidden) renderTeams();
    else if (!$('viewSheet').hidden && $('sheetTeam').dataset.k !== location.hash) { cur.showMissing = false; renderSheet(); }
    $('sheetTeam').dataset.k = $('viewSheet').hidden ? '' : location.hash;
  }
  window.addEventListener('hashchange', route);
  route(); tick();
})();
