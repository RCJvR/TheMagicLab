// Add an Explore tab (EN + AF) to a Science Sage lesson that has only Lesson / Practice / Workbook.
// node scripts/explore-rebuild/add-tab.js config.json
// config: one object or an array of { page, module, attr?, icon?, h, intro, q, test } — h, intro, q (predict) and test are {en, af}
const fs = require('fs');
const all = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
for (const c of [].concat(all)) for (const lang of ['en', 'af']) {
  const p = c.page + (lang === 'af' ? '.af.html' : '.html');
  let h = fs.readFileSync(p, 'utf8');
  if (h.includes('id="tab-explore"')) { console.log(p, 'already has an Explore tab'); continue; }
  const nl = h.includes('\r\n') ? '\r\n' : '\n', put = (at, s) => { h = h.slice(0, at) + s.replace(/\n/g, nl) + h.slice(at); };
  const panel = h.search(/(<!-- PRACTICE[^>]*-->\s*)?<div class="tab-panel" id="tab-practice">/);
  if (panel < 0) throw p + ': no practice panel';
  const strong = '<strong style="color:#f2f5f9">';
  put(panel, `<div class="tab-panel" id="tab-explore">
  <h2 style="font-size:20px;font-weight:800;color:#f2f5f9;margin-bottom:6px">${c.h[lang]}</h2>
  <p style="font-size:15px;line-height:1.6;color:rgba(226,232,240,.72);margin-bottom:16px;max-width:68ch">${c.intro[lang]}</p>
  <div class="ml-predict" style="margin:0 0 16px;padding:12px 16px;border-radius:10px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.075);border-left:2px solid #74d154;font-size:15px;line-height:1.6;color:#e3e8ef">${strong}${lang === 'af' ? 'Voorspel eers' : 'Predict first'}:</strong> ${c.q[lang]} ${strong}${lang === 'af' ? 'Toets dit dan' : 'Then test it'}:</strong> ${c.test[lang]}</div>
  <div id="mlx-root"${c.attr ? ' ' + c.attr : ''}></div>
  <script src="/assets/explore-kit.js"></script>
  <script src="/assets/explore/${c.module}.js"></script>
</div>

`);
  const btn = h.search(/[ \t]*<button class="tab-btn" onclick="switchTab\('practice',this\)">/);
  if (btn < 0) throw p + ': no practice tab button';
  put(btn, `  <button class="tab-btn" onclick="switchTab('explore',this)"><i data-lucide="${c.icon || 'flask-conical'}" style="width:14px;height:14px"></i> ${lang === 'af' ? 'Verken' : 'Explore'}</button>\n`);
  if (!h.includes('explore-kit.css')) put(h.indexOf('</head>'), '<link rel="stylesheet" href="/assets/explore-kit.css">\n');
  fs.writeFileSync(p, h);
  console.log(p, 'ok');
}
