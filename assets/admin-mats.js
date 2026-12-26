// ============================================================
// THE MAGIC LAB — admin: team logins for the WRO mat planner
// The "Mat planner" section of admin.html. Everything goes through the
// mat-teams Edge Function, which checks for itself that the caller is the
// admin. Passwords exist here only while the cards are on the screen.
// ============================================================
(function () {
  'use strict';
  const MATS = [['elementary', 'Elementary', 'elementary'], ['junior', 'Junior', 'junior'], ['senior', 'Senior', '']];
  const SITE = 'themagiclab.co.za/wro-mat-planner/';
  const $ = (id) => document.getElementById(id);
  const esc = window.escapeHtml;
  let teams = null, cards = [];

  async function call(body) {
    const { data, error } = await window.MagicLabAuth._supabase().functions.invoke('mat-teams', { body });
    if (!error) return data;
    let why = '';
    try { why = (await error.context.json()).error; } catch (e) { /* no answer at all */ }
    throw new Error(why || 'The server did not answer. Check the internet and try again.');
  }
  const day = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
  const matTicks = (on) => '<span class="mt-mats" role="group" aria-label="Mats">' + MATS.map(([k, n]) =>
    `<label class="mt-mat"><input type="checkbox" value="${k}"${on.includes(k) ? ' checked' : ''}><span>${n}</span></label>`).join('') + '</span>';
  const ticked = (el) => [...el.querySelectorAll('.mt-mat input:checked')].map((i) => i.value);

  // ── The form: one row for each team ──
  function addRow(name = '', mats, after) {
    const rows = $('mtRows'), last = rows.lastElementChild;
    const row = document.createElement('div');
    row.className = 'mt-row';
    row.innerHTML = `<input class="mt-in" type="text" maxlength="60" aria-label="Team name" placeholder="Team name" autocomplete="off">
      ${matTicks(mats || (last ? ticked(last) : []))}
      <button type="button" class="mt-x" aria-label="Remove this team"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
    row.firstElementChild.value = name;
    if (after) after.after(row); else rows.appendChild(row);
    return row;
  }
  const filled = () => [...$('mtRows').children].map((r) => ({ name: r.firstElementChild.value.trim(), mats: ticked(r) })).filter((t) => t.name);
  function count() {
    const n = filled().length;
    $('mtMake').textContent = n > 1 ? `Make ${n} logins` : 'Make login';
    const home = /^(curro durbanville|cdv)$/i.test($('mtSchool').value.trim());
    $('mtSchoolNote').textContent = home || !$('mtSchool').value.trim()
      ? 'Curro Durbanville teams also get the whole Magic Lab.'
      : 'Teams of other schools get the planner and the free tools.';
  }
  const say = (el, text, bad) => { el.textContent = text; el.classList.toggle('bad', !!bad); };

  $('mtRows').addEventListener('input', count);
  $('mtSchool').addEventListener('input', count);
  $('mtRows').addEventListener('click', (e) => {
    const x = e.target.closest('.mt-x');
    if (!x) return;
    if ($('mtRows').children.length > 1) x.closest('.mt-row').remove(); else x.closest('.mt-row').firstElementChild.value = '';
    count();
  });
  $('mtRows').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || !e.target.matches('.mt-in')) return;
    e.preventDefault();
    addRow('', ticked(e.target.closest('.mt-row')), e.target.closest('.mt-row')).firstElementChild.focus();
  });
  // A list pasted from Excel, Word or a message becomes one row for each name.
  $('mtRows').addEventListener('paste', (e) => {
    const names = (e.clipboardData.getData('text') || '').split(/[\r\n\t]+/).map((s) => s.trim()).filter(Boolean);
    if (!e.target.matches('.mt-in') || names.length < 2) return;
    e.preventDefault();
    let row = e.target.closest('.mt-row');
    const mats = ticked(row);
    names.forEach((n, i) => { if (i === 0) row.firstElementChild.value = n; else row = addRow(n, mats, row); });
    count();
  });
  $('mtAdd').addEventListener('click', () => { addRow().firstElementChild.focus(); count(); });

  $('mtForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const list = filled(), msg = $('mtMsg'), btn = $('mtMake');
    if (!list.length) return say(msg, 'Type a team name first.', true);
    const none = list.find((t) => !t.mats.length);
    if (none) return say(msg, `Tick at least one mat for ${none.name}.`, true);
    btn.disabled = true;
    say(msg, list.length > 1 ? 'Making the logins…' : 'Making the login…');
    try {
      const r = await call({ action: 'create', teams: list, school: $('mtSchool').value.trim(), ends_on: $('mtEnds').value || null });
      showCards(r.made);
      say(msg, r.failed.map((f) => `${f.name}: ${f.error}`).join(' '), true);
      $('mtRows').innerHTML = '';
      if (r.failed.length) r.failed.forEach((f) => addRow(f.name, list.find((t) => t.name === f.name)?.mats)); else addRow();
      await load();
      if (r.made.length) toCards();
    } catch (err) { say(msg, err.message, true); }
    btn.disabled = false;
    count();
  });

  // ── The cards: the only moment a password can be read ──
  const cardHtml = (c) => `<div class="mt-card"><h4>${esc(c.team_name)}</h4><dl>
      <dt>Username</dt><dd class="k">${esc(c.username)}</dd>
      <dt>Password</dt><dd class="k">${esc(c.password)}</dd>
      ${MATS.filter(([k]) => c.mats.includes(k)).map(([, n, p]) => `<dt>${n}</dt><dd>${SITE}${p}</dd>`).join('')}
      ${c.ends_on ? `<dt>Open until</dt><dd>${day(c.ends_on)}</dd>` : ''}</dl></div>`;
  function showCards(made) {
    cards = made.concat(cards.filter((c) => !made.some((m) => m.user_id === c.user_id)));
    $('mtNew').hidden = !cards.length;
    $('mtCards').innerHTML = cards.map(cardHtml).join('');
    $('mtCopied').textContent = '';
  }
  const toCards = () => $('mtNew').scrollIntoView({ block: 'start' }); // after the page has its new length
  $('mtPrintBtn').addEventListener('click', () => {
    const p = document.createElement('div');
    p.id = 'mtPrint';
    p.setAttribute('data-ml-no-theme', '');
    p.innerHTML = cards.map(cardHtml).join('');
    document.body.append(p);
    document.body.classList.add('mt-printing');
    addEventListener('afterprint', () => { p.remove(); document.body.classList.remove('mt-printing'); }, { once: true });
    print();
  });
  $('mtCopy').addEventListener('click', async () => {
    const text = cards.map((c) => `${c.team_name}\nUsername: ${c.username}\nPassword: ${c.password}\n` +
      MATS.filter(([k]) => c.mats.includes(k)).map(([, n, p]) => `${n}: https://${SITE}${p}`).join('\n')).join('\n\n');
    try { await navigator.clipboard.writeText(text); $('mtCopied').textContent = 'Copied.'; }
    catch (e) { $('mtCopied').textContent = 'The browser did not allow copying. Print the cards instead.'; }
  });
  $('mtDone').addEventListener('click', () => { cards = []; showCards([]); });

  // ── The teams there are ──
  function teamHtml(t) {
    const until = t.ends_on ? `Until ${day(t.ends_on)}` : '';
    return `<div class="card mt-team${t.active ? '' : ' off'}" data-id="${esc(t.user_id)}">
      <div class="card-info"><div class="card-name">${esc(t.team_name)}</div>
        <div class="card-meta">${[t.username, t.school, until, t.active ? '' : 'Switched off'].filter(Boolean).map(esc).join(' · ')}</div></div>
      ${matTicks(t.mats)}
      <div class="card-actions"><button class="btn" data-do="password">New password</button>
        <button class="btn" data-do="active">${t.active ? 'Switch off' : 'Switch on'}</button></div>
      <p class="mt-say" role="status"></p></div>`;
  }
  function render() {
    const q = $('mtFind').value.trim().toLowerCase();
    const rows = teams.filter((t) => !q || `${t.team_name} ${t.username} ${t.school}`.toLowerCase().includes(q));
    $('mtFind').hidden = teams.length < 8;
    $('mtCount').textContent = teams.length ? `Teams (${teams.length})` : 'Teams';
    $('mtList').innerHTML = rows.length ? rows.map(teamHtml).join('')
      : `<div class="empty-state">${teams.length ? 'No team matches that.' : 'No teams yet. Type the first team name above.'}</div>`;
  }
  async function load() {
    try { teams = (await call({ action: 'list' })).teams; render(); }
    catch (err) { $('mtList').innerHTML = `<div class="empty-state">${esc(err.message)}</div>`; }
  }
  $('mtFind').addEventListener('input', render);

  $('mtList').addEventListener('change', async (e) => {
    const card = e.target.closest('.mt-team'), t = teams.find((x) => x.user_id === card.dataset.id);
    const mats = ticked(card), note = card.querySelector('.mt-say');
    if (!mats.length) { e.target.checked = true; note.textContent = 'A team needs at least one mat. To close the planner for them, switch the team off.'; return; }
    card.querySelectorAll('input').forEach((i) => { i.disabled = true; });
    note.textContent = 'Saving…';
    try { await call({ action: 'update', user_id: t.user_id, mats, ends_on: t.ends_on }); t.mats = mats; note.textContent = 'Saved.'; }
    catch (err) { note.textContent = err.message; card.querySelectorAll('input').forEach((i) => { i.checked = t.mats.includes(i.value); }); }
    card.querySelectorAll('input').forEach((i) => { i.disabled = false; });
  });
  $('mtList').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-do]');
    if (!b) return;
    const card = b.closest('.mt-team'), t = teams.find((x) => x.user_id === card.dataset.id), note = card.querySelector('.mt-say');
    if (b.dataset.do === 'password' && !b.dataset.sure) { // the old one is gone for good, so ask once
      b.dataset.sure = '1'; b.textContent = 'Yes, make it';
      note.textContent = 'The old password will stop working.';
      return;
    }
    card.querySelectorAll('button').forEach((x) => { x.disabled = true; });
    try {
      if (b.dataset.do === 'password') { showCards((await call({ action: 'password', user_id: t.user_id })).made); render(); toCards(); }
      else { await call({ action: 'active', user_id: t.user_id, active: !t.active }); t.active = !t.active; render(); }
    } catch (err) { note.textContent = err.message; card.querySelectorAll('button').forEach((x) => { x.disabled = false; }); }
  });

  addRow('', []);
  count();
  window.loadMatTeams = () => { if (teams === null) load(); };
})();
