const { $ } = CK;
const lampBox = (x, y, on, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect width="44" height="116" rx="12" fill="#14171f" stroke="#fff" stroke-width="2.5"/>${[['r', '#ff4438'], ['y', '#ffc928'], ['g', '#35d06a']].map(([k, f], i) => (on === k ? `<circle cx="22" cy="${22 + i * 36}" r="19" fill="${f}" opacity=".3"/>` : '') + `<circle cx="22" cy="${22 + i * 36}" r="14" fill="${on === k ? f : '#343946'}"/>`).join('')}</g>`;
const label = (x, y, t, s = 16, c = '#111827', w = 700) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="middle" fill="${c}" font-family="Arial">${t}</text>`;
const go = (x, y) => `<path d="M${x} ${y}h26m-9-8l10 8-10 8" fill="none" stroke="#374151" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
TK.fill({
  /* The four steps of the year: step 2 is the big yellow one */
  steps: () => TK.svg(560, 170, T.stAria, `<rect width="560" height="170" rx="12" fill="#fff"/>` + T.stP.map((t, i) => { const on = i === 1, x = 74 + i * 137; return `<rect x="${12 + i * 137}" y="${on ? 20 : 34}" width="125" height="${on ? 130 : 112}" rx="12" fill="${on ? '#ffd23f' : '#e5e7eb'}"/>` + label(x, on ? 64 : 72, i + 1, 36, '#111827', 800) + t.map((l, k) => label(x, (on ? 98 : 100) + k * 22, l)).join(''); }).join('')),
  order: () => TK.svg(560, 190, T.orAria, `<rect width="560" height="190" rx="12" fill="#e8f1f8"/>` + ['g', 'y', 'r', 'g'].map((c, i) => lampBox(48 + i * 140, 16, c) + label(70 + i * 140, 162, T.col[c], 18) + (i < 3 ? go(117 + i * 140, 74) : '')).join('')),
  turns: () => TK.svg(600, 330, T.tuAria, `<rect width="600" height="330" rx="12" fill="#e8f1f8"/>` + T.tuR.map((t, i) => label(52, 82 + i * 138, t, 17)).join('') + [['g', 'r'], ['y', 'r'], ['r', 'r'], ['r', 'g'], ['r', 'y'], ['r', 'r']].map(([a, b], i) => (i % 3 === 2 ? `<rect x="${104 + i * 82}" y="8" width="76" height="314" rx="12" fill="#ffd23f"/>` : '') + lampBox(120 + i * 82, 18, a) + lampBox(120 + i * 82, 154, b) + label(142 + i * 82, 306, i + 1, 22, '#111827', 800)).join(''))
});

/* Explore 1: measure how long every colour stays on. The light and the stopwatch run on the same clock. */
{
  const ORDER = [['g', 6], ['y', 3], ['r', 8]], LEN = 17, got = { g: [], y: [], r: [] }; let t = 1.5, last = 0, from = null, shown = 0;
  const at = x => { let k = x % LEN; for (const [c, d] of ORDER) { if (k < d) return [c, k, d]; k -= d; } }, sec = n => T.tiNum(n.toFixed(1));
  function draw() {
    const [c] = at(t);
    $('ti-svg').innerHTML = `<rect width="480" height="250" fill="#bfe0f2"/><path d="M0 196H480V250H0Z" fill="#7fb069"/><rect x="104" y="150" width="12" height="70" fill="#4b5160"/>` + lampBox(66, 10, c, 1.25).replace('<g ', '<g data-lamp="' + c + '" ') + `<image href="/assets/stickers/tree.webp" x="-6" y="118" width="84" height="100"/>` + label(110, 240, T.col[c], 18) +
      `<rect x="330" y="8" width="30" height="24" rx="5" fill="#374151"/><circle cx="345" cy="126" r="98" fill="#374151"/><circle cx="345" cy="126" r="86" fill="#fff"/>` + [...Array(12)].map((_, i) => `<path d="M345 48V${i % 3 ? 56 : 62}" stroke="#374151" stroke-width="4" transform="rotate(${i * 30} 345 126)"/>`).join('') + `<path d="M345 126V62" stroke="#d23c32" stroke-width="5" stroke-linecap="round" transform="rotate(${shown * 6} 345 126)"/><circle cx="345" cy="126" r="7" fill="#d23c32"/><rect x="297" y="146" width="96" height="36" rx="8" fill="#14171f"/>` + label(345, 172, sec(shown), 24, '#fff', 800);
  }
  const table = () => { $('ti-sum').innerHTML = `<div class="table-wrap"><table class="compare-table"><tr>${T.tiH.map(h => `<th>${h}</th>`).join('')}</tr>${ORDER.map(([c]) => `<tr><td>${T.col[c]}</td>${[0, 1].map(i => `<td>${got[c][i] == null ? '…' : T.tiSec(sec(got[c][i]))}</td>`).join('')}</tr>`).join('')}</table></div>`; };
  const frame = now => { const dt = Math.min(.1, (now - last) / 1000 || 0), seen = $('ti-svg').getClientRects().length > 0; last = now; if (from && !seen) { from = null; $('ti-go').textContent = T.tiGo; } t += dt; if (from) shown = t - from.t; if (seen) draw(); requestAnimationFrame(frame); };
  $('ti-go').addEventListener('click', () => {
    if (!from) { const [c, k] = at(t); from = { t, c, k }; shown = 0; $('ti-go').textContent = T.tiStop; TK.say('ti-fb', k > 1 ? 'bad' : 'info', k > 1 ? T.tiLate(T.col[c]) : T.tiRun(T.col[c])); return; }
    const { c, k } = from, d = ORDER.find(o => o[0] === c)[1], n = t - from.t; shown = n; from = null; $('ti-go').textContent = T.tiGo;
    if (k > 1) return TK.say('ti-fb', 'bad', T.tiAgain);
    if (k + n < d - .4) return TK.say('ti-fb', 'bad', T.tiEarly(T.col[c]));
    if (k + n > d + 1.2) return TK.say('ti-fb', 'bad', T.tiOver(T.col[c]));
    got[c].push(n); if (got[c].length > 2) got[c].shift(); table();
    const all = ORDER.every(o => got[o[0]].length > 1), next = ORDER.find(o => got[o[0]].length < 2);
    TK.say('ti-fb', 'good', all ? T.tiDone : T.tiGot(T.col[c], sec(n), T.col[next[0]]));
  });
  table(); draw(); TK.say('ti-fb', 'info', T.tiStart); requestAnimationFrame(frame);
}

/* Explore 2: two roads. Cars keep left. */
const cross = (e, s) => `<svg viewBox="0 0 400 260" role="img" aria-label="${T.twP(T.col[e], T.col[s])}" data-wide style="display:block;width:380px;max-width:100%;height:auto;margin:0 auto" data-ml-no-theme><rect width="400" height="260" rx="12" fill="#7fb069"/><path d="M0 100H400V164H0Z" fill="#4b5160"/><path d="M178 0H242V260H178Z" fill="#4b5160"/><path d="M0 132H166M254 132H400M210 0V88M210 176V260" stroke="#fff" stroke-width="3" stroke-dasharray="13 10"/><path d="M164 100V132M210 88H242" stroke="#fff" stroke-width="5"/><g transform="translate(130 116)"><rect x="-22" y="-12" width="44" height="24" rx="7" fill="#2f6fd0"/><rect x="3" y="-10" width="9" height="20" rx="3" fill="#dff1ff"/></g><g transform="translate(226 54) rotate(90)"><rect x="-22" y="-12" width="44" height="24" rx="7" fill="#d23c32"/><rect x="3" y="-10" width="9" height="20" rx="3" fill="#dff1ff"/></g>${lampBox(132, 6, e, .74)}${lampBox(256, 6, s, .74)}${label(62, 122, 'A', 24, '#fff', 800)}${label(194, 28, 'B', 24, '#fff', 800)}</svg>`;
G7.cases('tw-box', { cases: T.twC.map(c => ({ p: cross(c[4][0], c[4][1]), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.twAsk, end: T.twEnd, tip: T.twTip }, T);

/* Explore 3: fact or guess */
G7.sort('fa-box', { deck: T.faD.map(d => ({ n: d[0], k: d[1], w: d[2] })), bins: [['f', T.faB[0], 'green'], ['g', T.faB[1], 'pink']], ask: T.faAsk, end: T.faEnd, tip: T.faTip }, T);
