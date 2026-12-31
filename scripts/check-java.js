// Runs every Code Conjurer lesson program, every example and the programs in check-java-cases.js
// in real Java and in conjurer_interpreter.js, and prints every difference.
//   node scripts/check-java.js [other-interpreter.js]        needs a JDK (java and javac); about 15 seconds
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const { JavaInterpreter } = require(path.resolve(process.argv[2] || path.join(ROOT, 'conjurer_interpreter.js')));
const page = fs.readFileSync(path.join(ROOT, 'code-conjurer.html'), 'utf8');

const literal = name => {                       // the object after "const name =", read from the page
  let k = page.indexOf('{', page.indexOf('const ' + name)), e = k, depth = 0, quote = '';
  for (; e < page.length; e++) {
    const c = page[e];
    if (quote) { if (c === '\\') e++; else if (c === quote) quote = ''; }
    else if ('`"\''.includes(c)) quote = c;
    else if (c === '/' && page[e + 1] === '/') e = page.indexOf('\n', e);
    else if (c === '{') depth++;
    else if (c === '}' && !--depth) break;
  }
  return new Function('return ' + page.slice(k, e + 1))();
};
const examples = literal('examples'), lessons = literal('LESSONS'), exFiles = literal('exampleFiles'), P = [];
for (const n in examples) P.push(['example ' + n, examples[n], exFiles[n]]);
for (const g in lessons) for (const l of lessons[g]) P.push([`Gr ${g} ${l.title}`, l.code]);
const own = P.length;
P.push(...require('./check-java-cases.js'));

const INPUT = ['5', '3', '7', '4', '2', '8', '6', '1', '9', '10', '5', '5', '5', '5'];
const W = fs.mkdtempSync(path.join(os.tmpdir(), 'check-java-'));
const files = P.map(([, code], k) => {
  const d = path.join(W, 'p' + k); fs.mkdirSync(d);
  const bare = code.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, m => ' '.repeat(m.length));       // no comments
  const all = [...bare.matchAll(/(public\s+)?(?:abstract\s+)?class\s+(\w+)[^{]*\{/g)];
  const file = path.join(d, (all.find(m => m[1]) || all[0])[2] + '.java');
  const at = bare.indexOf('static void main'), cls = all.filter(m => m.index < at && !/static\s*$/.test(bare.slice(0, m.index))).pop()[2];
  fs.writeFileSync(file, `package p${k}; ` + code);
  return { k, cls: `p${k}.${cls}`, file };
});
fs.writeFileSync(path.join(W, 'Run.java'), `import java.io.*; import java.util.Base64;
public class Run { public static void main(String[] a) throws Exception { PrintStream o = System.out;
for (String n : a) { ByteArrayOutputStream b = new ByteArrayOutputStream(); System.setOut(new PrintStream(b, true, "UTF-8")); System.setIn(new ByteArrayInputStream(${JSON.stringify(INPUT.join('\n') + '\n')}.getBytes())); String err = "";
try { var m = Class.forName(n).getDeclaredMethod("main", String[].class); m.setAccessible(true); m.invoke(null, (Object) new String[0]); }
catch (java.lang.reflect.InvocationTargetException e) { Throwable t = e.getCause(); err = "!!" + t.getClass().getSimpleName() + (t.getMessage() == null ? "" : ": " + t.getMessage()); }
System.out.flush(); o.println("@@" + n + " " + Base64.getEncoder().encodeToString((b.toString("UTF-8") + err).getBytes("UTF-8"))); } } }`);

// programs that Java must refuse ("refuse ..."): each is compiled on its own, several at the same time, in one JVM
const refused = {};
fs.writeFileSync(path.join(W, 'Refuse.java'), `import javax.tools.*; import java.util.*; import java.io.*;
public class Refuse { public static void main(String[] a) { JavaCompiler c = ToolProvider.getSystemJavaCompiler();
Arrays.stream(a).parallel().forEach(f -> { DiagnosticCollector<JavaFileObject> d = new DiagnosticCollector<>(); StandardJavaFileManager m = c.getStandardFileManager(null, null, null);
c.getTask(new StringWriter(), m, d, List.of("-proc:none", "-d", new File(f).getParent()), null, m.getJavaFileObjects(new File(f))).call();
String e = ""; for (Diagnostic<?> x : d.getDiagnostics()) if (x.getKind() == Diagnostic.Kind.ERROR) { e = x.getMessage(Locale.ENGLISH).split("\\n")[0]; break; }
synchronized (Refuse.class) { System.out.println("@@" + f + "\t" + e); } }); } }`);
const mustFail = files.filter(f => P[f.k][0].startsWith('refuse'));
{
  const r = cp.spawnSync('java', [path.join(W, 'Refuse.java'), ...mustFail.map(f => f.file)], { encoding: 'utf8' });
  if (r.error) { console.log('java was not found: install a JDK to run this check.'); process.exit(1); }
  if (r.status) { console.log(r.stderr.slice(-1500)); process.exit(1); }
  const said = Object.fromEntries(r.stdout.split(/\r?\n/).filter(l => l.startsWith('@@')).map(l => l.slice(2).split('\t')));
  for (const f of mustFail) if (said[f.file]) refused[f.k] = said[f.file];
}
// compile the others together; leave out what Java refuses and try again
for (let round = 0; ; round++) {
  const r = cp.spawnSync('javac', ['-encoding', 'UTF-8', '-Xmaxerrs', '1000', '-d', W, path.join(W, 'Run.java'), ...files.filter(f => !refused[f.k]).map(f => f.file)], { encoding: 'utf8' });
  if (r.error) { console.log('javac was not found: install a JDK to run this check.'); process.exit(1); }
  if (!r.status) break;
  const before = Object.keys(refused).length;
  for (const m of r.stderr.matchAll(/[\\/]p(\d+)[\\/]\w+\.java:\d+: error: (.*)/g)) refused[m[1]] = refused[m[1]] || m[2].trim();
  if (Object.keys(refused).length === before || round > 8) { console.log(r.stderr.slice(0, 1500)); process.exit(1); }
}
if (process.env.KEEP) console.log(W);
// text files that a program needs; both sides start with the same ones, and what is in them afterwards is compared too
const D = path.join(W, 'files'); fs.mkdirSync(D);
const texts = Object.assign({}, ...P.map(p => p[2] || {}));
for (const n in texts) fs.writeFileSync(path.join(D, n), texts[n]);
const good = files.filter(f => !refused[f.k]), java = {};
const out = cp.spawnSync('java', ['-Duser.language=en', '-Duser.country=US', '-cp', W, 'Run', ...good.map(f => f.cls)], { cwd: D, encoding: 'utf8' });
if (out.status) console.log(out.stderr.slice(0, 500));
for (const l of out.stdout.split(/\r?\n/)) if (l.startsWith('@@')) { const [n, t] = l.slice(2).split(' '); java[n] = Buffer.from(t || '', 'base64').toString('utf8').replace(/\bp\d+\./g, ''); }

const tidy = s => String(s).replace(/\r\n/g, '\n').split('\n').map(x => x.trimEnd()).join('\n').trim();
(async () => {
  let same = 0, different = 0;
  for (const f of files) {
    let o = ''; const q = [...INPUT];
    try { const it = new JavaInterpreter((t, nl = true) => { o += t + (nl ? '\n' : ''); }, async () => q.shift() || '5', texts); await it.run(P[f.k][1]); }
    catch (e) { o += '!!' + (e.message || e); }
    if (refused[f.k] ? f.k >= own && o.startsWith('!!') : tidy(o) === tidy(java[f.cls])) { same++; if (refused[f.k] && process.env.SHOW) console.log(`${P[f.k][0]}\n  java: ${refused[f.k]}\n  ours: ${o.slice(2)}`); continue; }
    different++; console.log('\n## ' + P[f.k][0]);
    if (refused[f.k]) { console.log('  Java refuses it: ' + refused[f.k] + '\n  ours: ' + tidy(o).slice(0, 200)); continue; }
    const A = tidy(o).split('\n'), B = tidy(java[f.cls]).split('\n');
    for (let i = 0, n = 0; i < Math.max(A.length, B.length) && n < 12; i++) if (A[i] !== B[i]) { n++; console.log(`  line ${i + 1}  java: ${B[i]}\n          ours: ${A[i]}`); }
  }
  const on = Object.fromEntries(fs.readdirSync(D).map(n => [n, fs.readFileSync(path.join(D, n), 'utf8')]));
  for (const n of new Set([...Object.keys(on), ...Object.keys(texts)])) if (on[n] !== texts[n]) { different++; console.log(`\n## file ${n}\n  java: ${JSON.stringify(on[n])}\n  ours: ${JSON.stringify(texts[n])}`); }
  fs.rmSync(W, { recursive: true, force: true });
  console.log(`\n${same} the same as Java, ${different} different`);
  process.exitCode = different ? 1 : 0;
})();
