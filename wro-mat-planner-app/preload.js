// Electron has no window.prompt(); the planner's SAVE PATH uses it to ask
// for a name. Replace it with a synchronous call to a small native dialog.
const { ipcRenderer, webFrame, contextBridge } = require('electron');
contextBridge.exposeInMainWorld('__desktopPrompt', (message, def) =>
  ipcRenderer.sendSync('desktop-prompt', String(message ?? ''), String(def ?? '')));
webFrame.executeJavaScript('window.prompt = (m, d) => window.__desktopPrompt(m, d);');
