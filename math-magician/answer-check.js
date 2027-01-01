// ═══════════════════════════════════════════════════════════════
// Math Magician — typed-answer checking, shared by the grade pages.
//
// A typed answer is right when it matches the stored answer or one of
// its altAnswers after both are put in the same form:
//   · spaces, case and the kind of minus sign (− – -) do not matter;
//   · a decimal comma and a decimal point are the same (22,98 = 22.98),
//     and a list may be separated by commas or semicolons (19,23);
//   · numbers are compared by value, to the precision of the stored
//     answer (58 = 058, 10 = 10.0, 1,5 × 10⁹ = 1.5 × 10^9);
//   · a leading "x =", "Tn =", "y =" or "f(x) =" is optional, and so is
//     a unit or R in front; "between 6 and 7" = "6 and 7";
//   · lists joined by "or"/"and" may come in any order.
// Equivalent forms the question does not rule out are also right:
//   · fractions by value: 5/4 = 1 1/4, 2/6 = 1/3, and a decimal such as
//     0.75 for 3/4 (rounded to at least 2 places for 1/3 → 0.33) —
//     unless the question asks for the simplest form, a mixed number,
//     a fraction or a decimal, which then decides the form;
//   · algebra by value: 4 + 3n = 3n + 4, 3(2 + x) = 3(x + 2), as long as
//     the answer has the same number of terms and the same bracketing
//     (so an expanded answer is not taken for a factorised one);
//   · surds by value, in the same simplified form: (3 + √3)/4 =
//     (√3 + 3)/4, but not √32 for 4√2;
//   · a product of factors in any order and with powers:
//     2² × 3 × 5 = 2 × 2 × 3 × 5 (but not 60, and not 4 × 15).
// ═══════════════════════════════════════════════════════════════
(function () {
  'use strict';

  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', 'ˣ': 'x', 'ⁿ': 'n', '⁺': '+', '⁽': '(', '⁾': ')', 'ᐟ': '/', 'ᵏ': 'k', 'ᵃ': 'a', 'ᵇ': 'b', 'ᵐ': 'm', 'ᵖ': 'p', 'ᵗ': 't', 'ʸ': 'y' };
  const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', '₊': '+', '₋': '-', '₍': '(', '₎': ')', 'ₓ': 'x', 'ₖ': 'k', 'ₐ': 'a', 'ₘ': 'm', 'ₚ': 'p', 'ₜ': 't', 'ᵢ': 'i' };
  const VULGAR = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5', '⅙': '1/6', '⅚': '5/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8' };
  const UNIT = /(?:%|°|degrees?|grade|rand|units?|cm²|cm³|mm²|mm³|m²|m³|km²|cm\^2|cm\^3|m\^2|m\^3|mm|cm|km|m|ml|kl|l|kg|g|s|h|min|km\/h|m\/s)$/;
  const LEAD = /^(?:[a-z]|t_?n|t\(n\)|[a-z]\([a-z]\))=/;            // x= · tn= · t(n)= · f(x)=

  // One string → its plain written form (no spaces, ASCII signs).
  function plain(s) {
    s = String(s == null ? '' : s).normalize('NFC').toLowerCase().trim();
    s = s.replace(/[−–—‒]/g, '-').replace(/[‘’′]/g, "'").replace(/ℓ/g, 'l');   // 20 mℓ = 20 ml
    s = s.replace(/^(?:between|tussen)\s+/, '');                      // between 6 and 7
    // superscripts → ^n (a run of them is one exponent), subscripts → digits
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ˣⁿ⁺⁽⁾ᐟᵏᵃᵇᵐᵖᵗʸ]+/g, m => {
      const e = [...m].map(c => SUP[c]).join('');
      return '^' + (/^.+[+\-/]/.test(e) && !/^\([^()]*\)$/.test(e) ? '(' + e + ')' : e);   // 2ˣ⁺¹ = 2^(x+1)
    });
    s = s.replace(/[₀₁₂₃₄₅₆₇₈₉ₙ₊₋₍₎ₓₖₐₘₚₜᵢ]/g, c => SUB[c]).replace(/log_/g, 'log');
    s = s.replace(/\bpi\b/g, 'π').replace(/sqrt/g, '√');
    s = s.replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, c => ' ' + VULGAR[c]).trim();  // 9⅓ → 9 1/3
    s = s.replace(/(\d)\s+(\d+)\s*\/\s*(\d+)/g, '$1&$2/$3');          // mixed number 1 7/12
    s = s.replace(/(\d)\s+(?=\d{3}\b)/g, '$1');                       // 1 250 → 1250
    s = s.replace(/\s+(?:or|and|of|en)\s+/g, '|');                    // 0 or 2 → 0|2
    s = s.replace(/\s+/g, '');
    s = s.replace(/(\d)[×*·](?=\d)/g, '$1x').replace(/[×*·]/g, '');   // 1,5×10 → 1,5x10 ; 2*x → 2x
    s = s.replace(/√\(([a-z0-9]+)\)/g, '√$1').replace(/\^\((-?[a-z0-9]+)\)/g, '^$1');
    s = s.replace(/^\(([^()]*)\)$/, (m, inner) => /[;,]/.test(inner) ? m : inner); // (5) → 5, keep (a;b)
    return s;
  }

  // A number written in any of the usual ways, or NaN.
  function num(s, comma) {
    s = s.replace(/^r(?=-?\d)/, '');                                  // R420
    s = s.replace(UNIT, '');
    if (comma) s = s.replace(/^(-?\d+),(\d+)/, '$1.$2');
    let m;
    if ((m = s.match(/^(-?\d*\.?\d+)x10\^(-?\d+)$/))) return parseFloat(m[1]) * Math.pow(10, +m[2]);
    if (/^-?\d*\.?\d+(?:e-?\d+)?$/.test(s)) return parseFloat(s);
    return NaN;
  }
  const places = s => { const m = s.replace(UNIT, '').match(/[.,](\d+)(?:x10|e|$)/); return m ? m[1].length : 0; };

  // ── Fractions ────────────────────────────────────────────────────
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  // "3/4", "-5/4", "1&1/4" (mixed) → { n, d, mixed, lowest } ; else null
  function frac(s) {
    s = s.replace(UNIT, '');
    let m = s.match(/^(-?)(\d+)&(\d+)\/(\d+)$/);
    if (m && +m[4]) {
      const sg = m[1] ? -1 : 1, w = +m[2], a = +m[3], d = +m[4];
      return { n: sg * (w * d + a), d, mixed: true, lowest: gcd(a, d) === 1 && a < d };
    }
    m = s.match(/^(-?\d+)\/(\d+)$/);
    if (m && +m[2]) return { n: +m[1], d: +m[2], mixed: false, lowest: gcd(+m[1], +m[2]) === 1 };
    return null;
  }

  // u: the learner's part, c: the stored part. Only called when the plain
  // forms differ and plain numbers did not settle it.
  function sameFraction(u, c, cComma, rule) {
    const cf = frac(c), uf = frac(u);
    if (cf) {
      const v = cf.n / cf.d;
      if (uf) {
        if (uf.n * cf.d !== cf.n * uf.d) return false;
        if (!uf.lowest && cf.lowest && !rule.unsimplified) return false;
        if (rule.mixed && cf.mixed && !uf.mixed && Math.abs(v) > 1) return false;
        return true;
      }
      const x = num(u, true);
      if (!isFinite(x)) return false;
      if (Number.isInteger(x)) return x === v && !rule.mixed;
      if (rule.fraction || rule.mixed) return false;
      const dp = places(u);
      if (Math.abs(x - v) < 1e-9) return true;                         // exact: 0.75, 1.25
      return dp >= 2 && Math.abs(x - v) <= 0.5 * Math.pow(10, -dp) + 1e-9; // 1/3 ≈ 0.33
    }
    if (uf && !rule.decimal && !rule.fraction) {                        // stored 0.75, typed 3/4
      if (!uf.lowest && !rule.unsimplified) return false;
      const y = num(c, cComma);
      return isFinite(y) && Math.abs(uf.n / uf.d - y) < 1e-9 && places(c) > 0;
    }
    return false;
  }

  // ── Products of factors: 2^2x3x5 ─────────────────────────────────
  function factors(s) {
    if (!/^\d+(?:\^\d+)?(?:x\d+(?:\^\d+)?)+$/.test(s)) return null;
    const out = [];
    for (const f of s.split('x')) {
      const [b, e] = f.split('^');
      for (let k = 0; k < (e == null ? 1 : +e); k++) out.push(+b);
      if (out.length > 64) return null;
    }
    return out.sort((a, b) => a - b).join(',');
  }
  function sameFactors(u, c) {
    const a = factors(u), b = factors(c);
    return !!a && a === b;
  }

  // ── Algebra: evaluate both expressions at a few points ───────────
  // Tokens: numbers, single-letter variables, + - / ^ ( ); multiplication
  // is implicit (2x, 3(x+1), xy) because plain() drops × and *.
  function tokens(s) {
    const t = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/[0-9.]/.test(ch)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; t.push({ k: 'n', v: parseFloat(s.slice(i, j)) }); i = j; continue; }
      if (/[a-z]/.test(ch)) { t.push({ k: 'v', v: ch }); i++; continue; }
      if ('+-*/^()√'.includes(ch)) { t.push({ k: ch }); i++; continue; }
      return null;
    }
    // insert implicit multiplication
    const out = [];
    t.forEach((x, j) => {
      const p = out[out.length - 1];
      if (p && (p.k === 'n' || p.k === 'v' || p.k === ')') && (x.k === 'n' || x.k === 'v' || x.k === '(' || x.k === '√')) out.push({ k: '*' });
      out.push(x);
    });
    return out;
  }
  function compile(s) {
    const t = tokens(s);
    if (!t || !t.length) return null;
    let p = 0;
    const peek = () => t[p] && t[p].k;
    function expr() { let l = term(); while (peek() === '+' || peek() === '-') { const o = t[p++].k, r = term(); const a = l; l = o === '+' ? e => a(e) + r(e) : e => a(e) - r(e); } return l; }
    function term() { let l = unary(); while (peek() === '*' || peek() === '/') { const o = t[p++].k, r = unary(); const a = l; l = o === '*' ? e => a(e) * r(e) : e => a(e) / r(e); } return l; }
    function unary() { if (peek() === '-') { p++; const a = unary(); return e => -a(e); } if (peek() === '+') { p++; return unary(); } return power(); }
    function power() { const b = atom(); if (peek() === '^') { p++; const x = unary(); return e => Math.pow(b(e), x(e)); } return b; }
    function atom() {
      const x = t[p++];
      if (!x) throw 0;
      if (x.k === 'n') return () => x.v;
      if (x.k === 'v') return e => e[x.v];
      if (x.k === '√') { const a = atom(); return e => Math.sqrt(a(e)); }
      if (x.k === '(') { const a = expr(); if (peek() !== ')') throw 0; p++; return a; }
      throw 0;
    }
    try { const f = expr(); return p === t.length ? f : null; } catch (e) { return null; }
  }
  // number of top-level terms: "3n+4" → 2, "-2x^3+6x^2-10x" → 3, "3(x+2)" → 1
  function termCount(s) {
    let depth = 0, n = 1;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if ((ch === '+' || ch === '-') && depth === 0 && i > 0 && !'^(+-/'.includes(s[i - 1])) n++;
    }
    return n;
  }
  const vars = s => [...new Set(s.replace(/[^a-z]/g, ''))].sort().join('');
  function sameAlgebra(u, c) {
    if (!/[a-z]/.test(c) || !/[a-z]/.test(u)) return false;
    if (/[^a-z0-9.+\-/^()]/.test(c) || /[^a-z0-9.+\-/^()]/.test(u)) return false;
    // a real expression, not a word: a digit, sign or power touches a letter
    if (!/\d[a-z]|[a-z][\^+\-/(]|[+\-/)][a-z]/.test(c)) return false;
    if (vars(u) !== vars(c)) return false;
    if (termCount(u) !== termCount(c)) return false;
    if (u.includes('(') !== c.includes('(')) return false;
    if (/([a-z])\1/.test(u) && !/([a-z])\1/.test(c)) return false;     // xx for x^2
    const fu = compile(u), fc = compile(c);
    if (!fu || !fc) return false;
    const vs = vars(c).split('');
    const pts = [[1.37, 2.11, 0.73], [-0.61, 1.93, 3.17], [2.53, -1.29, 0.47], [0.83, 3.41, -2.07]];
    for (const pt of pts) {
      const env = {};
      vs.forEach((v, i) => { env[v] = pt[i % 3] + i * 0.311; });
      const a = fu(env), b = fc(env);
      if (!isFinite(a) || !isFinite(b)) return false;
      if (Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(b))) return false;
    }
    return true;
  }

  // ── Surds: the same value, built from the same roots ─────────────
  // The same roots, number of terms and count of numbers must appear, so
  // that √32 or 2 × 2√2 is not taken for the simplified 4√2.
  function sameSurd(u, c) {
    if (!c.includes('√') || !u.includes('√')) return false;
    const bare = s => s.replace(/(^|[^a-z0-9√)^])\((\d*√?[a-z0-9]+)\)(?![\^(a-z0-9√])/g, '$1$2');   // (√3)/6 → √3/6
    const times = s => s.replace(/(\d)x(?=\d)/g, '$1*');               // √2 × 4
    u = bare(times(u)); c = bare(times(c));
    const ok = /^[a-z0-9.+\-*/^()√]+$/;
    if (!ok.test(u) || !ok.test(c)) return false;
    const roots = s => (s.match(/√(?:\d+|[a-z]|\()/g) || []).sort().join();
    const count = s => (s.match(/[\d.]+/g) || []).length;
    if (roots(u) !== roots(c) || count(u) !== count(c) || vars(u) !== vars(c) || termCount(u) !== termCount(c)) return false;
    if (u.includes('(') !== c.includes('(')) return false;
    const fu = compile(u), fc = compile(c);
    if (!fu || !fc) return false;
    let seen = 0;
    for (const x of [5.37, 7.11, 11.9, 0.73]) {
      const env = {};
      vars(c).split('').forEach((v, i) => { env[v] = x + i * 1.311; });
      const a = fu(env), b = fc(env);
      if (!isFinite(a) && !isFinite(b)) continue;
      if (!(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)))) return false;
      seen++;
    }
    return seen > 1;
  }

  // The ways a written answer can be read: as a list split on ; , or/and.
  function readings(s) {
    const p = plain(s);
    const out = [];
    const coords = p.match(/^\((.*)\)$/);
    const body = coords ? coords[1] : p;
    const joined = body.includes('|');
    const add = (parts, comma) => out.push({ parts: parts.map(x => x.replace(LEAD, '')).filter(Boolean), comma, ordered: !joined, coords: !!coords });
    const words = body.split('|');
    if (body.includes(';')) add(words.flatMap(w => w.split(';')), true);   // ; separates, so , is a decimal comma
    else {
      add(words, true);                                                   // 22,98 one number
      if (body.includes(',')) add(words.flatMap(w => w.split(',')), false); // 19,23 two numbers
    }
    return out;
  }

  // prec: decimal places of the main answer, so that a rounder alternative
  // (16.8 for 16.80) does not widen what counts as right.
  function samePart(u, c, cComma, prec, rule) {
    if (u === c) return true;
    if (frac(c) || frac(u)) return sameFraction(u, c, cComma, rule);
    const a = num(u, true), b = num(c, cComma);
    if (isFinite(a) && isFinite(b)) {
      const dp = prec == null ? places(c) : Math.max(prec, places(c));
      const tol = b !== 0 && Math.abs(b) < 1e-3 ? Math.abs(b) * 1e-3 : 0.5 * Math.pow(10, -dp) + 1e-9;
      return Math.abs(a - b) <= tol;
    }
    return sameFactors(u, c) || sameAlgebra(u, c) || sameSurd(u, c);
  }

  function sameReading(u, c, prec, rule) {
    if (u.parts.length !== c.parts.length || !u.parts.length) return false;
    if (c.parts.length > 1) prec = null;
    if (c.ordered || c.coords) return c.parts.every((p, i) => samePart(u.parts[i], p, c.comma, prec, rule));
    const left = u.parts.slice();
    return c.parts.every(p => { const i = left.findIndex(x => samePart(x, p, c.comma, prec, rule)); return i >= 0 && left.splice(i, 1); });
  }

  // What form the question asks for, read from its wording (EN and AF).
  function formRule(q) {
    const t = String((q && q.text) || '').replace(/<[^>]+>/g, ' ').toLowerCase();
    const mixedAsked = /mixed number|gemengde getal/.test(t);
    const simplest = /simplif|simplest|lowest terms|eenvoudig/.test(t);
    return {
      simplest,
      // an unsimplified fraction (2/6 for 1/3) only counts for a probability
      // that the question does not ask to simplify
      unsimplified: !simplest && /probab|waarskynlik|\bp\(|\bkans/.test(t),
      mixed: mixedAsked && !/(?:mixed number|gemengde getal)\s+(?:or|of)\b|\b(?:or|of)\s+(?:a\s+|'n\s+)?(?:mixed number|gemengde getal)/.test(t),
      // "(fraction)", "write as a/b", "type it like 2/3", "e.g. 3/4"
      fraction: /fraction|breuk|a\/b|b\/c|(?:like|soos|e\.g\.|bv\.)\s*\d+\/\d+/.test(t),
      decimal: /decimal|desimaal|desimale/.test(t) && !/decimal places|desimale plekke/.test(t)
    };
  }

  function matches(user, q) {
    if (String(user).trim() === '') return false;
    const stored = [q.answer].concat(q.altAnswers || []);
    const us = readings(user);
    const main = plain(q.answer), prec = isFinite(num(main, true)) ? places(main) : null;
    const rule = formRule(q);
    return stored.some(s => {
      if (plain(s) === plain(user)) return true;
      const cs = readings(s);
      return us.some(u => cs.some(c => sameReading(u, c, prec, rule)));
    });
  }

  window.MMAnswer = { matches, plain };
})();
