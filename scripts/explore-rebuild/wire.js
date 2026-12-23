// Wire an old Science Sage lesson page (EN + AF) to a shared explore-kit module.
// node scripts/explore-rebuild/wire.js config.json
// config: { page: 'science-sage/gr9/x/y', module: 'name', attr: 'data-x="y"' (optional),
//   from: 'text that starts the old sim code', to: 'text just after it (kept)',
//   keepFrom: 'text' (optional, keeps the block holding it, e.g. a PhET embed),
//   predict: {en, af} (optional, replaces the "Then test it" text), intro: {en, af} (optional, replaces the intro <p>) }
const fs = require('fs');
const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
for (const af of [0, 1]) {
  const p = cfg.page + (af ? '.af.html' : '.html');
  let h = fs.readFileSync(p, 'utf8');
  if (h.includes('/assets/explore/' + cfg.module + '.js')) { console.log(p, 'already wired'); continue; }
  if (!h.includes('explore-kit.css')) h = h.replace('</head>', '<link rel="stylesheet" href="/assets/explore-kit.css">\n</head>');
  // explore panel: keep the heading, intro and predict box; replace everything after them
  const ex = h.search(/<div[^>]*id="tab-explore"[^>]*>/); if (ex < 0) throw p + ': no explore panel';
  const nextPanel = h.slice(ex + 10).search(/<div[^>]*(id="tab-[a-z]+"[^>]*class="tab-panel|class="tab-panel[^"]*"[^>]*id="tab-)/);
  const pEnd = ex + 10 + nextPanel;
  const close = h.lastIndexOf('</div>', pEnd);
  const body = h.slice(ex, close);
  let keepEnd = 0;
  const pr = body.indexOf('class="ml-predict"');
  if (pr >= 0) keepEnd = body.indexOf('</div>', pr) + 6;
  else { const m = body.match(/^<div[^>]*>\s*(<h2[^]*?<\/h2>\s*)?(<p[^]*?<\/p>\s*)?/); keepEnd = m[0].length; }
  const mount = '\n  <div id="mlx-root"' + (cfg.attr ? ' ' + cfg.attr : '') + '></div>\n  <script src="/assets/explore-kit.js"></script>\n  <script src="/assets/explore/' + cfg.module + '.js"></script>\n';
  // keepFrom: text inside a block to keep below the new sim (e.g. 'phet.colorado.edu'); the block is the
  // <div class="sim-canvas-wrap"> that holds it, re-wrapped in the sim-outer it sat in
  let tail = '';
  if (cfg.keepFrom) { const k = body.indexOf(cfg.keepFrom); if (k >= 0) tail = '  <div class="sim-outer" style="margin-top:24px">\n    ' + body.slice(body.lastIndexOf('<div class="sim-canvas-wrap">', k)); }
  h = h.slice(0, ex) + body.slice(0, keepEnd) + mount + tail + h.slice(close);
  const lang = af ? 'af' : 'en';
  if (cfg.predict) h = h.replace(af ? /(Toets dit dan:<\/strong>)[^<]*/ : /(Then test it:<\/strong>)[^<]*/, '$1 ' + cfg.predict[lang]);
  if (cfg.intro) {
    const ex2 = h.search(/<div[^>]*id="tab-explore"[^>]*>/), seg = h.slice(ex2, ex2 + 3000);
    const m = seg.match(/<\/h2>\s*<p([^>]*)>[^<]*<\/p>/);
    if (m) h = h.slice(0, ex2) + seg.replace(m[0], m[0].replace(/<p([^>]*)>[^<]*<\/p>/, '<p$1>' + cfg.intro[lang] + '</p>')) + h.slice(ex2 + 3000);
  }
  // old sim code
  const from = (af && cfg.fromAf) || cfg.from, to = (af && cfg.toAf) || cfg.to; // fromAf/toAf: the AF page's own markers
  const a = h.indexOf(from), b = h.indexOf(to, a + 1);
  if (a < 0 || b < 0) throw p + ': sim markers not found ' + (a < 0 ? 'from' : 'to');
  const old = h.slice(a, b);
  const rest = h.slice(0, a) + h.slice(b);
  const fns = [...old.matchAll(/function\s+([A-Za-z_$][\w$]*)\s*\(/g)].map(m => m[1]);
  const vars = [...old.matchAll(/^(?:const|let|var)\s+([^=;]+?)\s*[=;]/gm)].flatMap(m => m[1].split(',').map(s => s.trim().split(/\s|=/)[0])).filter(n => /^[A-Za-z_$][\w$]*$/.test(n));
  const used = (n) => new RegExp('(^|[^\\w$.])' + n.replace('$', '\\$') + '(?![\\w$])').test(rest);
  const fStub = [...new Set(fns)].filter(used), vStub = [...new Set(vars)].filter(n => used(n) && !fStub.includes(n));
  const stub = (fStub.length ? fStub.map(n => 'function ' + n + '(){}').join(' ') + ' ' : '') + (vStub.length ? 'var ' + vStub.join(', ') + '; ' : '') + '// the simulation is assets/explore/' + cfg.module + '.js\n';
  h = h.slice(0, a) + stub + h.slice(b);
  fs.writeFileSync(p, h);
  console.log(p, 'stubs:', fStub.join(' ') || '-', '| vars:', vStub.join(' ') || '-');
}
