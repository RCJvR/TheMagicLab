/* Math Magician visuals — which lesson shows which visual.
 * MMVisMap['grade:topic'] = [visual, options] or a list of those.
 * MMVisFiles says which file holds each visual, so a lesson loads only what it needs. */
(function () {
  'use strict';
  const files = {
    shapes: 'solid area pyth transform triangle quad similar ratio altitude angles box',
    trig: 'circle-trig right twotri bearing rules trigfn compound tri3d circle',
    graphs: 'fgraph vlt parab simul inverse cubic secant motion coord coord4 lines2 eqcircle seqgraph geosum gauss growth annuity',
    data: 'dataplot pie ogive longrun tree venn venn3 twoway counting regress',
    number: 'factors ratiobar rateline pctbar intline squares areamodel tiles balance fracbar grid fracmul machine reals'
  };
  window.MMVisFiles = {};
  for (const f in files) files[f].split(' ').forEach(id => { MMVisFiles[id] = f; });

  // other instructions for a visual that is used in a different way
  const up = { mode: 'up', h: ['Change the angle and the distance. The tower is drawn to size.', 'Verander die hoek en die afstand. Die toring word volgens skaal geteken.'] };
  const addf = { op: 1, h: ['To add or subtract, all the pieces must be the same size. Cut both bars into equal pieces.', 'Om op te tel of af te trek, moet al die stukke ewe groot wees. Sny albei stawe in gelyke stukke.'] };
  const any = { q: ['any'], h: ['Drag the corners of ABCD anywhere. Watch the shape made by the midpoints.', 'Sleep die hoekpunte van ABCD enige plek heen. Kyk na die vorm wat die middelpunte maak.'] };
  const circ = (m, en, af) => ['eqcircle', { m, h: [en, af] }];
  const box = { show: ['box'] }, lin = { m: ['lin'] }, all = ['line', 'par', 'hyp', 'exp'];
  window.MMVisMap = {
    // ── Grade 7 ──
    '7:303': ['rateline'], '7:304': ['pctbar'], '7:306': ['growth'], '7:401': ['squares'], '7:704': ['fracbar', addf], '7:706': ['fracmul'],
    '7:903': ['grid', { mode: 'add' }], '7:904': ['grid', { mode: 'mul' }], '7:905': ['grid', { mode: 'place' }],
    '7:1003': ['machine'], '7:1302': ['seqgraph', { m: ['lin'], pos: 1 }], '7:1303': ['squares'], '7:1405': ['balance', { kind: 'one' }],
    '7:1803': ['intline', { op: '+' }], '7:1804': ['intline', { op: '-' }], '7:1805': ['areamodel', { mode: 'num' }], '7:1901': ['seqgraph', lin], '7:1904': ['intline', { op: '+' }],
    '7:2003': ['dataplot'], '7:2103': ['longrun'],
    // ── Grade 8 ──
    '8:102': ['areamodel', { mode: 'num' }], '8:105': ['factors'], '8:106': ['ratiobar'], '8:107': ['rateline'], '8:108': ['pctbar'],
    '8:205': ['intline', { op: '×' }], '8:206': ['intline', { op: '×' }], '8:207': ['areamodel', { mode: 'num' }], '8:208': ['squares'], '8:301': ['squares'],
    '8:401': ['seqgraph', { m: ['lin', 'geo'] }], '8:402': ['seqgraph', { m: ['lin', 'geo'], pos: 1 }], '8:501': ['machine'],
    '8:601': ['tiles'], '8:602': ['tiles'], '8:603': ['tiles'], '8:605': ['areamodel', { mode: 'num' }],
    '8:702': ['balance', { kind: 'one' }], '8:703': ['balance', { kind: 'one' }], '8:704': ['balance', { kind: 'two' }],
    '8:801': ['angles', { m: ['c', 's'] }], '8:1001': ['triangle', { mode: 'angles' }], '8:1101': ['fracbar'], '8:1109': ['pctbar'],
    '8:1201': ['grid', { mode: 'place' }], '8:1202': ['grid', { mode: 'add' }], '8:1203': ['grid', { mode: 'mul' }],
    '8:1301': ['pyth'], '8:1402': ['area', { shapes: ['rect', 'tri', 'para', 'circ'] }], '8:1503': ['solid', { shapes: ['cube', 'cuboid'], do: ['size'] }],
    '8:1602': ['dataplot'], '8:1603': ['pie'], '8:1604': ['dataplot', box], '8:1701': ['longrun'], '8:1702': ['tree', { mode: 'count', h: ['Follow every branch from left to right. Each path is one outcome.', 'Volg elke tak van links na regs. Elke pad is een uitkoms.'] }], '8:1703': ['longrun'],
    '8:1802': ['transform', { m: ['r90', 'r180', 'r270', 'k'] }],
    '8:1901': ['solid', { shapes: ['cube', 'cuboid', 'tprism', 'hprism', 'spyr', 'tet', 'cyl', 'cone', 'sph'], do: ['net', 'cut'] }],
    '8:1902': ['solid', { shapes: ['cube', 'cuboid', 'tprism', 'hprism', 'spyr', 'tet'], do: ['net'] }],
    // ── Grade 9 ──
    '9:0': ['reals'], '9:1': [['ratiobar'], ['rateline']], '9:2': ['growth'], '9:4': ['areamodel', { mode: 'num' }], '9:5': ['fracbar', addf], '9:6': ['grid', { mode: 'mul' }],
    '9:9': ['seqgraph', { m: ['lin', 'geo'] }], '9:11': ['machine'], '9:13': ['areamodel', { mode: 'mul' }], '9:15': ['areamodel', { mode: 'fac' }], '9:16': ['areamodel', { mode: 'fac' }], '9:801': ['areamodel', { mode: 'fac' }],
    '9:17': ['balance', { kind: 'two' }], '9:901': ['balance', { kind: 'two' }], '9:18': ['parab', { lite: 1 }], '9:21': [['triangle', { mode: 'angles' }], ['quad', { q: ['par', 'rect', 'rhom', 'sq', 'kite', 'trap'] }]],
    '9:22': ['similar'], '9:23': ['angles', { m: ['c', 's', 'v', 'p'] }], '9:25': ['pyth', { find: 1 }], '9:26': ['pyth', { find: 1 }],
    '9:27': ['area', { shapes: ['rect', 'tri', 'circ', 'L'] }], '9:28': ['area', { shapes: ['tri', 'para', 'trap', 'kite', 'rhom', 'circ'] }],
    '9:29': ['solid', { shapes: ['cuboid', 'tprism', 'cyl'], do: ['size', 'net'] }], '9:30': ['solid', { shapes: ['cuboid', 'tprism', 'cyl'], do: ['size'] }],
    '9:32': ['transform', { m: ['r90', 'r180', 'r270', 'k'] }], '9:33': ['solid', { shapes: ['cube', 'cuboid', 'tprism', 'hprism', 'spyr', 'tet'], do: ['net', 'cut'] }],
    '9:34': ['solid', { shapes: ['cube', 'tprism', 'hprism', 'spyr', 'tet', 'cyl', 'cone', 'sph'], do: ['net', 'cut'] }],
    '9:35': ['dataplot', box], '9:37': ['dataplot', box], '9:38': ['longrun'], '9:39': ['twoway'],
    // ── Grade 10 ──
    '10:100': ['reals'], '10:101': ['areamodel', { mode: 'fac' }], '10:102': ['areamodel', { mode: 'mul' }], '10:201': ['simul', { k: 'exp' }], '10:203': ['simul', { k: 'exp' }],
    '10:300': ['seqgraph', { m: ['lin'], graph: 1 }], '10:301': ['seqgraph', { m: ['lin'], graph: 1, pos: 1 }], '10:302': ['seqgraph', { m: ['lin', 'quad', 'geo'] }],
    '10:400': ['parab', { lite: 1 }], '10:401': ['simul', { k: 'ineq' }], '10:402': ['simul', { k: 'll' }], '10:403': ['simul', { k: 'll' }],
    '10:500': ['right'], '10:501': ['circle-trig', { mode: 'ratio' }], '10:502': ['right'], '10:503': ['circle-trig', { mode: 'id' }],
    '10:600': ['fgraph', { fns: ['line', 'par', 'hyp'] }], '10:601': [['fgraph', { fns: ['exp'] }], ['circle-trig', { mode: 'ratio' }]], '10:602': ['vlt'], '10:603': ['fgraph', { fns: all }],
    '10:700': ['triangle', { mode: 'angles' }], '10:701': ['triangle', { mode: 'mid' }], '10:702': ['quad', { q: ['kite', 'trap'] }], '10:703': ['quad', { q: ['par', 'rect', 'rhom', 'sq'] }],
    '10:800': ['coord'], '10:801': ['coord'], '10:802': ['coord'], '10:803': ['coord4'],
    '10:900': ['growth'], '10:901': ['growth'], '10:902': ['growth'], '10:903': ['growth'],
    '10:1000': ['dataplot'], '10:1001': ['dataplot', box], '10:1002': ['dataplot', box], '10:1003': ['dataplot', box],
    '10:1100': ['right', up], '10:1101': ['twotri'], '10:1102': ['bearing'], '10:1103': ['right', up],
    '10:1200': ['quad', { q: ['par', 'rect', 'rhom', 'sq', 'kite', 'trap'] }], '10:1201': ['quad', { q: ['par'] }], '10:1202': ['quad', { q: ['par', 'rhom', 'kite'] }], '10:1203': ['quad', any],
    '10:1300': ['solid', { shapes: ['cuboid', 'tprism', 'cyl', 'spyr', 'cone', 'sph'], do: ['size', 'net'] }], '10:1301': ['solid', { shapes: ['cuboid', 'tprism', 'cyl', 'cone', 'sph'], do: ['size', 'k'] }],
    '10:1302': ['solid', { shapes: ['cylcone', 'cylhemi'], do: ['size', 'cut'] }], '10:1303': ['solid', { shapes: ['spyr', 'cone'], do: ['size', 'net', 'cut'] }],
    '10:1400': ['venn'], '10:1401': ['venn', { i: 0 }], '10:1402': ['longrun'], '10:1403': ['twoway'],
    // ── Grade 11 ──
    '11:101': ['simul', { k: 'sqrt' }], '11:200': ['parab'], '11:201': [['parab', { ineq: 1 }], ['simul', { k: 'lp' }]], '11:202': ['parab', { b: -3, c: 1 }], '11:203': ['parab'],
    '11:300': ['seqgraph', { m: ['quad'] }], '11:301': ['seqgraph', { m: ['quad'] }], '11:302': ['seqgraph', { m: ['quad'] }],
    '11:400': ['coord', { inc: 1 }], '11:401': ['coord', { inc: 1 }], '11:402': ['lines2'],
    '11:500': ['fgraph', { fns: ['par', 'hyp', 'exp'], p: 1 }], '11:501': ['trigfn', { p: 30 }], '11:502': ['fgraph', { fns: ['par', 'hyp', 'exp'], p: 1 }], '11:503': ['fgraph', { fns: ['hyp'], p: 1, sym: 1 }],
    '11:600': ['circle-trig', { mode: 'red' }], '11:601': ['rules'], '11:602': ['trigfn', { solve: 1 }],
    '11:700': ['solid', { shapes: ['cone', 'spyr', 'sph', 'hemi', 'cylcone', 'cylhemi'], do: ['size', 'cut'] }], '11:701': ['solid', { shapes: ['cuboid', 'cyl', 'cone', 'sph'], do: ['size', 'k'] }], '11:702': ['solid', { shapes: ['cylcone', 'cylhemi'], do: ['size', 'cut'] }], '11:703': ['twotri'],
    '11:800': ['circle', { th: ['centre', 'semi', 'same', 'cyc', 'chord'] }], '11:801': ['circle', { th: ['tan2', 'tc', 'chord'] }], '11:802': ['circle', { th: ['chord'] }], '11:803': ['circle', { th: ['cyc', 'tc', 'centre', 'same', 'tan2'] }], '11:804': ['circle', { th: ['chord', 'centre', 'cyc', 'tc'] }],
    '11:900': ['growth', { m: 'dep' }], '11:901': ['growth', { m: 'eff' }], '11:902': ['growth', { m: 'eff' }], '11:903': ['growth'],
    '11:1000': ['tree', { mode: 'draw' }], '11:1001': [['venn', { ind: 1 }], ['tree', { mode: 'draw' }], ['twoway', { ind: 1 }]], '11:1002': ['venn3'], '11:1003': ['counting'],
    '11:1100': [['ogive'], ['dataplot', { show: ['sd'] }]], '11:1101': ['dataplot', { show: ['box', 'skew'] }], '11:1102': ['dataplot', { show: ['sd'] }], '11:1103': ['dataplot', { show: ['sd'] }],
    // ── Grade 12 ──
    '12:100': ['seqgraph', { m: ['lin', 'geo'] }], '12:101': ['geosum'], '12:102': ['seqgraph', { m: ['lin', 'quad', 'geo'] }], '12:103': [['gauss'], ['geosum']],
    '12:200': ['inverse'], '12:201': ['inverse', { fns: ['exp'] }], '12:202': ['inverse', { fns: ['quad'] }], '12:203': ['inverse', { fns: ['exp'] }], '12:204': ['fgraph', { fns: ['exp'], p: 1 }],
    '12:300': ['annuity', { m: 'fv' }], '12:301': ['annuity', { m: 'pv' }], '12:302': [['growth'], ['growth', { m: 'dep' }]], '12:303': ['annuity', { m: 'pv' }], '12:304': ['annuity', { m: 'pv' }],
    '12:400': ['compound', { double: 1 }], '12:401': [['trigfn', { solve: 1 }], ['tri3d']], '12:402': [['rules'], ['tri3d']], '12:403': ['circle-trig', { mode: 'id' }], '12:404': ['circle-trig', { mode: 'red' }], '12:405': ['trigfn', { p: 30 }],
    '12:500': ['cubic'], '12:501': ['cubic'], '12:502': ['cubic', { d: 1 }], '12:503': ['cubic', { d: 1 }], '12:504': ['cubic', { k: 1 }],
    '12:600': ['secant'], '12:601': [['cubic', { d: 1 }], ['box']], '12:602': ['motion'], '12:603': ['cubic', { d: 1, k: 1 }],
    '12:700': ['eqcircle', { m: 'c' }], '12:701': circ('tan', 'Move the point of contact. The tangent is always at 90° to the radius.', 'Beweeg die raakpunt. Die raaklyn is altyd 90° met die radius.'), '12:702': circ('line', 'Move the line or the circle. Does the line cut the circle, touch it or miss it?', 'Beweeg die lyn of die sirkel. Sny, raak of mis die lyn die sirkel?'), '12:703': circ('ext', 'Drag P or the centre. Two tangents can be drawn from a point outside the circle.', 'Sleep P of die middelpunt. Twee raaklyne kan uit \'n punt buite die sirkel getrek word.'), '12:704': circ('two', 'Drag the two centres. Compare the distance between them with the two radii.', 'Sleep die twee middelpunte. Vergelyk die afstand tussen hulle met die twee radiusse.'),
    '12:800': ['ratio'], '12:801': ['altitude'], '12:802': ['similar'], '12:803': [['similar'], ['altitude']],
    '12:900': ['regress'], '12:901': ['regress'], '12:902': ['dataplot', { show: ['box', 'skew'] }],
    '12:1000': ['counting'], '12:1001': ['counting'], '12:1002': ['venn', { ind: 1 }], '12:1003': ['tree', { mode: 'draw', back: 0 }]
  };
})();
