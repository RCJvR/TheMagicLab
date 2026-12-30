const { $ } = CK, label = (x, y, t, s = 16, c = '#111827', a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`;
const LAMP = { r: '#ff4438', y: '#ffc928', g: '#35d06a' }, lampBox = (x, y, on) => `<g transform="translate(${x} ${y})"><rect width="50" height="134" rx="13" fill="#14171f"/>${['r', 'y', 'g'].map((k, i) => (on === k ? `<circle cx="25" cy="${25 + i * 42}" r="21" fill="${LAMP[k]}" opacity=".3"/>` : '') + `<circle cx="25" cy="${25 + i * 42}" r="16" fill="${on === k ? LAMP[k] : '#343946'}"/>`).join('')}</g>`;
TK.fill({
  steps: () => TK.svg(560, 170, T.stAria, `<rect width="560" height="170" rx="12" fill="#fff"/>` + T.stP.map((t, i) => { const on = i === 3, x = 74 + i * 137; return `<rect x="${12 + i * 137}" y="${on ? 20 : 34}" width="125" height="${on ? 130 : 112}" rx="12" fill="${on ? '#ffd23f' : '#e5e7eb'}"/>` + label(x, on ? 64 : 72, i + 1, 36) + t.map((l, k) => label(x, (on ? 98 : 100) + k * 22, l)).join(''); }).join('')),
  better: () => TK.svg(560, 200, T.beAria, `<rect width="560" height="200" rx="12" fill="#e8f1f8"/><path d="M18 40a14 14 0 0 1 14-14H166a14 14 0 0 1 14 14V112a14 14 0 0 1-14 14H84L62 150V126H32a14 14 0 0 1-14-14Z" fill="#fff" stroke="#8b95a7" stroke-width="2.500"/>` + T.beP[0].map((t, i) => label(99, 72 + i * 24, t, 18)).join('') + `<path d="M196 78H232M220 66L234 78L220 90" stroke="#12305c" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M248 34a14 14 0 0 1 14-14H528a14 14 0 0 1 14 14V136a14 14 0 0 1-14 14H330L306 176V150H262a14 14 0 0 1-14-14Z" fill="#ffd23f"/>` + T.beP[1].map((t, i) => label(395, 52 + i * 28, t, 18)).join(''))
});

/* Explore 1: three robots that run. Each step: road A, road B, seconds. ok: is each of the four sentences true? */
{
  const R = [
    { s: [['g', 'r', 3], ['y', 'r', 1], ['r', 'r', 1], ['r', 'g', 3], ['r', 'y', 1], ['r', 'r', 1]], ok: [1, 1, 1, 1] },
    { s: [['g', 'r', 3], ['y', 'g', 1], ['r', 'g', 2], ['r', 'y', 1], ['r', 'r', 1], ['g', 'g', 2]], ok: [1, 0, 1, 0] },
    { s: [['g', 'r', 1], ['y', 'r', 3], ['r', 'g', 1], ['r', 'y', 3]], ok: [1, 1, 0, 0] }
  ]; let n = 0, t = 0, got = [0, 0, 0, 0], stop = null, runs = true; const root = $('in-box');
  const len = () => R[n].s.reduce((a, x) => a + x[2], 0), now = () => { let k = 0, u = t; while (u >= R[n].s[k][2]) u -= R[n].s[k++][2]; return k; };
  const pic = () => { const k = now(), [a, b] = R[n].s[k], W = 380 / len(); let x = 76, h = `<rect width="480" height="290" fill="#dcecf7"/>` + lampBox(140, 14, a) + lampBox(290, 14, b) + label(165, 170, T.tuR[0]) + label(315, 170, T.tuR[1]);
    R[n].s.forEach(([p, q, s]) => { h += `<rect x="${x}" y="192" width="${s * W}" height="26" fill="${LAMP[p]}" stroke="#14171f" stroke-width="1.500"/><rect x="${x}" y="230" width="${s * W}" height="26" fill="${LAMP[q]}" stroke="#14171f" stroke-width="1.500"/>`; x += s * W; });
    for (let i = 0; i <= len(); i++) h += label(76 + i * W, 280, i, 15); h += label(40, 212, 'A', 18) + label(40, 250, 'B', 18) + `<path d="M${76 + t * W} 184V264" stroke="#14171f" stroke-width="4"/>`; root.querySelector('svg').innerHTML = h; };
  const run = () => { if (stop) stop(); stop = TK.run(50, () => { t = (t + .05) % len(); pic(); }); };
  const all = () => got.every(Boolean), draw = () => {
    root.innerHTML = `<div class="ck-box"><b>${T.inR(n + 1)}</b><div class="stage wide" data-ml-no-theme><svg viewBox="0 0 480 290" role="img" aria-label="${T.inAria}" style="max-width:520px;width:100%;height:auto"></svg></div><div class="row"><button type="button" class="btn" data-p>${runs ? T.inStop : T.inGo}</button></div>
      <div style="display:grid;gap:10px">${T.inS.map((s, i) => `<div class="ck-bar" role="group" aria-label="${s}"><span style="flex:1 1 200px;font-size:18px;line-height:1.4">${s}</span><span style="display:flex;gap:8px">${[1, 0].map(v => `<button type="button" data-i="${i}" data-v="${v}" aria-pressed="${!!got[i] && R[n].ok[i] === v}" ${got[i] ? 'disabled' : ''}>${T.inB[v]}</button>`).join('')}</span></div>`).join('')}</div><div class="s-fb info" id="in-fb" aria-live="polite"></div>${all() && n < 2 ? `<div class="row"><button type="button" class="btn primary" data-next>${T.inNext}</button></div>` : ''}</div>`; pic();
  };
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.p != null) { runs = !runs; if (runs) run(); else { stop(); stop = null; } b.textContent = runs ? T.inStop : T.inGo; return; }
    if (d.next != null) { n++; t = 0; got = [0, 0, 0, 0]; draw(); TK.say('in-fb', 'info', T.inStart); return; }
    const i = +d.i; if (R[n].ok[i] !== +d.v) return TK.say('in-fb', 'bad', T.inBad[i]); got[i] = 1; draw(); TK.say('in-fb', 'good', all() ? T.inDone[n] : T.inYes[R[n].ok[i]][i]); const f = root.querySelector('[data-next],[data-v]:not([disabled])'); if (f) f.focus({ preventScroll: true }); });
  draw(); TK.say('in-fb', 'info', T.inStart); run();
}

/* Explore 2: a judgement that helps, or not */
G7.sort('ju-box', { deck: T.juD.map(d => ({ n: d[0], k: d[1], w: d[2] })), bins: [['y', T.juB[0], 'green'], ['n', T.juB[1], 'pink']], ask: T.juAsk, end: T.juEnd, tip: T.juTip }, T);

/* Explore 3: the order of a talk */
TK.order('ta-box', { steps: T.taS, ask: T.taAsk, not: T.taNot, end: T.taEnd }, T);
