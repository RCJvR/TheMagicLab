{
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.',
intro: "Drie aktiwiteite op die virtuele mikrobeheerder. As jou skool ’n regte een het, werk dieselfde blokke daar.",
s1tag: "Verken 1 · Flikker",
s1title: "Die Eerste Lig",
s1how: "’n Rooi LED is aan pen 0 verbind. Een draad gaan na die pen, die ander na GND, en ’n weerstand beskerm die LED.",
s1predict: "<strong>Dink eers:</strong> Die LED word aan- en afgeskakel, en tog sien jy dit nie flikker nie. Hoekom? <strong>Maak dit dan reg.</strong>",
s2tag: "Verken 2 · Voel",
s2title: "Lig in die Donker",
s2how: "Die ligsensor gee ’n getal van 0 (donker) tot 255 (baie helder). Gebruik die skuifknop onder die bord om die kamer donkerder te maak.",
s2predict: "<strong>Dink eers:</strong> Hierdie LED is aan as die son skyn. Wat is verkeerd? <strong>Toets dan met die skuifknop.</strong>",
s3tag: "Verken 3 · Speel",
s3title: "Die Ligvertoning",
s3how: "Die bord kan twee dinge tegelyk doen as jy vir dit twee stapels gee, elk met sy eie “wanneer die bord aanskakel”.",
s3predict: "<strong>Dink eers:</strong> Wat moet jy doen sodat die lig nie vir die musiek wag nie? <strong>Bou dan die tweede stapel.</strong>",
m1: [{"goal":"Laat die LED <b>vir altyd</b> flikker: <b>1 sekonde aan, 1 sekonde af</b>.","tip":"Die bord is baie vinnig. Na “aan” moet dit 1 sekonde wag, en na “af” ook.","win":"Twee keer wag vir een flikker. Die meeste beginners vergeet die tweede een.","h":["Die LED moet 1 sekonde aan bly. Sit “wag 1” na die aanskakel.","Dit moet ook 1 sekonde af bly, voordat die lus weer begin."]}],
m2: [{"goal":"Die LED moet <b>aan wees as dit donker is</b> (ligvlak onder 60) en <b>af as dit lig is</b>.","tip":"Kyk na die voorwaarde: ligvlak < 60. Watter blok hoort onder “dan”, en watter onder “anders”?","win":"So weet straatligte wanneer dit aand is.","h":["In die donker (onder 60) moet die LED aan wees.","In die lig moet die LED weer afgaan."]},{"goal":"Wys ook ’n <b>maan</b> op die skerm as dit donker is, en ’n <b>son</b> as dit lig is.","tip":"Sit “wys prent maan” saam met “aan”, en “wys prent son” saam met “af”.","win":"Een toevoer, twee afvoere: die LED en die skerm.","h":["Die maan hoort by die donker.","Die son hoort by die lig."]}],
m3: [{"goal":"Die melodie is klaar. Voeg ’n <b>tweede stapel</b> by waarin die LED vir altyd flikker: <b>’n halwe sekonde aan, ’n halwe sekonde af</b>.","tip":"Begin ’n nuwe stapel met “wanneer die bord aanskakel”. ’n Halwe sekonde is 0.5.","win":"Musiek en lig saam. Elke stapel loop op sy eie.","h":["Die LED flikker nog nie. Gebruik aan, wag 0.5, af, wag 0.5 in ’n vir-altyd-lus.","Los die melodie soos dit is. Die flikker moet in sy eie stapel wees."]},{"goal":"Verrassing! Laat die melodie <b>lukraak</b> kies: <b>as</b> ’n lukrake getal van 1 tot 2 gelyk is aan 1, speel <b>C</b>, <b>anders</b> speel <b>G</b>. Oor en oor.","tip":"In die vir-altyd-lus van die melodie: as (kies lukraak 1 tot 2 = 1) dan speel C, anders speel G.","win":"Die bord komponeer nou sy eie lied.","h":["Gebruik “as … dan … anders” met “kies lukraak 1 tot 2”.","Net die note C en G mag gehoor word, elke keer in ’n ander volgorde.","Die LED moet terselfdertyd aanhou flikker."]}]
}
