// ============================================================
// THE MAGIC LAB — the lock on each WRO mat
//
// Every planner page says which mat it is (<html data-mat="junior">) and lists
// its scripts as <script type="text/plain" data-planner>, which the browser
// does not run. This file asks the server which mats the signed-in account may
// open (my_mats(), see supabase-mat-access.sql). If this one is among them it
// starts those scripts in order; otherwise the planner never starts and the
// visitor sees the mat and a way to sign in.
//
// Competition halls often have no internet. So a "yes" is remembered on the
// computer for a week, for that account only: the planner opens at once and
// keeps working offline. When the server can be reached, its answer wins.
// Signing out forgets it.
// ============================================================
(function () {
  'use strict';
  const root = document.documentElement, MAT = root.dataset.mat;
  const MATS = { elementary: ['Elementary', 'elementary.html'], junior: ['Junior', 'junior.html'], senior: ['Senior', 'index.html'] };
  const KEY = 'wro-mats', KEEP = 7 * 86400000;
  const HELP = 'ask your coach, or write to <a href="mailto:ruhan@themagiclab.co.za">ruhan@themagiclab.co.za</a>.';
  let wall = null, started = false, open = false, asked = 0;

  // The account whose session is stored on this computer, or null.
  function storedUser() {
    try {
      const k = Object.keys(localStorage).find((x) => /^sb-.+-auth-token$/.test(x));
      return k ? JSON.parse(localStorage.getItem(k)).user.id : null;
    } catch (e) { return null; }
  }
  const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Johannesburg' });
  function remembered() {
    try {
      const m = JSON.parse(localStorage.getItem(KEY)), age = Date.now() - m.at;
      if (!m || m.uid !== storedUser() || age < 0 || age > KEEP) return [];
      return m.mats.filter((x) => !x.ends_on || x.ends_on >= today()).map((x) => x.mat);
    } catch (e) { return []; }
  }
  const remember = (uid, mats) => { try { localStorage.setItem(KEY, JSON.stringify({ uid, mats, at: Date.now() })); } catch (e) { /* private window */ } };
  const forget = () => { try { localStorage.removeItem(KEY); } catch (e) { /* private window */ } };

  function unlock() {
    open = true;
    root.classList.remove('mat-locked');
    if (wall) { wall.remove(); wall = null; }
    if (started) return;
    started = true;
    document.querySelectorAll('script[data-planner]').forEach((s) => {
      const real = document.createElement('script');
      real.src = s.getAttribute('src');
      real.async = false; // run in the order of the page
      document.body.appendChild(real);
    });
  }

  function lock(kind, mats) {
    open = false;
    root.classList.add('mat-locked');
    const name = MATS[MAT][0], others = (mats || []).filter((m) => MATS[m]);
    const list = others.map((m) => MATS[m][0]).join(' mat and the ');
    const say = {
      wait: ['Checking your login', '', '', ''],
      signin: ['Sign in to plan on this mat',
        `Measure distances, plan your robot’s path and get starter code for the ${name} mat. It is open to teams with a login.`,
        '<button type="button" class="mat-btn" data-do="signin">Sign in</button>', 'No login yet? ' + HELP[0].toUpperCase() + HELP.slice(1)],
      other: [`Your login does not open the ${name} mat`, `It opens the ${list} mat.`,
        others.map((m) => `<a class="mat-btn" href="${MATS[m][1]}">Open the ${MATS[m][0]} mat</a>`).join(''), 'Do you need this one too? ' + HELP[0].toUpperCase() + HELP.slice(1)],
      none: ['Your login does not open the mat planner', 'The planner is open to teams with a team login.', '', 'Do you need one? ' + HELP[0].toUpperCase() + HELP.slice(1)],
      retry: ['Your login could not be checked', 'Check the internet connection, then try again.',
        '<button type="button" class="mat-btn" data-do="retry">Try again</button>', ''],
    }[kind];
    if (!wall) {
      wall = document.createElement('section');
      wall.className = 'mat-wall';
      wall.setAttribute('aria-live', 'polite');
      wall.innerHTML = `<div></div><img src="img/gamemat-${MAT}.jpg" alt="The ${name} game mat, seen from above" width="2000" height="968">`;
      wall.addEventListener('click', (e) => {
        const b = e.target.closest('[data-do]');
        if (!b) return;
        if (b.dataset.do === 'retry') location.reload();
        else if (window.MagicLabModal) window.MagicLabModal.open('signin');
      });
      document.getElementById('ml-main').after(wall);
    }
    const [title, body, action, small] = say;
    wall.dataset.kind = kind;
    wall.firstElementChild.innerHTML = `<h2>${title}</h2>` + (body ? `<p>${body}</p>` : '') +
      (action ? `<div class="mat-actions">${action}</div>` : '') + (small ? `<p class="mat-small">${small}</p>` : '');
  }

  async function check() {
    const auth = window.MagicLabAuth, turn = ++asked;
    if (!auth.isLoggedIn()) {
      // A stored session that could not be renewed means no internet, not signed out.
      if (storedUser()) { if (!open) lock('retry'); return; }
      forget();
      lock('signin');
      return;
    }
    const uid = auth.getSession().user.id;
    let data, error;
    try { ({ data, error } = await auth._supabase().rpc('my_mats')); } catch (e) { error = e; }
    if (turn !== asked) return; // a newer check is on its way
    if (error || !Array.isArray(data)) { if (!open) lock('retry'); return; }
    const mats = data.map((r) => r.mat);
    remember(uid, data);
    if (mats.includes(MAT)) unlock(); else lock(mats.length ? 'other' : 'none', mats);
  }

  if (remembered().includes(MAT)) unlock();
  else if (!storedUser()) lock('signin');
  else setTimeout(() => { if (!open && !wall) lock('wait'); }, 500);

  // After auth.js has finished with the event: it holds a lock while it speaks.
  const later = () => setTimeout(check, 0);
  document.addEventListener('magiclab:auth:ready', later);
  document.addEventListener('magiclab:auth:change', later);
  if (window.MagicLabAuth) later();
  setTimeout(() => { if (!window.MagicLabAuth && !open) lock('retry'); }, 20000);
})();
