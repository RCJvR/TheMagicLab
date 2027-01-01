/* Coding Cauldron: the stage beside the blocks. Used by the app (index.html) and inside the Grade 4–6 lessons.
     Cauldron.mount(box, { lang, app: true, project })                       everything: characters, backdrops, all the blocks
     Cauldron.mount(box, { lang, missions: [{ goal, start, tools, check, hint, tip }], end })   a few blocks and a goal that checks itself
   tools: a list of block types, or { cats: ['ev', 'lo'], only: [types] } for the list with categories (a learner can only make a variable in the list with categories). check(r) → true when the goal is reached:
   r = { log, vm, project, uses(type), said (list of what was said), ended }. hint(r) → what to say after a run that did not reach it. */
(function () {
'use strict';
const C = window.CauldronVM, B = window.CauldronBlocks, W = 480, H = 360, copy = o => JSON.parse(JSON.stringify(o));
const LANG = {
  en: { go: 'Start', stop: 'Stop', slow: 'Slow', reset: 'Start over', goal: 'Mission', of: (a, b) => `Mission ${a} of ${b}`, next: 'Next mission', yes: 'Mission done!', all: 'All missions done!', tip: 'Give me a tip', sure: 'Start over? Your blocks for this mission will be replaced.', vmake: 'Make a variable', vname: 'Name of the new variable', ok: 'OK', no: 'Cancel', yesb: 'Yes', vtaken: 'There is already a variable with this name.', vempty: 'Type a name first.', send: 'Send the answer', type: 'Type your answer', stage: 'Stage', blocks: 'Blocks', cast: 'Sprites', add: 'Add a sprite', del: 'Remove', back: 'Backdrop', name: 'Name', size: 'Size', sprites: 'Choose a sprite', backs: 'Choose a backdrop', close: 'Close', bin: s => `Remove ${s} and its blocks?`, board: 'Microcontroller', not: 'Not yet. Look at the goal again, change your blocks and press Start.', zoom: ['Zoom in', 'Zoom out'], pc: 'to the computer', buzzer: 'buzzer', pin: 'pin', shake: 'Shake', clap: 'Clap', button: b => 'Button ' + b, sense: { light: 'Light level', temp: 'Temperature (°C)', sound: 'Sound level', moist: 'Soil moisture (%)', motion: 'Somebody moves' } },
  af: { go: 'Begin', stop: 'Stop', slow: 'Stadig', reset: 'Begin oor', goal: 'Missie', of: (a, b) => `Missie ${a} van ${b}`, next: 'Volgende missie', yes: 'Missie voltooi!', all: 'Alle missies voltooi!', tip: 'Gee my ’n wenk', sure: 'Begin oor? Jou blokke vir hierdie missie sal vervang word.', vmake: 'Maak ’n veranderlike', vname: 'Naam van die nuwe veranderlike', ok: 'OK', no: 'Kanselleer', yesb: 'Ja', vtaken: 'Daar is reeds ’n veranderlike met hierdie naam.', vempty: 'Tik eers ’n naam.', send: 'Stuur die antwoord', type: 'Tik jou antwoord', stage: 'Verhoog', blocks: 'Blokke', cast: 'Karakters', add: 'Voeg ’n karakter by', del: 'Verwyder', back: 'Agtergrond', name: 'Naam', size: 'Grootte', sprites: 'Kies ’n karakter', backs: 'Kies ’n agtergrond', close: 'Maak toe', bin: s => `Verwyder ${s} en al sy blokke?`, board: 'Mikrobeheerder', not: 'Nog nie. Kyk weer na die doel, verander jou blokke en druk Begin.', zoom: ['Zoem in', 'Zoem uit'], pc: 'na die rekenaar', buzzer: 'gonser', pin: 'pen', shake: 'Skud', clap: 'Klap hande', button: b => 'Knoppie ' + b, sense: { light: 'Ligvlak', temp: 'Temperatuur (°C)', sound: 'Klankvlak', moist: 'Grondvog (%)', motion: 'Iemand beweeg' } }
};
/* The characters are the site's own stickers. They all look to the right. */
const CAST = 'meerkat:Meerkat:Meerkat cheetah:Cheetah:Jagluiperd lion:Lion:Leeu mouse:Mouse:Muis owl:Owl:Uil dog:Dog:Hond robot:Robot:Robot top-robot:Robot_from_above:Robot_van_bo top-plane:Plane_from_above:Vliegtuig_van_bo frog:Frog:Padda penguin:Penguin:Pikkewyn elephant:Elephant:Olifant giraffe:Giraffe:Kameelperd zebra:Zebra:Sebra springbok:Springbok:Springbok rhino:Rhino:Renoster tortoise:Tortoise:Skilpad crocodile:Crocodile:Krokodil baboon:Baboon:Bobbejaan rabbit:Rabbit:Haas chicken:Chicken:Hoender cow:Cow:Koei horse:Horse:Perd bee:Bee:By butterfly:Butterfly:Skoenlapper spider:Spider:Spinnekop snail:Snail:Slak bat:Bat:Vlermuis fish:Fish:Vis shark:Shark:Haai dolphin:Dolphin:Dolfyn octopus:Octopus:Seekat crab:Crab:Krap child:Learner:Leerder walking-child:Walker:Stapper running-child:Runner:Hardloper soccer-child:Soccer_player:Sokkerspeler astronaut:Astronaut:Ruimtevaarder rocket:Rocket:Vuurpyl jet-plane:Plane:Vliegtuig car:Car:Motor truck:Truck:Vragmotor bicycle:Bicycle:Fiets balloon:Balloon:Ballon apple:Apple:Appel banana:Banana:Piesang pizza:Pizza:Pizza ice-cream:Ice_cream:Roomys sun:Sun:Son full-moon:Moon:Maan tree:Tree:Boom house:House:Huis school:School:Skool traffic-light:Traffic_light:Verkeerslig'.split(' ').map(s => s.replace(/_/g, ' ').split(':'));
const nameOf = (img, af) => (CAST.find(c => c[0] === img) || [0, img, img])[af ? 2 : 1];
/* ── pictures, their shapes and the backdrops ── */
const pics = {}, masks = {};
const src = n => B.TOP[n] ? 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">${B.TOP[n]}</svg>`) : '/assets/stickers/' + n + '.webp';
function pic(n) {
  if (pics[n]) return pics[n]; const i = pics[n] = new Image(); i.src = src(n);
  i.onload = () => { i.ready = true; const N = C.N, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data, m = []; for (let k = 0; k < N * N; k++) m.push(d[k * 4 + 3] > 110 ? 1 : 0); masks[n] = m; labs.forEach(l => l.draw()); };
  return i;
}
const paths = {}, P = (g, col, d, lw) => { const p = paths[d] || (paths[d] = new Path2D(d)); if (lw) { g.strokeStyle = col; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.stroke(p); } else { g.fillStyle = col; g.fill(p); } };
const ALL = 'M0 0H480V360H0Z', ring = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const BACK = {
  white(g) { P(g, '#fff', ALL); },
  squares(g) { // 8 by 6 squares of 60, A1 to H6: “move 60 steps” is one square
    P(g, '#fff', ALL); let a = ''; for (let x = 0; x <= 480; x += 60) a += `M${x} 0V360`; for (let y = 0; y <= 360; y += 60) a += `M0 ${y}H480`; P(g, '#8fb3d1', a, 1.5);
    g.fillStyle = '#334155'; g.font = '700 14px Arial,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; for (let i = 0; i < 8; i++) g.fillText('ABCDEFGH'[i], 60 * i + 5, 15); for (let i = 1; i < 6; i++) g.fillText(i + 1, 5, 60 * i + 15); g.fillText('1', 16, 15);
  },
  grid(g) { P(g, '#fff', ALL); let a = '', b = ''; for (let x = 40; x < 480; x += 50) a += `M${x - 0} 0V360`; for (let y = 30; y < 360; y += 50) b += `M0 ${y}H480`; P(g, '#dbe4ee', a + b, 1); P(g, '#334155', 'M240 0V360M0 180H480', 2); g.fillStyle = '#334155'; g.font = '700 12px sans-serif'; g.textAlign = 'center'; [-200, -100, 100, 200].forEach(x => g.fillText(x, 240 + x, 195)); g.textAlign = 'left'; [-150, -100, -50, 50, 100, 150].forEach(y => g.fillText(y, 246, 184 - y)); g.font = '800 15px sans-serif'; g.fillText('x', 466, 174); g.fillText('y', 224, 14); g.fillText('(0, 0)', 198, 195); },
  veld(g) { P(g, '#bfe4f4', ALL); P(g, '#ffd45e', ring(396, 66, 30)); P(g, '#9cc7a0', 'M0 214Q120 150 250 204T480 176V360H0Z'); P(g, '#d9b45b', 'M0 236Q160 210 320 232T480 226V360H0Z'); P(g, '#c49a41', 'M0 300Q160 284 320 298T480 292V360H0Z'); P(g, '#5b4630', 'M82 250Q88 210 78 178M84 216L108 190', 8); P(g, '#4f7a3d', 'M26 178Q34 146 72 152Q92 128 120 144Q152 146 148 172Q120 190 86 182Q50 192 26 178Z'); },
  beach(g) { P(g, '#a9def2', ALL); P(g, '#ffd45e', ring(80, 60, 28)); P(g, '#2f8fb8', 'M0 150H480V260H0Z'); P(g, '#7cc6de', 'M30 176h60M150 190h80M300 172h70M400 196h50', 4); P(g, '#f1dca6', 'M0 244Q120 224 240 242T480 234V360H0Z'); P(g, '#fff', 'M0 246Q120 226 240 244T480 236', 5); P(g, '#dfc27f', ring(90, 318, 4) + ring(210, 300, 3) + ring(330, 330, 4) + ring(420, 296, 3)); },
  sea(g) { P(g, '#1f7fa8', ALL); P(g, '#2a93bf', 'M0 0H480V70Q360 96 240 74T0 84Z'); P(g, '#165f80', 'M0 250Q140 214 280 252T480 236V360H0Z'); P(g, '#d8c07e', 'M0 322Q120 300 250 320T480 312V360H0Z'); P(g, '#3f9a62', 'M60 326Q44 290 62 262T54 206M82 326Q96 296 80 270M404 320Q388 280 408 250T398 200', 8); P(g, '#9ed8ea', ring(150, 120, 6) + ring(162, 92, 4) + ring(340, 150, 6) + ring(330, 116, 4)); },
  space(g) { P(g, '#101432', ALL); let s = ''; for (let i = 0; i < 60; i++) s += ring((i * 137) % 480, (i * 89) % 360, 1 + i % 3 * .6); P(g, '#fff', s); P(g, '#c96f4a', ring(390, 84, 36)); P(g, '#e0986f', 'M352 92Q390 112 428 78', 7); P(g, '#8d93a8', 'M0 320Q120 284 240 312T480 300V360H0Z'); P(g, '#737a92', ring(90, 334, 13) + ring(300, 336, 18)); },
  street(g) { P(g, '#c4e6f5', ALL); P(g, '#b9694b', 'M20 90H110V230H20Z'); P(g, '#e0b45a', 'M124 130H230V230H124Z'); P(g, '#6f8fae', 'M246 60H330V230H246Z'); P(g, '#a75f7a', 'M346 116H460V230H346Z'); P(g, '#fdf6dc', 'M34 108h22v26H34zM72 108h22v26H72zM34 156h22v26H34zM72 156h22v26H72zM140 150h24v26h-24zM188 150h24v26h-24zM260 82h20v22h-20zM296 82h20v22h-20zM260 124h20v22h-20zM296 124h20v22h-20zM260 166h20v22h-20zM296 166h20v22h-20zM364 138h26v28h-26zM416 138h26v28h-26z'); P(g, '#b6bcc4', 'M0 230H480V254H0Z'); P(g, '#4a5160', 'M0 254H480V360H0Z'); P(g, '#fff', 'M10 307h50M100 307h50M190 307h50M280 307h50M370 307h50M460 307h20', 6); },
  soccer(g) { P(g, '#bfe4f4', 'M0 0H480V120H0Z'); P(g, '#3f9a4b', 'M0 110H480V360H0Z'); P(g, '#4aa957', 'M0 110H60V360H0ZM120 110H180V360H120ZM240 110H300V360H240ZM360 110H420V360H360Z'); P(g, '#fff', 'M240 112V360M196 236a44 30 0 1 0 88 0a44 30 0 1 0 -88 0M0 176H54V296H0M480 176H426V296H480', 4); P(g, '#8a93a3', 'M0 84H480V112H0Z'); },
  class(g) { P(g, '#f3e5c3', ALL); P(g, '#7a5230', 'M96 34H384V180H96Z'); P(g, '#1f5a44', 'M106 44H374V170H106Z'); P(g, '#e8efe9', 'M126 74h90M126 96h130M126 118h70', 3); P(g, '#b98a5a', 'M0 262H480V360H0Z'); P(g, '#a5774a', 'M0 262H480V270H0Z'); P(g, '#8a6bb0', 'M20 60h50v66H20z'); P(g, '#3f8fb0', 'M412 60h50v66h-50z'); },
  night(g) { P(g, '#16213f', ALL); let s = ''; for (let i = 0; i < 40; i++) s += ring((i * 97) % 480, (i * 61) % 190, 1 + i % 2 * .7); P(g, '#fff', s); P(g, '#f4eccb', ring(384, 70, 26)); P(g, '#16213f', ring(373, 63, 22)); P(g, '#22335c', 'M0 240Q120 196 250 236T480 214V360H0Z'); P(g, '#101a33', 'M0 288Q160 262 320 286T480 276V360H0Z'); }
};
const TILE = { red: '#e23b30', orange: '#f58a1f', yellow: '#ffd23f', green: '#35a852', blue: '#2f6fe0', purple: '#8b4fd1', white: '#ffffff' };
const tiles = (g, list) => (list || []).forEach(([c, x, y, k = 60, t]) => { g.fillStyle = TILE[c]; g.fillRect(W / 2 + x - k / 2 + 1, H / 2 - y - k / 2 + 1, k - 2, k - 2); if (t) { g.fillStyle = '#12305c'; g.font = `800 ${k * .6}px Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, W / 2 + x, H / 2 - y + 1); g.textBaseline = 'alphabetic'; } });
/* Which colour is the backdrop at this place? Only strong colours have a name; grey, white, black and pale ones have none. */
const shots = {};
function colourAt(back, x, y) {
  let d = shots[back]; if (!d) { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); (BACK[back] || BACK.white)(g); d = shots[back] = g.getImageData(0, 0, W, H).data; }
  const X = Math.floor(W / 2 + x), Y = Math.floor(H / 2 - y); if (X < 0 || Y < 0 || X >= W || Y >= H) return ''; const i = (Y * W + X) * 4, r = d[i], q = d[i + 1], b = d[i + 2], hi = Math.max(r, q, b), lo = Math.min(r, q, b); if (hi < 70 || (hi - lo) / hi < .45) return '';
  const h = (hi === r ? (q - b) / (hi - lo) + 6 : hi === q ? (b - r) / (hi - lo) + 2 : (r - q) / (hi - lo) + 4) * 60 % 360; return h < 16 || h > 338 ? 'red' : h < 42 ? 'orange' : h < 68 ? 'yellow' : h < 165 ? 'green' : h < 250 ? 'blue' : h < 300 ? 'purple' : '';
}
/* A picture in another colour (the picture keeps its light and dark), or lighter or darker. */
const dyed = new Map();
function tint(i, x) {
  const h = Math.round(((x.colour || 0) % 200 + 200) % 200 / 4) * 4, b = Math.max(-100, Math.min(100, Math.round((x.bright || 0) / 5) * 5)), key = i.src.slice(-60) + h + '|' + b; if (dyed.has(key)) return dyed.get(key); if (dyed.size > 160) dyed.clear();
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 260; g.drawImage(i, 0, 0, 260, 260); if (h) { g.globalCompositeOperation = 'color'; g.fillStyle = `hsl(${h * 1.8 + 30} 75% 50%)`; g.fillRect(0, 0, 260, 260); } if (b) { g.globalCompositeOperation = 'source-over'; g.fillStyle = b > 0 ? `rgba(255,255,255,${b / 100})` : `rgba(0,0,0,${-b / 100})`; g.fillRect(0, 0, 260, 260); } g.globalCompositeOperation = 'destination-in'; g.drawImage(i, 0, 0, 260, 260); dyed.set(key, c); return c;
}
/* ── sound: made here, nothing to load ── */
let ac = null, hum = null;
const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } return ac; };
function tone(f, at, len, type, f2, vol) { const a = audio(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at; o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || .16, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(a.destination); o.start(t); o.stop(t + len + .02); }
const SOUND = { pop: () => (tone(420, 0, .09, 'sine', 900), .12), beep: () => (tone(880, 0, .25, 'square', 0, .06), .3), boing: () => (tone(160, 0, .45, 'triangle', 520, .22), .45), drum: () => (tone(150, 0, .3, 'sine', 45, .4), .3), win: () => ([523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .2, 'triangle')), .6), lose: () => ([392, 330, 262].forEach((f, i) => tone(f, i * .18, .24, 'triangle')), .7) };
function buzz(on) { if (hum) { try { hum.stop(); } catch (e) {} hum = null; } if (!on) return; const a = audio(); if (!a) return; const g = a.createGain(); g.gain.value = .035; hum = a.createOscillator(); hum.type = 'square'; hum.frequency.value = 660; hum.connect(g).connect(a.destination); hum.start(); }

const RANGE = { light: [0, 255], temp: [0, 45], sound: [0, 255], moist: [0, 100] };
const labs = [], KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', ' ': 'space' };
const LIT = { red: '#ff3b30', orange: '#ff9500', yellow: '#ffd60a', green: '#34e05f', blue: '#3b8bff', purple: '#b45cff', white: '#ffffff' }, DIM = { red: '#7a2a26', orange: '#7a4a10', yellow: '#7a6a1c', green: '#1f6b33', blue: '#24457a', purple: '#54307a', white: '#8d97a5', off: '#8d97a5' };
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const icon = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = { flag: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 2v20" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M6 3c5-2 8 3 14 1v9c-6 2-9-3-14-1z" fill="currentColor"/></svg>', stop: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 2h10l5 5v10l-5 5H7l-5-5V7z" fill="currentColor"/></svg>', again: icon('<path d="M4 4v6h6"/><path d="M4.5 10a8 8 0 1 1-1 5"/>'), snail: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), plus: icon('<path d="M12 5v14M5 12h14"/>'), bulb: icon('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>'), x: icon('<path d="M6 6l12 12M18 6L6 18"/>') };

/* A question in a box of our own, in the learner's language. done(null) means Cancel. */
function ask(L, title, value, done, bad) {
  const d = document.createElement('dialog'), typed = value != null; let out = null; d.className = 'cc-ask-box'; d.setAttribute('data-ml-no-theme', '');
  d.innerHTML = `<form method="dialog"><label>${esc(title)}${typed ? '<input type="text" maxlength="20" autocomplete="off" spellcheck="false">' : ''}</label><p role="alert"></p><div><button type="button">${L.no}</button><button type="submit" class="on">${typed ? L.ok : L.yesb}</button></div></form>`;
  const box = d.querySelector('input'); if (typed) box.value = value; d.querySelector('[type=button]').onclick = () => d.close();
  d.querySelector('form').onsubmit = e => { const v = typed ? box.value.trim() : true, p = typed && bad && bad(v); if (p) { e.preventDefault(); d.querySelector('p').textContent = p; box.focus(); } else out = v; };
  d.onclose = () => { d.remove(); done(out); }; document.body.append(d); d.showModal(); if (typed) box.select();
}

class Lab {
  constructor(el, o) {
    this.el = el; this.o = o; this.L = LANG[o.lang === 'af' ? 'af' : 'en']; this.af = o.lang === 'af'; this.app = !!o.app; this.at = 0; this.me = null; this.done = false; labs.push(this);
    el.classList.add('cc-lab'); if (this.app) el.classList.add('cc-app'); el.setAttribute('data-ml-no-theme', '');
    if (o.missions) this.key = 'cc:' + location.pathname.replace(/(\.af)?\.html$/, '').split('/').slice(-2).join('/') + ':' + el.id;
    this.page(); this.open(o.missions ? this.saved() || copy(o.missions[0].start) : o.project ? copy(o.project) : blank('stage', this.af), true);
    new IntersectionObserver(e => { this.seen = e[e.length - 1].isIntersecting; if (this.seen) this.loop(); }, { rootMargin: '80px' }).observe(this.canvas);
    this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(el);
  }
  /* ── the page ── */
  page() {
    const L = this.L, m = this.o.missions;
    this.el.innerHTML = (m ? `<div class="cc-goal"><p class="cc-n"></p><p class="cc-g"></p><div class="cc-fb" aria-live="polite" hidden></div></div>` : '') +
      `<div class="cc-main"><div class="cc-code"><div class="cc-ws"></div></div><div class="cc-side"><div class="cc-screen"><canvas tabindex="0" role="img" aria-label="${L.stage}"></canvas><form class="cc-in" hidden><input type="text" aria-label="${L.type}" placeholder="${L.type}" autocomplete="off" spellcheck="false" enterkeyhint="send"><button type="submit" aria-label="${L.send}">✓</button></form></div>
      <div class="cc-bar"><button type="button" class="cc-go">${IC.flag}<span>${L.go}</span></button><button type="button" class="cc-stop">${IC.stop}<span>${L.stop}</span></button><button type="button" class="cc-slow" aria-pressed="false">${IC.snail}<span>${L.slow}</span></button>${m ? `<button type="button" class="cc-tip">${IC.bulb}<span>${L.tip}</span></button><button type="button" class="cc-reset">${IC.again}<span>${L.reset}</span></button>` : ''}</div>
      <div class="cc-pad" hidden></div>${this.app ? '<div class="cc-cast"></div>' : ''}</div></div>`;
    const q = s => this.el.querySelector(s); this.q = q; this.canvas = q('canvas'); this.g = this.canvas.getContext('2d');
    q('.cc-go').onclick = () => this.start(); q('.cc-stop').onclick = () => this.stop(); q('.cc-slow').onclick = e => { const on = this.vm.slow ? 0 : .5; this.vm.slow = on; e.currentTarget.setAttribute('aria-pressed', !!on); if (!on) this.ws.highlightBlock(null); };
    if (m) { q('.cc-reset').onclick = () => ask(L, L.sure, null, y => { if (y) { this.forget(); this.open(copy(m[this.at].start)); this.say(); } }); q('.cc-tip').onclick = () => this.tip(); }
    q('.cc-in').onsubmit = e => { e.preventDefault(); const i = q('.cc-in input'); this.vm.reply(i.value); i.value = ''; this.canvas.focus({ preventScroll: true }); this.ui(); };
    this.pointer(); this.el.addEventListener('keydown', e => this.onkey(e, true)); this.el.addEventListener('keyup', e => this.onkey(e, false)); this.el.addEventListener('focusout', () => setTimeout(() => { if (!this.el.contains(document.activeElement)) this.vm.keys.clear(); }, 0));
  }
  onkey(e, down) {
    if (e.target.closest('input,textarea,.blocklyHtmlInput,.cc-code,select')) return; const k = KEYS[e.key] || (/^[a-z0-9]$/i.test(e.key) ? e.key.toLowerCase() : ''); if (!k) return;
    if (e.target.matches('button') && k === 'space') return; if (down && (e.ctrlKey || e.metaKey || e.altKey)) return; if (/^(up|down|left|right|space)$/.test(k)) { e.preventDefault(); e.stopPropagation(); } if (!e.repeat) this.vm.key(k, down);
  }
  pointer() {
    const c = this.canvas; let drag = null;
    const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W - W / 2, H / 2 - (e.clientY - r.top) / r.height * H]; };
    const set = e => { const [x, y] = at(e); Object.assign(this.vm.mouse, { x, y, on: Math.abs(x) <= W / 2 && Math.abs(y) <= H / 2 }); return [x, y]; };
    c.onpointerdown = e => { const [x, y] = set(e); this.vm.mouse.down = true; audio();
      if (this.project.mode === 'board') { const b = this.project.matrix ? (Math.hypot(x + 200, y - 30) < 28 ? 'A' : Math.hypot(x - 40, y - 30) < 28 ? 'B' : '') : Math.hypot(x + 74, y + 92) < 26 ? 'A' : Math.hypot(x - 74, y + 92) < 26 ? 'B' : ''; if (b) { this.press = b; this.vm.button(b); } return; }
      const s = [...this.vm.sprites].reverse().find(v => this.vm.hits(v, x, y)); if (!s) return; this.vm.click(s.id); if (this.app) this.choose(s.src); if (!this.vm.busy && (this.app || this.o.drag)) { drag = [s, x - s.x, y - s.y]; c.setPointerCapture(e.pointerId); } };
    c.onpointermove = e => { const [x, y] = set(e); if (!drag) return; const s = drag[0]; this.vm.move(s, Math.round(x - drag[1]), Math.round(y - drag[2])); s.src.x = s.x; s.src.y = s.y; this.changed(); };
    c.onpointerup = c.onpointercancel = () => { this.vm.mouse.down = false; drag = null; this.press = ''; }; c.onpointerleave = () => { this.vm.mouse.on = false; };
  }
  /* ── a project, and the sprite whose blocks are open ── */
  open(p, first) {
    if (this.vm) this.vm.stop(true); buzz(false); this.project = p; p.sprites.forEach(s => pic(s.img || 'robot')); this.passed = false;
    this.vm = new C.VM(p, { masks, colour: colourAt, sound: n => SOUND[n] ? SOUND[n]() : .3, buzz, tone: (f, len) => tone(f, 0, len, 'triangle', 0, .2), quiet: () => buzz(false), on: k => this.on(k), lit: (id, s) => { if (this.vm.slow && this.me === s.src) this.ws.highlightBlock(id); } });
    this.q('.cc-slow').setAttribute('aria-pressed', false); this.q('.cc-pad').dataset.k = '?'; this.inked = 0; this.wiped = -1; this.inject(); this.choose(p.sprites[0], true); this.cast(); this.pad(); this.ui(); if (this.o.missions) this.goal(); if (!first) this.changed();
  }
  inject() {
    const tools = (this.o.missions ? this.o.missions[this.at].tools : null) || { cats: this.project.matrix ? ['bd', 'ls', 'sn', 'co', 'op', 'va'] : this.project.mode === 'board' ? ['bd', 'co', 'op', 'va'] : ['ev', 'mo', 'lo', 'so', 'pe', 'co', 'se', 'op', 'va'] }, narrow = this.el.clientWidth < 720, sig = JSON.stringify([tools, narrow, this.project.mode, !!this.project.matrix, this.o.lang]);
    this.only = tools.only; this.narrow = narrow; if (this.ws && sig === this.sig) return; this.sig = sig; if (this.ws) { this.ws.dispose(); this.q('.cc-ws').innerHTML = ''; }
    // a page can hold two labs: a new block reads its lists (lights, sprites, variables) from the one being used
    if (!this.hears) { this.hears = true; ['pointerdown', 'keydown'].forEach(t => this.el.addEventListener(t, () => { B.now = this; }, true)); }
    B.now = this; B.define(this.o.lang);
    const cats = tools.cats, own = t => this.project.mode === 'board' ? !/^(ev|mo|lo|so|pe)$/.test(B.LIST.find(x => x[0] === t)[1]) && !/^se_/.test(t) && (this.project.matrix || !/^bd_(note|servo)$/.test(t)) : !/^bd/.test(t);
    const box = cats ? { kind: 'categoryToolbox', contents: cats.map(c => c === 'va' ? { kind: 'category', name: B.name(c), colour: B.CATS[c][0], custom: 'CC_VARS' } : { kind: 'category', name: B.name(c), colour: B.CATS[c][0], contents: B.LIST.filter(x => x[1] === c && own(x[0]) && (!tools.only || tools.only.includes(x[0]))).map(x => B.item(x[0])) }) }
      : { kind: 'flyoutToolbox', contents: this.flat(tools) };
    this.ws = Blockly.inject(this.q('.cc-ws'), { toolbox: box, renderer: 'zelos', theme: this.theme(), horizontalLayout: narrow, toolboxPosition: 'start', trashcan: !narrow, sounds: false, modalInputs: false, media: '/assets/vendor/blockly-13.4.0/media/', move: { scrollbars: true, drag: true, wheel: !!this.app }, zoom: { controls: !narrow && this.app, pinch: true, wheel: false, startScale: narrow ? .72 : this.app ? .85 : .8, maxScale: 1.6, minScale: .4 } });
    this.ws.lab = this; this.ws.registerToolboxCategoryCallback('CC_VARS', () => this.varList()); this.ws.registerButtonCallback('CC_NEW', () => this.newVar());
    if (window.WS && WS.typeInBlocks) WS.typeInBlocks();
    document.querySelectorAll('head style').forEach(e => { if (e.id === 'blockly-common-style' || /^\s*\.\w+-renderer/.test(e.textContent)) e.setAttribute('data-ml-no-theme', ''); }); // Blockly's own colours stay, in light mode too
    this.el.querySelectorAll('.blocklyToolboxCategory').forEach(e => { e.style.setProperty('--c0', e.style.borderLeftColor); });
    if (document.fonts) document.fonts.ready.then(() => { if (this.ws) this.ws.setTheme(this.theme()); });
    const L = this.L; Blockly.dialog.setPrompt((t, v, done) => ask(L, t, v || '', done)); Blockly.dialog.setConfirm((t, done) => ask(L, t, null, a => done(!!a))); Blockly.dialog.setAlert((t, done) => { this.say('info', t); if (done) done(); });
    this.ws.addChangeListener(e => { if (this.loading || e.isUiEvent) return; this.keep(); });
  }
  flat(tools) { const v = (this.project.vars || []); return tools.flatMap(t => /^va_get$/.test(t) ? v.map(x => B.item(t, { fields: { VAR: { id: x.id, name: x.name, type: '' } } })) : /^va_/.test(t) ? (v[0] ? [B.item(t, { fields: { VAR: { id: v[0].id, name: v[0].name, type: '' } } })] : []) : [B.item(t)]); }
  varList() { const v = this.ws.getVariableMap().getAllVariables(), one = t => B.item(t, { fields: { VAR: { id: v[0].getId(), name: v[0].getName(), type: '' } } }); return [{ kind: 'button', text: this.L.vmake, callbackkey: 'CC_NEW' }, ...v.map(x => B.item('va_get', { fields: { VAR: { id: x.getId(), name: x.getName(), type: '' } } })), ...(v.length ? ['va_set', 'va_change', 'va_show', 'va_hide'].filter(t => !this.only || this.only.includes(t)).map(one) : [])]; }
  newVar() { const m = this.ws.getVariableMap(); ask(this.L, this.L.vname, '', n => { if (!n) return; m.createVariable(n, ''); this.keep(); this.ws.refreshToolboxSelection(); }, n => !n ? this.L.vempty : m.getAllVariables().some(v => v.getName().toLowerCase() === n.toLowerCase()) ? this.L.vtaken : ''); }
  theme() { const c = n => getComputedStyle(this.el).getPropertyValue(n).trim(); return Blockly.Theme.defineTheme('cc-' + (document.documentElement.dataset.theme || 'dark') + (this.app ? 'a' : ''), { base: Blockly.Themes.Zelos, fontStyle: { family: '"Atkinson Hyperlegible Next","Hanken Grotesk",Helvetica,Arial,sans-serif', weight: '700', size: 12 }, componentStyles: { workspaceBackgroundColour: c('--cc-ws'), toolboxBackgroundColour: c('--cc-tb'), toolboxForegroundColour: c('--cc-tx'), flyoutBackgroundColour: c('--cc-tb'), flyoutForegroundColour: c('--cc-tx'), flyoutOpacity: 1, scrollbarColour: c('--cc-ln'), scrollbarOpacity: 1, insertionMarkerColour: c('--cc-tx'), insertionMarkerOpacity: .35 } }); }
  keep() { // what Blockly shows goes back into the project
    if (!this.me) return; const s = Blockly.serialization.workspaces.save(this.ws), old = this.project.vars || [], v = (s.variables || []).map(x => ({ id: x.id, name: x.name })); this.me.code = s.blocks ? { blocks: s.blocks } : {}; this.project.vars = v;
    const gone = old.filter(x => !v.some(y => y.id === x.id)); if (gone.length) this.project.sprites.forEach(q => { if (q !== this.me) prune(q.code, gone.map(x => x.id)); });
    v.forEach(x => { if (this.vm.vars[x.id] == null) this.vm.vars[x.id] = 0; }); if (!this.vm.busy) this.vm.read(); this.pad(); this.changed();
  }
  choose(s, load) {
    if (this.me === s && !load) return; this.me = s; this.loading = true; B.now = this; if (this.ws.isDragging && this.ws.isDragging()) this.ws.cancelCurrentGesture();
    try { Blockly.serialization.workspaces.load(Object.assign({ variables: this.project.vars || [] }, copy(s.code || {})), this.ws, { recordUndo: false }); } catch (e) { console.warn('[Cauldron] blocks could not be opened', e); }
    this.ws.clearUndo(); this.loading = false; this.home(); this.cast(); if (this.ws.getToolbox && this.ws.getToolbox()) this.ws.refreshToolboxSelection(); setTimeout(() => { this.loading = false; }, 0);
  }
  home() { const m = this.ws.getMetricsManager().getContentMetrics(true); if (this.ws.getAllBlocks(false).length) { const v = this.ws.getMetricsManager().getViewMetrics(true); this.ws.scroll((24 - m.left) * this.ws.scale, (24 - m.top) * this.ws.scale); void v; } }
  fit() { const n = this.el.clientWidth < 720; if (!this.el.clientWidth) return; if (n !== this.narrow) { this.inject(); this.choose(this.me, true); } Blockly.svgResize(this.ws); const c = this.canvas, k = Math.min(2.5, window.devicePixelRatio || 1), w = Math.round(c.clientWidth * k); if (w && c.width !== w) { c.width = w; c.height = Math.round(w * H / W); } this.draw(); }
  changed() { if (this.o.onchange) this.o.onchange(this.project); if (this.key && !this.loading) { clearTimeout(this.sv); this.sv = setTimeout(() => { try { const a = JSON.parse(localStorage.getItem(this.key) || '{}'); a.at = this.at; a.p = a.p || {}; a.p[this.at] = this.project; localStorage.setItem(this.key, JSON.stringify(a)); } catch (e) {} }, 400); } this.draw(); }
  saved() { try { const a = JSON.parse(localStorage.getItem(this.key) || 'null'); if (!a) return null; this.at = Math.min(a.at || 0, this.o.missions.length - 1); const p = a.p && a.p[this.at]; return p && p.sprites ? p : copy(this.o.missions[this.at].start); } catch (e) { return null; } }
  forget() { try { const a = JSON.parse(localStorage.getItem(this.key) || '{}'); if (a.p) delete a.p[this.at]; localStorage.setItem(this.key, JSON.stringify(a)); } catch (e) {} }
  /* ── running ── */
  start() { audio(); labs.forEach(l => { if (l !== this && l.vm.busy) l.stop(); }); Blockly.hideChaff(); this.keep(); this.passed = false; if (this.o.missions) this.say(); const s = this.vm.slow; this.vm.start(); this.vm.slow = s; this.canvas.focus({ preventScroll: true }); this.last = 0; this.loop(); this.ui(); }
  stop() { const was = this.vm.busy; this.vm.stop(); this.ws.highlightBlock(null); this.ui(); this.draw(); if (was && this.o.missions && !this.passed) this.judge(true); }
  loop() { if (this.raf || !this.seen) return; const f = t => { this.raf = 0; if (!this.seen || !this.el.isConnected) return; const dt = this.last ? Math.min(.1, (t - this.last) / 1000) : 1 / 60; this.last = t; this.vm.tick(dt); this.draw(); if (this.o.missions && !this.passed && this.vm.busy && (this.look = (this.look || 0) + dt) > 1) { this.look = 0; this.judge(false); } if (this.was !== this.vm.busy || this.wasAsk !== this.vm.asking) this.ui(); this.raf = requestAnimationFrame(f); }; this.raf = requestAnimationFrame(f); }
  on(k) { if (!this.vm || !this.o.missions || this.passed || k === 'key') return; if (k === 'end') { if (this.vm.slow) this.ws.highlightBlock(null); this.judge(true); } else if (k !== 'start' && k !== 'stop') setTimeout(() => { if (!this.passed) this.judge(false); }, 0); }
  judge(ended) {
    const m = this.o.missions[this.at], v = this.vm, p = this.project, r = { log: v.log, vm: v, project: p, ended, uses: t => C.uses(p, t), said: v.log.filter(x => x.k === 'say').map(x => x.v) }; let ok = false; try { ok = m.check(r) === true; } catch (e) { console.warn(e); }
    if (ok) { this.passed = true; const last = this.at === this.o.missions.length - 1; this.say('good', `<b>${last ? this.L.all : this.L.yes}</b> ${m.win || ''}`, last ? '' : this.L.next); tone(784, 0, .16, 'triangle'); tone(1047, .13, .26, 'triangle'); this.el.dispatchEvent(new CustomEvent('cc:mission', { bubbles: true, detail: { at: this.at, last } })); if (last && this.o.end) this.o.end(); }
    else if (ended) this.say('bad', (m.hint && m.hint(r)) || this.L.not);
  }
  goal() { const m = this.o.missions; this.q('.cc-n').textContent = m.length > 1 ? this.L.of(this.at + 1, m.length) : this.L.goal; this.q('.cc-g').innerHTML = m[this.at].goal; this.q('.cc-tip').hidden = !m[this.at].tip; this.say(); }
  say(cls, html, next) { const f = this.q('.cc-fb'); if (!f) return; f.hidden = !html; f.className = 'cc-fb ' + (cls || ''); f.innerHTML = html || ''; if (next) { const b = document.createElement('button'); b.type = 'button'; b.textContent = next; b.onclick = () => this.go(this.at + 1); f.append(' ', b); } }
  go(n) { this.keep(); this.at = n; let p = null; try { p = JSON.parse(localStorage.getItem(this.key) || '{}').p[n]; } catch (e) {} this.open(p || copy(this.o.missions[n].start)); this.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  tip() { const t = this.o.missions[this.at].tip; if (t) this.say('info', t); }
  ui() {
    const v = this.vm, a = v.asking, f = this.q('.cc-in'); this.was = v.busy; this.wasAsk = a; this.q('.cc-go').classList.toggle('on', !!v.busy); this.q('.cc-stop').disabled = !v.busy;
    if (f.hidden !== !a) { f.hidden = !a; if (a) f.querySelector('input').focus({ preventScroll: true }); }
  }
  /* Buttons for the keys that the blocks use, for screens without a keyboard. */
  pad() {
    if (this.project.matrix) return this.sensors();
    const used = new Set(); C.walk(this.project, b => { const k = b.fields && b.fields.KEY; if (k) used.add(k === 'any' ? 'space' : k); }); const p = this.q('.cc-pad'), l = [...used].filter(k => typeof k === 'string'), sig = l.join(); if (p.dataset.k === sig) return; p.dataset.k = sig; p.hidden = !l.length;
    const order = ['left', 'up', 'down', 'right', 'space']; l.sort((a, b) => (order.indexOf(a) + 9) % 9 - (order.indexOf(b) + 9) % 9); p.innerHTML = l.map(k => `<button type="button" data-k="${k}" aria-label="${B.word('key', k)}">${B.word('key', k).split(' ')[0]}</button>`).join('');
    p.querySelectorAll('button').forEach(b => { b.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); /* no click afterwards: the win message moves the buttons, and the click would land on another one */ b.onpointerdown = e => { e.preventDefault(); this.vm.key(b.dataset.k, true); b.setPointerCapture(e.pointerId); }; b.onpointerup = b.onpointercancel = () => this.vm.key(b.dataset.k, false); b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if (/^( |Enter)$/.test(e.key) && !e.repeat) { e.preventDefault(); this.vm.key(b.dataset.k, true); } }; b.onkeyup = () => this.vm.key(b.dataset.k, false); });
  }
  /* Under the board with the LED screen: the buttons that the blocks use, and a slider for every sensor. */
  sensors() {
    const L = this.L, v = this.vm, use = new Set(), p = this.q('.cc-pad'), add = { bd_light: 'light', bd_temp: 'temp', bd_sound: 'sound', bd_moist: 'moist', bd_motion: 'motion' };
    C.walk(this.project, b => { if (/^bd_(button|pressed)$/.test(b.type)) use.add(b.fields.BTN); if (b.type === 'bd_shake') use.add('shake'); if (add[b.type]) use.add(add[b.type]); }); Object.keys(this.project.sense || {}).forEach(k => use.add(k));
    const sig = [...use].sort().join(); if (p.dataset.k === sig) return; p.dataset.k = sig; p.hidden = !sig; p.classList.add('cc-sense');
    p.innerHTML = ['A', 'B', 'AB'].filter(k => use.has(k)).map(k => `<button type="button" data-b="${k}">${L.button(k === 'AB' ? 'A+B' : k)}</button>`).join('') + (use.has('shake') ? `<button type="button" data-b="shake">${L.shake}</button>` : '') + (use.has('sound') ? `<button type="button" data-clap>${L.clap}</button>` : '') +
      (use.has('motion') ? `<button type="button" data-move aria-pressed="${!!v.sense.motion}">${L.sense.motion}</button>` : '') + Object.keys(RANGE).filter(k => use.has(k)).map(k => `<label>${L.sense[k]}: <output>${v.sense[k]}</output><input type="range" data-s="${k}" min="${RANGE[k][0]}" max="${RANGE[k][1]}" value="${v.sense[k]}"></label>`).join('');
    p.querySelectorAll('button').forEach(b => { b.onclick = () => { audio(); if (b.dataset.b) { this.press = b.dataset.b; setTimeout(() => { this.press = ''; }, 250); this.vm.button(b.dataset.b); } else if ('clap' in b.dataset) { SOUND.drum(); this.vm.clap(); } else { const on = !this.vm.sense.motion; this.vm.act(['sense', 'motion', on]); b.setAttribute('aria-pressed', on); } }; });
    p.querySelectorAll('input').forEach(i => { i.oninput = () => { this.vm.sense[i.dataset.s] = +i.value; i.parentNode.querySelector('output').textContent = i.value; this.draw(); }; i.onchange = () => this.vm.act(['sense', i.dataset.s, +i.value]); });
  }
  /* ── the characters (app only) ── */
  cast() {
    const c = this.q('.cc-cast'), L = this.L, p = this.project, s = this.me; if (!c || !s) return; if (p.mode === 'board') { c.innerHTML = ''; return; }
    c.innerHTML = `<div class="cc-row"><h2>${L.cast}</h2><button type="button" data-add>${IC.plus}<span>${L.add}</span></button><button type="button" data-back>${L.back}</button></div><div class="cc-list">${p.sprites.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${x === s}"><img src="${src(x.img)}" alt=""><span>${esc(x.name)}</span></button>`).join('')}</div>
      <div class="cc-row cc-props"><label>${L.name}<input type="text" data-p="name" maxlength="16" value="${esc(s.name)}"></label><label>x<input type="number" data-p="x" value="${Math.round(s.x || 0)}"></label><label>y<input type="number" data-p="y" value="${Math.round(s.y || 0)}"></label><label>${L.size}<input type="number" data-p="size" min="10" max="400" value="${s.size || 100}"></label>${p.sprites.length > 1 ? `<button type="button" data-del>${L.del}</button>` : ''}</div>`;
    c.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => { this.keep(); this.choose(p.sprites[+b.dataset.i]); }; });
    c.querySelectorAll('[data-p]').forEach(i => { i.onchange = () => { const k = i.dataset.p; if (k === 'name') s.name = i.value.trim() || s.name; else s[k] = k === 'size' ? Math.max(10, Math.min(400, +i.value || 100)) : Math.max(-240, Math.min(240, +i.value || 0)); this.vm.stop(true); this.vm.reset(); this.cast(); this.changed(); }; });
    c.querySelector('[data-add]').onclick = () => this.gallery(L.sprites, CAST.map(x => [x[0], x[this.af ? 2 : 1], `<img src="${src(x[0])}" alt="" loading="lazy">`]), v => { this.keep(); const base = nameOf(v, this.af); let n = base, k = 2; while (p.sprites.some(x => x.name === n)) n = base + ' ' + k++; const t = { id: 's' + Date.now().toString(36), name: n, img: v, x: p.sprites.length * 70 % 300 - 100, y: 0, dir: 90, size: 100, rot: B.TOP[v] ? 'all' : 'lr', show: true, code: {} }; p.sprites.push(t); pic(v); this.vm.stop(true); this.vm.reset(); this.choose(t); this.changed(); });
    c.querySelector('[data-back]').onclick = () => this.gallery(L.backs, B.M.back.map(x => [x[0], x[this.af ? 2 : 1], `<canvas width="120" height="90" data-b="${x[0]}"></canvas>`]), v => { p.back = v; this.vm.back = v; this.changed(); });
    const d = c.querySelector('[data-del]'); if (d) d.onclick = () => ask(L, L.bin(s.name), null, y => { if (!y) return; p.sprites.splice(p.sprites.indexOf(s), 1); this.me = null; this.vm.stop(true); this.vm.reset(); this.choose(p.sprites[0], true); this.changed(); });
  }
  gallery(title, list, done) {
    const d = document.createElement('dialog'); d.className = 'cc-gal'; d.setAttribute('data-ml-no-theme', ''); d.innerHTML = `<div class="cc-row"><h2>${title}</h2><button type="button" aria-label="${this.L.close}">${IC.x}</button></div><div class="cc-all">${list.map(x => `<button type="button" data-v="${x[0]}">${x[2]}<span>${x[1]}</span></button>`).join('')}</div>`;
    d.querySelector('.cc-row button').onclick = () => d.close(); d.onclick = e => { const b = e.target.closest('[data-v]'); if (b) { d.close(); done(b.dataset.v); } else if (e.target === d) d.close(); }; d.onclose = () => d.remove(); document.body.append(d); d.querySelectorAll('canvas').forEach(c => { const g = c.getContext('2d'); g.scale(.25, .25); BACK[c.dataset.b](g); }); d.showModal();
  }
  /* ── drawing ── */
  draw() {
    const g = this.g, c = this.canvas, v = this.vm; if (!v || !c.width) return; g.setTransform(c.width / W, 0, 0, c.width / W, 0, 0); this.big = c.clientWidth && c.clientWidth < 420 ? 1.25 : 1; // letters stay readable on a phone
    if (this.project.mode === 'board') { if (this.project.matrix) this.screen(g, v); else this.board(g, v); this.monitors(g, v); return; }
    (BACK[v.back] || BACK.white)(g); tiles(g, this.project.tiles); this.ink(g, c, v);
    v.sprites.forEach(s => { if (s.show) this.sprite(g, s); });
    v.sprites.forEach(s => { if (s.show && s.say) this.bubble(g, v, s); }); this.monitors(g, v);
  }
  sprite(g, s) { const i = pic(s.img), k = C.BASE * s.size / 100, x = s.fx || {}; g.save(); g.translate(W / 2 + s.x, H / 2 - s.y); if (s.rot === 'all') g.rotate((s.dir - 90) * Math.PI / 180); else if (s.rot === 'lr' && s.dir < 0) g.scale(-1, 1); if (x.ghost) g.globalAlpha = Math.max(0, Math.min(1, 1 - x.ghost / 100)); if (i.ready) g.drawImage(x.colour % 200 || x.bright ? tint(i, x) : i, -k / 2, -k / 2, k, k); g.restore(); }
  /* What the pens and stamps left behind: kept on its own canvas, so that only the new lines are drawn. */
  ink(g, c, v) {
    if (!v.inks && !this.inked) return; const k = this.sheet || (this.sheet = document.createElement('canvas')), q = k.getContext('2d'); if (k.width !== c.width || this.wiped !== v.wipe || v.inks < this.inked) { k.width = c.width; k.height = c.height; this.wiped = v.wipe; this.inked = 0; }
    const fresh = v.ink.slice(Math.max(0, v.ink.length - (v.inks - this.inked))); q.setTransform(c.width / W, 0, 0, c.width / W, 0, 0); q.lineCap = 'round';
    for (const o of fresh) { if (o.k === 'line') { q.strokeStyle = `hsl(${o.h} 82% 45%)`; q.lineWidth = o.w; q.beginPath(); q.moveTo(W / 2 + o.x, H / 2 - o.y); q.lineTo(W / 2 + o.X, H / 2 - o.Y); q.stroke(); } else { if (!pic(o.img).ready) break; this.sprite(q, o); } this.inked++; }
    g.drawImage(k, 0, 0, W, H);
  }
  bubble(g, v, s) {
    const z = this.big; g.font = '700 ' + 16 * z + 'px "Atkinson Hyperlegible Next","Hanken Grotesk",Arial,sans-serif'; const words = String(s.say.x).split(' '), lines = ['']; words.forEach(w => { while (g.measureText(w).width > 170 * z) { let n = w.length; while (g.measureText(w.slice(0, n)).width > 166 * z) n--; if (lines[lines.length - 1]) lines.push(''); lines[lines.length - 1] = w.slice(0, n); lines.push(''); w = w.slice(n); } const t = lines[lines.length - 1]; if (t && g.measureText(t + ' ' + w).width > 170 * z) lines.push(w); else lines[lines.length - 1] = t ? t + ' ' + w : w; }); if (lines.length > 7) { lines.length = 7; lines[6] += '…'; }
    const w = Math.max(44, ...lines.map(t => g.measureText(t).width)) + 24, h = lines.length * 20 * z + 16, k = C.BASE * s.size / 200, X = W / 2 + s.x, Y = H / 2 - s.y, right = X + k * .6 + w < W - 6 || X < W / 2, x = Math.max(6, Math.min(W - w - 6, right ? X + k * .55 : X - k * .55 - w)), y = Math.max(6, Math.min(H - h - 20, Y - k * .7 - h)), tx = Math.max(x + 14, Math.min(x + w - 26, right ? x + 16 : x + w - 30));
    g.beginPath(); g.roundRect(x, y, w, h, 14); g.fillStyle = '#fff'; g.strokeStyle = '#1f2937'; g.lineWidth = 2; g.fill(); g.stroke(); g.beginPath(); g.moveTo(tx, y + h - 1); g.lineTo(right ? tx - 6 : tx + 18, y + h + 13); g.lineTo(tx + 13, y + h - 1); g.fill(); g.beginPath(); g.moveTo(tx, y + h); g.lineTo(right ? tx - 6 : tx + 18, y + h + 13); g.lineTo(tx + 13, y + h); g.stroke();
    g.fillStyle = '#111827'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; lines.forEach((t, i) => g.fillText(t, x + 12, y + 8 + 15 * z + i * 20 * z));
  }
  monitors(g, v) {
    let y = 8; const z = this.big; g.textBaseline = 'middle'; g.textAlign = 'left'; (this.project.vars || []).forEach(q => { if (v.hidden.has(q.id) || y > H - 30) return; g.font = '700 ' + 14 * z + 'px "Atkinson Hyperlegible Next","Hanken Grotesk",Arial,sans-serif'; let val = C.str(v.vars[q.id]); if (val.length > 18) val = val.slice(0, 17) + '…'; const a = g.measureText(q.name).width, b = Math.max(18, g.measureText(val).width) + 14; g.beginPath(); g.roundRect(8, y, a + b + 24, 12 + 14 * z, 7); g.fillStyle = '#f1f5f9'; g.strokeStyle = '#64748b'; g.lineWidth = 1.5; g.fill(); g.stroke(); g.fillStyle = '#111827'; g.fillText(q.name, 16, y + 7 + 7 * z); g.beginPath(); g.roundRect(a + 24, y + 4, b, 4 + 14 * z, 5); g.fillStyle = B.CATS.va[0]; g.fill(); g.fillStyle = '#fff'; g.fillText(val, a + 31, y + 7 + 7 * z); y += 17 + 14 * z; }); g.textBaseline = 'alphabetic';
  }
  /* The microcontroller with a screen of 5 × 5 LEDs. At the right: the lights and the servo motor that are joined to it. */
  screen(g, v) {
    const p = this.project, L = this.L, leds = p.leds || [], lum = Object.keys(p.sense || {}).includes('light') ? Math.min(1, .35 + v.sense.light / 230) : 1, mix = (a, b) => a.map((q, i) => Math.round(b[i] + (q - b[i]) * lum)), x0 = leds.length || p.servo || p.buzzer ? 0 : 80;
    g.fillStyle = `rgb(${mix([217, 199, 163], [40, 44, 66])})`; g.fillRect(0, 0, W, H); g.save(); g.translate(x0, v.hold.shake ? 2 : 0);
    g.fillStyle = '#161b2c'; g.beginPath(); g.roundRect(12, 40, 296, 246, 26); g.fill(); g.fillStyle = '#e4b84a'; const pins = ['0', '1', '2', '3V', 'GND'], px = i => 46 + i * 57; pins.forEach((q, i) => { g.beginPath(); g.roundRect(px(i) - 19, 246, 38, 40, 4); g.fill(); g.fillStyle = '#161b2c'; g.beginPath(); g.arc(px(i), 262, 8, 0, 7); g.fill(); g.fillStyle = '#e4b84a'; });
    g.textAlign = 'center'; g.fillStyle = '#161b2c'; g.font = '700 13px Arial,sans-serif'; pins.forEach((q, i) => g.fillText(q, px(i), 283));
    for (let i = 0; i < 25; i++) { const x = 92 + (i % 5) * 34, y = 78 + (i / 5 | 0) * 33, on = v.screen[i] === '1'; if (on) { g.fillStyle = '#ff3b3044'; g.beginPath(); g.arc(x, y, 17, 0, 7); g.fill(); } g.fillStyle = on ? '#ff4a3d' : '#3a2a35'; g.beginPath(); g.roundRect(x - 7, y - 11, 14, 22, 4); g.fill(); if (on) { g.fillStyle = '#ffd9d2'; g.beginPath(); g.roundRect(x - 3, y - 7, 6, 14, 3); g.fill(); } }
    g.restore(); [['A', 40], ['B', 280]].forEach(([b, x]) => { x += x0; g.fillStyle = '#9aa5b5'; g.beginPath(); g.roundRect(x - 21, 129, 42, 42, 7); g.fill(); g.fillStyle = this.press === b || this.press === 'AB' ? '#ffd23f' : '#f1f5f9'; g.beginPath(); g.arc(x, 150, 15, 0, 7); g.fill(); g.fillStyle = '#111827'; g.font = '800 17px Arial,sans-serif'; g.fillText(b, x, 156); });
    const n = leds.length, lx = i => 394 + (n === 1 ? 0 : (i - (n - 1) / 2) * (n > 2 ? 46 : 60)); leds.forEach(([pin, col], i) => { const x = lx(i), y = 74, on = !!v.pins[pin], w = { red: '#d23c32', yellow: '#c99a10', green: '#2c9447', blue: '#2f6fe0', white: '#6b7280' }[col], a = px(+pin); P(g, w, `M${a} 286C${a} ${322 + i * 9} ${x - 5} ${330 + i * 9} ${x - 5} ${y + 16}`, 4); P(g, '#111827', `M${px(4)} 286C${px(4)} 312 ${x + 5} 300 ${x + 5} ${y + 16}`, 3); P(g, '#c9a36b', `M${x - 5} ${y + 34}V${y + 54}`, 9);
      if (on) { const r = g.createRadialGradient(x, y, 4, x, y, 44); r.addColorStop(0, LIT[col]); r.addColorStop(.35, LIT[col] + '99'); r.addColorStop(1, LIT[col] + '00'); g.fillStyle = r; g.beginPath(); g.arc(x, y, 44, 0, 7); g.fill(); } g.fillStyle = on ? LIT[col] : DIM[col]; g.beginPath(); g.moveTo(x - 15, y + 17); g.lineTo(x - 15, y); g.arc(x, y, 15, Math.PI, 0); g.lineTo(x + 15, y + 17); g.closePath(); g.fill(); g.strokeStyle = on ? '#fff' : '#ffffff55'; g.lineWidth = 2; g.stroke(); });
    if (p.servo) { // a servo motor: its arm goes from 0 degrees (right) to 180 (left)
      const pin = 0, x = 394, y = n ? 226 : 176; this.arm = this.arm == null ? v.servo : this.arm + Math.max(-9, Math.min(9, v.servo - this.arm)); P(g, '#c97a12', `M${px(pin)} 286C${px(pin)} 330 ${x - 14} 330 ${x - 14} ${y + 30}`, 4); P(g, '#b3262e', `M${px(3)} 286C${px(3)} 318 ${x} 322 ${x} ${y + 30}`, 4); P(g, '#5b3a22', `M${px(4)} 286C${px(4)} 306 ${x + 14} 312 ${x + 14} ${y + 30}`, 4);
      g.fillStyle = '#2a63cf'; g.beginPath(); g.roundRect(x - 34, y - 18, 68, 52, 6); g.fill(); P(g, '#7fa6ee', `M${x - 46} ${y + 4}H${x + 46}`, 8); g.strokeStyle = '#33415566'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 58, Math.PI, 0); g.stroke(); const r = this.arm * Math.PI / 180; P(g, '#fff', `M${x} ${y}L${x + 54 * Math.cos(r)} ${y - 54 * Math.sin(r)}`, 13); P(g, '#1f2937', ring(x, y, 7)); g.fillStyle = '#fff'; g.font = '800 18px Arial,sans-serif'; g.fillText(v.servo + '°', x, y + 27); }
    if (v.busy) P(g, '#5ee07c', ring(x0 + 160, 30, 5));
  }
  board(g, v) {
    const p = this.project, L = this.L, leds = p.leds || [], n = leds.length + (p.rgb ? 1 : 0) + (p.buzzer ? 1 : 0), gap = Math.min(92, 372 / Math.max(1, n)), x0 = 240 - gap * (n - 1) / 2, T = p.look === 'traffic', spots = [];
    P(g, '#d9c7a3', ALL); P(g, '#cbb78f', 'M0 90H480M0 200H480M0 300H480', 2); g.textAlign = 'center';
    // the breadboard, with its row of holes for GND
    g.fillStyle = '#f8f5ec'; g.beginPath(); g.roundRect(28, 18, 424, 158, 10); g.fill(); let h = ''; for (let x = 44; x < 444; x += 13) for (const y of [100, 112, 124, 136, 158, 168]) h += ring(x, y, 1.7); P(g, '#b9b2a0', h); P(g, '#3b6fd1', 'M40 149H440', 2);
    // the board: a chip, two buttons, a cable and its pins
    P(g, '#4b5563', 'M240 352V338', 16); g.fillStyle = '#0e5a50'; g.beginPath(); g.roundRect(120, 214, 240, 128, 14); g.fill(); g.fillStyle = '#e4b84a'; const pins = [...leds.map(l => l[0]), ...(p.rgb ? ['R'] : []), ...(p.buzzer ? [p.buzzer === true ? '8' : p.buzzer] : []), 'GND'], px = i => 240 - (pins.length - 1) * 17 + i * 34; pins.forEach((q, i) => { g.fillRect(px(i) - 11, 214, 22, 15); }); g.fillStyle = '#f4f7f6'; pins.forEach((q, i) => { g.font = `700 ${q === 'GND' ? 13 : 16}px Arial,sans-serif`; g.fillText(q, px(i), 245); });
    g.fillStyle = '#161b22'; g.fillRect(208, 252, 64, 50); g.fillStyle = '#7d8794'; for (let i = 0; i < 6; i++) { g.fillRect(200, 256 + i * 8, 8, 3); g.fillRect(272, 256 + i * 8, 8, 3); } g.fillStyle = v.busy ? '#5ee07c' : '#2c4a45'; g.beginPath(); g.arc(240, 318, 5, 0, 7); g.fill();
    [['A', 166], ['B', 314]].forEach(([b, x]) => { g.fillStyle = '#0a3f38'; g.beginPath(); g.arc(x, 272, 21, 0, 7); g.fill(); g.fillStyle = this.press === b ? '#94a3b8' : '#f1f5f9'; g.beginPath(); g.arc(x, 272, 15, 0, 7); g.fill(); g.fillStyle = '#111827'; g.font = '800 16px Arial,sans-serif'; g.fillText(b, x, 278); });
    if (T) { g.fillStyle = '#232831'; g.beginPath(); g.roundRect(x0 - 34, 22, gap * (leds.length - 1) + 68, 66, 14); g.fill(); }
    const wire = (i, x, y, col) => { const a = px(i); P(g, col, `M${a} 218C${a} ${196 - i * 3} ${x} ${204 - i * 3} ${x} ${y}`, 4); };
    const led = (x, col, on) => { const y = 52; P(g, '#8b929c', `M${x - 5} ${y + 16}V112M${x + 5} ${y + 16}V158`, 2.5); if (on) { const r = g.createRadialGradient(x, y, 4, x, y, 46); r.addColorStop(0, LIT[col]); r.addColorStop(.35, LIT[col] + '99'); r.addColorStop(1, LIT[col] + '00'); g.fillStyle = r; g.beginPath(); g.arc(x, y, 46, 0, 7); g.fill(); } g.fillStyle = on ? LIT[col] : DIM[col]; g.beginPath(); g.moveTo(x - 15, y + 17); g.lineTo(x - 15, y); g.arc(x, y, 15, Math.PI, 0); g.lineTo(x + 15, y + 17); g.closePath(); g.fill(); g.strokeStyle = on ? '#fff' : '#ffffff55'; g.lineWidth = 2; g.stroke(); };
    let i = 0; leds.forEach(([pin, col]) => { const x = x0 + i * gap; wire(i, x - 5, 126, { red: '#d23c32', yellow: '#c99a10', green: '#2c9447', blue: '#2f6fe0', white: '#6b7280' }[col]); P(g, '#c9a36b', `M${x - 5} 110V128`, 9); P(g, '#a3432f', `M${x - 9} 115h8M${x - 9} 121h8`, 2); led(x, col, !!v.pins[pin]); spots.push(x); i++; });
    if (p.rgb) { const x = x0 + i * gap; wire(i, x - 5, 126, '#8b5cf6'); led(x, v.rgb, v.rgb !== 'off'); i++; }
    if (p.buzzer) { const x = x0 + i * gap; wire(i, x - 5, 112, '#111827'); P(g, '#8b929c', `M${x + 5} 70V158`, 2.5); P(g, '#1f2430', ring(x, 54, 22)); P(g, '#5b6475', ring(x, 54, 6)); if (v.buzz) P(g, '#b04a00', `M${x + 28} 40q9 14 0 28M${x + 37} 33q14 21 0 42M${x - 28} 40q-9 14 0 28M${x - 37} 33q-14 21 0 42`, 3.5); i++; }
    P(g, '#3b6fd1', `M${px(pins.length - 1)} 218C${px(pins.length - 1)} 190 436 214 436 162`, 4);
  }
  /* ── for the app ── */
  setLang(l) { this.keep(); this.o.lang = l; this.L = LANG[l]; this.af = l === 'af'; const p = this.project, me = this.me; this.vm.stop(true); this.ws.dispose(); this.ws = null; this.sig = ''; this.page(); this.open(p, true); this.choose(me, true); this.fit(); }
}
function prune(code, ids) { // a variable was deleted: the blocks that used it go too
  const bad = b => b.fields && b.fields.VAR && ids.includes(b.fields.VAR.id), go = b => { while (b && bad(b)) b = b.next && b.next.block; if (!b) return undefined; Object.values(b.inputs || {}).forEach(i => { if (i.block) { i.block = go(i.block); if (!i.block) delete i.block; } }); if (b.next) { const n = go(b.next.block); if (n) b.next.block = n; else delete b.next; } return b; };
  if (code && code.blocks) code.blocks.blocks = code.blocks.blocks.map(b => { const p = [b.x, b.y], r = go(b); if (r) [r.x, r.y] = p; return r; }).filter(Boolean);
}
function blank(mode, af) { return mode === 'screen' ? { v: 1, mode: 'board', matrix: true, servo: true, sense: { light: 150, temp: 22, sound: 20 }, vars: [], leds: [['1', 'red'], ['2', 'green']], sprites: [{ id: 'board', name: LANG[af ? 'af' : 'en'].board, code: C.code([['bd_start']]) }] } : mode === 'board' ? { v: 1, mode: 'board', vars: [], leds: [['0', 'red'], ['1', 'yellow'], ['2', 'green']], rgb: true, buzzer: '8', sprites: [{ id: 'board', name: LANG[af ? 'af' : 'en'].board, code: C.code([['bd_start']]) }] } : { v: 1, mode: 'stage', back: 'veld', vars: [], sprites: [{ id: 's1', name: 'Meerkat', img: 'meerkat', x: 0, y: -40, dir: 90, size: 120, rot: 'lr', show: true, code: C.code([['ev_flag']]) }] }; }
new MutationObserver(() => labs.forEach(l => { if (l.ws) l.ws.setTheme(l.theme()); })).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
/* In a lesson the box is drawn the first time it is on screen: Blockly can't measure itself in a closed tab. */
function mount(box, o) {
  const el = typeof box === 'string' ? document.getElementById(box) : box; if (!el) return null; o.lang = o.lang || (/^af/.test(document.documentElement.lang) ? 'af' : 'en'); if (o.app) return new Lab(el, o);
  el.classList.add('cc-lab', 'cc-wait'); const h = {}, go = new ResizeObserver(() => { if (!el.clientWidth || h.lab) return; go.disconnect(); el.classList.remove('cc-wait'); h.lab = new Lab(el, o); }); go.observe(el); return h;
}
window.Cauldron = { mount, blank, CAST, nameOf, LANG, labs, ask, code: C.code, vars: C.vars };
})();
