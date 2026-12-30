const { $ } = CK, label = (x, y, t, s = 17, c = '#111827', a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`, img = (n, x, y, w) => `<image href="/assets/stickers/${n}.webp" x="${x}" y="${y}" width="${w}" height="${w}"/>`;
TK.fill({ signs: () => TK.svg(560, 230, T.siAria, '<rect width="560" height="230" rx="12" fill="#e8f1f8"/><rect x="274" y="16" width="12" height="198" rx="6" fill="#fff"/>' + img('sleeping-child', 24, 30, 112) + img('running-child', 146, 34, 112) + `<rect x="318" y="44" width="58" height="98" rx="10" fill="#20242d"/><rect x="325" y="55" width="44" height="70" fill="#8fd0f2"/><circle cx="347" cy="134" r="4" fill="#fff"/>` + img('tv', 398, 32, 116) + label(140, 186, T.siP[0], 19) + label(418, 186, T.siP[1], 19)) });

/* Explore 1: help or harm */
G7.sort('he-box', { deck: T.heD.map(d => ({ n: d[0], k: d[1], w: d[2], p: d[3] })), bins: [['h', T.heB[0], 'green'], ['s', T.heB[1], 'pink']], ask: T.heAsk, end: T.heEnd, tip: T.heTip }, T);

/* Explore 2: a day of 24 hours. School takes 7 hours; washing, eating and travelling 4. What is left over is free. */
{
  const COL = ['#4c5fae', '#c08a1e', '#7c6f86', '#c0392b', '#2f8a48', '#8a4f9e'], g = {}; let ready = false;
  const draw = () => {
    if (!ready) return; const v = [g.sl(), 7, 4, g.sc(), g.ou(), g.ho()], all = v.reduce((a, b) => a + b, 0), k = 496 / Math.max(24, all); let x = 12, h = `<rect width="520" height="240" fill="#f4f7fb"/>`;
    v.forEach((n, i) => { if (n) h += `<rect x="${x}" y="22" width="${n * k}" height="62" fill="${COL[i]}" stroke="#fff" stroke-width="2"/>` + (n * k > 19 ? label(x + n * k / 2, 60, n, 19, '#fff') : ''); x += n * k; }); if (all < 24) h += `<rect x="${x}" y="22" width="${(24 - all) * k}" height="62" fill="#fff" stroke="#8b95a7" stroke-width="2" stroke-dasharray="5 5"/>` + label(x + (24 - all) * k / 2, 60, 24 - all, 19);
    h += T.daN.map((n, i) => `<rect x="${20 + i % 2 * 250}" y="${108 + (i / 2 | 0) * 42}" width="22" height="22" rx="4" fill="${COL[i]}"/>` + label(52 + i % 2 * 250, 126 + (i / 2 | 0) * 42, n, 19, '#111827', 'start')).join('');
    $('da-svg').innerHTML = h; const ok = [v[0] >= 9, v[3] <= 2, v[4] >= 1, v[5] >= 1, all <= 24]; $('da-todo').innerHTML = '<ul class="ck-todo"></ul>'; CK.todo($('da-todo').firstChild, T.daTodo, ok);
    TK.say('da-fb', all > 24 ? 'bad' : ok.every(Boolean) ? 'good' : 'info', all > 24 ? T.daOver(all) : ok.every(Boolean) ? T.daDone(24 - all) : v[0] < 9 ? T.daTired : v[3] > 2 ? T.daScreen(v[3] * 7) : T.daStart);
  };
  ['sl', 'sc', 'ou', 'ho'].forEach((k, i) => { g[k] = TK.range('da-' + k, v => T.daL[i](v), draw); }); ready = true; draw();
}

/* Explore 3: messages on a phone */
const post = ([who, when, text, pics]) => `<div data-ml-no-theme style="width:272px;max-width:100%;margin:0 auto;background:#fff;color:#111827;border-radius:14px;border:2px solid #8b95a7;padding:12px 14px;box-sizing:border-box;text-align:left;font:500 17px/1.4 Arial,sans-serif"><div style="display:flex;justify-content:space-between;gap:8px;font-weight:700"><span>${who}</span><span style="color:#4b5563;font-weight:500">${when}</span></div><div style="margin-top:6px">${text}</div>${pics ? `<svg viewBox="0 0 240 104" style="display:block;width:100%;height:auto!important;margin-top:8px" aria-hidden="true"><rect width="240" height="104" fill="#c4e6f5"/>${img('house', 6, 4, 66)}${img('house', 170, 4, 66)}<path d="M0 66Q30 58 60 66T120 66T180 66T240 66V104H0Z" fill="#4d9cc0"/>${img('shark', 78, 22, 78)}</svg>` : ''}</div>`;
G7.cases('tr-box', { cases: T.trC.map(c => ({ p: post(c[4]), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.trAsk, end: T.trEnd, tip: T.trTip }, T);
