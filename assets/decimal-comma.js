// Mathematics and Technology write a decimal comma: 2,5 and not 2.5. The lesson text already does.
// This does the same for the numbers that the models inside a lesson work out as you
// use them, in the grades whose models still build their text with a point.
// A list or a point then takes semicolons: (1.5, 2) becomes (1,5; 2).
(function (root) {
  'use strict';
  const NUM = '[−–+-]?(?:\\d+(?: \\d{3})*(?:\\.\\d+\\u0305?\\u0304?)?(?:/\\d+)?|[½⅓⅔¼¾])%?';
  const LIST = new RegExp(`(?<![\\d.,])${NUM}(?:,\\s?${NUM})+(?![\\d])`, 'g');
  function decimalComma(s) {
    if (!/\d\.\d/.test(s)) return s;
    return s.replace(LIST, m => /\d\.\d/.test(m) ? m.replace(/,\s?/g, '; ') : m)
      .replace(/(?<![\d.])(\d+)\.(\d+)(?!\d|\.\d)/g, '$1,$2');
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = decimalComma; return; }
  root.MMDecimalComma = decimalComma;

  const SKIP = 'script,style,code,pre,textarea,[data-ml-keep-point]';
  function fix(n) {
    if (n.nodeType === 3) {
      if (!/\d\.\d/.test(n.data) || (n.parentElement && n.parentElement.closest(SKIP))) return;
      const t = decimalComma(n.data); if (t !== n.data) n.data = t;
    } else if (n.nodeType === 1 && !n.matches(SKIP)) n.childNodes.forEach(fix);
  }
  function start() {
    fix(document.body);
    new MutationObserver(list => list.forEach(m => m.type === 'characterData' ? fix(m.target) : m.addedNodes.forEach(fix)))
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  const draw = CanvasRenderingContext2D.prototype.fillText;      // graphs drawn on a canvas
  CanvasRenderingContext2D.prototype.fillText = function (t, ...at) { return draw.call(this, decimalComma(String(t)), ...at); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})(typeof window !== 'undefined' ? window : globalThis);
