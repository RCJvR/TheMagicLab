// ============================================================
// THE MAGIC LAB — HTML table tools (Computer Codex, Unit 6)
// A lesson places <div data-ct="demo"><pre>code</pre></div> (data-css styles it;
// data-html is the page to show when the code is only CSS), data-ct="builder"
// or data-ct="practice" in its content; Computer Codex calls
// CodexTables.mountAll(root) after rendering.
// Every preview is a real page in a sandboxed frame that cannot run scripts,
// so what learners see is what the browser makes of that exact code.
// ============================================================
(function () {
  'use strict';
  if (window.CodexTables) return;

  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const PAGE = '<!DOCTYPE html><style>html{background:#fff;color:#111}body{margin:14px;font:16px "Times New Roman",serif}</style>';

  function browser(title) {
    const box = document.createElement('div');
    box.className = 'browser-mockup ct-browser';
    box.innerHTML = `<div class="browser-tabs"><div class="browser-tab active">${esc(title)}</div></div><iframe sandbox="allow-same-origin" title="How the browser shows ${esc(title)}"></iframe>`;
    const f = box.querySelector('iframe');
    const fit = () => { try { f.style.height = Math.min(420, Math.max(70, f.contentDocument.documentElement.offsetHeight)) + 'px'; } catch (e) { /* frame not ready */ } };
    f.addEventListener('load', fit);
    window.addEventListener('resize', function r() { if (!f.isConnected) { window.removeEventListener('resize', r); return; } fit(); });
    box.show = code => { f.srcdoc = PAGE + code; };
    return box;
  }

  // ── Code with the real result underneath ─────────────────────────────
  function demo(host) {
    const pre = host.querySelector('pre'), b = browser(host.dataset.title || 'table.html');
    host.classList.add('visual-box');
    pre.className = 'ct-code';
    host.appendChild(b);
    b.show((host.dataset.css ? `<style>${host.dataset.css}</style>` : '') + (host.dataset.html || pre.textContent));
  }

  // ── Table builder ────────────────────────────────────────────────────
  const HEADS = ['Day', 'Activity', 'Time', 'Venue'];
  const ROWS = [['Monday', 'Robotics', '14:30', 'Lab 2'], ['Tuesday', 'Chess', '14:00', 'Library'], ['Wednesday', 'Hockey', '15:00', 'Field'], ['Thursday', 'Choir', '14:15', 'Hall'], ['Friday', 'Drama', '13:45', 'Hall']];

  function builder(host) {
    host.className = 'el-tool';
    const range = (k, label, min, max, v) => `<label>${label}: <output data-o="${k}">${v}</output><input type="range" data-i="${k}" min="${min}" max="${max}" value="${v}"></label>`;
    const tick = (k, label, on) => `<label class="ct-tick"><input type="checkbox" data-i="${k}"${on ? ' checked' : ''}> ${label}</label>`;
    host.innerHTML = `<div class="el-tool-title">Try it: build a table</div>
      <p class="el-tool-lead">Change one thing at a time. Watch which lines of code appear, and what they do to the table.</p>
      <div class="el-controls">${range('r', 'Data rows', 1, 5, 2)}${range('c', 'Columns', 1, 4, 2)}${range('p', 'Padding (px)', 0, 20, 0)}</div>
      <div class="ct-ticks">${tick('h', 'Heading row', true)}${tick('b', 'Borders', false)}${tick('x', 'Collapse borders', false)}${tick('g', 'Heading colour', false)}</div>
      <pre class="ct-code ct-tall" tabindex="0" aria-label="The HTML and CSS of the table"></pre><div data-x="view"></div><div class="el-out" aria-live="polite"></div>`;
    const b = browser('activities.html'), q = s => host.querySelector(s);
    q('[data-x=view]').replaceWith(b);
    const draw = () => {
      const n = k => +q(`[data-i=${k}]`).value, on = k => q(`[data-i=${k}]`).checked;
      ['r', 'c', 'p'].forEach(k => { q(`[data-o=${k}]`).textContent = n(k); });
      q('[data-i=x]').disabled = !on('b'); q('[data-i=g]').disabled = !on('h');
      const r = n('r'), c = n('c'), css = [], cell = [];
      if (on('b') && on('x')) css.push('table { border-collapse: collapse; }');
      if (on('b')) cell.push('  border: 1px solid black;');
      if (n('p')) cell.push(`  padding: ${n('p')}px;`);
      if (cell.length) css.push('th, td {\n' + cell.join('\n') + '\n}');
      if (on('h') && on('g')) css.push('th { background-color: rgb(200, 225, 245); }');
      const row = (tag, cells) => '    <tr>\n' + cells.slice(0, c).map(t => `      <${tag}>${t}</${tag}>\n`).join('') + '    </tr>\n';
      const code = (css.length ? '<style>\n' + css.join('\n') + '\n</style>\n\n' : '') + '<table>\n' +
        (on('h') ? '  <thead>\n' + row('th', HEADS) + '  </thead>\n' : '') +
        '  <tbody>\n' + ROWS.slice(0, r).map(x => row('td', x)).join('') + '  </tbody>\n</table>';
      q('.ct-code').textContent = code;
      b.show(code);
      const rows = r + (on('h') ? 1 : 0);
      q('.el-out').innerHTML = `<b>${rows}</b> ${rows === 1 ? 'row, so 1' : `rows, so ${rows}`} <code>&lt;tr&gt;</code>. <b>${c}</b> ${c === 1 ? 'column, so 1 cell' : `columns, so ${c} cells`} in every row. That makes ${rows} × ${c} = <b>${rows * c}</b> ${rows * c === 1 ? 'cell' : 'cells'}.`;
    };
    host.querySelectorAll('[data-i]').forEach(i => i.addEventListener('input', draw));
    draw();
  }

  // ── Write your own, with a checklist ─────────────────────────────────
  const START = '<style>\n\n</style>\n\n<table>\n  <thead>\n    <tr>\n      <th>Name</th>\n    </tr>\n  </thead>\n  <tbody>\n\n  </tbody>\n</table>';
  const ANSWER = `<style>
table {
  border-collapse: collapse;
}
th, td {
  border: 1px solid black;
  padding: 8px;
}
th {
  background-color: rgb(200, 225, 245);
}
</style>

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Job in the team</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Lerato</td>
      <td>Programmer</td>
    </tr>
    <tr>
      <td>Johan</td>
      <td>Builder</td>
    </tr>
    <tr>
      <td>Aisha</td>
      <td>Driver</td>
    </tr>
  </tbody>
</table>`;

  // Opening and closing tags are counted in the typed code, because a browser
  // quietly repairs missing ones and would hide the mistake.
  function tagTrouble(code) {
    const src = code.replace(/<!--[\s\S]*?-->/g, '').replace(/<style[\s\S]*?<\/style>/gi, ''), stack = [];
    const re = /<(\/?)(table|thead|tbody|tfoot|tr|th|td)\b[^<>]*>/gi;
    let m;
    while ((m = re.exec(src))) {
      const t = m[2].toLowerCase();
      if (!m[1]) { stack.push(t); continue; }
      const open = stack.pop();
      if (open !== t) return open ? `<${open}> is not closed before </${t}>.` : `</${t}> has no opening tag.`;
    }
    return stack.length ? `<${stack[stack.length - 1]}> is never closed.` : '';
  }

  function check(doc, code) {
    const table = doc.querySelector('table'), all = s => table ? [...table.querySelectorAll(s)] : [];
    const head = all('thead tr'), body = all('tbody tr'), filled = t => t.textContent.trim() !== '';
    const span = r => [...r.cells].reduce((n, c) => n + c.colSpan, 0);
    const rows = all('tr'), cols = rows.length ? span(rows[0]) : 0;
    const cells = all('th, td'), win = doc.defaultView, css = c => win.getComputedStyle(c);
    const trouble = tagTrouble(code);
    // an unclosed <tbody> is added by the browser, so look for it in the typed code too
    const typed = t => new RegExp('<' + t + '\\b', 'i').test(code);
    const every = fn => cells.length > 0 && cells.every(fn);
    return [
      ['A heading row in <thead>, with at least 2 <th> cells', typed('thead') && head.length > 0 && head[0].querySelectorAll('th').length >= 2 && [...head[0].cells].every(filled)],
      ['At least 3 rows of data in <tbody>, using <td>', typed('tbody') && body.filter(r => r.querySelector('td') && [...r.cells].every(filled)).length >= 3],
      ['The same number of cells in every row', rows.length > 1 && cols > 0 && rows.every(r => span(r) === cols)],
      ['Every table tag is closed, in the right order', !!table && !trouble, trouble],
      ['CSS: a border around every cell', every(c => parseFloat(css(c).borderTopWidth) > 0 && css(c).borderTopStyle !== 'none')],
      ['CSS: padding of at least 4px in every cell', every(c => parseFloat(css(c).paddingTop) >= 4 && parseFloat(css(c).paddingLeft) >= 4)],
      ['CSS: a background colour on the heading cells', all('thead th').length > 0 && all('thead th').every(c => [c, c.parentNode, c.parentNode.parentNode, table].some(e => !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(css(e).backgroundColor)))],
    ];
  }

  function practice(host) {
    host.className = 'el-tool';
    host.innerHTML = `<div class="el-tool-title">Your turn: write a table</div>
      <p class="el-tool-lead">Make a table of your team or your friends: at least 2 columns and 3 rows of data, styled with CSS. The list ticks itself off as you type.</p>
      <textarea class="ct-code ct-edit" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Type your HTML and CSS here"></textarea>
      <div data-x="view"></div><ul class="ct-checks"></ul><div class="el-out" data-x="done" aria-live="polite"></div>
      <div class="el-btns"><button type="button" class="el-btn" data-b="reset">Start again</button><button type="button" class="el-btn" data-b="answer">Show an example</button></div>`;
    const q = s => host.querySelector(s), ta = q('textarea'), b = browser('team.html'), frame = b.querySelector('iframe');
    q('[data-x=view]').replaceWith(b);
    let timer, mine = null;
    const run = () => b.show(ta.value);
    frame.addEventListener('load', () => {
      const doc = frame.contentDocument;
      if (!doc || !doc.body) return;
      const list = check(doc, ta.value), done = list.filter(x => x[1]).length;
      q('.ct-checks').innerHTML = list.map(([t, ok, why]) => `<li class="${ok ? 'ok' : ''}"><span class="ct-mark" aria-hidden="true">${ok ? '✓' : '○'}</span><span>${esc(t)}<span class="ct-sr">: ${ok ? 'done' : 'not yet'}</span>${!ok && why ? `<small>${esc(why)}</small>` : ''}</span></li>`).join('');
      const msg = done === list.length ? '<b>All done.</b> This table is complete and styled.' : `${done} of ${list.length} done`;
      if (q('[data-x=done]').innerHTML !== msg) q('[data-x=done]').innerHTML = msg;
    });
    ta.addEventListener('input', () => { if (mine !== null) { mine = null; q('[data-b=answer]').textContent = 'Show an example'; } clearTimeout(timer); timer = setTimeout(run, 350); });
    q('[data-b=reset]').addEventListener('click', () => { mine = null; q('[data-b=answer]').textContent = 'Show an example'; ta.value = START; run(); });
    q('[data-b=answer]').addEventListener('click', e => {
      if (mine === null) { mine = ta.value; ta.value = ANSWER; e.target.textContent = 'Back to my code'; }
      else { ta.value = mine; mine = null; e.target.textContent = 'Show an example'; }
      run();
    });
    ta.value = START;
    run();
  }

  const TOOLS = { demo, builder, practice };
  window.CodexTables = {
    mountAll(root) {
      root.querySelectorAll('[data-ct]').forEach(h => { if (!h._ct && TOOLS[h.dataset.ct]) { h._ct = true; TOOLS[h.dataset.ct](h); } });
    }
  };
})();
