// Grade 5 Math Magician, Chapter 1 sims (whole numbers). Each is (L, root) => void and may only use window.G4.

/* 101 Skip-count trail: pick an interval and a direction, fill in the two missing numbers. */
exports.s101 = function (L, root) {
  const { q, rnd, num, fmt, shuffle } = window.G4;
  const STEPS = [25, 50, 100, 250, 1000, 10000];
  const trail = q(root, 'trail'), out = q(root, 'out');
  let step = 25, dir = 1, seq = [], gaps = [];
  q(root, 'steps').innerHTML = STEPS.map(s => '<button class="g4-btn ghost" data-s="' + s + '">' + L.inS(fmt(s)) + '</button>').join('');
  q(root, 'dir').innerHTML = '<button class="g4-btn ghost" data-d="1">' + L.fwd + '</button><button class="g4-btn ghost" data-d="-1">' + L.back + '</button>';
  function fresh() {
    root.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === step));
    root.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === dir));
    const max = step >= 10000 ? 900000 : step >= 1000 ? 99000 : step >= 250 ? 30000 : 12000;
    const s = rnd(step * 6, max - step * 6);
    seq = [0, 1, 2, 3, 4, 5].map(i => s + dir * i * step);
    gaps = shuffle([1, 2, 3, 4, 5]).slice(0, 2);
    trail.innerHTML = seq.map((n, i) => gaps.includes(i)
      ? '<input class="g4-input" data-i="' + i + '" inputmode="numeric" aria-label="' + L.box + '" style="width:118px">'
      : '<span class="g4-big" style="font-size:24px">' + fmt(n) + '</span>').join('<span aria-hidden="true" style="opacity:.45;font-size:22px">;</span>');
    out.className = 'g4-out'; out.innerHTML = L.ask(fmt(step), dir);
  }
  function check() {
    const wrong = gaps.filter(i => {
      const inp = trail.querySelector('[data-i="' + i + '"]'), ok = num(inp.value) === seq[i];
      inp.style.borderColor = ok ? '#22c55e' : '#f43f5e';
      return !ok;
    });
    if (!wrong.length) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(step), dir); }
    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(fmt(step), dir); }
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.s) { step = +b.dataset.s; fresh(); }
    else if (b.dataset.d) { dir = +b.dataset.d; fresh(); }
    else if (b.dataset.k === 'check') check();
    else if (b.dataset.k === 'new') fresh();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });
  fresh();
};

/* 102 Place-value builder: build the target number digit by digit in a 6-column chart. */
exports.s102 = function (L, root) {
  const { q, rnd, fmt, shuffle } = window.G4;
  const P = [100000, 10000, 1000, 100, 10, 1];
  const grid = q(root, 'grid'), out = q(root, 'out'), tgt = q(root, 'target'), live = q(root, 'live');
  let d = [0, 0, 0, 0, 0, 0], want = [], target = 0;
  const val = () => d.reduce((a, x, i) => a + x * P[i], 0);
  const expanded = n => P.map(p => Math.floor(n / p) % 10 * p).filter(v => v).map(fmt).join(' + ') || '0';
  function draw() {
    grid.innerHTML = '<table class="g4-chart" style="border-spacing:3px;margin:0 auto"><tr>' + L.cols.map(c => '<th style="padding:2px 4px">' + c + '</th>').join('') + '</tr><tr>' +
      d.map((x, i) => '<td style="min-width:0;padding:4px 2px;font-size:26px"><button class="g4-btn ghost" data-up="' + i + '" aria-label="' + L.up + ' ' + L.names[i] + '" style="padding:2px 9px;font-size:14px">▲</button><div style="padding:4px 0">' + x + '</div><button class="g4-btn ghost" data-dn="' + i + '" aria-label="' + L.dn + ' ' + L.names[i] + '" style="padding:2px 9px;font-size:14px">▼</button></td>').join('') + '</tr></table>';
    live.innerHTML = '<b>' + fmt(val()) + '</b> = ' + expanded(val());
  }
  function fresh() {
    want = [rnd(1, 9)].concat([0, 0, 0, 0, 0].map(() => rnd(0, 9)));
    want[rnd(1, 5)] = 0;
    target = want.reduce((a, x, i) => a + x * P[i], 0);
    const idx = shuffle([0, 1, 2, 3, 4, 5].filter(i => want[i]));
    tgt.innerHTML = Math.random() < 0.5 ? idx.map(i => fmt(want[i] * P[i])).join(' + ') : idx.map(i => want[i] + ' ' + L.names[i]).join(', ');
    d = [0, 0, 0, 0, 0, 0]; out.className = 'g4-out'; out.innerHTML = L.ask; draw();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.up) { const i = +b.dataset.up; d[i] = (d[i] + 1) % 10; draw(); }
    else if (b.dataset.dn) { const i = +b.dataset.dn; d[i] = (d[i] + 9) % 10; draw(); }
    else if (b.dataset.k === 'check') {
      const i = d.findIndex((x, k) => x !== want[k]);
      if (i < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(target)); }
      else { out.className = 'g4-out bad'; out.innerHTML = L.bad(L.names[i], d[i], want[i]); }
    } else if (b.dataset.k === 'new') fresh();
  });
  fresh();
};

/* 103 Line them up: tap look-alike 6-digit numbers in order; a wrong tap says which place decides. */
exports.s103 = function (L, root) {
  const { q, rnd, fmt, shuffle } = window.G4;
  const pool = q(root, 'pool'), done = q(root, 'done'), out = q(root, 'out');
  let nums = [], order = [], pos = 0, small = true;
  function fresh() {
    const base = String(rnd(100000, 999999)).split('');
    const set = new Set([base.join('')]);
    for (const [a, b] of shuffle([[1, 2], [2, 3], [3, 4], [4, 5], [1, 3], [2, 4]])) {
      const c = base.slice(); [c[a], c[b]] = [c[b], c[a]];
      set.add(c.join('')); if (set.size === 4) break;
    }
    while (set.size < 4) set.add(String(+base.join('') + rnd(1, 9) * 10));
    nums = shuffle([...set].map(Number)); small = Math.random() < 0.6;
    order = nums.slice().sort((x, y) => small ? x - y : y - x); pos = 0;
    pool.innerHTML = nums.map(n => '<button class="g4-btn" data-n="' + n + '" style="font-size:22px">' + fmt(n) + '</button>').join('');
    done.innerHTML = ''; out.className = 'g4-out'; out.innerHTML = small ? L.askSmall : L.askBig;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'new') return fresh();
    if (!b.dataset.n || b.disabled) return;
    const n = +b.dataset.n, right = order[pos];
    if (n === right) {
      b.disabled = true; pos++;
      done.innerHTML += (pos > 1 ? ' <span style="opacity:.85">' + (small ? '&lt;' : '&gt;') + '</span> ' : '') + '<b>' + fmt(n) + '</b>';
      if (pos === order.length) { out.className = 'g4-out good'; out.innerHTML = L.good; }
      else { out.className = 'g4-out'; out.innerHTML = L.next; }
    } else {
      const a = String(n), c = String(right), i = [...a].findIndex((x, k) => x !== c[k]);
      out.className = 'g4-out bad'; out.innerHTML = L.why(fmt(right), fmt(n), L.names[i], c[i], a[i], small);
    }
  });
  fresh();
};

/* 104 Round it: a number sits on a number line between two multiples; tap the one it rounds to. */
exports.s104 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const svg = q(root, 'svg'), out = q(root, 'out'), pick = q(root, 'pick');
  let base = 10, n = 0, lo = 0;
  q(root, 'bases').innerHTML = [5, 10, 100, 1000].map(b => '<button class="g4-btn ghost" data-b="' + b + '">' + L.toB(fmt(b)) + '</button>').join('');
  function fresh() {
    root.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.b === base));
    const range = { 5: [101, 9999], 10: [1001, 99999], 100: [10001, 99999], 1000: [100001, 999999] }[base];
    do { n = rnd(range[0], range[1]); } while (n % base === 0);
    if (base > 5 && Math.random() < 0.25) n = Math.floor(n / base) * base + base / 2;
    lo = Math.floor(n / base) * base;
    const hi = lo + base, X = v => 55 + (v - lo) / base * 290, ticks = base === 5 ? 5 : 10;
    let h = '<line x1="45" y1="100" x2="355" y2="100" stroke="rgba(226,232,240,.55)" stroke-width="3"/>';
    for (let k = 0; k <= ticks; k++) { const x = 55 + k * 290 / ticks, big = k === 0 || k === ticks; h += '<line x1="' + x + '" y1="' + (big ? 86 : 93) + '" x2="' + x + '" y2="' + (big ? 114 : 107) + '" stroke="#e2e8f0" stroke-width="' + (big ? 3 : 2) + '"/>'; }
    if (base > 5) h += '<line x1="200" y1="80" x2="200" y2="120" stroke="#fbbf24" stroke-width="3" stroke-dasharray="5 4"/><text x="200" y="170" text-anchor="middle" fill="#fbbf24" font-size="19">' + L.half + ' ' + fmt(lo + base / 2) + '</text>';
    h += '<text x="55" y="143" text-anchor="middle" fill="#fff" font-size="24" font-weight="800">' + fmt(lo) + '</text><text x="345" y="143" text-anchor="middle" fill="#fff" font-size="24" font-weight="800">' + fmt(hi) + '</text>';
    h += '<circle cx="' + X(n) + '" cy="100" r="10" fill="#9ed43c"/><text x="' + Math.min(320, Math.max(80, X(n))) + '" y="68" text-anchor="middle" fill="#d9f99d" font-size="28" font-weight="900">' + fmt(n) + '</text>';
    svg.innerHTML = h;
    pick.innerHTML = [lo, hi].map(v => '<button class="g4-btn" data-r="' + v + '">' + fmt(v) + '</button>').join('');
    out.className = 'g4-out'; out.innerHTML = L.ask(fmt(n), fmt(base));
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.b) { base = +b.dataset.b; fresh(); }
    else if (b.dataset.r) {
      const r = n - lo >= base / 2 ? lo + base : lo, half = n - lo === base / 2;
      const ok = +b.dataset.r === r;
      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = L.res(ok, fmt(n), fmt(base), fmt(r), half);
    } else if (b.dataset.k === 'new') fresh();
  });
  fresh();
};

/* 105 Odd or even? Predict the answer's type before it is worked out, then see the rule. */
exports.s105 = function (L, root) {
  const { q, rnd, fmt } = window.G4;
  const expr = q(root, 'expr'), out = q(root, 'out'), sc = q(root, 'score');
  let a = 0, b = 0, op = '+', res = 0, answered = false, right = 0, tries = 0;
  function fresh() {
    op = ['+', '−', '×'][rnd(0, 2)];
    if (op === '×') { a = rnd(12, 999); b = rnd(2, 9); } else { a = rnd(100, 999); b = rnd(100, 999); if (op === '−' && b > a) [a, b] = [b, a]; }
    res = op === '+' ? a + b : op === '−' ? a - b : a * b; answered = false;
    expr.innerHTML = fmt(a) + ' ' + op + ' ' + fmt(b);
    out.className = 'g4-out'; out.innerHTML = L.ask;
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.p && !answered) {
      answered = true; tries++;
      const odd = res % 2 === 1, ok = (t.dataset.p === 'odd') === odd; if (ok) right++;
      expr.innerHTML = fmt(a) + ' ' + op + ' ' + fmt(b) + ' = ' + fmt(res);
      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = L.res(ok, odd, a % 2 === 1, op, b % 2 === 1);
      sc.textContent = L.score(right, tries);
    } else if (t.dataset.k === 'new') fresh();
  });
  fresh();
};
