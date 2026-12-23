/* 3D brain: content for assets/explore/body3d.js */
MLBody3D.add('brain', (L, C) => ({
  title: L('The brain in 3D', 'Die brein in 3D'), open: L('Open the 3D brain', 'Maak die 3D-brein oop'), mb: 1.0,
  lead: L('Turn the brain, open it down the middle and see what each part does.', 'Draai die brein, maak dit in die middel oop en sien wat elke deel doen.'),
  intro: L('The four lobes of the cerebrum have different colours here. A real brain is pinkish grey.', 'Die vier lobbe van die serebrum het hier verskillende kleure. ’n Regte brein is pienkgrys.'),
  tour: L('Start the brain tour', 'Begin die breintoer'), home: { yaw: -65, tilt: 10 },
  views: [[L('Side', 'Sy'), { yaw: -90, tilt: 5, slice: 0 }], [L('Front', 'Voor'), { yaw: 0, tilt: 5, slice: 0 }], [L('Below', 'Onder'), { yaw: 0, tilt: -80, slice: 0 }]],
  cut: { n: [1, 0, 0], at: .5, yaw: -90, tilt: 0 },
  path: ['frontal', 'parietal', 'temporal', 'occipital', 'callosum', 'cerebellum', 'medulla', 'pons', 'midbrain', 'hypothalamus', 'pituitary'],
  parts: {
    frontal: { n: L('cerebrum: frontal lobe', 'serebrum: frontale lob'), c: 0xe0908a, i: 0xf0c4bd, t: L('Thinking, planning, personality and speech. The strip at the back of this lobe controls voluntary movement.', 'Denke, beplanning, persoonlikheid en spraak. Die strook agter in hierdie lob beheer willekeurige beweging.') },
    parietal: { n: L('cerebrum: parietal lobe', 'serebrum: pariëtale lob'), c: 0xe8c07a, i: 0xf3dfba, v: { yaw: -80, tilt: 35 }, t: L('Interprets touch, temperature, pressure and pain from the body.', 'Interpreteer aanraking, temperatuur, druk en pyn vanaf die liggaam.') },
    temporal: { n: L('cerebrum: temporal lobe', 'serebrum: temporale lob'), c: 0x8fbf8a, i: 0xc9e2c6, v: { yaw: -85, tilt: -5 }, t: L('Interprets sound. It is also important for memory and for understanding language.', 'Interpreteer klank. Dit is ook belangrik vir geheue en om taal te verstaan.') },
    occipital: { n: L('cerebrum: occipital lobe', 'serebrum: oksipitale lob'), c: 0x8aa9df, i: 0xc5d4ef, v: { yaw: -140, tilt: 10 }, t: L('Interprets the impulses from the eyes, so this is where we “see”.', 'Interpreteer die impulse vanaf die oë; dit is dus hier waar ons “sien”.') },
    white: { n: L('white matter', 'witstof'), c: 0xf1e9dc, i: 0xf7f2e8, v: { cut: 1, xray: true }, t: L('Millions of myelinated axons that carry impulses between the parts of the brain. The outer layer (cortex) is grey matter: mostly cell bodies.', 'Miljoene gemiëlineerde aksone wat impulse tussen die dele van die brein dra. Die buitenste laag (korteks) is grysstof: meestal selliggame.') },
    callosum: { n: L('corpus callosum', 'corpus callosum'), c: 0xffe9b8, i: 0xffd982, v: { cut: 1 }, t: L('A thick band of nerve fibres that joins the left and right hemispheres so that they can share information.', '’n Dik band senuweevesels wat die linker- en regterhemisfeer verbind sodat hulle inligting kan deel.') },
    thalamus: { n: L('thalamus', 'talamus'), c: 0xc08fd0, i: 0xdcbfe6, v: { cut: 1, zoom: 2 }, t: L('Passes impulses from the sense organs on to the correct part of the cerebrum.', 'Stuur impulse vanaf die sintuie na die regte deel van die serebrum.') },
    hypothalamus: { n: L('hypothalamus', 'hipotalamus'), c: 0xf08a4b, i: 0xf6b98f, v: { cut: 1, zoom: 2.4 }, t: L('Controls body temperature, hunger, thirst and sleep. It also controls the pituitary gland.', 'Beheer liggaamstemperatuur, honger, dors en slaap. Dit beheer ook die hipofise.') },
    pituitary: { n: L('pituitary gland (hypophysis)', 'hipofise'), c: 0xd94f6b, i: 0xeb9bab, v: { cut: 1, zoom: 2.4 }, t: L('A gland that hangs below the hypothalamus. It releases hormones such as ADH, FSH and growth hormone.', '’n Klier wat onder die hipotalamus hang. Dit stel hormone soos ADH, FSH en groeihormoon vry.') },
    midbrain: { n: L('midbrain', 'middelbrein'), c: 0x6fc0c4, i: 0xb3dfe1, v: { cut: 1, zoom: 1.8 }, t: L('The top part of the brain stem. It helps with reflexes of the eyes and ears.', 'Die boonste deel van die breinstam. Dit help met reflekse van die oë en ore.') },
    pons: { n: L('pons', 'pons'), c: 0x5fa8d8, i: 0xa9d0ea, v: { cut: 1, zoom: 1.8 }, t: L('The bulge in the brain stem. It links the cerebellum, cerebrum and medulla oblongata.', 'Die bult in die breinstam. Dit verbind die serebellum, serebrum en medulla oblongata.') },
    medulla: { n: L('medulla oblongata', 'medulla oblongata'), c: 0x4f7fd6, i: 0xa3bbe9, v: { cut: 1, zoom: 1.8 }, t: L('Controls involuntary actions such as heartbeat and breathing. The spinal cord begins below it (not shown).', 'Beheer onwillekeurige aksies soos hartklop en asemhaling. Die rugmurg begin daaronder (nie gewys nie).') },
    cerebellum: { n: L('cerebellum', 'serebellum'), c: 0xb98fd8, i: 0xd9c3ea, v: { yaw: -140, tilt: -5 }, t: L('Coordinates voluntary movements and controls balance, posture and muscle tone.', 'Koördineer willekeurige bewegings en beheer balans, postuur en spiertonus.') }
  }
}));
