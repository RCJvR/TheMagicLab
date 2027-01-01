{
  next: 'Volgende', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.',
intro: "Drie aktiwiteite: ’n ewe-of-onewe-masjien, ’n vasvra oor die volgorde van bewerkings, en ’n regverdige manier om lekkers te deel.",
s1tag: "Verken 1 · Kodeer",
s1title: "Die Ewe-of-Onewe-masjien",
s1how: "Die robot wil vir elke getal sê of dit ewe of onewe is. Die blok <b>mod</b> gee wat oorbly as jy deel.",
s1predict: "<strong>Dink eers:</strong> Wat bly oor as jy 7 deur 2 deel? En 8 deur 2? <strong>Kodeer dan die masjien.</strong>",
s2tag: "Verken 2 · Bereken",
s2title: "Dink Soos die Rekenaar",
s2how: "In kode beteken * maal en / deel. Die volgorde is dieselfde as in Wiskunde.",
s2predict: "<strong>Dink eers:</strong> Wat doen jy eerste in 2 + 3 x 4? <strong>Bereken elke antwoord op papier, en kies dan.</strong>",
s3tag: "Verken 3 · Los op",
s3title: "Deel die Lekkers",
s3how: "Lwazi het ’n sak lekkers en ’n paar maats. Almal moet ewe veel kry. Wat oorbly, gaan terug in die sak.",
s3predict: "<strong>Dink eers:</strong> 23 lekkers vir 4 maats: hoeveel kry elkeen, en hoeveel bly oor? <strong>Kodeer dit dan.</strong>",
m1: [{"goal":"As <b>antwoord mod 2 = 0</b>, sê die robot byvoorbeeld <b>12 is ewe</b>. <b>Anders</b> sê dit <b>13 is onewe</b>.","tip":"Onder “vra”: as (antwoord mod 2 = 0) dan sê voeg antwoord “ is ewe” saam, anders sê voeg antwoord “ is onewe” saam. Die saamgevoegde tekste is vir jou gereed.","win":"Dit werk vir 2, vir 13 en vir ’n miljoen.","h":["Ewe getalle moet “is ewe” kry. Is dit mod 2, en word dit met 0 vergelyk?","Onewe getalle moet “is onewe” kry, in die “anders”-deel."]}],
o2: {"ask":"Wat sê die robot?","tip":"Hakies eerste. Dan maal en deel, en mod hoort by hulle. Plus en minus laaste.","c":[["Die robot deel 5 deur 3, en hou wat oorbly.",["1","2","3","15"],1,"3 gaan een keer in 5, en 2 bly oor."],["Dit rond 2.7 af tot ’n heelgetal.",["2","2.5","3","27"],2,"2.7 is nader aan 3 as aan 2."],["2 + 3 * 4. In die blokke lê 3 * 4 binne-in die plusblok.",["20","24","9","14"],3,"Eers 3 x 4 = 12, dan 2 + 12 = 14."],["(2 + 3) * 4. Nou lê 2 + 3 binne-in die maalblok.",["14","20","9","24"],1,"Die binneste blok word eerste bereken, net soos hakies: 5 x 4 = 20."],["21 mod 7. Watter getal gee die robot?",["0","3","7","1"],0,"7 gaan presies drie keer in 21, en niks bly oor nie. So 21 is ’n veelvoud van 7."]]},
m3: [{"goal":"Stel <b>oor</b> op <b>lekkers mod maats</b>, en <b>sê oor</b>.","tip":"“Stel oor op (lekkers mod maats)”, en dan “sê oor”.","win":"Die res is klaar. 23 mod 4 = 3.","h":["Bereken lekkers mod maats, nie maats mod lekkers nie.","Stoor die antwoord in die veranderlike oor, en sê oor."]},{"goal":"Nou ook <b>hoeveel elkeen kry</b>: sê eers <b>(lekkers − oor) ÷ maats</b>, en dan <b>oor</b>.","tip":"Sit ’n tweede “sê” voor “sê oor”. Daarin is die deelblok, met die minusblok links binne-in.","win":"Niemand kry ’n halwe lekker nie, en niemand hoef te baklei nie.","h":["Vir 23 en 4 moet die robot eers 5 sê. Trek die res af voordat jy deel.","Daarna moet dit sê hoeveel oorbly."]}]
}
