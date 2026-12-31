// ============================================================
// THE MAGIC LAB — require-auth.js
// Gate for pages that must not be visible to signed-out visitors, and
// (unless opted out) must not be visible once a user's free trial has
// expired and they're neither CDV-verified nor on a paid package.
// Include AFTER auth.js. Pairs with the inline
//   <script>document.documentElement.style.visibility='hidden';</script>
// placed at the very top of <head> on every gated page, so gated
// content never flashes on screen before the auth check resolves —
// this script is the only thing that makes it visible again.
//
// Pages that must stay reachable even to a signed-in user whose trial
// has lapsed (account.html, payment-success.html, payment-cancelled.html
// — they need to see why they're locked out and finish/manage
// checkout) set `window.MLSkipPaywall = true` in an inline <script>
// before this file loads. They still require sign-in either way.
//
// A handful of sample lessons set `window.MLPublicPreview = true` instead.
// Those are open to everyone, signed in or not: the gate reveals the page
// and gets out of the way. auth.js still loads on them, so the nav knows
// who you are and the sign-up prompt at the foot of the lesson works —
// this flag only says "do not send this visitor away".
//
// Lessons set `window.MLLessonPreview = true` (written by
// scripts/seo-build.py). Anyone without full access — a signed-out
// visitor, a search engine, a member whose trial has lapsed — sees the
// lesson's header and its first section, then a panel inviting them to
// sign up (or to upgrade). The rest is marked .ml-paywalled, which is
// also what the page's structured data names as the members-only part,
// the way Google asks paywalled content to be labelled.
//
// The maths grade pages (math-magician/gr*/index.html) are one page per
// grade that draws a topic at a time. They set MLLessonPreview too: every
// topic then shows its opening question and first section in the same way.
// ============================================================

(function () {
  function reveal() {
    document.documentElement.style.visibility = '';
  }

  // A public sample lesson: show it to everyone and skip every redirect
  // below. Revealed immediately rather than waiting on auth, so a
  // signed-out visitor never stares at a blank page while the session
  // check makes its round trips.
  if (window.MLPublicPreview) {
    reveal();
    return;
  }

  if (window.MLLessonPreview) {
    lessonPreview();
    return;
  }

  function lessonPreview() {
    const maths = /^\/math-magician\/gr\d+\//.test(location.pathname);
    const isAf = () => maths ? !!(window.MLLang && MLLang.getLang() === 'af') : (document.documentElement.lang || '').startsWith('af');
    let marked = false, wall = null, kindNow = '';

    // A maths topic: keep the opening question and the lesson up to its
    // second heading (further when that is only a line or two), and put the
    // panel there. Runs again each time the page draws another topic.
    const TITLE = '.def-box-title,.example-box-title,.ext-box-title';
    function markMaths() {
      document.querySelectorAll('#tabBar, #practicePanel, #workbookPanel, #answerKeyPrintPanel, #sidebar .mx-open').forEach(e => e.classList.add('ml-paywalled'));
      const panel = document.getElementById('lessonPanel'), body = panel && panel.querySelector('.lesson-body');
      if (!body) return false;
      [...panel.children].forEach(k => { if (k.compareDocumentPosition(body) & 2) k.classList.add('ml-paywalled'); });
      if (!body.contains(wall)) {
        const kids = [...body.children].filter(k => !/^(SCRIPT|STYLE)$/.test(k.tagName));
        let words = 0, heads = 0, cut = kids.length;
        for (let i = 0; i < kids.length; i++) {
          const k = kids[i], h = !k.matches('.ex-card,.tip-box') && (k.matches(TITLE) || k.querySelector(TITLE));
          if (h && ++heads > 1 && words >= 45) { cut = i; break; }
          words += (k.textContent.match(/\S+/g) || []).length;
        }
        // a lesson of one long piece is still cut, but never before its first piece
        cut = Math.max(1, Math.min(cut, Math.ceil(kids.length * 0.6)));
        kids.slice(cut).forEach(k => k.classList.add('ml-paywalled'));
        wall = document.createElement('aside');
        wall.className = 'ml-wall';
        wall.addEventListener('click', onWall);
        wall.innerHTML = wallHtml(kindNow);
        if (kids.length) kids[cut - 1].after(wall); else body.appendChild(wall);
      }
      return true;
    }
    function watchMaths() {
      const panel = document.getElementById('lessonPanel');
      if (!panel) { document.addEventListener('DOMContentLoaded', watchMaths, { once: true }); return; }
      const draw = () => { if (document.documentElement.classList.contains('ml-locked') && markMaths()) reveal(); };
      if (!watchMaths.on) { watchMaths.on = true; new MutationObserver(draw).observe(panel, { childList: true }); }
      draw();
      setTimeout(reveal, 5000); // never leave the page blank if a chapter fails to load
    }
    // the sign-in modal when the page has it, the homepage's sign-in otherwise
    function onWall(e) {
      const a = e.target.closest('[data-ml-wall]');
      if (a && window.MagicLabModal) { e.preventDefault(); window.MagicLabModal.open(a.dataset.mlWall); }
    }

    // Which elements are members-only. Lessons with a written lesson tab
    // keep its first section (everything before the second heading);
    // interactive lessons keep only their header.
    function markPaywalled() {
      if (marked) return null;
      marked = true;
      const body = document.querySelector('#tab-lesson .lesson-body');
      if (body) {
        const kids = [...body.children];
        let h2s = 0, cut = -1;
        kids.forEach((k, i) => { if (k.tagName === 'H2' && ++h2s === 2 && cut < 0) cut = i; });
        if (cut < 0) cut = Math.max(1, Math.ceil(kids.length / 2));
        kids.slice(cut).forEach(k => k.classList.add('ml-paywalled'));
        document.querySelectorAll('.tabs, .tab-panel:not(#tab-lesson)').forEach(e => e.classList.add('ml-paywalled'));
        return kids[cut - 1] || body;
      }
      const header = document.querySelector('.lesson-header');
      if (!header) return null;
      const intro = document.querySelector('.ml-open');   // an introduction written for visitors stays open
      for (let node = header; node && node !== document.body; node = node.parentElement) {
        for (let n = node.nextElementSibling; n; n = n.nextElementSibling) {
          if (/^(SCRIPT|STYLE|NAV|FOOTER|NOSCRIPT|LINK)$/.test(n.tagName) || n === intro || n.id === 'ml-main' || n.classList.contains('ml-skip')) continue;
          n.classList.add('ml-paywalled');
        }
      }
      return intro || header;
    }

    function injectStyles() {
      if (document.getElementById('ml-paywall-css')) return;
      const st = document.createElement('style');
      st.id = 'ml-paywall-css';
      st.textContent = `
        .ml-locked .ml-paywalled{display:none!important}
        .ml-locked .ml-toc{display:none!important}
        .ml-locked .ml-open{display:block}
        .ml-open{max-width:760px;margin:0 auto;padding:8px 24px 0;font-size:17px;line-height:1.6}
        .mlp .ml-open{margin:0;padding:8px clamp(18px,3.4vw,54px) 0}.mlp .ml-wall ul{margin-left:0}
        .ml-open h2{font-size:26px;line-height:1.15;margin:18px 0 10px}.ml-open h3{font-size:19px;line-height:1.2;margin:24px 0 8px}
        .ml-open p{margin:0 0 12px}.ml-open ul{margin:0 0 12px;padding-left:22px}.ml-open li{margin:4px 0}
        html:not([lang^=af]) .ml-open [lang=af],html[lang^=af] .ml-open [lang=en]{display:none}
        .ml-locked #lessonPanel .ml-wall ~ *{display:none!important}
        .ml-wall{max-width:640px;margin:36px auto 72px;padding:28px 26px;text-align:center;
          border:1px solid rgba(255,255,255,.14);border-radius:16px;background:rgba(255,255,255,.035);
          font-family:inherit}
        .ml-wall .w-eyebrow{margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:.11em;
          text-transform:uppercase;color:rgba(226,232,240,.55)}
        .ml-wall .w-title{margin:0 0 10px;font-size:23px;font-weight:800;letter-spacing:-.02em;
          color:#e3e8ef;line-height:1.2}
        .ml-wall .w-body{margin:0 auto 20px;max-width:48ch;font-size:14.5px;line-height:1.65;
          color:rgba(226,232,240,.75)}
        .ml-wall .w-btn{display:inline-block;padding:12px 22px;border-radius:10px;background:#f5f7fa;
          color:#08090b;font-weight:700;font-size:14.5px;text-decoration:none}
        .ml-wall .w-alt{display:block;margin-top:14px;font-size:13px;color:rgba(226,232,240,.6)}
        .ml-wall ul{list-style:none;margin:0 auto 22px;padding:0;max-width:40ch;text-align:left;
          font-size:14px;line-height:1.9;color:rgba(226,232,240,.78)}
        .ml-wall li::before{content:"✓  ";color:#4ade80;font-weight:800}`;
      document.head.appendChild(st);
    }

    function wallHtml(kind) {
      const af = isAf();
      const next = encodeURIComponent(location.pathname + location.search);
      if (kind === 'upgrade') {
        return af
          ? `<p class="w-eyebrow">Jou proeftydperk is verby</p><p class="w-title">Kry weer volle toegang.</p>
             <p class="w-body">Kies ’n plan om die res van hierdie les, die simulasies en die oefenvrae oop te maak.</p>
             <a class="w-btn" href="/pricing.html?trial=expired">Sien die planne</a>`
          : `<p class="w-eyebrow">Your free trial has ended</p><p class="w-title">Pick up where you left off.</p>
             <p class="w-body">Choose a plan to open the rest of this lesson, the simulations and the practice questions.</p>
             <a class="w-btn" href="/pricing.html?trial=expired">See plans</a>`;
      }
      return af
        ? `<p class="w-eyebrow">Hou aan lees</p><p class="w-title">Die res van hierdie les is vir lede.</p>
           <ul><li>Die volledige les, in Engels en Afrikaans</li><li>Interaktiewe simulasies</li><li>Oefenvrae en ’n werkboek</li></ul>
           <a class="w-btn" href="/index.html?auth=required&mode=signup&next=${next}" rel="nofollow" data-ml-wall="signup">Skep ’n gratis rekening</a>
           <a class="w-alt" href="/index.html?auth=required&next=${next}" rel="nofollow" data-ml-wall="signin">Het jy reeds ’n rekening? Teken in</a>`
        : `<p class="w-eyebrow">Keep going</p><p class="w-title">The rest of this lesson is for members.</p>
           <ul><li>The full lesson, in English and Afrikaans</li><li>Interactive simulations</li><li>Practice questions and a workbook</li></ul>
           <a class="w-btn" href="/index.html?auth=required&mode=signup&next=${next}" rel="nofollow" data-ml-wall="signup">Create a free account</a>
           <a class="w-alt" href="/index.html?auth=required&next=${next}" rel="nofollow" data-ml-wall="signin">Already have an account? Sign in</a>`;
    }

    function lock(kind) {
      injectStyles();
      kindNow = kind;
      if (maths) {
        document.documentElement.classList.add('ml-locked');
        if (wall) wall.innerHTML = wallHtml(kind);
        watchMaths();
        return;
      }
      const anchor = markPaywalled();
      document.documentElement.classList.add('ml-locked');
      if (!wall) {
        wall = document.createElement('aside');
        wall.className = 'ml-wall';
        wall.addEventListener('click', onWall);
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(wall, anchor.nextSibling);
        else document.body.appendChild(wall);
      }
      wall.innerHTML = wallHtml(kind);
      reveal();
    }

    function unlock() {
      document.documentElement.classList.remove('ml-locked');
      if (wall) { wall.remove(); wall = null; }
      reveal();
    }

    function onAuth(profile) {
      if (!profile) lock('signup');
      else if (!window.MagicLabAuth.hasFullAccess()) lock('upgrade');
      else unlock();
    }

    // No stored session (a first visit, a search engine): show the preview
    // straight away rather than a blank page while auth makes its round
    // trips. With a session, wait for auth so members never see the panel.
    let hasSession = false;
    try { hasSession = Object.keys(localStorage).some(k => /^sb-.+-auth-token$/.test(k)); } catch (e) {}
    if (!hasSession) lock('signup');

    let resolved = false;
    document.addEventListener('magiclab:auth:ready', (e) => { resolved = true; onAuth(e.detail.profile); });
    document.addEventListener('magiclab:auth:change', (e) => onAuth(e.detail.profile));
    (function poll(waited) {
      if (resolved) return;
      if (window.MagicLabAuth && window.MagicLabAuth.getProfile && waited >= 1500) { onAuth(window.MagicLabAuth.getProfile()); return; }
      if (waited >= 20000) { lock('signup'); return; }
      setTimeout(() => poll(waited + 500), 500);
    })(0);
  }

  // Apps with a public page under /tools/: a signed-out visitor goes there
  // (what the tool is, and a way to sign up) instead of a bare sign-in form.
  const TOOL_PAGES = {
    '/code-conjurer.html': 'code-conjurer', '/ai-oracle.html': 'ai-oracle', '/java-genie.html': 'java-genie',
    '/computer-codex.html': 'computer-codex', '/web-wizard.html': 'web-wizard', '/time-turner.html': 'time-turner',
    '/robot-realm/': 'robot-realm', '/robot-realm/index.html': 'robot-realm',
    '/coding-cauldron/': 'coding-cauldron', '/coding-cauldron/index.html': 'coding-cauldron',
    '/spike-spellcaster/': 'spike-spellcaster', '/spike-spellcaster/index.html': 'spike-spellcaster',
  };

  function redirectToSignIn() {
    const tool = TOOL_PAGES[location.pathname];
    if (tool && !(window.MagicLabAuth && window.MagicLabAuth.getProfile && window.MagicLabAuth.getProfile())) {
      location.replace('/tools/' + tool + '.html');
      return;
    }
    const next = encodeURIComponent(location.pathname + location.search);
    // Someone who has never signed in here gets the sign-up form, not "Welcome
    // back" (auth.js leaves the mark). Account pages always ask for sign-in.
    let known = /^\/(account|admin|dashboard|school-admin|payment)/.test(location.pathname);
    try { known = known || !!localStorage.getItem('ml_known'); } catch (e) { known = true; }
    location.replace('/index.html?auth=required' + (known ? '' : '&mode=signup') + '&next=' + next);
  }

  function redirectToPricing() {
    location.replace('/pricing.html?trial=expired');
  }

  function onAuthResolved(profile) {
    if (!profile) { redirectToSignIn(); return; }
    if (!window.MLSkipPaywall && !window.MagicLabAuth.hasFullAccess()) { redirectToPricing(); return; }
    reveal();
  }

  let resolved = false;
  document.addEventListener('magiclab:auth:ready', (e) => { resolved = true; onAuthResolved(e.detail.profile); });

  // Signed out (or trial-expired) while already on a gated page (e.g.
  // clicked "Sign out" in another tab) — kick them out immediately
  // rather than leaving stale content on screen.
  document.addEventListener('magiclab:auth:change', (e) => {
    if (!e.detail.profile) { redirectToSignIn(); return; }
    if (!window.MLSkipPaywall && !window.MagicLabAuth.hasFullAccess()) redirectToPricing();
  });

  // Safety net: if auth.js fails to load entirely (CDN hiccup, offline,
  // etc.) the 'ready' event never fires and the page would stay hidden
  // forever. auth.js's own init chain — load the Supabase script from its
  // CDN, restore the session, fetch the profile row — is several network
  // round trips, which can genuinely take longer than a few seconds on a
  // slow/cold mobile connection (first visit, nothing cached yet). Treating
  // "hasn't finished initializing" the same as "not logged in" was bouncing
  // real signed-in users to the sign-in page on exactly that kind of load —
  // so poll instead of assuming failure at a fixed short timeout, and only
  // give up once window.MagicLabAuth genuinely never shows up.
  (function pollFallback(waited) {
    if (resolved) return;
    if (window.MagicLabAuth) { onAuthResolved(window.MagicLabAuth.getProfile()); return; }
    if (waited >= 20000) { redirectToSignIn(); return; }
    setTimeout(() => pollFallback(waited + 500), 500);
  })(0);
})();
