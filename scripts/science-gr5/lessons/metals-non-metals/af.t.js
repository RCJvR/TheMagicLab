{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.', restart: 'Begin weer',
  obj: { 'copper-wire': 'Koperdraad', coins: 'Muntstukke', nail: 'Spyker', cutlery: 'Mes en vurk', 'cooking-pot': 'Kookpot', chalk: 'Kryt', rock: 'Klip', coal: 'Steenkool', sand: 'Sand',
    'paper-clip': 'Skuifspeld', 'drawing-pin': 'Drukspyker', magnet: 'Magneet', 'wooden-chair': 'Houtstoel', 'plastic-bottle': 'Plastiekbottel', 'ceramic-mug': 'Kleibeker', 'glass-jar': 'Glasfles' },
  // Sim 1
  s1tag: 'Verken 1 · Eienskappe van metale', s1title: 'Metaalspeurder',
  s1how: 'Kies ’n voorwerp. Doen al drie toetse, en besluit dan: is dit ’n metaal of ’n niemetaal?',
  s1predict: '<strong>Voorspel eers:</strong> Wat sal gebeur as jy kryt met ’n hamer slaan? En koperdraad? <strong>Toets dit dan:</strong> probeer albei.',
  s1aria: 'Die voorwerp wat jy gekies het, word getoets', s1tests: 'Toetse',
  tLook: 'Kyk', tHammer: 'Hamer', tBend: 'Buig',
  s1start: 'Kies ’n voorwerp, en toets dit dan.',
  s1pickd: n => `Jy het <b>${n.toLowerCase()}</b> gekies. Doen al drie toetse.`,
  res: {
    look: { m: n => `Die ${n.toLowerCase()} is <b>blink</b>. Dit weerkaats die lig.`, n: n => `Die ${n.toLowerCase()} is <b>dof</b>. Dit blink nie.`, s: n => `Die sand is <b>dof</b>. Die korrels blink nie.` },
    hammer: { m: n => `Die ${n.toLowerCase()} <b>word plat en verander van vorm</b>, maar dit breek nie: dit is <b>smeebaar</b>.`, n: n => `Die ${n.toLowerCase()} <b>kraak en breek</b> in stukke: dit is <b>bros</b>.`, s: n => `Die sandkorrels <b>spat</b> net uitmekaar. Elke klein korreltjie is hard en bros.` },
    bend: { m: n => `Die ${n.toLowerCase()} <b>buig</b> sonder om te breek.`, n: n => `Die ${n.toLowerCase()} <b>knak</b> of verkrummel. Dit kan nie buig nie.`, s: n => `Jy kan nie sand buig nie: dit <b>val uitmekaar</b>.` }
  },
  short: { look: ['dof', 'blink'], hammer: ['breek', 'word plat'], bend: ['knak', 'buig'] },
  testAll: 'Doen al drie toetse, en besluit dan.', decide: 'Metaal of niemetaal?', metal: 'Metaal', nonmetal: 'Niemetaal',
  isMetal: n => `Die ${n.toLowerCase()} is ’n <b>metaal</b>: blink, word plat geslaan en buig.`,
  isNon: n => `Die ${n.toLowerCase()} is ’n <b>niemetaal</b>: dof en bros.`,
  thObj: 'Voorwerp', thV: 'Metaal?',
  // Sim 2
  s2tag: 'Verken 2 · Eienskappe van niemetale', s2title: 'Metaal of Niemetaal?',
  s2how: 'Sorteer elke voorwerp. Is dit van metaal gemaak, of van ’n niemetaalmateriaal?',
  s2predict: '<strong>Voorspel eers:</strong> Is ’n glasfles ’n metaal? Dit blink! <strong>Toets dit dan:</strong> sorteer dit en lees hoekom.',
  metalBin: 'Metaal<small>blink, buig</small>', nonBin: 'Niemetaal<small>dof, bros</small>',
  ask: 'Is dit van metaal of ’n niemetaal gemaak?',
  why: {
    'copper-wire': 'Koper is ’n <b>metaal</b>: blink en rekbaar, sodat dit in draad getrek kan word.', coins: 'Muntstukke is van <b>metaal</b> gemaak: hard, sterk en duursaam.', nail: '’n Spyker is van yster of staal gemaak, ’n <b>metaal</b>: hard en sterk.',
    cutlery: 'Messe en vurke is van staal gemaak, ’n <b>metaal</b>: blink en sterk.', 'cooking-pot': '’n Pot is van <b>metaal</b> gemaak: dit is sterk en smelt nie op die stoof nie.', 'paper-clip': '’n Skuifspeld is staaldraad, ’n <b>metaal</b>. Dit buig sonder om te breek.',
    'drawing-pin': '’n Drukspyker het ’n skerp <b>metaal</b>punt wat hard en sterk is.', magnet: '’n Magneet is van ’n <b>metaal</b> soos yster gemaak, met spesiale magnetiese eienskappe.',
    chalk: 'Kryt is ’n <b>niemetaal</b>: dof, en dit breek maklik.', rock: '’n Klip is ’n <b>niemetaal</b>: dof, en dit kraak as dit hard geslaan word.', coal: 'Steenkool is ’n <b>niemetaal</b>: dof, swart en bros.', sand: 'Sand is ’n <b>niemetaal</b>: klein, dowwe korreltjies rots.',
    'wooden-chair': 'Hout is ’n <b>niemetaal</b>materiaal. Dit blink nie en buig nie soos metaal nie.', 'plastic-bottle': 'Plastiek is ’n <b>niemetaal</b>materiaal wat deur mense gemaak word.',
    'ceramic-mug': '’n Kleibeker is ’n <b>niemetaal</b>: dit is bros en breek as jy dit laat val.', 'glass-jar': 'Glas kan blink, maar dit is ’n <b>niemetaal</b>: dit is bros en spat stukkend.'
  },
  end: (p, n) => `Jy het ${p} uit ${n} reg gesorteer!`, endTip: 'Druk <b>Speel weer</b> vir ’n nuwe stel.',
  // Sim 3
  s3tag: 'Verken 3 · Metaal weer blink maak', s3title: 'Laat Dit Weer Blink',
  s3how: 'Hierdie ou metaal is dof en verkleur. Kies ’n skoonmaakmiddel en vryf. Watter een werk die beste?',
  s3predict: '<strong>Voorspel eers:</strong> Sal gewone water die bruin muntstuk blink maak? <strong>Toets dit dan:</strong> probeer water, en dan asyn en sout.',
  s3aria: '’n Ou, verkleurde metaalvoorwerp wat skoongemaak word', s3obj: 'Voorwerp', coin: 'Kopermuntstuk', fork: 'Silwervurk',
  s3with: 'Maak dit skoon met', mWater: 'Water', mSoap: 'Seep en water', mVinegar: 'Asyn en sout', mPolish: 'Metaalpolitoer',
  s3shine: 'Hoe blink?', rub: 'Vryf dit',
  s3start: n => `Hierdie ${n.toLowerCase()} het dof geword. Kies ’n skoonmaakmiddel en vryf dit.`,
  chose: m => `Jy het <b>${m.toLowerCase()}</b> gekies. Vryf nou!`,
  noEffect: 'Niks gebeur nie. Gewone water verwyder nie aanslag nie.',
  slow: 'Dit werk, maar baie stadig. Probeer ’n ander skoonmaakmiddel.',
  working: 'Dit word blinker! Hou aan vryf.',
  shiny: (n, r) => `Die ${n.toLowerCase()} is ná ${r} keer vryf weer blink! Die skoonmaakmiddel het die dowwe laag op die oppervlak verwyder.`
}
