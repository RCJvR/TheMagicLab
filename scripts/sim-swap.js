#!/usr/bin/env node
/* Swap an old inline Explore sim for a shared explore-kit module, in a lesson page and its .af.html copy.
 *
 *   node scripts/sim-swap.js <config.json>
 *
 * config: [{ page, panel, module, attrs?, from, to, predict?: {en, af} }, ...]
 *   page    lesson path from the repo root (the English page; the .af.html copy is done too if it exists)
 *   panel   id of the Explore panel (tab-explore, tab-simulate, panel-explore)
 *   module  file in assets/explore/
 *   attrs   extra attributes for #mlx-root, e.g. 'data-atom="shells"'
 *   from    regex: first line of the old sim code in the page script
 *   to      regex: first line after it that must stay (e.g. the quiz code)
 *   predict optional new "Predict first / Then test it" text, as two {en, af} pairs: [[predict], [test]]
 *
 * The panel keeps everything up to and including its .ml-predict box; the rest becomes #mlx-root plus the
 * two scripts. The removed sim code is replaced by empty stubs of its top-level function names and a var
 * line for its top-level variables, so old onclick and showTab calls stay harmless. Each page script is then
 * parsed to make sure it still compiles.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');

function swap(file, cfg, lang) {
  let src = fs.readFileSync(file, 'utf8');
  const nl = src.includes('\r\n') ? '\r\n' : '\n';
  let L = src.split(/\r?\n/);
  const log = [];
  // 1. stylesheet
  if (!src.includes('/assets/explore-kit.css')) {
    const i = L.findIndex(l => l.includes('</head>'));
    L.splice(i, 0, '<link rel="stylesheet" href="/assets/explore-kit.css">');
    log.push('css');
  }
  // 2. panel
  const p0 = L.findIndex(l => l.includes(`id="${cfg.panel}"`));
  if (p0 < 0) throw new Error(file + ': panel ' + cfg.panel + ' not found');
  let depth = 0, p1 = -1;
  for (let i = p0; i < L.length; i++) {
    const s = L[i].replace(/<!--[\s\S]*?-->/g, '');
    depth += (s.match(/<div\b/g) || []).length - (s.match(/<\/div>/g) || []).length;
    if (depth <= 0) { p1 = i; break; }
  }
  if (p1 < 0) throw new Error(file + ': panel end not found');
  if (L[p0].includes('</div>')) throw new Error(file + ': panel opens and closes on one line; split it first');
  let keep = p0;
  for (let i = p0 + 1; i < p1; i++) if (L[i].includes('ml-predict')) { keep = i; break; }
  if (keep === p0) log.push('NO PREDICT BOX');
  if (!/^\s*<\/div>\s*$/.test(L[p1])) throw new Error(file + ': panel closing line is not a lone </div>: ' + L[p1]);
  const root = `  <div id="mlx-root"${cfg.attrs ? ' ' + cfg.attrs : ''}></div>`;
  const mod = Array.isArray(cfg.module) ? cfg.module : [cfg.module];
  const ins = [root, '  <script src="/assets/explore-kit.js"></script>', ...mod.map(m => `  <script src="/assets/explore/${m}"></script>`)];
  L.splice(keep + 1, p1 - keep - 1, ...ins);
  log.push('panel ' + (p1 - keep - 1) + ' lines → ' + ins.length);
  // optional predict text
  if (cfg.predict && keep !== p0) {
    const [pr, te] = cfg.predict;
    L[keep] = L[keep].replace(/(<\/strong>)\s*[^<]*(<strong)/, `$1 ${pr[lang]} $2`).replace(/(<\/strong>)\s*[^<]*(<\/div>\s*)$/, `$1 ${te[lang]}$2`);
  }
  // 3. old sim code
  const reFrom = new RegExp(cfg.from), reTo = new RegExp(cfg.to);
  const c0 = L.findIndex((l, i) => i > keep && reFrom.test(l));
  if (c0 < 0) throw new Error(file + ': from not found: ' + cfg.from);
  const c1 = L.findIndex((l, i) => i > c0 && reTo.test(l));
  if (c1 < 0) throw new Error(file + ': to not found: ' + cfg.to);
  const removed = L.slice(c0, c1);
  const rest = L.slice(0, c0).concat(L.slice(c1)).join('\n');
  const declared = (n) => new RegExp('(function\\s+' + n + '\\s*\\(|(?:let|const|var)\\s+' + n + '\\b)').test(rest);
  const fns = [], vars = [];
  removed.forEach(l => {
    let m = l.match(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/);
    if (m && !declared(m[1]) && !fns.includes(m[1])) fns.push(m[1]);
    m = l.match(/^(?:let|const|var)\s+(.*)/);
    if (m) {
      // top-level names: split the declaration at depth-0 commas
      let d = 0, cur = '', parts = [];
      for (const ch of m[1]) { if ('([{'.includes(ch)) d++; else if (')]}'.includes(ch)) d--; if (ch === ',' && d === 0) { parts.push(cur); cur = ''; } else cur += ch; if (ch === ';' && d === 0) break; }
      parts.push(cur);
      parts.forEach(p => { const n = (p.trim().match(/^([A-Za-z_$][\w$]*)/) || [])[1]; if (n && !declared(n) && !vars.includes(n)) vars.push(n); });
    }
  });
  const stub = fns.map(f => `function ${f}(){}`).join(' ') + (vars.length ? ' var ' + vars.join(', ') + ';' : '') + ` // the simulation is assets/explore/${mod.join(', ')}`;
  L.splice(c0, c1 - c0, stub);
  log.push('code ' + removed.length + ' lines → stubs (' + fns.length + ' fn, ' + vars.length + ' var)');
  // 4. every inline script must still compile
  const out = L.join(nl);
  const re = /<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g;
  let m, n = 0;
  while ((m = re.exec(out))) { n++; try { new vm.Script(m[1]); } catch (e) { throw new Error(file + ': script ' + n + ' no longer compiles: ' + e.message); } }
  return { out, log };
}

const cfgs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
for (const cfg of cfgs) {
  const en = path.join(ROOT, cfg.page), af = en.replace(/\.html$/, '.af.html');
  const jobs = [[en, 'en']].concat(fs.existsSync(af) ? [[af, 'af']] : []);
  const results = jobs.map(([f, lang]) => [f, swap(f, cfg, lang)]);   // all checks pass before anything is written
  results.forEach(([f, r]) => { fs.writeFileSync(f, r.out); console.log(path.relative(ROOT, f) + ': ' + r.log.join('; ')); });
}
