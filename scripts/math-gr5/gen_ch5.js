// Grade 5 Math Magician, Chapter 5: Time (one bilingual source).
// Run: node scripts/math-gr5/gen_ch5.js   (writes math-magician/gr5/ch5.js, ch5.af.js, ch5.help.js)
// CAPS 2011 Gr 5 Term 1, 4.4 Time: read, tell and write time in 12-hour and 24-hour formats on analogue and digital
// instruments (hours, minutes, seconds; clocks, watches and stopwatches); calendars; time intervals from seconds up to
// decades; history of time. New in Gr 5: stopwatches and decades. Afrikaans uses vm./nm. for a.m./p.m.
const { ex, def, tip, hero, sim, W, writeChapter, OUT_DEFAULT } = require('./lib.js');
const S = require('./sims_ch5.js');
const T = [];
const same = s => [[s], [s]];
// March 2027 starts on a Monday (calendars here start on Monday)
const cal = lang => {
  const d = lang === 'en' ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] : ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Sa', 'So'];
  let rows = '', r = '';
  for (let n = 1; n <= 31; n++) { r += `<td style="padding:3px 6px;text-align:center">${n}</td>`; if (n % 7 === 0) { rows += `<tr>${r}</tr>`; r = ''; } }
  rows += `<tr>${r}</tr>`;
  return `<table style="border-collapse:collapse;margin:8px 0;font-size:16px" aria-label="${lang === 'en' ? 'March 2027' : 'Maart 2027'}"><caption style="font-weight:800;padding-bottom:4px">${lang === 'en' ? 'March 2027' : 'Maart 2027'}</caption><tr>${d.map(x => `<th style="padding:3px 6px;opacity:.7">${x}</th>`).join('')}</tr>${rows}</table>`;
};

/* ───────────── 501 Reading time ───────────── */
T.push({
  id: 501, name: { en: 'Telling the time', af: 'Tyd lees' }, full: { en: 'Reading time in 12-hour and 24-hour formats', af: 'Tyd lees in 12-uur- en 24-uurformaat' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { am: 'a.m.', pm: 'p.m.', yours: 'Your clock shows', ask24: 'Set the clock to this 24-hour time. Use the buttons, and choose a.m. or p.m.', ask12: 'Set the clock to this time. Read the hands carefully: there is no digital help this time.',
      good: (a, b) => 'Correct! ' + b + ' is the same as ' + a + '.', half: 'The hands are right, but it is the wrong half of the day. Tap the a.m./p.m. button.', bad: (yours, a, b) => 'Not yet. Your clock shows ' + yours + '. You need ' + a + ' (' + b + ').' }
      : { am: 'vm.', pm: 'nm.', yours: 'Jou horlosie wys', ask24: 'Stel die horlosie op hierdie 24-uurtyd. Gebruik die knoppies en kies vm. of nm.', ask12: 'Stel die horlosie op hierdie tyd. Lees die wysers mooi: hierdie keer is daar geen digitale hulp nie.',
      good: (a, b) => 'Reg! ' + b + ' is dieselfde as ' + a + '.', half: 'Die wysers is reg, maar dit is die verkeerde helfte van die dag. Tik op die vm./nm.-knoppie.', bad: (yours, a, b) => 'Nog nie. Jou horlosie wys ' + yours + '. Jy het ' + a + ' (' + b + ') nodig.' };
    const btn = (d, lab) => `<button class="g4-btn ghost" data-d="${d}" style="min-width:64px">${lab}</button>`;
    const m = `<h4>🎮 ${en ? 'Set the Clock' : 'Stel die Horlosie'}</h4><p class="how">${en ? 'Move the hands to show the time. The short hand shows the hours, the long hand the minutes.' : 'Skuif die wysers om die tyd te wys. Die kort wyser wys die ure, die lang wyser die minute.'}</p><div class="g4-big" data-k="target" style="font-size:30px"></div><div class="g4-stage"><svg data-k="face" viewBox="0 0 300 300" style="max-width:260px" role="img" aria-label="${en ? 'clock' : 'horlosie'}"></svg></div><p data-k="read" style="font-size:17px;margin:4px 0;min-height:22px"></p><div class="g4-row">${btn(-60, (en ? 'hour' : 'uur') + ' −')}${btn(60, (en ? 'hour' : 'uur') + ' +')}<button class="g4-btn" data-k="ap" aria-label="${en ? 'a.m. or p.m.' : 'vm. of nm.'}"></button></div><div class="g4-row">${btn(-5, '− 5 min')}${btn(5, '+ 5 min')}${btn(-1, '− 1')}${btn(1, '+ 1')}</div><div class="g4-row"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('full-moon', 'A day has <strong>24 hours</strong>. A 12-hour clock counts to 12 twice and uses <strong>a.m.</strong> (before noon) and <strong>p.m.</strong> (after noon). A 24-hour clock counts all the way from 00:00 to 23:59.') +
      def('12-hour and 24-hour time', 'From 1 o\'clock in the afternoon, add 12 to the hours: 3:40 p.m. → <strong>15:40</strong>. Before noon the hours stay the same, with a 0 in front if there is only one digit: 7:05 a.m. → <strong>07:05</strong>.<br>Be careful with 12. Just after noon, add nothing: 12:45 p.m. → <strong>12:45</strong>. Just after midnight, the 12 becomes 00: 12:35 a.m. → <strong>00:35</strong>. So noon is <strong>12:00</strong> and midnight is <strong>00:00</strong>.') +
      ex('Reading clocks and stopwatches', [S.clock(4, 20, 160) + 'The short hand is just past 4 and the long hand is on 4 (20 minutes). In the afternoon this is 4:20 p.m. = <strong>16:20</strong>.', 'A stopwatch shows <span class="math">2:35</span>: 2 minutes and 35 seconds = <span class="math">120 + 35 = 155</span> seconds.']) +
      sim('g5-s501', S.s501, L, m) + tip('There are 60 seconds in a minute and 60 minutes in an hour. On a clock, each number stands for 5 minutes for the long hand.')
      : hero('full-moon', '\'n Dag het <strong>24 uur</strong>. \'n 12-uurhorlosie tel twee keer tot 12 en gebruik <strong>vm.</strong> (voormiddag) en <strong>nm.</strong> (namiddag). \'n 24-uurhorlosie tel heelpad van 00:00 tot 23:59.') +
      def('12-uur- en 24-uurtyd', 'Van 1-uur in die middag af, tel 12 by die ure: 3:40 nm. → <strong>15:40</strong>. Voor middag bly die ure dieselfde, met \'n 0 voor as daar net een syfer is: 7:05 vm. → <strong>07:05</strong>.<br>Wees versigtig met 12. Net ná middag tel jy niks by nie: 12:45 nm. → <strong>12:45</strong>. Net ná middernag word die 12 \'n 00: 12:35 vm. → <strong>00:35</strong>. So middag is <strong>12:00</strong> en middernag is <strong>00:00</strong>.') +
      ex('Horlosies en stophorlosies lees', [S.clock(4, 20, 160, 'horlosie') + 'Die kort wyser is net verby 4 en die lang wyser is op 4 (20 minute). In die middag is dit 4:20 nm. = <strong>16:20</strong>.', '\'n Stophorlosie wys <span class="math">2:35</span>: 2 minute en 35 sekondes = <span class="math">120 + 35 = 155</span> sekondes.']) +
      sim('g5-s501', S.s501, L, m) + tip('Daar is 60 sekondes in \'n minuut en 60 minute in \'n uur. Op \'n horlosie staan elke getal vir 5 minute vir die lang wyser.');
  },
  qs: [
    { en: 'Which 24-hour time is the same as 8:25 p.m.?', af: 'Watter 24-uurtyd is dieselfde as 8:25 nm.?', o: [['08:25', '20:25', '18:25', '21:25'], ['08:25', '20:25', '18:25', '21:25']], a: 1, lv: 'K', h: ['8:25 p.m. is in the evening, so add 12 to the hours.', '8:25 nm. is in die aand, so tel 12 by die ure.'], s: same('8 + 12 = 20 → 20:25') },
    { en: 'Write 9:15 p.m. in 24-hour format.', af: 'Skryf 9:15 nm. in 24-uurformaat.', a: '21:15', alt: ['21h15'], lv: 'R', h: ['9 + 12 = 21', '9 + 12 = 21'], s: same('9 + 12 = 21 → 21:15') },
    { en: 'What is 06:40 in 12-hour format?', af: 'Wat is 06:40 in 12-uurformaat?', o: [['6:40 a.m.', '6:40 p.m.', '4:06 a.m.', '18:40 p.m.'], ['6:40 vm.', '6:40 nm.', '4:06 vm.', '18:40 nm.']], a: 0, lv: 'R', h: ['06 is before 12, so it is in the morning.', '06 is voor 12, so dit is in die oggend.'], s: [['06:40 is before noon: 6:40 a.m.'], ['06:40 is voor middag: 6:40 vm.']] },
    { en: 'It is afternoon. What time does the clock show?' + S.clock(2, 40, 150), af: 'Dit is middag. Watter tyd wys die horlosie?' + S.clock(2, 40, 150, 'horlosie'), o: [['14:40', '02:40', '14:08', '12:40'], ['14:40', '02:40', '14:08', '12:40']], a: 0, lv: 'C', h: ['Short hand: hours. Long hand on 8 means 40 minutes.', 'Kort wyser: ure. Die lang wyser op 8 beteken 40 minute.'], s: same('2:40 + 12 h → 14:40') },
    { en: 'How is midnight written in 24-hour format?', af: 'Hoe word middernag in 24-uurformaat geskryf?', o: [['12:00', '24:60', '00:00', '12:60'], ['12:00', '24:60', '00:00', '12:60']], a: 2, lv: 'K', h: ['A new day starts at midnight.', '\'n Nuwe dag begin om middernag.'], s: [['The 24-hour clock starts again at 00:00 at midnight. 12:00 is noon.'], ['Die 24-uurhorlosie begin weer by 00:00 om middernag. 12:00 is middag.']] },
    { en: 'A stopwatch shows 3:25 (minutes:seconds). How many seconds is that?', af: '\'n Stophorlosie wys 3:25 (minute:sekondes). Hoeveel sekondes is dit?', a: '205', lv: 'C', h: ['1 minute = 60 seconds.', '1 minuut = 60 sekondes.'], s: same('3 × 60 + 25 = 205') },
    { en: 'Which is the latest time?', af: 'Watter een is die laatste tyd?', o: [['8:45 a.m.', '14:20', '11:59 a.m.', '2:10 p.m.'], ['8:45 vm.', '14:20', '11:59 vm.', '2:10 nm.']], a: 1, lv: 'C', h: ['Write them all in 24-hour format.', 'Skryf hulle almal in 24-uurformaat.'], s: same('08:45; 14:20; 11:59; 14:10 → 14:20') },
    { en: 'The school bus leaves at 07:10. Thabo gets to the bus stop 5 minutes early. At what time does he get there? (24-hour format)', af: 'Die skoolbus vertrek om 07:10. Thabo kom 5 minute vroeg by die bushalte. Hoe laat kom hy daar? (24-uurformaat)', a: '07:05', alt: ['7:05', '07h05', '7h05'], lv: 'P', h: ['Early means before: subtract 5 minutes.', 'Vroeg beteken voor: trek 5 minute af.'], s: same('07:10 − 5 min = 07:05') }
  ],
  wb: {
    en: [{ t: 'Write in 24-hour format.', p: ['6:30 a.m.', '6:30 p.m.', '11:55 p.m.', '12:15 p.m.'], m: [1, 1, 1, 1] },
      { t: 'Write in 12-hour format, with a.m. or p.m.', p: ['13:45', '00:20', '09:05'], m: [1, 1, 1] },
      { t: 'Draw a clock face and show 17:25 on it.', p: [''], m: [2] }],
    af: [{ t: 'Skryf in 24-uurformaat.', p: ['6:30 vm.', '6:30 nm.', '11:55 nm.', '12:15 nm.'], m: [1, 1, 1, 1] },
      { t: 'Skryf in 12-uurformaat, met vm. of nm.', p: ['13:45', '00:20', '09:05'], m: [1, 1, 1] },
      { t: 'Teken \'n horlosie en wys 17:25 daarop.', p: [''], m: [2] }],
    ans: [['06:30', '', ''], ['18:30', '6 + 12', '6 + 12'], ['23:55', '11 + 12', '11 + 12'], ['12:15', 'just after noon: no 12 added', 'net ná middag: geen 12 bygetel nie'],
      ['1:45', 'p.m.', 'nm.'], ['12:20', 'a.m. (just after midnight)', 'vm. (net ná middernag)'], ['9:05', 'a.m.', 'vm.'],
      ['17:25', 'short hand a little less than halfway between 5 and 6; long hand on 5', 'kort wyser \'n bietjie minder as halfpad tussen 5 en 6; lang wyser op 5']]
  }
});

/* ───────────── 502 Calendars ───────────── */
T.push({
  id: 502, name: { en: 'Calendars', af: 'Kalenders' }, full: { en: 'Reading calendars', af: 'Kalenders lees' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { short: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ord: ['first', 'second', 'third', 'fourth'],
      qDay: (d, mo) => 'On which day of the week is <b>' + d + ' ' + mo + '</b>?', qAfter: (d, w, x) => 'Which date is <b>' + w + (w === 1 ? ' week' : ' weeks') + (x ? ' and ' + x + (x === 1 ? ' day' : ' days') : '') + '</b> after the ' + d + (d > 10 && d < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][d % 10] || 'th') + '?', qNth: (o, day) => 'Which date is the <b>' + o + ' ' + day + '</b> of the month?',
      tapDay: 'Tap the day of the week at the top.', tapDate: 'Tap the date on the calendar.', goodDay: d => 'Yes, it is a ' + d + '.', badDay: 'Not that day. Find the date, then look straight up to its column.',
      goodDate: (n, d) => 'Correct: the ' + n + (n > 10 && n < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th') + ', a ' + d + '.', badDate: k => k === 1 ? 'Not that one. One week later is the same weekday, 7 days down. Then count the extra days.' : 'Not that one. Find the first one in the column, then go down one row for each week.' }
      : { short: ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Sa', 'So'], days: ['Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrydag', 'Saterdag', 'Sondag'], months: ['Januarie', 'Februarie', 'Maart', 'April', 'Mei', 'Junie', 'Julie', 'Augustus', 'September', 'Oktober', 'November', 'Desember'], ord: ['eerste', 'tweede', 'derde', 'vierde'],
      qDay: (d, mo) => 'Op watter dag van die week is <b>' + d + ' ' + mo + '</b>?', qAfter: (d, w, x) => 'Watter datum is <b>' + w + (w === 1 ? ' week' : ' weke') + (x ? ' en ' + x + (x === 1 ? ' dag' : ' dae') : '') + '</b> ná die ' + d + (d === 1 || d === 8 || d > 19 ? 'ste' : 'de') + '?', qNth: (o, day) => 'Watter datum is die <b>' + o + ' ' + day + '</b> van die maand?',
      tapDay: 'Tik die dag van die week bo-aan.', tapDate: 'Tik die datum op die kalender.', goodDay: d => 'Ja, dit is \'n ' + d + '.', badDay: 'Nie daardie dag nie. Vind die datum en kyk dan reguit op na sy kolom.',
      goodDate: (n, d) => 'Reg: die ' + n + (n === 1 || n === 8 || n > 19 ? 'ste' : 'de') + ', \'n ' + d + '.', badDate: k => k === 1 ? 'Nie daardie een nie. Een week later is dieselfde weekdag, 7 dae laer af. Tel dan die ekstra dae.' : 'Nie daardie een nie. Vind die eerste een in die kolom en gaan dan een ry af vir elke week.' };
    const m = `<h4>🎮 ${en ? 'Calendar Detective' : 'Kalenderspeurder'}</h4><p class="how">${en ? 'A real month from 2026 to 2028. Answer by tapping the calendar.' : '\'n Regte maand van 2026 tot 2028. Antwoord deur op die kalender te tik.'}</p><p data-k="ask" style="font-size:20px;margin:6px 0"></p><div data-k="grid"></div><div class="g4-row"><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('sunflower', 'A <strong>calendar</strong> shows the days, weeks and months of a year. One week is 7 days, so the same weekday is always 7 days apart.') +
      def('Days, weeks, months and years', '7 days = 1 week. A year has 12 months, 52 weeks and 1 day (365 days). Every 4 years there is a <strong>leap year</strong> with 366 days: February then has 29 days (2028 is a leap year). April, June, September and November have 30 days; February has 28 or 29; all the others have 31.' + cal('en')) +
      ex('Reading the calendar for March 2027', ['1 March is a Monday, so 8, 15, 22 and 29 March are Mondays too.', '18 March: go to the Mondays, then 3 days further → <strong>Thursday</strong>.', '2 weeks after 9 March: <span class="math">9 + 14 = 23</span> March.']) +
      ex('Past the end of the month, and counting in weeks', ['From 26 April to 5 May: April has 30 days, so it is <span class=\"math\">30 − 26 = 4</span> days to the end of April. Then 5 more days: <span class=\"math\">4 + 5 = 9</span> <strong>days</strong>.', 'A holiday starts on a Monday. Which weekday is the 17th day? Day 1 is a Monday, so days 8 and 15 are Mondays too (7 more each time).', 'Day 17 is 2 days after day 15, so it is a <strong>Wednesday</strong>.']) +
      sim('g5-s502', S.s502, L, m) + tip('Knuckle trick: make two fists and count the months over your knuckles and the gaps. Months on a knuckle have 31 days.')
      : hero('sunflower', '\'n <strong>Kalender</strong> wys die dae, weke en maande van \'n jaar. Een week is 7 dae, so dieselfde weekdag is altyd 7 dae uitmekaar.') +
      def('Dae, weke, maande en jare', '7 dae = 1 week. \'n Jaar het 12 maande, 52 weke en 1 dag (365 dae). Elke 4 jaar is daar \'n <strong>skrikkeljaar</strong> met 366 dae: Februarie het dan 29 dae (2028 is \'n skrikkeljaar). April, Junie, September en November het 30 dae; Februarie het 28 of 29; al die ander het 31.' + cal('af')) +
      ex('Die kalender vir Maart 2027 lees', ['1 Maart is \'n Maandag, so 8, 15, 22 en 29 Maart is ook Maandae.', '18 Maart: gaan na die Maandae en dan 3 dae verder → <strong>Donderdag</strong>.', '2 weke ná 9 Maart: <span class="math">9 + 14 = 23</span> Maart.']) +
      ex('Verby die einde van die maand, en tel in weke', ['Van 26 April tot 5 Mei: April het 30 dae, so dit is <span class=\"math\">30 − 26 = 4</span> dae tot die einde van April. Dan nog 5 dae: <span class=\"math\">4 + 5 = 9</span> <strong>dae</strong>.', "'n Vakansie begin op 'n Maandag. Watter weekdag is die 17de dag? Dag 1 is 'n Maandag, so dag 8 en dag 15 is ook Maandae (elke keer 7 meer).", "Dag 17 is 2 dae ná dag 15, so dit is 'n <strong>Woensdag</strong>."]) +
      sim('g5-s502', S.s502, L, m) + tip('Kneukeltruuk: maak twee vuiste en tel die maande oor jou kneukels en die gapings. Maande op \'n kneukel het 31 dae.');
  },
  qs: [
    { en: 'On which day of the week is 26 March 2027?' + cal('en'), af: 'Op watter dag van die week is 26 Maart 2027?' + cal('af'), o: [['Tuesday', 'Wednesday', 'Thursday', 'Friday'], ['Dinsdag', 'Woensdag', 'Donderdag', 'Vrydag']], a: 3, lv: 'R', h: ['Find 26 and look up to its column.', 'Vind 26 en kyk op na sy kolom.'], s: [['22 March is a Monday, so 26 March is 4 days later: Friday.'], ['22 Maart is \'n Maandag, so 26 Maart is 4 dae later: Vrydag.']] },
    { en: 'How many Wednesdays are there in March 2027?' + cal('en'), af: 'Hoeveel Woensdae is daar in Maart 2027?' + cal('af'), a: '5', lv: 'R', h: ['Count down the Wednesday column.', 'Tel af in die Woensdag-kolom.'], s: same('3, 10, 17, 24, 31 → 5') },
    { en: 'How many days are there in 3 weeks and 4 days?', af: 'Hoeveel dae is daar in 3 weke en 4 dae?', a: '25', lv: 'K', h: ['1 week = 7 days.', '1 week = 7 dae.'], s: same('3 × 7 + 4 = 25') },
    { en: 'Which month has 30 days?', af: 'Watter maand het 30 dae?', o: [['February', 'March', 'September', 'December'], ['Februarie', 'Maart', 'September', 'Desember']], a: 2, lv: 'K', h: ['April, June, September and November …', 'April, Junie, September en November …'], s: [['September has 30 days; March and December have 31; February has 28 or 29.'], ['September het 30 dae; Maart en Desember het 31; Februarie het 28 of 29.']] },
    { en: 'Sizwe\'s birthday is on 8 March. His party is exactly 3 weeks later. On what date in March is the party? Type only the number of the day.', af: 'Sizwe se verjaarsdag is op 8 Maart. Sy partytjie is presies 3 weke later. Op watter datum in Maart is die partytjie? Tik net die getal van die dag.', a: '29', lv: 'R', h: ['3 weeks = 21 days.', '3 weke = 21 dae.'], s: same('8 + 21 = 29') },
    { en: 'How many days are there from 25 March to 4 April? (March has 31 days.)', af: 'Hoeveel dae is daar van 25 Maart tot 4 April? (Maart het 31 dae.)', a: '10', lv: 'C', h: ['25 March to 31 March, then 4 more days.', '25 Maart tot 31 Maart, dan nog 4 dae.'], s: same('31 − 25 = 6; 6 + 4 = 10') },
    { en: 'Which year is a leap year?', af: 'Watter jaar is \'n skrikkeljaar?', o: [['2025', '2026', '2027', '2028'], ['2025', '2026', '2027', '2028']], a: 3, lv: 'R', h: ['A leap year comes every 4 years; 2024 was one.', '\'n Skrikkeljaar kom elke 4 jaar; 2024 was een.'], s: same('2024 + 4 = 2028') },
    { en: 'A holiday starts on a Friday and lasts 23 days. On which day of the week is the 23rd day?', af: '\'n Vakansie begin op \'n Vrydag en duur 23 dae. Op watter dag van die week is die 23ste dag?', o: [['Friday', 'Saturday', 'Sunday', 'Thursday'], ['Vrydag', 'Saterdag', 'Sondag', 'Donderdag']], a: 1, lv: 'P', h: ['Days 1, 8, 15 and 22 are Fridays.', 'Dae 1, 8, 15 en 22 is Vrydae.'], s: [['Day 22 is a Friday (1 + 21), so day 23 is a Saturday.'], ['Dag 22 is \'n Vrydag (1 + 21), so dag 23 is \'n Saterdag.']] }
  ],
  wb: {
    en: [{ t: 'Use the calendar for March 2027.' + cal('en'), p: ['What is the date of the third Friday?', 'What is the date of the second Saturday?', 'How many days are there from 5 March to 29 March?'], m: [1, 1, 2] },
      { t: 'How many days are there in …', p: ['5 weeks?', '2 weeks and 6 days?', 'April and May together?'], m: [1, 1, 2] },
      { t: 'Answer.', p: ['How many months are there in 3 years?', 'How many days are there in a leap year?'], m: [1, 1] }],
    af: [{ t: 'Gebruik die kalender vir Maart 2027.' + cal('af'), p: ['Wat is die datum van die derde Vrydag?', 'Wat is die datum van die tweede Saterdag?', 'Hoeveel dae is daar van 5 Maart tot 29 Maart?'], m: [1, 1, 2] },
      { t: 'Hoeveel dae is daar in …', p: ['5 weke?', '2 weke en 6 dae?', 'April en Mei saam?'], m: [1, 1, 2] },
      { t: 'Beantwoord.', p: ['Hoeveel maande is daar in 3 jaar?', 'Hoeveel dae is daar in \'n skrikkeljaar?'], m: [1, 1] }],
    ans: [['19', 'Fridays: 5, 12, 19', 'Vrydae: 5, 12, 19'], ['13', 'Saturdays: 6, 13', 'Saterdae: 6, 13'], ['24', '29 − 5', '29 − 5'],
      ['35', '5 × 7', '5 × 7'], ['20', '2 × 7 + 6', '2 × 7 + 6'], ['61', '30 + 31', '30 + 31'],
      ['36', '3 × 12', '3 × 12'], ['366', 'February has 29 days', 'Februarie het 29 dae']]
  }
});

/* ───────────── 503 Time intervals ───────────── */
T.push({
  id: 503, name: { en: 'How long?', af: 'Hoe lank?' }, full: { en: 'Calculating time intervals', af: 'Tydsduur bereken' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { ask: 'How long is it from the first time to the second? Type hours and minutes, then tap Check.', good: 'Correct!', bad: 'Not quite.', res: (h, m, d) => 'It is <b>' + h + ' h' + (m ? ' ' + m + ' min' : '') + '</b> (' + d + ' minutes). Look at the jumps on the timeline.' }
      : { ask: 'Hoe lank is dit van die eerste tyd tot die tweede? Tik ure en minute en tik dan op Toets.', good: 'Reg!', bad: 'Nie heeltemal nie.', res: (h, m, d) => 'Dit is <b>' + h + ' h' + (m ? ' ' + m + ' min' : '') + '</b> (' + d + ' minute). Kyk na die spronge op die tydlyn.' };
    const m = `<h4>🎮 ${en ? 'Time Jumps' : 'Tydspronge'}</h4><p class="how">${en ? 'Jump to the next whole hour, then jump whole hours, then the minutes that are left.' : 'Spring na die volgende heel uur, spring dan heel ure, en dan die minute wat oorbly.'}</p><div class="g4-big" data-k="task" style="font-size:28px"></div><div class="g4-row"><input class="g4-input" data-k="h" inputmode="numeric" aria-label="${en ? 'hours' : 'ure'}" style="width:70px"><span style="font-size:20px">h</span><input class="g4-input" data-k="m" inputmode="numeric" aria-label="${en ? 'minutes' : 'minute'}" style="width:70px"><span style="font-size:20px">min</span><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-stage"><svg data-k="svg" viewBox="0 0 400 115" role="img" aria-label="${en ? 'timeline' : 'tydlyn'}"></svg></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    return en ? hero('tortoise', 'How long does the trip take? How many days until the holiday? To find a <strong>time interval</strong>, count on from the start time to the end time.') +
      ex('From 08:45 to 11:20', ['08:45 → 09:00 is <strong>15 min</strong>.', '09:00 → 11:00 is <strong>2 h</strong>.', '11:00 → 11:20 is <strong>20 min</strong>.', 'Altogether: 2 h 35 min = <span class="math">120 + 35 = 155</span> minutes.']) +
      ex('Days and seconds', ['From 12 June to 3 July: 18 days to the end of June (<span class="math">30 − 12</span>), then 3 more → <strong>21 days</strong>. If the first day and the last day must <strong>both</strong> be counted, count one more: 22 days.', 'Two runners take 3 min 48 s and 4 min 15 s: <span class="math">228 s</span> and <span class="math">255 s</span>, so the difference is <strong>27 s</strong>.']) +
      ex('When does it end? When must it start?', ['A match starts at 09:40 and lasts 50 minutes. 20 minutes take you to 10:00, and 30 more minutes to <strong>10:30</strong>.', 'You must be at school at 14:20 and the walk takes 45 minutes. Go <strong>back</strong>: 20 minutes to 14:00, and 25 more minutes to <strong>13:35</strong>. That is when you must leave.']) +
      ex('Past midnight: from 21:45 to 04:20 the next morning', ['Midnight is 00:00. From 21:45 to 22:00 is 15 min, and from 22:00 to midnight is 2 h.', 'From midnight to 04:20 is 4 h 20 min.', 'Altogether: 2 h 15 min + 4 h 20 min = <strong>6 h 35 min</strong>. In minutes: <span class=\"math\">6 × 60 + 35 = 395</span>.']) +
      sim('g5-s503', S.s503, L, m) + tip('Do not subtract times like ordinary numbers: 11:20 − 08:45 is not 2:75. There are 60 minutes in an hour, not 100.')
      : hero('tortoise', 'Hoe lank duur die rit? Hoeveel dae tot die vakansie? Om \'n <strong>tydsduur</strong> te vind, tel aan van die begintyd tot die eindtyd.') +
      ex('Van 08:45 tot 11:20', ['08:45 → 09:00 is <strong>15 min</strong>.', '09:00 → 11:00 is <strong>2 h</strong>.', '11:00 → 11:20 is <strong>20 min</strong>.', 'Altesaam: 2 h 35 min = <span class="math">120 + 35 = 155</span> minute.']) +
      ex('Dae en sekondes', ['Van 12 Junie tot 3 Julie: 18 dae tot die einde van Junie (<span class="math">30 − 12</span>), dan nog 3 → <strong>21 dae</strong>. As die eerste dag en die laaste dag <strong>albei</strong> getel moet word, tel een meer: 22 dae.', 'Twee hardlopers neem 3 min 48 s en 4 min 15 s: <span class="math">228 s</span> en <span class="math">255 s</span>, so die verskil is <strong>27 s</strong>.']) +
      ex('Wanneer eindig dit? Wanneer moet dit begin?', ["'n Wedstryd begin om 09:40 en duur 50 minute. 20 minute neem jou tot 10:00, en nog 30 minute tot <strong>10:30</strong>.", 'Jy moet om 14:20 by die skool wees en die stap duur 45 minute. Gaan <strong>terug</strong>: 20 minute tot 14:00, en nog 25 minute tot <strong>13:35</strong>. Dit is wanneer jy moet vertrek.']) +
      ex('Verby middernag: van 21:45 tot 04:20 die volgende oggend', ['Middernag is 00:00. Van 21:45 tot 22:00 is 15 min, en van 22:00 tot middernag is 2 h.', 'Van middernag tot 04:20 is 4 h 20 min.', 'Altesaam: 2 h 15 min + 4 h 20 min = <strong>6 h 35 min</strong>. In minute: <span class=\"math\">6 × 60 + 35 = 395</span>.']) +
      sim('g5-s503', S.s503, L, m) + tip('Moenie tye soos gewone getalle aftrek nie: 11:20 − 08:45 is nie 2:75 nie. Daar is 60 minute in \'n uur, nie 100 nie.');
  },
  qs: [
    { en: 'A film starts at 14:30 and ends at 16:05. How many minutes long is it?', af: '\'n Fliek begin om 14:30 en eindig om 16:05. Hoeveel minute lank is dit?', a: '95', lv: 'R', h: ['14:30 → 15:00 → 16:00 → 16:05', '14:30 → 15:00 → 16:00 → 16:05'], s: same('30 + 60 + 5 = 95') },
    { en: 'How many minutes are there from 07:50 to 11:15?', af: 'Hoeveel minute is daar van 07:50 tot 11:15?', a: '205', lv: 'R', h: ['Jump to 08:00 first.', 'Spring eers na 08:00.'], s: same('10 + 180 + 15 = 205') },
    { en: 'A lesson starts at 10:50 and lasts 45 minutes. When does it end?', af: '\'n Les begin om 10:50 en duur 45 minute. Wanneer eindig dit?', o: [['11:35', '11:30', '11:45', '10:95'], ['11:35', '11:30', '11:45', '10:95']], a: 0, lv: 'R', h: ['10 minutes takes you to 11:00.', '10 minute bring jou by 11:00.'], s: same('10:50 + 10 min = 11:00; 11:00 + 35 min = 11:35') },
    { en: 'How long is it from 10:50 to 14:05?', af: 'Hoe lank is dit van 10:50 tot 14:05?', o: [['3 h 15 min', '4 h 15 min', '3 h 55 min', '4 h 45 min'], ['3 h 15 min', '4 h 15 min', '3 h 55 min', '4 h 45 min']], a: 0, lv: 'C', h: ['10:50 → 11:00 → 14:00 → 14:05', '10:50 → 11:00 → 14:00 → 14:05'], s: same('10 min + 3 h + 5 min = 3 h 15 min') },
    { en: 'One runner finishes a race in 2 min 52 s. Another takes 3 min 10 s. How many seconds faster is the first runner?', af: 'Een hardloper voltooi \'n wedloop in 2 min 52 s. \'n Ander neem 3 min 10 s. Hoeveel sekondes vinniger is die eerste hardloper?', a: '18', lv: 'C', h: ['Change both times to seconds.', 'Verander albei tye na sekondes.'], s: same('2 × 60 + 52 = 172; 3 × 60 + 10 = 190; 190 − 172 = 18') },
    { en: 'Gogo arrives on 14 June and leaves on 6 July. How many days does she stay? (June has 30 days.)', af: 'Gogo kom op 14 Junie en vertrek op 6 Julie. Hoeveel dae bly sy? (Junie het 30 dae.)', a: '22', lv: 'C', h: ['Count to the end of June, then add the July days.', 'Tel tot aan die einde van Junie en tel dan die Julie-dae by.'], s: same('30 − 14 = 16; 16 + 6 = 22') },
    { en: 'A train leaves at 22:40 and arrives at 05:10 the next morning. How many minutes does the trip take?', af: '\'n Trein vertrek om 22:40 en kom die volgende oggend om 05:10 aan. Hoeveel minute duur die rit?', a: '390', lv: 'C', h: ['22:40 → 00:00 → 05:00 → 05:10', '22:40 → 00:00 → 05:00 → 05:10'], s: same('80 + 300 + 10 = 390') },
    { en: 'Bread must bake for 1 h 25 min. It goes into the oven at 16:50. At what time must it come out? (24-hour format)', af: 'Brood moet 1 h 25 min bak. Dit gaan om 16:50 in die oond. Hoe laat moet dit uitkom? (24-uurformaat)', a: '18:15', alt: ['18h15'], lv: 'P', h: ['Add 1 hour, then 25 minutes.', 'Tel 1 uur by en dan 25 minute.'], s: same('16:50 + 1 h = 17:50; 17:50 + 10 min = 18:00; 18:00 + 15 min = 18:15') }
  ],
  wb: {
    en: [{ t: 'How long is it? Give the answer in hours and minutes.', p: ['07:30 to 09:15', '11:40 to 13:05', '19:55 to 23:20'], m: [2, 2, 2] },
      { t: 'What time will it be? (24-hour format)', p: ['45 minutes after 08:30', '2 h 40 min after 10:35', '1 h 15 min before 13:00'], m: [1, 2, 2] },
      { t: 'A school holiday runs from 24 June to 18 July, with both days included. How many days is that? (June has 30 days.)', p: [''], m: [2] }],
    af: [{ t: 'Hoe lank is dit? Gee die antwoord in ure en minute.', p: ['07:30 tot 09:15', '11:40 tot 13:05', '19:55 tot 23:20'], m: [2, 2, 2] },
      { t: 'Hoe laat sal dit wees? (24-uurformaat)', p: ['45 minute ná 08:30', '2 h 40 min ná 10:35', '1 h 15 min voor 13:00'], m: [1, 2, 2] },
      { t: '\'n Skoolvakansie duur van 24 Junie tot 18 Julie, albei dae ingesluit. Hoeveel dae is dit? (Junie het 30 dae.)', p: [''], m: [2] }],
    ans: [['1 h 45 min', '30 min + 1 h + 15 min', '30 min + 1 h + 15 min'], ['1 h 25 min', '20 min + 1 h + 5 min', '20 min + 1 h + 5 min'], ['3 h 25 min', '5 min + 3 h + 20 min', '5 min + 3 h + 20 min'],
      ['09:15', '', ''], ['13:15', '10:35 + 2 h = 12:35; + 40 min', '10:35 + 2 h = 12:35; + 40 min'], ['11:45', '13:00 − 1 h = 12:00; − 15 min', '13:00 − 1 h = 12:00; − 15 min'],
      ['25', '7 days in June (24 to 30) + 18 in July', '7 dae in Junie (24 tot 30) + 18 in Julie']]
  }
});

/* ───────────── 504 Units of time and the history of time ───────────── */
T.push({
  id: 504, name: { en: 'Units of time', af: 'Tydeenhede' }, full: { en: 'Units of time and how time was measured long ago', af: 'Tydeenhede en hoe tyd lank gelede gemeet is' },
  body: lang => {
    const en = lang === 'en';
    const L = en ? { u: { min: 'min', s: 's', h: 'h', wk: 'weeks', day: 'days', yr: 'years', mo: 'months', dec: 'decades' }, ask: 'Change to the smaller unit. Type the number and tap Check.', good: 'Correct!', bad: 'Not quite.' }
      : { u: { min: 'min', s: 's', h: 'h', wk: 'weke', day: 'dae', yr: 'jaar', mo: 'maande', dec: 'dekades' }, ask: 'Verander na die kleiner eenheid. Tik die getal en tik op Toets.', good: 'Reg!', bad: 'Nie heeltemal nie.' };
    const m = `<h4>🎮 ${en ? 'Time Converter' : 'Tydomsetter'}</h4><p class="how">${en ? 'Multiply the bigger unit, then add what is left over.' : 'Vermenigvuldig die groter eenheid en tel dan by wat oorbly.'}</p><div class="g4-big" data-k="task" style="font-size:26px"></div><div class="g4-row"><input class="g4-input" data-k="ans" inputmode="numeric" aria-label="${en ? 'answer' : 'antwoord'}"><button class="g4-btn" data-k="check">${W[lang].check}</button><button class="g4-btn ghost" data-k="new">${W[lang].newQ}</button></div><div class="g4-out" data-k="out" aria-live="polite"></div>`;
    const table = en ? '60 seconds = 1 minute · 60 minutes = 1 hour · 24 hours = 1 day · 7 days = 1 week · 12 months = 1 year · 365 days = 1 year (366 in a leap year) · 10 years = 1 <strong>decade</strong>'
      : '60 sekondes = 1 minuut · 60 minute = 1 uur · 24 uur = 1 dag · 7 dae = 1 week · 12 maande = 1 jaar · 365 dae = 1 jaar (366 in \'n skrikkeljaar) · 10 jaar = 1 <strong>dekade</strong>';
    return en ? hero('candle', 'Long before clocks, people used the sun, water, sand and candles to measure time. Today we measure it in seconds, minutes, hours, days and even <strong>decades</strong>.') +
      def('Units of time', table) +
      ex('Converting to a smaller unit', ['<span class="math">3 h 25 min = 3 × 60 + 25 = 205</span> min', '<span class="math">5 weeks 3 days = 5 × 7 + 3 = 38</span> days', '<span class="math">3 decades = 3 × 10 = 30</span> years']) +
      def('Time long ago', 'A <strong>sundial</strong> uses the shadow of a stick: the shadow moves as the sun crosses the sky. A <strong>water clock</strong> lets water drip from a bowl with marks. An <strong>hourglass</strong> lets sand run from top to bottom. A <strong>candle clock</strong> has marks that burn away one by one. Months came from watching the moon change.') +
      sim('g5-s504', S.s504, L, m) + tip('To change to a bigger unit, divide: 150 min ÷ 60 = 2 remainder 30, so 150 min = 2 h 30 min.')
      : hero('candle', 'Lank voor horlosies het mense die son, water, sand en kerse gebruik om tyd te meet. Vandag meet ons dit in sekondes, minute, ure, dae en selfs <strong>dekades</strong>.') +
      def('Tydeenhede', table) +
      ex('Omskakel na \'n kleiner eenheid', ['<span class="math">3 h 25 min = 3 × 60 + 25 = 205</span> min', '<span class="math">5 weke 3 dae = 5 × 7 + 3 = 38</span> dae', '<span class="math">3 dekades = 3 × 10 = 30</span> jaar']) +
      def('Tyd lank gelede', '\'n <strong>Sonwyser</strong> gebruik die skaduwee van \'n stok: die skaduwee beweeg soos die son oor die lug gaan. \'n <strong>Waterhorlosie</strong> laat water uit \'n bak met merke drup. \'n <strong>Uurglas</strong> laat sand van bo na onder loop. \'n <strong>Kershorlosie</strong> het merke wat een vir een wegbrand. Maande het ontstaan deur te kyk hoe die maan verander.') +
      sim('g5-s504', S.s504, L, m) + tip('Om na \'n groter eenheid te verander, deel: 150 min ÷ 60 = 2 res 30, so 150 min = 2 h 30 min.');
  },
  qs: [
    { en: '3 h = ? min', af: '3 h = ? min', a: '180', lv: 'K', h: ['1 h = 60 min', '1 h = 60 min'], s: same('3 × 60 = 180') },
    { en: '4 min 25 s = ? s', af: '4 min 25 s = ? s', a: '265', lv: 'R', h: ['4 × 60, then add 25.', '4 × 60, tel dan 25 by.'], s: same('4 × 60 + 25 = 265') },
    { en: '8 weeks 2 days = ? days', af: '8 weke 2 dae = ? dae', a: '58', lv: 'R', h: ['1 week = 7 days', '1 week = 7 dae'], s: same('8 × 7 + 2 = 58') },
    { en: '7 decades = ? years', af: '7 dekades = ? jaar', a: '70', lv: 'K', h: ['1 decade = 10 years', '1 dekade = 10 jaar'], s: same('7 × 10 = 70') },
    { en: '2 years 5 months = ? months', af: '2 jaar 5 maande = ? maande', a: '29', lv: 'R', h: ['1 year = 12 months', '1 jaar = 12 maande'], s: same('2 × 12 + 5 = 29') },
    { en: 'How many hours are there in one week?', af: 'Hoeveel uur is daar in een week?', a: '168', lv: 'C', h: ['7 days, each with 24 hours.', '7 dae, elk met 24 uur.'], s: same('7 × 24 = 168') },
    { en: 'How did people long ago tell the time with a sundial?', af: 'Hoe het mense lank gelede met \'n sonwyser die tyd gelees?', o: [['From the shadow of a stick in the sun', 'From water dripping out of a bowl', 'From sand running through a glass', 'From a battery'], ['Uit die skaduwee van \'n stok in die son', 'Uit water wat uit \'n bak drup', 'Uit sand wat deur \'n glas loop', 'Uit \'n battery']], a: 0, lv: 'K', h: ['"Sun" is in the name.', '"Son" is in die naam.'], s: [['The shadow moves as the sun moves across the sky.'], ['Die skaduwee beweeg soos die son oor die lug beweeg.']] },
    { en: 'Zanele sleeps 9 hours every night. How many hours does she sleep in 2 weeks?', af: 'Zanele slaap elke nag 9 uur. Hoeveel uur slaap sy in 2 weke?', a: '126', lv: 'P', h: ['How many nights are in 2 weeks?', 'Hoeveel nagte is daar in 2 weke?'], s: same('2 × 7 = 14; 14 × 9 = 126') }
  ],
  wb: {
    en: [{ t: 'Convert.', p: ['5 min = ? s', '2 h 15 min = ? min', '4 days = ? h', '6 decades = ? years'], m: [1, 1, 1, 1] },
      { t: 'Convert to the bigger units.', p: ['150 min = ? h ? min', '100 s = ? min ? s', '45 days = ? weeks ? days'], m: [2, 2, 2] },
      { t: 'Name two ways in which people measured time before there were clocks. Say how each one worked.', p: [''], m: [4] }],
    af: [{ t: 'Skakel om.', p: ['5 min = ? s', '2 h 15 min = ? min', '4 dae = ? h', '6 dekades = ? jaar'], m: [1, 1, 1, 1] },
      { t: 'Skakel om na die groter eenhede.', p: ['150 min = ? h ? min', '100 s = ? min ? s', '45 dae = ? weke ? dae'], m: [2, 2, 2] },
      { t: 'Noem twee maniere waarop mense tyd gemeet het voordat daar horlosies was. Sê hoe elkeen gewerk het.', p: [''], m: [4] }],
    ans: [['300', '5 × 60', '5 × 60'], ['135', '2 × 60 + 15', '2 × 60 + 15'], ['96', '4 × 24', '4 × 24'], ['60', '6 × 10', '6 × 10'],
      ['2 h 30 min', '150 ÷ 60 = 2 remainder 30', '150 ÷ 60 = 2 res 30'], ['1 min 40 s', '100 ÷ 60 = 1 remainder 40', '100 ÷ 60 = 1 res 40'], ['45 = 6 × 7 + 3', '6 weeks 3 days', '6 weke 3 dae'],
      ['—', 'any two, e.g. sundial (shadow moves), water clock (water drips past marks), hourglass (sand runs down), candle clock (marks burn away)', 'enige twee, bv. sonwyser (skaduwee beweeg), waterhorlosie (water drup verby merke), uurglas (sand loop af), kershorlosie (merke brand weg)']]
  }
});

writeChapter(5, { en: 'Time', af: 'Tyd' }, T, process.argv[2] || OUT_DEFAULT);
