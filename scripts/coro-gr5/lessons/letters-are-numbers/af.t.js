{
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.',
intro: "Drie aktiwiteite: lees ’n boodskap in ASCII, sorteer name soos ’n rekenaar dit doen, en kodeer ’n letterspeurder.",
s1tag: "Verken 1 · Lees",
s1title: "Kraak die Getalle",
s1how: "Die hoofletters A tot Z is 65 tot 90. Die klein letters a tot z is 97 tot 122. ’n Spasie is 32.",
s1predict: "<strong>Dink eers:</strong> As A 65 is, wat is C? <strong>Kraak dan die kode.</strong>",
s2tag: "Verken 2 · Sorteer",
s2title: "Sorteer Soos ’n Rekenaar",
s2how: "’n Spasie (32) kom voor ’n koppelteken (45), en dit kom voor al die letters. Al die hoofletters kom voor al die klein letters.",
s2predict: "<strong>Dink eers:</strong> Waar sal “de Lange” met ’n klein d beland? <strong>Tik dan op die vanne in ASCII-volgorde.</strong>",
s3tag: "Verken 3 · Kodeer",
s3title: "Die Letterspeurder",
s3how: "Die uil vra ’n ASCII-getal van ’n letter, en sê watter soort letter dit is.",
s3predict: "<strong>Dink eers:</strong> By watter getal begin die klein letters? <strong>Bou dit dan.</strong>",
o1: {"ask":"Gebruik die getalle 65 vir A en 97 vir a.","tip":"Tel aan van 65 of van 97. C is twee plekke na A, so 67.","c":[["Wat sê 67 65 66?",["BAC","CAB","ABC","cab"],1,"67 is C, 65 is A en 66 is B."],["Watter getal is die klein letter d?",["68","99","100","104"],2,"a = 97, b = 98, c = 99, d = 100."],["Watter kode is “Hi”?",["72 73","104 105","73 72","72 105"],3,"’n Hoofletter H is 72 en ’n klein i is 105."],["Hoeveel kodes het “Ek is” nodig?",["4","5","2","6"],1,"Vier letters en een spasie. Die spasie het ook ’n getal: 32."],["Watter letter is vir ’n rekenaar groter: A of a?",["A, want dit is langer","hulle is gelyk","a, want 97 is meer as 65","geeneen nie"],2,"Die rekenaar vergelyk die getalle, nie die grootte van die prentjie nie."]]},
o2: {"ask":"Watter van het die kleinste eerste getal?","s":[["Adams","A = 65 is die kleinste getal van al die eerste letters."],["De Lange","D, e en dan ’n spasie. 32 is minder as die l van Delport."],["Delport","D, e, en dan l = 108."],["Nel","Dit eindig na drie letters, en daarom kom dit voor langer name wat net so begin."],["Nel-Pieters","Die koppelteken is 45, en dit is minder as die tweede l van Nell."],["Nell","Die vierde teken is l = 108."],["Zulu","Z = 90 is die laaste hoofletter, maar dit kom steeds voor elke klein letter."],["de Lange","’n Klein d is 100."],["van Wyk","’n Klein v is 118."]]},
m3: [{"goal":"As die getal <b>minder as 97</b> is, sê die uil <b>hoofletter</b>. Anders sê dit <b>klein letter</b>.","tip":"Een “as … dan … anders” met die voorwaarde: antwoord < 97.","win":"Twee groepe getalle, een vraag.","h":["Gebruik “as … dan … anders” na die vraag.","Toets dit met 90 (Z) en 97 (a). Die grens lê tussen hulle."]},{"goal":"Elke klein letter is <b>32 meer</b> as sy hoofletter. Laat die uil die getal van ’n <b>hoofletter</b> vra en <b>die getal van die klein letter sê</b>.","tip":"Sit die groen “+”-blok in die “sê”-blok: antwoord + 32.","win":"65 word 97, en 90 word 122. So verander ’n rekenaar hoofletters in klein letters.","h":["Die uil moet ’n som sê, en nie ’n vaste woord nie.","Tel 32 by die antwoord."]}]
}
