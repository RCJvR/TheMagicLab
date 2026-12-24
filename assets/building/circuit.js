/* The Magic Lab — the room beside the Grade 8 lesson on electric circuits. It has its own room, in place of the usual one with an exhibit:
   the lamp, switch and meters are the lesson's own circuit, V = I × R with R = 3 Ω. Loads after lesson.js. */
(function () {
'use strict';
const R = MLRooms, ST = R.sticker;

/* ── The words ── */
const SAY = {
  en: { open: 'The switch is open. There is a gap in the path, so no current flows.', part: [
    () => 'The switch is closed and the path is complete, so current flows and the lamp shines. Tap the switch.',
    (V, I) => `The voltmeter reads ${V} V and the ammeter reads ${I} A. The lamp has a resistance of 3 Ω.`,
    (V, I) => `${V} V ÷ 3 Ω = ${I} A. Slide the voltage up: more current flows and the lamp gets brighter.`,
    () => 'The board shows this room’s circuit in symbols: battery, switch, ammeter and lamp.',
    () => 'Tap a bulb to unscrew it. In series they all go out. In parallel the others stay on.'],
    explore: 'The computer is on. Build and test your own circuits.', practice: 'Answer all the questions and this room stays lit in the building.', done: 'The whole room is on, and it stays on.', workbook: 'The desk lamp is on. Write in your exercise book.',
    sw: 'Room switch', win: 'See another time of day', bulb: ['Series bulb', 'Parallel bulb'], ser: 'Series', par: 'Parallel' },
  af: { open: 'Die skakelaar is oop. Daar is ’n gaping in die pad, dus vloei geen stroom nie.', part: [
    () => 'Die skakelaar is toe en die pad is volledig, dus vloei stroom en die lamp skyn. Tik op die skakelaar.',
    (V, I) => `Die voltmeter lees ${V} V en die ammeter lees ${I} A. Die lamp het ’n weerstand van 3 Ω.`,
    (V, I) => `${V} V ÷ 3 Ω = ${I} A. Skuif die spanning op: meer stroom vloei en die lamp skyn helderder.`,
    () => 'Die bord wys hierdie kamer se stroombaan in simbole: battery, skakelaar, ammeter en lamp.',
    () => 'Tik op ’n gloeilamp om dit los te draai. In serie gaan almal dood. In parallel bly die ander aan.'],
    explore: 'Die rekenaar is aan. Bou en toets jou eie stroombane.', practice: 'Beantwoord al die vrae en hierdie kamer bly verlig in die gebou.', done: 'Die hele kamer is aan, en dit bly aan.', workbook: 'Die lessenaarlamp is aan. Skryf in jou oefeningboek.',
    sw: 'Kamerskakelaar', win: 'Sien ’n ander tyd van die dag', bulb: ['Seriegloeilamp', 'Parallelle gloeilamp'], ser: 'Serie', par: 'Parallel' }
};

/* ── The room ── */
const bulb = (kind, i, x, y) => `<g class="bu" data-k="${kind}" data-i="${i}" role="button" tabindex="0" transform="translate(${x},${y})"><rect x="-20" y="-16" width="40" height="50" fill="transparent"/><rect x="-6" y="-8" width="12" height="11" fill="#6d7480"/><circle class="gl" cy="14" r="13"/><path d="M-5 14L0 8L5 14" fill="none" stroke="#5b4a1c" stroke-width="2"/></g>`;
const DOWN = 'M268 396V350H290V344', UP = 'M290 268V26H330V112', BACK = 'M344 112V40H384V388H316V396';
function svg(w) {
  return `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
<defs><clipPath id="rm-w"><rect x="40" y="62" width="164" height="180"/></clipPath><linearGradient id="rm-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset=".55"/><stop offset="1"/></linearGradient></defs>
<rect class="wall" x="-400" y="-500" width="1400" height="1100"/><path class="trim" d="M-400 0H1000V14H-400Z"/>
<g class="win" role="button" tabindex="0" aria-label="${w.win}"><rect class="wood" x="28" y="50" width="188" height="204"/><g clip-path="url(#rm-w)"><rect x="40" y="62" width="164" height="180" fill="url(#rm-s)"/><g class="sky"></g>
<path class="hill" d="M40 214L72 190H118L136 206L170 196L204 212V242H40Z"/><g class="town"><path d="M52 242V222H74V242M84 242V214H100V242M112 242V226H142V242M154 242V218H176V242"/><g class="tw"><path d="M58 228h5v5h-5zM89 220h5v5h-5zM118 231h5v5h-5zM130 231h5v5h-5zM161 224h5v5h-5z"/></g></g></g><path class="bar" d="M122 62V242M40 150H204"/><rect class="wood" x="20" y="246" width="204" height="14"/><image class="vis" x="146" y="172" width="76" height="80"/></g>
<g class="clock"><circle cx="250" cy="96" r="25"/><path class="hh"/><path class="mh"/></g>
<path class="cone" d="M300 150H372L520 440H152Z"/>
<g class="board"><rect class="wood" x="24" y="276" width="212" height="108"/><rect x="32" y="284" width="196" height="92" fill="#173a2c"/><g class="chalk"><path pathLength="1" d="M64 330V302H104M134 302H196V318M196 342V360H140M116 360H64V342"/><path pathLength="1" d="M50 330H78M57 342H71"/><path class="sw" pathLength="1" d="M104 302H134"/><path pathLength="1" d="M208 330A12 12 0 1 1 184 330A12 12 0 1 1 208 330M188 322L204 338M204 322L188 338"/><path pathLength="1" d="M140 360A12 12 0 1 1 116 360A12 12 0 1 1 140 360"/><text x="128" y="365.500">A</text></g></g>
<g class="wire"><path d="${DOWN}"/><path d="${UP}"/><path d="${BACK}"/></g><g class="flow"><path d="${DOWN}"/><path d="${UP}"/><path d="${BACK}"/></g>
<g class="lamp"><path class="shade" d="M314 112H358L374 152H298Z"/><circle class="gl" cx="336" cy="157" r="16"/></g>
<g class="meters"><rect class="box" x="414" y="50" width="162" height="98" rx="8"/>${[[456, 'V'], [534, 'A']].map(([x, u], i) => `<g transform="translate(${x},94)"><circle class="face" r="32"/>${[0, 1, 2, 3, 4].map(k => `<path d="M0 -29V-22" transform="rotate(${-60 + k * 30})" stroke="#14202c" stroke-width="2.500"/>`).join('')}<path class="nd n${i}" d="M0 5V-25"/><text class="un" y="21">${u}</text></g>`).join('')}<text class="rd r0" x="456" y="143"></text><text class="rd r1" x="534" y="143"></text></g>
<g class="strs"><g class="wire thin"><path d="M412 196H572V230M412 196V230H572"/><path d="M412 268H556M412 320H556M452 268V276M504 268V276M556 268V276M452 306V320M504 306V320M556 306V320"/></g><text x="414" y="186">${w.ser}</text><text x="414" y="259">${w.par}</text>${[452, 500, 548].map((x, i) => bulb(0, i, x, 200)).join('')}${[452, 504, 556].map((x, i) => bulb(1, i, x, 278)).join('')}</g>
<g class="switch" role="button" tabindex="0" aria-label="${w.sw}"><rect x="256" y="256" width="70" height="100" fill="transparent"/><rect class="plate" x="262" y="264" width="56" height="84" rx="8"/><rect x="276" y="282" width="28" height="48" rx="4" fill="#26313d"/><rect class="knob" x="279" width="22" height="22" rx="3"/></g>
<path class="bench" d="M-400 440H1000V458H-400Z"/><path class="under" d="M-400 458H1000V1400H-400Z"/><path class="seam" d="M40 476H190V584H40ZM206 476H394V584H206ZM410 476H560V584H410ZM102 494H128M286 494H314M472 494H498"/>
<g class="supply"><rect class="box" x="250" y="396" width="84" height="44" rx="5"/><rect class="scr" x="257" y="403" width="46" height="28" rx="2"/><text class="vv" x="280" y="424"></text><circle cx="319" cy="418" r="8.500" fill="#d8dee6"/><path class="dial" d="M0 0V-7" transform="translate(319,418)"/></g>
<g class="desk"><path class="dcone" d="M86 402L110 390L214 440H92Z"/><path d="M36 440H78V433H36ZM57 434L48 406L88 388" class="arm"/><path class="shade2" d="M78 392L104 374L116 390L90 408Z"/><path class="book" d="M112 440Q134 424 158 436Q182 424 206 440Z"/><path d="M158 436V440" stroke="#6b7280" stroke-width="2"/></g>
<g class="pc"><rect class="box" x="394" y="346" width="104" height="74" rx="5"/><rect class="scr" x="401" y="353" width="90" height="58"/><path class="box" d="M436 420H456L462 440H430Z"/><g class="pic"><path d="M416 392V368H476V392H456M436 392H416" fill="none" stroke="#111" stroke-width="3"/><path d="M438 384V400M446 388V396" stroke="#111" stroke-width="3"/><circle cx="446" cy="368" r="8" fill="#ffd45c" stroke="#111" stroke-width="3"/></g></g>
<g class="radio"><image href="${ST('radio')}" x="506" y="356" width="88" height="88"/><g class="wave"><path d="M534 348Q548 336 562 348"/><path d="M526 337Q548 318 570 337"/></g></g></svg>`;
}

let box = null, el, w, info, closed = true, out = [new Set(), new Set()], when = 0, V = 6, timer, drawn = '';
const q = s => el.querySelector(s), press = (n, f) => { n.onclick = f; n.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(e); } }; };

/* Tapping the window steps through sunrise, midday, sunset and night, then back to the real time. */
function sky() {
  const s = R.sky(when, 40, 62, 164, 180);
  el.querySelectorAll('#rm-s stop').forEach((x, i) => x.setAttribute('stop-color', s.colours[i])); q('.sky').innerHTML = s.svg;
  const m = s.m, hand = (a, r) => `M250 96L${(250 + Math.sin(a) * r).toFixed(1)} ${(96 - Math.cos(a) * r).toFixed(1)}`;
  q('.hh').setAttribute('d', hand(m / 720 * 2 * Math.PI, 12)); q('.mh').setAttribute('d', hand(m % 60 / 60 * 2 * Math.PI, 18));
  q('.vis').setAttribute('href', ST(s.visitor)); box.style.setProperty('--day', s.day.toFixed(2));
}
function fit() { // which slice of the room fits this space
  const r = Math.max(1, el.clientWidth) / Math.max(1, el.clientHeight); const h = 600 / r;
  q('svg').setAttribute('viewBox', h < 450 ? `${300 - 205 * r} 42 ${410 * r} 410` : `0 ${Math.min(0, (640 - h) / 2)} 600 ${h}`); // wide and low: from the lamp to the bench; tall: more wall and more cupboard
}
function build(host, lang) {
  el = host; w = SAY[lang]; el.innerHTML = `<div class="rm">${svg(w)}</div>`; box = q('.rm');
  press(q('.switch'), () => { closed = !closed; info.repaint(); });
  press(q('.win'), () => { when = (when + 1) % 5; sky(); });
  el.querySelectorAll('.bu').forEach(b => press(b, () => { const s = out[+b.dataset.k], i = +b.dataset.i; s.has(i) ? s.delete(i) : s.add(i); info.repaint(); }));
  new ResizeObserver(fit).observe(el); fit(); sky(); clearInterval(timer); timer = setInterval(() => when || sky(), 30000);
}
const THINGS = ['lamp', 'meters', 'supply', 'board', 'strs', 'pc', 'radio', 'desk'];
window.MLRoom = {
  slider: { steps: 3, label: ['Change the voltage', 'Verander die spanning'] }, start: () => (V - 3) / 9,
  paint(host, o, done, visit) {
    info = o; if (el !== host) build(host, o.lang);
    V = 3 + 3 * Math.round(o.value * 3); const I = V / 3, seen = visit, e = { done };
    const on = i => (closed || i === 3) && (e.done || seen.has(i)); // chalk needs no current
    const key = [V, closed, o.part, [...seen].join(), e.done, [...out[0]].join(), [...out[1]].join()].join('|');
    if (key !== drawn) {
      drawn = key;
      THINGS.forEach((t, i) => q('.' + t).classList.toggle('on', on(i)));
      box.classList.toggle('open', !closed); box.classList.toggle('all', !!e.done);
      const s = box.style; s.setProperty('--b', on(0) ? (.25 + I / 4 * .75).toFixed(2) : 0); s.setProperty('--i', closed ? (2.6 / I).toFixed(2) + 's' : '0s'); s.setProperty('--l', closed ? ((on(0) ? .22 + I * .06 : 0) + THINGS.filter((_, i) => i && on(i)).length * .055).toFixed(2) : 0);
      q('.n0').style.transform = `rotate(${on(1) ? -60 + V * 10 : -60}deg)`; q('.n1').style.transform = `rotate(${on(1) ? -60 + I * 30 : -60}deg)`;
      q('.r0').textContent = on(1) ? V + ' V' : ''; q('.r1').textContent = on(1) ? I + ' A' : ''; q('.vv').textContent = on(2) ? V + ' V' : ''; q('.dial').style.rotate = (V * 20 - 150) + 'deg';
      q('.switch').setAttribute('aria-pressed', closed); q('.knob').setAttribute('y', closed ? 285 : 305);
      el.querySelectorAll('.bu').forEach(b => { const k = +b.dataset.k, i = +b.dataset.i, gone = out[k].has(i), lit = on(4) && !gone && (k || !out[0].size); b.classList.toggle('gone', gone); b.style.setProperty('--g', lit ? (k ? .3 + V / 12 * .7 : .1 + V / 12 * .28).toFixed(2) : 0); b.setAttribute('aria-label', w.bulb[k] + ' ' + (i + 1)); b.setAttribute('aria-pressed', !gone); });
    }
    if (/practice/.test(o.id)) return done ? w.done : w.practice;
    if (!closed) return w.open;
    return /explore|simulate/.test(o.id) ? w.explore : /workbook/.test(o.id) ? w.workbook : (w.part[o.part] || w.part[0])(V, I);
  }
};
})();
