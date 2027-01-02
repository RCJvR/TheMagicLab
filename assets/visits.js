/* The Magic Lab — anonymous visit counter.
 *
 * Counts visits and page views for the "Visits" tab on admin.html. Loaded by
 * theme.js, and directly by the few pages that do not use theme.js.
 *
 * Kept out on purpose: names, emails, user ids, and anything after "?" or "#"
 * in the address. No cookies and nothing in localStorage. The visit number is
 * random, lives in sessionStorage, and is gone when the tab closes, so nobody
 * can be followed from one visit to the next. privacy.html describes this;
 * change both together. Database side: supabase-site-visits.sql.
 *
 * Not counted: the admin, bots, previews on a computer, embedded pages, and
 * browsers that ask not to be tracked.
 */
(function () {
  'use strict';
  if (window.MLVisits) return;
  var API = 'https://hrnodxqvyxzhfexkzeji.supabase.co/rest/v1/rpc/';
  var ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhybm9keHF2eXh6aGZleGt6ZWppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3MDc3NTQsImV4cCI6MjA5NTI4Mzc1NH0.wT1QoZZITE0iMYnievwSEDhiFU1wtV2Y3lmzGDVgzWI';
  var ADMIN = '31a201b0-f426-455a-973a-b1862001b748';
  var AUTH_KEY = 'sb-hrnodxqvyxzhfexkzeji-auth-token';
  var KEY = 'ml-visit', IDLE = 30 * 60 * 1000;

  window.MLVisits = { signedUp: function () {} };

  var ua = navigator.userAgent || '';
  if (!/(^|\.)themagiclab\.co\.za$/.test(location.hostname)) return;
  if (window.top !== window.self || navigator.webdriver) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  if (/bot|crawl|spider|slurp|lighthouse|headless|facebookexternalhit|preview/i.test(ua)) return;
  if (!window.fetch || !window.crypto || !crypto.getRandomValues) return;

  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    var b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }

  // Only "is somebody signed in, and is it the admin" is read here. Neither the
  // account nor its token is sent.
  function account() {
    try {
      var s = JSON.parse(localStorage.getItem(AUTH_KEY));
      return s && s.user ? s.user.id : '';
    } catch (e) { return ''; }
  }

  function send(fn, body) {
    try {
      fetch(API + fn, {
        method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'application/json', apikey: ANON, Authorization: 'Bearer ' + ANON },
        body: JSON.stringify(body)
      }).catch(function () {});
    } catch (e) {}
  }

  var SITES = [['instagram', /(^|\.)instagram\.com$/], ['tiktok', /(^|\.)tiktok\.com$/], ['facebook', /(^|\.)(facebook\.com|fb\.me)$/],
    ['whatsapp', /(^|\.)(whatsapp\.com|wa\.me)$/], ['youtube', /(^|\.)(youtube\.com|youtu\.be)$/], ['google', /(^|\.)google\.[a-z.]+$|^com\.google\./], ['bing', /(^|\.)bing\.com$/]];
  function clean(v) { return String(v || '').toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60); }
  function source(q) {
    var named = clean(q.get('utm_source'));
    if (named) return { ig: 'instagram', fb: 'facebook', tt: 'tiktok' }[named] || named;
    if (/Instagram/.test(ua)) return 'instagram';
    if (/TikTok|musical_ly|BytedanceWebview/i.test(ua)) return 'tiktok';
    if (/FBAN|FBAV/.test(ua)) return 'facebook';
    var host = '';
    try { host = new URL(document.referrer).hostname.toLowerCase(); } catch (e) {}
    if (!host || /(^|\.)themagiclab\.co\.za$/.test(host)) return 'direct';
    for (var i = 0; i < SITES.length; i++) if (SITES[i][1].test(host)) return SITES[i][0];
    return clean(host.replace(/^www\./, '')) || 'direct';
  }
  function device() {
    if (/iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'tablet';
    return /Mobi|iPhone|iPod|Android/i.test(ua) ? 'phone' : 'computer';
  }

  var memory = null;
  function visit() {
    var v = null, now = Date.now();
    try { v = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { v = memory; }
    if (!v || !v.id || now - v.at > IDLE) {
      var q = new URLSearchParams(location.search);
      v = { id: uuid(), src: source(q), cmp: clean(q.get('utm_campaign')) };
    }
    v.at = now; memory = v;
    try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
    return v;
  }

  // Active time: seconds while the page is showing and something was touched,
  // typed or scrolled in the last two minutes.
  var view = '', secs = 0, sent = 0, touched = 0;
  function open() {
    var who = account();
    view = ''; secs = sent = 0; touched = Date.now();
    if (who === ADMIN) return;
    var v = visit();
    view = uuid();
    send('log_page_view', {
      p_visit: v.id, p_view: view, p_path: location.pathname.replace(/index\.html$/, '').slice(0, 200),
      p_source: v.src, p_campaign: v.cmp || null, p_device: device(),
      p_lang: /^af/i.test(document.documentElement.lang || '') ? 'af' : 'en', p_signed_in: !!who
    });
  }
  function leave() {
    if (!view || secs <= sent) return;
    sent = secs;
    visit();
    send('log_page_time', { p_view: view, p_seconds: secs });
  }
  function start() {
    open();
    setInterval(function () {
      if (view && document.visibilityState === 'visible' && Date.now() - touched < 120000) secs += 1;
    }, 1000);
    ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'].forEach(function (t) {
      addEventListener(t, function () { touched = Date.now(); }, { passive: true, capture: true });
    });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') leave(); });
    addEventListener('pagehide', leave);
    addEventListener('pageshow', function (e) { if (e.persisted) open(); });
  }

  // auth.js calls this when an account has been created.
  window.MLVisits.signedUp = function () { if (view) send('log_visit_signup', { p_visit: visit().id }); };

  if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true });
  else start();
})();
