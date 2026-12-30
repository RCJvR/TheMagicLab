const { $ } = CK, label = (x, y, t, s = 17, c = '#111827', a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`;
const img = (n, x, y, w, h = w) => `<image href="/assets/stickers/${n}@2x.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
/* The dots around a chosen picture. hot: 'c' the corner ones are orange, 's' the side ones */
const dots = (x, y, w, h, hot) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#1d4ed8" stroke-width="2"/>` + [[0, 0], [.5, 0], [1, 0], [0, .5], [1, .5], [0, 1], [.5, 1], [1, 1]].map(([a, b]) => { const c = a !== .5 && b !== .5, on = (c && hot === 'c') || (!c && hot === 's'); return `<circle cx="${x + a * w}" cy="${y + b * h}" r="${on ? 8 : 5.500}" fill="${on ? '#d97706' : '#fff'}" stroke="#1d4ed8" stroke-width="2.500"/>`; }).join('');
const card = (x, w = 256) => `<rect x="${x}" y="16" width="${w}" height="${w * .5625}" rx="4" fill="#fff" stroke="#8b95a7" stroke-width="2"/>`;
TK.fill({
  good: () => TK.svg(560, 210, T.goAria, '<rect width="560" height="210" rx="12" fill="#e8edf5"/>' + card(16) + label(30, 48, T.goP[0], 22, '#111827', 'start') + T.goP[1].map((t, i) => label(30, 82 + i * 22, t, 16, '#374151', 'start')).join('') + img('traffic-light', 164, 50, 100) + label(144, 192, '✓ ' + T.goP[2], 18, '#14612d') +
    card(288) + label(302, 48, T.goP[0], 22, '#111827', 'start') + T.goP[1].map((t, i) => label(302, 82 + i * 22, t, 16, '#374151', 'start')).join('') + img('birthday-cake', 436, 50, 100) + label(416, 192, '✗ ' + T.goP[3], 18, '#a3161e')),
  dots: () => TK.svg(560, 250, T.dtAria, '<rect width="560" height="250" rx="12" fill="#e8f1f8"/>' + img('dog', 24, 66, 100) + dots(24, 66, 100, 100) + img('dog', 176, 36, 150) + dots(176, 36, 150, 150, 'c') + img('dog', 372, 76, 170, 90) + dots(372, 76, 170, 90, 's') + label(74, 222, T.dtP[0]) + label(251, 222, T.dtP[1], 17, '#14612d') + label(457, 222, T.dtP[2], 17, '#a3161e'))
});

/* Explore 1: slides with a picture that doesn't help. Each picture: [sticker, x, y, width, height] in percent of the slide. */
const show = ([head, words, pics]) => `<div style="width:300px;max-width:100%;margin:0 auto;text-align:left" data-ml-no-theme><div class="ck-slide">${[[head, 7, 6, 44, 700], [words, 34, 4.4, 60, 500]].map(([t, y, z, w, b]) => `<div style="position:absolute;left:6%;top:${y}%;width:${y > 10 ? w - 12 : 88}%;font:${b} ${z}cqw/1.25 Arial,sans-serif;color:#111827">${t}</div>`).join('')}${pics.map(p => `<img src="/assets/stickers/${p[0]}.webp" alt="${T.doP[p[0]]}" style="position:absolute;left:${p[1]}%;top:${p[2]}%;width:${p[3]}%;height:${p[4]}%;object-fit:fill">`).join('')}</div></div>`;
G7.cases('do-box', { cases: T.doC.map(c => ({ p: show(c[4]), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.doAsk, end: T.doEnd, tip: T.doTip }, T);

/* Explore 2: the size of a picture. c: its height, w: how wide it is, as a percentage of what it should be */
{
  let C, Wd, last = '';
  const draw = () => {
    if (!Wd) return; const h = C(), f = Wd(), w = h * f / 100, x = 468 - w, y = 260 - h, ok = [h >= 160, x >= 226 && y >= 56, f === 100];
    $('si-svg').innerHTML = `<rect width="480" height="270" fill="#fff"/>` + img('giraffe', x, y, w, h) + label(20, 44, T.siH, 30, '#111827', 'start') + T.siT.map((t, i) => label(20, 100 + i * 30, t, 20, '#374151', 'start')).join('') + dots(x, y, w, h, last);
    $('si-todo').innerHTML = '<ul class="ck-todo"></ul>'; CK.todo($('si-todo').firstChild, T.siTodo, ok);
    TK.say('si-fb', ok.every(Boolean) ? 'good' : 'info', ok.every(Boolean) ? T.siDone : f > 100 ? T.siWide : f < 100 ? T.siThin : !ok[1] ? T.siOver : T.siSmall);
  };
  C = TK.range('si-c', v => T.siC(v), () => { last = 'c'; draw(); }); Wd = TK.range('si-w', v => T.siW(v), () => { last = 's'; draw(); }); last = ''; draw();
}

/* Explore 3: the slide show for the project */
const words = b => b.t.trim().split(/\s+/).filter(Boolean).length, full = s => words(s.box[0]) > 0;
CK.slides('sl-box', { slides: [{ lay: 0 }], pics: ['traffic-light', 'car', 'walking-child', 'bulb', 'robot', 'school', 'tape-measure', 'child'], todo: T.slTodo, done: T.slDone, check: (S, played) => [full(S[0]), S.length > 3, S.length > 3 && S.every(full), S.slice(1).filter(s => s.pic && s.lay > 2).length > 1, S.slice(1).filter(s => s.box.slice(1).some(b => words(b) > 3)).length > 1, played && S.length > 3] }, T);
