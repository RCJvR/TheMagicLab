/* 3D urinary system: content for assets/explore/body3d.js */
MLBody3D.add('urinary', (L, C) => ({
  title: L('The urinary system in 3D', 'Die urienstelsel in 3D'), open: L('Open the 3D urinary system', 'Maak die 3D-urienstelsel oop'), mb: .4,
  lead: L('Turn the urinary system and follow the blood and the urine.', 'Draai die urienstelsel en volg die bloed en die urine.'),
  intro: L('This is a male urinary system. From the front, the right kidney is on your left.', 'Dit is ’n manlike urienstelsel. Van voor is die regternier aan jou linkerkant.'),
  tour: L('Follow the blood and urine', 'Volg die bloed en urine'), home: { yaw: 0, tilt: 5 },
  path: ['aorta', 'artery', 'kidney', 'vein', 'vena', 'ureter', 'bladder', 'urethra'],
  parts: {
    aorta: { n: L('aorta', 'aorta'), c: 0xd6382f, i: 0x7c1f1c, v: { yaw: 20 }, t: L('Brings oxygenated blood from the heart.', 'Bring geoksigeneerde bloed van die hart af.') },
    artery: { n: L('renal artery', 'nierarterie'), c: 0xe8685c, i: 0x7c1f1c, v: { zoom: 2, xray: true, lab: 1 }, t: L('Carries blood that is rich in urea, oxygen and nutrients to the kidney. Here you can see it branch inside the kidney.', 'Vervoer bloed wat ryk is aan ureum, suurstof en voedingstowwe na die nier. Hier kan jy sien hoe dit binne die nier vertak.') },
    kidney: { n: L('kidney', 'nier'), c: 0xa8483f, i: 0xc9796c, v: { zoom: 2, lab: -1 }, t: L('About a million nephrons in each kidney filter the blood and make urine. The left kidney lies slightly higher than the right one.', 'Omtrent ’n miljoen nefrone in elke nier filtreer die bloed en maak urine. Die linkernier lê effens hoër as die regternier.') },
    vein: { n: L('renal vein', 'nieraar'), c: 0x5b8ce0, i: 0x24427c, v: { zoom: 2, xray: true, lab: -1 }, t: L('Carries filtered blood, with less urea, away from the kidney.', 'Vervoer gefiltreerde bloed, met minder ureum, weg van die nier.') },
    vena: { n: L('inferior vena cava', 'inferior vena cava'), c: 0x3f6fc0, i: 0x24427c, v: { yaw: -20 }, t: L('Takes the blood back to the heart.', 'Neem die bloed terug na die hart.') },
    adrenal: { n: L('adrenal gland', 'bynier'), c: 0xf2c14e, i: 0xb98a22, v: { zoom: 2.6, lab: 1 }, t: L('Sits on top of the kidney. It makes aldosterone, which controls salt balance, and adrenalin.', 'Sit bo-op die nier. Dit maak aldosteroon, wat die soutbalans beheer, en adrenalien.') },
    ureter: { n: L('ureter', 'ureter'), c: 0xf0b45c, i: 0xb07a26, v: { yaw: 15 }, t: L('One from each kidney. It carries urine from the kidney to the bladder by peristalsis.', 'Een vanaf elke nier. Dit vervoer urine deur peristalse van die nier na die blaas.') },
    bladder: { n: L('bladder', 'blaas'), c: 0xf6d98a, i: 0xc9a548, v: { zoom: 3, yaw: -25 }, t: L('A muscular bag that stores urine.', '’n Spiersak wat urine berg.') },
    urethra: { n: L('urethra', 'uretra'), c: 0xe8934a, i: 0xa8601f, v: { zoom: 3, yaw: -60 }, t: L('Carries urine out of the body. Do not confuse it with the ureter.', 'Vervoer urine uit die liggaam. Moenie dit met die ureter verwar nie.') }
  }
}));
