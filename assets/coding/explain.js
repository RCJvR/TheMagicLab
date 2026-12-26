/* The Magic Lab — explains the code in a lesson's code window, bit by bit: point at it, tap it, or reach it with the keyboard.
     MLExplain(box)         makes every code window inside box explain itself: .les-code and .tut-code hold Java, .wt-code HTML or CSS.
                            Left out: puzzles (.fill-code), error messages and wrong code, which have elements with a style of their own.
     MLExplain.parts(code)  Java:         [[text, what it does or '', number of the pair or undefined]…]; the texts joined are the code
     MLExplain.web(code)    HTML and CSS: the same
   A switch above the code turns it on and off for every lesson, and is remembered on this device (localStorage ml-explain).
   Used by Code Conjurer, Java Genie and Web Wizard. scripts/check-explain.js checks it against every window. */
(function () {
'use strict';

const TYPES = {
  int: 'a whole number', double: 'a number that can have a decimal part', boolean: 'true or false, nothing else', char: 'one single character', String: 'text',
};
const WORDS = {
  static: 'Belongs to the class itself, so it can be used without making an object first.',
  void: 'This method does its work but gives no value back.',
  private: 'Only code inside this class can use it.',
  if: 'Asks a question. The code that follows runs only when the answer in the brackets is true.',
  while: 'Repeats the code for as long as the condition in the brackets is true.',
  do: 'Runs the code once first, and only then checks the condition. So it always runs at least once.',
  switch: 'Compares one variable with a list of possible values.',
  break: 'Jumps out of the switch. Without it, Java carries on into the next case.',
  try: 'Code that might go wrong goes in here.',
  catch: 'Runs only if the try block goes wrong in this way.',
  finally: 'Always runs, whether something went wrong or not.',
  true: 'One of the two boolean values: true or false.', false: 'One of the two boolean values: true or false.',
  null: 'No object at all.',
  condition: 'Put your own question here, one that is true or false, such as age >= 18.',
  otherCondition: 'A second question. Java only asks it if the first one was false.',
  variable: 'The variable to compare, such as day.',
  returnType: 'The type of value the method gives back, such as int. Write void if it gives nothing back.',
  methodName: 'The name you choose. You use it to call the method.',
  parameters: 'The values the method needs to do its work, such as int a, int b.',
};
const TEXT = { // the methods of a String, on s = "Hello, World!"
  length: 'How many characters there are, with spaces and punctuation.', charAt: 'The character at this index. Counting starts at 0.',
  toUpperCase: 'A copy in capital letters. s itself does not change.', indexOf: 'The index where this text first starts, or -1 if it is not there.',
  contains: 'Is this text somewhere inside s? Gives true or false.',
  trim: 'A copy without the spaces at the start and the end.', equals: 'Is the text exactly the same? Use this for Strings, not ==.',
  equalsIgnoreCase: 'Is the text the same if capital and small letters count as equal?',
};
[TYPES, WORDS, TEXT].forEach(x => Object.setPrototypeOf(x, null)); // so that toString is a word like any other
const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const held = t => TYPES[t] ? `${an(t)}: ${TYPES[t]}` : `${an(t)} object`;

// Java Genie's pen, called n or draw
const deg = x => /^\d/.test(x) ? x + '°' : `the number of degrees in ${x}`;
const SIDES = { UP: 'up', DOWN: 'down', LEFT: 'left', RIGHT: 'right', 0: 'right', 90: 'down', 180: 'left', 270: 'up', 45: 'down and to the right, at 45°', 315: 'up and to the right, at 315°' };
const PEN = [
  [/(?:n|draw)\.move\(\)/y, () => 'Moves the pen one step forward, the way it is facing. If the pen is down, it draws a line.'],
  [/(?:n|draw)\.turnRight\((\w+)\)/y, m => `Turns the pen to its right (clockwise) by ${deg(m[1])}. The pen stays in the same place.`],
  [/(?:n|draw)\.turnLeft\((\w+)\)/y, m => `Turns the pen to its left (anticlockwise) by ${deg(m[1])}. The pen stays in the same place.`],
  [/(?:n|draw)\.penUp\(\)/y, () => 'Lifts the pen off the paper, so that it can move without drawing.'],
  [/(?:n|draw)\.penDown\(\)/y, () => 'Puts the pen back on the paper, so that it draws again.'],
  [/(?:n|draw)\.setColor\((\d+), (\d+), (\d+)\)/y, m => `Sets the colour of the line: ${m[1]} red, ${m[2]} green and ${m[3]} blue. Each number goes from 0 to 255.`],
  [/(?:n|draw)\.setPosition\((\d+), (\d+)\)/y, m => `Puts the pen at x = ${m[1]} and y = ${m[2]}. x counts from the left, y counts from the top.`],
  [/(?:n|draw)\.setDirection\((?:Pen\.)?(\w+)\)/y, m => `Makes the pen face ${SIDES[m[1]]}.`],
  [/new Pen\(\)/y, () => 'Makes a new pen, ready to draw.'],
  [/360 \/ sides/y, () => 'To go all the way around a shape, the pen turns 360° in total. This shares the 360° between the corners.'],
  [/(draw[A-Z]\w*)(?=\(n\b)/y, m => `Calls your method ${m[1]}, so its code runs now. The values in the brackets go to its parameters, in the same order.`],
];
// Whole phrases first: they mean more together than word by word.
const PHRASES = [
  ...PEN,
  [/(\w+)\+\+/y, m => `Adds 1 to ${m[1]}.`],
  [/System\.out\.println\b/y, () => 'Prints what is in the brackets, then goes to a new line.'],
  [/System\.out\.print\b/y, () => 'Prints what is in the brackets and stays on the same line.'],
  [/String\[\] args/y, () => 'An array of Strings that can be passed in when the program starts. You will not use it yet, but main needs it.'],
  [/main(?=\()/y, () => 'The name Java looks for. Every program starts running here.'],
  [/public(?= class)/y, () => 'Any other class may use this one.'],
  [/public\b/y, () => 'Any other class may use this.'],
  [/class (\w+)/y, m => `Starts a class called ${m[1]}. All Java code lives inside a class. A public class must have the same name as its file: ${m[1]}.java.`],
  [/extends (\w+)/y, m => `Makes this a child of ${m[1]}. It gets what ${m[1]} has, and can add to it or change it.`],
  [/else if\b/y, () => 'Asks another question, but only if every one before it was false.'],
  [/else\b/y, () => 'Runs when nothing above it was true.'],
  [/case (\w+):/y, m => `Runs from here if the variable is equal to ${m[1]}.`],
  [/default:/y, () => 'Runs if none of the cases match.'],
  [/@Override/y, () => 'Says that this method replaces one from the parent class. Java then checks that the parent really has it.'],
  [/super(?=\()/y, () => 'Calls the constructor of the parent class. It must be the first line.'],
  [/super\.(\w+)\(\)/y, m => `Runs the parent's version of ${m[1]}.`],
  [/this\.(\w+)/y, m => `The ${m[1]} that belongs to this object. Without “this.”, ${m[1]} would mean the parameter.`],
  [/new (\w+)/y, m => `Makes a new ${m[1]} object. The values in the brackets go to its constructor.`],
  [/ArithmeticException e\b/y, () => 'The kind of error to catch, here a mistake in the maths. e holds the details.'],
  [/e\.getMessage\(\)/y, () => 'What Java says went wrong. Here it is “/ by zero”.'],
  [/10 \/ 0/y, () => 'A whole number cannot be divided by 0. Java stops here and jumps to catch.'],
  [/return -1/y, () => 'No position is ever -1, so this answer means “not found”.'],
  [/return 1\b/y, () => 'The base case gives an answer straight away, so the method stops calling itself.'],
  [/return value/y, () => 'Ends the method and gives this value back to the code that called it.'],
  [/return\b/y, () => 'Ends the method and gives back the value that follows.'],
  [/factorial\(n - 1\)/y, () => 'The method calls itself with a smaller number. That is recursion.'],
  [/\(low \+ high\) \/ 2/y, () => 'The index halfway between low and high. If it is not whole, the decimal part is dropped.'],
  [/low +(?== mid \+ 1)/y, () => 'The target is in the right half, so low moves up past mid.'],
  [/high +(?== mid - 1)/y, () => 'The target is in the left half, so high moves down past mid.'],
  [/temp\b/y, () => 'Keeps one value safe while the two swap places. Without it, that value would be lost.'],
  [/n != null/y, () => 'True if a real name was given. This stops an empty value from getting in.'],
  [/matrix\[(\w+)\]\[(\w+)\]/y, m => `The value in row ${m[1]}, column ${m[2]}. ${/\d/.test(m[1]) ? 'Counting starts at 0, so this is the second row and the third column.' : 'The row always comes first.'}`],
  [/(\w+)\.length\b(?!\()/y, m => m[1] === 'matrix' ? 'How many rows the 2D array has.' : 'How many values the array holds. For an array there are no brackets after length.'],
  [/(\w+)\[(\w+(?: ?\+ ?1)?)\]/y, m => m[2] === '0' ? `The first value in ${m[1]}. Counting starts at 0.` : /\+/.test(m[2]) ? `The value just after ${m[1]}[${m[2][0]}].` : `The value in ${m[1]} at index ${m[2]}. Counting starts at 0.`],
  [/(\w+)\[\]\[\]/y, m => `A 2D array: a table of ${m[1]} values, in rows and columns.`],
  [/(\w+)\[\]/y, m => `An array: many ${m[1]} ${TYPES[m[1]] ? 'values' : 'objects'} under one name.`],
  [/\b[sa]\.toString\(\)/y, m => m[0][0] === 'a' ? 'Runs the version of the object that is really in a, not the one of the type Animal.' : 'Gives the object as text, in the way its class describes.'],
  [/s\.substring\((\d+)(?:, (\d+))?\)/y, m => m[2] ? `The characters from index ${m[1]} up to, but not including, index ${m[2]}.` : `Everything from index ${m[1]} to the end.`],
  [/s\.replace\("(\w)", "(\w)"\)/y, m => `A copy in which every “${m[1]}” becomes “${m[2]}”. s itself does not change.`],
  [/s\.(\w+)\((?:"[^"]*"(?:, "[^"]*")?|\d*)\)/y, m => TEXT[m[1]] || ''],
  [/(\w+)\.mark/y, m => `The mark that belongs to ${m[1]}.`],
];
const SIGNS = {
  '==': 'Asks if two values are equal. One = stores a value, two == compare.', '!=': 'Asks if two values are different.',
  '<=': 'Is the left side smaller than or equal to the right side?', '>=': 'Is the left side greater than or equal to the right side?', '<': 'Is the left side smaller than the right side?', '>': 'Is the left side greater than the right side?',
  '%': 'Modulo: what is left over after dividing.', '/': 'Divides. With two whole numbers, the decimal part is dropped.', '*': 'Multiplies.',
};

function parts(code) {
  const out = [], open = [];
  let pos = 0, pairs = 0, head = 'block';
  const put = (text, tip, pair) => { out.push([text, tip || '', pair]); pos += text.length; };
  const at = re => { re.lastIndex = pos; return re.exec(code); };
  outer: while (pos < code.length) {
    const before = code.slice(0, pos), c = code[pos];
    let m = at(/\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\//y);
    if (m) { put(m[0]); continue; }
    if ((m = at(/"(?:\\.|[^"\\])*"/y))) { put(m[0], 'A String: text goes between double quotes.'); continue; }
    if ((m = at(/'(?:\\.|[^'\\])'/y))) { put(m[0], 'A char: one character goes between single quotes.'); continue; }
    // for (start; test; step)
    if ((m = at(/for( ?\()([^;()]*)(; )([^;]*)(; )([^)]*)/y))) {
      const v = /(\w+) = (.*)/.exec(m[2]), last = /n - i - 1/.test(m[4]);
      head = 'loop';
      put('for', 'Repeats code a set number of times. The brackets hold three things: where to start, when to go on, and what to do after each round.');
      put(m[1]); put(m[2], `The start. ${v[1]} is ${v[2]} in the first round.`);
      put(m[3]); put(m[4], `The test. The loop goes on while this is true.${last ? ' After every pass one more value is in its place at the end, so there is less to check.' : ''}`);
      put(m[5]); put(m[6], `The step. ${v[1]} goes up by 1 after every round.`);
      continue;
    }
    if ((m = at(/for( \()(\w+)( )(\w+)( )(:)( )(\w+)/y))) {
      head = 'loop';
      put('for', `Goes through ${m[8]} from the first item to the last. This is called a for-each loop.`);
      put(m[1]); put(m[2], `Every item is ${held(m[2])}.`); put(m[3]); put(m[4], `The item of this round. In the next round, ${m[4]} is the next item.`);
      put(m[5]); put(':', `Read it as “in”: for each ${m[2]} ${m[4]} in ${m[8]}.`); put(m[7]); put(m[8], 'The array to go through.');
      continue;
    }
    // what an opening bracket belongs to
    if ((m = at(/class (\w+)/y))) head = 'class ' + m[1];
    else if ((m = at(/(else if|if|else|while|do|switch|try|catch|finally)\b/y))) head = { while: 'loop', do: 'loop' }[m[1]] || m[1] + ' block';
    for (const [re, tip] of PHRASES) if ((m = at(re)) && !/\w$/.test(before)) {
      if (m[0] === 'main') head = 'main method';
      const t = m[0].trimEnd(); put(t, tip(m)); continue outer;
    }
    if ((m = at(/[A-Za-z_]\w*/y))) {
      const w = m[0], type = /(?:^|[\s(])([A-Za-z]\w*(?:\[\])*)\s+$/.exec(before), after = code.slice(pos + w.length), t = type && type[1];
      if (TYPES[w]) put(w, `The type ${w} holds ${TYPES[w]}.`);
      else if (WORDS[w]) { if (w === 'methodName') head = 'method'; put(w, WORDS[w]); }
      else if (after[0] === '(' && t === 'public') { head = 'constructor'; put(w, `The constructor. It has the name of the class and no return type, and it runs when you write new ${w}(…).`); }
      else if (after[0] === '(' && t) { head = w + ' method'; put(w, w === 'toString' ? 'The method that gives the object as text. Java also uses it when you print the object.' : `Makes a method called ${w}. The code in it runs when you call it.`); }
      else if (/^ \w+[,)]/.test(after) && /^[A-Z]/.test(w)) put(w, `The type of this parameter: ${held(w)}.`);
      else if (/^ \w+ [=:;]/.test(after) && /^[A-Z]/.test(w)) put(w, w === 'Animal' ? 'The type is the parent class, so the variable can hold any child of it, such as a Dog.' : `The type. The variable will hold ${held(w)}.`);
      else if (t && !/^(return|new|else)$/.test(t)) put(w, /^[,)]/.test(after) ? `A parameter: a value that is passed in. ${w} is ${held(t)}.` : /^class /.test((open[open.length - 1] || [])[1]) ? `Every ${open[open.length - 1][1].slice(6)} object has its own ${w}. It holds ${held(t)}.`
        : /\[\]/.test(t) ? 'The name you choose for the array.' : `The name you choose for the variable. It holds ${held(t)}.`);
      else put(w);
      continue;
    }
    if (c === '{') {
      const list = /[={,]\s*$/.test(before), p = pairs++;
      open.push([list, head, p]);
      put(c, list ? (open.length > 1 && open[open.length - 2][0] ? 'One row of the table.' : 'The values of the array go between these brackets, with commas between them.') : `The ${head} starts here and goes on to the matching }.`, p);
      continue;
    }
    if (c === '}') { const [list, h, p] = open.pop() || []; put(c, h ? list ? 'The end of the values.' : `The end of the ${h}.` : '', p); continue; }
    if (c === ';') { put(c, 'Ends the statement, like the full stop of a sentence.'); continue; }
    if ((m = at(/==|!=|<=|>=|[<>%*/]/y))) { put(m[0], SIGNS[m[0]]); continue; }
    if (c === '=') { put(c, /[\d]\s*$/.test(before) ? '' : 'Stores what is on the right in the variable on the left.'); continue; }
    if (c === '+') { put(c, /"\s*$/.test(before) || /^\+\s*"/.test(code.slice(pos)) ? 'Joins text and values into one String.' : 'Adds the two numbers.'); continue; }
    if ((m = at(/\d+(?:\.\d+)?/y))) { put(m[0]); continue; }
    put(c);
  }
  return out;
}

/* ── HTML and CSS ── */
const TAGS = { // [name, what it is for]
  html: ['page', 'The whole page goes inside this tag.'], head: ['head', 'Facts about the page, such as its title. They do not show on the page itself.'],
  title: ['title', 'The name that shows on the browser tab.'], body: ['body', 'Everything you see on the page goes in here.'],
  h1: ['heading', 'The main heading of the page, and the biggest one.'], h2: ['heading', 'A smaller heading, one level below h1.'], p: ['paragraph', 'A paragraph of text.'],
  button: ['button', 'A button to click.'], div: ['div', 'A box that keeps things together, so that CSS can style them as one.'],
};
const PROPS = {
  color: 'The colour of the text.', 'font-size': 'How big the text is.', background: 'What is behind the text, here a colour.', 'border-radius': 'How round the corners are.',
  padding: 'The space inside the box, between its edge and what is in it.', 'box-shadow': 'A shadow around the box.', display: 'How the things inside are laid out.',
  gap: 'The space between the things inside.', 'justify-content': 'Where the things inside go, from left to right.',
};
const VALUES = [
  [/#[0-9a-f]{6}\b/y, () => 'A hex colour: two characters each for red, green and blue, from 00 (none) to ff (full).'],
  [/rgb\((\d+), (\d+), (\d+)\)/y, m => `A colour made of ${m[1]} red, ${m[2]} green and ${m[3]} blue. Each number goes from 0 to 255.`],
  [/rgba\(\d+, ?\d+, ?\d+, ?([\d.]+)\)/y, m => `Red, green and blue, and then how solid the colour is: 0 is see-through and 1 is solid. ${m[1]} is ${m[1] * 100}% solid.`],
  [/0 (\d+)px (\d+)px/y, m => `The shadow moves 0 sideways and ${m[1]} pixels down, and its edge is blurred over ${m[2]} pixels.`],
  [/1rem\b/y, () => 'The normal text size of the page.'], [/(\d+)rem\b/y, m => `${m[1]} times the normal text size of the page.`],
  [/(\d+)px\b/y, m => `${m[1]} pixels. A pixel is one of the tiny dots on a screen.`],
  [/flex\b/y, () => 'Puts the things inside next to each other in a row.'], [/center\b/y, () => 'In the middle.'], [/(?:red|white)\b/y, () => 'A colour that CSS knows by name.'],
];
function web(code) {
  const out = [], open = []; let pos = 0, pairs = 0, inside = '';
  const put = (text, tip, pair) => { out.push([text, tip || '', pair]); pos += text.length; };
  const at = re => { re.lastIndex = pos; return re.exec(code); };
  while (pos < code.length) {
    let m = at(/\s+|<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//y);
    if (m) { put(m[0]); continue; }
    if ((m = at(/<!DOCTYPE html>/y))) { put(m[0], 'Tells the browser that this is a modern HTML page. It is always the first line.'); continue; }
    if ((m = at(/<\/(\w+)>/y))) { put(m[0], `The end of the ${TAGS[m[1]][0]}. A closing tag has a slash.`, open.pop()); continue; }
    if ((m = at(/<(\w+)( )(class="(\w+)")(>)/y))) {
      const p = pairs++; open.push(p);
      put('<' + m[1], TAGS[m[1]][1], p); put(' '); put(m[3], `Gives this ${TAGS[m[1]][0]} the class ${m[4]}. In CSS, .${m[4]} is how you find it.`); put('>', '', undefined);
      continue;
    }
    if ((m = at(/<(\w+)>/y))) { const p = pairs++; open.push(p); put(m[0], TAGS[m[1]][1], p); continue; }
    if (open.length && !inside && (m = at(/[^<]+/y))) { put(m[0]); continue; }
    if ((m = at(/([.]?)([\w-]+)( )(?=\{)/y))) {
      inside = m[1] + m[2];
      put(inside, m[1] ? `The dot means class. These styles go to everything with class="${m[2]}".` : `The selector: these styles go to every ${m[2]} on the page.`); put(' ');
      open.push(pairs); put('{', `The styles for ${inside} start here and go on to the matching }.`, pairs++);
      continue;
    }
    if (code[pos] === '}') { put('}', `The end of the styles for ${inside}.`, open.pop()); inside = ''; continue; }
    if ((m = at(/([a-z-]+)(?=:)/y))) { put(m[0], PROPS[m[0]]); continue; }
    if (code[pos] === ';') { put(';', 'Ends this style, so that the next one can start.'); continue; }
    const v = VALUES.find(([re]) => (m = at(re)));
    if (v) put(m[0], v[1](m)); else put(code[pos]);
  }
  return out;
}

/* ── The page ── */
const WINDOW = '.les-code,.tut-code,.wt-code';
let tip, now = null, timer = 0, on = true;
/* Off: plain code again, with no lines, no explanations and nothing for the keyboard to stop at. */
function turn(v) {
  on = v; hide();
  document.documentElement.classList.toggle('xp-off', !on);
  document.querySelectorAll('.xp-switch').forEach(b => b.setAttribute('aria-checked', on));
  document.querySelectorAll(WINDOW).forEach(mark);
}
function mark(block) {
  const bits = block.querySelectorAll('.xp');
  if (!bits.length) return;
  bits.forEach((b, i) => { if (on) { b.setAttribute('role', 'button'); b.tabIndex = i ? -1 : 0; } else { b.removeAttribute('role'); b.removeAttribute('tabindex'); } });
  if (on) { block.setAttribute('role', 'group'); block.setAttribute('aria-label', (block.matches('.wt-code') ? 'Web' : 'Java') + ' code. Use the arrow keys to hear what each part does.'); }
  else { block.removeAttribute('role'); block.removeAttribute('aria-label'); }
}
const touch = () => matchMedia('(hover:none)').matches;
function hide() {
  clearTimeout(timer);
  if (!now) return;
  now.block.querySelectorAll('.on').forEach(x => x.classList.remove('on'));
  now.bit.removeAttribute('aria-describedby'); now = null; tip.hidden = true;
}
function show(bit) {
  clearTimeout(timer);
  if (!on || (now && now.bit === bit)) return;
  hide();
  const block = bit.closest(WINDOW);
  if (!tip) {
    tip = document.createElement('div'); tip.id = 'ml-explain'; tip.setAttribute('role', 'tooltip'); tip.dataset.mlNoTheme = '';
    tip.addEventListener('pointerenter', () => clearTimeout(timer)); tip.addEventListener('pointerleave', later);
    document.body.append(tip);
  }
  now = { bit, block };
  (bit.dataset.pair ? block.querySelectorAll(`[data-pair="${bit.dataset.pair}"]`) : [bit]).forEach(x => x.classList.add('on'));
  tip.textContent = bit.dataset.tip; tip.hidden = false; bit.setAttribute('aria-describedby', tip.id);
  // under the word, or above it when there is no room; never past the edge of the screen
  const r = bit.getBoundingClientRect(), b = block.getBoundingClientRect(), W = document.documentElement.clientWidth, H = innerHeight;
  const x = Math.max(r.left, b.left), low = r.bottom + 8 + tip.offsetHeight > H - (touch() ? 76 : 8);
  tip.style.width = '';
  if (touch()) { // on a phone or tablet: under the whole window, so that no code is covered
    tip.style.width = Math.min(b.width, 560) + 'px';
    if (b.bottom + 6 + tip.offsetHeight < H - 76) { tip.style.left = b.left + 'px'; tip.style.top = b.bottom + 6 + 'px'; return; }
  }
  tip.style.left = Math.max(8, Math.min(x, W - tip.offsetWidth - 8)) + 'px';
  tip.style.top = (low ? Math.max(8, r.top - tip.offsetHeight - 8) : r.bottom + 8) + 'px';
}
function later() { clearTimeout(timer); timer = setTimeout(hide, 180); }

function wire(block) {
  if (block.querySelector('[style],.err-line,.xp')) return false;
  const bits = [], code = block.textContent, html = block.matches('.wt-code');
  // the colours the page gave the code stay: which class every character has
  const cls = [], w = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) for (let i = 0; i < n.length; i++) cls.push(n.parentNode === block ? '' : n.parentNode.className);
  let at = 0;
  const words = (to, text) => { for (let i = 0; i < text.length;) { let j = i; while (j < text.length && cls[at + j] === cls[at + i]) j++; const x = document.createTextNode(text.slice(i, j)); if (cls[at + i]) { const s = document.createElement('span'); s.className = cls[at + i]; s.append(x); to.append(s); } else to.append(x); i = j; } at += text.length; };
  block.textContent = '';
  (html ? web : parts)(code).forEach(([text, say, pair]) => {
    if (!say) { words(block, text); return; }
    const s = document.createElement('span');
    s.className = 'xp'; words(s, text); s.dataset.tip = say;
    if (pair !== undefined) s.dataset.pair = pair;
    bits.push(s); block.append(s);
  });
  if (!bits.length) return false;
  mark(block);
  const go = i => { const n = bits[Math.max(0, Math.min(bits.length - 1, i))]; bits.forEach(b => { b.tabIndex = b === n ? 0 : -1; }); return n; };
  block.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest('.xp'); if (b) { clearTimeout(timer); timer = setTimeout(show, now ? 40 : 120, b); } else later(); });
  block.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') later(); });
  block.addEventListener('focusin', e => { if (e.target.matches('.xp:focus-visible')) show(e.target); });
  block.addEventListener('focusout', hide);
  block.addEventListener('click', e => {
    if (!on) return;
    let b = e.target.closest('.xp');
    if (!b) { // a finger just beside a small sign
      const d = bits.map(x => { const r = x.getBoundingClientRect(); return Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)); }), k = Math.min(...d);
      if (k < 14) b = bits[d.indexOf(k)];
    }
    if (!b) { hide(); return; }
    if (now && now.bit === b && touch()) hide(); else { go(bits.indexOf(b)); show(b); }
  });
  block.addEventListener('keydown', e => {
    const i = bits.indexOf(document.activeElement), to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: bits.length - 1 }[e.key];
    if (i < 0) return;
    if (to !== undefined) { e.preventDefault(); e.stopPropagation(); const n = go(to); n.focus(); n.scrollIntoView({ block: 'nearest', inline: 'nearest' }); show(n); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); show(bits[i]); }
  });
  return true;
}

function explain(box) {
  hide();
  const seen = new Set();
  [...box.querySelectorAll(WINDOW)].filter(wire).forEach(block => { // one switch in every step of a lesson, above its first window
    const step = block.closest('.tut-slide,.wt-slide') || box;
    if (seen.has(step)) return;
    seen.add(step);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'xp-switch'; b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', on);
    b.innerHTML = '<i aria-hidden="true"></i><span></span>'; b.lastChild.textContent = `Explain the code when I ${touch() ? 'tap' : 'point at'} it`;
    b.addEventListener('click', () => { turn(!on); try { localStorage.setItem('ml-explain', on ? 'on' : 'off'); } catch (e) { /* private window: lasts until the page closes */ } });
    block.before(b); // above, because on a phone the explanation stands below the window
  });
}
explain.parts = parts; explain.web = web;
if (typeof module !== 'undefined') { module.exports = explain; return; }
window.MLExplain = explain;
try { on = localStorage.getItem('ml-explain') !== 'off'; } catch (e) { /* on */ }
document.documentElement.classList.toggle('xp-off', !on);
document.addEventListener('pointerdown', e => { if (now && !e.target.closest(WINDOW + ',#ml-explain')) hide(); }, true);
document.addEventListener('scroll', e => { if (now && e.target !== tip) hide(); }, true);
addEventListener('resize', hide);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && now) { e.stopPropagation(); hide(); } }, true); // Escape closes the explanation first, not the lesson
})();
