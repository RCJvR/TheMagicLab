/* A circle is given as centre and a point on the edge, a rectangle as two corners, a line as two ends. */
const ROBOT = [['rect', 3, 1, 9, 5], ['circle', 5, 3, 6, 3], ['circle', 7, 3, 8, 3], ['rect', 2, 5, 10, 10], ['rect', 3, 10, 5, 12], ['rect', 7, 10, 9, 12], ['line', 6, 1, 6, 0], ['line', 2, 6, 0, 8], ['line', 10, 6, 12, 8]];
const LIGHT = [['rect', 3, 1, 7, 7], ['circle', 5, 2, 5, 3], ['circle', 5, 4, 5, 5], ['circle', 5, 6, 5, 7], ['line', 5, 7, 5, 11], ['rect', 2, 11, 8, 12]];
const MODEL = [
  { nx: 16, ny: 10, s: [['rect', 1, 5, 15, 6], ['rect', 3, 6, 4, 9], ['rect', 12, 6, 13, 9], ['line', 8, 5, 8, 1], ['line', 8, 1, 1, 5], ['line', 8, 1, 15, 5]] },
  { nx: 14, ny: 10, s: [['rect', 1, 4, 9, 8], ['rect', 9, 1, 13, 8], ['rect', 2, 2, 3, 4], ['circle', 3, 8, 4, 8], ['circle', 7, 8, 8, 8], ['circle', 11, 8, 12, 8]] },
  { nx: 10, ny: 13, s: LIGHT }
];
const box = (s, nx, ny, aria, w = 400) => `<div style="max-width:${w}px;margin:0 auto">${CK.plan(s, nx, ny, aria)}</div>`;
CK.fig({
  robot: () => box(ROBOT, 12, 13, T.roAria, 330),
  order: () => `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:560px;margin:0 auto">${[[0, 5], [0, 4, 5], [0, 1, 2, 3, 4, 5]].map((l, i) => `<div>${CK.plan(l.map(k => LIGHT[k]), 10, 13, T.odAria[i])}<div style="text-align:center;font-weight:700;padding-top:6px;font-size:17px">${T.odP[i]}</div></div>`).join('')}</div>`
});

/* Explore 1: count the shapes */
const wide = (s, nx, ny, aria) => CK.plan(s, nx, ny, aria).replace('<svg ', '<svg data-wide style="width:100%;max-width:300px;height:auto" ');
const PIC = [[ROBOT, 12, 13], [MODEL[0].s, 16, 10], [MODEL[1].s, 14, 10], [LIGHT, 10, 13], [[['rect', 2, 5, 10, 11], ['line', 2, 5, 6, 1], ['line', 6, 1, 10, 5], ['rect', 3, 8, 5, 11], ['rect', 7, 7, 9, 9]], 12, 12]];
G7.cases('ct-box', { cases: T.ctC.map(c => ({ p: wide(...PIC[c[4]], T.ctP[c[4]]), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.ctAsk, end: T.ctEnd, tip: T.ctTip }, T);

/* Explore 2: copy a drawing. It may stand anywhere on the grid. */
const TOOLS = ['rect', 'circle', 'line'];
{
  let k = 0;
  const show = () => {
    const old = CK.$('cp-box'), el = document.createElement('div'); el.id = 'cp-box'; old.replaceWith(el); const m = MODEL[k];
    CK.$('cp-pic').innerHTML = `<div class="ck-two"><div>${CK.plan(m.s, m.nx, m.ny, T.cpM[k][1])}</div><div class="bubble">${T.cpM[k][2]}</div></div>`;
    CK.cad('cp-box', { tools: TOOLS, todo: T.cpM[k][3], done: T.cpDone, check: (L, saved, S) => CK.match(S, m.s) }, T);
  };
  TK.seg('cp-k', T.cpM.map((m, i) => [i, m[0]]), () => k, v => { k = +v; show(); }); show();
}

/* Explore 3: a design for the project: the front of a traffic light */
const rad = c => Math.hypot(c[3] - c[1], c[4] - c[2]).toFixed(2), corners = r => [Math.min(r[1], r[3]), Math.min(r[2], r[4]), Math.max(r[1], r[3]), Math.max(r[2], r[4])];
CK.cad('ow-box', { tools: TOOLS, todo: T.owTodo, done: T.owDone, check: (L, saved, S) => {
  const C = S.filter(s => s[0] === 'circle'), R = S.filter(s => s[0] === 'rect').map(corners), same = C.filter(c => C.filter(d => rad(d) === rad(c)).length >= 3);
  const inBox = R.find(r => same.filter(c => c[1] - rad(c) >= r[0] && c[1] + +rad(c) <= r[2] && c[2] - rad(c) >= r[1] && c[2] + +rad(c) <= r[3]).length >= 3), under = inBox && R.some(r => r !== inBox && r[1] >= inBox[3]);
  return [R.length > 0, same.length >= 3, !!inBox, !!under, L.length > 0, !!saved];
} }, T);
