#!/usr/bin/env python3
"""Readable introductions for the EGD chapters (drawing-druid/chapters/*.html).

A visitor who is not signed in cannot open the drawings, so each chapter page
carries a short introduction: what the topic is, what you learn and which
drawings are in it. It stands in <section class="ml-open"> after the lesson
header; require-auth.js puts the sign-up panel after it, and members, who go
straight to the drawings, do not see it.

  python3 scripts/build-egd-intros.py          write the pages
  python3 scripts/build-egd-intros.py --check  only say what would change

Isometric Drawing is open to everyone in full, so it needs no introduction.
The drawing names come from scripts/egd-drawings.json, copied from the
chapters' own lists. Update that file when drawings are added.
"""
import html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHECK = '--check' in sys.argv
DRAWINGS = json.load(open(os.path.join(ROOT, 'scripts', 'egd-drawings.json'), encoding='utf-8'))

# chapter: (English text, English skills, Afrikaans text, Afrikaans skills, numbers of the drawings to name)
C = {
'drawing-techniques': (
  'Every EGD drawing is judged on its lines, its lettering and its layout as well as on the answer. This chapter teaches the instrument skills that all the others use. You learn which SANS 10111 line type to use for an outline, a hidden edge, a centre line or a cutting plane, how to set out the drawing sheet with its border and title block, and how to dimension a part so that somebody else can make it.',
  ['Choose and draw the correct line types', 'Set out angles with the 30°/60° and 45° set squares', 'Draw to scale, dimension a part and hatch a section'],
  'By elke IGO-tekening tel die lyne, die letterwerk en die uitleg saam met die antwoord. Hierdie hoofstuk leer jou die instrumentvaardighede wat al die ander hoofstukke gebruik. Jy leer watter SANS 10111-lyntipe vir ’n buitelyn, ’n versteekte rand, ’n hartlyn of ’n snyvlak is, hoe om die tekenvel met sy raam en titelblok uit te lê, en hoe om ’n onderdeel se afmetings so te gee dat iemand anders dit kan maak.',
  ['Kies en teken die regte lyntipes', 'Sit hoeke uit met die 30°/60°- en 45°-tekendriehoeke', 'Teken volgens skaal, gee afmetings en arseer ’n snit'],
  [1, 2, 4, 5, 9, 13, 15, 17]),
'freehand-drawing': (
  'Freehand drawing means sketching without a ruler, compass or set square. In EGD it is how you plan an answer, explain an idea quickly and show that you understand a shape. This chapter starts with hand movement and light guidelines, then moves to circles, proportion and pictorial sketches on grid paper.',
  ['Sketch straight lines and circles with good control', 'Keep proportions right with blocking-in and grids', 'Sketch three views from an isometric drawing'],
  'Vryhandtekene beteken om sonder ’n liniaal, passer of tekendriehoek te skets. In IGO is dit hoe jy ’n antwoord beplan, ’n idee vinnig verduidelik en wys dat jy ’n vorm verstaan. Hierdie hoofstuk begin met handbeweging en ligte hulplyne, en gaan dan oor na sirkels, verhoudings en sketse op ruitpapier.',
  ['Skets reguit lyne en sirkels met goeie beheer', 'Hou verhoudings reg met blokke en ruite', 'Skets drie aansigte uit ’n isometriese tekening'],
  [1, 2, 3, 4, 5, 6]),
'geometric-constructions': (
  'A geometric construction is an exact method for drawing a figure with a compass, a straightedge and set squares instead of measuring and guessing. You need these methods everywhere in EGD: a tangent arc rounds the corner of a machine part, a regular hexagon becomes a bolt head, and an ellipse shows a circle that is seen at an angle. Each construction is built one line at a time, in the order you would draw it on paper.',
  ['Bisect lines and angles and divide a line into equal parts', 'Construct regular polygons from a side or from a circle', 'Join lines and arcs smoothly with tangents'],
  '’n Meetkundige konstruksie is ’n presiese metode om ’n figuur met ’n passer, ’n liniaal en tekendriehoeke te teken, in plaas daarvan om te meet en te raai. Jy het hierdie metodes oral in IGO nodig: ’n raakboog rond die hoek van ’n masjienonderdeel af, ’n reëlmatige seshoek word ’n boutkop, en ’n ellips wys ’n sirkel wat skuins gesien word. Elke konstruksie word lyn vir lyn gebou, in die volgorde waarin jy dit op papier sou teken.',
  ['Halveer lyne en hoeke en verdeel ’n lyn in gelyke dele', 'Konstrueer reëlmatige veelhoeke uit ’n sy of ’n sirkel', 'Verbind lyne en boë glad met raaklyne'],
  [1, 2, 3, 4, 5, 7, 10, 18]),
'orthographic-projection': (
  'Orthographic projection shows a three-dimensional object as flat views that line up with one another: a front view, a top view and a side view. Mechanical drawings in EGD use third-angle projection, where the top view stands above the front view and the right view stands to the right of it. This chapter also explains when to cut an object open with a section, and why shafts, ribs and bolts follow their own rules in a sectional view.',
  ['Project three views and show hidden detail correctly', 'Draw full, half and stepped sections with hatching', 'Turn an isometric drawing into working views'],
  'Ortografiese projeksie wys ’n driedimensionele voorwerp as plat aansigte wat met mekaar in lyn is: ’n vooraansig, ’n boaansig en ’n syaansig. Meganiese tekeninge in IGO gebruik derdehoekse projeksie, waar die boaansig bokant die vooraansig staan en die regteraansig regs daarvan. Hierdie hoofstuk verduidelik ook wanneer om ’n voorwerp met ’n snit oop te sny, en hoekom asse, ribbes en boute hul eie reëls in ’n snitaansig volg.',
  ['Projekteer drie aansigte en wys versteekte detail reg', 'Teken volle, halwe en trapsnitte met arsering', 'Verander ’n isometriese tekening in werktekeninge'],
  [1, 2, 3, 4, 17, 19, 22, 30]),
'solid-geometry': (
  'Solid geometry is the study of prisms, pyramids, cylinders and cones and what they look like from different sides. In EGD these solids are drawn in first-angle projection, with the top view below the front view. When a plane cuts through a solid at an angle, none of the normal views shows the cut surface at its real size, so you draw an extra view, square to the cut, to find its true shape.',
  ['Draw three views of right, turned and lying solids', 'Find the true shape of an inclined cut', 'Show holes and hollow parts with a sectional view'],
  'Ruimtemeetkunde gaan oor prismas, piramides, silinders en keëls en hoe hulle van verskillende kante af lyk. In IGO word hierdie liggame in eerstehoekse projeksie geteken, met die boaansig onder die vooraansig. Wanneer ’n vlak skuins deur ’n liggaam sny, wys geen gewone aansig die snyvlak se ware grootte nie. Jy teken dan ’n ekstra aansig, reghoekig met die snit, om die ware vorm te kry.',
  ['Teken drie aansigte van regop, gedraaide en lêende liggame', 'Bepaal die ware vorm van ’n skuins snit', 'Wys gate en hol dele met ’n snitaansig'],
  [1, 2, 3, 5, 7, 11, 20, 22]),
'descriptive-geometry': (
  'When a line slopes in two directions at once, both the front view and the top view make it look shorter than it is. Descriptive geometry gives you ways to find its true length and its true angles to the horizontal plane (HP) and the vertical plane (VP). The same line can be solved with a right-angled triangle, by turning it until it is parallel to a plane, or with an auxiliary view, and all three must give the same answer.',
  ['Tell whether a view shows a line at its true length', 'Find true length and inclination in three ways', 'Use the method on pyramids, roofs and stay wires'],
  'Wanneer ’n lyn in twee rigtings gelyk skuins loop, laat die vooraansig én die boaansig dit korter lyk as wat dit is. Beskrywende meetkunde gee jou maniere om die ware lengte en die ware hoeke met die horisontale vlak (HP) en die vertikale vlak (VP) te bepaal. Dieselfde lyn kan met ’n reghoekige driehoek opgelos word, deur dit te draai totdat dit ewewydig aan ’n vlak is, of met ’n hulpaansig, en al drie moet dieselfde antwoord gee.',
  ['Sê of ’n aansig ’n lyn se ware lengte wys', 'Bepaal ware lengte en helling op drie maniere', 'Gebruik die metode op piramides, dakke en ankerdrade'],
  [1, 3, 4, 6, 10, 13, 23, 24]),
'civil-drawing': (
  'Civil drawing is the drawing of buildings. A floor plan is what you would see if the house were cut through at window height and the top lifted off. A sectional elevation cuts it from roof to foundation instead, so that you can see the floor, walls, lintels and roof timbers. This chapter covers single-storey buildings in line with SANS 0143, from one room to a full granny flat.',
  ['Draw walls, doors and windows on a floor plan to scale', 'Use the standard plumbing and electrical symbols', 'Project a sectional elevation from a floor plan'],
  'Siviele tekene is die teken van geboue. ’n Vloerplan is wat jy sou sien as die huis op vensterhoogte deurgesny en die boonste deel afgelig word. ’n Snitaansig sny dit van die dak tot by die fondament, sodat jy die vloer, mure, lateie en dakhout kan sien. Hierdie hoofstuk dek enkelverdiepinggeboue volgens SANS 0143, van een kamer tot ’n volledige oumawoonstel.',
  ['Teken mure, deure en vensters volgens skaal op ’n vloerplan', 'Gebruik die standaardsimbole vir loodgieterswerk en elektrisiteit', 'Projekteer ’n snitaansig uit ’n vloerplan'],
  [1, 3, 5, 9, 10, 11, 14, 15]),
'civil-drawing-2': (
  'A floor plan says where a wall goes. A detail drawing says how to build it so that it stays dry, stands up and is safe to use. This chapter draws the parts of a building that are hidden once it is finished: strip foundations, retaining walls and drainage, along with staircases, balustrades and the way a window or door frame meets the wall. It ends with the plan and elevations of a small house.',
  ['Work out the rise, going and headroom of a staircase', 'Draw detailed sections through windows and doors at 1:20', 'Put together a small set of working drawings'],
  '’n Vloerplan sê waar ’n muur kom. ’n Detailtekening sê hoe om dit te bou sodat dit droog bly, regop staan en veilig is. Hierdie hoofstuk teken die dele van ’n gebou wat weg is sodra dit klaar is: strookfondamente, keermure en dreinering, saam met trappe, balustrades en die plek waar ’n venster- of deurkosyn die muur ontmoet. Dit eindig met die plan en aansigte van ’n klein huis.',
  ['Werk die optrede, aantrede en kopruimte van ’n trap uit', 'Teken detailsnitte deur vensters en deure teen 1:20', 'Stel ’n klein stel werktekeninge saam'],
  [1, 2, 3, 4, 5, 9, 14, 15]),
'civil-analytical': (
  'The civil analytical question gives you a finished set of building drawings and asks what it says. You do not draw; you read. You need to find a level, follow a drain, match a window on the plan to its line in the schedule and spot what a symbol or abbreviation means. In this chapter numbered balloons point to one item at a time, so that you learn where to look before you answer.',
  ['Read site plans, floor plans, sections and roof plans', 'Use schedules, levels, contours and abbreviations', 'Practise complete analytical questions'],
  'Die siviele analitiese vraag gee jou ’n voltooide stel boutekeninge en vra wat dit sê. Jy teken nie; jy lees. Jy moet ’n vlak vind, ’n riool volg, ’n venster op die plan by sy lyn in die skedule pas en weet wat ’n simbool of afkorting beteken. In hierdie hoofstuk wys genommerde ballonne na een ding op ’n slag, sodat jy leer waar om te kyk voordat jy antwoord.',
  ['Lees terreinplanne, vloerplanne, snitte en dakplanne', 'Gebruik skedules, vlakke, kontoere en afkortings', 'Oefen volledige analitiese vrae'],
  [1, 2, 3, 4, 5, 6, 9, 12]),
'perspective-drawing': (
  'A perspective drawing shows an object the way the eye sees it, with parallel lines that run away from you meeting at a vanishing point. In one-point perspective the front of the object faces you squarely, so it keeps its true shape and only the depth shrinks. The height of the horizon line decides whether you look down on a house, straight at it or up at it.',
  ['Place the picture plane, horizon line and station point', 'Find the vanishing point and project depths to it', 'Draw houses with doors, windows and different roofs'],
  '’n Perspektieftekening wys ’n voorwerp soos die oog dit sien: ewewydige lyne wat van jou af weg loop, ontmoet by ’n verdwynpunt. In eenpuntperspektief kyk die voorkant van die voorwerp reguit na jou, so dit hou sy ware vorm en net die diepte krimp. Die hoogte van die horisonlyn bepaal of jy op ’n huis afkyk, reguit daarna kyk of daarteen opkyk.',
  ['Plaas die beeldvlak, horisonlyn en standpunt', 'Vind die verdwynpunt en projekteer dieptes daarheen', 'Teken huise met deure, vensters en verskillende dakke'],
  [1, 3, 9, 12, 13, 14, 17, 20]),
'perspective-drawing-2': (
  'Stand at a street corner and look at a building: both walls run away from you, each to its own vanishing point. That is two-point perspective. The top view is turned, often to 45°/45° or 30°/60°, and lines from the station point through its corners give the widths. Heights can be measured only where the object touches the picture plane, on the true height line, and are carried back from there.',
  ['Find both vanishing points from the station point', 'Use the true height line correctly', 'Draw houses, steps, interiors and curves in two-point perspective'],
  'Staan op ’n straathoek en kyk na ’n gebou: albei mure loop van jou af weg, elk na sy eie verdwynpunt. Dit is tweepuntperspektief. Die boaansig word gedraai, dikwels na 45°/45° of 30°/60°, en lyne van die standpunt deur sy hoeke gee die breedtes. Hoogtes kan net gemeet word waar die voorwerp aan die beeldvlak raak, op die ware hoogtelyn, en word van daar af teruggeneem.',
  ['Vind albei verdwynpunte vanaf die standpunt', 'Gebruik die ware hoogtelyn reg', 'Teken huise, trappe, binneruimtes en krommes in tweepuntperspektief'],
  [1, 2, 4, 8, 11, 12, 16, 17]),
'electrical-drawing': (
  'A circuit diagram does not show what the parts of a circuit look like or where they are. It shows how they are connected, with a standard symbol for each part and straight lines for the wires. This chapter teaches the symbols first, then builds circuits from them step by step: series, parallel, measuring circuits and the two-way switching that lets you turn off a staircase light from either end.',
  ['Draw the standard electrical and electronic symbols', 'Lay out series and parallel circuits neatly', 'Connect ammeters and voltmeters in the right place'],
  '’n Stroombaandiagram wys nie hoe die dele van ’n stroombaan lyk of waar hulle is nie. Dit wys hoe hulle verbind is, met ’n standaardsimbool vir elke deel en reguit lyne vir die drade. Hierdie hoofstuk leer jou eers die simbole en bou dan stap vir stap stroombane daarmee: serie, parallel, meetstroombane en die tweerigtingskakeling waarmee jy ’n traplig van albei kante af kan afskakel.',
  ['Teken die standaard elektriese en elektroniese simbole', 'Lê serie- en parallelstroombane netjies uit', 'Verbind ammeters en voltmeters op die regte plek'],
  [1, 2, 3, 4, 5, 6]),
'mechanical-assemblies': (
  'An assembly drawing shows how separate parts fit together to make something that works. You are given the parts, and you draw them in place, usually in section and in third-angle projection. The conventions matter: bolts, nuts and shafts are not hatched when the cutting plane runs along them, neighbouring parts are hatched in different directions, and every part is numbered and listed.',
  ['Draw hexagon bolts, nuts, washers and studs', 'Put given parts together in the correct position', 'Section an assembly and complete the parts list'],
  '’n Samestellingstekening wys hoe los onderdele inmekaar pas om iets te maak wat werk. Jy kry die onderdele en teken hulle in posisie, gewoonlik in snit en in derdehoekse projeksie. Die konvensies is belangrik: boute, moere en asse word nie gearseer wanneer die snyvlak in hul lengte loop nie, onderdele langs mekaar word in verskillende rigtings gearseer, en elke onderdeel word genommer en gelys.',
  ['Teken seshoekboute, moere, wasters en tapboute', 'Sit gegewe onderdele in die regte posisie bymekaar', 'Teken ’n samestelling in snit en voltooi die onderdelelys'],
  [1, 2, 3, 4, 5, 6, 8, 10]),
'mechanical-assemblies-2': (
  'Bolts can be undone. Rivets and welds are meant to stay. This chapter shows how permanent joints are drawn: a rivet in its correct proportions, two plates in a lap or butt joint, and a weld both as a filled shape in section and as a symbol on an arrow. It then puts these skills to use in larger pulley and gear assemblies, first as separate parts and then as the finished drawing.',
  ['Draw riveted lap and butt joints with sections', 'Show welds in section and with the welding symbol', 'Complete a larger assembly from its detail parts'],
  'Boute kan losgemaak word. Klinknaels en sweislasse is bedoel om te bly. Hierdie hoofstuk wys hoe permanente lasse geteken word: ’n klinknael in sy regte verhoudings, twee plate in ’n oorlap- of stuiklas, en ’n sweislas as ’n gevulde vorm in snit én as ’n simbool op ’n pyl. Daarna gebruik jy hierdie vaardighede in groter katrol- en ratsamestellings, eers as los onderdele en dan as die voltooide tekening.',
  ['Teken geklinkte oorlap- en stuiklasse met snitte', 'Wys sweislasse in snit en met die sweissimbool', 'Voltooi ’n groter samestelling uit sy onderdele'],
  [1, 2, 3, 4, 5, 7, 9, 13]),
'mechanical-analytical': (
  'The mechanical analytical question gives you a finished engineering drawing and asks what it tells the person who has to make the part. A note such as M20, a surface texture symbol or a small box with a tolerance carries exact information in very little space. In this chapter numbered balloons take you through one item at a time, until you can read a whole assembly drawing with its parts list.',
  ['Work out sizes, limits and tolerances', 'Read thread, hole, weld and surface texture symbols', 'Answer questions on a complete drawing'],
  'Die meganiese analitiese vraag gee jou ’n voltooide ingenieurstekening en vra wat dit sê vir die persoon wat die onderdeel moet maak. ’n Nota soos M20, ’n simbool vir oppervlaktekstuur of ’n klein blokkie met ’n toleransie dra presiese inligting in min spasie. In hierdie hoofstuk neem genommerde ballonne jou deur een ding op ’n slag, totdat jy ’n hele samestellingstekening met sy onderdelelys kan lees.',
  ['Werk groottes, grense en toleransies uit', 'Lees simbole vir skroefdraad, gate, sweislasse en tekstuur', 'Beantwoord vrae oor ’n volledige tekening'],
  [1, 2, 3, 4, 5, 6, 8, 9]),
'isometric-drawing-2': (
  'A sectioned isometric cuts an object open and still shows it as a picture, so you see the outside and the inside in one drawing. The same rules hold as in a flat section: cut surfaces are hatched, and a thin rib cut along its length is not. This chapter also covers isometric dimensions, blind holes and exploded views, where the parts of an assembly are pulled apart along one line to show how they fit.',
  ['Draw half and full sections in isometric', 'Leave ribs unhatched and show blind holes correctly', 'Dimension an isometric drawing and draw an exploded view'],
  '’n Isometriese snittekening sny ’n voorwerp oop en wys dit steeds as ’n prent, so jy sien die buitekant en die binnekant in een tekening. Dieselfde reëls geld as in ’n plat snit: gesnyde vlakke word gearseer, en ’n dun ribbe wat in sy lengte gesny word, nie. Hierdie hoofstuk dek ook isometriese afmetings, blinde gate en uitgeplofte aansigte, waar die dele van ’n samestelling langs een lyn uitmekaar getrek word om te wys hoe hulle pas.',
  ['Teken halwe en volle snitte in isometries', 'Laat ribbes ongearseer en wys blinde gate reg', 'Gee afmetings en teken ’n uitgeplofte aansig'],
  [1, 2, 3, 4, 5, 6, 10, 14]),
'interpenetration-development': (
  'When two pipes meet, the line where their surfaces join is called the curve of interpenetration. You find it by projecting a set of points from one view to the next and joining them. A development is the flat shape you would cut from sheet metal and then fold or roll into the solid. The two belong together, because a pipe branch can only be cut from flat metal if you know the curve where it meets the main pipe.',
  ['Find the curve where cylinders, prisms and cones meet', 'Develop prisms, cylinders, pyramids and cones', 'Use true lengths wherever a surface slopes'],
  'Waar twee pype ontmoet, word die lyn waar hul oppervlakke bymekaarkom die interpenetrasiekromme genoem. Jy vind dit deur ’n stel punte van een aansig na die volgende te projekteer en hulle te verbind. ’n Ontwikkeling is die plat vorm wat jy uit plaatmetaal sou sny en dan vou of rol om die liggaam te maak. Die twee hoort bymekaar, want ’n pyptak kan net uit plat metaal gesny word as jy die kromme ken waar dit die hoofpyp ontmoet.',
  ['Vind die kromme waar silinders, prismas en keëls ontmoet', 'Ontwikkel prismas, silinders, piramides en keëls', 'Gebruik ware lengtes waar ’n vlak skuins loop'],
  [1, 2, 3, 4, 6, 8, 13, 17]),
'transition-pieces': (
  'A transition piece joins two openings of a different size or shape, such as a square duct and a round pipe. It is made from flat sheet metal, so the drawing has to give the exact flat pattern. A square hopper is treated as a pyramid with its top cut off. A square-to-round piece cannot be unrolled in one go, so its surface is divided into narrow triangles and each one is laid out at its true size. This is called triangulation.',
  ['Draw the front and top views of a hopper', 'Find the true length of every sloping edge', 'Develop the pattern by triangulation, with a seam allowance'],
  '’n Oorgangstuk verbind twee openinge van verskillende grootte of vorm, soos ’n vierkantige lugkanaal en ’n ronde pyp. Dit word uit plat plaatmetaal gemaak, so die tekening moet die presiese plat patroon gee. ’n Vierkantige tregter word behandel as ’n piramide met die punt afgesny. ’n Stuk van vierkant na rond kan nie in een slag oopgerol word nie, so sy oppervlak word in smal driehoeke verdeel en elkeen word op sy ware grootte uitgelê. Dit word triangulasie genoem.',
  ['Teken die vooraansig en boaansig van ’n tregter', 'Bepaal die ware lengte van elke skuins rand', 'Ontwikkel die patroon met triangulasie en ’n naatoorslag'],
  [1, 2, 3, 4, 7, 10, 11, 13]),
'loci': (
  'A locus is the path of a point that moves according to a rule. In EGD the topic has three parts. A cam turns and pushes a follower up and down, and you draw its shape from a displacement diagram. In a mechanism you plot where one point goes as a crank turns. A helix is the path of a point that moves around a cylinder and along it at the same time, as in a spring, an auger or a screw thread.',
  ['Draw displacement diagrams for uniform motion, SHM and UARM', 'Build cam profiles for knife-edge and roller followers', 'Plot points on mechanisms and draw helices, springs and augers'],
  '’n Lokus is die pad van ’n punt wat volgens ’n reël beweeg. In IGO het die onderwerp drie dele. ’n Nok draai en druk ’n volger op en af, en jy teken sy vorm uit ’n verplasingsdiagram. In ’n meganisme stip jy waarheen een punt gaan terwyl ’n kruk draai. ’n Heliks is die pad van ’n punt wat gelyk om ’n silinder en in sy lengte beweeg, soos in ’n veer, ’n awegaar of ’n skroefdraad.',
  ['Teken verplasingsdiagramme vir eenvormige beweging, EHB en EVV', 'Bou nokprofiele vir mes- en rolvolgers', 'Stip punte op meganismes en teken helikse, vere en awegare'],
  [1, 2, 3, 5, 7, 8, 13, 15]),
}
W = {'en': ('What this chapter is about', 'You learn to', 'Drawings in this chapter', 'These are {n} of the {t} drawings. Each one is built step by step.', 'There are {t} drawings, each built step by step.'),
     'af': ('Waaroor hierdie hoofstuk gaan', 'Jy leer om', 'Tekeninge in hierdie hoofstuk', 'Dit is {n} van die {t} tekeninge. Elkeen word stap vir stap gebou.', 'Daar is {t} tekeninge, elkeen stap vir stap gebou.')}


def block(name):
    en, sk, af, sa, pick = C[name]
    d = DRAWINGS[name]
    e = lambda s: html.escape(s, quote=False)
    out = ['<!-- egd-intro: written by scripts/build-egd-intros.py, edit the script not this block -->', '<style>.ml-open{display:none}</style>', '<section class="ml-open">']
    for lang, para, skills in (('en', en, sk), ('af', af, sa)):
        w = W[lang]
        names = [d[lang][i - 1] for i in pick]
        total = len(d['en'])
        out.append(f'  <div lang="{lang}">')
        out.append(f'    <h2>{w[0]}</h2>\n    <p>{e(para)}</p>')
        out.append(f'    <h3>{w[1]}</h3>\n    <ul>' + ''.join(f'<li>{e(x[0].lower() + x[1:])}</li>' for x in skills) + '</ul>')
        out.append(f'    <h3>{w[2]}</h3>\n    <ul>' + ''.join(f'<li>{e(x)}</li>' for x in names) + '</ul>')
        out.append('    <p>' + (w[3] if len(names) < total else w[4]).format(n=len(names), t=total) + '</p>\n  </div>')
    out += ['</section>', '<!-- /egd-intro -->']
    return '\n'.join(out)


changed = 0
for name in C:
    p = os.path.join(ROOT, 'drawing-druid', 'chapters', name + '.html')
    raw = open(p, encoding='utf-8', newline='').read()
    crlf = '\r\n' in raw
    s = raw.replace('\r\n', '\n')
    s = re.sub(r'\n?<!-- egd-intro:.*?<!-- /egd-intro -->', '', s, flags=re.S)
    m = re.search(r'<div class="lesson-header">.*?\n</div>', s, re.S)
    s = s[:m.end()] + '\n' + block(name) + s[m.end():]
    if crlf: s = s.replace('\n', '\r\n')
    if s != raw:
        changed += 1
        if not CHECK: open(p, 'w', encoding='utf-8', newline='').write(s)
print(len(C), 'chapters,', changed, 'would change' if CHECK else 'changed')
