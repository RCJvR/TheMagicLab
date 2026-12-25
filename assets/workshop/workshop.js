/* The Magic Lab — the look of the workshop tools (3D Design, 3D Models, Circuit Simulator, Robot Realm, SPIKE Spellcaster) and of the
   planning and revision tools (Time Turner, Exam Enchanter, Memory Mirror, Test Tome, The Arena: study.css).
   Put <script src="/assets/workshop/workshop.js" data-tool="robot"> in the head, before the body, so the page is drawn once in the right look.
   The look follows the learner's own grade (my-grade.js): album for Grades 4–6, a room for 7–9, a poster for 10–12. With no grade chosen,
   each tool takes the look of the grades it was made for. data-look="poster" holds a page to one look (the Arena's class screen). Only the look lives here: nothing in this file touches a learner's work. */
(function () {
'use strict';
const root = document.documentElement, tool = document.currentScript.dataset.tool, fixed = document.currentScript.dataset.look;
const MADE_FOR = { planner: 'room', exams: 'poster', cards: 'poster', tests: 'poster', arena: 'room', teacher: 'poster', learner: 'poster', cad: 'poster', shapes: 'poster', door: 'poster', circuits: 'room', robot: 'room', spike: 'room' };
const FONT = { poster: 'Big+Shoulders:wght@800;900&family=Figtree:wght@400;500;700', room: 'Lilita+One&family=Atkinson+Hyperlegible+Next:wght@400;500;700', album: 'Chelsea+Market&family=Hanken+Grotesk:wght@400;500;700' };
let look, spaces = [], made = MADE_FOR[tool];
const lookOf = g => g < 7 ? 'album' : g < 10 ? 'room' : 'poster';

function grade() { try { const g = parseInt(localStorage.getItem('ml-grade'), 10); return g >= 4 && g <= 12 ? g : 0; } catch (e) { return 0; } }
function css(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }

function dress() {
  const g = grade(), want = fixed || (g ? lookOf(g) : made);
  if (want === look) return;
  root.classList.remove('ws-' + look); look = want; root.classList.add('ws', 'ws-' + look, 'ws-' + tool);
  if (!document.getElementById('ws-font-' + look)) {
    const l = document.createElement('link'); l.id = 'ws-font-' + look; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + FONT[look] + '&display=swap'; document.head.appendChild(l);
  }
  if (document.body) { sky(); paint(); }
}

/* The sky of this hour behind the top line. Room look only. */
function sky() {
  const h = document.querySelector('[data-ml-bar]'); if (!h) return;
  let s = document.getElementById('sky');
  if (look !== 'room') { if (s) s.remove(); return; }
  const R = window.MLRooms;
  if (!R) {
    if (!document.getElementById('ws-rooms')) { const d = document.createElement('script'); d.id = 'ws-rooms'; d.src = '/assets/building/data.js'; d.onload = sky; document.head.appendChild(d); }
    return;
  }
  if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.id = 'sky'; s.setAttribute('aria-hidden', 'true'); s.setAttribute('data-ml-no-theme', ''); h.prepend(s); }
  const k = R.sky(0, 0, 0, h.clientWidth, h.clientHeight), c = k.colours;
  const lum = x => [1, 3, 5].reduce((a, i, j) => a + [.2126, .7152, .0722][j] * Math.pow(parseInt(x.slice(i, i + 2), 16) / 255, 2.2), 0), ls = c.slice(0, 2).map(lum);
  // dark or white letters, whichever is easier to read on this sky
  const ink = Math.min(...ls.map(l => (l + .05) / .055)) > Math.min(...ls.map(l => 1.05 / (l + .05))) ? '#101116' : '#fff';
  // in a style element of its own, because theme.js would recolour these on the html element in light mode
  let v = document.getElementById('ws-sky'); if (!v) { v = document.createElement('style'); v.id = 'ws-sky'; v.setAttribute('data-ml-no-theme', ''); document.head.appendChild(v); }
  v.textContent = 'html{' + c.map((x, i) => '--s' + (i + 1) + ':' + x).join(';') + ';--ink:' + ink + '}';
  s.innerHTML = k.svg.replace(/scale\([\d.]+\)/g, 'scale(1.5)').replace(/r="(\d\d[\d.]*)"/g, 'r="22"').replace(/(<g transform="translate\([^)]*\))"/, '$1 scale(.4)"');
}

/* The ground behind the blocks follows the look; the blocks keep their own colours. */
function paint() {
  spaces.forEach(w => {
    const t = css('--tile'), x = css('--tx');
    w.setTheme(Blockly.Theme.defineTheme('ws-' + look + '-' + (root.dataset.theme || 'dark'), { base: Blockly.Themes.Zelos, componentStyles: {
      workspaceBackgroundColour: css('--ed'), toolboxBackgroundColour: t, toolboxForegroundColour: x, flyoutBackgroundColour: t, flyoutForegroundColour: x, flyoutOpacity: 1,
      scrollbarColour: css('--btn-h'), scrollbarOpacity: 1, insertionMarkerColour: css('--tx'), insertionMarkerOpacity: .4, cursorColour: css('--tx') } }));
    Blockly.svgResize(w);
  });
  // Blockly's own style sheets stay as Blockly wrote them, in light mode too
  if (spaces.length) document.querySelectorAll('head style').forEach(e => { if (e.id === 'blockly-common-style' || /^\s*\.\w+-renderer/.test(e.textContent)) e.setAttribute('data-ml-no-theme', ''); });
}

window.WS = {
  // a deck or a test is made for one grade: with no grade chosen by the learner, the page takes that grade's look
  madeFor(g) { made = g ? lookOf(g) : MADE_FOR[tool]; dress(); },
  blockly(w) { spaces.push(w); paint(); if (document.fonts) document.fonts.ready.then(paint); },
  lit(on) { root.classList.toggle('ws-lit', !!on); } // the lamp in the room is on while something runs
};
dress();
document.addEventListener('ml-grade', dress);
new MutationObserver(() => paint()).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
document.addEventListener('DOMContentLoaded', () => { sky(); setTimeout(sky, 600); addEventListener('resize', sky); setInterval(sky, 60000); });
})();
