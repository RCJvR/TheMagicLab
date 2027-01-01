{
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.',
intro: "Drie aktiwiteite: sit ’n robot se stappe in volgorde, programmeer ’n grassnyer, en sorteer sy dele.",
s1tag: "Verken 1 · Volgorde",
s1title: "Een Sekonde in ’n Robot se Lewe",
s1how: "’n Robot op ’n plaas pluk tamaties. Wat gebeur tussen “daar is iets rooi” en “die tamatie is in die mandjie”?",
s1predict: "<strong>Dink eers:</strong> Weet ’n kamera wat ’n tamatie is? <strong>Tik dan op die stappe in volgorde.</strong>",
s2tag: "Verken 2 · Kodeer",
s2title: "Die Grassnyer",
s2how: "Hierdie robot sny die gras heeltemal op sy eie. Sy kleursensor kyk af. Die heining is rooi.",
s2predict: "<strong>Dink eers:</strong> Wat moet die robot doen sodra dit rooi voel? <strong>Programmeer dan sy besluit.</strong>",
s3tag: "Verken 3 · Sorteer",
s3title: "Wie Doen Wat?",
s3how: "Dieselfde grassnyer, stuk vir stuk. Elke deel het een taak in die kringloop.",
s3predict: "<strong>Dink eers:</strong> Is ’n motor ’n toevoer of ’n afvoer? <strong>Sorteer dan.</strong>",
o1: {"ask":"Wat gebeur volgende?","s":[["Die boer gee die instruksie: pluk die ryp tamaties","Toevoer van ’n mens. Sonder ’n taak doen die robot niks."],["Die kamera neem ’n prent van die plant","Waarneem: data uit die wêreld versamel."],["Die program vind ’n ronde, rooi vorm in die prent","Herken: verstaan wat die data beteken."],["Die beheerder besluit: ryp, so pluk dit","Dink: reëls gebruik, of wat dit geleer het."],["Die motors beweeg die arm, en die gryper maak toe","Doen: die aktueerders doen die werk."],["Die kamera kyk weer: is die tamatie in die mandjie?","Terugvoer: kyk of dit gewerk het."],["Indien nie, probeer die robot weer, ’n bietjie meer na links","En die kringloop begin weer."]]},
m2: [{"goal":"Die robot ry <b>vir altyd</b>. <b>As</b> dit aan <b>rooi</b> raak, moet dit <b>20 treë terug</b> ry en <b>130 grade draai</b>.","tip":"Onder “beweeg 4”, in die lus: as raak aan kleur rooi, dan beweeg -20 en draai 130.","win":"Voel, besluit, doen, en voel weer. Dit is ’n regte robot!","h":["Die robot ry deur die heining. Gebruik “as raak aan kleur rooi” in die lus.","Om terug te ry is nie genoeg nie, anders stamp dit weer op dieselfde plek. Dit moet ook draai.","Die robot moet aanhou ry nadat dit gedraai het."]},{"goal":"Die meeste grassnyers draai <b>lukraak</b>, sodat hulle in elke hoek kom. Draai ’n <b>lukrake</b> aantal grade <b>van 90 tot 180</b>.","tip":"Sit “kies lukraak 90 tot 180” in die “draai”-blok.","win":"Elke keer ’n ander pad. Na ’n rukkie was dit amper oral.","h":["Gebruik “kies lukraak” in die draai-blok.","Die robot moet steeds binne die heining bly."]}],
o3: {"ask":"Watter taak doen dit?","tip":"Bring dit inligting in? Toevoer. Besluit dit? Verwerking. Doen dit iets in die wêreld? Afvoer.","n":9,"b":[["i","Toevoer","yellow"],["p","Verwerking","pink"],["o","Afvoer","green"]],"d":[["Die eienaar druk Begin op ’n foon","i","’n Instruksie van ’n mens.",""],["Die reënsensor voel druppels","i","Data oor die omgewing.",""],["Die buffer merk dat dit aan ’n boom raak","i","’n Raaksensor.",""],["Die beheerder vergelyk: is die battery onder 20%?","p","Om te vergelyk, is verwerking.",""],["Die program kies lukraak ’n nuwe rigting","p","Dit besluit voordat enigiets beweeg.",""],["Die program werk uit hoeveel gras oor is","p","’n Berekening in die beheerder.",""],["Die motors draai die wiele","o","Aktueerders maak beweging.",""],["Dit biep omdat die lem vassit","o","Klank is ook ’n afvoer.","","loudspeaker"],["’n Groen lig wys dat dit laai","o","Lig sê iets vir mense.","","bulb"]]}
}
