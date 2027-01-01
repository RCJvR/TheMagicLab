{
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.',
intro: "Drie aktiwiteite: maak een stap op ’n slag ongedaan, enkripteer en dekripteer hele woorde, en wys ’n geheim op jou mikrobeheerder.",
s1tag: "Verken 1 · Dink",
s1title: "Een Stap Terug",
s1how: "Agent Sipho enkripteer ’n woord so: draai die woord om, skuif die eerste twee letters na die einde, en vervang elke letter met die volgende een in die alfabet.",
s1predict: "<strong>Dink eers:</strong> Jy trek jou sokkies aan en dan jou skoene. Wat trek jy eerste uit? <strong>Maak dit dan ongedaan.</strong>",
s2tag: "Verken 2 · Kraak",
s2title: "Boodskappe vir die Agente",
s2how: "Die prent wys die drie stappe met die woord LEEU. Gebruik potlood en papier, en skryf elke stap neer.",
s2predict: "<strong>Dink eers:</strong> In watter volgorde werk jy as jy dekripteer? <strong>Kraak dan die boodskappe.</strong>",
s3tag: "Verken 3 · Kodeer",
s3title: "Die Agent se Bord",
s3how: "’n Mikrobeheerder moet met knoppie A die geheime boodskap wys, en met knoppie B die regte woord.",
s3predict: "<strong>Dink eers:</strong> Watter woord is in BNOB versteek? <strong>Dekripteer dit op papier, en kodeer dit dan.</strong>",
o1: {"ask":"Wat maak hierdie stap ongedaan?","tip":"Die laaste stap word eerste ongedaan gemaak, en elke stap word sy teenoorgestelde.","c":[["Watter stap maak jy eerste ongedaan as jy dekripteer?",["die omdraai van die woord","die skuif van die twee letters","die vervang van die letters, want dit was die laaste stap","dit maak nie saak nie"],2,"Die skoene kom voor die sokkies af."],["Hoe maak jy “vervang elke letter met die volgende een” ongedaan?",["vervang dit weer met die volgende een","vervang dit met die een daarvoor","draai die woord om","los die letter uit"],1,"J word I, en M word L."],["Hoe maak jy “skuif die eerste twee letters na die einde” ongedaan?",["skuif weer die eerste twee na die einde","ruil die eerste en die laaste","skuif die laaste twee letters na voor","haal twee letters weg"],2,"ELUE word UEEL."],["Hoe maak jy “draai die woord om” ongedaan?",["draai dit nog een keer om","skryf dit in hoofletters","skuif dit een letter","jy kan nie"],0,"UEEL word LEEU."]]},
m3: [{"goal":"Knoppie A wys die geheime woord <b>BNOB</b>. Laat knoppie <b>B</b> die <b>regte woord</b> wys.","tip":"Een letter terug: A, M, N, A. Skuif die laaste twee na voor: N, A, A, M. Draai dit nou om.","win":"Jy het dit gekraak! In verkeerde hande wys die bord net onsin, tensy hulle van knoppie B weet …","h":["Jy het ’n program nodig wat begin met “wanneer knoppie B gedruk word” en “wys teks” gebruik.","Dit is nog nie die woord nie. Maak die drie stappe in die omgekeerde volgorde ongedaan."]},{"goal":"Niemand moet dit per ongeluk raai nie. Laat die regte woord net met <b>A+B saam</b> verskyn, en laat <b>B</b> ’n <b>nee</b> (die kruis) wys.","tip":"Verander die B van jou program in A+B. Maak dan ’n nuwe program vir B met “wys prent nee”.","win":"Geheim, lokval en sleutel. Jy dink soos ’n agent.","h":["Die woord moet met A+B verskyn.","Knoppie B moet net die prent “nee” wys."]}]
}
