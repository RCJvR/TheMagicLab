{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.', restart: 'Begin weer',
  // Sim 1
  s1tag: 'Verken 1 · Energie in brandstowwe', s1title: 'Brandstoflab',
  s1how: 'Kies ’n brandstof. Hoeveel hitte het dit nodig om te begin brand (insetenergie)? Kyk dan wat jy uitkry (uitsetenergie).',
  s1predict: '<strong>Voorspel eers:</strong> Watter een het meer hitte nodig om aan te steek: ’n kers of ’n stuk steenkool? <strong>Toets dit dan:</strong> probeer ’n vuurhoutjie op albei.',
  s1aria: '’n Brandstof op ’n brandvaste skinkbord, wat brand of nie brand nie', s1input: 'Insetenergie: steek dit aan met',
  in1: '’n Vuurhoutjie', in2: 'Hou langer ’n vlam daarby', in3: '’n Baie warm vuur',
  mHeat: 'Hitte', mLight: 'Lig', mTime: 'Brand vir',
  fuel: { candle: 'Kerswas', 'paraffin-lamp': 'Paraffien', 'gas-cylinder': 'Gas', peanut: 'Grondboontjie', biscuit: 'Koekie', firewood: 'Hout', coal: 'Steenkool' },
  s1start: 'Kies ’n brandstof, en kies dan hoe om dit aan te steek.',
  picked: n => `Jy het <b>${n.toLowerCase()}</b> gekies. Hoe gaan jy dit aansteek?`,
  notLit: { 2: 'Dit vat nog nie vlam nie. Hierdie brandstof het <b>meer hitte</b> nodig: hou langer ’n vlam daarby.', 3: 'Dit vat nie vlam nie. Hierdie brandstof het <b>baie hitte</b> nodig voordat dit brand: begin dit in ’n baie warm vuur.' },
  tooMuch: '(’n Vuurhoutjie sou genoeg gewees het.)',
  burns: {
    candle: 'Die pit vat vlam met ’n vuurhoutjie. Die was brand stadig met ’n <b>bestendige lig</b>, maar nie baie hitte nie.',
    'paraffin-lamp': 'Die pit brand met ’n vuurhoutjie. Paraffien gee goeie <b>lig</b> in ’n lamp, of <b>hitte</b> in ’n stoof.',
    'gas-cylinder': 'Gas brand dadelik met ’n vuurhoutjie. Dit brand met ’n <b>warm blou vlam</b>: wonderlik om mee te kook, maar min lig.',
    peanut: 'Ná ’n ruk in die vlam brand die grondboontjie! Kos <b>stoor ook energie</b>: dit is brandstof vir jou liggaam.',
    biscuit: 'Die koekie verkool en brand ’n bietjie. Kos stoor energie, maar nie alle kos brand goed in lug nie.',
    firewood: 'Sodra ’n warm vuur brand, brand hout lank en gee <b>baie hitte en lig</b>, rook en as.',
    coal: 'Steenkool het ’n baie warm vuur nodig om te begin, maar dan gee dit die <b>meeste hitte</b> vir die langste tyd. Dit maak ook rook en as.'
  },
  thFuel: 'Brandstof', thIn: 'Insetenergie nodig', thOut: 'Uitsetenergie',
  inShort: { 1: '’n bietjie (’n vuurhoutjie)', 2: 'meer (hou ’n vlam daarby)', 3: 'baie (’n warm vuur)' },
  outShort: r => `hitte ${'●'.repeat(r.h)}${'○'.repeat(5 - r.h)}, lig ${'●'.repeat(r.l)}${'○'.repeat(5 - r.l)}`,
  // Sim 2
  s2tag: 'Verken 2 · Wat ’n vuur nodig het', s2title: 'Kersfles',
  s2how: 'Kies ’n flesgrootte, en bedek dan die brandende kers. Hoe lank hou dit aan brand?',
  s2predict: '<strong>Voorspel eers:</strong> Sal die kers langer onder die klein fles of die groot fles brand? <strong>Toets dit dan:</strong> probeer al drie groottes.',
  s2aria: '’n Brandende kers en ’n glasfles', s2size: 'Flesgrootte', small: 'Klein fles', medium: 'Medium fles', large: 'Groot fles',
  burnTime: 'Tyd onder die fles', cover: 'Bedek die kers',
  s2start: 'Kies ’n fles, en druk dan <b>Bedek die kers</b>.',
  covered: 'Die fles is op. Die kers gebruik die suurstof binne-in op…',
  wentOut: (j, t) => `Onder die <b>${j.toLowerCase()}</b> het die kers ná <b>${t} s</b> doodgegaan: dit het die suurstof opgebruik. ’n Groter fles hou meer lug, dus brand die kers langer. Sonder suurstof kan ’n vuur nie aanhou brand nie.`,
  // Sim 3
  s3tag: 'Verken 3 · Veiligheid met vuur', s3title: 'Wat Sou Jy Doen?',
  s3how: 'Lees elke situasie en kies die veiligste ding om te doen.',
  s3predict: '<strong>Voorspel eers:</strong> Moet jy water op ’n pot brandende olie gooi? <strong>Toets dit dan:</strong> vind hieronder uit.',
  ask: 'Wat is die veiligste ding om te doen?',
  sc: {
    pot: { q: 'Olie in ’n pot op die stoof vat vlam.', o: ['Skakel die stoof af en sit ’n deksel op die pot', 'Gooi ’n koppie water daarop', 'Dra die pot na buite'], why: 'Die deksel neem die <b>suurstof</b> weg, dus gaan die vuur dood. Water laat brandende olie spat en die vuur versprei!' },
    clothes: { q: 'Jou klere raak aan die brand.', o: ['Stop, val op die grond en rol', 'Hardloop buitentoe om hulp te soek', 'Swaai jou arms om dit dood te blaas'], why: '<b>Stop, val en rol.</b> Hardloop wakker die vlamme met meer suurstof aan. Rol smoor hulle.' },
    smoke: { q: 'Jou huis vul snags met rook.', o: ['Kruip laag onder die rook, gaan uit en bel 112 van ’n selfoon af', 'Kruip onder die bed weg', 'Pak eers jou goed'], why: 'Rook styg, dus is die skoner lug naby die vloer. <b>Gaan uit, bly uit</b>, en bel dan vir hulp.' },
    candle: { q: '’n Kers brand langs ’n gordyn.', o: ['Skuif dit weg van die gordyn af, op ’n veilige houer', 'Los dit, dit lyk mooi', 'Maak die venster oop sodat dit helderder brand'], why: 'Hou kerse weg van enigiets wat kan brand, en <b>moet hulle nooit alleen laat brand nie</b>.' },
    matches: { q: 'Jou boetie speel met vuurhoutjies.', o: ['Neem die vuurhoutjies weg en sê vir ’n volwassene', 'Wys hom hoe om hulle reg te trek', 'Ignoreer dit'], why: 'Kinders wat met vuurhoutjies speel, begin baie vure. Hou vuurhoutjies <b>buite bereik</b> en sê vir ’n volwassene.' },
    paraffin: { q: 'Die paraffienstoof is nog warm en het meer paraffien nodig.', o: ['Skakel dit af, laat dit afkoel en vul dit buite', 'Gooi paraffien in terwyl dit brand', 'Vul dit langs die bed'], why: 'Paraffien vat maklik vlam. Vul net ’n stoof wat <b>af en koel</b> is, buite, weg van vlamme.' },
    veld: { q: '’n Veldbrand versprei na die huise toe.', o: ['Waarsku mense, beweeg weg van die vuur en bel 112', 'Gaan nader om te kyk', 'Brand vullis om ’n brandstrook te maak'], why: 'Veldbrande versprei vinnig in die wind. Gaan <b>weg</b> en bel die brandweer. Brand nooit vullis op droë, winderige dae nie.' }
  },
  end: (p, n) => `Jy het ${p} uit ${n} keer die veilige antwoord gekies!`, endTip: 'Druk <b>Speel weer</b> om te oefen. Praat ook by die huis hieroor.'
}
