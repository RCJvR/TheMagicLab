/* 3D breathing system: content for assets/explore/body3d.js */
MLBody3D.add('airways', (L, C) => ({
  title: L('The breathing system in 3D', 'Die asemhalingstelsel in 3D'), open: L('Open the 3D airways', 'Maak die 3D-lugweë oop'), mb: .8,
  lead: L('Turn the chest and follow the air into the lungs.', 'Draai die borskas en volg die lug tot in die longe.'),
  intro: L('The soft lung tissue is left out so that you can see the airways inside it. The ribs are see-through.', 'Die sagte longweefsel is weggelaat sodat jy die lugweë daarbinne kan sien. Die ribbes is deursigtig.'),
  tour: L('Follow the air', 'Volg die lug'), home: { yaw: 0, tilt: 5 },
  path: ['epiglottis', 'larynx', 'trachea', 'bronchi', 'bronchioles', 'ribs', 'diaphragm'],
  parts: {
    epiglottis: { n: L('epiglottis', 'epiglottis'), c: 0xf2b45a, i: 0xd18f34, v: { zoom: 5, yaw: -50, tilt: 15, xray: true }, t: L('A flap that closes the airway when we swallow, so that food does not go down the wrong way.', '’n Klap wat die lugweg toemaak wanneer ons sluk sodat kos nie in die verkeerde pyp beland nie.') },
    larynx: { n: L('larynx (voice box)', 'larinks (stemkas)'), c: 0xd9c7f0, i: 0xa68fc8, v: { zoom: 4.5, yaw: -25 }, t: L('Air passes through it after the nose and pharynx. The vocal cords inside it make sound.', 'Lug beweeg hierdeur ná die neus en farinks. Die stembande daarbinne maak klank.') },
    trachea: { n: L('trachea (windpipe)', 'tragea (lugpyp)'), c: 0x8fc7e8, i: 0x4a84a8, v: { zoom: 2.6, yaw: -15 }, t: L('C-shaped rings of cartilage keep it open. Mucus and cilia trap dust and move it up and out.', 'C-vormige kraakbeenringe hou dit oop. Slym en trilhare vang stof vas en beweeg dit op en uit.') },
    bronchi: { n: L('bronchi', 'brongi'), c: 0x5fa8d8, i: 0x2f6d96, v: { zoom: 2.4 }, t: L('The trachea splits into two bronchi, one to each lung. The right one is wider and steeper.', 'Die tragea verdeel in twee brongi, een na elke long. Die regter een is wyer en steiler.') },
    bronchioles: { n: L('smaller bronchi and bronchioles', 'kleiner brongi en brongiole'), c: 0xf0a3a0, i: 0xb8605c, v: { zoom: 1.6 }, t: L('They branch again and again. The thinnest ones end in tiny air sacs, the alveoli, where gas exchange happens. Alveoli are far too small to see here.', 'Hulle vertak telkens weer. Die dunstes eindig in piepklein lugsakkies, die alveoli, waar gasuitruiling plaasvind. Alveoli is veels te klein om hier te sien.') },
    ribs: { n: L('ribs and sternum', 'ribbes en borsbeen'), c: 0xe9d9ad, i: 0xb89f6a, ghost: .2, v: { yaw: -25 }, t: L('When we breathe in, the intercostal muscles between the ribs contract and lift the rib cage up and out.', 'Wanneer ons inasem, trek die interkostale spiere tussen die ribbes saam en lig die ribbekas op en uit.') },
    diaphragm: { n: L('diaphragm', 'diafragma'), c: 0xc4554d, i: 0x8c312b, thin: true, v: { yaw: -20, tilt: 12 }, t: L('A dome of muscle below the lungs. It contracts and flattens when we breathe in, which makes the chest bigger and lowers the pressure.', '’n Koepel van spier onder die longe. Dit trek saam en plat af wanneer ons inasem; die borskas word groter en die druk daal.') }
  }
}));
