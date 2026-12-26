/* Afrikaans for Model Mage Circuits. The English in the page is the key, with
   every number written as {0}, {1}…; anything without a translation stays in
   English and is listed in CircuitLang.missing.
     CircuitLang.t(text)        the text in the chosen language
     CircuitLang.dom(root)      translates the words already in the page
     CircuitLang.tutorial(id)   {title, desc, steps:[[title, body]…]} or null; {PRE} is the English code block
     CircuitLang.block(type)    [message, tooltip] of a block, or null
   Load it after lang-toggle.js and before the simulator and its blocks. */
(function(){
'use strict';
const asked = new URLSearchParams(location.search).get('lang');
if (window.MLLang && (asked==='af' || asked==='en')) MLLang.setLang(asked);
const af = !!window.MLLang && MLLang.getLang()==='af';
const missing = new Set();

const T = {
  // ── the page
  'Skip to content':'Slaan oor na die inhoud', 'Circuit Simulator':'Stroombaansimuleerder', 'Circuit simulator':'Stroombaansimuleerder',
  'Load an example circuit':"Laai 'n voorbeeldstroombaan", 'Examples':'Voorbeelde', 'LED blink (microcontroller)':'LED flits (mikrobeheerder)', 'LDR light alarm':'LDR-ligalarm',
  'Temperature alarm (transistor)':'Temperatuuralarm (transistor)', 'Capacitor-delayed LED':'LED met kapasitorvertraging',
  'Tutorials':'Tutoriale', 'Save':'Stoor', 'Load':'Laai', 'Load a circuit file':"Laai 'n stroombaanlêer", 'Clear':'Maak skoon', 'Code':'Kode', 'Simulation':'Simulasie', 'Run':'Begin', 'Stop':'Stop', 'Sign In':'Meld aan',
  'Fold the step away':'Vou die stap weg', 'Show the step':'Wys die stap', 'Close the tutorial':'Maak die tutoriaal toe', 'Show finished circuit':'Wys die voltooide stroombaan', 'Back':'Terug', 'Next':'Volgende', 'Done':'Klaar',
  'All tutorials':'Alle tutoriale', 'STEP {0} OF {1}':'STAP {0} VAN {1}', '{0} steps':'{0} stappe',
  'Settings of the selected part':'Instellings van die gekose komponent', 'Close':'Maak toe', 'Close settings':'Maak instellings toe',
  'Build a circuit':"Bou 'n stroombaan", 'Start my own circuit':'Begin my eie stroombaan', 'Follow a tutorial':"Volg 'n tutoriaal", 'Load an example':"Laai 'n voorbeeld",
  'Undo (Ctrl+Z)':'Ontdoen (Ctrl+Z)', 'Undo':'Ontdoen', 'Redo (Ctrl+Y)':'Herdoen (Ctrl+Y)', 'Redo':'Herdoen', 'Zoom out':'Zoem uit', 'Zoom in':'Zoem in', 'Fit the circuit on the screen':'Pas die stroombaan op die skerm', 'Fit':'Pas',
  'Simulation time':'Simulasietyd', 'Sound on':'Klank aan', 'Sound off':'Klank af', 'Close panel':'Maak paneel toe', 'Microcontroller code':'Kode vir die mikrobeheerder', 'Text':'Teks', 'Blocks':'Blokke',
  'Arduino code editor':'Arduino-koderedigeerder', 'Kinds of blocks':'Soorte blokke', 'Starts the circuit and runs the latest version of your code':'Begin die stroombaan en voer die nuutste weergawe van jou kode uit', 'Run code':'Voer kode uit',
  'Stops the circuit and the code':'Stop die stroombaan en die kode', 'Serial monitor':'Seriële monitor', 'Send to the board':'Stuur na die bord', 'Text to send to the board':'Teks om na die bord te stuur', 'Send':'Stuur',
  'Parts':'Komponente', 'Search parts':'Soek komponente',

  // ── tips
  '<li>Tap a part above, then tap the board to place it.</li><li>Tap the end of a leg, then another, to join them with a wire.</li><li>Press Run.</li>':"<li>Tik op 'n komponent hierbo, en dan op die bord om dit te plaas.</li><li>Tik op die punt van 'n been, dan op 'n ander, om hulle met 'n draad te verbind.</li><li>Druk Begin.</li>",
  '<li>Click a part on the right, then click the board to place it.</li><li>Click the end of a leg, then another, to join them with a wire.</li><li>Press Run.</li>':"<li>Klik op 'n komponent regs, en dan op die bord om dit te plaas.</li><li>Klik op die punt van 'n been, dan op 'n ander, om hulle met 'n draad te verbind.</li><li>Druk Begin.</li>",
  'Tap a part above to start.':"Tik op 'n komponent hierbo om te begin.", 'Click a part on the right to start.':"Klik op 'n komponent regs om te begin.",
  'Now join the parts: tap the end of a leg, then another.':"Verbind nou die komponente: tik op die punt van 'n been, dan op 'n ander.",
  'Now join the parts: click the end of a leg, then another.':"Verbind nou die komponente: klik op die punt van 'n been, dan op 'n ander.",
  'Tap another leg or hole to finish the wire, or empty board to bend it.':"Tik op nog 'n been of gaatjie om die draad te voltooi, of op 'n leë plek om dit te buig.",
  'Click another leg or hole to finish the wire, or empty board to bend it. Esc cancels.':"Klik op nog 'n been of gaatjie om die draad te voltooi, of op 'n leë plek om dit te buig. Esc kanselleer.",
  'Tap a hole to start a wire.':"Tik op 'n gaatjie om 'n draad te begin.", 'Point at a hole to see which holes are joined to it.':"Wys na 'n gaatjie om te sien watter gaatjies daaraan verbind is.",
  'Drag the board to move it with everything plugged in.':'Sleep die broodbord om dit te skuif met alles wat ingeprop is.', 'Remove breadboard':'Verwyder broodbord',

  // ── the list of parts
  'Breadboards':'Broodborde', 'Power':'Kragbronne', 'Inputs':'Toevoer', 'Outputs':'Afvoer', 'Programmable':'Programmeerbaar', 'Basic parts':'Basiese komponente', 'Meters':'Meters',
  'Small':'Klein', 'Medium':'Medium', 'Large':'Groot', 'small':'klein', 'medium':'medium', 'large':'groot', 'Breadboard':'Broodbord',
  'small breadboard':'klein broodbord', 'medium breadboard':'medium broodbord', 'large breadboard':'groot broodbord',
  'AA':'AA', 'AAA':'AAA', '{0} V':'{0} V', 'LiPo':'LiPo', 'Coin cell':'Muntsel', 'Push button':'Drukknop', 'Transistor':'Transistor', 'DC motor':'GS-motor', 'Servo':'Servo', 'Distance':'Afstand', 'Temperature':'Temperatuur', 'LCD screen':'LCD-skerm',
  'Battery':'Battery', 'AA Cell':'AA-sel', 'AAA Cell':'AAA-sel', '{0}V Battery':'{0} V-battery', 'Coin Cell':'Muntsel', 'LiPo Battery':'LiPo-battery', 'Switch':'Skakelaar', 'Push Button':'Drukknop', 'Resistor':'Resistor', 'LED':'LED', 'RGB LED':'RGB-LED', 'Buzzer':'Gonser', 'LDR':'LDR',
  'Thermistor':'Termistor', 'Temperature Sensor':'Temperatuursensor', 'Potentiometer':'Potensiometer', 'Capacitor':'Kapasitor', 'NPN Transistor':'NPN-transistor', 'DC Motor':'GS-motor', 'Servo Motor':'Servomotor', 'Distance Sensor':'Afstandsensor', 'LCD Screen':'LCD-skerm',
  '{0} V board · {1} digital pins · {2} analog inputs':'{0} V-bord · {1} digitale penne · {2} analoogtoevoere', 'Voltmeter':'Voltmeter', 'Ammeter':'Ammeter', 'Microcontroller':'Mikrobeheerder',
  'Soil moisture':'Grondvog', '{0}-segment':'{0}-segment', 'Motor driver':'Motordrywer', 'Soil Moisture Sensor':'Grondvogsensor', '{0}-Segment Display':'{0}-segmentvertoon', 'Motor Driver':'Motordrywer',
  // names above the parts
  'Soil sensor':'Grondsensor', '{0}-segment display':'{0}-segmentvertoon', '{0}% wet':'{0}% nat',
  'AA cell':'AA-sel', 'AAA cell':'AAA-sel', 'LiPo battery':'LiPo-battery', 'Button':'Knop', 'Temperature sensor':'Temperatuursensor', 'Motor':'Motor', 'Distance sensor':'Afstandsensor',
  'ON':'AAN', 'OFF':'AF', 'pressed':'ingedruk', 'burnt out':'uitgebrand', 'beeping':'piep', 'spinning':'draai', '{0}% light':'{0}% lig', 'NPN':'NPN',
  'red':'rooi', 'green':'groen', 'yellow':'geel', 'blue':'blou', 'white':'wit',

  // ── legs
  'Positive (+)':'Positief (+)', 'Negative (−)':'Negatief (−)', 'Positive (+), red lead':'Positief (+), rooi draad', 'Negative (−), black lead':'Negatief (−), swart draad', 'Switch leg {0}':'Skakelaarbeen {0}', 'Button leg {0}':'Knopbeen {0}',
  'Resistor leg a':'Resistorbeen a', 'Resistor leg b':'Resistorbeen b', 'Anode (+), the longer leg':'Anode (+), die langer been', 'Cathode (−), flat side':'Katode (−), plat kant', 'Red':'Rooi', 'Green':'Groen', 'Blue':'Blou', 'Common cathode (−), longest leg':'Gemeenskaplike katode (−), langste been',
  'Positive (+), longer leg':'Positief (+), langer been', 'Negative (−), striped side':'Negatief (−), kant met streep', 'LDR leg a':'LDR-been a', 'LDR leg b':'LDR-been b', 'Thermistor leg a':'Termistorbeen a', 'Thermistor leg b':'Termistorbeen b',
  '{0}V':'{0} V', 'GND':'GND', 'TRIG':'TRIG', 'ECHO':'ECHO', 'Signal (to an analog pin)':"Sein (na 'n analoogpen)", 'End a':'Ent a', 'End b':'Ent b', 'Wiper (middle leg)':'Loper (middelste been)', 'Emitter (E)':'Emittor (E)', 'Base (B)':'Basis (B)', 'Collector (C)':'Kollektor (C)',
  'Terminal +':'Terminaal +', 'Terminal −':'Terminaal −', 'GND (brown wire)':'GND (bruin draad)', '{0}V (red wire)':'{0} V (rooi draad)', 'Signal (orange wire)':'Sein (oranje draad)', 'VCC ({0}V)':'VCC ({0} V)', 'SDA, the text (to A{0})':'SDA, die teks (na A{0})', 'SCL, the clock (to A{0})':'SCL, die klok (na A{0})',
  'Red probe (+)':'Rooi meetpen (+)', 'Black probe (−)':'Swart meetpen (−)', 'Red probe (+), current in':'Rooi meetpen (+), stroom in', 'Black probe (−), current out':'Swart meetpen (−), stroom uit',
  'Digital pin D{0}':'Digitale pen D{0}', 'GND ({0} V), joined to the other GND pin':'GND ({0} V), verbind met die ander GND-pen', '{0}V supply out':'{0} V-toevoer uit', 'GND ({0} V)':'GND ({0} V)', 'Analog input A{0}':'Analoogtoevoer A{0}',

  'COM, shared by all the segments':'COM, gedeel deur al die segmente', 'Decimal point':'Desimale punt',
  'Segment a':'Segment a',  'Segment b':'Segment b',  'Segment c':'Segment c',  'Segment d':'Segment d',  'Segment e':'Segment e',  'Segment f':'Segment f',  'Segment g':'Segment g',
  '{0}: Enable {1} and {2} (on/off and speed)':'{0}: Aktiveer {1} en {2} (aan/af en spoed)', '{0}: Input {1}':'{0}: Toevoer {1}', '{0}: Output {1} (to the motor)':'{0}: Afvoer {1} (na die motor)', '{0}: Output {1} (to the second motor)':'{0}: Afvoer {1} (na die tweede motor)', '{0}: GND':'{0}: GND', '{0}: Motor supply, battery +':'{0}: Motortoevoer, battery +', '{0}: Chip supply, {1}V':'{0}: Skyfietoevoer, {1} V',

  // ── settings
  'Water in the soil (%)':'Water in die grond (%)', 'COM leg goes to − or +':'COM-been gaan na − of +', 'common cathode (−)':'gemeenskaplike katode (−)', 'common anode (+)':'gemeenskaplike anode (+)',
  'Voltage (V)':'Spanning (V)', 'Resistance':'Weerstand', 'Colour':'Kleur', 'Light level (%)':'Ligvlak (%)', 'Type (−t gets less resistive when hot)':'Tipe (die weerstand van −t daal as dit warm word)', 'Temperature (°C)':'Temperatuur (°C)', 'Max resistance':'Maksimum weerstand',
  'Knob position (%)':'Knopposisie (%)', 'Capacitance (µF)':'Kapasitansie (µF)', 'Object distance (cm)':'Afstand na voorwerp (cm)', 'Unit':'Eenheid', 'Type a value from {0} Ω to {1} MΩ.':"Tik 'n waarde van {0} Ω tot {1} MΩ.",
  '⟳ Rotate':'⟳ Draai', '⇋ Flip':'⇋ Keer om', 'Copy':'Kopieer', 'Keyboard shortcut: R':'Sleutelbordkortpad: R', 'Keyboard shortcut: M':'Sleutelbordkortpad: M', 'Make another one like this (Ctrl+D)':'Maak nog een soos hierdie (Ctrl+D)',
  'Wire':'Draad', 'Wire colour':'Draadkleur', 'Delete wire':'Vee draad uit', 'Delete part':'Vee komponent uit', 'Delete':'Vee uit',
  'Black':'Swart', 'Yellow':'Geel', 'White':'Wit', 'Orange':'Oranje', 'Purple':'Pers', 'Grey':'Grys', 'Brown':'Bruin',

  'Switch is ON (closed) — turn it off':'Skakelaar is AAN (toe). Skakel dit af', 'Switch is OFF (open) — turn it on':'Skakelaar is AF (oop). Skakel dit aan', 'Open the code':'Maak die kode oop',
  "Digital/analog pins act as OUTPUT or INPUT according to your code's":'Digitale en analoogpenne werk as OUTPUT of INPUT volgens die oproepe van', 'calls. Wire {0}V/GND to power your parts.':'in jou kode. Verbind {0} V en GND om jou komponente krag te gee.',
  'Wire in parallel across two points to read voltage — it does not affect the circuit.':'Verbind in parallel oor twee punte om spanning te lees. Dit beïnvloed nie die stroombaan nie.', 'Wire in series (break the circuit and insert it) to read current.':'Verbind in serie (breek die stroombaan en sit dit in) om stroom te lees.',
  'Top − rail':'Boonste −-strook', 'Top + rail':'Boonste +-strook', 'Bottom − rail':'Onderste −-strook', 'Bottom + rail':'Onderste +-strook',

  // ── warnings on the board
  '<b>The temperature sensor is wired the wrong way round.</b> A real one gets very hot and breaks. Swap its {0}V and GND legs.':"<b>Die temperatuursensor is verkeerd om bedraad.</b> 'n Regte een word baie warm en breek. Ruil sy {0} V- en GND-bene om.",
  '<b>The soil sensor is wired the wrong way round.</b> Swap its VCC and GND legs.':'<b>Die grondsensor is verkeerd om bedraad.</b> Ruil sy VCC- en GND-bene om.',
  '<b>COM of the {0}-segment display is on the + side.</b> This is a common cathode display, so its COM leg goes to GND. Or click the display and choose common anode.':"<b>COM van die {0}-segmentvertoon is aan die +-kant.</b> Hierdie vertoon het 'n gemeenskaplike katode, so sy COM-been gaan na GND. Of klik op die vertoon en kies gemeenskaplike anode.",
  '<b>The motor driver is wired the wrong way round.</b> A real chip would be damaged. Its supply legs ({0} and {1}) go to + and its GND legs to −.':"<b>Die motordrywer is verkeerd om bedraad.</b> 'n Regte skyfie sou beskadig word. Sy toevoerbene ({0} en {1}) gaan na + en sy GND-bene na −.",
  '<b>The motor driver and the microcontroller do not share GND.</b> Join a GND leg of the chip to GND of the microcontroller, or the chip cannot read its signals.':"<b>Die motordrywer en die mikrobeheerder deel nie GND nie.</b> Verbind 'n GND-been van die skyfie met GND van die mikrobeheerder, anders kan die skyfie nie die seine lees nie.",
  '<b>The motor driver has no chip supply.</b> Wire leg {0} to {1}V and a GND leg to GND.':"<b>Die motordrywer het nie 'n skyfietoevoer nie.</b> Verbind been {0} met {1} V en 'n GND-been met GND.",
  '<b>The motor driver has no motor supply.</b> Wire leg {0} to the + of a battery, and the − of the battery to GND.':"<b>Die motordrywer het nie 'n motortoevoer nie.</b> Verbind been {0} met die + van 'n battery, en die − van die battery met GND.",
  '<b>The motor driver is overloaded.</b> An L{0}D can give {1} mA to each motor. Check for a wire that joins two outputs, or an output joined to a supply.':"<b>Die motordrywer is oorlaai.</b> 'n L{0}D kan {1} mA aan elke motor gee. Kyk vir 'n draad wat twee afvoere verbind, of 'n afvoer wat met 'n toevoer verbind is.",
  '<b>The LCD is wired the wrong way round.</b> A real one would be damaged. Swap its VCC and GND legs.':"<b>Die LCD is verkeerd om bedraad.</b> 'n Regte een sou beskadig word. Ruil sy VCC- en GND-bene om.",
  '<b>The LCD gets too much voltage.</b> It needs {0} V, so a real one would be damaged.':"<b>Die LCD kry te veel spanning.</b> Dit het {0} V nodig, so 'n regte een sou beskadig word.",
  '<b>The servo has no power.</b> Wire its + leg to {0}V and its − leg to GND. The signal wire only tells it where to turn.':'<b>Die servo het nie krag nie.</b> Verbind sy +-been met {0} V en sy −-been met GND. Die seindraad sê net waarheen dit moet draai.',
  "<b>The microcontroller's {0}V pin is wired straight to GND.</b> That is a short circuit; remove that wire.":"<b>Die mikrobeheerder se {0} V-pen is reguit met GND verbind.</b> Dit is 'n kortsluiting; verwyder daardie draad.",
  "<b>Short circuit on the microcontroller's {0}V pin:</b> {1} A. Check for a wire joining {2}V straight to GND.":"<b>Kortsluiting op die mikrobeheerder se {0} V-pen:</b> {1} A. Kyk vir 'n draad wat {2} V reguit met GND verbind.",
  '<b>Your code writes to an LCD, but there is none on the board.</b> You will find the LCD screen under Outputs.':"<b>Jou kode skryf na 'n LCD, maar daar is nie een op die bord nie.</b> Jy kry die LCD-skerm onder Afvoer.",
  '<b>The LCD does not answer.</b> The address of this screen is {0}x{1}, so use <code>LiquidCrystal_I{2}C lcd({3}x{4}, {5}, {6});</code>':'<b>Die LCD antwoord nie.</b> Die adres van hierdie skerm is {0}x{1}, so gebruik <code>LiquidCrystal_I{2}C lcd({3}x{4}, {5}, {6});</code>',
  '<b>The LCD has not been started.</b> Put <code>lcd.init();</code> and <code>lcd.backlight();</code> in setup().':'<b>Die LCD is nie begin nie.</b> Sit <code>lcd.init();</code> en <code>lcd.backlight();</code> in setup().',
  '<b>The LCD has no power.</b> Wire VCC to {0}V and GND to GND.':'<b>Die LCD het nie krag nie.</b> Verbind VCC met {0} V en GND met GND.',
  '<b>SDA and SCL of the LCD are swapped.</b> SDA goes to A{0} and SCL goes to A{1}.':'<b>SDA en SCL van die LCD is omgeruil.</b> SDA gaan na A{0} en SCL gaan na A{1}.',
  '<b>The LCD gets no text.</b> Wire SDA to A{0} and SCL to A{1}.':'<b>Die LCD kry geen teks nie.</b> Verbind SDA met A{0} en SCL met A{1}.',
  '<b>The LCD cannot show a typed °.</b> Use <code>lcd.print((char){0});</code>, the screen’s own number for it.':"<b>Die LCD kan nie 'n getikte ° wys nie.</b> Gebruik <code>lcd.print((char){0});</code>, die skerm se eie nommer daarvoor.",
  '<b>The LCD can only show plain letters, digits and common signs.</b> Other characters come out wrong on a real screen too.':"<b>Die LCD kan net gewone letters, syfers en algemene tekens wys.</b> Ander karakters kom ook op 'n regte skerm verkeerd uit.",
  '<b>Pins {0} and {1} cannot fade while a servo is used.</b> The servo needs their timer, as on a real Uno. Use pin {2}, {3}, {4} or {5} for the fading part.':"<b>Penne {0} en {1} kan nie verdof terwyl 'n servo gebruik word nie.</b> Die servo het hulle tydhouer nodig, soos op 'n regte Uno. Gebruik pen {2}, {3}, {4} of {5} vir die komponent wat verdof.",
  '<b>The distance sensor has no power.</b> Wire VCC to {0}V and GND to GND.':'<b>Die afstandsensor het nie krag nie.</b> Verbind VCC met {0} V en GND met GND.',
  '<b>The distance sensor gets no signal on TRIG.</b> Check which pin the TRIG leg is wired to.':'<b>Die afstandsensor kry geen sein op TRIG nie.</b> Kyk met watter pen die TRIG-been verbind is.',

  // ── code panel and questions
  'Place a Microcontroller on the board first.':"Plaas eers 'n Mikrobeheerder op die bord.", 'Press Run first, then send your text.':'Druk eers Begin, en stuur dan jou teks.',
  'The block editor could not load. Check your internet connection and try again.':'Die blokredigeerder kon nie laai nie. Kyk of jou internet werk en probeer weer.',
  "Load this example? It will replace what's currently on the board.":'Laai hierdie voorbeeld? Dit vervang wat nou op die bord is.', "Load the finished circuit for this tutorial? It will replace what's currently on the board.":'Laai die voltooide stroombaan vir hierdie tutoriaal? Dit vervang wat nou op die bord is.', 'Could not read that file.':'Kon nie daardie lêer lees nie.',

  // ── block editor
  'Output':'Afvoer', 'Control':'Beheer', 'Input':'Toevoer', 'Math':'Wiskunde', 'Notation':'Notas', 'Variables':'Veranderlikes', 'Create variable…':'Skep veranderlike…', 'else':'anders',
  'with':'met', 'without':'sonder', '{0} (top)':'{0} (bo)', '{0} (bottom)':'{0} (onder)', 'on':'aan', 'off':'af', 'secs':'sek', 'milliseconds':'millisekondes', 'while':'terwyl', 'until':'totdat', 'up':'op', 'down':'af', 'cm':'cm', 'inches':'duim', 'forward':'vorentoe', 'backward':'agtertoe', 'COM to −':'COM na −', 'COM to +':'COM na +', 'and':'en', 'or':'of', 'orange':'oranje', 'cyan':'siaan', 'purple':'pers', 'magenta':'magenta',
  'describe your code here':'beskryf jou kode hier', 'helpful single-line comment here':'nuttige kommentaar van een reël hier',
  'Name of the new variable':'Naam van die nuwe veranderlike', 'Cancel':'Kanselleer', 'OK':'OK', 'Yes':'Ja', 'Use only letters, digits and _ in a name, and start with a letter. No spaces.':"Gebruik net letters, syfers en _ in 'n naam, en begin met 'n letter. Geen spasies nie.",
};

// texts with a name or a word inside them
const colours = { red:'rooi', green:'groen', yellow:'geel', blue:'blou', white:'wit' };
const inside = s => t(s);
const small = s => { const v = inside(s); return /^(LED|LDR|RGB|NPN|AA|LCD|GS|LiPo|\d)/.test(v) ? v : v.charAt(0).toLowerCase()+v.slice(1); };
const RULES = [
  [/^(Tap|Click) the board to place the (.+?)\.( Esc cancels\.)?$/, (m, c, p, e) => `${c==='Tap'?'Tik':'Klik'} op die bord om die ${small(p)} te plaas.${e?' Esc kanselleer.':''}`],
  [/^From (.+?)\. ((?:Tap|Click) another leg or hole.+)$/, (m, a, rest) => `Vanaf ${inside(a)}. ${inside(rest)}`],
  [/^Click, then click the board to place a (.+)$/, (m, p) => `Klik, en klik dan op die bord om 'n ${small(p)} te plaas`],
  [/^hole ([a-j]\d+)$/, (m, h) => 'gaatjie '+h],
  [/^([^:]+): (.+)$/, (m, a, b) => look(a)!=null && look(b)!=null ? `${look(a)}: ${look(b)}` : null],
  [/^(\w+) \((\d)\)$/, (m, a, n) => look(a)!=null ? `${look(a)} (${n})` : null],
  [/^No part matches “(.*)”\.$/, (m, q) => `Geen komponent pas by “${q}” nie.`],
  [/^<b>The 7-segment display burnt out\.<\/b> About ([\d.]+ m?A) /, (m, a) => `<b>Die 7-segmentvertoon het uitgebrand.</b> Omtrent ${a.replace('.', ',')} het deur een segment gevloei; 'n regte LED kan omtrent 20 mA hanteer. Sit 'n resistor in serie met elke segmentbeen (220 Ω tot 470 Ω). Sodra jy die stroombaan verander, word 'n nuwe LED ingesit.`],
  [/^<b>The (?:(\w+) LED|RGB LED) burnt out\.<\/b> About ([\d.]+ m?A) went through it; a real LED is rated about 20 mA\. Put a resistor in series with (it|each colour leg) \(220 Ω to 470 Ω\)\. As soon as you change the circuit, a new LED is fitted\.$/,
    (m, c, a, w) => `<b>Die ${c ? (colours[c]||c)+' LED' : 'RGB-LED'} het uitgebrand.</b> Omtrent ${a.replace('.', ',')} het daardeur gevloei; 'n regte LED kan omtrent 20 mA hanteer. Sit 'n resistor in serie met ${w==='it' ? 'die LED' : 'elke kleurbeen'} (220 Ω tot 470 Ω). Sodra jy die stroombaan verander, word 'n nuwe LED ingesit.`],
  [/^<b>Short circuit!<\/b> ([\d.]+) A is flowing out of the (.+?), almost nothing in its way\./, (m, a, p) => `<b>Kortsluiting!</b> ${a.replace('.', ',')} A vloei uit die ${({'battery':'battery','AA cell':'AA-sel','AAA cell':'AAA-sel','9 V battery':'9 V-battery','coin cell':'muntsel','LiPo battery':'LiPo-battery'})[p]||p}, met amper niks in die pad nie. 'n Regte battery sou warm word en vinnig pap raak. Kyk vir 'n draad of toe skakelaar wat + reguit met − verbind.`],
  [/^<b>Pin (\w+) is overloaded:<\/b> (\d+) mA\./, (m, p, a) => `<b>Pen ${p} is oorlaai:</b> ${a} mA. 'n Regte mikrobeheerderpen kan hoogstens 40 mA gee en sou beskadig word. Sit 'n resistor (220 Ω of meer) in serie by.`],
  [/^<b>Pin (\w+) is wired straight to GND<\/b> while your code sets it HIGH\./, (m, p) => `<b>Pen ${p} is reguit met GND verbind</b> terwyl jou kode dit HIGH stel. Dit is 'n kortsluiting; 'n regte pen sou beskadig word.`],
  [/^<b>Pin (\w+) is busy with the LCD\.<\/b>/, (m, p) => `<b>Pen ${p} is besig met die LCD.</b> Op 'n regte Uno gebruik SDA en SCL penne A4 en A5. Gebruik A0 tot A3 vir ander komponente.`],
  [/^"(.+)" already means something in Arduino code\. Choose another name\.$/, (m, n) => `“${n}” beteken reeds iets in Arduino-kode. Kies 'n ander naam.`],
  [/^There is already a variable called "(.+)"\.$/, (m, n) => `Daar is reeds 'n veranderlike met die naam “${n}”.`],
  [/^Syntax error: (.*)$/s, (m, e) => 'Sintaksfout: '+e],
  [/^Runtime error: (.*)$/s, (m, e) => 'Fout tydens uitvoering: '+(e.startsWith('this LCD has four wires.') ? 'hierdie LCD het vier drade.'+e.slice(24).replace('Use ', 'Gebruik ').replace(' and ', ' en ') : e)],
];
function look(s){
  if (s in T) return T[s];
  const nums = [], key = s.replace(/\d+(?:\.\d+)?/g, n => '{'+(nums.push(n)-1)+'}');
  if (!nums.length || !(key in T)) return null;
  return T[key].replace(/\{(\d+)\}/g, (m, i) => nums[+i].replace('.', ','));
}
function t(s){
  if (!af || typeof s!=='string' || !/[A-Za-z]/.test(s)) return s;
  const v = look(s); if (v!=null) return v;
  for (const [re, f] of RULES){ const m = re.exec(s), r = m && f(...m); if (r!=null) return r; }
  missing.add(s); return s;
}
function dom(root){
  if (!af) return;
  document.documentElement.lang = 'af';
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode:n => n.parentElement.closest('script,style,textarea,code,pre,.ml-lang-toggle') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const all = []; while (walk.nextNode()) all.push(walk.currentNode);
  all.forEach(n => { const s = n.nodeValue.trim(); if (s) n.nodeValue = n.nodeValue.replace(s, () => t(s)); });
  root.querySelectorAll('[title],[aria-label],[placeholder]').forEach(e => ['title','aria-label','placeholder'].forEach(a => { const s = e.getAttribute(a); if (s && !e.closest('.ml-lang-toggle')) e.setAttribute(a, t(s)); }));
}

// ── blocks: what is on the block, and what it does
const BLOCKS = {
  ml_led:['stel ingeboude LED op %1', 'Die klein LED gemerk L op die bord, wat aan pen 13 verbind is.'],
  ml_dwrite:['stel pen %1 op %2', 'HIGH gee 5 V en LOW gee 0 V.'],
  ml_awrite:['stel pen ~ %1 op %2', "Verdof 'n LED of maak 'n motor stadiger, van 0 (af) tot 255 (heeltemal aan). Net die penne gemerk ~ kan dit doen."],
  ml_servo:['draai servo op pen %1 na %2 grade', "Draai 'n servomotor na 'n hoek van 0 tot 180 grade."],
  ml_servo_slow:['draai servo op pen %1 na %2 teen %3 ° per sek', "Draai 'n servomotor stadig, een graad op 'n slag. Die volgende blok wag totdat dit daar is."],
  ml_tone:['speel klank op pen %1 teen %2 Hz vir %3 sek', "'n Groter getal is 'n hoër noot: 262 Hz is middel-C. Die program gaan aan terwyl dit klink, so sit 'n wag-blok by."],
  ml_notone:['skakel klank af op pen %1', 'Stop die klank.'],
  ml_print:['druk na seriële monitor %1 %2 nuwe reël', "Wys teks of 'n getal in die seriële monitor onder die blokke."],
  ml_lcd_print:['druk na LCD %1', "Skryf teks of 'n getal op die LCD, van waar sy wyser is. 'n Ry hou 16 karakters. Verbind SDA met A4 en SCL met A5."],
  ml_lcd_at:['skuif LCD-wyser na kolom %1 ry %2', 'Kies waar die volgende teks begin. Die kolomme is 0 tot 15.'],
  ml_lcd_clear:['maak LCD skoon', 'Vee albei rye uit en skuif die wyser terug na links bo.'],
  ml_lcd_light:['skakel LCD-lig %1', 'Die lig agter die woorde.'],
  ml_rgb:['stel RGB-LED op penne %1 %2 %3 op %4', 'Die penne van die rooi, groen en blou bene, in daardie volgorde.'],
  ml_motor:['draai motor %1 teen spoed %2 met drywerpenne %3 %4 spoedpen %5', "Vir die komponent Motordrywer ('n L293D). Die spoed is 0 (stop) tot 255 (volspoed). Die spoedpen gaan na 'n Aktiveer-been."],
  ml_seg:['wys syfer %1 op 7-segmentpenne %2 %3', "Wys 0 tot 9. Verbind segmente a, b, c, d, e, f en g, in daardie volgorde, met die sewe penne. Enige ander getal maak die vertoon skoon."],
  ml_text:['%1', 'Enige woorde.'],
  ml_start:['by die begin', 'Loop een keer, wanneer die bord begin. Dit is setup() in Arduino-kode.'],
  ml_forever:['vir altyd', 'Loop oor en oor. Dit is loop() in Arduino-kode.'],
  ml_wait:['wag %1 %2', '1 sekonde is 1 000 millisekondes.'],
  ml_repeat:['herhaal %1 keer', 'Voer die blokke binne-in hierdie aantal keer uit.'],
  ml_while:['herhaal %1 %2', 'Terwyl: herhaal so lank as wat dit waar is. Totdat: herhaal tot die oomblik dat dit waar word.'],
  ml_if:['as %1 dan', 'Voer die blokke binne-in net uit as dit waar is.'],
  ml_ifelse:['as %1 dan', 'Voer die eerste blokke uit as dit waar is, en die ander as dit nie waar is nie.'],
  ml_count:['tel %1 met %2 vir %3 van %4 tot %5', 'Sit elke getal om die beurt in die veranderlike en voer die blokke binne-in uit.'],
  ml_dread:['lees digitale pen %1', 'Gee HIGH of LOW. Vergelyk dit met HIGH uit die Wiskunde-blokke.'],
  ml_aread:['lees analoogpen %1', 'Gee 0 (0 V) tot 1023 (5 V).'],
  ml_sread:['lees grade van servo op pen %1', 'Die hoek waarheen die servo laas gestuur is.'],
  ml_savail:['aantal seriële karakters beskikbaar', 'Hoeveel karakters jy gestuur het wat die program nog nie gelees het nie.'],
  ml_serread:['lees van serieel', 'Die kode van die volgende karakter: "0" is 48 en "A" is 65. Gee -1 as daar niks is om te lees nie.'],
  ml_dist:['lees afstandsensor, snellerpen %1 eggopen %2 in %3', "Die afstand na die naaste voorwerp voor 'n ultrasoniese sensor."],
  ml_temp:['lees temperatuursensor op pen %1 in %2', "Vir die komponent Temperatuursensor ('n TMP36). 'n Termistor het \"lees analoogpen\" nodig."],
  ml_soil:['lees grondsensor op pen %1 in %%', 'Vir die komponent Grondvogsensor: 0 is droë grond en 100 is baie nat grond.'],
  ml_pullup:['gebruik optrekweerstand op pen %1', "Sit dit in \"by die begin\" vir 'n knop tussen die pen en GND. Die pen lees dan HIGH, en LOW terwyl die knop ingedruk word."],
  ml_arith:['%1 %2 %3', "Op 'n Arduino laat die deling van twee heelgetalle die desimale weg: 7 ÷ 2 is 3."],
  ml_compare:['%1 %2 %3', 'Waar of nie waar nie.'],
  ml_random:['kies lukraak %1 tot %2', "'n Heelgetal van die eerste tot die tweede, albei ingesluit."],
  ml_logic:['%1 %2 %3', 'En: albei moet waar wees. Of: een is genoeg.'],
  ml_not:['nie %1', 'Verander waar na onwaar, en onwaar na waar.'],
  ml_fn:['%1 van %2', 'abs laat die minusteken weg. sqrt is die vierkantswortel. sin, cos en tan gebruik radiale.'],
  ml_map:['skaal %1 van %2 – %3 na %4 – %5', "Skaal 'n getal van een bereik na 'n ander (map in Arduino-kode). 'n Lesing is 0–1023, 'n ~-pen neem 0–255 en 'n servo 0–180."],
  ml_constrain:['beperk %1 tot %2 tot %3', "Hou 'n getal tussen die twee grense."],
  ml_level:['%1', "Wat 'n digitale pen lees: HIGH is 5 V en LOW is 0 V."],
  ml_title:['titelkommentaar %1', "'n Nota bo-aan die program. Dit doen niks wanneer die kode loop nie."],
  ml_comment:['kommentaar %1', "'n Nota tussen die blokke. Dit doen niks wanneer die kode loop nie."],
  ml_get:['%1', 'Die getal in hierdie veranderlike.'],
  ml_set:['stel %1 op %2', "Sit 'n heelgetal in die veranderlike."],
  ml_change:['verander %1 met %2', "Tel by die getal in die veranderlike by. Gebruik 'n negatiewe getal om af te tel."],
};
// the menus of Blockly itself
const MENUS = { DUPLICATE_BLOCK:'Dupliseer', DELETE_BLOCK:'Vee blok uit', DELETE_X_BLOCKS:'Vee %1 blokke uit', DELETE_ALL_BLOCKS:'Vee al %1 blokke uit?', ADD_COMMENT:'Voeg kommentaar by', REMOVE_COMMENT:'Verwyder kommentaar', COLLAPSE_BLOCK:'Vou blok toe', EXPAND_BLOCK:'Vou blok oop',
  COLLAPSE_ALL:'Vou blokke toe', EXPAND_ALL:'Vou blokke oop', DISABLE_BLOCK:'Skakel blok af', ENABLE_BLOCK:'Skakel blok aan', EXTERNAL_INPUTS:'Toevoere buite', INLINE_INPUTS:'Toevoere in lyn', HELP:'Hulp', UNDO:'Ontdoen', REDO:'Herdoen', CLEAN_UP:'Rangskik blokke',
  RENAME_VARIABLE:'Hernoem veranderlike…', RENAME_VARIABLE_TITLE:"Hernoem alle '%1'-veranderlikes na:", DELETE_VARIABLE:"Vee die veranderlike '%1' uit", DELETE_VARIABLE_CONFIRMATION:"Vee %1 gebruike van die veranderlike '%2' uit?", VARIABLE_ALREADY_EXISTS:"Daar is reeds 'n veranderlike met die naam '%1'." };

// ── tutorials
const TUTORIALS = {
  addingLight:{ title:'Voeg lig by', desc:"Bou jou heel eerste stroombaan met 'n battery, skakelaar, resistor en LED, sonder enige kode.", steps:[
    ["Plaas 'n battery", "Klik op <b>Battery</b> in die lys komponente, en klik dan enige plek op die bord om dit neer te sit. 'n Klein boks met die instellings gaan oop: kyk dat die spanning <b>6 V</b> is."],
    ["Voeg 'n skakelaar by", "Klik op <b>Skakelaar</b> in die lys komponente, en klik dan net regs van die battery om dit te plaas. Hiermee kan jy die stroombaan aan- en afskakel."],
    ["Voeg 'n resistor by", "Klik op <b>Resistor</b>, en plaas dit ná die skakelaar. 'n LED kan net 'n klein stroom hanteer. Sonder 'n resistor in die pad vloei daar te veel stroom en brand dit dadelik uit. Los dit op die verstekwaarde <b>220 Ω</b>."],
    ["Voeg 'n LED by", "Klik op <b>LED</b>, en plaas dit ná die resistor. 'n LED het twee bene. Die gebuigde een is <b>A</b> (die anode, +), waar die stroom invloei. Die reguit een is <b>K</b> (die katode, −), waar dit uitvloei. Stroom vloei net in een rigting deur 'n LED. Wys na 'n been om sy naam te sien."],
    ['Verbind alles met drade', "Klik op die punt van een been, en dan op die punt van 'n ander, om 'n draad tussen hulle te trek:<ul><li>Battery <b>+</b> → Skakelaar (enige been)</li><li>Skakelaar (ander been) → Resistor <b>a</b></li><li>Resistor <b>b</b> → LED <b>A</b></li><li>LED <b>K</b> → Battery <b>−</b></li></ul>Klik tussenin op 'n leë plek op die bord as jy 'n draad om 'n ander komponent wil buig."],
    ['Maak die skakelaar toe en begin', "Klik op die skakelaar op die bord sodat dit <b>AAN</b> (groen) wys, en druk dan die groen <b>Begin</b>-knoppie bo. Die LED behoort te brand! Klik weer op die skakelaar terwyl dit loop om die lig aan en af te skakel."],
  ]},
  multimeter:{ title:"Toets 'n stroombaan met 'n multimeter", desc:"Leer waar om 'n voltmeter en 'n ammeter te plaas, en wat elkeen vir jou sê.", steps:[
    ["Bou 'n basiese stroombaan", "Plaas 'n <b>Battery</b> (6 V), 'n <b>Skakelaar</b> (toe), 'n <b>Resistor</b> (220 Ω) en 'n <b>LED</b>, en verbind hulle in 'n lus net soos in die tutoriaal “Voeg lig by”: Battery+ → Skakelaar → Resistor → LED(A) → LED(K) → Battery−."],
    ['Meet die spanning oor die LED', "Plaas 'n <b>Voltmeter</b>. Verbind een van sy penne met die LED se <b>A</b>-been en die ander met die LED se <b>K</b>-been. 'n Voltmeter word altyd <b>in parallel</b> (langs) die komponent verbind wat jy meet, en breek nooit die stroombaan nie."],
    ['Lees die spanning', "Druk <b>Begin</b>. Die voltmeter behoort naby <b>1,8 V</b> te gaan staan. Dit is die rooi LED se voorwaartse spanning, die vaste spanning wat altyd daaroor val as dit brand, watter resistor jy ook al gebruik."],
    ['Meet die stroom deur die stroombaan', "Stop die simulasie. Plaas 'n <b>Ammeter</b>. Anders as 'n voltmeter word 'n ammeter <b>in serie</b> verbind: die stroom moet self daardeur vloei. Vee die draad tussen die Resistor en die LED uit, en verbind dan: Resistor <b>b</b> → Ammeter <b>+</b>, Ammeter <b>−</b> → LED <b>A</b>."],
    ['Lees die stroom', "Druk weer <b>Begin</b>. Die ammeter wys hoeveel milliampère in die lus vloei. Klik op die Resistor en verander sy waarde. Begin weer en kyk hoe die ammeter ook verander, terwyl die voltmeter skaars beweeg. Dit is die resistor wat die stroom beheer (“beperk”) terwyl die LED se eie spanning vas bly."],
  ]},
  blinky:{ title:"Flikker: laat 'n LED met kode flits", desc:"Jou eerste program: beheer 'n LED met die mikrobeheerder in plaas daarvan om dit net aan 'n battery te verbind.", steps:[
    ["Plaas 'n mikrobeheerder", "Klik op <b>Mikrobeheerder</b> in die lys komponente en sit dit op die bord neer. Dit is jou programmeerbare bord. Dit het digitale penne <b>D0–D13</b>, analoogpenne <b>A0–A5</b>, en kragpenne <b>5V</b> en <b>GND</b>."],
    ["Voeg 'n resistor en LED by", "Plaas 'n <b>Resistor</b> (220 Ω) en 'n <b>LED</b> naby die mikrobeheerder."],
    ['Verbind dit', "Verbind: Mikrobeheerder <b>D13</b> → Resistor <b>a</b>; Resistor <b>b</b> → LED <b>A</b>; LED <b>K</b> → Mikrobeheerder <b>GND</b>."],
    ['Kyk na die kode', "Daar is reeds 'n flitsprogram in die kodepaneel. As dit nie oop is nie, druk <b>Kode</b> bo:{PRE}<code>pinMode(13, OUTPUT)</code> sê vir pen 13 om 'n afvoer te wees. <code>digitalWrite</code> skakel dit aan (HIGH) of af (LOW), en <code>delay(500)</code> wag elke keer 500 millisekondes."],
    ['Begin dit', "Druk <b>Begin</b> bo. Dit gee krag aan die bord en begin jou kode. Kyk hoe die LED elke halfsekonde aan- en afgaan."],
    ['Uitdaging', "Verander albei <code>delay(500)</code>-reëls na <code>delay(100)</code> en druk <b>Voer kode uit</b> onder die kodeblokkie om die nuwe weergawe te gebruik. Die LED behoort merkbaar vinniger te flits. Jy beheer nou die tyd heeltemal met kode."],
  ]},
  pushButton:{ title:"LED wat met 'n drukknop beheer word", desc:"Lees 'n knop met kode en beheer 'n LED daarmee: jou eerste digitale toevoer.", steps:[
    ['Plaas die komponente', "Plaas 'n <b>Mikrobeheerder</b>, 'n <b>Drukknop</b>, 'n <b>Resistor</b> (220 Ω of 470 Ω) en 'n <b>LED</b>."],
    ['Verbind die knop', "Verbind een been van die knop met <b>D2</b>, en die ander been met <b>GND</b>."],
    ['Verbind die LED', "Verbind: <b>D13</b> → Resistor <b>a</b>; Resistor <b>b</b> → LED <b>A</b>; LED <b>K</b> → <b>GND</b>."],
    ['Vervang die kode', "Maak die kodeblokkie leeg en plak hierdie in:{PRE}<code>INPUT_PULLUP</code> laat pen 2 normaalweg HIGH lees, en trek dit net LOW wanneer die knop dit reguit met GND verbind. Daarom kyk die kode of <code>pressed == 0</code> is: dit beteken “die knop word ingedruk”."],
    ['Begin en druk die knop', "Druk <b>Begin</b>. Klik en hou die drukknop op die bord. Die LED behoort te brand terwyl jy dit inhou, en af te gaan sodra jy dit los."],
  ]},
  ldrNightLight:{ title:"Naglig met 'n LDR", desc:"Gebruik 'n ligsensor en analogRead() om 'n LED te maak wat self in die donker aanskakel.", steps:[
    ["Bou 'n spanningsverdeler wat lig voel", "Plaas 'n <b>Mikrobeheerder</b>, 'n <b>LDR</b> (ligsensor) en 'n <b>Resistor</b> (10 kΩ). Verbind: Mikrobeheerder <b>5V</b> → LDR <b>a</b>; LDR <b>b</b> → Resistor <b>a</b> <i>en ook</i> → Mikrobeheerder <b>A0</b>; Resistor <b>b</b> → <b>GND</b>. Hierdie “spanningsverdeler” gee 'n spanning by A0 wat verander met hoeveel lig op die LDR val."],
    ['Voeg die LED by', "Plaas nog 'n <b>Resistor</b> (470 Ω) en 'n <b>LED</b>. Verbind: <b>D13</b> → Resistor <b>a</b>; Resistor <b>b</b> → LED <b>A</b>; LED <b>K</b> → <b>GND</b>."],
    ['Skryf die kode', "{PRE}<code>analogRead(0)</code> lees A0 as 'n getal van 0 (0 V) tot 1023 (5 V). 'n Lae getal beteken die verdeler se spanning het gedaal. Dit gebeur wanneer die LDR se weerstand styg, dus wanneer dit donker is."],
    ['Toets dit', "Druk <b>Begin</b>. Klik op die LDR op die bord en sleep sy <b>Ligvlak</b>-skuifbalk af na 0% om donker na te boots. Die LED behoort self aan te skakel. Skuif dit weer op en die LED gaan weer af."],
  ]},
  rgbMixing:{ title:'Meng RGB-kleure', desc:"Beheer die drie kanale van 'n RGB-LED apart en meng kleure met analogWrite().", steps:[
    ['Plaas die komponente', "Plaas 'n <b>Mikrobeheerder</b>, 'n <b>RGB-LED</b>, en drie aparte <b>Resistors</b> (220 Ω elk), een vir elke kleurkanaal. 'n RGB-LED het op elke kanaal sy eie resistor nodig, net soos 'n gewone LED een nodig het."],
    ['Verbind elke kanaal', "Verbind: <b>D9</b> → Resistor1 <b>a</b> → Resistor1 <b>b</b> → RGB-LED <b>R</b>; <b>D6</b> → Resistor2 → RGB-LED <b>G</b>; <b>D3</b> → Resistor3 → RGB-LED <b>B</b>. Verbind dan RGB-LED <b>−</b> (die gedeelde been) → Mikrobeheerder <b>GND</b>."],
    ['Skryf die kode', "{PRE}Net sekere penne kan dit doen (op 'n regte bord met ~ gemerk: D3, D5, D6, D9, D10, D11). <code>analogWrite(pin, value)</code> neem 'n waarde van 0–255 en gee 'n spanning in verhouding daarmee. Dit is goeie praktyk om eers <code>pinMode(pin, OUTPUT)</code> te gebruik, net soos by digitalWrite."],
    ['Begin dit', "Druk <b>Begin</b>. Kyk hoe die RGB-LED deur rooi, groen, blou en dan 'n gemengde magenta gaan. By die laaste een brand rooi en blou tegelyk."],
  ]},
  servoSweep:{ title:'Servo wat swaai', desc:"Draai 'n servomotor met kode na verskillende hoeke deur die Servo-biblioteek te gebruik.", steps:[
    ['Plaas die komponente', "Plaas 'n <b>Mikrobeheerder</b> en 'n <b>Servomotor</b>."],
    ['Verbind dit', "Verbind: Mikrobeheerder <b>5V</b> → Servo <b>+</b>; <b>GND</b> → Servo <b>−</b>; <b>D9</b> → Servo <b>S</b>."],
    ['Skryf die kode', "{PRE}Die <b>Servo-biblioteek</b> stuur die kort pulse wat 'n servo verstaan. <code>attach(9)</code> sê aan watter pen die seindraad is, en <code>write()</code> neem 'n hoek in grade: 0 is die een kant, 180 is die ander, en 90 is die middel."],
    ['Begin dit', "Druk <b>Begin</b>. Kyk hoe die servo se arm elke 600 millisekondes tussen sy drie posisies swaai."],
  ]},
  dimmerBlocks:{ title:'Dowwerknop (blokke)', desc:"Lees 'n potensiometer in 'n veranderlike in, skaal dit, en verdof 'n LED daarmee. Alles met blokkodering.", steps:[
    ['Verbind die knop', "Plaas 'n <b>Mikrobeheerder</b> en 'n <b>Potensiometer</b>. Verbind: <b>GND</b> → potensiometer <b>a</b>; potensiometer <b>w</b> (die middelste been) → <b>A0</b>; potensiometer <b>b</b> → <b>5V</b>. As jy nou die knop draai, verander die spanning by A0 van 0 V tot 5 V."],
    ['Verbind die LED', "Plaas 'n <b>Resistor</b> (470 Ω) en 'n <b>LED</b>. Verbind: <b>D9</b> → Resistor <b>a</b>; Resistor <b>b</b> → LED <b>A</b>; LED <b>K</b> → <b>GND</b>. D9 is een van die penne wat 'n LED kan verdof."],
    ['Maak twee veranderlikes', "Druk <b>Kode</b> as die kodepaneel toe is, en dan <b>Blokke</b>. Kies <b>Veranderlikes</b> en druk twee keer <b>Skep veranderlike…</b>: noem hulle <code>lesing</code> en <code>helderheid</code>. 'n Veranderlike is 'n boks met 'n naam wat 'n getal hou sodat jy dit later weer kan gebruik. Sleep die blokke wat binne <b>vir altyd</b> is na die asblik."],
    ['Lees die knop', "Sleep <b>stel … op 0</b> van Veranderlikes na <b>vir altyd</b> en kies <code>lesing</code>. Sleep uit <b>Toevoer</b> die blok <b>lees analoogpen A0</b> op die 0. Die antwoord is 'n getal van 0 tot 1023."],
    ['Skaal die lesing', "'n Pen wat verdof, neem net 0 tot 255, so 1023 is heeltemal te groot. Voeg <b>stel <code>helderheid</code> op</b> by. Sit uit <b>Wiskunde</b> die blok <b>skaal</b> in sy gaping, en sit <code>lesing</code> in die eerste gaping: skaal <code>lesing</code> van 0 – 1023 na 0 – 255."],
    ['Stel die helderheid', "Voeg uit <b>Afvoer</b> die blok <b>stel pen ~ 9 op</b> by en sit <code>helderheid</code> in die gaping. Voeg dan <b>druk na seriële monitor</b> by met <code>helderheid</code> in sy gaping, en uit <b>Beheer</b> 'n <b>wag</b> van 100 millisekondes."],
    ['Probeer dit', "Druk <b>Begin</b>. Klik op die potensiometer en skuif sy <b>Knopposisie</b>-skuifbalk. Die LED verdof en die seriële monitor wys die getal. Klik dan op <b>Teks</b> om dieselfde program as Arduino-kode te sien."],
  ]},
  servoKnobBlocks:{ title:"Servo volg 'n knop (blokke)", desc:"Draai 'n potensiometer en 'n servomotor boots dit na, met veranderlikes en skaling in blokkodering.", steps:[
    ['Verbind die knop', "Plaas 'n <b>Mikrobeheerder</b> en 'n <b>Potensiometer</b>. Verbind: <b>GND</b> → potensiometer <b>a</b>; potensiometer <b>w</b> → <b>A0</b>; potensiometer <b>b</b> → <b>5V</b>."],
    ['Verbind die servo', "Plaas 'n <b>Servomotor</b>. Verbind: <b>5V</b> → Servo <b>+</b>; <b>GND</b> → Servo <b>−</b>; <b>D9</b> → Servo <b>S</b>. Die eerste twee gee dit krag. Die S-draad sê na watter hoek dit moet draai."],
    ['Lees en skaal', "Maak <b>Blokke</b> oop en sleep die blokke binne <b>vir altyd</b> na die asblik. Skep onder <b>Veranderlikes</b> die veranderlikes <code>lesing</code> en <code>hoek</code>. Stel in “vir altyd” <code>lesing</code> op <b>lees analoogpen A0</b> (Toevoer). Stel dan <code>hoek</code> op <b>skaal</b> (Wiskunde): <code>lesing</code> van 0 – 1023 na <b>0 – 180</b>. 'n Servo draai deur 180 grade."],
    ['Draai die servo', "Voeg uit <b>Afvoer</b> die blok <b>draai servo op pen 9</b> by en sit <code>hoek</code> in die gaping. Voeg 'n <b>wag</b> van 20 millisekondes by sodat die servo tyd het om te beweeg."],
    ['Probeer dit', "Druk <b>Begin</b>, klik op die potensiometer en skuif sy <b>Knopposisie</b>-skuifbalk. By 0% is die servo by 0°, by 50% is dit naby 90°, en by 100% is dit by 180°. Ekstra: gebruik <b>draai servo … ° per sek</b> in 'n nuwe program om dit stadig van kant tot kant te laat swaai."],
  ]},
  lcdDistanceBlocks:{ title:"Afstand op 'n LCD (blokke)", desc:"Wys 'n afstandsensor se lesing op 'n LCD-skerm, sodat die projek sonder 'n rekenaar werk.", steps:[
    ['Verbind die skerm', "Plaas 'n <b>Mikrobeheerder</b> en 'n <b>LCD-skerm</b>. Verbind: LCD <b>GND</b> → <b>GND</b>; LCD <b>VCC</b> → <b>5V</b>; LCD <b>SDA</b> → <b>A4</b>; LCD <b>SCL</b> → <b>A5</b>. Die eerste twee gee dit krag. Die teks beweeg langs SDA, en SCL hou die twee komponente in pas. Op 'n Uno is dit altyd A4 en A5."],
    ['Verbind die sensor', "Plaas 'n <b>Afstandsensor</b>. Verbind: <b>VCC</b> → <b>5V</b>; <b>TRIG</b> → <b>D7</b>; <b>ECHO</b> → <b>D8</b>; <b>GND</b> → die <b>GND</b> bo-aan die bord."],
    ['Skryf die opskrif', "Maak <b>Blokke</b> oop en sleep die blokke binne <b>vir altyd</b> na die asblik. Sleep uit <b>Afvoer</b> die blok <b>druk na LCD</b> in <b>by die begin</b> in en tik <code>Afstand:</code> daarin. Die opskrif verander nooit, so dit hoef net een keer gedruk te word."],
    ['Lees die afstand', "Skep onder <b>Veranderlikes</b> die veranderlike <code>afstand</code>. Stel in “vir altyd” <code>afstand</code> op <b>lees afstandsensor</b> (Toevoer), met snellerpen 7 en eggopen 8, in cm."],
    ['Wys dit op die onderste ry', "Voeg <b>skuif LCD-wyser na</b> kolom 0, ry 1 (onder) by. Sonder hierdie blok word elke nuwe lesing ná die vorige een geskryf. Voeg dan <b>druk na LCD</b> by met <code>afstand</code> in sy gaping."],
    ['Voeg die eenheid by', "Voeg nog 'n <b>druk na LCD</b> by en tik 'n spasie, <code>cm</code> en dan nog drie spasies. 'n LCD hou die ou letters totdat iets oor hulle geskryf word. Die spasies vee uit wat oorbly wanneer die getal korter word, byvoorbeeld van 100 na 99. Eindig met 'n <b>wag</b> van 200 millisekondes."],
    ['Probeer dit', "Druk <b>Begin</b>. Klik op die afstandsensor en skuif sy <b>Afstand na voorwerp</b>-skuifbalk: die getal op die skerm volg. Klik dan op <b>Teks</b> om die program as Arduino-kode te sien. Om dit op 'n regte Uno te gebruik, installeer eers die biblioteek <b>LiquidCrystal I2C</b> in die Arduino IDE."],
  ]},
  motorDriverBlocks:{ title:"Vorentoe en agtertoe met 'n motordrywer (blokke)", desc:"Laat 'n motor na albei kante en teen verskillende spoede draai met 'n L293D-skyfie en sy eie battery.", steps:[
    ["Hoekom 'n drywer?", "'n Motor het meer stroom nodig as wat 'n pen van die mikrobeheerder kan gee, en 'n pen kan nie die stroom omkeer nie. Die <b>Motordrywer</b> ('n L293D) doen albei. Binne-in is 'n <b>H-brug</b>: vier skakelaars wat die battery se stroom in die een of die ander rigting deur die motor stuur."],
    ['Plaas die komponente', "Plaas 'n <b>Mikrobeheerder</b>, 'n <b>Motordrywer</b>, 'n <b>GS-motor</b> en 'n <b>Battery</b>, en stel die battery op <b>9 V</b>. Wys na 'n been van die skyfie om sy nommer en naam te sien."],
    ['Gee die skyfie krag', "Verbind been <b>16 (5V)</b> → <b>5V</b>. Dit laat die skyfie self werk. Verbind been <b>8 (VM)</b> → battery <b>+</b>. Dit laat die motor werk. Verbind dan battery <b>−</b> → 'n <b>GND</b>-been, en nog 'n <b>GND</b>-been → <b>GND</b> van die mikrobeheerder. Al die GND's moet verbind wees, anders kan die skyfie nie sy seine lees nie."],
    ['Verbind die seine en die motor', "Verbind: <b>D9</b> → <b>EN1</b>; <b>D8</b> → <b>IN1</b>; <b>D7</b> → <b>IN2</b>. Dan <b>OUT1</b> → motor <b>+</b> en <b>OUT2</b> → motor <b>−</b>. As IN1 HIGH is en IN2 LOW, draai die motor vorentoe. Ruil hulle om en dit draai agtertoe. EN1 stel die spoed."],
    ['Skryf die program', "Maak <b>Blokke</b> oop en sleep die blokke binne <b>vir altyd</b> na die asblik. Voeg uit <b>Afvoer</b> die blok <b>draai motor vorentoe teen spoed</b> 255 by, met drywerpenne 8 en 7 en spoedpen 9. Voeg <b>wag</b> 2 sek by. Kopieer albei blokke en kies <b>agtertoe</b> teen spoed 120."],
    ['Probeer dit', "Druk <b>Begin</b>. Die motor draai vinnig na die een kant en dan stadiger na die ander kant. Klik op <b>Teks</b> om te sien dat elke blok twee <code>digitalWrite</code>-reëls vir die rigting en een <code>analogWrite</code> vir die spoed is. Die skyfie gebruik self omtrent 2,6 V, so 'n 9 V-battery gee die motor omtrent 6 V."],
  ]},
  countdownBlocks:{ title:"Tel af op 'n 7-segmentvertoon (blokke)", desc:'Tel af van 9 tot 0 op die soort vertoon wat jy in horlosies, hysbakke en telborde kry.', steps:[
    ['Hoe dit werk', "'n <b>7-segmentvertoon</b> is sewe klein staafvormige LED's, met die name <b>a</b> tot <b>g</b>, en 'n punt. Al hulle −-kante is binne-in met die <b>COM</b>-been verbind. Om 'n syfer te wys, skakel jy die regte stafies aan: b en c maak 'n 1, en al sewe maak 'n 8."],
    ['Verbind die segmente', "Plaas 'n <b>Mikrobeheerder</b> en 'n <b>7-segment</b>-vertoon. Verbind <b>D2</b> → <b>a</b>; <b>D3</b> → <b>b</b>; <b>D4</b> → <b>c</b>; <b>D5</b> → <b>d</b>; <b>D6</b> → <b>e</b>; <b>D7</b> → <b>f</b>; <b>D8</b> → <b>g</b>. Die volgorde is belangrik: die blok verwag a tot g op sewe penne ná mekaar."],
    ["Voeg 'n resistor by", "Plaas 'n <b>Resistor</b> van <b>220 Ω</b>. Verbind vertoon <b>COM</b> → resistor → <b>GND</b>. Die segmente is LED's, so sonder 'n resistor brand hulle uit. Een resistor is genoeg om mee te begin, maar dan is 'n 8 dowwer as 'n 1. Vir ewe helder lig gebruik regte projekte een resistor vir elke segment."],
    ['Skryf die program', "Maak <b>Blokke</b> oop en sleep die blokke binne <b>vir altyd</b> na die asblik. Skep onder <b>Veranderlikes</b> die veranderlike <code>getal</code>. Voeg uit <b>Beheer</b> die telblok by en laat dit <b>af</b> tel met 1 vir <code>getal</code> van 9 tot 0. Sit binne-in <b>wys syfer</b> met <code>getal</code> in die gaping, penne 2 – 8, en dan <b>wag</b> 1 sek."],
    ['Probeer dit', "Druk <b>Begin</b> en kyk hoe dit tel. Klik op <b>Teks</b> om die lys <code>DIGITS</code> te sien: een getal vir elke syfer, en sy bisse sê watter segmente aan is. Ekstra: verander die program sodat dit op tel, of sodat 'n knop dit begin."],
  ]},
  thirstyPlantBlocks:{ title:'Dors plant-alarm (blokke)', desc:"'n Grondsensor meet die water in 'n pot. 'n Rooi lig sê dat die plant dors is.", steps:[
    ['Verbind die sensor', "Plaas 'n <b>Mikrobeheerder</b> en 'n <b>Grondvog</b>-sensor. Verbind: <b>VCC</b> → <b>5V</b>; <b>GND</b> → <b>GND</b>; <b>SIG</b> → <b>A0</b>. Water met opgeloste soute gelei elektrisiteit, so nat grond laat meer stroom tussen die twee penne deur en die sein is hoër."],
    ['Verbind die ligte', "Plaas 'n rooi en 'n groen <b>LED</b> en twee <b>Resistors</b> van <b>470 Ω</b>. Verbind <b>D12</b> → resistor → rooi LED <b>+</b>, en <b>D8</b> → resistor → groen LED <b>+</b>. Verbind albei LED's se <b>−</b>-bene met <b>GND</b>."],
    ['Lees die sensor', "Maak <b>Blokke</b> oop en sleep die blokke binne <b>vir altyd</b> na die asblik. Skep onder <b>Veranderlikes</b> die veranderlike <code>vog</code>. Stel in “vir altyd” <code>vog</code> op <b>lees grondsensor op pen A0</b> (Toevoer). Die antwoord is 0 vir droë grond en 100 vir baie nat grond."],
    ['Besluit', "Voeg <b>as … dan … anders</b> by met <code>vog</code> &lt; 30. As dit waar is, stel pen 12 op HIGH en pen 8 op LOW. Anders, stel pen 12 op LOW en pen 8 op HIGH. Eindig met 'n <b>wag</b> van 'n halwe sekonde: 500 millisekondes."],
    ['Probeer dit', "Druk <b>Begin</b>. Klik op die sensor en skuif sy <b>Water in die grond</b>-skuifbalk. Onder 30% gaan die rooi lig aan. 'n Regte sensor lees anders in elke soort grond: skryf eers sy lesing in droë en in nat grond neer, en kies jou grens tussen hulle. Ekstra: skakel 'n waterpomp met 'n motordrywer aan."],
  ]},
};
// other words a learner might type for a part
const WORDS = { battery:'sel krag', batteryAA:'sel battery', batteryAAA:'sel battery', battery9v:'battery', battery2032:'knoopsel battery', batteryLiPo:'herlaaibaar battery', switch:'aan af', button:'druk knoppie', ldr:'ligsensor', thermistor:'hitte temperatuur sensor', tempsensor:'hitte termometer',
  potentiometer:'draaiknop verstelbaar', ultrasonic:'ultrasonies sensor', led:'lig lamp gloeilamp', rgbled:'kleur lig', buzzer:'zoemer klank alarm', lcd:'vertoon teks skerm', soilsensor:'grond water plant tuin vog', sevenseg:'syfer getal vertoon', hbridge:'h-brug skyfie rigting spoed', dcmotor:'waaier gelykstroom', servo:'arm hoek', mcu:'rekenaar kode bord arduino uno', resistor:'weerstand', capacitor:'kondensator lading',
  transistor:'versterker skakelaar', voltmeter:'spanning meet', ammeter:'stroom meet', breadboard:'broodbord bord' };

window.CircuitLang = { af, t, dom, missing, menus:af ? MENUS : null, words:k => af ? WORDS[k]||'' : '',
  block:k => af && BLOCKS[k] || null, tutorial:k => af && TUTORIALS[k] || null };
})();
