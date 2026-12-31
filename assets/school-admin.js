/* The Magic Lab — school-admin.html: a school admin confirms teachers, sees classes and class lists, moves a class to another teacher and
   takes off people who have left. No marks: the database functions in supabase-schools.sql never send any, and they check every request. */
(function () {
'use strict';
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = document.getElementById('app'), langBtn = document.getElementById('mlLangToggle');
let lang = get('ml_lang') === 'af' ? 'af' : 'en';

const WORDS = {
  en: {
    title: 'School admin', teachers: 'Teachers', classes: 'Classes', history: 'History', school: 'School', admins: 'School admins', loading: 'Loading…',
    lead: 'You see teachers, classes and class lists. Marks and learners’ work stay with the teachers.',
    none: 'This page is for school admins. If you should look after your school here, write to ruhan@themagiclab.co.za.', signin: 'Sign in to open this page.',
    noSchools: 'There are no schools yet. Add one on the Admin page.', failed: 'The page could not load. Check your connection and try again.', again: 'Try again',
    waiting: 'Waiting for you', nobody: 'Nobody is waiting.', here: 'At this school', noTeachers: 'No teachers yet. Ask them to choose this school on their Account page.',
    you: 'you', learner: g => 'This is a learner account' + (g ? ', Grade ' + g : '') + '. Confirming it makes this person a teacher.', nClasses: n => n === 1 ? '1 class' : n + ' classes',
    confirm: 'Confirm', decline: 'Decline', remove: 'Remove', cancel: 'Cancel', move: 'Move to another teacher', list: 'Class list', hide: 'Hide class list', grade: 'Grade',
    askConfirm: n => `Is ${n} a teacher at this school? Confirming links their classes to the school, and other teachers here can invite them to share a class.`,
    askDecline: n => `Decline ${n}? They can ask again.`,
    askRemove: n => `Remove ${n} from this school? They are also taken off classes they share here. Their account stays.`,
    askRelease: (n, c) => `${n} still has ${c} here. Remove them and let the classes go with them? The school will no longer see those classes.`,
    hasClasses: n => `${n} still has classes here. Move those classes to another teacher first.`, seeClasses: 'Go to Classes',
    nLearners: n => n === 1 ? '1 learner' : n + ' learners', shared: 'Shared with', notHere: 'not confirmed at this school', closed: 'closed', noClasses: 'No classes yet. A teacher’s classes appear here once the teacher is confirmed.',
    askMove: 'The new teacher gets the whole class: its learners, tasks, marks and help messages. The current teacher can no longer open it.', to: 'New teacher', choose: 'Choose a teacher', doMove: 'Move the class',
    noOther: 'There is no other confirmed teacher to move this class to.', notSelf: 'You cannot move a class to yourself, because that would show you its marks.',
    askCo: (n, c) => `Stop sharing ${c} with ${n}?`, emptyList: 'No learners in this class.',
    askLearner: (n, c) => `Take ${n} off the class list of ${c}? Marks already recorded are kept, but the class teacher no longer sees this learner on the list.`,
    thisClass: 'This class only', allClasses: 'All classes at this school', removeLearner: 'Take off',
    noHistory: 'Nothing has happened yet.', someone: 'someone', saved: 'Done.',
    log: { teacher_confirmed: x => `${x.person} was confirmed as a teacher`, teacher_declined: x => `${x.person} was declined`, teacher_removed: x => `${x.person} was removed from the school`,
      class_moved: x => `${x.class_name} moved from ${x.person} to ${x.other}`, co_teacher_removed: x => `${x.class_name} is no longer shared with ${x.person}`, learner_removed: x => `${x.person} was taken off ${x.class_name}`,
      admin_added: x => `${x.person} became a school admin`, admin_removed: x => `${x.person} is no longer a school admin` },
    by: 'by', learnerWord: 'A learner without an account',
    err: { 'not authorized': 'You do not have access to this.', 'no such school': 'This school no longer exists.', 'not for yourself': 'You cannot do this for yourself. Ask another school admin or The Magic Lab.',
      'no such request': 'This request is no longer there.', 'no such teacher': 'This teacher is no longer at the school.', 'has classes': 'This teacher still has classes here. Move the classes first.',
      'already their class': 'This is already their class.', 'not a teacher here': 'That person is not a confirmed teacher at this school.', 'no such learner': 'This learner is no longer on the list.' },
    oops: 'That did not work. Check your connection and try again.' },
  af: {
    title: 'Skooladmin', teachers: 'Onderwysers', classes: 'Klasse', history: 'Geskiedenis', school: 'Skool', admins: 'Skooladmins', loading: 'Laai tans…',
    lead: 'Jy sien onderwysers, klasse en klaslyste. Punte en leerders se werk bly by die onderwysers.',
    none: 'Hierdie bladsy is vir skooladmins. As jy hier na jou skool moet omsien, skryf aan ruhan@themagiclab.co.za.', signin: 'Teken in om hierdie bladsy oop te maak.',
    noSchools: 'Daar is nog geen skole nie. Voeg een by op die Admin-bladsy.', failed: 'Die bladsy kon nie laai nie. Kyk na jou verbinding en probeer weer.', again: 'Probeer weer',
    waiting: 'Wag vir jou', nobody: 'Niemand wag nie.', here: 'By hierdie skool', noTeachers: 'Nog geen onderwysers nie. Vra hulle om hierdie skool op hul rekeningbladsy te kies.',
    you: 'jy', learner: g => 'Dit is ’n leerderrekening' + (g ? ', Graad ' + g : '') + '. As jy dit bevestig, word hierdie persoon ’n onderwyser.', nClasses: n => n === 1 ? '1 klas' : n + ' klasse',
    confirm: 'Bevestig', decline: 'Wys af', remove: 'Verwyder', cancel: 'Kanselleer', move: 'Skuif na ’n ander onderwyser', list: 'Klaslys', hide: 'Versteek klaslys', grade: 'Graad',
    askConfirm: n => `Is ${n} ’n onderwyser by hierdie skool? Bevestiging koppel hul klasse aan die skool, en ander onderwysers hier kan hulle nooi om ’n klas te deel.`,
    askDecline: n => `Wys ${n} af? Hulle kan weer vra.`,
    askRemove: n => `Verwyder ${n} van hierdie skool? Hulle word ook afgehaal van klasse wat hulle hier deel. Hul rekening bly bestaan.`,
    askRelease: (n, c) => `${n} het nog ${c} hier. Verwyder hulle en laat die klasse saam met hulle gaan? Die skool sal daardie klasse nie meer sien nie.`,
    hasClasses: n => `${n} het nog klasse hier. Skuif eers daardie klasse na ’n ander onderwyser.`, seeClasses: 'Gaan na Klasse',
    nLearners: n => n === 1 ? '1 leerder' : n + ' leerders', shared: 'Gedeel met', notHere: 'nie by hierdie skool bevestig nie', closed: 'gesluit', noClasses: 'Nog geen klasse nie. ’n Onderwyser se klasse verskyn hier sodra die onderwyser bevestig is.',
    askMove: 'Die nuwe onderwyser kry die hele klas: die leerders, take, punte en hulpboodskappe. Die huidige onderwyser kan dit nie meer oopmaak nie.', to: 'Nuwe onderwyser', choose: 'Kies ’n onderwyser', doMove: 'Skuif die klas',
    noOther: 'Daar is geen ander bevestigde onderwyser om hierdie klas na te skuif nie.', notSelf: 'Jy kan nie ’n klas na jouself skuif nie, want dan sou jy die punte sien.',
    askCo: (n, c) => `Hou op om ${c} met ${n} te deel?`, emptyList: 'Geen leerders in hierdie klas nie.',
    askLearner: (n, c) => `Haal ${n} van die klaslys van ${c} af? Punte wat reeds aangeteken is, word behou, maar die klasonderwyser sien nie meer hierdie leerder op die lys nie.`,
    thisClass: 'Net hierdie klas', allClasses: 'Alle klasse by hierdie skool', removeLearner: 'Haal af',
    noHistory: 'Nog niks het gebeur nie.', someone: 'iemand', saved: 'Klaar.',
    log: { teacher_confirmed: x => `${x.person} is as onderwyser bevestig`, teacher_declined: x => `${x.person} is afgewys`, teacher_removed: x => `${x.person} is van die skool verwyder`,
      class_moved: x => `${x.class_name} is van ${x.person} na ${x.other} geskuif`, co_teacher_removed: x => `${x.class_name} word nie meer met ${x.person} gedeel nie`, learner_removed: x => `${x.person} is van ${x.class_name} afgehaal`,
      admin_added: x => `${x.person} het ’n skooladmin geword`, admin_removed: x => `${x.person} is nie meer ’n skooladmin nie` },
    by: 'deur', learnerWord: '’n Leerder sonder ’n rekening',
    err: { 'not authorized': 'Jy het nie toegang hiertoe nie.', 'no such school': 'Hierdie skool bestaan nie meer nie.', 'not for yourself': 'Jy kan dit nie vir jouself doen nie. Vra ’n ander skooladmin of The Magic Lab.',
      'no such request': 'Hierdie versoek is nie meer daar nie.', 'no such teacher': 'Hierdie onderwyser is nie meer by die skool nie.', 'has classes': 'Hierdie onderwyser het nog klasse hier. Skuif eers die klasse.',
      'already their class': 'Dit is reeds hul klas.', 'not a teacher here': 'Daardie persoon is nie ’n bevestigde onderwyser by hierdie skool nie.', 'no such learner': 'Hierdie leerder is nie meer op die lys nie.' },
    oops: 'Dit het nie gewerk nie. Kyk na jou verbinding en probeer weer.' },
};
let W = WORDS[lang];

let mine = [], school = null, S = null, tab = 'teachers', log = null, state = 'loading';
let open = null, learners = null;         // the class whose list is open, and its learners
let ask = null;                           // the question that is open: { key, text, yes, go, … }
let say = null;                           // [text, isError]

const db = () => window.MagicLabAuth._supabase();
const rpc = async (fn, args) => {
  let r; try { r = await db().rpc(fn, args); } catch (e) { r = { error: e }; }
  if (r.error) throw new Error(W.err[r.error.message] || W.oops);
  return r.data;
};

/* ── Loading ── */
async function start() {
  if (!window.MagicLabAuth?.getProfile()) { state = 'signin'; return draw(); }
  state = 'loading'; draw();
  try {
    const me = await rpc('my_school');
    mine = me.admin_of || [];
    if (!mine.length) { state = me.site_admin ? 'noSchools' : 'none'; return draw(); }
    const want = new URLSearchParams(location.search).get('school');
    school = (mine.find(s => s.id === want) || mine[0]).id;
    await load();
  } catch (e) { state = 'failed'; draw(); }
}
async function load() {
  const id = school, data = await rpc('school_overview', { p_school: id });
  if (id !== school) return;
  S = data; log = null; state = 'ready';
  if (open && !S.classes.some(c => c.id === open)) open = null;
  if (open) learners = await rpc('school_class_list', { p_school: id, p_class: open });
  if (tab === 'history') log = await rpc('school_history', { p_school: id });
  draw();
}
async function act(fn, args) {
  ask = null;
  try { await rpc(fn, { p_school: school, ...args }); say = [W.saved]; } catch (e) { say = [e.message, true]; }
  try { await load(); } catch (e) { say = [W.oops, true]; draw(); }
  app.querySelector('.sa-say')?.focus();
}

/* ── Drawing ── */
const askBox = key => ask && ask.key === key ? `<div class="sa-ask" role="group"><p>${esc(ask.text)}</p>${ask.pick || ''}<div class="tc-row">${ask.yes.map((y, i) => `<button class="ml-btn${i ? '' : ' ml-btn--primary'}" data-yes="${i}"${ask.pick ? ' disabled' : ''}>${esc(y[0])}</button>`).join('')}<button class="ml-btn" data-no>${W.cancel}</button></div></div>` : '';
const btn = (what, id, label, name, more = '') => `<button class="ml-btn" data-act="${what}" data-id="${id}" aria-label="${esc(label + ': ' + name)}"${more}>${esc(label)}</button>`;
const nameOf = t => t.name || t.email || W.someone;

function teachers() {
  const wait = S.teachers.filter(t => t.status === 'pending'), here = S.teachers.filter(t => t.status !== 'pending');
  const row = (t, buttons) => `<div class="sa-item"><div class="sa-top"><div><b>${esc(nameOf(t))}${t.id === S.me ? ` (${W.you})` : ''}</b><p>${esc([t.email, t.subjects, t.status === 'pending' ? '' : W.nClasses(t.classes)].filter(Boolean).join(' · '))}</p>${t.status === 'pending' && !t.teacher ? `<p class="sa-warn">${esc(W.learner(t.grade))}</p>` : ''}</div><div class="tc-row">${buttons}</div></div>${askBox('t' + t.id)}</div>`;
  return `<h2>${W.waiting}</h2>${wait.map(t => row(t, t.id === S.me && !S.site_admin ? '' : btn('confirm', t.id, W.confirm, nameOf(t)) + btn('decline', t.id, W.decline, nameOf(t)))).join('') || `<p>${W.nobody}</p>`}
    <h2>${W.here}</h2>${here.map(t => row(t, btn('remove', t.id, W.remove, nameOf(t)))).join('') || `<p>${W.noTeachers}</p>`}`;
}
function classes() {
  return `<h2>${W.classes}</h2>` + (S.classes.map(c => `<div class="sa-item"><div class="sa-top"><div><b>${esc(c.name)}</b><p>${esc([c.grade ? W.grade + ' ' + c.grade : '', c.subject, c.teacher, W.nLearners(c.learners), c.active ? '' : W.closed].filter(Boolean).join(' · '))}</p></div>
    <div class="tc-row">${btn('list', c.id, open === c.id ? W.hide : W.list, c.name, ` aria-expanded="${open === c.id}"`)}${btn('move', c.id, W.move, c.name)}</div></div>${askBox('c' + c.id)}
    ${c.co.length ? `<ul class="sa-list">${c.co.map(q => `<li><span>${W.shared} ${esc(q.name || W.someone)}${q.here ? '' : ` (${W.notHere})`}</span>${btn('co', c.id + '|' + q.id, W.remove, q.name || W.someone)}${askBox('q' + c.id + q.id)}</li>`).join('')}</ul>` : ''}
    ${open === c.id ? (learners ? (learners.length ? `<ul class="sa-list">${learners.map((l, i) => `<li><span>${esc(l.name)}${l.number ? ` · ${esc(l.number)}` : ''}</span>${btn('learner', c.id + '|' + i, W.removeLearner, l.name)}${askBox('l' + i)}</li>`).join('')}</ul>` : `<p>${W.emptyList}</p>`) : `<p>${W.loading}</p>`) : ''}</div>`).join('') || `<p>${W.noClasses}</p>`);
}
function history() {
  if (!log) return `<h2>${W.history}</h2><p>${W.loading}</p>`;
  return `<h2>${W.history}</h2>` + (log.map(x => { const v = { ...x, person: x.person || (x.action === 'learner_removed' ? W.learnerWord : W.someone), other: x.other || W.someone };
    return `<div class="sa-item"><span>${esc(W.log[x.action] ? W.log[x.action](v) : x.action)}</span><p>${esc(new Date(x.at).toLocaleString(lang === 'af' ? 'af-ZA' : 'en-ZA', { dateStyle: 'long', timeStyle: 'short' }))} · ${W.by} ${esc(x.actor || W.someone)}</p></div>`; }).join('') || `<p>${W.noHistory}</p>`);
}
function draw() {
  document.documentElement.lang = lang; document.title = W.title + ' | The Magic Lab';
  document.getElementById('saBrand').textContent = W.title;
  langBtn.textContent = lang === 'af' ? 'English' : 'Afrikaans'; langBtn.lang = lang === 'af' ? 'en' : 'af';
  const f = document.activeElement, keep = app.contains(f) && f.dataset ? (f.dataset.act ? `[data-act="${f.dataset.act}"][data-id="${f.dataset.id}"]` : f.dataset.tab ? `[data-tab="${f.dataset.tab}"]` : '') : '';
  if (state !== 'ready') {
    app.innerHTML = `<div class="st-work"><h1 class="st-h">${W.title}</h1><p role="status">${esc(W[state])}</p>${state === 'failed' ? `<button class="ml-btn ml-btn--primary" data-again>${W.again}</button>` : state === 'signin' ? `<button class="ml-btn ml-btn--primary" onclick="MagicLabModal?.open()">${lang === 'af' ? 'Teken in' : 'Sign in'}</button>` : ''}</div>`;
    return;
  }
  const waiting = S.teachers.filter(t => t.status === 'pending').length;
  app.innerHTML = `<div class="st-two"><div class="st-slab"><div class="st-stay"><h1>${esc(S.name)}</h1><p>${W.lead}</p>
    ${mine.length > 1 ? `<label class="st-h" for="saSchool">${W.school}</label><select id="saSchool" class="form-select" style="width:100%;margin-bottom:18px">${mine.map(s => `<option value="${s.id}"${s.id === school ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select>` : ''}
    <div class="st-row">${['teachers', 'classes', 'history'].map(k => `<button data-tab="${k}" aria-pressed="${tab === k}">${W[k]}${k === 'teachers' && waiting ? ` (${waiting})` : ''}</button>`).join('')}</div>
    ${S.admins.length ? `<p class="small">${W.admins}: ${esc(S.admins.map(a => a || W.someone).join(', '))}</p>` : ''}</div></div>
    <div class="st-work"><p class="sa-say${say && say[1] ? ' bad' : ''}" role="status" tabindex="-1">${say ? esc(say[0]) : ''}</p>${{ teachers, classes, history }[tab]()}</div></div>`;
  if (keep) app.querySelector(keep)?.focus();
}

/* ── Clicks ── */
function question(q) { ask = q; say = null; draw(); (app.querySelector('.sa-ask select') || app.querySelector('.sa-ask button'))?.focus(); }
const ACTS = {
  confirm(id) { const t = S.teachers.find(x => x.id === id); question({ key: 't' + id, text: (t.teacher ? '' : W.learner(t.grade) + ' ') + W.askConfirm(nameOf(t)), yes: [[W.confirm, () => act('school_decide', { p_teacher: id, p_ok: true })]] }); },
  decline(id) { const t = S.teachers.find(x => x.id === id); question({ key: 't' + id, text: W.askDecline(nameOf(t)), yes: [[W.decline, () => act('school_decide', { p_teacher: id, p_ok: false })]] }); },
  remove(id) {
    const t = S.teachers.find(x => x.id === id), n = nameOf(t);
    if (t.classes && !S.site_admin) return question({ key: 't' + id, text: W.hasClasses(n), yes: [[W.seeClasses, () => { ask = null; tab = 'classes'; draw(); app.querySelector('[data-tab=classes]').focus(); }]] });
    question({ key: 't' + id, text: t.classes ? W.askRelease(n, W.nClasses(t.classes)) : W.askRemove(n), yes: [[W.remove, () => act('school_remove_teacher', { p_teacher: id, p_release: !!t.classes })]] });
  },
  async list(id) {
    ask = null; say = null; if (open === id) { open = null; return draw(); }
    open = id; learners = null; draw();
    try { const l = await rpc('school_class_list', { p_school: school, p_class: id }); if (open !== id) return; learners = l; } catch (e) { open = null; say = [e.message, true]; }
    draw();
  },
  move(id) {
    const c = S.classes.find(x => x.id === id), can = S.teachers.filter(t => t.status === 'confirmed' && t.teacher && t.id !== c.teacher_id && (S.site_admin || t.id !== S.me));
    const self = !S.site_admin && c.teacher_id !== S.me && S.teachers.some(t => t.id === S.me && t.status === 'confirmed') ? ' ' + W.notSelf : '';
    if (!can.length) return question({ key: 'c' + id, text: W.noOther + self, yes: [] });
    question({ key: 'c' + id, text: W.askMove + self, pick: `<label for="saTo">${W.to}</label><select id="saTo" class="form-select"><option value="">${W.choose}</option>${can.map(t => `<option value="${t.id}">${esc(nameOf(t))}</option>`).join('')}</select>`,
      yes: [[W.doMove, () => act('school_move_class', { p_class: id, p_to: document.getElementById('saTo').value })]] });
  },
  co(v) { const [id, who] = v.split('|'), c = S.classes.find(x => x.id === id), q = c.co.find(x => x.id === who); question({ key: 'q' + id + who, text: W.askCo(q.name || W.someone, c.name), yes: [[W.remove, () => act('school_remove_co_teacher', { p_class: id, p_teacher: who })]] }); },
  learner(v) {
    const [id, i] = v.split('|'), c = S.classes.find(x => x.id === id), l = learners[i], go = all => () => act('school_remove_learner', { p_class: id, p_roster: l.roster, p_student: l.student, p_all: all });
    question({ key: 'l' + i, text: W.askLearner(l.name, c.name), yes: l.student ? [[W.thisClass, go(false)], [W.allClasses, go(true)]] : [[W.removeLearner, go(false)]] });
  },
};
app.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.act) return ACTS[d.act](d.id);
  if (d.yes) { app.querySelectorAll('.sa-ask button').forEach(x => { x.disabled = true; }); return ask.yes[d.yes][1](); }
  if ('no' in d) { const at = b.closest('.sa-item'); const i = [...app.querySelectorAll('.sa-item')].indexOf(at); ask = null; draw(); return app.querySelectorAll('.sa-item')[i]?.querySelector('button')?.focus(); }
  if ('again' in d) return start();
  if (d.tab) {
    tab = d.tab; ask = null; say = null; draw();
    if (tab === 'history' && !log) { const id = school; try { const l = await rpc('school_history', { p_school: id }); if (id !== school) return; log = l; } catch (x) { log = []; say = [x.message, true]; } if (tab === 'history') draw(); }
  }
});
app.addEventListener('change', async e => {
  if (e.target.id === 'saTo') app.querySelector('[data-yes]').disabled = !e.target.value;
  if (e.target.id === 'saSchool') { school = e.target.value; open = ask = say = null; try { await load(); } catch (x) { state = 'failed'; draw(); } }
});
langBtn.addEventListener('click', () => { lang = lang === 'af' ? 'en' : 'af'; W = WORDS[lang]; try { localStorage.setItem('ml_lang', lang); } catch (e) {} ask = say = null; draw(); });

draw();
// Auth also reports every token refresh: only a different person starts the page again, so an open question is not lost.
let who;
const signed = () => { const id = window.MagicLabAuth?.getProfile()?.id || null; if (id !== who) { who = id; start(); } };
document.addEventListener('magiclab:auth:ready', signed);
document.addEventListener('magiclab:auth:change', signed);
if (window.MagicLabAuth) signed();
})();
