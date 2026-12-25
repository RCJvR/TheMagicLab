// Grade 4 Math Magician, Chapter 13: Time (one bilingual source).
// Run: node scripts/math-gr4/gen_ch13.js   (writes math-magician/gr4/ch13.js, ch13.af.js, ch13.help.js)
// CAPS 4.2 Time (Term 4): read, tell and write analogue, digital and 24-hour time to the nearest hour, minute and second;
// calculate and convert between seconds, minutes, hours, days, weeks, months and years.
// Notes on the CAPS draft:
//   - The draft gives no examples for this topic; examples and numbers are our own. It is taught as four lessons: analogue
//     clocks, digital and 24-hour time, converting time units, and time problems (elapsed time and calendars).
//   - "to at least the nearest, hour" has a stray comma; read as "to the nearest hour, minute and second".
//   - Months and years are not fixed lengths: a month has 28–31 days and a year 365 days (366 in a leap year). Conversions with
//     months use only "12 months = 1 year"; 52 weeks is called "about one year" and never used as an exact conversion.
//   - Afrikaans time words follow Afrikaans usage: "half agt" is 7:30 (half an hour BEFORE eight), "kwart oor/voor";
//     12-hour times use vm. and nm. (English a.m. and p.m.).
//   - Times typed as answers are 24-hour with two-digit minutes ("16:15"); the answer checker matches them exactly, so the
//     prompt shows the format. Clock-reading questions are multiple choice.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch13.js');
const T = [];
const same = s => [[s], [s]];

/* ───────────── Figures ───────────── */
const clock = (h, m, s, sec, mw) => S.clockSVG(h, m, s || 0, !!sec, `style="display:block;width:100%;max-width:${mw || 190}px;margin:12px auto"`);
const dig = t => S.digSVG(t);
const row = figs => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:flex-end">${figs.map((f, i) => `<div style="text-align:center;font-weight:900;width:130px">${f}${'abcdef'[i]})</div>`).join('')}</div>`;
const tbl = rows => `<table style="border-collapse:collapse;margin:12px auto;font-size:18px">${rows.map((r, i) => `<tr>${r.map(c => `<td style="padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);${i === 0 ? 'font-weight:800' : ''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
// A time line from a to b (minutes after midnight) with marks and hops labelled.
function tline(marks, hops) {
  const a = marks[0], b = marks[marks.length - 1], X = v => 30 + (v - a) / (b - a) * 400, two = n => (n < 10 ? '0' : '') + n, tm = v => two(Math.floor(v / 60)) + ':' + two(v % 60);
  let g = '<line x1="20" y1="80" x2="440" y2="80" stroke="currentColor" stroke-width="2.5"/>';
  marks.forEach(v => { g += `<line x1="${X(v)}" y1="72" x2="${X(v)}" y2="88" stroke="currentColor" stroke-width="2.5"/><text x="${X(v)}" y="108" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" font-family="sans-serif">${tm(v)}</text>`; });
  hops.forEach((l, i) => { const p = X(marks[i]), q = X(marks[i + 1]); g += `<path d="M${p} 76 Q${(p + q) / 2} ${30} ${q} 76" fill="none" stroke="#f59e0b" stroke-width="3"/><text x="${(p + q) / 2}" y="44" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" font-family="sans-serif">${l}</text>`; });
  return `<svg viewBox="0 0 460 116" style="display:block;width:100%;max-width:440px;margin:12px auto" role="img" aria-hidden="true">${g}</svg>`;
}
// A month calendar: days in the month, the column of day 1 (0 = Monday), and weekday headings.
function cal(days, start, heads, title) {
  const u = 44; let g = `<text x="${7 * u / 2 + 4}" y="20" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor" font-family="sans-serif">${title}</text>`;
  heads.forEach((h, i) => { g += `<text x="${4 + i * u + u / 2}" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor" font-family="sans-serif" opacity=".8">${h}</text>`; });
  for (let d = 1; d <= days; d++) { const k = d - 1 + start, x = 4 + (k % 7) * u, y = 54 + Math.floor(k / 7) * 36; g += `<rect x="${x}" y="${y}" width="${u}" height="36" fill="${k % 7 > 4 ? 'rgba(59,130,246,.14)' : 'none'}" stroke="#94a3b8" stroke-width="1"/><text x="${x + u / 2}" y="${y + 24}" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor" font-family="sans-serif">${d}</text>`; }
  const rows = Math.ceil((days + start) / 7);
  return `<svg viewBox="0 0 ${7 * u + 8} ${58 + rows * 36}" style="display:block;width:100%;max-width:320px;margin:12px auto" role="img" aria-hidden="true">${g}</svg>`;
}
const HEADS = { en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], af: ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Sa', 'So'] };
const calJune = lang => cal(30, 1, HEADS[lang], lang === 'en' ? 'June' : 'Junie');

/* ───────────── 1301 Analogue clocks ───────────── */
T.push({
  id: 1301, name: { en: 'Analogue clocks', af: 'Analoë horlosies' }, full: { en: 'Analogue clocks: hours, minutes and seconds', af: 'Analoë horlosies: ure, minute en sekondes' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { clock: S.clockSVG, now: 'Your clock', ask: 'Use the buttons to move the hands, then tap Check.',
      goalDigits: t => 'Set the clock to <b>' + t + '</b>.', goalWords: w => 'Set the clock to <b>' + w + '</b>.',
      words: (h, m) => { const n = h % 12 + 1; return m === 0 ? h + " o'clock" : m === 15 ? 'quarter past ' + h : m === 30 ? 'half past ' + h : m === 45 ? 'quarter to ' + n : m < 30 ? m + ' minutes past ' + h : (60 - m) + ' minutes to ' + n; },
      yes: (t, m) => 'Correct! It is ' + t + '. The minute hand points to ' + (m % 5 ? 'the ' + m + ' minute mark' : m === 0 ? '12' : (m / 5) + ' (' + (m / 5) + ' × 5 = ' + m + ' minutes)') + ', and the hour hand has moved ' + (m ? 'past the hour.' : 'exactly to the hour.'),
      no: (t, gh, gm, minOk) => 'Your clock shows ' + t + '. ' + (minOk ? 'The minute hand is right; now move the hour hand to ' + gh + (gm ? ' (it sits a little past ' + gh + ')' : '') + '.' : 'Look at the minute hand first: ' + gm + ' minutes means it points ' + (gm % 5 ? 'to the mark ' + gm + ' minutes after 12.' : gm === 0 ? 'straight up to 12.' : 'to ' + (gm / 5) + '.')) }
      : { clock: S.clockSVG, now: 'Jou horlosie', ask: 'Gebruik die knoppies om die wysers te skuif, en tik dan Toets.',
        goalDigits: t => 'Stel die horlosie op <b>' + t + '</b>.', goalWords: w => 'Stel die horlosie op <b>' + w + '</b>.',
        words: (h, m) => { const n = h % 12 + 1; return m === 0 ? h + '-uur' : m === 15 ? 'kwart oor ' + h : m === 30 ? 'half ' + n : m === 45 ? 'kwart voor ' + n : m < 30 ? m + ' minute oor ' + h : (60 - m) + ' minute voor ' + n; },
        yes: (t, m) => 'Reg! Dit is ' + t + '. Die minuutwyser wys na ' + (m % 5 ? 'die ' + m + '-minuut-merkie' : m === 0 ? '12' : (m / 5) + ' (' + (m / 5) + ' × 5 = ' + m + ' minute)') + ', en die uurwyser het ' + (m ? 'verby die uur beweeg.' : 'presies op die uur gekom.'),
        no: (t, gh, gm, minOk) => 'Jou horlosie wys ' + t + '. ' + (minOk ? 'Die minuutwyser is reg; skuif nou die uurwyser na ' + gh + (gm ? ' (dit staan effens verby ' + gh + ')' : '') + '.' : 'Kyk eers na die minuutwyser: ' + gm + ' minute beteken dit wys ' + (gm % 5 ? 'na die merkie ' + gm + ' minute ná 12.' : gm === 0 ? 'reguit op na 12.' : 'na ' + (gm / 5) + '.')) };
    const m = `<h4>🎮 ${en ? 'Clock Setter' : 'Horlosiesteller'}</h4><p class="how">${en ? 'Move the hour hand and the minute hand to show the time.' : 'Skuif die uurwyser en die minuutwyser om die tyd te wys.'}</p><div data-k="goal" style="font-size:20px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div class="g4-row"><button class="g4-btn ghost" data-k="hm">− 1 h</button><button class="g4-btn ghost" data-k="hp">+ 1 h</button><button class="g4-btn ghost" data-k="m5">− 5 min</button><button class="g4-btn ghost" data-k="p5">+ 5 min</button><button class="g4-btn ghost" data-k="m1">− 1 min</button><button class="g4-btn ghost" data-k="p1">+ 1 min</button></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('chicken', 'The rooster wakes the farm at sunrise. People use <strong>clocks</strong> to know exactly what time it is.') +
      def('Reading a clock', 'The short <strong>hour hand</strong> shows the hour. The long <strong>minute hand</strong> shows the minutes: each number stands for 5 minutes, and there are <strong>60 minutes in 1 hour</strong>. The thin red <strong>second hand</strong> goes round once every minute: <strong>60 seconds = 1 minute</strong>.') + clock(4, 10, 30, true) +
      ex('Read the clock', ['The hour hand is between 7 and 8, so the hour is <strong>7</strong>.' + clock(7, 25), 'The minute hand points to 5: 5 × 5 = <strong>25</strong> minutes.', 'The time is <strong>7:25</strong>: 25 minutes past 7.']) +
      ex('Time words', ['3:15 is <strong>quarter past 3</strong> (a quarter of an hour = 15 minutes).', '3:30 is <strong>half past 3</strong>, and 3:45 is <strong>quarter to 4</strong>.', 'After half past, count the minutes still to go: 3:50 is <strong>10 minutes to 4</strong>.']) +
      ex('Read the second hand', ['The long, thin hand is the second hand. It goes around once every minute.' + clock(8, 20, 15, true), 'The hour and minute hands show 8:20.', 'The second hand points to 3: 3 × 5 = 15 seconds. The time is <strong>8:20:15</strong>.']) +
      sim('g4-s1301', S.s1301, L, m) + tip('Read the minute hand first, then the hour hand. The hour hand moves slowly between the numbers, so at 7:45 it is almost at 8, but the hour is still 7.')
      : hero('chicken', 'Die haan maak die plaas wakker met sonop. Mense gebruik <strong>horlosies</strong> om presies te weet hoe laat dit is.') +
      def("'n Horlosie lees", "Die kort <strong>uurwyser</strong> wys die uur. Die lang <strong>minuutwyser</strong> wys die minute: elke getal staan vir 5 minute, en daar is <strong>60 minute in 1 uur</strong>. Die dun rooi <strong>sekondewyser</strong> gaan een keer elke minuut rond: <strong>60 sekondes = 1 minuut</strong>.") + clock(4, 10, 30, true) +
      ex('Lees die horlosie', ['Die uurwyser is tussen 7 en 8, so die uur is <strong>7</strong>.' + clock(7, 25), 'Die minuutwyser wys na 5: 5 × 5 = <strong>25</strong> minute.', 'Die tyd is <strong>7:25</strong>: 25 minute oor 7.']) +
      ex('Tydwoorde', ['3:15 is <strong>kwart oor 3</strong> (\'n kwartier = 15 minute).', '3:30 is <strong>half 4</strong> (\'n halfuur vóór 4), en 3:45 is <strong>kwart voor 4</strong>.', 'Ná half tel jy die minute wat oorbly: 3:50 is <strong>10 minute voor 4</strong>.']) +
      ex('Lees die sekondewyser', ['Die lang, dun wyser is die sekondewyser. Dit gaan elke minuut een keer om.' + clock(8, 20, 15, true), 'Die uur- en minuutwysers wys 8:20.', 'Die sekondewyser wys na 3: 3 × 5 = 15 sekondes. Die tyd is <strong>8:20:15</strong>.']) +
      sim('g4-s1301', S.s1301, L, m) + tip('Lees eers die minuutwyser en dan die uurwyser. Die uurwyser beweeg stadig tussen die getalle, so om 7:45 is dit amper by 8, maar die uur is nog 7.');
  },
  qs: [
    { en: 'What time does the clock show?' + clock(3, 0), af: 'Hoe laat wys die horlosie?' + clock(3, 0), o: [['3:00', '12:15', '12:03', '3:12'], ['3:00', '12:15', '12:03', '3:12']], a: 0, lv: 'K', h: ['The minute hand points straight up to 12.', 'Die minuutwyser wys reguit op na 12.'], s: [["The hour hand is on 3 and the minute hand on 12: 3 o'clock."], ['Die uurwyser is op 3 en die minuutwyser op 12: 3-uur.']] },
    { en: 'What time does the clock show?' + clock(4, 35), af: 'Hoe laat wys die horlosie?' + clock(4, 35), o: [['4:35', '7:20', '4:07', '5:35'], ['4:35', '7:20', '4:07', '5:35']], a: 0, lv: 'R', h: ['Each number on the clock stands for 5 minutes.', 'Elke getal op die horlosie staan vir 5 minute.'], s: [['Hour hand between 4 and 5: 4', 'Minute hand on 7: 7 × 5 = 35 minutes', '4:35'], ['Uurwyser tussen 4 en 5: 4', 'Minuutwyser op 7: 7 × 5 = 35 minute', '4:35']] },
    { en: 'Which words describe the time on the clock?' + clock(9, 45), af: 'Watter woorde beskryf die tyd op die horlosie?' + clock(9, 45), o: [['quarter to 10', 'quarter past 9', 'quarter to 9', 'half past 9'], ['kwart voor 10', 'kwart oor 9', 'kwart voor 9', 'half 10']], a: 0, lv: 'R', h: ['The minute hand is on 9: 45 minutes past the hour.', 'Die minuutwyser is op 9: 45 minute ná die uur.'], s: [['9:45 is 15 minutes before 10: quarter to 10.'], ['9:45 is 15 minute voor 10: kwart voor 10.']] },
    { en: 'How many minutes are there in one hour?', af: 'Hoeveel minute is daar in een uur?', a: '60', lv: 'K', h: ['The minute hand goes round once every hour.', 'Die minuutwyser gaan elke uur een keer rond.'], s: same('1 h = 60 min') },
    { en: 'What time does the clock show, to the nearest second?' + clock(4, 10, 30, true), af: 'Hoe laat wys die horlosie, tot die naaste sekonde?' + clock(4, 10, 30, true), o: [['4:10:30', '4:10:06', '2:20:30', '4:50:10'], ['4:10:30', '4:10:06', '2:20:30', '4:50:10']], a: 0, lv: 'C', h: ['The thin red hand counts seconds: each number is 5 seconds.', 'Die dun rooi wyser tel sekondes: elke getal is 5 sekondes.'], s: [['Hour 4, minute hand on 2 (10 min), second hand on 6 (30 s): 4:10:30'], ['Uur 4, minuutwyser op 2 (10 min), sekondewyser op 6 (30 s): 4:10:30']] },
    { en: "How many minutes is it until 3 o'clock?" + clock(2, 50), af: 'Hoeveel minute is dit nog tot 3-uur?' + clock(2, 50), a: '10', lv: 'C', h: ['The clock shows 2:50.', 'Die horlosie wys 2:50.'], s: same('60 − 50 = 10') },
    { en: 'The minute hand points to 8. How many minutes past the hour is it?' + clock(11, 40), af: 'Die minuutwyser wys na 8. Hoeveel minute ná die uur is dit?' + clock(11, 40), a: '40', lv: 'R', h: ['Count in 5s from 12 to 8.', 'Tel in 5\'e van 12 tot 8.'], s: same('8 × 5 = 40') },
    { en: "Thandi's bus leaves at quarter to 7. The clock shows the time now. How many minutes does she still have?" + clock(6, 35), af: 'Thandi se bus vertrek om kwart voor 7. Die horlosie wys die tyd nou. Hoeveel minute het sy nog?' + clock(6, 35), a: '10', lv: 'P', h: ['Quarter to 7 is 6:45.', 'Kwart voor 7 is 6:45.'], s: [['Now 6:35, bus 6:45', '45 − 35 = 10 minutes'], ['Nou 6:35, bus 6:45', '45 − 35 = 10 minute']] }
  ],
  wb: {
    en: [{ t: 'Write the time shown on each clock.' + row([clock(8, 0, 0, false, 120), clock(10, 30, 0, false, 120), clock(1, 15, 0, false, 120), clock(5, 55, 0, false, 120)]), p: ['a', 'b', 'c', 'd'], m: [1, 1, 1, 1] },
      { t: 'Draw a clock face for each time and draw the hands.', p: ['6:30', '11:20'], m: [2, 2] },
      { t: 'Write each time in words.', p: ['9:15', '4:45'], m: [1, 1] }],
    af: [{ t: 'Skryf die tyd op elke horlosie.' + row([clock(8, 0, 0, false, 120), clock(10, 30, 0, false, 120), clock(1, 15, 0, false, 120), clock(5, 55, 0, false, 120)]), p: ['a', 'b', 'c', 'd'], m: [1, 1, 1, 1] },
      { t: "Teken 'n horlosiegesig vir elke tyd en teken die wysers.", p: ['6:30', '11:20'], m: [2, 2] },
      { t: 'Skryf elke tyd in woorde.', p: ['9:15', '4:45'], m: [1, 1] }],
    ans: [['8:00', '', ''], ['10:30', '', ''], ['1:15', '', ''], ['5:55', '', ''],
      ['—', 'minute hand on 6; hour hand halfway between 6 and 7', 'minuutwyser op 6; uurwyser halfpad tussen 6 en 7'], ['—', 'minute hand on 4; hour hand just past 11', 'minuutwyser op 4; uurwyser effens verby 11'],
      ['—', 'quarter past 9', 'kwart oor 9'], ['—', 'quarter to 5', 'kwart voor 5']]
  }
});

/* ───────────── 1302 Digital and 24-hour time ───────────── */
T.push({
  id: 1302, name: { en: '24-hour time', af: '24-uurtyd' }, full: { en: 'Digital clocks and 24-hour time', af: 'Digitale horlosies en 24-uurtyd' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { dig: S.digSVG, aria: 'A day from midnight to midnight', night: 'night', day: 'day', am: 'a.m.', pm: 'p.m.', ask: 'Use the buttons to set the clock, then tap Check.',
      goal24: t => 'Show <b>' + t + '</b> as 24-hour time.', goal12: t => 'Show <b>' + t + '</b> as 12-hour time with a.m. or p.m.',
      yes: (md, h, m) => 'Correct! ' + (h === 0 ? 'Midnight hour: 00:' + m + ' is 12:' + m + ' a.m.' : h < 12 ? 'Morning times stay the same: ' + (h < 10 ? '0' : '') + h + ':' + m + ' is ' + h + ':' + m + ' a.m.' : h === 12 ? 'Noon hour: 12:' + m + ' is 12:' + m + ' p.m.' : 'After noon, add or take away 12 hours: ' + (h - 12) + ':' + m + ' p.m. is ' + h + ':' + m + ' (' + (h - 12) + ' + 12 = ' + h + ').'),
      no: (md, h, m) => 'Not yet. ' + (h >= 12 ? 'This time is after 12 noon (p.m.).' + (h > 12 ? ' 24-hour hours = 12-hour hours + 12.' : '') : 'This time is before 12 noon (a.m.).' + (h === 0 ? ' The hour after midnight is 00 on a 24-hour clock.' : '')) + ' The orange marker shows where your time is in the day.' }
      : { dig: S.digSVG, aria: "'n Dag van middernag tot middernag", night: 'nag', day: 'dag', am: 'vm.', pm: 'nm.', ask: 'Gebruik die knoppies om die horlosie te stel, en tik dan Toets.',
        goal24: t => 'Wys <b>' + t + '</b> as 24-uurtyd.', goal12: t => 'Wys <b>' + t + '</b> as 12-uurtyd met vm. of nm.',
        yes: (md, h, m) => 'Reg! ' + (h === 0 ? 'Middernaguur: 00:' + m + ' is 12:' + m + ' vm.' : h < 12 ? 'Oggendtye bly dieselfde: ' + (h < 10 ? '0' : '') + h + ':' + m + ' is ' + h + ':' + m + ' vm.' : h === 12 ? 'Middaguur: 12:' + m + ' is 12:' + m + ' nm.' : 'Ná middag tel jy 12 uur by of trek dit af: ' + (h - 12) + ':' + m + ' nm. is ' + h + ':' + m + ' (' + (h - 12) + ' + 12 = ' + h + ').'),
        no: (md, h, m) => 'Nog nie. ' + (h >= 12 ? 'Hierdie tyd is ná 12-uur middag (nm.).' + (h > 12 ? ' 24-uur-ure = 12-uur-ure + 12.' : '') : 'Hierdie tyd is voor 12-uur middag (vm.).' + (h === 0 ? ' Die uur ná middernag is 00 op \'n 24-uurhorlosie.' : '')) + ' Die oranje merker wys waar jou tyd in die dag is.' };
    const m = `<h4>🎮 ${en ? 'Day Clock' : 'Dagklok'}</h4><p class="how">${en ? 'Change between 12-hour time (a.m. and p.m.) and 24-hour time.' : 'Verander tussen 12-uurtyd (vm. en nm.) en 24-uurtyd.'}</p><div data-k="goal" style="font-size:20px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div class="g4-row"><button class="g4-btn ghost" data-k="hd">${en ? 'hour' : 'uur'} ▼</button><button class="g4-btn ghost" data-k="hu">${en ? 'hour' : 'uur'} ▲</button><button class="g4-btn ghost" data-k="md">min ▼</button><button class="g4-btn ghost" data-k="mu">min ▲</button><button class="g4-btn ghost" data-k="ampm"></button></div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const conv = en ? tbl([['12-hour', '24-hour'], ['12:00 a.m. (midnight)', '00:00'], ['7:30 a.m.', '07:30'], ['12:00 p.m. (noon)', '12:00'], ['3:20 p.m.', '15:20'], ['9:45 p.m.', '21:45']])
      : tbl([['12-uur', '24-uur'], ['12:00 vm. (middernag)', '00:00'], ['7:30 vm.', '07:30'], ['12:00 nm. (middag)', '12:00'], ['3:20 nm.', '15:20'], ['9:45 nm.', '21:45']]);
    return en ? hero('full-moon', 'Is 8 o\'clock in the morning or at night? <strong>24-hour time</strong> tells you without any words.') +
      def('Digital and 24-hour time', 'A <strong>digital clock</strong> shows the time in numbers: hours, then minutes (and sometimes seconds), like 16:15:08. On a 12-hour clock, <strong>a.m.</strong> means from midnight to noon and <strong>p.m.</strong> from noon to midnight. A <strong>24-hour clock</strong> counts the hours of the whole day from 00:00 to 23:59.') + dig('16:15') + conv +
      ex('From 12-hour to 24-hour time', ['Morning (a.m.): keep the time, with two digits for the hour: 7:30 a.m. = <strong>07:30</strong>.', 'Afternoon and evening (p.m.): add 12 to the hour: 3:20 p.m. → 3 + 12 = 15 → <strong>15:20</strong>.', 'Midnight is <strong>00:00</strong> and noon is <strong>12:00</strong>.']) +
      ex('From 24-hour to 12-hour time', ['21:45: the hour is more than 12, so it is p.m.', 'Take away 12: 21 − 12 = 9.', '21:45 = <strong>9:45 p.m.</strong>']) +
      ex('Counting on past the hour', ['A programme starts at 18:50 and lasts 25 minutes. At what time does it end?', 'From 18:50 to 19:00 is 10 minutes. 25 − 10 = 15 minutes are left.', '19:00 + 15 minutes = <strong>19:15</strong>.']) +
      sim('g4-s1302', S.s1302, L, m) + tip('Train and bus timetables, TV guides and cell phones often use 24-hour time. If the hour is 13 or more, it is afternoon or evening.')
      : hero('full-moon', 'Is 8-uur in die oggend of in die aand? <strong>24-uurtyd</strong> sê dit sonder enige woorde.') +
      def('Digitale en 24-uurtyd', "'n <strong>Digitale horlosie</strong> wys die tyd in getalle: ure, dan minute (en soms sekondes), soos 16:15:08. Op 'n 12-uurhorlosie beteken <strong>vm.</strong> (voormiddag) van middernag tot middag en <strong>nm.</strong> (namiddag) van middag tot middernag. 'n <strong>24-uurhorlosie</strong> tel die ure van die hele dag van 00:00 tot 23:59.") + dig('16:15') + conv +
      ex('Van 12-uur na 24-uurtyd', ['Oggend (vm.): hou die tyd, met twee syfers vir die uur: 7:30 vm. = <strong>07:30</strong>.', 'Middag en aand (nm.): tel 12 by die uur: 3:20 nm. → 3 + 12 = 15 → <strong>15:20</strong>.', 'Middernag is <strong>00:00</strong> en middag is <strong>12:00</strong>.']) +
      ex('Van 24-uur na 12-uurtyd', ['21:45: die uur is meer as 12, so dit is nm.', 'Trek 12 af: 21 − 12 = 9.', '21:45 = <strong>9:45 nm.</strong>']) +
      ex('Tel aan verby die uur', ['\'n Program begin om 18:50 en duur 25 minute. Hoe laat eindig dit?', 'Van 18:50 tot 19:00 is 10 minute. 25 − 10 = 15 minute bly oor.', '19:00 + 15 minute = <strong>19:15</strong>.']) +
      sim('g4-s1302', S.s1302, L, m) + tip("Trein- en bustye, TV-gidse en selfone gebruik dikwels 24-uurtyd. As die uur 13 of meer is, is dit middag of aand.");
  },
  qs: [
    { en: 'Write 4:15 p.m. as 24-hour time. (Type it like 09:30.)', af: 'Skryf 4:15 nm. as 24-uurtyd. (Tik dit soos 09:30.)', a: '16:15', lv: 'R', h: ['p.m.: add 12 to the hour.', 'nm.: tel 12 by die uur.'], s: same('4 + 12 = 16 → 16:15') },
    { en: 'What is 19:30 on a 12-hour clock?' + dig('19:30'), af: 'Wat is 19:30 op \'n 12-uurhorlosie?' + dig('19:30'), o: [['7:30 p.m.', '7:30 a.m.', '9:30 p.m.', '1:30 p.m.'], ['7:30 nm.', '7:30 vm.', '9:30 nm.', '1:30 nm.']], a: 0, lv: 'R', h: ['The hour is more than 12: take away 12.', 'Die uur is meer as 12: trek 12 af.'], s: [['19 − 12 = 7, after noon: 7:30 p.m.'], ['19 − 12 = 7, ná middag: 7:30 nm.']] },
    { en: 'Which is 9:05 a.m. on a 24-hour clock?', af: 'Watter een is 9:05 vm. op \'n 24-uurhorlosie?', o: [['09:05', '21:05', '19:05', '09:50'], ['09:05', '21:05', '19:05', '09:50']], a: 0, lv: 'K', h: ['Morning times keep their hour.', 'Oggendtye hou hulle uur.'], s: same('9:05 → 09:05') },
    { en: 'Which 24-hour time is midnight?', af: 'Watter 24-uurtyd is middernag?', o: [['00:00', '12:00', '24:12', '06:00'], ['00:00', '12:00', '24:12', '06:00']], a: 0, lv: 'K', h: ['A new day starts at midnight.', "'n Nuwe dag begin om middernag."], s: [['The day starts again at 00:00.'], ['Die dag begin weer om 00:00.']] },
    { en: 'School finishes at 14:20. Is that in the morning or in the afternoon?' + dig('14:20'), af: 'Die skool sluit om 14:20. Is dit in die oggend of in die middag?' + dig('14:20'), o: [['afternoon', 'morning'], ['middag', 'oggend']], a: 0, lv: 'K', h: ['Is the hour more than 12?', 'Is die uur meer as 12?'], s: [['14 is more than 12: 2:20 p.m., in the afternoon.'], ['14 is meer as 12: 2:20 nm., in die middag.']] },
    { en: 'The clock shows 23:59. What will it show one minute later?' + dig('23:59'), af: 'Die horlosie wys 23:59. Wat sal dit een minuut later wys?' + dig('23:59'), o: [['00:00', '24:00', '23:60', '12:00'], ['00:00', '24:00', '23:60', '12:00']], a: 0, lv: 'C', h: ['One minute after 23:59 is midnight.', 'Een minuut ná 23:59 is middernag.'], s: [['Midnight: a new day starts at 00:00.'], ["Middernag: 'n nuwe dag begin om 00:00."]] },
    { en: 'How many hours are there from 06:00 to 18:00?', af: 'Hoeveel uur is daar van 06:00 tot 18:00?', a: '12', lv: 'C', h: ['Subtract the hours.', 'Trek die ure af.'], s: same('18 − 6 = 12') },
    { en: 'A TV programme starts at 17:45 and lasts 30 minutes. At what time does it end? (Type it like 09:30.)', af: "'n TV-program begin om 17:45 en duur 30 minute. Hoe laat eindig dit? (Tik dit soos 09:30.)", a: '18:15', lv: 'P', h: ['15 minutes takes you to 18:00.', '15 minute bring jou by 18:00.'], s: same('17:45 + 15 min = 18:00, + 15 min = 18:15') }
  ],
  wb: {
    en: [{ t: 'Write each time as 24-hour time.', p: ['7:00 a.m.', '3:30 p.m.', '11:45 p.m.'], m: [1, 1, 1] },
      { t: 'Write each time as 12-hour time. Write a.m. or p.m.', p: ['13:10', '08:25', '20:00'], m: [1, 1, 1] },
      { t: 'A stopwatch shows a runner\'s time.' + dig('0:01:25'), p: ['How many minutes and seconds is that?', 'How many seconds is that altogether?'], m: [1, 2] }],
    af: [{ t: 'Skryf elke tyd as 24-uurtyd.', p: ['7:00 vm.', '3:30 nm.', '11:45 nm.'], m: [1, 1, 1] },
      { t: 'Skryf elke tyd as 12-uurtyd. Skryf vm. of nm.', p: ['13:10', '08:25', '20:00'], m: [1, 1, 1] },
      { t: "'n Stophorlosie wys 'n atleet se tyd." + dig('0:01:25'), p: ['Hoeveel minute en sekondes is dit?', 'Hoeveel sekondes is dit altesaam?'], m: [1, 2] }],
    ans: [['07:00', '', ''], ['15:30', '3 + 12', '3 + 12'], ['23:45', '11 + 12', '11 + 12'],
      ['1:10', 'p.m.', 'nm.'], ['8:25', 'a.m.', 'vm.'], ['8:00', 'p.m.', 'nm.'],
      ['1 min 25 s', '', ''], ['85', '60 + 25 seconds', '60 + 25 sekondes']]
  }
});

/* ───────────── 1303 Time units ───────────── */
T.push({
  id: 1303, name: { en: 'Time units', af: 'Tydeenhede' }, full: { en: 'Converting time units: seconds to years', af: 'Tydeenhede omskakel: sekondes tot jare' },
  body: lang => {
    const en = lang === 'en';
    const names = en ? { week: 'week', day: 'day', h: 'h', min: 'min', s: 's' } : { week: 'week', day: 'dag', h: 'h', min: 'min', s: 's' };
    const plural = en ? { week: 'weeks', day: 'days', h: 'h', min: 'min', s: 's' } : { week: 'weke', day: 'dae', h: 'h', min: 'min', s: 's' };
    const L = en ? { names: names, plural: plural, aria: 'A ladder of time units', big: 'bigger units', small: 'smaller units', year1: '1 year = 12 months', year2: '1 year = 365 days', ask: 'Type your answer and tap Check. Tap Show the path for help.', empty: 'Type a number first.',
      pathTip: p => 'Walk the ladder: ' + p + '. Going down to smaller units, multiply; going up to bigger units, divide.',
      yes: (down, how) => 'Correct! ' + (down ? 'Smaller units, so there are more of them: multiply. ' : 'Bigger units, so there are fewer of them: divide. ') + how,
      no: (down) => 'Not yet. ' + (down ? 'You are changing to a SMALLER unit, so the answer must be a bigger number: multiply by the numbers on the ladder.' : 'You are changing to a BIGGER unit, so the answer must be a smaller number: divide by the number on the ladder.') }
      : { names: names, plural: plural, aria: "'n Leer van tydeenhede", big: 'groter eenhede', small: 'kleiner eenhede', year1: '1 jaar = 12 maande', year2: '1 jaar = 365 dae', ask: 'Tik jou antwoord en tik Toets. Tik Wys die pad vir hulp.', empty: "Tik eers 'n getal.",
        pathTip: p => 'Loop met die leer: ' + p + '. Af na kleiner eenhede maal jy; op na groter eenhede deel jy.',
        yes: (down, how) => 'Reg! ' + (down ? 'Kleiner eenhede, so daar is meer van hulle: maal. ' : 'Groter eenhede, so daar is minder van hulle: deel. ') + how,
        no: (down) => 'Nog nie. ' + (down ? "Jy verander na 'n KLEINER eenheid, so die antwoord moet 'n groter getal wees: maal met die getalle op die leer." : "Jy verander na 'n GROTER eenheid, so die antwoord moet 'n kleiner getal wees: deel deur die getal op die leer.") };
    const m = `<h4>🎮 ${en ? 'Time Ladder' : 'Tydleer'}</h4><p class="how">${en ? 'Use the ladder to change from one time unit to another.' : 'Gebruik die leer om van een tydeenheid na \'n ander te verander.'}</p><div class="g4-big" data-k="goal" style="font-size:26px"></div><div class="g4-stage" data-k="stage"></div><div class="g4-row"><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${en ? 'Answer' : 'Antwoord'}"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="path">${en ? 'Show the path' : 'Wys die pad'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const facts = en ? tbl([['Unit', 'is the same as'], ['1 minute (min)', '60 seconds (s)'], ['1 hour (h)', '60 minutes'], ['1 day', '24 hours'], ['1 week', '7 days'], ['1 year', '12 months = 365 days (366 in a leap year)'], ['1 decade', '10 years'], ['1 century', '100 years']])
      : tbl([['Eenheid', 'is dieselfde as'], ['1 minuut (min)', '60 sekondes (s)'], ['1 uur (h)', '60 minute'], ['1 dag', '24 uur'], ['1 week', '7 dae'], ['1 jaar', '12 maande = 365 dae (366 in \'n skrikkeljaar)'], ['1 dekade', '10 jaar'], ['1 eeu', '100 jaar']]);
    return en ? hero('tortoise', 'A leopard tortoise can live for more than 50 years. We measure time in seconds, minutes, hours, days, weeks, months and years.') +
      def('Time units', 'Small units are used for short times and big units for long times. Learn these facts: they are the "times tables" of time. A month has 28, 30 or 31 days, so we do not change months into days exactly.') + facts +
      ex('Big unit to small unit: multiply', ['3 hours = ? minutes. A minute is smaller, so there will be MORE minutes.', '1 h = 60 min, so 3 h = 3 × 60 = <strong>180 min</strong>.', '2 h 15 min = 120 min + 15 min = <strong>135 min</strong>.']) +
      ex('Small unit to big unit: divide', ['120 seconds = ? minutes. A minute is bigger, so there will be FEWER minutes.', '60 s = 1 min, so 120 s = 120 ÷ 60 = <strong>2 min</strong>.', '150 min = 2 h and 30 min left over: <strong>2 h 30 min</strong>.']) +
      sim('g4-s1303', S.s1303, L, m) + tip('Check that your answer makes sense: changing to a smaller unit gives a bigger number; changing to a bigger unit gives a smaller number.')
      : hero('tortoise', "'n Bergskilpad kan meer as 50 jaar lank lewe. Ons meet tyd in sekondes, minute, ure, dae, weke, maande en jare.") +
      def('Tydeenhede', 'Klein eenhede word vir kort tye gebruik en groot eenhede vir lang tye. Leer hierdie feite: hulle is die "tafels" van tyd. \'n Maand het 28, 30 of 31 dae, so ons verander nie maande presies na dae nie.') + facts +
      ex('Groot eenheid na klein eenheid: maal', ['3 uur = ? minute. \'n Minuut is kleiner, so daar sal MEER minute wees.', '1 h = 60 min, so 3 h = 3 × 60 = <strong>180 min</strong>.', '2 h 15 min = 120 min + 15 min = <strong>135 min</strong>.']) +
      ex('Klein eenheid na groot eenheid: deel', ['120 sekondes = ? minute. \'n Minuut is groter, so daar sal MINDER minute wees.', '60 s = 1 min, so 120 s = 120 ÷ 60 = <strong>2 min</strong>.', '150 min = 2 h met 30 min oor: <strong>2 h 30 min</strong>.']) +
      sim('g4-s1303', S.s1303, L, m) + tip("Kyk of jou antwoord sin maak: na 'n kleiner eenheid gee 'n groter getal; na 'n groter eenheid gee 'n kleiner getal.");
  },
  qs: [
    { en: '4 h = ? min', af: '4 h = ? min', a: '240', lv: 'R', h: ['1 h = 60 min', '1 h = 60 min'], s: same('4 × 60 = 240') },
    { en: '180 s = ? min', af: '180 s = ? min', a: '3', lv: 'R', h: ['60 s = 1 min', '60 s = 1 min'], s: same('180 ÷ 60 = 3') },
    { en: 'How many days are there in 2 weeks?', af: 'Hoeveel dae is daar in 2 weke?', a: '14', lv: 'K', h: ['1 week = 7 days', '1 week = 7 dae'], s: same('2 × 7 = 14') },
    { en: 'How many hours are there in 2 days?', af: 'Hoeveel uur is daar in 2 dae?', a: '48', lv: 'R', h: ['1 day = 24 hours', '1 dag = 24 uur'], s: same('2 × 24 = 48') },
    { en: '1 h 25 min = ? min', af: '1 h 25 min = ? min', a: '85', lv: 'C', h: ['Change the hour to minutes first.', 'Verander eers die uur na minute.'], s: same('60 + 25 = 85') },
    { en: 'How many months are there in 3 years?', af: 'Hoeveel maande is daar in 3 jaar?', a: '36', lv: 'R', h: ['1 year = 12 months', '1 jaar = 12 maande'], s: same('3 × 12 = 36') },
    { en: 'Which is longer: 200 seconds or 3 minutes?', af: 'Watter een is langer: 200 sekondes of 3 minute?', o: [['200 seconds', '3 minutes', 'They are the same.'], ['200 sekondes', '3 minute', 'Hulle is ewe lank.']], a: 0, lv: 'C', h: ['Change 3 minutes to seconds.', 'Verander 3 minute na sekondes.'], s: [['3 min = 3 × 60 = 180 s', '200 s is more than 180 s'], ['3 min = 3 × 60 = 180 s', '200 s is meer as 180 s']] },
    { en: 'The school holiday is from Monday 7 June to Sunday 20 June, both days included. How many weeks long is the holiday?' + calJune('en'), af: 'Die skoolvakansie is van Maandag 7 Junie tot Sondag 20 Junie, albei dae ingesluit. Hoeveel weke lank is die vakansie?' + calJune('af'), a: '2', lv: 'P', h: ['Count the days first.', 'Tel eers die dae.'], s: [['7 to 20 June, both included: 14 days', '14 ÷ 7 = 2 weeks'], ['7 tot 20 Junie, albei ingesluit: 14 dae', '14 ÷ 7 = 2 weke']] }
  ],
  wb: {
    en: [{ t: 'Convert.', p: ['4 min = ? s', '5 h = ? min', '3 days = ? h', '35 days = ? weeks'], m: [1, 1, 1, 1] },
      { t: 'Convert.', p: ['2 h 40 min = ? min', '150 min = ? h ? min'], m: [2, 2] },
      { t: 'Answer the questions.', p: ['How many days are there in a leap year?', 'How many years are there in a century?'], m: [1, 1] }],
    af: [{ t: 'Skakel om.', p: ['4 min = ? s', '5 h = ? min', '3 dae = ? h', '35 dae = ? weke'], m: [1, 1, 1, 1] },
      { t: 'Skakel om.', p: ['2 h 40 min = ? min', '150 min = ? h ? min'], m: [2, 2] },
      { t: 'Beantwoord die vrae.', p: ["Hoeveel dae is daar in 'n skrikkeljaar?", "Hoeveel jaar is daar in 'n eeu?"], m: [1, 1] }],
    ans: [['240', '4 × 60', '4 × 60'], ['300', '5 × 60', '5 × 60'], ['72', '3 × 24', '3 × 24'], ['5', '35 ÷ 7', '35 ÷ 7'],
      ['160', '120 + 40', '120 + 40'], ['2 h 30 min', '150 − 120 = 30', '150 − 120 = 30'],
      ['366', '', ''], ['100', '', '']]
  }
});

/* ───────────── 1304 Time problems ───────────── */
T.push({
  id: 1304, name: { en: 'Time problems', af: 'Tydprobleme' }, full: { en: 'Time problems: how long, start and end times, calendars', af: 'Tydprobleme: hoe lank, begin- en eindtye, kalenders' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { aria: 'A time line', goal: (s, e) => 'How long is it from <b>' + s + '</b> to <b>' + e + '</b>? Hop along the time line.', ask: 'Tap the hop buttons to count on from the start time to the end time.',
      live: (t, d) => 'You are at <b>' + t + '</b>. Hopped so far: <b>' + d + '</b>.',
      yes: (s, e, d, n) => 'You made it in ' + n + ' hops! From ' + s + ' to ' + e + ' is <b>' + d + '</b>. Tip: hop to the next full hour first, then whole hours, then the minutes.',
      over: (t, e) => 'Too far: you are at ' + t + ', past ' + e + '. Tap Undo and use a smaller hop.' }
      : { aria: "'n Tydlyn", goal: (s, e) => 'Hoe lank is dit van <b>' + s + '</b> tot <b>' + e + '</b>? Spring langs die tydlyn.', ask: 'Tik op die springknoppies om van die begintyd tot die eindtyd aan te tel.',
        live: (t, d) => 'Jy is by <b>' + t + '</b>. Tot dusver gespring: <b>' + d + '</b>.',
        yes: (s, e, d, n) => 'Jy het dit in ' + n + ' spronge gedoen! Van ' + s + ' tot ' + e + ' is <b>' + d + '</b>. Wenk: spring eers na die volgende volle uur, dan hele ure, dan die minute.',
        over: (t, e) => 'Te ver: jy is by ' + t + ', verby ' + e + '. Tik Ontdoen en gebruik \'n kleiner sprong.' };
    const m = `<h4>🎮 ${en ? 'Time Hopper' : 'Tydspringer'}</h4><p class="how">${en ? 'Count on from the start time to the end time in hops, like on a number line.' : 'Tel in spronge aan van die begintyd tot die eindtyd, soos op \'n getallelyn.'}</p><div data-k="goal" style="font-size:19px;font-weight:700"></div><div class="g4-stage" data-k="stage"></div><div data-k="live" style="font-size:18px"></div><div class="g4-row"><button class="g4-btn ghost" data-k="h1">+ 1 h</button><button class="g4-btn ghost" data-k="m10">+ 10 min</button><button class="g4-btn ghost" data-k="m5">+ 5 min</button><button class="g4-btn ghost" data-k="m1">+ 1 min</button></div><div class="g4-row"><button class="g4-btn ghost" data-k="undo">${en ? 'Undo' : 'Ontdoen'}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const line = tline([520, 540, 660, 675], ['20 min', '2 h', '15 min']);
    return en ? hero('bicycle', 'How long does the cycle race take? When does the film end? We solve time problems by <strong>counting on</strong>.') +
      def('Elapsed time', 'The time from the start to the end is the <strong>elapsed time</strong> (how long it takes). Count on from the start time: first to the next full hour, then whole hours, then the minutes that are left.') +
      ex('How long?', ['From 08:40 to 11:15. Hop from 08:40 to 09:00: <strong>20 min</strong>.', 'Hop from 09:00 to 11:00: <strong>2 h</strong>. Hop from 11:00 to 11:15: <strong>15 min</strong>.' + line, 'Add the hops: 2 h + 20 min + 15 min = <strong>2 h 35 min</strong>.']) +
      ex('When does it end?', ['A film starts at 14:50 and lasts 1 h 25 min.', 'Add the hour: 14:50 + 1 h = 15:50. Add 10 min to reach 16:00, then the other 15 min.', 'The film ends at <strong>16:15</strong>.']) +
      ex('Calendars', ['A calendar shows the days of each week in a row.' + calJune('en'), 'What date is 8 days after 27 March? March has 31 days: 4 days take you to 31 March.', '4 more days: <strong>4 April</strong>.']) +
      sim('g4-s1304', S.s1304, L, m) + tip('Draw a time line for every time problem. Write the start time on the left, the end time on the right and the hops above.')
      : hero('bicycle', 'Hoe lank duur die fietsren? Hoe laat eindig die fliek? Ons los tydprobleme op deur <strong>aan te tel</strong>.') +
      def('Verloopte tyd', 'Die tyd van die begin tot die einde is die <strong>verloopte tyd</strong> (hoe lank dit duur). Tel aan van die begintyd: eers na die volgende volle uur, dan hele ure, dan die minute wat oorbly.') +
      ex('Hoe lank?', ['Van 08:40 tot 11:15. Spring van 08:40 tot 09:00: <strong>20 min</strong>.', 'Spring van 09:00 tot 11:00: <strong>2 h</strong>. Spring van 11:00 tot 11:15: <strong>15 min</strong>.' + line, 'Tel die spronge bymekaar: 2 h + 20 min + 15 min = <strong>2 h 35 min</strong>.']) +
      ex('Hoe laat eindig dit?', ["'n Fliek begin om 14:50 en duur 1 h 25 min.", 'Tel die uur by: 14:50 + 1 h = 15:50. Tel 10 min by om by 16:00 te kom, dan die ander 15 min.', 'Die fliek eindig om <strong>16:15</strong>.']) +
      ex('Kalenders', ["'n Kalender wys die dae van elke week in 'n ry." + calJune('af'), 'Watter datum is 8 dae ná 27 Maart? Maart het 31 dae: 4 dae bring jou by 31 Maart.', 'Nog 4 dae: <strong>4 April</strong>.']) +
      sim('g4-s1304', S.s1304, L, m) + tip("Teken 'n tydlyn vir elke tydprobleem. Skryf die begintyd links, die eindtyd regs en die spronge bo.");
  },
  qs: [
    { en: 'How many hours is it from 09:00 to 11:00?', af: 'Hoeveel uur is dit van 09:00 tot 11:00?', a: '2', lv: 'K', h: ['Count on in hours.', 'Tel aan in ure.'], s: same('11 − 9 = 2') },
    { en: 'How long is it from 09:35 to 12:20?', af: 'Hoe lank is dit van 09:35 tot 12:20?', o: [['2 h 45 min', '3 h 45 min', '2 h 35 min', '3 h 15 min'], ['2 h 45 min', '3 h 45 min', '2 h 35 min', '3 h 15 min']], a: 0, lv: 'R', h: ['Hop to 10:00 first.', 'Spring eers na 10:00.'], s: same('25 min + 2 h + 20 min = 2 h 45 min') },
    { en: 'A soccer match starts at 15:40 and lasts 1 h 35 min. At what time does it end? (Type it like 09:30.)', af: "'n Sokkerwedstryd begin om 15:40 en duur 1 h 35 min. Hoe laat eindig dit? (Tik dit soos 09:30.)", a: '17:15', lv: 'R', h: ['Add the hour first, then the minutes.', 'Tel eers die uur by, dan die minute.'], s: same('15:40 + 1 h = 16:40; 16:40 + 35 min = 17:15') },
    { en: 'School starts at 07:45 and ends at 13:30. How long is the school day?', af: 'Die skool begin om 07:45 en eindig om 13:30. Hoe lank is die skooldag?', o: [['5 h 45 min', '6 h 15 min', '5 h 15 min', '6 h 45 min'], ['5 h 45 min', '6 h 15 min', '5 h 15 min', '6 h 45 min']], a: 0, lv: 'C', h: ['07:45 to 08:00 is 15 minutes.', '07:45 tot 08:00 is 15 minute.'], s: same('15 min + 5 h (08:00 → 13:00) + 30 min = 5 h 45 min') },
    { en: "Lerato's party is on the third Saturday of the month. What is the date?", af: 'Lerato se partytjie is op die derde Saterdag van die maand. Wat is die datum?', a: '19', lv: 'C', h: ['Find the Saturday column (Sa).', 'Vind die Saterdag-kolom (Sa).'], s: [['Saturdays: 5, 12, 19, 26', 'The third Saturday is the 19th.'], ['Saterdae: 5, 12, 19, 26', 'Die derde Saterdag is die 19de.']] },
    { en: 'What date is 10 days after 25 April?', af: 'Watter datum is 10 dae ná 25 April?', o: [['5 May', '6 May', '4 May', '35 April'], ['5 Mei', '6 Mei', '4 Mei', '35 April']], a: 0, lv: 'C', h: ['April has 30 days.', 'April het 30 dae.'], s: [['25 April + 5 days = 30 April', '5 more days = 5 May'], ['25 April + 5 dae = 30 April', 'Nog 5 dae = 5 Mei']] },
    { en: 'A cake goes into the oven at 16:30 and bakes for 45 minutes. At what time must it come out? (Type it like 09:30.)', af: "'n Koek gaan om 16:30 in die oond en bak 45 minute. Hoe laat moet dit uitkom? (Tik dit soos 09:30.)", a: '17:15', lv: 'R', h: ['30 minutes takes you to 17:00.', '30 minute bring jou by 17:00.'], s: same('16:30 + 30 min = 17:00, + 15 min = 17:15') },
    { en: "Mpho's train leaves at 06:35 and arrives at 09:10. How many minutes long is the trip?", af: 'Mpho se trein vertrek om 06:35 en kom om 09:10 aan. Hoeveel minute lank is die rit?', a: '155', lv: 'P', h: ['Find the time in hours and minutes first, then change it to minutes.', 'Vind eers die tyd in ure en minute, en verander dit dan na minute.'], s: [['06:35 → 07:00: 25 min; 07:00 → 09:00: 2 h; 09:00 → 09:10: 10 min', '2 h 35 min = 120 + 35 = 155 min'], ['06:35 → 07:00: 25 min; 07:00 → 09:00: 2 h; 09:00 → 09:10: 10 min', '2 h 35 min = 120 + 35 = 155 min']] }
  ],
  wb: {
    en: [{ t: 'How long is it? Draw a time line for each.', p: ['10:15 to 12:45', '13:40 to 15:05'], m: [2, 2] },
      { t: 'Write the end time.', p: ['Starts 09:50, lasts 1 h 20 min', 'Starts 17:35, lasts 45 min'], m: [2, 2] },
      { t: 'Use the calendar.', p: ['How many Mondays are in this month?', 'What is the date of the last Friday of the month?'], m: [1, 1] }],
    af: [{ t: 'Hoe lank is dit? Teken \'n tydlyn vir elkeen.', p: ['10:15 tot 12:45', '13:40 tot 15:05'], m: [2, 2] },
      { t: 'Skryf die eindtyd.', p: ['Begin 09:50, duur 1 h 20 min', 'Begin 17:35, duur 45 min'], m: [2, 2] },
      { t: 'Gebruik die kalender.', p: ['Hoeveel Maandae is in hierdie maand?', 'Wat is die datum van die laaste Vrydag van die maand?'], m: [1, 1] }],
    ans: [['2 h 30 min', '45 min + 1 h + 45 min', '45 min + 1 h + 45 min'], ['1 h 25 min', '20 min + 1 h + 5 min', '20 min + 1 h + 5 min'],
      ['11:10', '09:50 + 1 h = 10:50, + 20 min', '09:50 + 1 h = 10:50, + 20 min'], ['18:20', '17:35 + 25 min = 18:00, + 20 min', '17:35 + 25 min = 18:00, + 20 min'],
      ['4', '7, 14, 21, 28', '7, 14, 21, 28'], ['25', 'Fridays: 4, 11, 18, 25', 'Vrydae: 4, 11, 18, 25']]
  }
});
(function () {
  const t = T[3];
  t.qs[4].en += calJune('en'); t.qs[4].af += calJune('af');
  t.wb.en[2].t += calJune('en'); t.wb.af[2].t += calJune('af');
})();

writeChapter(13, { en: 'Time', af: 'Tyd' }, T, process.argv[2] || OUT_DEFAULT);
