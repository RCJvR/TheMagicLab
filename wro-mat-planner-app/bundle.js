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
console.log('Bundled planner into', out);
