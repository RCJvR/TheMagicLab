/* Local preview for checking lessons without signing in. For this computer only; it is never part of the site.
   node scripts/preview-server.js  →  http://localhost:3005
   Serves the project folder as it is, except that require-auth.js is replaced by a line that shows the page.
   Add ?signedout to see the sign-up preview that visitors get. Nothing is cached, so a reload always shows the latest files. */
const http = require('http'), fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', woff2: 'font/woff2', wasm: 'application/wasm', glb: 'model/gltf-binary', xml: 'application/xml' };
http.createServer((q, r) => {
  const u = new URL(q.url, 'http://localhost'), out = (c, t, b) => { r.writeHead(c, { 'Content-Type': t, 'Cache-Control': 'no-store' }); r.end(b); };
  let f = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname)));
  if (!f.startsWith(ROOT) || /[\\/]\.(?!well-known)/.test(f.slice(ROOT.length))) return out(403, 'text/plain', 'No');
  if (u.pathname === '/require-auth.js' && !/[?&]signedout/.test(q.headers.referer || '')) return out(200, TYPES.js, "document.documentElement.style.visibility='';");
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  fs.readFile(f, (e, b) => e ? out(404, 'text/plain', 'Not found') : out(200, TYPES[path.extname(f).slice(1).toLowerCase()] || 'application/octet-stream', b));
}).listen(3005, '127.0.0.1', () => console.log('http://localhost:3005'));
