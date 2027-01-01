// ═══════════════════════════════════════════════════════════════
// Symbol keys: a row of maths and science symbols under an answer box
// (√ x² ⁿ π × ÷ ≤ θ → …), so that a learner can type any answer on a
// phone, tablet or computer. The keys put ordinary characters in the
// box, in the written form that math-magician/answer-check.js reads.
//
// Which keys show depends on the subject and the grade, never on the
// question, so that they give nothing away.
//   · Math Magician: every answer box, grade from the address (/gr10/).
//   · Science Sage: the workbook answer boxes.
//   · Anywhere else: put data-symbols="maths 10" or "science 11" on the
//     box or on something around it.
// Where there is one question at a time the keys show at once; on a page
// with many boxes they appear under a box when it is opened.
// ═══════════════════════════════════════════════════════════════
(function () {
  'use strict';
  if (window.MLSymbolKeys) return;

  const AT_ONCE = '.answer-input, .ex-in';
  const ON_FOCUS = '.wb-area, [data-symbols] textarea, [data-symbols] input[type=text]';
  const ROW = '.input-row, .ex-row, .tt-wordrow, .tt-prose';

  const UP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '−': '⁻', '(': '⁽', ')': '⁾', '/': 'ᐟ', n: 'ⁿ', x: 'ˣ', k: 'ᵏ', a: 'ᵃ', b: 'ᵇ', m: 'ᵐ', p: 'ᵖ', t: 'ᵗ', y: 'ʸ' };
  const DOWN = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '+': '₊', '-': '₋', '−': '₋', '(': '₍', ')': '₎', n: 'ₙ', x: 'ₓ', k: 'ₖ', a: 'ₐ', m: 'ₘ', p: 'ₚ', t: 'ₜ', i: 'ᵢ' };

  // what is typed → [name in English, name in Afrikaans, label if it differs]
  const KEYS = {
    '/': ['fraction line', 'breuklyn', '<span class="mlk-frac"><i>a</i><i>b</i></span>'],
    '√': ['square root', 'vierkantswortel'], '∛': ['cube root', 'derdemagswortel'],
    '²': ['squared', 'kwadraat', 'x<sup>2</sup>'], '³': ['cubed', 'tot die mag 3', 'x<sup>3</sup>'],
    up: ['exponent: type raised', 'eksponent: tik bo', 'x<sup>n</sup>'],
    down: ['type lowered', 'tik onder', 'x<sub>n</sub>'],
    '−': ['minus', 'minus'], '×': ['times', 'maal'], '÷': ['divided by', 'gedeel deur'], '±': ['plus or minus', 'plus of minus'],
    '(': ['open bracket', 'hakie oop'], ')': ['close bracket', 'hakie toe'],
    '=': ['equals', 'gelyk aan'], '≠': ['not equal to', 'nie gelyk aan nie'], '≈': ['about equal to', 'ongeveer gelyk aan'],
    '<': ['less than', 'kleiner as', '&lt;'], '>': ['greater than', 'groter as', '&gt;'],
    '≤': ['less than or equal to', 'kleiner as of gelyk aan'], '≥': ['greater than or equal to', 'groter as of gelyk aan'],
    'π': ['pi', 'pi'], '°': ['degrees', 'grade'], '%': ['percent', 'persent'], '∞': ['infinity', 'oneindig'],
    'θ': ['theta', 'theta'], 'α': ['alpha', 'alfa'], 'β': ['beta', 'beta'], 'γ': ['gamma', 'gamma'], 'λ': ['lambda', 'lambda'],
    'Δ': ['delta', 'delta'], 'Σ': ['sum, sigma', 'som, sigma'], 'µ': ['micro, mu', 'mikro, mu'], 'ρ': ['rho', 'rho'], 'Ω': ['ohm', 'ohm'],
    '∠': ['angle', 'hoek'], '△': ['triangle', 'driehoek'], '∥': ['parallel to', 'ewewydig aan'], '⊥': ['perpendicular to', 'loodreg op'], '≡': ['congruent to', 'kongruent aan'],
    '∴': ['therefore', 'daarom'], '∈': ['is an element of', 'is ’n element van'],
    '→': ['gives, arrow', 'lewer, pyl'], '⇌': ['reversible reaction', 'omkeerbare reaksie'], '·': ['dot', 'punt']
  };
  const list = s => s.split(' ');
  // [always shown, shown after "More"]
  function keysFor(kind, grade) {
    if (kind === 'science') return grade < 10
      ? [list('² down up × ÷ − → °'), list('/ √ ± ≈ < > % Δ Ω µ π')]
      : [list('² up down √ / × − → ° Δ'), list('³ ÷ · ± ≈ ≤ ≥ ⇌ θ λ Ω µ ρ α β γ Σ π')];
    if (grade <= 6) return [list('/ − × ÷ < > = ° %'), []];
    if (grade <= 9) return [list('/ ² ³ up √ − × ÷ π °'), list('∛ ( ) ± = ≠ < > ≤ ≥ % ∠ △ ∥ ⊥ ≡ ∴')];
    return [list('√ / ² up ( ) − × π ° θ'), list('³ ∛ down ÷ ± = ≠ < > ≤ ≥ ∞ α β Δ Σ ∈ ∠ △ ∥ ⊥ ∴')];
  }

  const TXT = {
    en: { group: 'Maths and science symbols', more: 'More', less: 'Fewer', up: 'What you type is now raised. Press space to go back to the line.', down: 'What you type is now lowered. Press space to go back to the line.' },
    af: { group: 'Wiskunde- en wetenskapsimbole', more: 'Meer', less: 'Minder', up: 'Wat jy tik, staan nou bo. Druk spasie om terug te gaan na die lyn.', down: 'Wat jy tik, staan nou onder. Druk spasie om terug te gaan na die lyn.' }
  };
  const lang = () => /^af/i.test(document.documentElement.lang) ? 'af' : 'en';

  const CSS = `
.mlk{scroll-margin-bottom:76px;margin:10px 0 14px;max-width:620px;color:inherit;text-align:left}
.mlk-row{display:flex;flex-wrap:wrap;gap:6px}
.mlk-row+.mlk-row{margin-top:6px}
.mlk [hidden],.mlk[hidden]{display:none!important}
.mlk-key{box-sizing:border-box;min-width:44px;height:44px;padding:0 8px;margin:0;display:inline-flex;align-items:center;justify-content:center;
  border:1px solid;border-color:color-mix(in srgb,currentColor 28%,transparent);border-radius:8px;background:color-mix(in srgb,currentColor 7%,transparent);
  color:inherit;font:500 20px/1 "STIX Two Text","Cambria Math",Georgia,serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.mlk-key:hover{background:color-mix(in srgb,currentColor 16%,transparent)}
.mlk-key:focus-visible{outline:3px solid currentColor;outline-offset:2px}
.mlk-key[aria-pressed=true]{background:color-mix(in srgb,currentColor 30%,transparent);border-color:currentColor}
.mlk-key sup,.mlk-key sub{font-size:.66em;line-height:0;position:relative;vertical-align:baseline}
.mlk-key sup{top:-.55em}.mlk-key sub{top:.35em}
.mlk-frac{display:inline-flex;flex-direction:column;font-size:15px;line-height:1.05;text-align:center}
.mlk-frac i:first-child{border-bottom:1.5px solid;padding:0 3px 1px}
.mlk-more{font:600 15px/1 "Cabinet Grotesk",system-ui,sans-serif;padding:0 12px}
.mlk-note{margin:8px 0 0;font-size:15px;line-height:1.4}
:is(.input-row,.ex-row):has(input:disabled)+.mlk{display:none}
@media print{.mlk{display:none!important}}`;

  function style() {
    if (document.getElementById('mlk-css')) return;
    const s = document.createElement('style'); s.id = 'mlk-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function setting(box) {
    const el = box.closest('[data-symbols]');
    const path = (location.pathname.match(/\/gr(\d+)\//) || [])[1];
    const [kind, grade] = (el ? el.dataset.symbols : '').split(' ');
    return [kind || (/science-sage/.test(location.pathname) ? 'science' : 'maths'), +(grade || path || 10)];
  }

  let moreOpen = false;      // stays open from one question to the next

  function mount(box) {
    const anchor = box.closest(ROW) || box;
    if (anchor.mlKeys) { anchor.mlKeys.add(box); return; }
    style();
    const [kind, grade] = setting(box), [main, extra] = keysFor(kind, grade), t = TXT[lang()], af = lang() === 'af';
    let target = box, mode = null;
    const known = new WeakMap();                       // box → length of its text before this input

    const bar = document.createElement('div');
    bar.className = 'mlk'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', t.group);
    const row = keys => {
      const r = document.createElement('div'); r.className = 'mlk-row';
      keys.forEach(k => {
        const b = document.createElement('button'), d = KEYS[k];
        b.type = 'button'; b.className = 'mlk-key'; b.dataset.k = k;
        b.innerHTML = d[2] || k; b.title = d[af ? 1 : 0]; b.setAttribute('aria-label', d[af ? 1 : 0]);
        if (k === 'up' || k === 'down') b.setAttribute('aria-pressed', 'false');
        r.appendChild(b);
      });
      return r;
    };
    const first = row(main); bar.appendChild(first);
    if (extra.length) {
      const second = row(extra), more = document.createElement('button');
      more.type = 'button'; more.className = 'mlk-key mlk-more';
      const show = () => { second.hidden = !moreOpen; more.textContent = moreOpen ? t.less : t.more; more.setAttribute('aria-expanded', moreOpen); };
      more.addEventListener('click', () => { moreOpen = !moreOpen; show(); });
      first.appendChild(more); bar.appendChild(second); show();
    }
    const note = document.createElement('p');
    note.className = 'mlk-note'; note.setAttribute('role', 'status'); note.hidden = true; bar.appendChild(note);

    function setMode(m) {
      mode = m;
      bar.querySelectorAll('[aria-pressed]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === m));
      note.hidden = !m; note.textContent = m ? t[m] : '';
    }
    // raised or lowered form of some text, or null when a character has none
    function shifted(s) {
      const map = mode === 'up' ? UP : DOWN, out = [...s].map(c => map[c] || map[c.toLowerCase()]);
      return out.every(Boolean) ? out.join('') : null;
    }
    function put(text, from, to) {
      target.setRangeText(text, from, to, 'end');
      known.set(target, target.value.length);
      target.dispatchEvent(new Event('input', { bubbles: true }));
    }
    function press(k) {
      if (target.disabled || target.readOnly) return;
      if (document.activeElement !== target) target.focus({ preventScroll: true });
      if (k === 'up' || k === 'down') return setMode(mode === k ? null : k);
      const a = target.selectionStart, b = target.selectionEnd, sel = target.value.slice(a, b);
      if (mode) { const s = shifted(k); if (s) return put(s, a, b); setMode(null); }
      // with part of the answer selected, the symbol goes round or after it
      const wrap = /^[\wπ.,]*$/.test(sel) ? sel : '(' + sel + ')';
      if (sel && (k === '√' || k === '∛')) return put(k + wrap, a, b);
      if (sel && '/²³°%'.includes(k)) return put(wrap + k, a, b);
      put(k, a, b);
    }
    // Keep the keyboard open and the cursor where it is.
    bar.addEventListener('pointerdown', e => { if (e.target.closest('.mlk-key') && e.pointerType === 'mouse') e.preventDefault(); });
    bar.addEventListener('mousedown', e => { if (e.target.closest('.mlk-key')) e.preventDefault(); });
    bar.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) press(b.dataset.k); });

    anchor.mlKeys = {
      add(el) {
        if (el.mlKeysOn) return;
        el.mlKeysOn = true;
        el.setAttribute('autocapitalize', 'off'); el.spellcheck = el.tagName === 'TEXTAREA' && el.spellcheck;
        known.set(el, el.value.length);
        el.addEventListener('focus', () => { if (target !== el) setMode(null); target = el; known.set(el, el.value.length); });
        el.addEventListener('input', () => {
          const was = known.get(el), now = el.value.length;
          known.set(el, now);
          if (!mode || el !== target || now <= was) return;
          const end = el.selectionStart, start = end - (now - was), typed = el.value.slice(start, end);
          if (/^\s$/.test(typed)) { setMode(null); return put('', start, end); }   // space: back to the line
          const s = shifted(typed);
          if (s) put(s, start, end); else setMode(null);
        });
      }
    };
    anchor.mlKeys.add(box);
    anchor.insertAdjacentElement('afterend', bar);
  }

  function scan(root) {
    if (root.nodeType !== 1) return;
    if (root.matches(AT_ONCE)) mount(root);
    root.querySelectorAll(AT_ONCE).forEach(mount);
  }
  function start() {
    scan(document.body);
    new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(scan))).observe(document.body, { childList: true, subtree: true });
    // when a phone's keyboard opens, keep the keys above it
    if (window.visualViewport) visualViewport.addEventListener('resize', () => {
      const box = document.activeElement, at = box && (box.closest(ROW) || box);
      if (at && at.mlKeys) at.nextElementSibling.scrollIntoView({ block: 'nearest' });
    });
    document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches(ON_FOCUS)) mount(e.target); });
  }
  window.MLSymbolKeys = { mount, KEYS, keysFor, UP, DOWN };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
