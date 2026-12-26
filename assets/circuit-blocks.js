/* Block coding for Model Mage Circuits, on Blockly.
   CircuitBlocks.mount(div, {onChange, narrow}) once, then
     .load(program)   a saved workspace, or the older {setup, loop, vars} list
     .save()          the workspace as plain data
     .toCode()        the program as an Arduino sketch
     .show(category)  fills the block list
   Every block turns into ordinary Uno code, so what runs here also runs on a
   real board. */
(function(){
'use strict';
// the words in the chosen language (assets/circuits-af.js); English without that file
const L = window.CircuitLang || { t:s => s, block:() => null, menus:null };
const COLOURS = { output:'#2f74d0', control:'#b86200', input:'#7a52cc', math:'#2f7d3a', notes:'#646b75', vars:'#a93aa9' };
const CATEGORIES = [['output','Output'],['control','Control'],['input','Input'],['math','Math'],['notes','Notation'],['vars','Variables']];

const opts = (list, text) => list.map(v => [text ? text(v) : String(v), String(v)]);
const DIGITAL = [...Array(14).keys()], ANALOG = ['A0','A1','A2','A3','A4','A5'], PWM = [3,5,6,9,10,11];
const pinField = (name, list, first) => ({ type:'field_dropdown', name, options:opts([first, ...list.filter(x => x!==first)].sort((a,b) => list.indexOf(a)-list.indexOf(b))), _first:String(first) });
const pick = (name, options) => ({ type:'field_dropdown', name, options });
const num = name => ({ type:'input_value', name, check:'Number' });
const any = name => ({ type:'input_value', name });
const bool = name => ({ type:'input_value', name, check:'Boolean' });
const SWATCHES = [['red','#ff0000'],['orange','#ff5000'],['yellow','#ffb400'],['green','#00ff00'],['cyan','#00ffff'],['blue','#0000ff'],['purple','#8c00ff'],['magenta','#ff00ff'],['white','#ffffff'],['off','#000000']]
  .map(([alt, c]) => [{ src:'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="26" height="22"><rect x="1" y="1" width="24" height="20" rx="4" fill="${c}" stroke="#fff" stroke-width="1.5"/></svg>`), width:26, height:22, alt }, c]);

/* shape: s = statement, r = value (round), b = condition (pointed), h = holds other blocks at the top */
const BLOCKS = [
  // ── Output
  ['ml_led', 'output', 's', 'set built-in LED to %1', [pick('V', [['HIGH','HIGH'],['LOW','LOW']])], 'The small LED marked L on the board, joined to pin 13.'],
  ['ml_dwrite', 'output', 's', 'set pin %1 to %2', [pinField('PIN', [...DIGITAL, ...ANALOG], 13), pick('V', [['HIGH','HIGH'],['LOW','LOW']])], 'HIGH gives 5 V and LOW gives 0 V.'],
  ['ml_awrite', 'output', 's', 'set pin ~ %1 to %2', [pinField('PIN', PWM, 9), num('V')], 'Fades an LED or slows a motor, from 0 (off) to 255 (fully on). Only the pins marked ~ can do this.'],
  ['ml_servo', 'output', 's', 'rotate servo on pin %1 to %2 degrees', [pinField('PIN', DIGITAL, 9), num('V')], 'Turns a servo motor to an angle from 0 to 180 degrees.'],
  ['ml_servo_slow', 'output', 's', 'rotate servo on pin %1 to %2 at %3 ° per sec', [pinField('PIN', DIGITAL, 9), num('V'), { type:'field_number', name:'SPEED', value:60, min:1, max:500 }], 'Turns a servo motor slowly, one degree at a time. The next block waits until it is there.'],
  ['ml_tone', 'output', 's', 'play speaker on pin %1 at %2 Hz for %3 sec', [pinField('PIN', DIGITAL, 8), num('F'), num('S')], 'A higher number is a higher note: 262 Hz is middle C. The program carries on while it sounds, so add a wait block.'],
  ['ml_notone', 'output', 's', 'turn off speaker on pin %1', [pinField('PIN', DIGITAL, 8)], 'Stops the sound.'],
  ['ml_print', 'output', 's', 'print to serial monitor %1 %2 newline', [any('T'), pick('NL', [['with','1'],['without','']])], 'Shows text or a number in the serial monitor under the blocks.'],
  ['ml_lcd_print', 'output', 's', 'print to LCD %1', [any('T')], 'Writes text or a number on the LCD, starting where its cursor is. A row holds 16 characters. Wire SDA to A4 and SCL to A5.'],
  ['ml_lcd_at', 'output', 's', 'move LCD cursor to column %1 row %2', [num('C'), pick('R', [['0 (top)','0'],['1 (bottom)','1']])], 'Chooses where the next text starts. The columns are 0 to 15.'],
  ['ml_lcd_clear', 'output', 's', 'clear LCD', [], 'Wipes both rows and moves the cursor back to the top left.'],
  ['ml_lcd_light', 'output', 's', 'turn LCD light %1', [pick('V', [['on','1'],['off','']])], 'The light behind the words.'],
  ['ml_rgb', 'output', 's', 'set RGB LED in pins %1 %2 %3 to %4', [pinField('R', PWM, 9), pinField('G', PWM, 6), pinField('B', PWM, 3), pick('C', SWATCHES)], 'The pins of the red, green and blue legs, in that order.'],
  ['ml_motor', 'output', 's', 'turn motor %1 at speed %2 with driver pins %3 %4 speed pin %5', [pick('D', [['forward','f'],['backward','b']]), num('V'), pinField('A', DIGITAL, 8), pinField('B', DIGITAL, 7), pinField('EN', PWM, 9)], 'For the Motor driver part (an L293D). The speed is 0 (stop) to 255 (full speed). The speed pin goes to an Enable leg.'],
  ['ml_seg', 'output', 's', 'show digit %1 on 7-segment pins %2 %3', [num('N'), pick('P', [2,3,4,5,6,7].map(p => [`${p} – ${p+6}`, String(p)])), pick('K', [['COM to −',''],['COM to +','1']])], 'Shows 0 to 9. Wire segments a, b, c, d, e, f and g, in that order, to the seven pins. Any other number clears the display.'],
  ['ml_text', 'output', 'r', '%1', [{ type:'field_input', name:'TEXT', text:'' }], 'Any words.'],
  // ── Control
  ['ml_start', 'control', 'h', 'on start', [], 'Runs once, when the board starts. This is setup() in Arduino code.'],
  ['ml_forever', 'control', 'h', 'forever', [], 'Runs over and over. This is loop() in Arduino code.'],
  ['ml_wait', 'control', 's', 'wait %1 %2', [num('N'), pick('U', [['secs','s'],['milliseconds','ms']])], '1 second is 1 000 milliseconds.'],
  ['ml_repeat', 'control', 's', 'repeat %1 times', [num('N')], 'Runs the blocks inside this number of times.', ['DO']],
  ['ml_while', 'control', 's', 'repeat %1 %2', [pick('M', [['while','w'],['until','u']]), bool('C')], 'While: repeats as long as this is true. Until: repeats up to the moment that it becomes true.', ['DO']],
  ['ml_if', 'control', 's', 'if %1 then', [bool('C')], 'Runs the blocks inside only if this is true.', ['DO']],
  ['ml_ifelse', 'control', 's', 'if %1 then', [bool('C')], 'Runs the first blocks if this is true, and the others if it is not.', ['DO','ELSE']],
  ['ml_count', 'control', 's', 'count %1 by %2 for %3 from %4 to %5', [pick('D', [['up','+'],['down','-']]), num('BY'), { type:'field_variable', name:'VAR', variable:'i' }, num('A'), num('B')], 'Puts each number in the variable in turn and runs the blocks inside.', ['DO']],
  // ── Input
  ['ml_dread', 'input', 'r', 'read digital pin %1', [pinField('PIN', [...DIGITAL, ...ANALOG], 2)], 'Gives HIGH or LOW. Compare it with HIGH from the Math blocks.'],
  ['ml_aread', 'input', 'r', 'read analog pin %1', [pinField('PIN', ANALOG, 'A0')], 'Gives 0 (0 V) to 1023 (5 V).'],
  ['ml_sread', 'input', 'r', 'read degrees of servo on pin %1', [pinField('PIN', DIGITAL, 9)], 'The angle that the servo was last sent to.'],
  ['ml_savail', 'input', 'r', 'number of serial characters available', [], 'How many characters you sent that the program has not read yet.'],
  ['ml_serread', 'input', 'r', 'read from serial', [], 'The code of the next character: "0" is 48 and "A" is 65. Gives -1 if there is nothing to read.'],
  ['ml_dist', 'input', 'r', 'read distance sensor, trigger pin %1 echo pin %2 in %3', [pinField('T', DIGITAL, 7), pinField('E', DIGITAL, 8), pick('U', [['cm','cm'],['inches','in']])], 'The distance to the nearest object in front of an ultrasonic sensor.'],
  ['ml_temp', 'input', 'r', 'read temperature sensor on pin %1 in %2', [pinField('PIN', ANALOG, 'A0'), pick('U', [['°C','C'],['°F','F']])], 'For the Temperature sensor part (a TMP36). A thermistor needs "read analog pin".'],
  ['ml_soil', 'input', 'r', 'read soil sensor on pin %1 in %%', [pinField('PIN', ANALOG, 'A0')], 'For the Soil moisture sensor part: 0 is dry soil and 100 is very wet soil.'],
  ['ml_pullup', 'input', 's', 'use pull-up on pin %1', [pinField('PIN', DIGITAL, 2)], 'Put this in "on start" for a button between the pin and GND. The pin then reads HIGH, and LOW while the button is pressed.'],
  // ── Math
  ['ml_arith', 'math', 'r', '%1 %2 %3', [num('A'), pick('OP', [['+','+'],['−','-'],['×','*'],['÷','/']]), num('B')], 'On an Arduino, dividing two whole numbers drops the decimals: 7 ÷ 2 is 3.'],
  ['ml_compare', 'math', 'b', '%1 %2 %3', [num('A'), pick('OP', [['<','<'],['≤','<='],['=','=='],['≠','!='],['≥','>='],['>','>']]), num('B')], 'True or not true.'],
  ['ml_random', 'math', 'r', 'pick random %1 to %2', [num('A'), num('B')], 'A whole number from the first to the second, both included.'],
  ['ml_logic', 'math', 'b', '%1 %2 %3', [bool('A'), pick('OP', [['and','&&'],['or','||']]), bool('B')], 'And: both must be true. Or: one is enough.'],
  ['ml_not', 'math', 'b', 'not %1', [bool('A')], 'Turns true into false, and false into true.'],
  ['ml_fn', 'math', 'r', '%1 of %2', [pick('F', [['abs','abs'],['sqrt','sqrt'],['sin','sin'],['cos','cos'],['tan','tan']]), num('A')], 'abs drops the minus sign. sqrt is the square root. sin, cos and tan take radians.'],
  ['ml_map', 'math', 'r', 'map %1 from %2 – %3 to %4 – %5', [num('V'), num('A'), num('B'), num('C'), num('D')], 'Scales a number from one range to another. A reading is 0–1023, a ~ pin takes 0–255 and a servo 0–180.'],
  ['ml_constrain', 'math', 'r', 'constrain %1 to range %2 to %3', [num('V'), num('A'), num('B')], 'Keeps a number between the two limits.'],
  ['ml_level', 'math', 'r', '%1', [pick('V', [['HIGH','HIGH'],['LOW','LOW']])], 'What a digital pin reads: HIGH is 5 V and LOW is 0 V.'],
  // ── Notation
  ['ml_title', 'notes', 't', 'title block comment %1', [{ type:'field_input', name:'T', text:'describe your code here' }], 'A note at the top of the program. It does nothing when the code runs.'],
  ['ml_comment', 'notes', 's', 'comment %1', [{ type:'field_input', name:'T', text:'helpful single-line comment here' }], 'A note between the blocks. It does nothing when the code runs.'],
  // ── Variables
  ['ml_get', 'vars', 'r', '%1', [{ type:'field_variable', name:'VAR', variable:'myNumber' }], 'The number in this variable.'],
  ['ml_set', 'vars', 's', 'set %1 to %2', [{ type:'field_variable', name:'VAR', variable:'myNumber' }, num('V')], 'Puts a whole number in the variable.'],
  ['ml_change', 'vars', 's', 'change %1 by %2', [{ type:'field_variable', name:'VAR', variable:'myNumber' }, num('V')], 'Adds to the number in the variable. Use a negative number to count down.'],
];

const N = v => ({ shadow:{ type:'math_number', fields:{ NUM:v } } });
const TXT = t => ({ shadow:{ type:'ml_text', fields:{ TEXT:t } } });
// what stands in the gaps of a new block
const FILL = {
  ml_awrite:{ V:N(128) }, ml_servo:{ V:N(90) }, ml_servo_slow:{ V:N(180) }, ml_tone:{ F:N(440), S:N(1) }, ml_print:{ T:TXT('hello world') }, ml_lcd_print:{ T:TXT('hello') }, ml_lcd_at:{ C:N(0) }, ml_motor:{ V:N(200) }, ml_seg:{ N:N(5) },
  ml_wait:{ N:N(1) }, ml_repeat:{ N:N(10) }, ml_count:{ BY:N(1), A:N(1), B:N(10) },
  ml_arith:{ A:N(1), B:N(1) }, ml_compare:{ A:N(1), B:N(1) }, ml_random:{ A:N(1), B:N(10) }, ml_fn:{ A:N(0) }, ml_map:{ V:N(0), A:N(0), B:N(1023), C:N(0), D:N(255) },
  ml_constrain:{ V:N(0), A:N(0), B:N(255) }, ml_set:{ V:N(0) }, ml_change:{ V:N(1) },
};
const fresh = (type, fields) => ({ kind:'block', type, inputs:JSON.parse(JSON.stringify(FILL[type]||{})), ...(fields ? { fields } : {}) });

let late = false, ws = null, hooks = {}, category = 'output', defined = false;

function define(){
  if (defined) return; defined = true;
  if (L.menus) Object.assign(Blockly.Msg, L.menus);
  Blockly.defineBlocksWithJsonArray(BLOCKS.map(([type, cat, shape, message, args, tip, bodies]) => {
    const [message0, tooltip] = L.block(type) || [message, tip];
    const words = a => a.options ? { ...a, options:a.options.map(([w, v]) => [w && w.src ? { ...w, alt:L.t(w.alt) } : L.t(w), v]) } : a.type==='field_input' && a.text ? { ...a, text:L.t(a.text) } : a;
    const d = { type, message0, args0:args.map(({ _first, ...a }) => words(a)), tooltip, inputsInline:true, style:shape==='h' || shape==='t' ? cat+'_top' : cat };
    if (!args.length) delete d.args0;
    if (shape==='s'){ d.previousStatement = null; d.nextStatement = null; }
    if (shape==='r') d.output = type==='ml_text' ? 'String' : 'Number';
    if (shape==='b') d.output = 'Boolean';
    const body = shape==='h' ? ['DO'] : bodies || [];
    let at = 0;
    body.forEach(name => {
      at++;
      if (name==='ELSE'){ d['message'+at] = L.t('else'); at++; }
      d['message'+at] = '%1'; d['args'+at] = [{ type:'input_statement', name }];
    });
    return d;
  }));
  // a drop-down starts on its first option; these pins should start elsewhere
  BLOCKS.forEach(([type,,,,args]) => {
    const firsts = args.filter(a => a._first && String(a.options[0][1])!==a._first);
    if (!firsts.length) return;
    const init = Blockly.Blocks[type].init;
    Blockly.Blocks[type].init = function(){ init.call(this); firsts.forEach(a => this.setFieldValue(a._first, a.name)); };
  });
}

function theme(){
  const shade = (hex, k) => '#'+[1,3,5].map(i => Math.round(parseInt(hex.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
  const blockStyles = {}; const style = c => ({ colourPrimary:c, colourSecondary:shade(c,0.86), colourTertiary:shade(c,0.7) });
  Object.entries(COLOURS).forEach(([k, c]) => { blockStyles[k] = style(c); blockStyles[k+'_top'] = { ...style(c), hat:'cap' }; });
  return Blockly.Theme.defineTheme('ml-circuits', { base:Blockly.Themes.Zelos, blockStyles, fontStyle:{ family:"'Cabinet Grotesk', system-ui, sans-serif", weight:'700', size:12 },
    componentStyles:{ workspaceBackgroundColour:'#f7f8fa', flyoutBackgroundColour:'#e9ebee', flyoutForegroundColour:'#1f2937', flyoutOpacity:1, scrollbarColour:'#8b929b', scrollbarOpacity:0.75, insertionMarkerColour:'#1f2937', insertionMarkerOpacity:0.25 } });
}

/* ── the list of blocks beside the program ── */
function contents(cat){
  if (cat!=='vars') return BLOCKS.filter(b => b[1]===cat && b[0]!=='ml_text').map(b => fresh(b[0]));
  const vars = ws.getVariableMap().getAllVariables().slice().sort((a,b) => a.getName().localeCompare(b.getName()));
  const list = [{ kind:'button', text:L.t('Create variable…'), callbackkey:'ml_new_var', callbackKey:'ml_new_var' }];
  const ref = v => ({ VAR:{ id:v.getId(), name:v.getName(), type:'' } });
  vars.forEach(v => list.push(fresh('ml_get', ref(v))));
  if (vars.length) list.push(fresh('ml_set', ref(vars[vars.length-1])), fresh('ml_change', ref(vars[vars.length-1])));
  return list;
}
function show(cat, force){
  const open = ws.getFlyout().isVisible();
  if (hooks.narrow() && open && cat===category && !force){ ws.getFlyout().hide(); shown(); return; }
  category = cat;
  ws.updateToolbox({ kind:'flyoutToolbox', contents:contents(cat) });
  ws.getFlyout().show(contents(cat)); ws.getFlyout().scrollToStart();
  Blockly.svgResize(ws); shown();
}
const shown = () => hooks.onCategory && hooks.onCategory(ws.getFlyout().isVisible() ? category : '');

/* ── questions Blockly asks: the name of a variable, and "are you sure" ── */
const RESERVED = new Set(('auto bool boolean break byte case char class const continue default delete do double else enum extern false float for goto if '+
  'inline int long namespace new operator private protected public register return short signed sizeof static struct super switch template this throw true try '+
  'typedef typeof union unsigned using var virtual void volatile while word let function await async yield export import in instanceof null undefined with debugger '+
  'catch finally extends implements interface package eval arguments setup loop pinMode digitalWrite digitalRead analogRead analogWrite delay delayMicroseconds '+
  'pulseIn millis micros map constrain abs min max random sqrt sin cos tan tone noTone readDistance readTemperature showDigit DIGITS Serial Servo lcd Wire LiquidCrystal LiquidCrystal_I2C String HIGH LOW INPUT OUTPUT '+
  'INPUT_PULLUP LED_BUILTIN A0 A1 A2 A3 A4 A5').split(' '));
function nameProblem(name){
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) return 'Use only letters, digits and _ in a name, and start with a letter. No spaces.';
  if (RESERVED.has(name) || /^(servo|rep|__)\d*/.test(name) && /\d$|^__/.test(name)) return `"${name}" already means something in Arduino code. Choose another name.`;
  return '';
}
function ask(title, { value, ok='OK', cancel=true }, done){
  const d = document.createElement('dialog'); d.className = 'blk-ask';
  d.innerHTML = `<form method="dialog"><label class="blk-ask-t"></label>${value!=null ? '<input type="text" maxlength="24" spellcheck="false" autocapitalize="none" autocomplete="off">' : ''}<p class="blk-ask-e" role="alert"></p><div class="blk-ask-b">${cancel ? '<button type="button" class="mini-btn" data-no>'+L.t('Cancel')+'</button>' : ''}<button type="submit" class="mini-btn active">${L.t(ok)}</button></div></form>`;
  const t = d.querySelector('.blk-ask-t'), inp = d.querySelector('input'); t.textContent = L.t(title);
  if (inp){ inp.id = 'blkAskInput'; t.htmlFor = inp.id; inp.value = value; }
  let answer = null;
  d.querySelector('form').addEventListener('submit', e => {
    if (inp){ const p = nameProblem(inp.value.trim()); if (p){ e.preventDefault(); d.querySelector('.blk-ask-e').textContent = L.t(p); inp.focus(); return; } answer = inp.value.trim(); }
    else answer = true;
  });
  const no = d.querySelector('[data-no]'); if (no) no.addEventListener('click', () => d.close());
  d.addEventListener('close', () => { d.remove(); done(answer); });
  document.body.appendChild(d); d.showModal(); if (inp) inp.select();
}

/* ── older saved programs: {setup, loop, vars} turned into a workspace ── */
function fromList(p){
  const varField = name => ({ VAR:{ id:'v_'+name } });
  const val = x => x && typeof x==='object' ? { ...N(0), block:{ type:'ml_get', fields:varField(x.v) } } : N(Number(x)||0);
  const read = (source, pin) => source==='analogRead' ? { type:'ml_aread', fields:{ PIN:'A'+pin } } : { type:'ml_dread', fields:{ PIN:pin>=14 ? 'A'+(pin-14) : String(pin) } };
  const pin = n => n>=14 ? 'A'+(n-14) : String(n);
  const one = b => {
    switch (b.type){
      case 'pinMode': return b.mode==='INPUT_PULLUP' ? [{ type:'ml_pullup', fields:{ PIN:pin(b.pin) } }] : [];
      case 'digitalWrite': return [{ type:'ml_dwrite', fields:{ PIN:pin(b.pin), V:b.value } }];
      case 'analogWrite': return [{ type:'ml_awrite', fields:{ PIN:String(b.pin) }, inputs:{ V:val(b.value) } }];
      case 'delay': return [{ type:'ml_wait', fields:{ U:'ms' }, inputs:{ N:val(b.ms) } }];
      case 'serialPrint': return [
        ...(b.text || !b.var ? [{ type:'ml_print', fields:{ NL:b.var ? '' : '1' }, inputs:{ T:TXT(b.text||'') } }] : []),
        ...(b.var ? [{ type:'ml_print', fields:{ NL:'1' }, inputs:{ T:{ ...TXT(''), block:{ type:'ml_get', fields:varField(b.var) } } } }] : [])];
      case 'readPin': return [{ type:'ml_set', fields:varField(b.var), inputs:{ V:{ ...N(0), block:read(b.source, b.pin) } } }];
      case 'setVar': return [{ type:'ml_set', fields:varField(b.var), inputs:{ V:val(b.value) } }];
      case 'changeVar': return [{ type:'ml_change', fields:varField(b.var), inputs:{ V:val(b.by) } }];
      case 'mapVar': return [{ type:'ml_set', fields:varField(b.var), inputs:{ V:{ ...N(0), block:{ type:'ml_map', inputs:{ V:val(b.from), A:val(b.fromLow), B:val(b.fromHigh), C:val(b.toLow), D:val(b.toHigh) } } } } }];
      case 'servoWrite': return [{ type:'ml_servo', fields:{ PIN:String(b.pin) }, inputs:{ V:val(b.angle) } }];
      case 'servoSlow': return [{ type:'ml_servo_slow', fields:{ PIN:String(b.pin), SPEED:b.speed||60 }, inputs:{ V:val(b.angle) } }];
      case 'repeat': return [{ type:'ml_repeat', inputs:{ N:val(b.times), ...chain(b.body, 'DO') } }];
      case 'ifBlock': {
        const left = b.cond.source==='variable' ? { type:'ml_get', fields:varField(b.cond.var) } : read(b.cond.source, b.cond.pin);
        const right = b.cond.source==='digitalRead' ? { ...N(1), block:{ type:'ml_level', fields:{ V:b.cond.value } } } : val(b.cond.value);
        const C = { block:{ type:'ml_compare', fields:{ OP:b.cond.op }, inputs:{ A:{ ...N(0), block:left }, B:right } } };
        return [{ type:b.else && b.else.length ? 'ml_ifelse' : 'ml_if', inputs:{ C, ...chain(b.then, 'DO'), ...chain(b.else, 'ELSE') } }];
      }
    }
    return [];
  };
  function chain(list, name){
    const all = (list||[]).flatMap(one);
    for (let i=all.length-2; i>=0; i--) all[i].next = { block:all[i+1] };
    return all.length ? { [name]:{ block:all[0] } } : {};
  }
  return { variables:(p.vars||[]).map(name => ({ name, id:'v_'+name })), blocks:{ languageVersion:0, blocks:[
    { type:'ml_start', x:20, y:20, inputs:chain(p.setup, 'DO') }, { type:'ml_forever', x:20, y:120, inputs:chain(p.loop, 'DO') }] } };
}

function load(p){
  const state = p.blockly || fromList(p);
  Blockly.Events.setGroup(false);
  Blockly.serialization.workspaces.load(state, ws, { recordUndo:false });
  // put "forever" under "on start" when an older list was converted: only now are their heights known
  if (!p.blockly){
    const [a, b] = ['ml_start','ml_forever'].map(t => ws.getBlocksByType(t)[0]);
    const r = a.getBoundingRectangle(), q = b.getBoundingRectangle(); b.moveBy(0, r.bottom+28-q.top);
  }
  ws.clearUndo(); home(); if (category==='vars') show('vars', true);
}
function save(){ return { blockly:Blockly.serialization.workspaces.save(ws) }; }
// when "on start" grows, "forever" under it moves down to make room
function keepApart(){
  const [a, b] = ['ml_start','ml_forever'].map(t => ws.getBlocksByType(t)[0]);
  if (!a || !b) return;
  const r = a.getBoundingRectangle(), q = b.getBoundingRectangle(), top = b.getRelativeToSurfaceXY().y;
  if (top>a.getRelativeToSurfaceXY().y && q.top<r.bottom+16 && q.left<r.right && r.left<q.right) b.moveBy(0, r.bottom+28-q.top);
}
// the top left of the program in view, beside the block list
function home(){
  const box = ws.getBlocksBoundingBox(); if (!box) return;
  const m = ws.getMetricsManager().getViewMetrics(), s = ws.scale;
  if (m.width<60 || !ws.getParentSvg().clientWidth){ late = true; return; }
  late = false;
  ws.scroll(-box.left*s+18, -box.top*s+18);
}

/* ── the program as a sketch ── */
function toCode(){
  const out = new Set(), inp = new Set(), pull = new Set(), servos = new Set(), help = new Set(); let serial = false, lcd = false, rep = 0;
  const F = (b, n) => b.getFieldValue(n), name = b => b.getField('VAR').getText();
  const on = b => b && b.isEnabled() && !b.isInsertionMarker() ? b : null;
  // [code, true if it needs brackets inside a bigger sum]
  const expr = b => {
    switch (b.type){
      case 'math_number': return [String(Number(F(b,'NUM'))||0)];
      case 'text': case 'ml_text': return [JSON.stringify(F(b,'TEXT'))];
      case 'ml_dread': inp.add(F(b,'PIN')); return [`digitalRead(${F(b,'PIN')})`];
      case 'ml_aread': return [`analogRead(${F(b,'PIN')})`];
      case 'ml_sread': servos.add(+F(b,'PIN')); return [`servo${F(b,'PIN')}.read()`];
      case 'ml_savail': serial = true; return ['Serial.available()'];
      case 'ml_serread': serial = true; return ['Serial.read()'];
      case 'ml_dist': help.add('dist'); return F(b,'U')==='in' ? [`readDistance(${F(b,'T')}, ${F(b,'E')}) / 2.54`, true] : [`readDistance(${F(b,'T')}, ${F(b,'E')})`];
      case 'ml_temp': help.add('temp'); return F(b,'U')==='F' ? [`readTemperature(${F(b,'PIN')}) * 9 / 5 + 32`, true] : [`readTemperature(${F(b,'PIN')})`];
      case 'ml_soil': return [`map(analogRead(${F(b,'PIN')}), 0, 880, 0, 100)`];
      case 'ml_arith': case 'ml_compare': return [`${part(b,'A')} ${F(b,'OP')} ${part(b,'B')}`, true];
      case 'ml_logic': return [`${part(b,'A','false')} ${F(b,'OP')} ${part(b,'B','false')}`, true];
      case 'ml_not': return [`!${part(b,'A','false')}`];
      case 'ml_random': { const hi = on(b.getInputTargetBlock('B')); return [`random(${all(b,'A')}, ${hi && hi.type==='math_number' ? Number(F(hi,'NUM'))+1 : part(b,'B')+' + 1'})`]; }
      case 'ml_fn': return [`${F(b,'F')}(${all(b,'A')})`];
      case 'ml_map': return [`map(${['V','A','B','C','D'].map(n => all(b,n)).join(', ')})`];
      case 'ml_constrain': return [`constrain(${['V','A','B'].map(n => all(b,n)).join(', ')})`];
      case 'ml_level': return [F(b,'V')];
      case 'ml_get': return [name(b)];
    }
    return ['0'];
  };
  const all = (b, n, empty='0') => { const t = on(b.getInputTargetBlock(n)); return t ? expr(t)[0] : empty; };
  const part = (b, n, empty='0') => { const t = on(b.getInputTargetBlock(n)); if (!t) return empty; const [c, wrap] = expr(t); return wrap ? `(${c})` : c; };
  const times = (b, n, k) => { const t = on(b.getInputTargetBlock(n)); return t && t.type==='math_number' ? String(Math.round(Number(F(t,'NUM'))*k)) : k===1 ? all(b,n) : `${part(b,n)} * ${k}L`; };
  const body = (b, n, pad) => list(on(b.getInputTargetBlock(n)), pad+'  ');
  function list(b, pad){ let s = ''; for (; b; b = b.getNextBlock()) if (on(b)) s += line(b, pad); return s; }
  function line(b, pad){
    const P = F(b,'PIN'), L = s => pad+s+'\n';
    switch (b.type){
      case 'ml_led': out.add('LED_BUILTIN'); return L(`digitalWrite(LED_BUILTIN, ${F(b,'V')});`);
      case 'ml_dwrite': out.add(P); return L(`digitalWrite(${P}, ${F(b,'V')});`);
      case 'ml_awrite': out.add(P); return L(`analogWrite(${P}, ${all(b,'V')});`);
      case 'ml_rgb': return ['R','G','B'].map((n, i) => { out.add(F(b,n)); return L(`analogWrite(${F(b,n)}, ${parseInt(F(b,'C').substr(1+i*2,2),16)});`); }).join('');
      case 'ml_servo': servos.add(+P); return L(`servo${P}.write(${all(b,'V')});`);
      case 'ml_servo_slow': {
        // one degree at a time, with a pause that sets the speed
        servos.add(+P); const i = 'rep'+(++rep), to = part(b,'V'), w = Math.max(1, Math.round(1000/(Number(F(b,'SPEED'))||60)));
        const go = (c, d) => L(`for (int ${i} = servo${P}.read(); ${i} ${c} ${to}; ${i}${d}) {`)+L(`  servo${P}.write(${i});`)+L(`  delay(${w});`)+L('}');
        return go('<','++')+go('>','--')+L(`servo${P}.write(${all(b,'V')});`);
      }
      case 'ml_motor': {
        const [A, B, EN] = ['A','B','EN'].map(n => { out.add(F(b,n)); return F(b,n); }), f = F(b,'D')==='f';
        return L(`digitalWrite(${A}, ${f ? 'HIGH' : 'LOW'});`)+L(`digitalWrite(${B}, ${f ? 'LOW' : 'HIGH'});`)+L(`analogWrite(${EN}, ${all(b,'V')});`);
      }
      case 'ml_seg': { help.add('seg'); for (let i=0;i<7;i++) out.add(String(+F(b,'P')+i)); return L(`showDigit(${F(b,'P')}, ${all(b,'N')}, ${F(b,'K') ? 'true' : 'false'});`); }
      case 'ml_tone': out.add(P); return L(`tone(${P}, ${all(b,'F')}, ${times(b,'S',1000)});`);
      case 'ml_notone': out.add(P); return L(`noTone(${P});`);
      case 'ml_print': serial = true; return L(`Serial.print${F(b,'NL') ? 'ln' : ''}(${all(b,'T','""')});`);
      // in the screen's own character set the degree sign is number 223, or 337 in base 8
      case 'ml_lcd_print': lcd = true; return L(`lcd.print(${all(b,'T','""').replace(/°/g,'\\337')});`);
      case 'ml_lcd_at': lcd = true; return L(`lcd.setCursor(${all(b,'C')}, ${F(b,'R')});`);
      case 'ml_lcd_clear': lcd = true; return L('lcd.clear();');
      case 'ml_lcd_light': lcd = true; return L(`lcd.${F(b,'V') ? 'backlight' : 'noBacklight'}();`);
      case 'ml_wait': return L(`delay(${times(b,'N', F(b,'U')==='s' ? 1000 : 1)});`);
      case 'ml_pullup': pull.add(P); return L(`pinMode(${P}, INPUT_PULLUP);`);
      case 'ml_repeat': { const i = 'rep'+(++rep); return L(`for (int ${i} = 0; ${i} < ${part(b,'N')}; ${i}++) {`)+body(b,'DO',pad)+L('}'); }
      case 'ml_while': { const w = F(b,'M')==='w'; return L(`while (${w ? all(b,'C','false') : '!'+(on(b.getInputTargetBlock('C')) ? `(${all(b,'C')})` : 'false')}) {`)+body(b,'DO',pad)+L('}'); }
      case 'ml_if': return L(`if (${all(b,'C','false')}) {`)+body(b,'DO',pad)+L('}');
      case 'ml_ifelse': return L(`if (${all(b,'C','false')}) {`)+body(b,'DO',pad)+L('} else {')+body(b,'ELSE',pad)+L('}');
      case 'ml_count': { const v = name(b), up = F(b,'D')==='+'; return L(`for (${v} = ${all(b,'A')}; ${v} ${up ? '<=' : '>='} ${part(b,'B')}; ${v} ${up ? '+' : '-'}= ${all(b,'BY','1')}) {`)+body(b,'DO',pad)+L('}'); }
      case 'ml_set': return L(`${name(b)} = ${all(b,'V')};`);
      case 'ml_change': return L(`${name(b)} += ${all(b,'V')};`);
      case 'ml_comment': return L('// '+F(b,'T').replace(/[\\\r\n]+/g,' '));
    }
    return '';
  }
  const tops = t => ws.getBlocksByType(t).filter(on);
  const setup = tops('ml_start').map(b => body(b,'DO','')).join(''), loop = tops('ml_forever').map(b => body(b,'DO','')).join('');
  const notes = tops('ml_title').map(b => `/*\n  ${F(b,'T').replace(/\*\//g,'')}\n*/\n`).join('');
  const pins = [...servos].sort((a,b) => a-b), vars = ws.getVariableMap().getAllVariables().map(v => v.getName());
  let top = notes;
  if (pins.length) top += '#include <Servo.h>\n';
  if (lcd) top += '#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n';
  if (pins.length || lcd) top += '\n';
  if (lcd) top += '// 0x27 is the address of the screen; it has 16 columns and 2 rows\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n';
  top += pins.map(p => `Servo servo${p};\n`).join('');
  top += vars.map(v => `int ${v} = 0;\n`).join('');
  if (help.has('dist')) top += (top ? '\n' : '')+'// sends out a pulse of sound and times the echo; the answer is in cm\nfloat readDistance(int trigPin, int echoPin) {\n  pinMode(trigPin, OUTPUT);\n  digitalWrite(trigPin, LOW);\n  delayMicroseconds(2);\n  digitalWrite(trigPin, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(trigPin, LOW);\n  pinMode(echoPin, INPUT);\n  return pulseIn(echoPin, HIGH) / 58.0;\n}\n';
  if (help.has('temp')) top += (top ? '\n' : '')+'// a TMP36 gives 0.5 V at 0 degrees C, and 0.01 V more for every degree\nfloat readTemperature(int pin) {\n  return (analogRead(pin) * 5.0 / 1024 - 0.5) * 100;\n}\n';
  if (help.has('seg')) top += (top ? '\n' : '')+`// one number for each digit: its bits say which of the segments a to g are on
const byte DIGITS[] = {0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F};

void showDigit(int firstPin, int digit, bool commonAnode) {
  int bits = 0;
  if (digit >= 0 && digit <= 9) bits = DIGITS[digit];
  if (commonAnode) bits = 127 - bits;
  for (int i = 0; i < 7; i++) {
    digitalWrite(firstPin + i, (bits >> i) & 1);
  }
}
`;
  const order = p => p==='LED_BUILTIN' ? 13 : /^A/.test(p) ? 14+(+p[1]) : +p, sorted = s => [...s].sort((a,b) => order(a)-order(b));
  let first = serial ? '  Serial.begin(9600);\n' : '';
  first += sorted(out).map(p => `  pinMode(${p}, OUTPUT);\n`).join('');
  first += sorted(inp).filter(p => !out.has(p) && !pull.has(p)).map(p => `  pinMode(${p}, INPUT);\n`).join('');
  first += pins.map(p => `  servo${p}.attach(${p});\n`).join('');
  if (lcd) first += '  lcd.init();\n  lcd.backlight();\n';
  return `${top ? top+'\n' : ''}void setup() {\n${first}${setup}}\n\nvoid loop() {\n${loop}}`;
}

function mount(div, h){
  hooks = h; define();
  Blockly.FlyoutButton.TEXT_MARGIN_X = 16; Blockly.FlyoutButton.TEXT_MARGIN_Y = 9;
  // the block list keeps one size and one width, however far the program is zoomed
  class List extends Blockly.VerticalFlyout {
    getFlyoutScale(){ return 0.7; }
    reflowInternal_(){
      super.reflowInternal_();
      const most = hooks.narrow() ? Math.round(div.clientWidth*0.82) : 252;
      if (hooks.narrow() ? this.width_>most : this.width_!==most){ this.width_ = most; this.position(); }
    }
  }
  ws = Blockly.inject(div, {
    toolbox:{ kind:'flyoutToolbox', contents:[] }, theme:theme(), renderer:'zelos', sounds:false, trashcan:true,
    zoom:{ controls:!hooks.narrow(), wheel:false, pinch:true, startScale:0.74, maxScale:1.4, minScale:0.35, scaleSpeed:1.15 },
    move:{ scrollbars:true, drag:true, wheel:true }, maxInstances:{ ml_start:1, ml_forever:1 },
    plugins:{ flyoutsVerticalToolbox:List }, media:'/assets/vendor/blockly-13.4.0/media/',
    modalInputs:false, // type in the block itself on phones too, not in a pop-up
  });
  if (window.WS) WS.typeInBlocks();
  // the blocks keep their colours in every theme
  document.querySelectorAll('style').forEach(st => { if (/^blockly/.test(st.id) || /\.blocklySvg|\.zelos-renderer/.test(st.textContent.slice(0,4000))) st.setAttribute('data-ml-no-theme',''); });
  Blockly.dialog.setPrompt((msg, value, done) => ask(msg, { value:value||'' }, done));
  Blockly.dialog.setConfirm((msg, done) => ask(msg, { ok:'Yes' }, a => done(!!a)));
  Blockly.dialog.setAlert((msg, done) => ask(msg, { cancel:false }, () => done && done()));
  ws.registerButtonCallback('ml_new_var', () => ask('Name of the new variable', { value:'' }, name => {
    if (!name) return;
    const map = ws.getVariableMap();
    if (map.getAllVariables().some(v => v.getName().toLowerCase()===name.toLowerCase())) return ask(`There is already a variable called "${name}".`, { cancel:false }, () => {});
    map.createVariable(name); show('vars', true);
  }));
  // blocks that are not in "on start" or "forever" turn grey: they don't run
  ws.addChangeListener(Blockly.Events.disableOrphans);
  ws.addChangeListener(e => {
    if (category==='vars' && ['var_create','var_delete','var_rename'].includes(e.type) && ws.getFlyout().isVisible()) show('vars', true);
    if (hooks.narrow() && (e.type==='create' || e.type==='click' && e.targetType==='workspace') && ws.getFlyout().isVisible() && !ws.isDragging()){ ws.getFlyout().hide(); Blockly.svgResize(ws); shown(); }
    if (['move','create','change'].includes(e.type) && !ws.isDragging()) keepApart();
    if (!e.isUiEvent) hooks.onChange(save());
  });
  new ResizeObserver(() => { if (!div.clientWidth) return; Blockly.svgResize(ws); if (late) home(); }).observe(div);
  return ws;
}

window.CircuitBlocks = { mount, load, save, toCode, show, home, CATEGORIES, COLOURS, get ws(){ return ws; } };
})();
