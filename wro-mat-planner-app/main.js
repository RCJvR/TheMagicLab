// WRO Mat Planner desktop app: serves the bundled planner pages from an
// app:// origin so site-absolute paths (/assets/theme.js) and localStorage
// work exactly as on the website.
const { app, BrowserWindow, protocol, net, shell, Menu, ipcMain } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

const SITE = path.join(__dirname, 'site');
const PAGES = ['/wro-mat-planner/index.html', '/wro-mat-planner/junior.html', '/wro-mat-planner/elementary.html'];

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }
]);

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    title: 'WRO Mat Planner',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, preload: path.join(__dirname, 'preload.js') }
  });

  // Links that leave the planner (e.g. "The Magic Lab") open in the browser.
  const isPlanner = (url) => url.startsWith('app://local/wro-mat-planner/');
  win.webContents.on('will-navigate', (e, url) => {
    if (isPlanner(url)) return;
    e.preventDefault();
    const site = url.startsWith('app://local/') ? 'https://themagiclab.co.za' + new URL(url).pathname : url;
    if (/^https?:/.test(site)) shell.openExternal(site);
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.loadURL('app://local' + PAGES[0]);
}

app.whenReady().then(() => {
  protocol.handle('app', (req) => {
    const rel = decodeURIComponent(new URL(req.url).pathname);
    const file = path.normalize(path.join(SITE, rel));
    if (!file.startsWith(SITE)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  Menu.setApplicationMenu(null);
  createWindow();
});

// window.prompt() replacement (see preload.js): a small modal window whose
// page reports the answer through its title.
ipcMain.on('desktop-prompt', (event, message, def) => {
  const parent = BrowserWindow.fromWebContents(event.sender);
  const dlg = new BrowserWindow({
    parent, modal: true, width: 420, height: 170, resizable: false,
    minimizable: false, maximizable: false, autoHideMenuBar: true, show: false,
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  let answered = false;
  const finish = (value) => { if (answered) return; answered = true; event.returnValue = value; if (!dlg.isDestroyed()) dlg.destroy(); };
  dlg.webContents.on('page-title-updated', (_e, t) => { if (t.startsWith('RESULT:')) finish(JSON.parse(t.slice(7))); });
  dlg.on('closed', () => finish(null));
  dlg.once('ready-to-show', () => dlg.show());
  dlg.loadFile(path.join(__dirname, 'prompt.html'), { query: { m: message, d: def } });
});

app.on('window-all-closed', () => app.quit());
