const { fig, word } = CK;
const G = '#b3380c', lineOf = d => `<path d="${d}" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`, runs = v => +v.cells > 0 && v.sw === '1', blade = t => `<path d="M0 0C${t ? '-30 -20 -30 -66 4 -72C26 -60 20 -18 0 0' : '-9 -20 -9 -66 0 -72C9 -66 9 -20 0 0'}Z" fill="${t ? '#2f6fe0' : '#8fb3d1'}" stroke="#12305c" stroke-width="2.5"/>`;
const fanPic = v => { const n = +v.cells, on = runs(v), left = v.dir === 'l', x0 = n === 2 ? 150 : 192; let s = '<rect width="520" height="300" rx="12" fill="#eef3f8"/>';
  s += lineOf(`M${n ? x0 : 190} 246H60V90H96`) + lineOf('M180 90H300') + lineOf(`M${n ? x0 + n * 92 : 290} 246H470V140H420`);
  for (let i = 0; i < n; i++) { const x = x0 + i * 92, c = (at, w, f, t, k) => `<rect x="${at}" y="224" width="${w}" height="44" rx="5" fill="${f}"/>${word(at + w / 2, 254, t, 24, k)}`; s += left ? c(x, 28, '#e2a51a', '+') + c(x + 28, 62, '#334155', '−', '#fff') : c(x, 62, '#334155', '−', '#fff') + c(x + 62, 28, '#e2a51a', '+'); }
  if (!n) s += '<rect x="190" y="224" width="100" height="44" rx="5" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="8 6"/>';
  s += `<rect x="78" y="74" width="120" height="34" rx="4" fill="#e7cfa5" stroke="#a9834b" stroke-width="2"/><path d="${v.sw === '1' ? 'M98 90H178' : 'M98 90L160 48'}" stroke="#334155" stroke-width="10" stroke-linecap="round"/><circle cx="98" cy="90" r="8" fill="#ffd23f" stroke="#8a5a00" stroke-width="2.5"/><circle cx="178" cy="90" r="8" fill="#ffd23f" stroke="#8a5a00" stroke-width="2.5"/>`;
  s += `<path d="M330 190H390L402 218H318Z" fill="#a9834b"/><rect x="352" y="120" width="16" height="74" fill="#a9834b"/><rect x="300" y="76" width="122" height="64" rx="14" fill="#94a3b8" stroke="#334155" stroke-width="3"/>`;
  const turn = on ? `<animateTransform attributeName="transform" type="rotate" additive="sum" from="0" to="${left ? 360 : -360}" dur="${n === 2 ? .7 : 1.5}s" repeatCount="indefinite"/>` : '';
  s += `<g transform="translate(361 108)"><g>${turn}${v.blades === '0' ? '<path d="M0 0V-26" stroke="#c2410c" stroke-width="7" stroke-linecap="round"/>' : [0, 120, 240].map(a => `<g transform="rotate(${a})">${blade(v.blades === '2')}</g>`).join('')}<circle r="9" fill="#12305c"/></g></g>`;
  if (on && v.blades === '2') s += [60, 108, 156].map(y => `<path d="M446 ${y - 24}q14 -12 28 0t28 0" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>`).join('');
  return `<svg viewBox="0 0 520 300" role="img" aria-label="${T.roA}" style="display:block;width:100%;max-width:560px;margin:0 auto">${s}</svg>`; };
const list = a => a.map((n, i) => [String(i), n]);
fig({ fan: () => fanPic({ cells: '1', dir: 'r', blades: '2', sw: '1' }) });
CK.rig('b2', { v: { cells: '0', dir: 'r', blades: '0', sw: '0' }, rows: [['cells', T.roC[0], list(T.roN)], ['dir', T.roC[1], [['l', T.roD[0]], ['r', T.roD[1]]]], ['blades', T.roC[2], list(T.roB)], ['sw', T.roC[3], list(T.roS)]], pic: fanPic, todo: T.roT, done: T.roX,
  say: v => v.sw === '0' ? ['info', T.roF[0]] : !+v.cells ? ['bad', T.roF[1]] : ['good', T.roF[2 + +v.blades] + (v.cells === '2' ? ' ' + T.roF[5] : '')],
  ok: (v, seen) => { const on = runs(v), off = seen.has('on') && !on && v.sw === '0'; if (on) { seen.add('on'); seen.add(v.dir); } return [off, seen.has('l') && seen.has('r'), on && v.cells === '2', on && v.blades === '2']; } });
CK.steps('b1', T.o1, T);
CK.quiz('b3', T.o3, T);
CK.fig({ f1: () => CK.cards(T.f1.list, T.f1.aria) });
