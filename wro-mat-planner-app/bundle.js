// Copies the mat planner and the two shared site files it uses into ./site,
// keeping the same layout as the website so its links keep working.
const fs = require('fs');
const path = require('path');

const repo = path.resolve(__dirname, '..');
const out = path.join(__dirname, 'site');

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(repo, 'wro-mat-planner'), path.join(out, 'wro-mat-planner'), { recursive: true });
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
for (const f of ['theme.js', 'magic-lab.css']) {
  fs.copyFileSync(path.join(repo, 'assets', f), path.join(out, 'assets', f));
}
// Offline fonts: ship the bundled copies and swap the website's online
// font links (Fontshare, Google Fonts) for the local stylesheet.
fs.cpSync(path.join(__dirname, 'fonts'), path.join(out, 'fonts'), { recursive: true });
const onlineFonts = /^\s*<link[^>]*(fonts\.googleapis\.com|api\.fontshare\.com)[^>]*>\s*\n/gm;
for (const page of ['index.html', 'junior.html', 'elementary.html']) {
  const file = path.join(out, 'wro-mat-planner', page);
  const html = fs.readFileSync(file, 'utf8');
  const removed = (html.match(onlineFonts) || []).length;
  if (removed !== 4) throw new Error(`${page}: expected 4 online font links, found ${removed}`);
  const local = html.replace(onlineFonts, '').replace(
    '<link rel="stylesheet" href="../assets/magic-lab.css">',
    '<link rel="stylesheet" href="../fonts/fonts.css">\n<link rel="stylesheet" href="../assets/magic-lab.css">');
  if (!local.includes('../fonts/fonts.css')) throw new Error(`${page}: could not add local fonts`);
  fs.writeFileSync(file, local);
}

console.log('Bundled planner into', out);
