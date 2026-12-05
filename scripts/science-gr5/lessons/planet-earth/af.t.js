{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.', restart: 'Begin weer', check: 'Kontroleer',
  sun: 'Son', earth: 'Aarde', play: 'Speel', pause: 'Wag',
  // Sim 1
  s1tag: 'Verken 1 · Die aarde wentel om die Son', s1title: 'Om die Son',
  s1how: 'Druk Speel en kyk hoe die aarde langs sy wentelbaan beweeg. Tel die dae wat dit neem om terug te kom waar dit begin het.',
  s1predict: '<strong>Voorspel eers:</strong> Hoeveel dae het die aarde nodig om een keer om die Son te gaan? <strong>Toets dit dan:</strong> kyk na die dae-teller.',
  s1aria: 'Die aarde wat in sy wentelbaan om die Son beweeg, met die maande van die jaar om die wentelbaan',
  days: 'Dae', years: 'Jare', plus30: '+30 dae',
  months: ['Januarie', 'Februarie', 'Maart', 'April', 'Mei', 'Junie', 'Julie', 'Augustus', 'September', 'Oktober', 'November', 'Desember'],
  monthIs: m => `Maand: ${m}`,
  s1start: 'Die aarde begin op 1 Januarie bo-aan sy wentelbaan. Druk <b>Speel</b>.',
  going: 'Die aarde beweeg langs sy wentelbaan. Die helfte daarvan word deur die Son verlig; die donker helfte het nag.',
  yearDone: n => `<b>365 dae!</b> Die aarde is terug waar dit begin het: dit is <b>een jaar</b>. Jare tot dusver: ${n}.`,
  // Sim 2
  s2tag: 'Verken 2 · Dag en nag', s2title: 'Draai die Aarde',
  s2how: 'Sleep die tyd-skuifbalk of druk Draai. Kyk hoe Suid-Afrika (die oranje kolletjie) die sonlig in draai en weer daaruit.',
  s2predict: '<strong>Voorspel eers:</strong> As Suid-Afrika in die middag na die Son kyk, waar sal dit om middernag wees? <strong>Toets dit dan:</strong> skuif die balk na 00:00.',
  s2aria: 'Die aarde gesien van bo die Suidpool, van links deur die Son verlig, met Suid-Afrika gemerk',
  viewNote: 'Gesien van bo die Suidpool. Die aarde draai een keer elke 24 uur.',
  time: 'Tyd in Suid-Afrika', spin: 'Draai', sunlight: 'Sonlig', day: 'Dag', night: 'Nag', sa: 'SA',
  parts: { night: 'Nag', sunrise: 'Sonop', morning: 'Oggend', noon: 'Middag', afternoon: 'Namiddag', sunset: 'Sononder' },
  say: {
    night: 'Suid-Afrika is op die helfte van die aarde wat <b>weg</b> van die Son af kyk, so dit is <b>nag</b>.',
    sunrise: 'Suid-Afrika draai die sonlig <b>in</b>. Dit lyk asof die Son in die ooste opkom.',
    morning: 'Suid-Afrika kyk al hoe meer na die Son: dit is <b>oggend</b>.',
    noon: 'Suid-Afrika kyk die meeste reguit na die Son: dit is <b>middag</b> en die Son is op sy hoogste in die lug.',
    afternoon: 'Die aarde draai aan, en Suid-Afrika begin van die Son af wegdraai.',
    sunset: 'Suid-Afrika draai <b>uit</b> die sonlig. Dit lyk asof die Son in die weste ondergaan.'
  },
  // Sim 3
  s3tag: 'Verken 3 · Die sonnestelsel', s3title: 'Sonnestelsel-verkenner',
  s3how: 'Tik op ’n planeet om daaroor te lees. Tik dan op die knoppies om die agt planete in volgorde van die Son af te sit.',
  s3predict: '<strong>Voorspel eers:</strong> Watter planeet is die derde van die Son af? <strong>Toets dit dan:</strong> bou die volgorde.',
  s3aria: 'Die Son en die agt planete in volgorde. Groottes is net min of meer reg en afstande is nie volgens skaal nie.',
  s3order: 'Planete in volgorde van die Son af',
  pn: { mercury: 'Mercurius', venus: 'Venus', earth: 'Aarde', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturnus', uranus: 'Uranus', neptune: 'Neptunus' },
  fact: {
    mercury: 'Die kleinste planeet en die naaste aan die Son. Dit het amper geen lug nie.',
    venus: 'Die warmste planeet. Dik wolke hou die hitte vas.',
    earth: 'Ons tuiste: die enigste planeet wat ons ken met lewe en vloeibare water op sy oppervlak.',
    mars: 'Die rooi planeet. Sy grond is vol geroeste yster.',
    jupiter: 'Die grootste planeet, meestal van gas gemaak. Meer as 1 000 aardes kan daarin pas.',
    saturn: '’n Gasreus met breë ringe van ys en rots.',
    uranus: '’n Ysige reus wat op sy sy draai.',
    neptune: 'Die planeet die verste van die Son af: donker, baie koud en baie winderig.'
  },
  s3start: 'Tik eerste op die planeet wat <b>die naaste aan die Son</b> is.',
  wrongOrder: (p, n) => `${p} is nie nommer ${n} nie. Kyk na die prent: watter planeet kom volgende van die Son af?`,
  allDone: '<b>Al agt in volgorde!</b> Mercurius, Venus, Aarde, Mars, Jupiter, Saturnus, Uranus, Neptunus. Die aarde is die derde planeet.',
  placed: n => `${n} van 8 geplaas`
}
