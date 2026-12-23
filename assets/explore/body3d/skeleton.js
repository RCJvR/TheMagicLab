/* 3D skeleton: content for assets/explore/body3d.js */
MLBody3D.add('skeleton', (L, C) => {
  const AX = 0xe9d9ad, AP = 0x9fc3e8, i1 = 0xb89f6a, i2 = 0x5d86b3;   // axial = cream, appendicular = blue
  const ax = L('Axial skeleton. ', 'Aksiale skelet. '), ap = L('Appendicular skeleton. ', 'Aanhangende skelet. ');
  return {
    title: L('The human skeleton in 3D', 'Die menslike skelet in 3D'), open: L('Open the 3D skeleton', 'Maak die 3D-skelet oop'), mb: 1.3,
    lead: L('Turn the skeleton, find the bones and zoom in on them.', 'Draai die skelet, soek die bene en zoem in op hulle.'),
    intro: L('Cream bones belong to the axial skeleton and blue bones to the appendicular skeleton.', 'Roomkleurige bene hoort by die aksiale skelet en blou bene by die aanhangende skelet.'),
    tour: L('Start the bone tour', 'Begin die beentoer'), home: { yaw: 0, tilt: 0 },
    views: [[L('Front', 'Voor'), { yaw: 0, tilt: 0 }], [L('Side', 'Sy'), { yaw: 90, tilt: 0 }], [L('Back', 'Agter'), { yaw: 180, tilt: 0 }]],
    path: ['skull', 'jaw', 'spine', 'discs', 'ribs', 'sternum', 'clavicle', 'scapula', 'humerus', 'radius', 'ulna', 'carpals', 'metacarpals', 'phalanges', 'pelvis', 'femur', 'patella', 'tibia', 'fibula', 'tarsals', 'metatarsals'],
    parts: {
      skull: { n: L('skull', 'skedel'), c: AX, i: i1, v: { zoom: 5, yaw: -30 }, t: ax + L('The cranium protects the brain, and the facial bones protect the eyes. Most of its bones are joined by immovable joints (sutures).', 'Die kranium beskerm die brein, en die gesigsbene beskerm die oë. Die meeste van die bene is deur onbeweeglike gewrigte (nate) verbind.') },
      jaw: { n: L('lower jaw (mandible)', 'onderkaak (mandibel)'), c: 0xf3e8c8, i: i1, v: { zoom: 6, yaw: -40 }, t: ax + L('The only skull bone that moves freely. We use it to chew and to speak.', 'Die enigste skedelbeen wat vrylik beweeg. Ons gebruik dit om te kou en te praat.') },
      spine: { n: L('vertebral column', 'werwelkolom'), c: AX, i: i1, v: { yaw: 110, zoom: 2 }, t: ax + L('A column of vertebrae that holds the body upright and protects the spinal cord. The atlas and axis at the top let the head nod and turn.', '’n Kolom werwels wat die liggaam regop hou en die rugmurg beskerm. Die atlas en draaier heel bo laat die kop knik en draai.') },
      discs: { n: L('intervertebral discs', 'tussenwerwelskywe'), c: 0x7fd0c4, i: 0x3f8c82, v: { yaw: 110, zoom: 2.4, xray: true }, t: ax + L('Pads of cartilage between the vertebrae. They absorb shock and let the back bend.', 'Kussings van kraakbeen tussen die werwels. Hulle absorbeer skok en laat die rug buig.') },
      ribs: { n: L('ribs', 'ribbes'), c: AX, i: i1, v: { zoom: 2.8, yaw: -25, lab: -1 }, t: ax + L('Twelve pairs. They protect the heart and lungs and move when we breathe.', 'Twaalf pare. Hulle beskerm die hart en longe en beweeg wanneer ons asemhaal.') },
      cartilage: { n: L('rib cartilage', 'ribkraakbeen'), c: 0x7fd0c4, i: 0x3f8c82, v: { zoom: 3, yaw: -15, lab: 1 }, t: ax + L('Flexible cartilage that joins the ribs to the sternum, so that the chest can expand.', 'Buigsame kraakbeen wat die ribbes aan die borsbeen verbind sodat die borskas kan uitsit.') },
      sternum: { n: L('sternum (breastbone)', 'borsbeen (sternum)'), c: 0xf3e8c8, i: i1, v: { zoom: 4 }, t: ax + L('The flat bone in the middle of the chest.', 'Die plat been in die middel van die borskas.') },
      clavicle: { n: L('clavicle (collarbone)', 'sleutelbeen (klavikula)'), c: AP, i: i2, v: { zoom: 4, lab: 1 }, t: ap + L('Part of the shoulder girdle. It holds the shoulder away from the chest.', 'Deel van die skouergordel. Dit hou die skouer weg van die borskas.') },
      scapula: { n: L('scapula (shoulder blade)', 'skouerblad (skapula)'), c: AP, i: i2, v: { zoom: 3.4, yaw: 180, lab: 1 }, t: ap + L('Part of the shoulder girdle. Its shallow socket forms a ball-and-socket joint with the humerus.', 'Deel van die skouergordel. Die vlak potjie vorm ’n bal-en-potjiegewrig met die humerus.') },
      humerus: { n: L('humerus', 'humerus (bo-armbeen)'), c: AP, i: i2, v: { zoom: 3, one: -1 }, t: ap + L('The long bone of the upper arm.', 'Die lang been van die bo-arm.') },
      radius: { n: L('radius', 'radius (speekbeen)'), c: 0xb7d6f3, i: i2, v: { zoom: 3.4, one: -1 }, t: ap + L('The forearm bone on the thumb side. It turns over the ulna when you turn your palm.', 'Die voorarmbeen aan die duim se kant. Dit draai oor die ulna wanneer jy jou handpalm draai.') },
      ulna: { n: L('ulna', 'ulna (ellepyp)'), c: 0x86b2e0, i: i2, v: { zoom: 3.4, one: -1 }, t: ap + L('The forearm bone on the little-finger side. It forms the hinge joint of the elbow with the humerus.', 'Die voorarmbeen aan die pinkie se kant. Dit vorm die skarniergewrig van die elmboog met die humerus.') },
      carpals: { n: L('carpals (wrist)', 'karpale (polsbene)'), c: 0xc9e0f6, i: i2, v: { zoom: 7, one: -1 }, t: ap + L('Eight small bones that slide over one another (gliding joints).', 'Agt klein beentjies wat oor mekaar gly (glygewrigte).') },
      metacarpals: { n: L('metacarpals (palm)', 'metakarpale (handpalm)'), c: AP, i: i2, v: { zoom: 7, one: -1 }, t: ap + L('Five bones in the palm of each hand.', 'Vyf bene in die palm van elke hand.') },
      phalanges: { n: L('phalanges (fingers and toes)', 'falanges (vingers en tone)'), c: 0xb7d6f3, i: i2, v: {}, t: ap + L('Fourteen in each hand and fourteen in each foot. The thumb and big toe have only two each.', 'Veertien in elke hand en veertien in elke voet. Die duim en groottoon het elk net twee.') },
      pelvis: { n: L('hip bones (pelvic girdle)', 'heupbene (bekkengordel)'), c: AP, i: i2, v: { zoom: 3.4, lab: -1 }, t: ap + L('Joins the legs to the vertebral column. Its deep socket forms a ball-and-socket joint with the femur.', 'Verbind die bene aan die werwelkolom. Die diep potjie vorm ’n bal-en-potjiegewrig met die femur.') },
      femur: { n: L('femur (thigh bone)', 'femur (dybeen)'), c: AP, i: i2, v: { zoom: 2.6, one: -1 }, t: ap + L('The longest and strongest bone in the body.', 'Die langste en sterkste been in die liggaam.') },
      patella: { n: L('patella (kneecap)', 'patella (knieskyf)'), c: 0xc9e0f6, i: i2, v: { zoom: 6, one: -1 }, t: ap + L('Protects the front of the knee, which is a hinge joint.', 'Beskerm die voorkant van die knie, wat ’n skarniergewrig is.') },
      tibia: { n: L('tibia (shin bone)', 'tibia (skeenbeen)'), c: 0xb7d6f3, i: i2, v: { zoom: 2.8, one: -1 }, t: ap + L('The thicker lower-leg bone. It carries the weight of the body.', 'Die dikker been van die onderbeen. Dit dra die gewig van die liggaam.') },
      fibula: { n: L('fibula', 'fibula (kuitbeen)'), c: 0x86b2e0, i: i2, v: { zoom: 2.8, one: -1, yaw: 25 }, t: ap + L('The thin bone on the outside of the lower leg. Muscles attach to it.', 'Die dun been aan die buitekant van die onderbeen. Spiere heg daaraan vas.') },
      tarsals: { n: L('tarsals (ankle)', 'tarsale (enkelbene)'), c: 0xc9e0f6, i: i2, v: { zoom: 6, one: -1, yaw: 60, tilt: 15 }, t: ap + L('Seven bones, including the heel bone.', 'Sewe bene, insluitend die hakbeen.') },
      metatarsals: { n: L('metatarsals (foot)', 'metatarsale (voet)'), c: AP, i: i2, v: { zoom: 6, one: -1, yaw: 30, tilt: 35 }, t: ap + L('Five bones that form the arch of each foot.', 'Vyf bene wat die boog van elke voet vorm.') }
    }
  };
});
