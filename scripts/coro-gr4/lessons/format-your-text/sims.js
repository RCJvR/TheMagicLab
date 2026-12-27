const ICON = k => `<svg viewBox="0 0 110 110" aria-hidden="true"><rect x="5" y="5" width="100" height="100" rx="16" fill="#343848" stroke="#ffd23f" stroke-width="4"/>` + ({
  b: '<text x="55" y="77" font-size="62" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial">B</text>', i: '<text x="55" y="77" font-size="62" font-style="italic" text-anchor="middle" fill="#fff" font-family="Georgia,serif">I</text>', u: '<text x="55" y="70" font-size="56" text-anchor="middle" fill="#fff" font-family="Arial">U</text><path d="M32 84H78" stroke="#fff" stroke-width="6"/>',
  size: '<text x="38" y="78" font-size="62" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial">A</text><text x="80" y="78" font-size="32" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial">A</text>', col: '<text x="55" y="66" font-size="52" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial">A</text><path d="M24 76H86V90H24Z" fill="#ff5a4f"/>',
  mid: '<path d="M24 32H86M36 48H74M24 64H86M36 80H74" stroke="#fff" stroke-width="7" stroke-linecap="round"/>', left: '<path d="M24 32H86M24 48H64M24 64H86M24 80H64" stroke="#fff" stroke-width="7" stroke-linecap="round"/>', pic: '<rect x="22" y="28" width="66" height="54" rx="5" fill="none" stroke="#fff" stroke-width="5"/><circle cx="40" cy="45" r="6" fill="#fff"/><path d="M26 78L48 56L60 68L72 52L86 72" stroke="#fff" stroke-width="5" fill="none"/>' })[k] + '</svg>';
TK.fill({ letters: () => TK.svg(420, 190, T.ltAria, TK.rect(0, 0, 420, 190, '#fff', 'rx="12"') + [[70, 'Arial', 'Aa', 'font-family="Arial"', T.lt[0]], [175, 0, 'Aa', 'font-family="Georgia,serif" font-size="68"', T.lt[1]], [280, 0, 'Aa', 'font-family="Arial" fill="#1d4ed8"', T.lt[2]], [365, 0, 'Aa', 'font-family="Arial" font-weight="900" font-style="italic" text-decoration="underline"', T.lt[3]]].map(([x, , t, a, n]) => `<text x="${x}" y="100" font-size="44" text-anchor="middle" fill="#111827" ${a}>${t}</text><text x="${x}" y="152" font-size="17" font-weight="700" text-anchor="middle" fill="#334155" font-family="Arial">${n}</text>`).join('')) });

/* Explore 1: the text editor */
const PIC = T.edP;
CK.editor('ed-box', { lines: T.edLines, pics: PIC, todo: T.edTodo, check({ lines, items }) {
  const h = lines[0].words, rest = lines.slice(1).flatMap(l => l.words), all = f => h.every(w => f(w.s)), z = Math.min(...h.map(w => w.s.z || 20));
  return [all(s => s.b) && all(s => s.u), z > Math.max(20, ...rest.map(w => w.s.z || 20)) && all(s => s.c && s.c !== '#111827'), lines[0].al === 'center', lines.length - 1 >= 4, items.some(p => p !== 'circle' && p !== 'rect') && items.some(p => p === 'circle' || p === 'rect')];
} }, T);

/* Explore 2: which button? */
G7.cases('fi-box', { cases: T.fiC.map(c => ({ p: ICON(c[4]), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.fiAsk, end: T.fiEnd, tip: T.fiTip }, T);

/* Explore 3: help the poster */
G7.cases('fx-box', { cases: T.fxC.map(c => ({ p: `<div style="background:#fff;border-radius:10px;padding:14px 18px;width:100%;min-width:220px;color:#111827;line-height:1.3">${c[4]}</div>`, q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.fxAsk, end: T.fxEnd, tip: T.fxTip }, T);
