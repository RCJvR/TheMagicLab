// Writes a lesson from one file with both languages on every line: “English || Afrikaans” (a line that starts with || belongs to the line above).
// LESSON_SET=tech-gr8 node scripts/coro-gr4/pair.js … writes a Technology lesson for Grade 8 in scripts/tech-gr8/lessons (its sims use /assets/explore/tech89-kit.js).
// CORO_GRADE=5 node scripts/coro-gr4/pair.js lesson.txt [..] → scripts/coro-gr5/lessons/<lesson>/ . It writes the shorthand of compile.js, and compile.js does the rest.
//   @ coding 11 2 yellow      folder, number, term, colour        T title   K kicker <word that stands out>   S line below it   I introduction
//   @1 lab green              activity 1 to 3: lab | steps | sort | quiz | cipher | latin | own, and its colour (the box is b1 to b3, the words are T.m1 or T.o1)
//     t tag   h heading   w how   p question >> what to do   a what to ask   y tip   n how many cards   b key colour Label   c {settings}   + item | item   k key extra text
//     lab: g goal, then y tip, v words when it is right, x one hint (a line each), for every mission
//   %%js       sims.js. lab(1, [{ start, tools, check, hint: r => number of the hint, sol }]) takes its words from activity 1
//   %%quiz     + question | answer | *right answer | answer | answer | why          %%wb     ? 5 question with (part marks)
//   %%lesson   the shorthand of compile.js, with >1 for the button to activity 1, [+] for a try-this box, and two pictures: =cards name of the picture | @sticker Label : small text | …, =flow name | Label : small text : colour | …
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const q = s => JSON.stringify(s), NAME = { coding: ['Coding', 'Kodering'], robotics: ['Robotics', 'Robotika'], digital: ['Digital Concepts', 'Digitale Konsepte'],
  design: ['Design Skills', 'Ontwerpvaardighede'], structures: ['Structures', 'Strukture'], mechanical: ['Mechanical Systems &amp; Control', 'Meganiese Stelsels en Beheer'], electrical: ['Electrical Systems', 'Elektriese Stelsels'], processing: ['Processing', 'Verwerking'] };
const tidy = s => s.trim().replace(/'/g, '’').replace(/"([^"]*)"/g, '“$1”'), html = s => tidy(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<em>$1</em>');
for (const src of process.argv.slice(2)) {
  const slug = path.basename(src, '.txt'), no = (l, m) => { throw Error(`${slug}: ${m}: ${l}`); };
  const raw = fs.readFileSync(src, 'utf8').replace(/\n\s*\|\|/g, ' ||'), part = { top: [] }; let at = 'top'; raw.split('\n').forEach(l => { const m = /^%%(\w+)/.exec(l); if (m) part[at = m[1]] = []; else part[at].push(l); });
  const two = (l, f = tidy) => { const s = l.split(/\s\|\|(?=\s|$)/); if (s.length !== 2) no(l, 'needs two languages'); return s.map(f); }, bits = (s, f = html) => s.split(/\s\|(?=\s|$)/).map(f);
  const both = l => { const s = two(l, x => x), r = s.map(x => bits(x)); return r; };
  // Afrikaans titles start every main word with a capital letter, as in the other lessons
  const SMALL = /^(die|’n|en|of|vir|van|in|met|op|aan|na|by|om|te|as|tot|uit|nie|sonder|se|ba)$/, caps = ([en, af]) => [en, af.split(' ').map((w, i, l) => i && i < l.length - 1 && SMALL.test(w) ? w : w.replace(/^([“(]?)([a-zêëéïôû])/, (_, a, c) => a + c.toUpperCase())).join(' ').replace(/(^|[:?!] )’n ([a-z])/g, (_, a, c) => a + '’n ' + c.toUpperCase())];
  let meta, head = {}, T = [[], []], sims = [], cur, mis, js = [];
  const put = (k, v) => [0, 1].forEach(i => T[i].push(`${k}: ${typeof v[i] === 'string' ? q(v[i]) : JSON.stringify(v[i])}`));
  for (const l of part.top) {
    if (!l.trim()) continue; const k = l.trim().split(/\s/)[0], v = l.trim().slice(k.length).trim();
    if (k === '@') { const a = v.split(/\s+/); meta = { dir: a[0], num: +a[1], term: +a[2], bodyClass: 'third-' + a[3], strand: { en: NAME[a[0]][0], af: NAME[a[0]][1] } }; }
    else if (/^@\d$/.test(k)) { const a = v.split(/\s+/); sims.push(cur = { n: +k[1], type: a[0], col: a[1], o: [{}, {}], m: [[], []], items: [] }); }
    else if (k === 'I') put('intro', two(v, html)); else if (/^[TKS]$/.test(k)) head[k] = k === 'T' ? caps(two(v)) : two(v);
    else if (!cur) no(l, 'what is this');
    else if (k === 't') { const t = two(v); put(`s${cur.n}tag`, [`Explore ${cur.n} · ${t[0]}`, `Verken ${cur.n} · ${t[1]}`]); } else if (k === 'h') put(`s${cur.n}title`, caps(two(v, html))); else if (k === 'w') put(`s${cur.n}how`, two(v, html));
    else if (k === 'p') put(`s${cur.n}predict`, two(v, html).map((s, i) => { const a = s.split('>>'); if (a.length !== 2) no(l, 'needs >>'); return `<strong>${i ? 'Dink eers' : 'Think first'}:</strong> ${a[0].trim()} <strong>${a[1].trim()}</strong>`; }));
    else if (k === 'k') { const i = v.indexOf(' '), t = two(v.slice(i), x => x); put(v.slice(0, i), t[0].includes(' | ') ? t.map(x => bits(x)) : t.map(html)); }
    else if (k === 'g') { mis = two(v, html).map((g, i) => { const m = { goal: g, tip: '', win: '', h: [] }; cur.m[i].push(m); return m; }); }
    else if (k === 'v') two(v, html).forEach((s, i) => { mis[i].win = s; }); else if (k === 'x') two(v, html).forEach((s, i) => mis[i].h.push(s));
    else if (k === 'y') two(v, html).forEach((s, i) => { (cur.type === 'lab' ? mis[i] : cur.o[i]).tip = s; }); else if (k === 'a') two(v, html).forEach((s, i) => { cur.o[i].ask = s; }); else if (k === 'n') cur.o.forEach(o => { o.n = +v; }); else if (k === 'c') cur.c = v;
    else if (k === 'b') { const m = /^(\S+) (\S+) (.+)/.exec(v); two(m[3], html).forEach((s, i) => (cur.o[i].b = cur.o[i].b || []).push([m[1], s, m[2]])); }
    else if (k === '+') cur.items.push(both(v)); else no(l, 'unknown line');
  }
  const ex = [];
  sims.forEach(s => {
    ex.push(`sim sim-${s.n} ${s.col}`, `box b${s.n}`); const same = (x, n) => { if (x.length !== n) no(x.join(' | '), 'needs ' + n + ' parts'); return x; };
    if (s.type === 'lab') return put('m' + s.n, s.m); if (s.type === 'own') return; if (s.type === 'cipher' || s.type === 'latin') return js.push(`CK.${s.type}('b${s.n}', ${s.c}, T);`);
    s.items.forEach(([en, af]) => {
      if (s.type === 'steps') [en, af].forEach((x, i) => (s.o[i].s = s.o[i].s || []).push(same(x, 2)));
      if (s.type === 'sort') { const [key, pic] = en.shift().split(/\s+@/); if (!s.o[0].b.some(b => b[0] === key)) no(key, 'no such bin'); [en, af].forEach((x, i) => { same(x, en.length); (s.o[i].d = s.o[i].d || []).push([x[0], key, x[1], x[2] || '', ...(pic ? [pic] : [])]); }); }
      if (s.type === 'quiz') { const right = en.findIndex(x => x[0] === '*') - 1; if (right < 0) no(en[0], 'no right answer'); en[right + 1] = en[right + 1].slice(1); af = af.map(x => x.replace(/^\*/, '')); same(af, en.length); let pic; en[0] = en[0].replace(/^@(\S+) /, (_, p) => { pic = p; return ''; }); [en, af].forEach((x, i) => { (s.o[i].c = s.o[i].c || []).push([x[0], x.slice(1, -1), right, x[x.length - 1]]); (s.o[i].p = s.o[i].p || []).push(pic || 0); }); }
    });
    if (s.type === 'quiz') { const p = s.o[0].p; s.o.forEach(o => delete o.p); put('o' + s.n, s.o); js.push(`CK.quiz('b${s.n}', T.o${s.n}, T${s.c ? ', ' + s.c : p.some(Boolean) ? ', ' + JSON.stringify(p) : ''});`); } else { put('o' + s.n, s.o); js.push(`CK.${s.type === 'sort' ? 'sorter' : 'steps'}('b${s.n}', T.o${s.n}, T);`); }
  });
  let figs = 0; const less = [[], []];
  for (const l of part.lesson) {
    let m; if (!l.trim() || l.trim() === '[/]' || /^=\w+$/.test(l.trim()) && !/^=(cards|flow)/.test(l)) { less.forEach(x => x.push(l)); continue; }
    if (m = /^=(cards|flow) (.+)/.exec(l)) { const s = both(m[2]), f = 'f' + ++figs; if (s[0].length !== s[1].length) no(l, 'not the same number'); const cut = x => x.split(/\s:\s/).map(y => y.trim()); const list = s.map((x, i) => x.slice(1).map((y, j) => { const a = cut(y), e = cut(s[0][j + 1]); if (m[1] === 'flow') return [a[0], a[1] || '', e[2] || '']; const g = /^@(\S+)\s+(.*)/.exec(e[0]); return [g[1], a[0].replace(/^@\S+\s+/, ''), a[1] || '']; }));
      put(f, s.map((x, i) => ({ aria: x[0], list: list[i] }))); js.push(`CK.fig({ ${f}: () => CK.${m[1]}(T.${f}.list, T.${f}.aria) });`); less.forEach(x => x.push('=' + f)); continue; }
    m = /^(\[\+\]|>\d|# |## |! |- |\d+\. |\| |~ [\w-]+ \| |\$ )?(.*)$/.exec(l); const t = two(m[2]);
    t.forEach((s, i) => less[i].push((m[1] === '[+]' ? (i ? '[Probeer dit] ' : '[Try this] ') : /^>\d/.test(m[1] || '') ? `> sim-${m[1][1]} ` : m[1] || '') + s.replace(/^\| /, '')));
  }
  const quiz = [[], []]; part.quiz.filter(l => l.trim()).forEach(l => { const [en, af] = both(l.replace(/^\+ /, '')), r = en.findIndex(x => x[0] === '*') - 1; if (en.length !== 6 || af.length !== 6 || r < 0) no(l, 'quiz'); [en, af].forEach((x, i) => quiz[i].push(`{ text: ${q(x[0])}, opts: ${JSON.stringify(x.slice(1, 5).map(o => o.replace(/^\*/, '')))}, ans: ${r}, exp: ${q(x[5])} }`)); });
  const wb = [[], []]; let n = 0; part.wb.filter(l => l.trim()).forEach(l => { const m = /^\? (\d+) (.+)/.exec(l); if (!m) no(l, 'workbook'); n++; two(m[2]).forEach((s, i) => wb[i].push(`? ${i ? 'Vraag' : 'Question'} ${n} · (${m[1]} ${i ? 'punte' : 'marks'})\n${s}`)); });
  const own = (part.js || []).join('\n').trim().replace(/\blab\((\d), \[/g, (_, k) => `CK.labs('b${k}', T.m${k}, [`), h = i => JSON.stringify({ title: head.T[i], kicker: head.K[i].replace(/<(.+?)>/, '<span class="pop">$1</span>'), sub: head.S[i] });
  const uses = (/^tech/.test(process.env.LESSON_SET || '') ? ['W', 'fig', 'word', 'put', 'pic', 'wire', 'res', 'lamp', 'cell', 'sw', 'buzz', 'cards', '$'] : ['S', 'W', 'stage', 'board', 'trial', 'shown', 'prog', 'fig', 'where', 'route', 'word', 'put', '$']).filter(x => own.includes(x === '$' ? '$(' : x) && new RegExp(x === '$' ? '\\$\\(' : `(^|[^.\\w])${x}${/^(word|put)$/.test(x) ? '\\(' : '[.(]'}`, 'm').test(own)); if (/^tech/.test(process.env.LESSON_SET || '') && /\bINK\b/.test(own)) uses.push('INK'); if (!uses.includes('W') && /\bW\(/.test(js.join('\n'))) uses.push('W');
  const mj = JSON.stringify(meta, null, 1).replace(/\n\s*/g, ' ').replace(/ \}$/, '\n}').replace(/^\{ /, '{ ');
  const out = `##### meta.json\n${mj}\n##### en.json\n${h(0)}\n##### af.json\n${h(1)}\n##### explore\n${ex.join('\n')}\n##### sims.js\n${uses.length ? `const { ${uses.join(', ')} } = CK;\n` : ''}${own ? own + '\n' : ''}${js.join('\n')}\n##### en.t\n${T[0].join(',\n')}\n##### af.t\n${T[1].join(',\n')}\n##### en.lesson\n${less[0].join('\n')}\n##### af.lesson\n${less[1].join('\n')}\n##### en.quiz\n${quiz[0].join(',\n')}\n##### af.quiz\n${quiz[1].join(',\n')}\n##### en.workbook\n${wb[0].join('\n')}\n##### af.workbook\n${wb[1].join('\n')}\n`;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pair-')), f = path.join(tmp, slug + '.txt'); fs.writeFileSync(f, out); process.stdout.write(execFileSync('node', [path.join(__dirname, 'compile.js'), f])); fs.rmSync(tmp, { recursive: true });
}
