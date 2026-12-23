(function () {
  // The contact link sits in the page, never floating over it: a fixed button
  // covered Next buttons and bottom tabs on phones. Tools with the shared header
  // also have "Email us" / "Ask a question" behind the ? button.
  function init() {
    if (document.querySelector('.ml-contact')) return;
    var af = /^af/.test(document.documentElement.lang || '') || /\.af\.html$/.test(location.pathname);
    var a = document.createElement('a');
    a.className = 'ml-contact';
    a.href = 'mailto:ruhan@themagiclab.co.za?subject=The%20Magic%20Lab%20-%20Suggestion%2FQuestion';
    a.textContent = af ? 'Vrae of voorstelle? Kontak ons' : 'Questions or suggestions? Contact us';

    var footers = document.querySelectorAll('footer, .app-footer');
    var footer = footers[footers.length - 1];
    var body = getComputedStyle(document.body);
    var scrolls = body.display === 'block' && !/hidden|clip/.test(body.overflowY);
    if (footer && footer.querySelector('a[href^="mailto:ruhan@themagiclab"]')) return; // it already has one
    if (!footer && !scrolls) return; // full-screen tools: the ? button carries the link

    var style = document.createElement('style');
    style.textContent =
      '.ml-contact{color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px}' +
      '.ml-contact:hover{text-decoration-thickness:2px}' +
      '.ml-contact:focus-visible{outline:2px solid #6ea8ff;outline-offset:3px;border-radius:3px}' +
      'footer .ml-contact,.app-footer .ml-contact{margin-left:12px}' +
      '.ml-contact-line{padding:28px 20px 32px;text-align:center;font:14px "Cabinet Grotesk","Segoe UI",system-ui,sans-serif;color:#9aa3af}' +
      'html[data-theme="light"] .ml-contact-line{color:#4a525e}' +
      '@media (max-width:640px){.app-footer .ml-contact{margin-left:8px}}' +
      '@media print{.ml-contact,.ml-contact-line{display:none!important}}';
    style.setAttribute('data-ml-no-theme', '');
    document.head.appendChild(style);

    if (footer) { (footer.querySelector('.ml-footer-links, .footer-links') || footer).appendChild(a); return; }
    var line = document.createElement('div');
    line.className = 'ml-contact-line';
    line.appendChild(a);
    document.body.appendChild(line);
  }

  // a note for anyone with an unread message about a teacher request
  var vn = document.createElement('script'); vn.src = '/assets/verify-notify.js'; vn.defer = true; document.head.appendChild(vn);

  if (document.body) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
