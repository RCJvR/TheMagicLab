/* element data: symbol|English|Afrikaans, in order of atomic number */
const EL = 'H|Hydrogen|Waterstof,He|Helium|Helium,Li|Lithium|Litium,Be|Beryllium|Berillium,B|Boron|Boor,C|Carbon|Koolstof,N|Nitrogen|Stikstof,O|Oxygen|Suurstof,F|Fluorine|Fluoor,Ne|Neon|Neon,Na|Sodium|Natrium,Mg|Magnesium|Magnesium,Al|Aluminium|Aluminium,Si|Silicon|Silikon,P|Phosphorus|Fosfor,S|Sulfur|Swael,Cl|Chlorine|Chloor,Ar|Argon|Argon,K|Potassium|Kalium,Ca|Calcium|Kalsium,Sc|Scandium|Skandium,Ti|Titanium|Titaan,V|Vanadium|Vanadium,Cr|Chromium|Chroom,Mn|Manganese|Mangaan,Fe|Iron|Yster,Co|Cobalt|Kobalt,Ni|Nickel|Nikkel,Cu|Copper|Koper,Zn|Zinc|Sink,Ga|Gallium|Gallium,Ge|Germanium|Germanium,As|Arsenic|Arseen,Se|Selenium|Seleen,Br|Bromine|Broom,Kr|Krypton|Kripton,Rb|Rubidium|Rubidium,Sr|Strontium|Stronsium,Y|Yttrium|Yttrium,Zr|Zirconium|Sirkonium,Nb|Niobium|Niobium,Mo|Molybdenum|Molibdeen,Tc|Technetium|Tegnesium,Ru|Ruthenium|Rutenium,Rh|Rhodium|Rodium,Pd|Palladium|Palladium,Ag|Silver|Silwer,Cd|Cadmium|Kadmium,In|Indium|Indium,Sn|Tin|Tin,Sb|Antimony|Antimoon,Te|Tellurium|Telluur,I|Iodine|Jodium,Xe|Xenon|Xenon,Cs|Caesium|Sesium,Ba|Barium|Barium,La|Lanthanum|Lantaan,Ce|Cerium|Serium,Pr|Praseodymium|Praseodimium,Nd|Neodymium|Neodimium,Pm|Promethium|Prometium,Sm|Samarium|Samarium,Eu|Europium|Europium,Gd|Gadolinium|Gadolinium,Tb|Terbium|Terbium,Dy|Dysprosium|Disprosium,Ho|Holmium|Holmium,Er|Erbium|Erbium,Tm|Thulium|Tulium,Yb|Ytterbium|Ytterbium,Lu|Lutetium|Lutesium,Hf|Hafnium|Hafnium,Ta|Tantalum|Tantaal,W|Tungsten|Wolfram,Re|Rhenium|Renium,Os|Osmium|Osmium,Ir|Iridium|Iridium,Pt|Platinum|Platinum,Au|Gold|Goud,Hg|Mercury|Kwik,Tl|Thallium|Tallium,Pb|Lead|Lood,Bi|Bismuth|Bismut,Po|Polonium|Polonium,At|Astatine|Astaat,Rn|Radon|Radon,Fr|Francium|Fransium,Ra|Radium|Radium,Ac|Actinium|Aktinium,Th|Thorium|Torium,Pa|Protactinium|Protaktinium,U|Uranium|Uraan,Np|Neptunium|Neptunium,Pu|Plutonium|Plutonium,Am|Americium|Amerikium,Cm|Curium|Curium,Bk|Berkelium|Berkelium,Cf|Californium|Kalifornium,Es|Einsteinium|Einsteinium,Fm|Fermium|Fermium,Md|Mendelevium|Mendelevium,No|Nobelium|Nobelium,Lr|Lawrencium|Lawrencium,Rf|Rutherfordium|Rutherfordium,Db|Dubnium|Dubnium,Sg|Seaborgium|Seaborgium,Bh|Bohrium|Bohrium,Hs|Hassium|Hassium,Mt|Meitnerium|Meitnerium,Ds|Darmstadtium|Darmstadtium,Rg|Roentgenium|Roentgenium,Cn|Copernicium|Copernicium,Nh|Nihonium|Nihonium,Fl|Flerovium|Flerovium,Mc|Moscovium|Moscovium,Lv|Livermorium|Livermorium,Ts|Tennessine|Tennessine,Og|Oganesson|Oganesson'.split(',').map(x => x.split('|'));
const elName = z => EL[z - 1][document.documentElement.lang === 'af' ? 2 : 1];

/* Explore 1: All 118 Elements */
(function(){
  const $ = id => document.getElementById(id), SEMI = [5, 14, 32, 33, 51, 52], NON = [1, 2, 6, 7, 8, 9, 10, 15, 16, 17, 18, 34, 35, 36, 53, 54, 86], GAS = [1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86], LIQ = [35, 80];
  const kind = z => SEMI.includes(z) ? 's' : NON.includes(z) ? 'n' : z === 85 || z >= 109 ? 'u' : 'm', COL = { m: '#2c65a8', s: '#b45309', n: '#257a48', u: '#4b5563' };
  // column (0–17) and row (0–6; 7.4 and 8.4 for the two separate rows) of element z
  const pos = z => { if (z >= 57 && z <= 71) return [z - 54, 7.4]; if (z >= 89 && z <= 103) return [z - 86, 8.4]; if (z === 1) return [0, 0]; if (z === 2) return [17, 0];
    for (const [a, r] of [[3, 1], [11, 2]]) if (z >= a && z < a + 8) return [z - a < 2 ? z - a : z - a + 10, r];
    if (z <= 36) return [z - 19, 3]; if (z <= 54) return [z - 37, 4]; if (z <= 86) return [z < 57 ? z - 55 : z - 69, 5]; return [z < 89 ? z - 87 : z - 101, 6]; };
  let f = 'all', sel = 79;
  const on = z => f === 'all' || (f === '20' ? z <= 20 : kind(z) === f), count = k => EL.filter((_, i) => kind(i + 1) === k).length;
  $('pt-f').innerHTML = T.ptF.map(([k, l]) => `<button type="button" data-v="${k}" aria-pressed="${k === f}">${l}</button>`).join('');
  function draw(focus){
    let s = '<rect width="740" height="430" rx="12" fill="#12151d"/>';
    s += [[5, '57–71'], [6, '89–103']].map(([r, t]) => `<rect x="${10 + 80}" y="${10 + r * 42}" width="38" height="40" rx="4" fill="none" stroke="#64748b" stroke-dasharray="4 3"/><text x="${10 + 99}" y="${34 + r * 42}" font-size="10.5" font-weight="700" fill="#cbd5e1" text-anchor="middle">${t}</text>`).join('');
    s += EL.map((e, i) => { const z = i + 1, [c, r] = pos(z), x = 10 + c * 40, y = 10 + r * 42, lit = on(z);
      return `<g class="cell" data-z="${z}" tabindex="${z === sel ? 0 : -1}" role="button" aria-label="${z} ${elName(z)}, ${T.ptK[kind(z)]}" opacity="${lit ? 1 : .22}"><rect x="${x}" y="${y}" width="38" height="40" rx="4" fill="${COL[kind(z)]}" stroke="${z === sel ? '#fde047' : '#0b0e14'}" stroke-width="${z === sel ? 3 : 1}"/><text x="${x + 4}" y="${y + 12}" font-size="10" fill="#f1f5f9">${z}</text><text x="${x + 19}" y="${y + 31}" font-size="17" font-weight="800" fill="#fff" text-anchor="middle">${e[0]}</text></g>`; }).join('');
    $('pt-svg').innerHTML = s;
    if (focus) $('pt-svg').querySelector(`[data-z="${sel}"]`).focus({ preventScroll: true });
    const k = kind(sel), st = sel > 103 ? '' : T.ptAt(T.ptS[GAS.includes(sel) ? 'g' : LIQ.includes(sel) ? 'l' : 's']);
    $('pt-sym').style.background = COL[k]; $('pt-sym').innerHTML = `<small>${sel}</small>${EL[sel - 1][0]}`;
    $('pt-txt').innerHTML = `<b>${elName(sel)}</b>${T.ptK[k]} · ${T.ptNo} ${sel}${st ? ' · ' + st : ''}<br>${T.ptU[sel] || (sel > 94 ? T.ptMade : '')}`;
    const m = T.ptFb[f]; $('pt-fb').innerHTML = typeof m === 'function' ? m(count(f)) : m;
  }
  $('pt-svg').addEventListener('click', e => { const c = e.target.closest('.cell'); if (c) { sel = +c.dataset.z; draw(true); } });
  // arrow keys move to the nearest block in that direction
  $('pt-svg').addEventListener('keydown', e => {
    const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]; if (!d) return; e.preventDefault();
    const [c, r] = pos(sel); let best = 0, bd = 1e9;
    EL.forEach((_, i) => { const [x, y] = pos(i + 1), a = (x - c) * d[0] + (y - r) * d[1], b = Math.abs(x - c) * Math.abs(d[1]) + Math.abs(y - r) * Math.abs(d[0]); if (a > 0 && a + b * 20 < bd) { bd = a + b * 20; best = i + 1; } });
    if (best) { sel = best; draw(true); }
  });
  segOn($('pt-f'), v => { f = v; draw(); }); draw();
})();

/* Explore 2: Symbol Quiz (ten new questions every game) */
(function(){
  const cases = [];
  function fill(){
    cases.length = 0;
    G7.mix(Array.from({ length: 20 }, (_, i) => i + 1)).slice(0, 10).forEach((z, n) => {
      const toName = n % 2 === 0, lab = x => toName ? elName(x) : EL[x - 1][0], l = (toName ? elName(z) : EL[z - 1][0])[0];
      // wrong answers that start with the same letter are harder, so use up to two of those
      const rest = G7.mix(Array.from({ length: 20 }, (_, i) => i + 1).filter(x => x !== z)), near = rest.filter(x => lab(x)[0] === l).slice(0, 2), o = G7.mix([z, ...near, ...rest.filter(x => !near.includes(x)).slice(0, 3 - near.length)]);
      cases.push({ q: toName ? T.syN(EL[z - 1][0]) : T.syS(elName(z).toLowerCase()), o: o.map(lab), a: o.indexOf(z), w: T.syW(EL[z - 1][0], elName(z).toLowerCase()) + ' ' + (T.syX[z] || '') });
    });
  }
  fill();
  G7.cases('sy-box', { cases, ask: T.syAsk, end: (p, n) => { fill(); return T.syEnd(p, n); }, tip: T.syTip }, T);
})();

/* Explore 3: Fill Mendeleev's Gaps. n: neighbours [symbol, mass] above, left, right, below ('?' = also unknown then) */
(function(){
  const $ = id => document.getElementById(id), D = [{ z: 31, y: 1875, r: 70, m: 68, n: [['Al', 27], ['Zn', 65], '?', ['In', 115]] }, { z: 21, y: 1879, r: 45, m: 44, n: [null, ['Ca', 40], ['Ti', 48], ['Y', 89]] }, { z: 32, y: 1886, r: 73, m: 72, n: [['Si', 28], ['Ga', 70], ['As', 75], ['Sn', 119]] }];
  const at = [[112, 14], [12, 112], [212, 112], [112, 210]]; let i = 0, pts = 0, tries = 0, ok = false;
  const say = (c, h) => { $('ga-fb').className = 's-fb ' + c; $('ga-fb').innerHTML = h; };
  function draw(){
    const d = D[i], v = +$('ga-s').value; $('ga-l').textContent = T.gaL(v);
    const card = (x, y, sy, mass, st, fl) => `<rect x="${x}" y="${y}" width="96" height="92" rx="8" fill="${fl}" stroke="${st}" stroke-width="3"/><text x="${x + 48}" y="${y + 46}" font-size="34" font-weight="900" fill="#1f2937" text-anchor="middle">${sy}</text><text x="${x + 48}" y="${y + 74}" font-size="16" font-weight="700" fill="#1f2937" text-anchor="middle">${mass}</text>`;
    let s = '<rect width="320" height="320" rx="12" fill="#12151d"/>';
    d.n.forEach((n, k) => { const [x, y] = at[k]; if (!n) return; s += n === '?' ? `<rect x="${x}" y="${y}" width="96" height="92" rx="8" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/><text x="${x + 48}" y="${y + 52}" font-size="13" font-weight="700" fill="#cbd5e1" text-anchor="middle">${T.gaLost}</text>` : card(x, y, n[0], T.gaMass + ' ' + n[1], '#d6c49a', '#f7ecd0'); });
    s += ok ? card(112, 112, EL[d.z - 1][0], T.gaMass + ' ' + d.r, '#22c55e', '#dcfce7') : card(112, 112, '?', T.gaMass + ' ' + v, '#facc15', '#fff7d1');
    $('ga-svg').innerHTML = s; $('ga-go').disabled = ok; $('ga-s').disabled = ok; $('ga-next').disabled = !ok; $('ga-next').textContent = ok && i === D.length - 1 ? T.again : T.next; $('ga-n').textContent = T.gaN(pts, D.length);
  }
  function load(){ ok = false; tries = 0; $('ga-s').value = 20; say('info', T.gaAsk); draw(); }
  $('ga-s').addEventListener('input', draw);
  $('ga-go').addEventListener('click', () => {
    if (ok) return; const d = D[i], v = +$('ga-s').value, lo = d.n[1], hi = Array.isArray(d.n[2]) ? d.n[2] : ['As', 75]; tries++;
    if (v <= lo[1]) return say('bad', T.gaLo(`${lo[0]} (${lo[1]})`));
    if (v >= hi[1] && Math.abs(v - d.r) > 3) return say('bad', d.n[2] === '?' ? T.gaStep : T.gaHi(`${hi[0]} (${hi[1]})`));
    if (Math.abs(v - d.r) > 3) return say('info', T.gaNear);
    ok = true; pts++; say('good', T.gaOk(elName(d.z).toLowerCase(), d.y, d.r, d.m) + (i === D.length - 1 ? ' ' + T.gaEnd : '')); draw();
  });
  $('ga-next').addEventListener('click', () => { if (!ok) return; if (i === D.length - 1) { i = 0; pts = 0; } else i++; load(); }); load();
})();
