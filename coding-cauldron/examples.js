/* Coding Cauldron: the example projects in the menu. T(english, afrikaans). */
(function () {
'use strict';
const C = window.CauldronVM, sp = (id, img, name, x, y, size, scripts, more) => Object.assign({ id, name, img, x, y, dir: 90, size, rot: 'lr', show: true, code: C.code(...scripts) }, more);
const LEDS = [['0', 'red'], ['1', 'yellow'], ['2', 'green']], board = (name, scripts, more) => Object.assign({ v: 1, mode: 'board', vars: [], leds: LEDS, sprites: [{ id: 'board', name, code: C.code(...scripts) }] }, more);
const led = (p, on) => ['bd_led', { PIN: p, ON: on }], wait = s => ['co_wait', { S: s }];
const list = lang => { const T = (e, a) => lang === 'af' ? a : e, M = T('Microcontroller', 'Mikrobeheerder'); return [
  { name: T('Say hello', 'Sê hallo'), make: () => ({ v: 1, mode: 'stage', back: 'veld', vars: C.vars(T('name', 'naam')), sprites: [
    sp('s1', 'meerkat', T('Meerkat', 'Meerkat'), -90, -60, 130, [[['ev_flag'], ['se_ask', { T: T('What’s your name?', 'Wat is jou naam?') }], ['va_set', { VAR: T('name', 'naam'), V: ['se_answer'] }], ['lo_sayfor', { T: ['op_join', { A: T('Hello, ', 'Hallo, '), B: ['va_get', { VAR: T('name', 'naam') }] }], S: 3 }]]])] }) },
  { name: T('Count to ten', 'Tel tot tien'), make: () => ({ v: 1, mode: 'stage', back: 'class', vars: C.vars(T('number', 'getal')), sprites: [
    sp('s1', 'owl', T('Owl', 'Uil'), -100, -50, 130, [[['ev_flag'], ['va_set', { VAR: T('number', 'getal'), V: 0 }], ['co_repeat', { N: 10, DO: [['va_change', { VAR: T('number', 'getal'), V: 1 }], ['lo_sayfor', { T: ['va_get', { VAR: T('number', 'getal') }], S: 0.6 }]] }], ['so_play', { SND: 'win' }]]])] }) },
  { name: T('Owl and mouse', 'Uil en muis'), make: () => { const p = T('points', 'punte'); return { v: 1, mode: 'stage', back: 'night', vars: C.vars(p), sprites: [
    sp('s1', 'mouse', T('Mouse', 'Muis'), 140, -80, 70, [[['ev_flag'], ['co_forever', { DO: [['mo_glide', { S: 1, X: ['op_rnd', { A: -200, B: 200 }], Y: ['op_rnd', { A: -140, B: 140 }] }]] }]]]),
    sp('s2', 'owl', T('Owl', 'Uil'), -120, 40, 100, [[['ev_flag'], ['va_set', { VAR: p, V: 0 }], ['co_forever', { DO: [['co_if', { IF: ['se_touch', { TO: 's1' }], DO: [['va_change', { VAR: p, V: 1 }], ['so_play', { SND: 'pop' }], wait(1)] }]] }]],
      [['ev_key', { KEY: 'right' }], ['mo_dx', { N: 12 }]], [['ev_key', { KEY: 'left' }], ['mo_dx', { N: -12 }]], [['ev_key', { KEY: 'up' }], ['mo_dy', { N: 12 }]], [['ev_key', { KEY: 'down' }], ['mo_dy', { N: -12 }]]])] }; } },
  { name: T('Robot on a grid', 'Robot op ’n rooster'), make: () => ({ v: 1, mode: 'stage', back: 'squares', vars: [], tiles: [['red', 30, -30], ['blue', 30, 90], ['green', 210, 90]], sprites: [
    sp('s1', 'top-robot', T('Robot', 'Robot'), -210, -30, 60, [[['ev_flag'], ['mo_goto', { X: -210, Y: -30 }], ['mo_dir', { N: 90 }], ['co_forever', { DO: [['mo_move', { N: 60 }], wait(.4), ['co_if', { IF: ['se_colour', { COL: 'red' }], DO: [['mo_dir', { N: 0 }]] }], ['co_if', { IF: ['se_colour', { COL: 'blue' }], DO: [['mo_dir', { N: 90 }]] }], ['co_if', { IF: ['se_colour', { COL: 'green' }], DO: [['lo_sayfor', { T: T('I am here!', 'Ek is hier!'), S: 2 }], ['co_stop', { WHAT: 'all' }]] }]] }]]], { rot: 'all' })] }) },
  { name: T('Blinking light', 'Flikkerlig'), make: () => board(M, [[['bd_start'], ['co_forever', { DO: [led('0', 'on'), wait(1), led('0', 'off'), wait(1)] }]]], { rgb: true, buzzer: '8' }) },
  { name: T('Traffic light', 'Verkeerslig'), make: () => board(M, [[['bd_start'], ['co_forever', { DO: [led('0', 'on'), wait(4), led('0', 'off'), led('2', 'on'), wait(4), led('2', 'off'), led('1', 'on'), wait(1), led('1', 'off')] }]]], { look: 'traffic' }) },
  { name: T('Spinning pattern', 'Draaiende patroon'), make: () => ({ v: 1, mode: 'stage', back: 'white', vars: [], sprites: [
    sp('s1', 'bee', T('Bee', 'By'), 0, 0, 50, [[['ev_flag'], ['pe_clear'], ['mo_goto', { X: 0, Y: 0 }], ['pe_down'], ['co_repeat', { N: 72, DO: [['mo_move', { N: 120 }], ['mo_right', { N: 125 }], ['pe_dcol', { N: 4 }], wait(.05)] }], ['pe_up']]], { rot: 'all' })] }) },
  { name: T('Flip a coin (screen)', 'Gooi ’n munt op (skerm)'), make: () => board(M, [[['bd_start'], ['bd_icon', { ICON: 'happy' }]], [['bd_shake'], ['co_ifelse', { IF: ['op_eq', { A: ['op_rnd', { A: 0, B: 1 }], B: 0 }], DO: [['bd_icon', { ICON: 'cat' }]], ELSE: [['bd_icon', { ICON: 'house' }]] }]]], { matrix: true, leds: [] }) },
  { name: T('Night light (screen)', 'Naglig (skerm)'), make: () => board(M, [[['bd_start'], ['co_forever', { DO: [['co_ifelse', { IF: ['op_lt', { A: ['bd_light'], B: 60 }], DO: [led('1', 'on'), ['bd_icon', { ICON: 'moon' }]], ELSE: [led('1', 'off'), ['bd_icon', { ICON: 'sun' }]] }]] }]]], { matrix: true, leds: [['1', 'yellow']], sense: { light: 150 } }) }
]; };
window.CauldronExamples = { list };
})();
