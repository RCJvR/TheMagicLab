{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.', restart: 'Begin weer',
  // Sim 1
  s1tag: 'Verken 1 · Spesiale eienskappe', s1title: 'Materiaal vir die Werk',
  s1how: 'Elke werk het ’n materiaal met die regte eienskappe nodig. Kies die beste materiaal.',
  s1predict: '<strong>Voorspel eers:</strong> Waarvan moet ’n brandweerman se pak gemaak word? <strong>Toets dit dan:</strong> vind uit wanneer dit opkom.',
  ask: 'Watter materiaal is die beste vir hierdie werk?',
  job: { raincoat: '’n Reënjas', window: '’n Venster', bridge: '’n Brug', mug: '’n Beker vir warm tee', cast: '’n Gipsverband vir ’n gebreekte arm', firesuit: '’n Brandweerpak', wall: 'Kleur vir ’n muur', jersey: '’n Warm skooltrui' },
  mat: { plastic: 'Plastiek', paper: 'Papier', cotton: 'Dun katoenmateriaal', glass: 'Glas', concrete: 'Beton', ceramic: 'Keramiek (gebakte klei)', plaster: 'Gips', paint: 'Verf', fireFabric: 'Brandbestande materiaal', wool: 'Wol' },
  why: {
    raincoat: '<b>Plastiek</b> is waterdig, dus loop die reën af.', window: '<b>Glas</b> is deursigtig: dit laat lig in en hou wind en reën uit.', bridge: '<b>Beton</b> is baie sterk en duursaam, dus kan ’n brug baie jare lank hou.',
    mug: '<b>Keramiek</b> is hard, waterdig en gee nie om vir hitte nie.', cast: '<b>Gips</b> is sag as dit nat is, en stol dan hard in die vorm van die arm.', firesuit: '<b>Brandbestande materiaal</b> vat nie maklik vlam nie. Plastiek sou smelt!',
    wall: '<b>Verf</b> gee kleur en beskerm die muur.', jersey: '<b>Wol</b> is ’n sagte materiaal wat jou warm hou.'
  },
  end: (p, n) => `Jy het ${p} uit ${n} reg gekies!`, endTip: 'Druk <b>Speel weer</b> vir nuwe werke.',
  // Sim 2
  s2tag: 'Verken 2 · Kleipotte', s2title: 'Kleipotmaker',
  s2how: 'Maak ’n rolpot op die tradisionele manier. Kies die stappe in die regte volgorde, en toets dan jou pot met water.',
  s2predict: '<strong>Voorspel eers:</strong> Sal ’n pot wat net in die son gedroog is, water hou? <strong>Toets dit dan:</strong> toets dit voor en ná dit gebak is.',
  s2aria: '’n Kleipot wat gemaak word', s2next: 'Wat doen jy volgende?', waterTest: 'Gooi water in',
  stage: ['’n Klont klei', 'Sagte, gekniede klei', 'Kleirolle', 'Rolle tot ’n pot gestapel', 'Gladde pot', 'Versierde pot', 'Droë pot', 'Gebakte pot: keramiek!'],
  step: { knead: 'Knie die klei', coils: 'Rol rolle', stack: 'Stapel die rolle', smooth: 'Maak die kante glad', decorate: 'Versier', dry: 'Droog in die skaduwee', fire: 'Bak dit' },
  hint: ['Kry eers die lugborrels uit die klei.', 'Jy het lang slange klei nodig.', 'Bou die mure van die pot.', 'Die rolle wys nog.', 'Voeg ’n patroon by terwyl die klei sag is.', 'Die klei is nog nat.', 'Bak maak die klei hard en waterdig.'],
  notYet: (p, h) => `Nog nie: <b>${p.toLowerCase()}</b> kom later. ${h}`,
  did: { knead: 'Knie het die lugborrels uitgedruk, sodat die pot nie sal kraak nie.', coils: 'Jy het lang, egalige rolle gerol.', stack: 'Rol vir rol groei die mure van die pot.', smooth: 'Gladmaak verbind die rolle tot een sterk muur.', decorate: 'Jy het ’n patroon in die sagte klei gedruk.', dry: 'Die pot het stadig in die skaduwee gedroog. Dit is hard, maar nog klei.', fire: 'Die vuurput het die klei tot harde <b>keramiek</b> gebak. Sy eienskappe het verander!' },
  water: { dried: 'Ag nee! Die droë klei het die water opgesuig, sag geword en ineengestort. Droog is nie genoeg nie.', fired: 'Die gebakte pot hou die water. Bak het dit <b>hard en waterdig</b> gemaak.' },
  finished: 'Jou pot is klaar. Druk <b>Gooi water in</b> om dit te toets.',
  s2start: 'Kies die eerste stap.',
  // Sim 3
  s3tag: 'Verken 3 · Weef met plantvesel', s3title: 'Weef ’n Grasmat',
  s3how: 'Die bruin riete loop op en af. Tik op ’n blokkie om die grasdraad daar OOR die riet te stuur (tik weer vir ONDER). Maak die patroon en kyk of dit reg is.',
  s3predict: '<strong>Voorspel eers:</strong> As ry 1 begin met "oor, onder, oor…", hoe moet ry 2 begin? <strong>Toets dit dan:</strong> weef twee rye en kyk.',
  s3aria: '’n Rooster van riete en grasdrade om ’n mat te weef', s3pattern: 'Patroon',
  plain: 'Eenvoudige weefwerk (oor 1, onder 1)', twill: 'Keperweefwerk (oor 2, onder 2)',
  check: 'Kyk my weefwerk na', hint: 'Wys my ’n ry', clear: 'Maak skoon',
  s3start: { plain: 'Eenvoudige weefwerk: oor een, onder een. Elke nuwe ry begin andersom.', twill: 'Keperweefwerk: oor twee, onder twee. Elke nuwe ry skuif een tree aan, wat skuins lyne maak.' },
  wrongN: n => `${n} blokkie${n === 1 ? ' is' : 's is'} verkeerd (in rooi gemerk). Maak hulle reg en kyk weer.`,
  perfect: { plain: 'Perfekte eenvoudige weefwerk! Elke draad is vasgesluit, dus is die mat sterk.', twill: 'Perfekte keperweefwerk! Sien jy die skuins strepe? Mandjiemakers gebruik patrone soos hierdie.' },
  hinted: r => `Ry ${r} is vir jou gedoen. Kan jy die volgende ry doen?`,
  score: (k, n) => `${k} / ${n} reg`
}
