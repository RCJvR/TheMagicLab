/* Exam Sanctum — Safe Exam Browser (safeexambrowser.org).
 *
 * Teacher side: configFile() makes the .seb settings file for one sitting, and its Config Key.
 * The key is a SHA-256 of the settings, so it changes when anyone edits the file; it is kept
 * in exam_sittings.seb_config_key.
 * Learner side: proof() reads what Safe Exam Browser says about itself, SHA-256(page address +
 * Config Key). exam_join() works out the same value and refuses a paper when it differs
 * (supabase-exam-seb.sql).
 *
 * Limit: the file is not encrypted, so a learner who can program could work the key out from
 * it and imitate the answer. That is why the monitor still shows who is writing, and where.
 * Formats: safeexambrowser.org/developer/seb-config-key.html and the ConfigKeys PDF there.
 */
export async function sha256(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

/* ── the settings file ── */
const byKey = (a, b) => { const x = a.toLowerCase(), y = b.toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; };
/** "SEB-JSON": keys sorted without regard to case, no spaces, no escaping. */
export function sebJson(v) {
  if (Array.isArray(v)) return '[' + v.map(sebJson).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).filter(k => k !== 'originatorVersion').sort(byKey).map(k => '"' + k + '":' + sebJson(v[k])).join(',') + '}';
  return typeof v === 'string' ? '"' + v + '"' : String(v);
}
const x = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
function plist(v, pad) {
  const p = pad + '  ';
  if (Array.isArray(v)) return `${pad}<array>\n${v.map(i => plist(i, p)).join('')}${pad}</array>\n`;
  if (v && typeof v === 'object') return `${pad}<dict>\n${Object.keys(v).sort(byKey).map(k => `${p}<key>${x(k)}</key>\n${plist(v[k], p)}`).join('')}${pad}</dict>\n`;
  if (typeof v === 'boolean') return `${pad}<${v}/>\n`;
  if (typeof v === 'number') return `${pad}<integer>${v}</integer>\n`;
  return `${pad}<string>${x(v)}</string>\n`;
}
export const quitAddress = origin => origin + '/exam-sit.html?closed=1';

export async function configFile({ origin, code, quitPassword }) {
  const host = '.' + new URL(origin).hostname;       // the dot: this host only, no subdomains
  const settings = {
    startURL: origin + '/exam-sit.html?code=' + code,
    quitURL: quitAddress(origin), quitURLConfirm: false,
    allowQuit: true, hashedQuitPassword: await sha256(quitPassword), ignoreExitKeys: true,
    sebConfigPurpose: 0, allowPreferencesWindow: false,
    sendBrowserExamKey: true, browserWindowWebView: 3,
    // only the exam page, signing in, and the calculator inside the exam page
    URLFilterEnable: true, URLFilterEnableContentFilter: false,
    URLFilterRules: ['/exam-sit.html', '/index.html', '/pricing.html', '/math-magician/calculator.html']
      .map(p => ({ action: 1, active: true, expression: host + p, regex: false })),
    allowBrowsingBackForward: false, browserWindowAllowReload: true, showReloadButton: true,
    newBrowserWindowByLinkPolicy: 0, newBrowserWindowByScriptPolicy: 0,
    allowDownUploads: false, allowSpellCheck: false, allowDictation: false, enablePrivateClipboard: true,
    examSessionClearCookiesOnStart: true, examSessionClearCookiesOnEnd: true,
    allowScreenSharing: false, allowVirtualMachine: false, showTime: true
  };
  return {
    settings, key: await sha256(sebJson(settings)),
    xml: '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">\n' + plist(settings, '') + '</plist>\n'
  };
}

/* ── inside Safe Exam Browser ── */
export const isSEB = () => !!window.SafeExamBrowser || /\bSEB[\/ ]/.test(navigator.userAgent);
/** { url, hash } for exam_join, or null in an ordinary browser. */
export async function proof() {
  if (!isSEB()) return null;
  const s = window.SafeExamBrowser && window.SafeExamBrowser.security;
  if (s && typeof s.updateKeys === 'function') {      // older versions fill the values in only when asked
    await new Promise(done => { setTimeout(done, 1500); try { s.updateKeys(done); } catch (e) { done(); } });
  }
  return { url: location.href.split('#')[0], hash: (s && s.configKey) || '' };
}
