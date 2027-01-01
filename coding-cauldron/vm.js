/* Coding Cauldron: the part that runs the blocks. It has no page in it, so scripts/check-cauldron.js can test it in Node.
   It reads the blocks as Blockly saves them (JSON) and runs every script as its own thread, 30 steps a second, like Scratch does.

   project = { v: 1, name, mode: 'stage' | 'board', back, vars: [{ id, name }], sprites: [{ id, name, img, x, y, dir, size, rot, show, code }] }
     tiles (may be left out): coloured squares on the backdrop, [colour, x, y, side, letter on it], for “touching colour”
     stage: 480 × 360, (0, 0) in the middle. dir 90 is right. rot: 'lr' (faces left or right), 'all' (turns round) or 'no'.
     board: a microcontroller with lights and a buzzer; its one "sprite" only holds the code.
       matrix: true gives a board with a screen of 5 × 5 LEDs, buttons A and B, notes and sensors. sense: { light, temp, sound, moist, motion } are the
       sensors that the learner can change, with the value at the start; servo: true adds a servo motor.
   vm.log keeps what happened ({ k: 'say' | 'ask' | 'led' | 'buzz' | …, t: seconds }), and that is what a mission checks. */
(function (root) {
'use strict';
const W = 480, H = 360, BASE = 90, RATE = 1 / 30;
const num = v => { if (typeof v === 'number') return isNaN(v) ? 0 : v; if (v === true) return 1; const n = Number(String(v == null ? '' : v).trim().replace(/^(-?\d*),(\d+)$/, '$1.$2')); return isNaN(n) ? 0 : n; }; // 2,5 is 2.5
const isNum = v => typeof v === 'number' || (String(v).trim() !== '' && !isNaN(Number(String(v).trim().replace(/^(-?\d*),(\d+)$/, '$1.$2'))));
const str = v => typeof v === 'number' ? String(+v.toFixed(6)) : String(v == null ? '' : v);
const cmp = (a, b) => isNum(a) && isNum(b) ? num(a) - num(b) : str(a).toLowerCase() < str(b).toLowerCase() ? -1 : str(a).toLowerCase() > str(b).toLowerCase() ? 1 : 0;
const rad = d => d * Math.PI / 180, turn = d => { d = (d % 360 + 360) % 360; return d > 180 ? d - 360 : d; };

/* The shape of a sprite, as a 24 × 24 grid of filled cells. The page gives real ones, made from the pictures; until then every sprite is an oval. */
const N = 24, OVAL = []; for (let i = 0; i < N * N; i++) { const x = (i % N + .5) / N - .5, y = ((i / N | 0) + .5) / N - .5; OVAL.push(x * x / .16 + y * y / .2 < 1 ? 1 : 0); }

/* The LED screen: 25 letters 0 or 1, row by row. */
const ICON = { heart: '0101011111111110111000100', small: '0000001010011100010000000', happy: '0000001010000001000101110', sad: '0000001010000000111010001', angry: '1000101010000001111110101', asleep: '0000011011000000111000000', surprised: '0101000000001000101000100', yes: '0000000001000101010001000', no: '1000101010001000101010001', up: '0010001110101010010000100', down: '0010000100101010111000100', left: '0010001000111110100000100', right: '0010000010111110001000100', rock: '0000001110011100111000000', paper: '1111110001100011000111111', scissors: '1100111010001001101011001', sun: '1010101110110110111010101', moon: '0011001100011000011000000', drop: '0010000100011101111101110', music: '0111001010010101101111011', cat: '1000111011111110111000000', house: '0010001110111110111001010', full: '1'.repeat(25), dot: '0000000000001000000000000' };
const GLYPH = '01110100111010111001011100010001100001000010001110 01110100010011001000111111111000010011101000101110 00110010101001011111000101111110000111100000111110 01110100001111010001011101111100001000100010000100 01110100010111010001011100111010001011110000101110'.split(' ').flatMap(x => [x.slice(0, 25), x.slice(25)]);
const ABC = ('01100100101111010010100101110010010111001001011100 01110100001000010000011101110010010100101001011100 11110100001110010000111101111010000111001000010000 01110100001001110001011101001010010111101001010010 11100010000100001000111001111100010000101001001100 10010101001100010100100101000010000100001000011110 10001110111010110001100011000111001101011001110001 01100100101001010010011001110010010111001000010000 01100100101001001100001101110010010111001001010001 01110100000110000010111001111100100001000010000100 10010100101001010010011111000110001100010101000100 10001100011010111011100011001010010011001001010010 10001010100010000100001001111000100010001000011110').split(' ').flatMap(x => [x.slice(0, 25), x.slice(25)]);
const MARK = { ' ': '0'.repeat(25), '!': '0010000100001000000000100', '?': '0111010001001100000000100', '.': '0000000000000000000000100', ',': '0000000000000000010001000', '-': '0000000000111000000000000', '+': '0000000100011100010000000', ':': '0000000100000000010000000', '=': '0000001110000000111000000' };
const glyph = c => { const u = c.normalize('NFD')[0].toUpperCase(), k = u.charCodeAt(0); return u >= '0' && u <= '9' ? GLYPH[+u] : u >= 'A' && u <= 'Z' ? ABC[k - 65] : MARK[c] || MARK['.']; }, DARK = MARK[' '];
const HUE = { red: 2, orange: 28, yellow: 48, green: 135, blue: 218, purple: 272 }, NOTE = { C: 262, D: 294, E: 330, F: 349, G: 392, A: 440, B: 494, C2: 523 };

class VM {
  constructor(project, o) {
    this.o = o || {}; this.masks = this.o.masks || {}; this.rand = this.o.random || Math.random;
    this.project = project; this.keys = new Set(); this.mouse = { x: 0, y: 0, on: false }; this.log = []; this.t = 0; this.left = 0; this.threads = []; this.pins = {}; this.rgb = 'off'; this.buzz = false; this.answer = ''; this.asking = null; this.zero = 0; this.slow = 0; this.running = false; this.hidden = new Set(); this.vars = {};
    this.ink = []; this.inks = 0; this.screen = DARK; this.servo = 0; this.hold = {}; this.sense = Object.assign({ light: 150, temp: 22, sound: 20, moist: 50, motion: false }, project.sense);
    this.reset();
  }
  /* The sprites go back to where the learner put them, and the scripts are read again. */
  reset() {
    const p = this.project, had = this.vars; this.vars = {}; (p.vars || []).forEach(v => { this.vars[v.id] = had[v.id] == null ? 0 : had[v.id]; }); // a variable keeps its value until a block sets it, like in Scratch
    this.back = p.back; this.sprites = (p.sprites || []).map(s => ({ src: s, id: s.id, name: s.name, img: s.img, x: s.x || 0, y: s.y || 0, dir: s.dir == null ? 90 : s.dir, size: s.size || 100, rot: s.rot || 'lr', show: s.show !== false, say: null, pen: false, hue: HUE.blue, thick: 3, fx: {} }));
    this.read();
  }
  read() {
    this.hats = []; this.sprites.forEach(s => ((((s.src.code || {}).blocks || {}).blocks) || []).forEach(b => { if (HATS[b.type]) this.hats.push({ s, b, fresh: 0 }); }));
  }
  note(k, x) { this.log.push(Object.assign({ k, t: +this.t.toFixed(2) }, x)); if (this.log.length > 4000) this.log.splice(0, 1000); if (this.o.on) this.o.on(k, x); }
  start() { // the flag, or the power switch of the board
    this.stop(true); this.reset(); this.log = []; this.t = this.left = 0; this.zero = 0; this.running = true; this.was = false; this.screen = DARK; this.servo = 0;
    this.fire(this.project.mode === 'board' ? 'bd_start' : 'ev_flag', null, true); this.note('start');
  }
  stop(quiet) {
    this.threads = []; this.asking = null; this.running = false; this.pins = {}; this.rgb = 'off'; this.buzz = false; this.sprites && this.sprites.forEach(s => { s.say = null; });
    if (this.o.quiet) this.o.quiet(); if (!quiet) this.note('stop');
  }
  fire(type, test, again) {
    this.hats.forEach(h => { if (h.b.type !== type || (test && !test(h))) return; const old = this.threads.find(x => x.h === h); if (old) { if (!again) return; this.threads.splice(this.threads.indexOf(old), 1); }
      if (h.b.next) { this.threads.push({ h, s: h.s, g: this.seq(h.b.next.block, h.s) }); this.running = true; this.was = false; } });
  }
  key(k, down) { if (down) { if (!this.keys.has(k)) { this.keys.add(k); this.held = this.t + .3; this.hit(k); } } else this.keys.delete(k); }
  hit(k) { this.note('key', { v: k }); this.fire('ev_key', h => { const f = h.b.fields.KEY; return f === k || f === 'any'; }); }
  click(id) { this.note('click', { s: id }); this.fire('ev_click', h => h.s.id === id, true); }
  button(b) { this.note('button', { v: b }); if (b === 'shake') return this.fire('bd_shake', null, true); this.hold = Object.assign({}, this.hold, b === 'AB' ? { A: this.t + .25, B: this.t + .25 } : { [b]: this.t + .25 }); this.fire('bd_button', h => h.b.fields.BTN === b, true); }
  clap() { this.note('clap'); this.peak = this.t + .4; }
  feel(k) { return k === 'sound' && this.peak > this.t ? 230 : this.sense[k]; }
  act([k, ...a]) { if (k === 'sense') { this.sense[a[0]] = a[1]; this.note('sense', { n: a[0], v: a[1] }); } else if (k === 'mouse') Object.assign(this.mouse, { x: a[0], y: a[1], on: true }); else if (k === 'key') { this.key(a[0], true); this.key(a[0], false); } else this[k](...a); } // something that happens to the project, for a test: ['button', 'A'], ['sense', 'light', 20], ['mouse', x, y]
  draw(o) { this.ink.push(o); this.inks++; if (this.ink.length > 4000) this.ink.splice(0, 2000); }
  reply(v) { if (!this.asking) return; this.answer = String(v); this.note('answer', { v: this.answer }); const a = this.asking; this.asking = null; a.done = true; a.s.say = null; }
  /* Time goes by. Everything waits on this clock and not on the real one, so a test can run a minute in a moment. */
  tick(dt) {
    this.left = Math.min(this.left + dt, .5);
    while (this.left >= RATE - 1e-9) { this.left -= RATE; this.t += RATE; this.step(); }
  }
  step() {
    if (this.keys.size && this.t >= this.held) { this.held = this.t + .06; [...this.keys].forEach(k => this.fire('ev_key', h => h.b.fields.KEY === k || h.b.fields.KEY === 'any')); }
    this.sprites.forEach(s => { if (s.say && s.say.until && this.t >= s.say.until) s.say = null; });
    for (const th of [...this.threads]) { if (!this.threads.includes(th)) continue; this.th = th; if (th.g.next().done) { const i = this.threads.indexOf(th); if (i >= 0) this.threads.splice(i, 1); } }
    const busy = this.threads.length > 0; if (this.running && !busy && !this.was) { this.was = true; this.note('end'); } this.busy = busy;
  }
  *wait(s) { const till = this.t + Math.max(0, s); do yield; while (this.t < till - 1e-9); }
  *seq(b, s) { while (b) { if (this.o.lit) this.o.lit(b.id, s); if (this.slow) yield* this.wait(this.slow); const f = DO[b.type]; if (f && b.enabled !== false && !(b.disabledReasons || []).length) { const r = yield* f(this, b, s); if (r === 'stop') return r; } b = b.next && b.next.block; } }
  kid(b, n) { const i = b.inputs && b.inputs[n]; return i && (i.block || i.shadow); }
  val(b, n, s) { const k = this.kid(b, n); return k && VAL[k.type] ? VAL[k.type](this, k, s) : ''; }
  is(b, n, s) { const k = this.kid(b, n); return !!(k && VAL[k.type] && VAL[k.type](this, k, s) === true); }
  setVar(id, v) { this.vars[id] = v; const x = (this.project.vars || []).find(q => q.id === id); this.note('var', { n: x ? x.name : id, v }); }
  rnd(a, b) { a = num(a); b = num(b); if (a > b) [a, b] = [b, a]; return a % 1 || b % 1 ? a + this.rand() * (b - a) : a + Math.floor(this.rand() * (b - a + 1)); }
  /* ── where the sprites are ── */
  mask(s) { return this.masks[s.img] || OVAL; }
  move(s, x, y) { const a = s.x, b = s.y; s.x = Math.max(-W / 2 - 30, Math.min(W / 2 + 30, x)); s.y = Math.max(-H / 2 - 30, Math.min(H / 2 + 30, y)); if (s.pen && (a !== s.x || b !== s.y)) this.draw({ k: 'line', s: s.id, x: a, y: b, X: s.x, Y: s.y, h: s.hue, w: s.thick }); }
  cells(s) { // the middle of every filled cell, on the stage
    const m = this.mask(s), k = BASE * s.size / 100, a = s.rot === 'all' ? rad(90 - s.dir) : 0, f = s.rot === 'lr' && s.dir < 0 ? -1 : 1, c = Math.cos(a), d = Math.sin(a), out = [];
    for (let i = 0; i < N * N; i++) if (m[i]) { const x = ((i % N + .5) / N - .5) * k * f, y = (.5 - ((i / N | 0) + .5) / N) * k; out.push([s.x + x * c - y * d, s.y + x * d + y * c]); } return out;
  }
  hits(s, x, y) { if (!s.show) return false; const k = BASE * s.size / 100, a = s.rot === 'all' ? -rad(90 - s.dir) : 0, f = s.rot === 'lr' && s.dir < 0 ? -1 : 1, X = x - s.x, Y = y - s.y, u = (X * Math.cos(a) - Y * Math.sin(a)) * f / k + .5, v = .5 - (X * Math.sin(a) + Y * Math.cos(a)) / k; return u >= 0 && u < 1 && v >= 0 && v < 1 && !!this.mask(s)[(v * N | 0) * N + (u * N | 0)]; }
  box(s) { const c = this.cells(s), h = BASE * s.size / 100 / N / 2, x = c.map(p => p[0]), y = c.map(p => p[1]); return [Math.min(...x) - h, Math.max(...x) + h, Math.min(...y) - h, Math.max(...y) + h]; }
  touching(s, what) {
    if (what === 'edge') { const b = this.box(s); return b[0] <= -W / 2 || b[1] >= W / 2 || b[2] <= -H / 2 || b[3] >= H / 2; }
    if (!s.show) return false; if (what === 'mouse') return this.mouse.on && this.hits(s, this.mouse.x, this.mouse.y);
    const o = this.find(what); return !!o && o !== s && o.show && Math.hypot(o.x - s.x, o.y - s.y) < BASE * (o.size + s.size) / 130 && this.cells(s).some(p => this.hits(o, p[0], p[1]));
  }
  onColour(s, col) { // the coloured squares of the project, or else the colours of the backdrop, which only the page can see
    if (!s.show) return false; const t = this.project.tiles, see = this.o.colour; return this.cells(s).some(([x, y]) => t ? t.some(q => q[0] === col && Math.abs(x - q[1]) < (q[3] || 60) / 2 && Math.abs(y - q[2]) < (q[3] || 60) / 2) : !!see && see(this.back, x, y) === col);
  }
  find(id) { return this.sprites.find(s => s.id === id); }
  place(what) { if (what === 'random') return [this.rnd(-200, 200), this.rnd(-140, 140)]; if (what === 'mouse') return [this.mouse.x, this.mouse.y]; const o = this.find(what); return o ? [o.x, o.y] : null; }
}
const HATS = { ev_flag: 1, ev_key: 1, ev_click: 1, ev_get: 1, bd_start: 1, bd_button: 1, bd_shake: 1 };
const once = f => function* (v, b, s) { f(v, b, s); };
function* glide(v, s, T, x, y) { const x0 = s.x, y0 = s.y, t0 = v.t; while (v.t - t0 < T) { const k = (v.t - t0) / T; v.move(s, x0 + (x - x0) * k, y0 + (y - y0) * k); yield; } v.move(s, x, y); }
/* Words and numbers of more than one letter slide over the LED screen from right to left. */
function* show(v, t) {
  v.note('scr', { v: t }); if (t.length < 2) { v.screen = t ? glyph(t) : DARK; return yield* v.wait(.4); } const all = [...t].map(glyph), wide = 5 + 6 * all.length, at = (c, y) => { c -= 5; return c < 0 || c % 6 === 5 || !all[c / 6 | 0] ? '0' : all[c / 6 | 0][y * 5 + c % 6]; };
  for (let k = 0; k <= wide; k++) { let g = ''; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) g += at(k + x, y); v.screen = g; yield* v.wait(.09); }
}
const body = (v, b, s, n) => v.seq(v.kid(b, n || 'DO'), s);
/* The statement blocks. */
const DO = {
  mo_move: once((v, b, s) => { const d = num(v.val(b, 'N', s)); v.move(s, s.x + d * Math.sin(rad(s.dir)), s.y + d * Math.cos(rad(s.dir))); }),
  mo_right: once((v, b, s) => { s.dir = turn(s.dir + num(v.val(b, 'N', s))); }), mo_left: once((v, b, s) => { s.dir = turn(s.dir - num(v.val(b, 'N', s))); }),
  mo_goto: once((v, b, s) => v.move(s, num(v.val(b, 'X', s)), num(v.val(b, 'Y', s)))), mo_to: once((v, b, s) => { const p = v.place(b.fields.TO); if (p) v.move(s, p[0], p[1]); }),
  *mo_glide(v, b, s) { yield* glide(v, s, num(v.val(b, 'S', s)), num(v.val(b, 'X', s)), num(v.val(b, 'Y', s))); },
  *mo_glideto(v, b, s) { const p = v.place(b.fields.TO); if (p) { v.note('glide', { s: s.name, to: b.fields.TO }); yield* glide(v, s, num(v.val(b, 'S', s)), p[0], p[1]); } },
  mo_dir: once((v, b, s) => { s.dir = turn(num(v.val(b, 'N', s))); }), mo_face: once((v, b, s) => { const p = v.place(b.fields.TO); if (p && (p[0] !== s.x || p[1] !== s.y)) s.dir = turn(Math.atan2(p[0] - s.x, p[1] - s.y) * 180 / Math.PI); }),
  mo_dx: once((v, b, s) => v.move(s, s.x + num(v.val(b, 'N', s)), s.y)), mo_dy: once((v, b, s) => v.move(s, s.x, s.y + num(v.val(b, 'N', s)))), mo_setx: once((v, b, s) => v.move(s, num(v.val(b, 'N', s)), s.y)), mo_sety: once((v, b, s) => v.move(s, s.x, num(v.val(b, 'N', s)))),
  mo_bounce: once((v, b, s) => { const q = v.box(s), dx = Math.sin(rad(s.dir)), dy = Math.cos(rad(s.dir)); let x = dx, y = dy; if (q[0] < -W / 2) x = Math.max(.2, Math.abs(dx)); if (q[1] > W / 2) x = -Math.max(.2, Math.abs(dx)); if (q[2] < -H / 2) y = Math.max(.2, Math.abs(dy)); if (q[3] > H / 2) y = -Math.max(.2, Math.abs(dy)); if (x === dx && y === dy) return; s.dir = turn(Math.atan2(x, y) * 180 / Math.PI); const r = v.box(s); v.move(s, s.x + Math.max(0, -W / 2 - r[0]) - Math.max(0, r[1] - W / 2), s.y + Math.max(0, -H / 2 - r[2]) - Math.max(0, r[3] - H / 2)); }),
  mo_rot: once((v, b, s) => { s.rot = b.fields.ROT; }),
  *lo_sayfor(v, b, s) { const T = num(v.val(b, 'S', s)), x = str(v.val(b, 'T', s)); s.say = { x }; v.note('say', { s: s.name, v: x }); const me = s.say; yield* v.wait(T); if (s.say === me) s.say = null; },
  lo_say: once((v, b, s) => { const x = str(v.val(b, 'T', s)); if (s.say && s.say.x === x) return; s.say = x ? { x } : null; v.note('say', { s: s.name, v: x }); }),
  lo_show: once((v, b, s) => { s.show = true; v.note('show', { s: s.name }); }), lo_hide: once((v, b, s) => { s.show = false; s.say = null; v.note('hide', { s: s.name }); }),
  lo_dsize: once((v, b, s) => { s.size = Math.max(10, Math.min(400, s.size + num(v.val(b, 'N', s)))); }), lo_size: once((v, b, s) => { s.size = Math.max(10, Math.min(400, num(v.val(b, 'N', s)))); }), lo_back: once((v, b) => { v.back = b.fields.BACK; v.note('back', { v: v.back }); }),
  lo_fx: once((v, b, s) => { const k = b.fields.FX; s.fx = Object.assign({}, s.fx, { [k]: num(s.fx[k]) + num(v.val(b, 'N', s)) }); v.note('fx', { s: s.name, n: k, v: s.fx[k] }); }), lo_fxset: once((v, b, s) => { const k = b.fields.FX; s.fx = Object.assign({}, s.fx, { [k]: num(v.val(b, 'N', s)) }); v.note('fx', { s: s.name, n: k, v: s.fx[k] }); }), lo_fxclear: once((v, b, s) => { s.fx = {}; v.note('fx', { s: s.name, n: 'clear', v: 0 }); }),
  pe_down: once((v, b, s) => { s.pen = true; }), pe_up: once((v, b, s) => { s.pen = false; }), pe_clear: once(v => { v.ink = []; v.inks = 0; v.wipe = (v.wipe || 0) + 1; v.note('clear'); }), pe_col: once((v, b, s) => { s.hue = HUE[b.fields.COL]; }), pe_dcol: once((v, b, s) => { s.hue = (s.hue + 3.6 * num(v.val(b, 'N', s))) % 360; }), pe_size: once((v, b, s) => { s.thick = Math.max(1, Math.min(60, num(v.val(b, 'N', s)))); }),
  pe_stamp: once((v, b, s) => { v.draw({ k: 'stamp', img: s.img, x: s.x, y: s.y, dir: s.dir, size: s.size, rot: s.rot, fx: s.fx }); v.note('stamp', { s: s.name, x: Math.round(s.x), y: Math.round(s.y), z: Math.round(s.size) }); }),
  *bd_icon(v, b) { v.screen = ICON[b.fields.ICON] || DARK; v.note('scr', { v: b.fields.ICON }); yield* v.wait(.4); }, *bd_leds(v, b) { let g = ''; for (let i = 0; i < 25; i++) g += /^(true|1)$/i.test(String(b.fields && b.fields['L' + i])) ? '1' : '0'; v.screen = g; v.note('scr', { v: g }); yield* v.wait(.4); },
  *bd_num(v, b, s) { yield* show(v, str(num(v.val(b, 'N', s)))); }, *bd_str(v, b, s) { yield* show(v, str(v.val(b, 'T', s))); }, bd_clear: once(v => { v.screen = DARK; v.note('scr', { v: '' }); }),
  *bd_note(v, b) { const T = .5 * num(b.fields.BEAT); v.note('tone', { v: b.fields.NOTE, b: num(b.fields.BEAT) }); if (v.o.tone) v.o.tone(NOTE[b.fields.NOTE], T * .92); yield* v.wait(T); },
  bd_servo: once((v, b, s) => { const a = Math.max(0, Math.min(180, Math.round(num(v.val(b, 'N', s))))); if (a === v.servo) return; v.servo = a; v.note('servo', { v: a }); }),
  *so_play(v, b, s) { v.note('sound', { v: b.fields.SND }); yield* v.wait((v.o.sound && v.o.sound(b.fields.SND)) || .3); },
  *co_wait(v, b, s) { yield* v.wait(num(v.val(b, 'S', s))); },
  *co_repeat(v, b, s) { const n = Math.round(num(v.val(b, 'N', s))); for (let i = 0; i < n; i++) { if ((yield* body(v, b, s)) === 'stop') return 'stop'; yield; } },
  *co_forever(v, b, s) { for (;;) { if ((yield* body(v, b, s)) === 'stop') return 'stop'; yield; } },
  *co_until(v, b, s) { while (!v.is(b, 'IF', s)) { if ((yield* body(v, b, s)) === 'stop') return 'stop'; yield; } },
  *co_waituntil(v, b, s) { while (!v.is(b, 'IF', s)) yield; },
  *co_if(v, b, s) { if (v.is(b, 'IF', s)) return yield* body(v, b, s); },
  *co_ifelse(v, b, s) { return yield* body(v, b, s, v.is(b, 'IF', s) ? 'DO' : 'ELSE'); },
  *co_stop(v, b) { if (b.fields.WHAT === 'all') { const keep = v.log; v.threads = []; v.asking = null; v.buzz = false; if (v.o.quiet) v.o.quiet(); v.log = keep; } return 'stop'; },
  *se_ask(v, b, s) { while (v.asking) yield; const x = str(v.val(b, 'T', s)), me = v.asking = { s, x, done: false }; s.say = { x, ask: true }; v.note('ask', { s: s.name, v: x }); while (!me.done) yield; },
  se_zero: once(v => { v.zero = v.t; }),
  va_set: once((v, b, s) => v.setVar(b.fields.VAR.id, v.val(b, 'V', s))), va_change: once((v, b, s) => v.setVar(b.fields.VAR.id, +(num(v.vars[b.fields.VAR.id]) + num(v.val(b, 'V', s))).toFixed(9))),
  va_show: once((v, b) => { v.hidden.delete(b.fields.VAR.id); }), va_hide: once((v, b) => { v.hidden.add(b.fields.VAR.id); }),
  ev_send: once((v, b) => { v.note('send', { v: b.fields.MSG }); v.fire('ev_get', h => h.b.fields.MSG === b.fields.MSG, true); }),
  bd_led: once((v, b) => { const on = b.fields.ON === 'on'; if (!!v.pins[b.fields.PIN] === on) return; v.pins[b.fields.PIN] = on; v.note('led', { p: b.fields.PIN, on }); }),
  bd_rgb: once((v, b) => { if (v.rgb === b.fields.COL) return; v.rgb = b.fields.COL; v.note('rgb', { v: v.rgb }); }),
  bd_buzz: once((v, b) => { const on = b.fields.ON === 'on'; if (v.buzz === on) return; v.buzz = on; if (v.o.buzz) v.o.buzz(on); v.note('buzz', { on }); }),
  bd_off: once(v => { Object.keys(v.pins).forEach(p => { if (v.pins[p]) v.note('led', { p, on: false }); }); v.pins = {}; v.screen = DARK; if (v.rgb !== 'off') v.note('rgb', { v: 'off' }); v.rgb = 'off'; if (v.buzz) { v.buzz = false; if (v.o.buzz) v.o.buzz(false); v.note('buzz', { on: false }); } })
};
const two = f => (v, b, s) => f(num(v.val(b, 'A', s)), num(v.val(b, 'B', s)));
const clean = n => Math.abs(n) < 1e15 ? +n.toFixed(9) : n; // 0.1 + 0.2 is 0.3
/* The blocks that give a value. */
const VAL = {
  sh_num: (v, b) => num(b.fields.NUM), sh_txt: (v, b) => b.fields.TEXT,
  mo_x: (v, b, s) => Math.round(s.x), mo_y: (v, b, s) => Math.round(s.y), mo_dirv: (v, b, s) => Math.round(s.dir), lo_sizev: (v, b, s) => Math.round(s.size),
  se_answer: v => v.answer, se_touch: (v, b, s) => v.touching(s, b.fields.TO), se_colour: (v, b, s) => v.onColour(s, b.fields.COL), se_key: (v, b) => b.fields.KEY === 'any' ? v.keys.size > 0 : v.keys.has(b.fields.KEY), se_mx: v => Math.round(v.mouse.x), se_my: v => Math.round(v.mouse.y), se_down: v => !!v.mouse.down, se_timer: v => +(v.t - v.zero).toFixed(1),
  op_add: two((a, b) => clean(a + b)), op_sub: two((a, b) => clean(a - b)), op_mul: two((a, b) => clean(a * b)), op_div: two((a, b) => b === 0 ? '÷ 0 ?' : clean(a / b)), op_mod: two((a, b) => b === 0 ? '÷ 0 ?' : clean(a - b * Math.floor(a / b))),
  op_rnd: (v, b, s) => clean(v.rnd(v.val(b, 'A', s), v.val(b, 'B', s))), op_round: (v, b, s) => Math.round(num(v.val(b, 'A', s))),
  op_gt: (v, b, s) => cmp(v.val(b, 'A', s), v.val(b, 'B', s)) > 0, op_lt: (v, b, s) => cmp(v.val(b, 'A', s), v.val(b, 'B', s)) < 0, op_eq: (v, b, s) => cmp(v.val(b, 'A', s), v.val(b, 'B', s)) === 0,
  op_and: (v, b, s) => v.is(b, 'A', s) && v.is(b, 'B', s), op_or: (v, b, s) => v.is(b, 'A', s) || v.is(b, 'B', s), op_not: (v, b, s) => !v.is(b, 'A', s),
  op_join: (v, b, s) => str(v.val(b, 'A', s)) + str(v.val(b, 'B', s)), op_len: (v, b, s) => [...str(v.val(b, 'A', s))].length,
  bd_light: v => v.feel('light'), bd_temp: v => v.feel('temp'), bd_sound: v => v.feel('sound'), bd_moist: v => v.feel('moist'), bd_motion: v => !!v.feel('motion'), bd_pressed: (v, b) => b.fields.BTN === 'AB' ? v.hold.A > v.t && v.hold.B > v.t : v.hold[b.fields.BTN] > v.t,
  va_get: (v, b) => { const x = v.vars[b.fields.VAR.id]; return x == null ? 0 : x; }
};


/* Every block in a project, for the missions: uses(project, 'op_join') counts them. Loose blocks that no script reaches don't count. */
function walk(project, f) { const go = b => { while (b) { f(b); Object.values(b.inputs || {}).forEach(i => go(i.block)); b = b.next && b.next.block; } }; (project.sprites || []).forEach(s => ((((s.code || {}).blocks || {}).blocks) || []).filter(b => HATS[b.type]).forEach(go)); }
const uses = (p, t) => { let n = 0; walk(p, b => { if (b.type === t) n++; }); return n; };

/* Short way to write a program: [type, { FIELD: value, INPUT: [block] or 5 or 'text' or [[...], [...]] for blocks inside }], see scripts/check-cauldron.js. */
let nid = 0;
const NUMS = /^(mo_|co_|pe_|bd_(num|servo)|lo_(d?size|fx)|op_(add|sub|mul|div|mod|rnd|round))/;
function make(a) {
  const [type, o = {}] = a, b = { type, id: 'm' + (++nid) };
  Object.entries(o).forEach(([k, v]) => {
    if (k === 'VAR') { (b.fields = b.fields || {}).VAR = { id: 'v_' + v }; return; }
    if (k === 'G') { b.fields = b.fields || {}; [...v.replace(/\s/g, '')].forEach((c, i) => { b.fields['L' + i] = c === '1' ? 'TRUE' : 'FALSE'; }); return; } // the 25 lights of “show LEDs”
    if (/^(KEY|TO|BACK|SND|WHAT|MSG|PIN|ON|COL|BTN|ROT|NUM|TEXT|ICON|NOTE|BEAT|FX)$/.test(k)) { (b.fields = b.fields || {})[k] = v; return; }
    if (Array.isArray(v) && !v.length) return; // an empty loop or “if”
    b.inputs = b.inputs || {};
    if (Array.isArray(v) && Array.isArray(v[0])) b.inputs[k] = { block: chain(v) }; else {
      const sh = (NUMS.test(type) && !(type === 'lo_sayfor' && k === 'T')) || (type === 'lo_sayfor' && k === 'S') ? { type: 'sh_num', id: 'm' + (++nid), fields: { NUM: Array.isArray(v) ? 0 : v } } : { type: 'sh_txt', id: 'm' + (++nid), fields: { TEXT: Array.isArray(v) ? '' : String(v) } };
      b.inputs[k] = Array.isArray(v) ? (/^(op_(gt|lt|eq|and|or|not)|se_(touch|colour|key|down)|bd_(motion|pressed))$/.test(v[0]) ? { block: make(v) } : { shadow: sh, block: make(v) }) : { shadow: sh };
    }
  });
  return b;
}
function chain(l) { const b = l.map(make); b.forEach((x, i) => { if (b[i + 1]) x.next = { block: b[i + 1] }; }); return b[0]; }
/* scripts: a list of lists of blocks. They are laid out under each other. */
const code = (...scripts) => { let y = 20; return { blocks: { languageVersion: 0, blocks: scripts.map(s => { const b = chain(s); b.x = 20; b.y = y; let n = 0; const count = q => { while (q) { n++; Object.values(q.inputs || {}).forEach(i => { if (i.block && !VAL[i.block.type]) { n++; count(i.block); } }); q = q.next && q.next.block; } }; count(b); y += 50 + n * 58; return b; }) } }; };
const vars = (...n) => n.map(name => ({ id: 'v_' + name, name }));

const API = { VM, W, H, BASE, N, num, str, walk, uses, code, vars, HATS, DO, VAL, ICON, glyph };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.CauldronVM = API;
})(this);
