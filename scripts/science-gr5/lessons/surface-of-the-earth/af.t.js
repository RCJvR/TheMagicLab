{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.', restart: 'Begin weer', check: 'Kontroleer',
  // Sim 1
  s1tag: 'Verken 1 · Grond kom van rotse af', s1title: 'Rots tot Grond',
  s1how: 'Druk Meer tyd (of sleep die skuifbalk) om duisende jare vinnig vorentoe te spoel. Kyk wat die rots afbreek.',
  s1predict: '<strong>Voorspel eers:</strong> Wat dink jy kan ’n harde rots in klein korrels breek? <strong>Toets dit dan:</strong> spoel die tyd vorentoe.',
  s1aria: '’n Groot rots wat stadig in kleiner stukke en korrels breek, en uiteindelik lae grond word',
  timePassed: 'Tyd verby', moreTime: 'Meer tyd',
  topsoil: 'Bogrond', subsoil: 'Ondergrond', rockL: 'Rots',
  stages: [
    { time: 'Vandag', tag: 'Soliede rots', say: '’n Groot, soliede rots lê op die grond. Dit lyk asof dit vir altyd sal hou. Druk <b>Meer tyd</b>.' },
    { time: 'Honderde jare', tag: 'Krake', say: 'Die Son verhit die rots bedags en dit koel snags af. Reënwater kom in die krake en vries, en druk hulle wyer oop.' },
    { time: 'Duisende jare', tag: 'Wortels en stukke', say: '’n Saadjie groei in ’n kraak. Sy wortels druk die kraak oop en stukke rots breek af.' },
    { time: 'Tienduisende jare', tag: 'Klippies en sand', say: 'Wind en water slyt die stukke af tot klein klippies en piepklein korrels sand en klei.' },
    { time: '’n Baie, baie lang tyd', tag: 'Grond!', say: 'Die korrels meng met humus van dooie plante en diere. Nou is daar <b>bogrond</b> bo, <b>ondergrond</b> daaronder en soliede <b>rots</b> heel onder.' }
  ],
  // Sim 2
  s2tag: 'Verken 2 · Bewaar bogrond', s2title: 'Red die Bogrond',
  s2how: 'Twee hellings het dieselfde bogrond (die donkerbruin laag). Een is met plante bedek; een is kaal. Druk Reën en kyk na die bakke onder.',
  s2predict: '<strong>Voorspel eers:</strong> Watter helling sal eerste sy bogrond verloor? <strong>Toets dit dan:</strong> laat dit ’n paar keer reën.',
  s2aria: 'Twee hellings in die reën, een met gras bedek en een kaal, met bakke wat die afloopwater opvang',
  rain: 'Reën', withPlants: 'Met plante', bare: 'Kaal grond',
  storms: n => `Reënstorms: ${n}`,
  s2start: 'Druk <b>Reën</b> om ’n reënstorm oor albei hellings te stuur.',
  afterStorm: (n, a, b) => `Ná ${n} storm${n > 1 ? 's' : ''}: die helling met plante het nog <b>${a}%</b> van sy bogrond, maar die kaal helling het net <b>${b}%</b>. Kyk na die modderwater in sy bak!`,
  allGone: (n, a) => `Ná ${n} storms het die kaal helling <b>al sy bogrond verloor</b>: net rots is oor, en plante kan nie daarop groei nie. Die helling met plante het nog ${a}%. Wortels hou die grond vas, en blare maak die reën sagter. Bogrond neem honderde jare om te vorm, so ons moet dit beskerm.`,
  // Sim 3
  s3tag: 'Verken 3 · Grondsoorte', s3title: 'Grond-lab',
  s3how: 'Kies ’n grond en gooi 100 ml water daarop. Meet hoeveel water in die maatsilinder deurdrup. Toets al drie gronde.',
  s3predict: '<strong>Voorspel eers:</strong> Watter grond sal die meeste water hou: sanderig, kleierig of leemagtig? <strong>Toets dit dan:</strong> probeer al drie.',
  s3aria: '’n Tregter met grond op ’n staander wat water in ’n maatsilinder laat drup',
  graphAria: '’n Staafgrafiek van hoeveel water elke grond gehou het',
  s3pick: 'Grond', sandy: 'Sanderig', clayey: 'Kleierig', loamy: 'Leemagtig', pour: 'Gooi 100 ml',
  through: 'Deurgedrup', thSoil: 'Grond', thThrough: 'Deurgedrup', thHeld: 'Water gehou',
  axisY: 'Water gehou (ml)', graphTitle: 'Water gehou deur 200 g van elke grond',
  feel: {
    sandy: '<b>Sanderige grond:</b> ligbruin, korrelrig en los. Groot korrels met groot spasies tussen hulle.',
    clayey: '<b>Kleierige grond:</b> rooibruin, taai en glad as dit nat is. Piepklein korrels styf teen mekaar gepak.',
    loamy: '<b>Leemgrond:</b> donkerbruin, sag en krummelrig, en ruik na aarde. ’n Mengsel van korrels plus humus.'
  },
  s3start: 'Regverdige toets: elke tregter het <b>200 g grond</b> en kry <b>100 ml water</b>. Kies ’n grond en druk <b>Gooi</b>.',
  dripping: 'Die water trek in die grond in en drup deur…',
  full: { sandy: 'Sanderige grond', clayey: 'Kleierige grond', loamy: 'Leemgrond' },
  result: (k, d, h) => `${k}: <b>${d} ml</b> het deurgedrup, so die grond het <b>${h} ml</b> gehou (100 − ${d}). Toets nou ’n ander grond.`,
  conclude: '<b>Resultate:</b> kleierige grond het die meeste water gehou (70 ml), maar baie stadig gedreineer; sanderige grond het die minste gehou (20 ml). Leemgrond het 50 ml gehou: genoeg water vir wortels, met lugspasies en humus ook. Daarom is leemgrond die beste vir meeste plante.'
}
