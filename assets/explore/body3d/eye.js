/* 3D eye: content for assets/explore/body3d.js */
MLBody3D.add('eye', (L, C) => ({
  title: L('The eye in 3D', 'Die oog in 3D'), open: L('Open the 3D eye', 'Maak die 3D-oog oop'), mb: .5, touching: true,
  lead: L('Turn the eye, slice it open and follow the light.', 'Draai die oog, sny dit oop en volg die lig.'),
  intro: L('The layers have bright colours here so that you can tell them apart.', 'Die lae het hier helder kleure sodat jy hulle kan onderskei.'),
  tour: L('Follow the light', 'Volg die lig'), home: { yaw: -35, tilt: 8 },
  views: [[L('Front', 'Voor'), { yaw: 0, tilt: 0 }], [L('Side', 'Sy'), { yaw: -90, tilt: 0 }], [L('Back', 'Agter'), { yaw: 180, tilt: 10 }]],
  cut: { n: [1, 0, 0], at: .485, yaw: -70, tilt: 8 },
  path: ['cornea', 'aqueous', 'iris', 'lens', 'vitreous', 'retina', 'nerve'],
  parts: {
    cornea: { n: L('cornea', 'kornea'), c: 0xa9d8ff, i: 0xcfe9ff, ghost: .4, v: { yaw: -45 }, t: L('The transparent front layer. It lets light in and does most of the bending (refraction).', 'Die deursigtige voorste laag. Dit laat lig in en doen die meeste van die buiging (refraksie).') },
    aqueous: { n: L('aqueous humour', 'waterige humor'), c: 0x7dd3fc, i: 0xb6e6fd, ghost: .25, v: { cut: 1, zoom: 1.8 }, t: L('A watery fluid behind the cornea. It keeps the front of the eye in shape and supplies the cornea and lens with nutrients.', '’n Waterige vloeistof agter die kornea. Dit hou die voorkant van die oog in vorm en voorsien die kornea en lens van voedingstowwe.') },
    iris: { n: L('iris (around the pupil)', 'iris (rondom die pupil)'), c: 0x4f8fd6, i: 0x2f5f96, v: { yaw: -20, tilt: 0, zoom: 1.6 }, t: L('The coloured ring of muscle. It changes the size of the pupil, the opening through which light enters.', 'Die gekleurde ring van spier. Dit verander die grootte van die pupil, die opening waardeur lig binnekom.') },
    lens: { n: L('lens', 'lens'), c: 0xd9ccff, i: 0xb9a5f2, ghost: .35, v: { cut: 1, zoom: 1.6 }, t: L('Elastic and biconvex. It changes shape to focus light exactly on the retina (accommodation).', 'Elasties en bikonveks. Dit verander van vorm om lig presies op die retina te fokus (akkommodasie).') },
    ligaments: { n: L('suspensory ligaments', 'suspensoriese ligamente'), c: 0xf3ead2, i: 0xd8c79c, v: { cut: 1, zoom: 2.2 }, t: L('Thin threads that hold the lens in place and join it to the ciliary body.', 'Dun drade wat die lens in posisie hou en dit aan die siliêre liggaam verbind.') },
    ciliary: { n: L('ciliary body', 'siliêre liggaam'), c: 0xc05a86, i: 0xdc93b2, v: { cut: 1, zoom: 2 }, t: L('Contains the ciliary muscles. When they contract, the suspensory ligaments slacken and the lens becomes more convex for near objects.', 'Bevat die siliêre spiere. Wanneer hulle saamtrek, word die suspensoriese ligamente slap en die lens meer konveks vir naby voorwerpe.') },
    vitreous: { n: L('vitreous humour', 'glasagtige humor'), c: 0x9cc9f5, i: 0xc9e2fa, ghost: .16, v: { cut: 1 }, t: L('A clear jelly that keeps the eyeball in shape and lets light pass through.', '’n Helder jellie wat die oogbal in vorm hou en lig deurlaat.') },
    retina: { n: L('retina', 'retina'), c: 0xf59a6c, i: 0xf9bd9c, v: { cut: 1 }, t: L('Contains the receptors: rods (dim light) and cones (colour). They convert light into nerve impulses.', 'Bevat die reseptore: stafies (dowwe lig) en keëltjies (kleur). Hulle skakel lig in senu-impulse om.') },
    choroid: { n: L('choroid', 'choroïed'), c: 0x9c3b34, i: 0xc4645b, v: { cut: 1 }, t: L('A dark layer full of blood vessels. It feeds the retina and absorbs stray light.', '’n Donker laag vol bloedvate. Dit voed die retina en absorbeer verdwaalde lig.') },
    sclera: { n: L('sclera', 'sklera'), c: 0xf2f0ea, i: 0xd6d2c6, v: { yaw: -100, tilt: 10 }, t: L('The tough white outer layer. It protects the eye, and the eye muscles attach to it.', 'Die taai wit buitenste laag. Dit beskerm die oog, en die oogspiere heg daaraan vas.') },
    nerve: { n: L('optic nerve', 'optiese senuwee'), c: 0xf5cf4d, i: 0xd9a92a, v: { yaw: -130, tilt: 10 }, t: L('Carries impulses from the retina to the brain. There are no receptors where it leaves the eye: the blind spot.', 'Dra impulse van die retina na die brein. Daar is geen reseptore waar dit die oog verlaat nie: die blindevlek.') }
  }
}));
