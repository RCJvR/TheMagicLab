const { $ } = CK, flag = ['ev_flag'], rnd = (a, b) => ['op_rnd', { A: a, B: b }], say = x => ['lo_sayfor', { T: x, S: 2 }], V = ['va_get', { VAR: T.n }], set = ['va_set', { VAR: T.n, V: rnd(1, 10) }], iff = (c, ...d) => ['co_if', { IF: c, DO: d }], five = (...d) => ['co_repeat', { N: 5, DO: d }];
const big = x => iff(['op_gt', { A: x, B: 5 }], say(T.big)), good = [set, say(V), big(V)];
CK.fig({ pick: () => CK.prog([flag, say(rnd(1, 10))]), two: () => `<div class="ck-two">${CK.prog([flag, say(rnd(1, 10)), big(rnd(1, 10))])}${CK.prog([flag, ...good])}</div>` });
const owl = (code, vars) => CK.stage({ back: 'night', vars, sprites: [['o', 'owl', CK.W('Owl', 'Uil'), -100, -40, 150, [code]]] });
const runs = (p, n) => Array.from({ length: n }, (_, i) => CK.trial(p, { seed: i + 1, secs: 40 }).said), whole = s => /^-?\d+$/.test(s.trim()) ? +s : NaN;
/* Does it pick every time, only from a to b, and does it reach most of these numbers? */
const picks = (p, a, b) => { const l = runs(p, 40).map(s => s.length === 1 ? whole(s[0]) : NaN), all = new Set(l); return l.every(n => n >= a && n <= b) && all.has(a) && all.has(b) && all.size > (b - a) * .7; };

CK.lab('pi-box', { missions: [
  { ...T.m1[0], start: owl([flag, say(T.hello)]), tools: ['lo_sayfor', 'op_rnd'], check: r => r.ended && picks(r.project, 1, 10), hint: r => !r.uses('op_rnd') ? T.m1[0].h[0] : r.uses('lo_sayfor') > 1 ? T.m1[0].h[2] : T.m1[0].h[1], sol: [[flag, say(rnd(1, 10))]] },
  { ...T.m1[1], start: owl([flag, say(rnd(1, 10))]), tools: ['lo_sayfor', 'op_rnd'], check: r => r.ended && picks(r.project, 1, 6), hint: r => !r.uses('op_rnd') ? T.m1[1].h[0] : T.m1[1].h[1], sol: [[flag, say(rnd(1, 6))]] }
] });

/* Explore 2: count how many times each number comes up */
{
  let c = Array(10).fill(0), last = 0;
  const draw = () => {
    const n = c.reduce((a, b) => a + b, 0), top = Math.max(10, ...c), step = top <= 10 ? 2 : top <= 25 ? 5 : top <= 50 ? 10 : top <= 100 ? 20 : top <= 250 ? 50 : 100, max = Math.ceil(top / step) * step, Y = v => 250 - v / max * 222; let h = '<rect width="520" height="300" fill="#f4f7fb"/>';
    for (let v = 0; v <= max; v += step) h += `<path d="M48 ${Y(v)}H508" stroke="${v ? '#c3ccd9' : '#334155'}" stroke-width="${v ? 1 : 2.5}"/><text x="40" y="${Y(v) + 6}" font-size="17" text-anchor="end" fill="#334155" font-family="Arial">${v}</text>`;
    c.forEach((v, i) => { const x = 58 + i * 45; h += `<rect x="${x}" y="${Y(v)}" width="34" height="${250 - Y(v)}" fill="${last === i + 1 ? '#c2410c' : '#2f6fe0'}"/><text x="${x + 17}" y="272" font-size="18" font-weight="700" text-anchor="middle" fill="#111827" font-family="Arial">${i + 1}</text>`; });
    $('ta-svg').innerHTML = h + `<text x="283" y="294" font-size="16" text-anchor="middle" fill="#334155" font-family="Arial">${T.taAxis}</text>`;
    TK.say('ta-fb', n >= 300 ? 'good' : 'info', !n ? T.taStart : n < 60 ? T.taFew(n, last) : T.taMany(n, Math.min(...c), Math.max(...c)));
  }, go = k => { for (let i = 0; i < k; i++) { last = 1 + Math.floor(Math.random() * 10); c[last - 1]++; } if (c.reduce((a, b) => a + b, 0) > 5000) c = Array(10).fill(0); draw(); };
  $('ta-1').addEventListener('click', () => go(1)); $('ta-10').addEventListener('click', () => go(10)); $('ta-100').addEventListener('click', () => go(100)); $('ta-0').addEventListener('click', () => { c = Array(10).fill(0); last = 0; draw(); }); draw();
}

/* Explore 3: the owl says the number and, if it is greater than 5, says so. n: how many rounds */
const fits = (s, n) => { let k = 0; for (let i = 0; i < s.length;) { const x = whole(s[i++]); if (!(x >= 1 && x <= 10)) return false; k++; const more = i < s.length && isNaN(whole(s[i])); if (more !== x > 5) return false; if (more) i++; } return k === n; };
const honest = (p, n) => { const l = runs(p, 25); return l.every(s => fits(s, n)) && new Set(l.map(s => s[0])).size > 4; }, tools = ['lo_sayfor', 'co_if', 'co_repeat', 'op_rnd', 'op_gt', 'va_get', 'va_set'];
CK.lab('bi-box', { missions: [
  { ...T.m3[0], start: owl([flag, say(rnd(1, 10)), big(rnd(1, 10))], [T.n]), tools, vars: [T.n], check: r => r.ended && honest(r.project, 1), hint: r => !r.uses('va_set') ? T.m3[0].h[0] : r.uses('op_rnd') > 1 ? T.m3[0].h[1] : r.uses('va_get') < 2 ? T.m3[0].h[2] : T.m3[0].h[3], sol: [[flag, ...good]] },
  { ...T.m3[1], start: owl([flag, ...good], [T.n]), tools, vars: [T.n], check: r => r.ended && honest(r.project, 5) && runs(r.project, 8).some(s => new Set(s.map(whole).filter(n => n)).size > 2), hint: r => !r.uses('co_repeat') ? T.m3[1].h[0] : T.m3[1].h[1], sol: [[flag, five(...good)]] }
] });
