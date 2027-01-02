// ============================================================
// THE MAGIC LAB — admin: site visits and engagement
// The "Visits" section of admin.html. Read-only: everything comes from
// admin_site_stats() (supabase-site-visits.sql), which checks for itself
// that the caller is the admin. Visits are counted by assets/visits.js.
// ============================================================
(function () {
  'use strict';
  const esc = (s) => window.escapeHtml(String(s ?? ''));
  const body = document.getElementById('visitsBody');
  let days = 30, loaded = false, turn = 0;

  const num = (n) => Number(n || 0).toLocaleString('en-ZA');
  const pct = (a, b) => (b ? Math.round((100 * a) / b) + '%' : '–');
  const dur = (s) => { s = Math.round(Number(s || 0)); return s < 60 ? s + ' s' : Math.floor(s / 60) + ' min' + (s < 600 && s % 60 ? ' ' + (s % 60) + ' s' : ''); };
  const day = (d, o) => new Date(d + 'T12:00:00').toLocaleDateString('en-ZA', o || { day: 'numeric', month: 'short' });
  const NAMES = { direct: 'Direct or unknown', tiktok: 'TikTok', youtube: 'YouTube', whatsapp: 'WhatsApp', 'ai-oracle': 'AI Oracle', 'wro-mat-planner': 'WRO mat planner', en: 'English', af: 'Afrikaans' };
  const name = (k) => NAMES[k] || (k.includes('.') ? k : k.replace(/(^|[-_])([a-z])/g, (m, a, b) => (a ? ' ' : '') + b.toUpperCase()));
  const page = (p) => (p === '/' ? 'Home page' : p.replace(/^\//, '').replace(/\.html$/, ''));
  const link = (p) => `<a class="vs-path" href="${esc(p)}" target="_blank" rel="noopener" title="${esc(p)}">${esc(page(p))}</a>`;

  const tile = (n, label, sub) => `<div class="stat"><div class="stat-num">${n}</div><div class="stat-label">${label}</div>${sub ? `<div class="vs-sub">${sub}</div>` : ''}</div>`;
  const table = (heads, rows) => rows.length
    ? `<div class="fn-table-wrap"><table class="fn-table"><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    : '<p class="fn-note">Nothing in this period yet.</p>';
  const was = (now, before) => `${num(before)} in the ${days} days before`;

  // One series of bars. rows: [{ label, tip, n, x }]; x is the text under the axis, if any.
  function chart(id, title, rows) {
    const top = Math.max(...rows.map((r) => r.n), 1);
    const pow = 10 ** Math.floor(Math.log10(top)), step = [1, 2, 4, 5, 10].map((m) => m * pow).find((m) => m >= top);
    const lines = step === 1 ? [1] : step % 2 ? [step] : [step / 2, step];
    return `<div class="vs-chart${rows.length > 45 ? ' vs-dense' : ''}"><div class="vs-plot" id="${id}" tabindex="0" role="img" aria-label="${esc(title)}. Use the left and right arrow keys to read each bar.">
      ${lines.map((v) => `<div class="vs-grid" style="bottom:${(100 * v) / step}%"><span>${num(v)}</span></div>`).join('')}
      ${rows.map((r) => `<div class="vs-col" data-tip="${esc(r.tip)}"><i style="height:${(100 * r.n) / step}%"></i>${r.x ? `<span class="vs-x">${esc(r.x)}</span>` : ''}</div>`).join('')}
    </div></div>`;
  }
  function wire(plot) {
    const cols = [...plot.querySelectorAll('.vs-col')], box = plot.parentElement;
    let at = -1, tip = null;
    const show = (i) => {
      cols[at]?.classList.remove('on');
      at = i;
      if (i < 0) { tip?.remove(); tip = null; return; }
      const c = cols[i];
      c.classList.add('on');
      if (!tip) { tip = document.createElement('div'); tip.className = 'vs-tip'; tip.setAttribute('role', 'status'); box.appendChild(tip); }
      const [v, l] = c.dataset.tip.split('|');
      tip.innerHTML = `<b>${esc(v)}</b><br>${esc(l)}`;
      const half = tip.offsetWidth / 2, x = plot.offsetLeft + c.offsetLeft + c.offsetWidth / 2;
      tip.style.left = Math.max(half, Math.min(box.clientWidth - half, x)) + 'px';
      tip.style.top = -tip.offsetHeight + 14 + 'px';
    };
    const over = (e) => { const r = plot.getBoundingClientRect(); show(Math.max(0, Math.min(cols.length - 1, Math.floor(((e.clientX - r.left) / r.width) * cols.length)))); };
    plot.addEventListener('pointermove', over);
    plot.addEventListener('pointerdown', over);
    plot.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(-1); });
    plot.addEventListener('blur', () => show(-1));
    plot.addEventListener('keydown', (e) => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (d) { e.preventDefault(); show(at < 0 ? cols.length - 1 : Math.max(0, Math.min(cols.length - 1, at + d))); }
      if (e.key === 'Escape') show(-1);
    });
  }

  function draw(d) {
    const n = d.now, p = d.prev, l = d.learners, daily = d.daily || [], any = !!d.since;
    const gap = daily.length <= 7 ? 1 : daily.length <= 30 ? 7 : 21;
    const bars = (key, one, many) => daily.map((r, i) => ({ n: r[key], tip: `${num(r[key])} ${r[key] === 1 ? one : many}|${day(r.d, { weekday: 'short', day: 'numeric', month: 'short' })}`, x: (daily.length - 1 - i) % gap === 0 && (i > 1 || daily.length <= 7) ? day(r.d, daily.length <= 7 ? { weekday: 'short' } : undefined) : '' }));
    const whole = any && d.since <= daily[0]?.d && Number(p.visits) > 0;
    const answers = l.right + l.wrong;
    const hourName = (h) => String(h).padStart(2, '0') + ':00';

    body.innerHTML = `
      ${any ? '' : '<p class="vs-wait">No visits counted yet. Counting starts once the counter is live, and visits from before then cannot be recovered. The learner figures lower down already work.</p>'}
      ${any && d.since > daily[0]?.d ? `<p class="fn-note">Visits have been counted since ${day(d.since, { day: 'numeric', month: 'long', year: 'numeric' })}.</p>` : ''}
      <div class="vs-tiles">
        ${tile(num(n.visits_today), 'Visits today')}
        ${tile(num(n.visits), 'Visits', whole ? was(n.visits, p.visits) : '')}
        ${tile(num(n.pages), 'Pages opened', n.visits ? (n.pages / n.visits).toFixed(1) + ' per visit' : '')}
        ${tile(n.visits ? dur(n.avg_secs) : '–', 'Active time per visit')}
        ${tile(pct(n.one_page, n.visits), 'Left after one page')}
        ${tile(num(n.signups), 'New accounts', was(n.signups, p.signups))}
        ${tile(pct(n.guest_signups, n.guests), 'Signed-out visits that became an account', n.guests ? `${num(n.guest_signups)} of ${num(n.guests)}` : '')}
      </div>

      <div class="fn-h">Visits each day</div>
      ${chart('vsVisits', 'Visits each day', bars('visits', 'visit', 'visits'))}

      <div class="fn-h">Where visitors come from</div>
      <p class="fn-note">This is the one to watch when you post or boost. “Direct or unknown” is a typed address, a bookmark, or an app that does not say, which WhatsApp often does not.</p>
      ${table(['Source', 'Visits', 'Pages per visit', 'Active time', 'New accounts'], d.sources.map((r) => [esc(name(r.source)), num(r.visits), r.pages, dur(r.secs), num(r.signups)]))}
      ${d.campaigns.length ? '<div class="fn-h">Posts and campaigns</div>' + table(['Campaign', 'Source', 'Visits', 'Pages per visit', 'Active time', 'New accounts'], d.campaigns.map((r) => [esc(r.campaign), esc(name(r.source)), num(r.visits), r.pages, dur(r.secs), num(r.signups)])) : ''}
      <p class="fn-note" style="margin-top:var(--space-3)">To tell two posts apart, give each its own link, for example <code>themagiclab.co.za/?utm_source=instagram&amp;utm_campaign=new-year</code>.</p>

      <div class="fn-h">Tools people open</div>
      ${table(['Tool', 'Visits', 'Pages opened', 'Active time per visit'], d.tools.map((r) => [esc(name(r.tool)), num(r.visits), num(r.pages), dur(r.secs)]))}

      <div class="fn-h">First page of a visit</div>
      <p class="fn-note">Where people arrive. A high share that leaves straight away means the page is not giving them a reason to go on.</p>
      ${table(['Page', 'Visits', 'Left after this page', 'New accounts'], d.landings.map((r) => [link(r.path), num(r.visits), pct(r.left_at_once, r.visits), num(r.signups)]))}
      <details class="vs-more"><summary>Most opened pages</summary>
      ${table(['Page', 'Times opened', 'Visits', 'Active time'], d.pages.map((r) => [link(r.path), num(r.views), num(r.visits), dur(r.secs)]))}</details>

      <div class="fn-h">When people visit</div>
      ${chart('vsHours', 'Visits by hour of the day', d.hours.map((c, h) => ({ n: c, tip: `${num(c)} ${c === 1 ? 'visit' : 'visits'}|${hourName(h)} to ${hourName((h + 1) % 24)}`, x: h % 6 === 0 ? hourName(h) : '' })))}
      <div class="vs-two">
        <div><div class="fn-h">Device</div>${table(['Device', 'Visits', 'Share'], ['phone', 'computer', 'tablet'].filter((k) => d.devices[k]).map((k) => [name(k), num(d.devices[k]), pct(d.devices[k], n.visits)]))}</div>
        <div><div class="fn-h">Language of the first page</div>${table(['Language', 'Visits', 'Share'], ['en', 'af'].filter((k) => d.langs[k]).map((k) => [name(k), num(d.langs[k]), pct(d.langs[k], n.visits)]))}</div>
      </div>

      <div class="fn-h">Learners with an account</div>
      <p class="fn-note">From work saved and sign-ins, so a learner who only reads is not seen. Treat these as the least it could be.</p>
      <div class="vs-tiles">
        ${tile(num(l.today), 'Active today')}
        ${tile(num(l.week), 'Active in the last 7 days')}
        ${tile(num(l.month), 'Active in the last 30 days', `of ${num(l.total)} learners`)}
        ${tile(num(l.repeat), 'Came on 2 or more days', `of ${num(l.active)} active in this period`)}
        ${tile(pct(l.kept, l.last_week), 'Of last week’s learners came back this week', `${num(l.kept)} of ${num(l.last_week)}`)}
        ${tile(num(l.lessons), 'Lessons completed', was(l.lessons, l.lessons_prev))}
        ${tile(num(answers), 'Quiz questions answered', answers ? pct(l.right, answers) + ' right' : '')}
        ${tile(num(l.runs), 'Programs run')}
      </div>
      <div class="fn-h">Active learners each day</div>
      ${chart('vsLearners', 'Active learners each day', bars('learners', 'learner', 'learners'))}
      <div class="fn-h">Tools learners work in</div>
      ${table(['Tool', 'Learners', 'Things done', 'Lessons completed'], d.learner_tools.map((r) => [esc(name(r.tool)), num(r.learners), num(r.actions), num(r.lessons)]))}

      <details class="vs-more"><summary>Every day as a table</summary>
      ${table(['Day', 'Visits', 'Pages', 'New accounts', 'Active learners'], [...daily].reverse().map((r) => [day(r.d, { weekday: 'short', day: 'numeric', month: 'short' }), num(r.visits), num(r.pages), num(r.signups), num(r.learners)]))}</details>
      <p class="fn-note" style="margin-top:var(--space-5)">This counts visits, not people: nobody is followed from one visit to the next, so someone who comes back tomorrow is a new visit. Your own visits while signed in, bots, and browsers that ask not to be tracked are left out. Updated ${new Date(d.generated_at).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}. <button class="fn-btn" type="button" id="vsRefresh">Refresh</button></p>`;
    body.querySelectorAll('.vs-plot').forEach(wire);
    document.getElementById('vsRefresh').addEventListener('click', load);
  }

  async function load() {
    const mine = ++turn;
    if (!loaded) body.innerHTML = '<div class="empty-state">Loading&hellip;</div>';
    const { data, error } = await window.MagicLabAuth._supabase().rpc('admin_site_stats', { p_days: days });
    if (mine !== turn) return;
    if (error) { loaded = false; body.innerHTML = `<div class="empty-state">Error: ${esc(error.message)}</div>`; return; }
    loaded = true;
    draw(data);
  }

  document.querySelectorAll('#visitsPeriod .tab-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#visitsPeriod .tab-btn').forEach((x) => x.classList.toggle('active', x === b));
    days = Number(b.dataset.days);
    load();
  }));
  window.MLAdminVisits = { open: () => { if (!loaded) load(); } };
})();
