/* The drawings to copy: a traffic light, a truck and a house. A circle is given as centre and edge, a rectangle as two corners. */
const MODEL = [
  { nx: 8, ny: 12, s: [['rect', 2, 1, 6, 11], ['circle', 4, 3, 5, 3], ['circle', 4, 6, 5, 6], ['circle', 4, 9, 5, 9]] },
  { nx: 14, ny: 9, s: [['rect', 1, 1, 9, 6], ['rect', 9, 3, 12, 6], ['circle', 3, 7, 4, 7], ['circle', 10, 7, 11, 7]] },
  { nx: 12, ny: 12, s: [['rect', 2, 5, 10, 11], ['line', 2, 5, 6, 1], ['line', 6, 1, 10, 5], ['rect', 7, 8, 9, 11], ['circle', 4, 8, 5, 8]] }
];
const pt = (x, y, n, dx = 0) => `<circle cx="${x * 32}" cy="${y * 32}" r="9" fill="#d97706"/><g transform="translate(${x * 32 + dx} ${y * 32 - 20})"><circle r="0"/><circle cx="0" cy="0" r="15" fill="#d97706"/><text y="7" font-size="20" font-weight="800" text-anchor="middle" fill="#fff" font-family="Arial">${n}</text></g>`;
const withDots = (list, nx, ny, aria, more) => CK.plan(list, nx, ny, aria).replace('</svg>', more + '</svg>');
CK.fig({
  truck: () => `<div style="max-width:440px;margin:0 auto">${CK.plan(MODEL[1].s, 14, 9, T.trAria)}</div>`,
  corners: () => `<div style="max-width:440px;margin:0 auto">${withDots([['rect', 2, 2, 10, 7]], 13, 9, T.coAria, pt(2, 2, 1, -18) + pt(10, 7, 2, 24))}</div>`,
  centre: () => `<div style="max-width:440px;margin:0 auto">${withDots([['circle', 6, 5, 9, 5]], 13, 10, T.ceAria, `<path d="M192 160H288" stroke="#d97706" stroke-width="4" stroke-dasharray="8 7"/>` + pt(6, 5, 1) + pt(9, 5, 2, 24))}</div>`
});

/* Explore 1: copy a drawing. It may stand anywhere on the grid. */
{
  const TOOLS = ['rect', 'circle', 'line']; let k = 0;
  const show = () => {
    const old = CK.$('cp-box'), el = document.createElement('div'); el.id = 'cp-box'; old.replaceWith(el); const m = MODEL[k];
    CK.$('cp-pic').innerHTML = `<div class="ck-two"><div>${CK.plan(m.s, m.nx, m.ny, T.cpM[k][1])}</div><div class="bubble">${T.cpM[k][2]}</div></div>`;
    CK.cad('cp-box', { tools: TOOLS, todo: T.cpM[k][3], done: T.cpDone, check: (L, saved, S) => CK.match(S, m.s) }, T);
  };
  TK.seg('cp-k', T.cpM.map((m, i) => [i, m[0]]), () => k, v => { k = +v; show(); }); show();
}

/* Explore 2: a drawing of your own */
CK.cad('ow-box', { tools: ['rect', 'circle', 'line'], todo: T.owTodo, done: T.owDone, check: (L, saved, S) => [S.some(s => s[0] === 'rect'), S.some(s => s[0] === 'circle'), L.length > 0, S.length > 5, !!saved] }, T);

/* Explore 3: which tool? */
G7.cases('to-box', { cases: T.toC.map(c => ({ p: c[4], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.toAsk, end: T.toEnd, tip: T.toTip }, T);
