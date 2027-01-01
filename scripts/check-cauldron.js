// Coding Cauldron lessons: proves that every mission can be done, in English and in Afrikaans.
// Each mission in scripts/coro-gr4, coro-gr5 and coro-gr6, lessons/<lesson>/sims.js, carries sol, an answer in blocks. This runs the answer in the real block runner
// (coding-cauldron/vm.js) and checks that the mission is passed, that the blocks the learner starts with do NOT pass,
// and that every block in the answer is one the learner can choose.
// What the learner does while it runs: replies: what is typed, keys: keys pressed, clicks: sprites clicked, events: [[second, 'sense', 'light', 20], …] for sensors, the mouse and buttons, buttons: board buttons pressed (one a second, or two a second for clicks).
// Run: node scripts/check-cauldron.js [lesson]
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let bad = 0, n = 0; const say = (...a) => { bad++; console.log('  ✗', ...a); };

function page(dir, lang) { // a page with only what the kit needs to start up
  const any = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : any(), set: () => true, apply: () => any() });
  const labs = {}, figs = [], el = () => ({ setAttribute() {}, appendChild() {}, style: {}, dataset: {}, classList: { add() {}, remove() {} }, addEventListener() {}, querySelector: el, querySelectorAll: () => [] });
  const w = { console, setTimeout: () => 0, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, ResizeObserver: class { observe() {} }, IntersectionObserver: class { observe() {} }, addEventListener() {}, matchMedia: () => ({ matches: false }), location: { pathname: '/x.html' } };
  w.window = w; w.document = { documentElement: { lang }, head: el(), createElement: el, getElementById: any, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, hidden: false }; vm.createContext(w);
  for (const f of ['coding-cauldron/vm.js', 'coding-cauldron/blocks.js', 'assets/explore/coro-kit.js']) vm.runInContext(read(f), w, { filename: f });
  Object.assign(w.CK, { lab: (id, o) => { labs[id] = o; }, editor() {}, slides() {}, film() {}, cad() {}, wires() {}, sheet() {}, sorter() {}, quiz() {}, steps() {}, cipher() {}, latin() {}, rig() {}, coder() {}, fig: own => { for (const [k, f] of Object.entries(own)) figs.push([k, f()]); } }); w.G7 = any(); w.TK = any();
  vm.runInContext(`(function(T){${read(dir + '/sims.js')}\n})(${read(dir + `/${lang}.t.js`)})`, w, { filename: dir + '/sims.js' });
  return { w, labs, figs };
}
/* One go at a mission, at most a minute of stage time. */
function play(w, m, project) {
  const V = w.CauldronVM, ask = [...(m.replies || ['Zola', 'Dube', '10'])], todo = [...(m.keys || []).map(k => ['key', k]), ...(m.buttons || []).map(b => ['button', b]), ...(m.clicks || []).map(c => ['click', c])]; const evs = (m.events || []).slice(); let ended = false, pass = false, late = [];
  const v = new V.VM(project, { on: k => { if (k === 'end') ended = true; } });
  const r = e => ({ log: v.log, vm: v, project, ended: e, uses: t => V.uses(project, t), said: v.log.filter(x => x.k === 'say').map(x => x.v) }), ok = e => { try { return m.check(r(e)) === true; } catch (x) { late.push(x.message); return false; } };
  v.start(); let next = 1;
  for (let i = 0; i < 1800 && !pass; i++) {
    while (evs.length && v.t >= evs[0][0]) { v.act(evs.shift().slice(1)); ended = false; }
    if (v.asking) v.reply(ask.length > 1 ? ask.shift() : ask[0]);
    if (v.t >= next && todo.length) { const [k, x] = todo.shift(); next = v.t + (k === 'click' ? .5 : 1); if (k === 'key') { v.key(x, true); v.key(x, false); } else v[k](x); ended = false; }
    v.tick(1 / 30); pass = ok(ended && !todo.length && !evs.length);
  }
  if (!pass) pass = ok(true);
  if (!pass && m.hint) { const h = m.hint(r(true)); if (h !== undefined && typeof h !== 'string') late.push('hint is not text: ' + h); }
  return { pass, late, t: v.t };
}
/* Would Blockly open these blocks? It drops the whole program without a word if a place for a yes/no block has a number in it, or if a place is there but empty. */
const broken = (w, list) => { const L = w.CauldronBlocks.LIST; for (const top of list) for (let b = top; b; b = b.next && b.next.block) { const r = L.find(x => x[0] === b.type); if (!r && !/^sh_/.test(b.type)) return 'no such block ' + b.type; for (const [k, i] of Object.entries(b.inputs || {})) { const a = r && r.slice(5).find(x => x.startsWith(k)); if (!a) return `${b.type} has no place ${k}`; if (!i.block && !i.shadow) return `${b.type}: ${k} is empty`; if (/[?{]/.test(a[k.length]) && i.shadow) return `${b.type}: ${k} needs a yes/no block`; const d = i.block && broken(w, [i.block]); if (d) return d; } } return ''; };
const types = (s, out = []) => { if (Array.isArray(s)) { if (typeof s[0] === 'string') { out.push(s[0]); Object.values(s[1] || {}).forEach(x => types(x, out)); } else s.forEach(x => types(x, out)); } return out; };

for (const D of ['scripts/coro-gr4/lessons', 'scripts/coro-gr5/lessons', 'scripts/coro-gr6/lessons'].filter(d => fs.existsSync(path.join(ROOT, d))))
for (const slug of fs.readdirSync(path.join(ROOT, D)).filter(s => !process.argv[2] || s === process.argv[2])) for (const lang of ['en', 'af']) {
  let p; try { p = page(`${D}/${slug}`, lang); } catch (e) { say(slug, lang, e.message); continue; }
  p.figs.forEach(([k, h]) => { if (/undefined|NaN|\[object/.test(h)) say(slug, lang, 'picture', k, h.replace(/<[^>]+>/g, ' ').slice(0, 200)); });
  for (const [id, o] of Object.entries(p.labs)) o.missions.forEach((m, i) => {
    const at = `${slug} ${lang} ${id} mission ${i + 1}:`; n++;
    if (!m.goal || !m.tip || !m.win) say(at, 'goal, tip or win is missing'); if (!m.sol) return say(at, 'no answer given');
    const list = Array.isArray(m.tools) ? m.tools : m.tools.only, cats = !Array.isArray(m.tools) && m.tools.cats, known = p.w.CauldronBlocks.LIST.map(x => x[0]);
    types(m.sol).concat(list || []).forEach(t => { if (!known.includes(t)) say(at, 'no such block', t); });
    [...new Set(types(m.sol))].forEach(t => { const fixed = types(m.has || []).includes(t) || JSON.stringify(m.start).includes(`"${t}"`); if (!fixed && list && !list.includes(t) && !(cats && /^va_/.test(t) && cats.includes('va'))) say(at, 'the answer uses a block that the learner does not have:', t); });
    for (const q of m.start.sprites) { const d = broken(p.w, q.code.blocks.blocks); if (d) say(at, 'the blocks at the start will not open:', d); }
    const start = JSON.parse(JSON.stringify(m.start)), s0 = play(p.w, m, start); if (s0.pass) say(at, 'the start already passes');
    const sol = JSON.parse(JSON.stringify(m.start)); if (m.vars) sol.vars = p.w.CauldronVM.vars(...m.vars); const all = Array.isArray(m.sol) ? { [sol.sprites[0].id]: m.sol } : m.sol;
    for (const [sid, code] of Object.entries(all)) sol.sprites.find(s => s.id === sid).code = JSON.parse(JSON.stringify(p.w.CauldronVM.code(...code)));
    const s1 = play(p.w, m, sol); if (!s1.pass) say(at, 'the answer does not pass', m.hint ? '| hint: ' + m.hint({ log: [], vm: { sprites: sol.sprites }, project: sol, ended: true, uses: t => p.w.CauldronVM.uses(sol, t), said: [] }) : '', s1.late[0] || '');
    if (s0.late.length || s1.late.length) say(at, 'error in check:', s0.late[0] || s1.late[0]);
  });
}
console.log(bad ? `${bad} problems in ${n} missions` : `all ${n} missions can be done, and none is done at the start`);
process.exit(bad ? 1 : 0);
