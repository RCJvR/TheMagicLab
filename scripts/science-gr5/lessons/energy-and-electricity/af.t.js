{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  next: 'Volgende', back: 'Terug', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.', restart: 'Begin weer',
  // Sim 1
  s1tag: 'Verken 1 · Selle en stroombane', s1title: 'Stroombaanbouer',
  s1how: 'Tik op elke stippelgaping om ’n draad by te voeg. Maak dan die skakelaar toe. Kan jy die gloeilamp laat brand?',
  s1predict: '<strong>Voorspel eers:</strong> Sal die gloeilamp brand as net een draad ontbreek? <strong>Toets dit dan:</strong> laat een gaping oop en maak die skakelaar toe.',
  s1aria: '’n Stroombaan met ’n sel, drade, ’n gloeilamp en ’n skakelaar', s1cells: 'Selle', one: 'Een sel', two: 'Twee selle', flat: '’n Pap sel',
  flip: 'Draai die skakelaar', lab: { cell: 'sel', bulb: 'gloeilamp', sw: 'skakelaar' },
  gapsLeft: n => n ? `${n} gaping${n === 1 ? '' : 's'} oor` : 'Lus voltooi',
  s1start: 'Tik op die stippelgapings om die drade te verbind.',
  gaps: n => `Daar ${n === 1 ? 'is nog 1 gaping' : `is nog ${n} gapings`} in die stroombaan. Elektrisiteit het ’n <b>volledige lus</b> nodig.`,
  swOpen: 'Die drade is almal verbind, maar die <b>skakelaar is oop</b>. Dit maak ’n gaping. Maak die skakelaar toe!',
  flatMsg: 'Die lus is volledig, maar die sel is <b>pap</b>: dit het geen gestoorde energie oor nie. Niks gebeur nie.',
  lit: 'Die gloeilamp brand! Energie wat in die sel gestoor is, vloei om die <b>volledige stroombaan</b> en die gloeilamp verander dit in lig.',
  bright: 'Twee selle gee die gloeilamp meer energie, dus skyn dit <b>helderder</b>.',
  // Sim 2
  s2tag: 'Verken 2 · Hoofstroom-elektrisiteit', s2title: 'Kragreis',
  s2how: 'Druk Volgende om die elektrisiteit van die kragstasie tot by ’n ketel te volg, en terug.',
  s2predict: '<strong>Voorspel eers:</strong> Waarheen gaan die elektrisiteit nadat dit deur die ketel is? <strong>Toets dit dan:</strong> volg dit die hele pad.',
  s2aria: '’n Steenkoolkragstasie, kragmaste, ’n substasie en ’n huis wat deur kraglyne verbind is',
  stopLabels: ['Kragstasie', 'Kragmas', 'Kragmas', 'Substasie', 'Straatlyn', 'Kas', 'Muurprop', 'Ketel'],
  stops: [
    '<b>Kragstasie.</b> Steenkool word gebrand. Die hitte kook water tot stoom, wat ’n kragopwekker laat draai. Gestoorde energie in die steenkool word elektriese energie.',
    '<b>Kragmaste</b> hou dik kabels hoog bo die grond. Hulle dra die elektrisiteit honderde kilometers ver.',
    'Kragmas ná kragmas loop die elektrisiteit oor die land na die dorpe.',
    '<b>Substasie.</b> Hier word die elektrisiteit verander sodat dit veiliger is om na strate en huise te stuur.',
    '<b>Straatlyne</b> op pale, of kabels onder die grond, bring die elektrisiteit na elke huis.',
    '<b>Elektrisiteitskas</b> met ’n meter en veiligheidskakelaars. Dit meet hoeveel elektrisiteit die huis gebruik.',
    'Drade in die mure lei na die <b>muurprop</b>. Jy druk die <b>prop</b> in.',
    'Die <b>ketel</b> verander elektriese energie in hitte om water te kook.'
  ],
  loopTag: 'Terug na die begin',
  loop: 'Die elektrisiteit keer terug langs die ander draad, die hele pad <b>terug na die kragstasie</b>. Dit is een reusagtige stroombaan. Druk Volgende om weer rond te gaan.',
  // Sim 3
  s3tag: 'Verken 3 · Veiligheid met elektrisiteit', s3title: 'Veilig of Gevaarlik?',
  s3how: 'Is elke handeling veilig of gevaarlik?',
  s3predict: '<strong>Voorspel eers:</strong> Is dit veilig om ’n vlieër naby kraglyne te vlieg as jy op die grond bly? <strong>Toets dit dan:</strong> sorteer die kaarte.',
  safeBin: 'Veilig', dangerBin: 'Gevaarlik', ask: 'Veilig of gevaarlik?',
  card: { wet: '’n Lig aanskakel met nat hande', adapter: 'Ses toestelle in een verdeelprop inprop', kite: '’n Vlieër naby kraglyne vlieg', cord: '’n Prop aan sy koord uittrek', pylon: 'In ’n kragmas klim om ’n bal te gaan haal', illegal: '’n Onwettige aansluiting op die straatkraglyn maak', bath: '’n Haardroër langs die bad gebruik',
    switchoff: 'Die broodrooster afskakel en uitprop voordat jy dit skoonmaak', covers: 'Veiligheidsdoppies op muurproppe sit waar kleuters speel', plugpull: 'Die prop vashou, nie die koord nie, om uit te prop', storm: 'Die TV tydens ’n donderstorm uitprop', report: '’n Volwassene vertel van ’n kraglyn wat geval het, en ver wegbly' },
  why: {
    wet: 'Water gelei elektrisiteit. Nat hande kan jou ’n dodelike <b>skok</b> gee.', adapter: 'Te veel toestelle in een verdeelprop <b>oorlaai</b> dit. Dit kan oorverhit en ’n brand begin.', kite: 'As die vlieërtou ’n kraglyn raak, kan elektrisiteit daarlangs na jou toe kom. Vlieg vlieërs in oop velde, ver van lyne af.',
    cord: 'As jy aan die koord trek, kan die drade binne breek en ’n skok of brand veroorsaak.', pylon: 'Kragmaskabels dra enorme hoeveelhede elektrisiteit. Klim nooit in kragmaste nie, selfs al lyk hulle veilig.', illegal: 'Onwettige aansluitings veroorsaak skokke, brande en sterftes. Hulle veroorsaak ook kragonderbrekings vir almal.',
    bath: 'Water en elektrisiteit meng nooit nie. ’n Toestel wat in water val, kan doodmaak.', switchoff: 'Skakel altyd af en prop uit voordat jy ’n toestel skoonmaak of regmaak.', covers: 'Doppies keer dat klein kinders dinge in muurproppe druk.',
    plugpull: 'As jy die prop vashou, bly die koord en die drade daarin heel.', storm: 'Weerlig kan ’n kragstuwing langs die lyne stuur. Uitprop beskerm jou en die TV.', report: '’n Kraglyn wat geval het, kan nog lewendig wees. Bly minstens 10 meter weg en sê vir ’n volwassene om Eskom of die munisipaliteit te bel.'
  },
  end: (p, n) => `Jy het ${p} uit ${n} reg gesorteer!`, endTip: 'Druk <b>Speel weer</b> vir nuwe kaarte.'
}
