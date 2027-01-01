/* Coding Cauldron: the blocks, in English and Afrikaans. One line per block:
   [type, category, shape, English, Afrikaans, inputs…]   shape: h starts a script, s goes in a script, e ends one, v gives a value, b is true or false
   inputs: N#10 a number, T"Hello a text, IF? true or false, DO{ blocks inside, TO=list a menu, VAR$ a variable, FLAG! the green flag */
(function () {
'use strict';
const CATS = {
  ev: ['#8a6100', 'Events', 'Gebeure'], mo: ['#2a63cf', 'Motion', 'Beweging'], lo: ['#7443d6', 'Looks', 'Voorkoms'], so: ['#a8328f', 'Sound', 'Klank'], bd: ['#0b7566', 'Board', 'Bord'],
  co: ['#b04a00', 'Control', 'Beheer'], se: ['#1c7192', 'Sensing', 'Waarneming'], op: ['#2a7a33', 'Operators', 'Bewerkings'], va: ['#b3262e', 'Variables', 'Veranderlikes'],
  pe: ['#0f6f62', 'Pen', 'Pen'], ls: ['#1b5f9e', 'LED screen', 'LED-skerm'], sn: ['#8f3d6b', 'Sensors', 'Sensors']
};
const LIST = [
  ['ev_flag', 'ev', 'h', 'when %1 clicked', 'wanneer %1 geklik word', 'FLAG!'],
  ['ev_key', 'ev', 'h', 'when %1 key pressed', 'wanneer %1-sleutel gedruk word', 'KEY=key'],
  ['ev_click', 'ev', 'h', 'when this sprite clicked', 'wanneer hierdie karakter geklik word'],
  ['ev_get', 'ev', 'h', 'when I receive %1', 'wanneer ek %1 ontvang', 'MSG=msg'],
  ['ev_send', 'ev', 's', 'broadcast %1', 'stuur boodskap %1', 'MSG=msg'],
  ['bd_start', 'bd', 'h', 'when the board switches on', 'wanneer die bord aanskakel'],
  ['bd_button', 'bd', 'h', 'when button %1 pressed', 'wanneer knoppie %1 gedruk word', 'BTN=btn'],
  ['bd_led', 'bd', 's', 'switch LED %1 %2', 'skakel LED %1 %2', 'PIN=pin', 'ON=on'],
  ['bd_rgb', 'bd', 's', 'colour LED %1', 'kleur-LED %1', 'COL=col'],
  ['bd_buzz', 'bd', 's', 'switch buzzer %1', 'skakel gonser %1', 'ON=on'],
  ['bd_off', 'bd', 's', 'switch everything off', 'skakel alles af'],
  ['bd_note', 'bd', 's', 'play note %1 for %2 beat', 'speel noot %1 vir %2 maat', 'NOTE=note', 'BEAT=beat'],
  ['bd_servo', 'bd', 's', 'turn servo to %1 degrees', 'draai servo na %1 grade', 'N#90'],
  ['bd_icon', 'ls', 's', 'show picture %1', 'wys prent %1', 'ICON=icon'],
  ['bd_leds', 'ls', 's', 'show LEDs', 'wys LED’s'],
  ['bd_num', 'ls', 's', 'show number %1', 'wys getal %1', 'N#0'],
  ['bd_str', 'ls', 's', 'show text %1', 'wys teks %1', 'T"Hello|Hallo'],
  ['bd_clear', 'ls', 's', 'clear screen', 'maak skerm skoon'],
  ['bd_shake', 'sn', 'h', 'when shaken', 'wanneer geskud'],
  ['bd_pressed', 'sn', 'b', 'button %1 pressed?', 'knoppie %1 gedruk?', 'BTN=btn'],
  ['bd_light', 'sn', 'v', 'light level', 'ligvlak'], ['bd_temp', 'sn', 'v', 'temperature (°C)', 'temperatuur (°C)'], ['bd_sound', 'sn', 'v', 'sound level', 'klankvlak'], ['bd_moist', 'sn', 'v', 'soil moisture (%)', 'grondvog (%)'], ['bd_motion', 'sn', 'b', 'movement seen?', 'beweging gesien?'],
  ['mo_move', 'mo', 's', 'move %1 steps', 'beweeg %1 treë', 'N#10'],
  ['mo_right', 'mo', 's', 'turn ↻ %1 degrees', 'draai ↻ %1 grade', 'N#15'],
  ['mo_left', 'mo', 's', 'turn ↺ %1 degrees', 'draai ↺ %1 grade', 'N#15'],
  ['mo_goto', 'mo', 's', 'go to x: %1 y: %2', 'gaan na x: %1 y: %2', 'X#0', 'Y#0'],
  ['mo_to', 'mo', 's', 'go to %1', 'gaan na %1', 'TO=place'],
  ['mo_glide', 'mo', 's', 'glide %1 secs to x: %2 y: %3', 'gly %1 sek. na x: %2 y: %3', 'S#1', 'X#100', 'Y#0'],
  ['mo_glideto', 'mo', 's', 'glide %1 secs to %2', 'gly %1 sek. na %2', 'S#1', 'TO=place'],
  ['mo_dir', 'mo', 's', 'point in direction %1', 'wys in rigting %1', 'N#90'],
  ['mo_face', 'mo', 's', 'point towards %1', 'wys na %1', 'TO=thing'],
  ['mo_dx', 'mo', 's', 'change x by %1', 'verander x met %1', 'N#10'],
  ['mo_setx', 'mo', 's', 'set x to %1', 'stel x op %1', 'N#0'],
  ['mo_dy', 'mo', 's', 'change y by %1', 'verander y met %1', 'N#10'],
  ['mo_sety', 'mo', 's', 'set y to %1', 'stel y op %1', 'N#0'],
  ['mo_bounce', 'mo', 's', 'if on edge, bounce', 'as op rand, bons terug'],
  ['mo_rot', 'mo', 's', 'set rotation style %1', 'stel draaistyl %1', 'ROT=rot'],
  ['mo_x', 'mo', 'v', 'x position', 'x-posisie'], ['mo_y', 'mo', 'v', 'y position', 'y-posisie'], ['mo_dirv', 'mo', 'v', 'direction', 'rigting'],
  ['lo_sayfor', 'lo', 's', 'say %1 for %2 seconds', 'sê %1 vir %2 sekondes', 'T"Hello!|Hallo!', 'S#2'],
  ['lo_say', 'lo', 's', 'say %1', 'sê %1', 'T"Hello!|Hallo!'],
  ['lo_show', 'lo', 's', 'show', 'wys'], ['lo_hide', 'lo', 's', 'hide', 'versteek'],
  ['lo_dsize', 'lo', 's', 'change size by %1', 'verander grootte met %1', 'N#10'],
  ['lo_size', 'lo', 's', 'set size to %1 %', 'stel grootte op %1 %', 'N#100'],
  ['lo_back', 'lo', 's', 'switch backdrop to %1', 'verander agtergrond na %1', 'BACK=back'],
  ['lo_sizev', 'lo', 'v', 'size', 'grootte'],
  ['lo_fx', 'lo', 's', 'change %1 effect by %2', 'verander %1-effek met %2', 'FX=fx', 'N#25'],
  ['lo_fxset', 'lo', 's', 'set %1 effect to %2', 'stel %1-effek op %2', 'FX=fx', 'N#0'],
  ['lo_fxclear', 'lo', 's', 'clear graphic effects', 'verwyder grafiese effekte'],
  ['pe_clear', 'pe', 's', 'erase all', 'vee alles uit'], ['pe_stamp', 'pe', 's', 'stamp', 'stempel'], ['pe_down', 'pe', 's', 'pen down', 'pen neer'], ['pe_up', 'pe', 's', 'pen up', 'pen op'],
  ['pe_col', 'pe', 's', 'set pen colour to %1', 'stel penkleur op %1', 'COL=paint'], ['pe_dcol', 'pe', 's', 'change pen colour by %1', 'verander penkleur met %1', 'N#10'], ['pe_size', 'pe', 's', 'set pen size to %1', 'stel pengrootte op %1', 'N#3'],
  ['so_play', 'so', 's', 'play sound %1 until done', 'speel klank %1 tot klaar', 'SND=snd'],
  ['co_wait', 'co', 's', 'wait %1 seconds', 'wag %1 sekondes', 'S#1'],
  ['co_repeat', 'co', 's', 'repeat %1 %2', 'herhaal %1 keer %2', 'N#10', 'DO{'],
  ['co_forever', 'co', 'e', 'forever %1', 'vir altyd %1', 'DO{'],
  ['co_if', 'co', 's', 'if %1 then %2', 'as %1 dan %2', 'IF?', 'DO{'],
  ['co_ifelse', 'co', 's', 'if %1 then %2 else %3', 'as %1 dan %2 anders %3', 'IF?', 'DO{', 'ELSE{'],
  ['co_waituntil', 'co', 's', 'wait until %1', 'wag totdat %1', 'IF?'],
  ['co_until', 'co', 's', 'repeat until %1 %2', 'herhaal totdat %1 %2', 'IF?', 'DO{'],
  ['co_stop', 'co', 'e', 'stop %1', 'stop %1', 'WHAT=stop'],
  ['se_touch', 'se', 'b', 'touching %1 ?', 'raak aan %1 ?', 'TO=touch'],
  ['se_colour', 'se', 'b', 'touching colour %1 ?', 'raak aan kleur %1 ?', 'COL=paint'],
  ['se_ask', 'se', 's', 'ask %1 and wait', 'vra %1 en wag', 'T"What’s your name?|Wat is jou naam?'],
  ['se_answer', 'se', 'v', 'answer', 'antwoord'],
  ['se_key', 'se', 'b', 'key %1 pressed?', '%1-sleutel gedruk?', 'KEY=key'],
  ['se_down', 'se', 'b', 'mouse down?', 'muis gedruk?'], ['se_mx', 'se', 'v', 'mouse x', 'muis-x'], ['se_my', 'se', 'v', 'mouse y', 'muis-y'],
  ['se_timer', 'se', 'v', 'timer', 'tydhouer'], ['se_zero', 'se', 's', 'reset timer', 'stel tydhouer op 0'],
  ['op_add', 'op', 'v', '%1 + %2', '%1 + %2', 'A# ', 'B# '], ['op_sub', 'op', 'v', '%1 − %2', '%1 − %2', 'A# ', 'B# '], ['op_mul', 'op', 'v', '%1 × %2', '%1 × %2', 'A# ', 'B# '], ['op_div', 'op', 'v', '%1 ÷ %2', '%1 ÷ %2', 'A# ', 'B# '],
  ['op_rnd', 'op', 'v', 'pick random %1 to %2', 'kies lukraak %1 tot %2', 'A#1', 'B#10'],
  ['op_gt', 'op', 'b', '%1 > %2', '%1 > %2', 'A"|', 'B"50|50'], ['op_lt', 'op', 'b', '%1 < %2', '%1 < %2', 'A"|', 'B"50|50'], ['op_eq', 'op', 'b', '%1 = %2', '%1 = %2', 'A"|', 'B"50|50'],
  ['op_and', 'op', 'b', '%1 and %2', '%1 en %2', 'A?', 'B?'], ['op_or', 'op', 'b', '%1 or %2', '%1 of %2', 'A?', 'B?'], ['op_not', 'op', 'b', 'not %1', 'nie %1 nie', 'A?'],
  ['op_join', 'op', 'v', 'join %1 %2', 'voeg %1 %2 saam', 'A"Hello |Hallo ', 'B"world|wêreld'], ['op_len', 'op', 'v', 'length of %1', 'lengte van %1', 'A"world|wêreld'],
  ['op_mod', 'op', 'v', '%1 mod %2', '%1 mod %2', 'A# ', 'B# '], ['op_round', 'op', 'v', 'round %1', 'rond %1 af', 'A# '],
  ['va_get', 'va', 'v', '%1', '%1', 'VAR$'], ['va_set', 'va', 's', 'set %1 to %2', 'stel %1 op %2', 'VAR$', 'V"0|0'], ['va_change', 'va', 's', 'change %1 by %2', 'verander %1 met %2', 'VAR$', 'V#1'],
  ['va_show', 'va', 's', 'show variable %1', 'wys veranderlike %1', 'VAR$'], ['va_hide', 'va', 's', 'hide variable %1', 'versteek veranderlike %1', 'VAR$']
];
/* The menus: [value, English, Afrikaans] */
const M = {
  key: [['space', 'space', 'spasie'], ['up', '↑ up', '↑ op'], ['down', '↓ down', '↓ af'], ['right', '→ right', '→ regs'], ['left', '← left', '← links'], ['any', 'any', 'enige'], ...'abcdefghijklmnopqrstuvwxyz0123456789'.split('').map(c => [c, c, c])],
  msg: [['m1', 'message 1', 'boodskap 1'], ['m2', 'message 2', 'boodskap 2'], ['m3', 'message 3', 'boodskap 3'], ['go', 'go', 'begin'], ['win', 'you win', 'jy wen'], ['over', 'game over', 'spel verby']],
  btn: [['A', 'A', 'A'], ['B', 'B', 'B'], ['AB', 'A+B', 'A+B']],
  icon: [['heart', 'heart', 'hart'], ['small', 'small heart', 'klein hart'], ['happy', 'happy', 'bly'], ['sad', 'sad', 'hartseer'], ['angry', 'angry', 'kwaad'], ['asleep', 'asleep', 'slaap'], ['surprised', 'surprised', 'verbaas'], ['yes', 'yes', 'ja'], ['no', 'no', 'nee'], ['up', 'arrow up', 'pyl op'], ['down', 'arrow down', 'pyl af'], ['left', 'arrow left', 'pyl links'], ['right', 'arrow right', 'pyl regs'], ['rock', 'rock', 'klip'], ['paper', 'paper', 'papier'], ['scissors', 'scissors', 'skêr'], ['sun', 'sun', 'son'], ['moon', 'moon', 'maan'], ['drop', 'drop', 'druppel'], ['music', 'music', 'musiek'], ['cat', 'cat', 'kat'], ['house', 'house', 'huis'], ['full', 'all on', 'alles aan'], ['dot', 'dot', 'kolletjie']],
  note: [['C', 'C (do)', 'C (do)'], ['D', 'D (re)', 'D (re)'], ['E', 'E (mi)', 'E (mi)'], ['F', 'F (fa)', 'F (fa)'], ['G', 'G (so)', 'G (so)'], ['A', 'A (la)', 'A (la)'], ['B', 'B (ti)', 'B (ti)'], ['C2', 'high C (do)', 'hoë C (do)']], beat: [['1', '1', '1'], ['0.5', '½', '½'], ['2', '2', '2']],
  fx: [['colour', 'colour', 'kleur'], ['bright', 'brightness', 'helderheid'], ['ghost', 'ghost', 'spook']], on: [['on', 'on', 'aan'], ['off', 'off', 'af']],
  col: [['red', 'red', 'rooi'], ['orange', 'orange', 'oranje'], ['yellow', 'yellow', 'geel'], ['green', 'green', 'groen'], ['blue', 'blue', 'blou'], ['purple', 'purple', 'pers'], ['white', 'white', 'wit'], ['off', 'off', 'af']],
  paint: [['red', 'red', 'rooi'], ['orange', 'orange', 'oranje'], ['yellow', 'yellow', 'geel'], ['green', 'green', 'groen'], ['blue', 'blue', 'blou'], ['purple', 'purple', 'pers']],
  rot: [['lr', 'left-right', 'links-regs'], ['all', 'all around', 'heeltemal om'], ['no', 'don’t rotate', 'moenie draai nie']], stop: [['all', 'all', 'alles'], ['this', 'this script', 'hierdie blokke']],
  back: [['white', 'White', 'Wit'], ['grid', 'x and y grid', 'x- en y-rooster'], ['squares', 'Squares', 'Blokkies'], ['veld', 'Veld', 'Veld'], ['beach', 'Beach', 'Strand'], ['sea', 'Under water', 'Onder water'], ['space', 'Space', 'Ruimte'], ['street', 'Street', 'Straat'], ['soccer', 'Soccer field', 'Sokkerveld'], ['class', 'Classroom', 'Klaskamer'], ['night', 'Night', 'Nag']],
  snd: [['pop', 'pop', 'plop'], ['beep', 'beep', 'biep'], ['boing', 'boing', 'boing'], ['drum', 'drum', 'trom'], ['win', 'well done', 'mooi so'], ['lose', 'oh no', 'o nee']],
  random: ['random', 'random position', 'lukrake plek'], mouse: ['mouse', 'mouse-pointer', 'muiswyser'], edge: ['edge', 'edge', 'rand'],
  led: { red: ['red', 'rooi'], yellow: ['yellow', 'geel'], green: ['green', 'groen'], blue: ['blue', 'blou'], white: ['white', 'wit'] }
};
/* Two sprites seen from above, with a clear front at the right: they are easy to follow when they turn. */
const TOP = {
  'top-plane': '<path d="M96 50C96 45 88 42 78 42H60L42 8H32L41 42H22L12 30H5L10 50L5 70H12L22 58H41L32 92H42L60 58H78C88 58 96 55 96 50Z" fill="#e8562f" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/><path d="M82 44Q90 46 90 50T82 56Z" fill="#12305c"/><path d="M24 50H74" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>',
  'top-robot': '<g stroke="#fff" stroke-width="4" paint-order="stroke"><rect x="14" y="8" width="50" height="15" rx="5" fill="#20242d"/><rect x="14" y="77" width="50" height="15" rx="5" fill="#20242d"/><path d="M12 22H70L92 38V62L70 78H12Z" fill="#2aa198" stroke-linejoin="round"/></g><circle cx="74" cy="37" r="7" fill="#fff"/><circle cx="74" cy="63" r="7" fill="#fff"/><circle cx="76.5" cy="37" r="3.5" fill="#14151c"/><circle cx="76.5" cy="63" r="3.5" fill="#14151c"/><rect x="24" y="36" width="28" height="28" rx="5" fill="#ffd23f"/><path d="M32 43L46 50L32 57Z" fill="#14151c"/>'
};
const FLAG = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5 2v20" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M6 3c5-2 8 3 14 1v9c-6 2-9-3-14-1z" fill="#5ee07c" stroke="#fff" stroke-width="1.4"/></svg>');
let af = 0, now = null; // the language of the blocks, and the lab that is being drawn
const labOf = f => { const b = f && f.getSourceBlock && f.getSourceBlock(), w = b && b.workspace; return (w && ((w.targetWorkspace && w.targetWorkspace.lab) || w.lab)) || now; };
const pick = l => l.map(x => [x[1 + af], x[0]]);
function menu(list) {
  if (M[list]) return pick(M[list]);
  if (list === 'pin') return function () { const L = labOf(this), own = L && L.project.leds, led = own && own.length ? own : [['0', 'red'], ['1', 'yellow'], ['2', 'green']]; return led.map(([p, c]) => [`${M.led[c][af]} (${af ? 'pen' : 'pin'} ${p})`, p]); };
  return function () { // the other sprites, by name
    const L = labOf(this), me = L && L.me, all = (L ? L.project.sprites : []).filter(s => s !== me).map(s => [s.name, s.id]), at = M.mouse, first = list === 'touch' ? [M.edge, at] : list === 'place' ? [M.random, at] : [at];
    return [...pick(first), ...all];
  };
}
function define(lang) {
  af = lang === 'af' ? 1 : 0;
  LIST.forEach(([type, cat, shape, en, afr, ...args]) => {
    const def = { type, message0: af ? afr : en, colour: CATS[cat][0], inputsInline: true, args0: args.map(a => {
      const [, n, k, v] = /^([A-Z]+)([#"?{=$!])([\s\S]*)$/.exec(a);
      return k === '#' || k === '"' ? { type: 'input_value', name: n, check: 'Val' } : k === '?' ? { type: 'input_value', name: n, check: 'Boolean' } : k === '{' ? { type: 'input_statement', name: n } : k === '=' ? { type: 'field_dropdown', name: n, options: menu(v) } : k === '$' ? { type: 'field_variable', name: n } : { type: 'field_image', src: FLAG, width: 24, height: 24, alt: af ? 'groen vlag' : 'green flag' };
    }) };
    if (shape === 'v') def.output = 'Val'; else if (shape === 'b') def.output = 'Boolean'; else { if (shape !== 'h') def.previousStatement = null; if (shape !== 'e') def.nextStatement = null; }
    Blockly.Blocks[type] = { init() { this.jsonInit(def); if (shape === 'h') this.hat = 'cap'; } };
  });
  Blockly.Blocks.bd_leds = { init() { const r = n => [0, 1, 2, 3, 4].map(i => ({ type: 'field_checkbox', name: 'L' + (n * 5 + i), checked: false })), d = { type: 'bd_leds', message0: af ? 'wys LED’s' : 'show LEDs', colour: CATS.ls[0], previousStatement: null, nextStatement: null }; for (let n = 0; n < 5; n++) { d['message' + (n + 1)] = '%1 %2 %3 %4 %5'; d['args' + (n + 1)] = r(n); } this.jsonInit(d); } }; // a picture of 5 × 5 tick boxes
  Blockly.Blocks.sh_num = { init() { this.jsonInit({ type: 'sh_num', message0: '%1', args0: [{ type: 'field_number', name: 'NUM', value: 0 }], output: 'Val', colour: '#ffffff' }); } };
  Blockly.Blocks.sh_txt = { init() { this.jsonInit({ type: 'sh_txt', message0: '%1', args0: [{ type: 'field_input', name: 'TEXT', text: '' }], output: 'Val', colour: '#ffffff' }); } };
  const en = define.en = define.en || Object.assign({}, Blockly.Msg);
  Object.assign(Blockly.Msg, en, af ? { DUPLICATE_BLOCK: 'Dupliseer', DELETE_BLOCK: 'Vee blok uit', DELETE_X_BLOCKS: 'Vee %1 blokke uit', DELETE_ALL_BLOCKS: 'Vee al %1 blokke uit?', ADD_COMMENT: 'Voeg nota by', REMOVE_COMMENT: 'Verwyder nota', HELP: 'Hulp', UNDO: 'Ontdoen', REDO: 'Herdoen', CLEAN_UP: 'Rangskik blokke',
    RENAME_VARIABLE: 'Hernoem veranderlike…', RENAME_VARIABLE_TITLE: 'Nuwe naam vir “%1”:', DELETE_VARIABLE: 'Vee die veranderlike “%1” uit', DELETE_VARIABLE_CONFIRMATION: 'Vee %1 gebruike van die veranderlike “%2” uit?', VARIABLE_ALREADY_EXISTS: 'Daar is reeds ’n veranderlike met die naam “%1”.' } : { DELETE_VARIABLE: 'Delete the variable “%1”' });
}
/* A block for the list at the side, with its white boxes filled in. */
function item(type, more) {
  const r = LIST.find(x => x[0] === type), o = { kind: 'block', type };
  r.slice(5).forEach(a => { const m = /^([A-Z]+)([#"])([\s\S]*)$/.exec(a); if (!m) return; o.inputs = o.inputs || {}; const t = m[3].split('|'); o.inputs[m[1]] = { shadow: m[2] === '#' ? { type: 'sh_num', fields: { NUM: +m[3] } } : { type: 'sh_txt', fields: { TEXT: t[af] == null ? t[0] : t[af] } } }; });
  return Object.assign(o, more);
}
window.CauldronBlocks = { CATS, LIST, M, TOP, define, item, set now(l) { now = l; }, name: c => CATS[c][1 + af], word: (list, v) => { const x = M[list].find(q => q[0] === v); return x ? x[1 + af] : v; } };
})();
