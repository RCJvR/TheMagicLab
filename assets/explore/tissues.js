/* Gr10 Plant and animal tissues — a microscope view of each tissue with its parts labelled
 *  (stained-slide style drawings, simplified and not to scale).
 *  Plant (CAPS): meristematic; permanent tissues epidermis, parenchyma, collenchyma, sclerenchyma (fibres),
 *    xylem (vessels with lignified thickenings, dead, no end walls), phloem (sieve tubes with sieve plates and
 *    companion cells).
 *  Animal: epithelial (squamous; ciliated columnar with goblet cells), connective (blood, bone, cartilage),
 *    muscle (skeletal: striated, many nuclei; smooth: spindle cells, one nucleus, no striations; cardiac:
 *    striated, branched, intercalated discs), nerve (neuron with dendrites, cell body, myelinated axon).
 *  Stains as in textbook slides: lignin red, cellulose green/blue; animal tissue pink with purple nuclei.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const P = (en, af) => ({ en, af });
  const TIS = {
    plant: {
      mer: { nm: P('Meristematic tissue', 'Meristeemweefsel'), found: P('root and shoot tips; the cambium', 'wortel- en stingelpunte; die kambium'),
        st: P('small, tightly packed cells with thin walls, a large nucleus, dense cytoplasm and no large vacuole', 'klein, styf gepakte selle met dun wande, ’n groot kern, digte sitoplasma en geen groot vakuool nie'),
        fn: P('divides by mitosis to make new cells for growth', 'deel deur mitose om nuwe selle vir groei te maak'),
        fit: P('Undifferentiated cells that keep dividing: the new cells later specialise into the permanent tissues.', 'Ongedifferensieerde selle wat aanhou deel: die nuwe selle spesialiseer later in die permanente weefsels.'),
        lab: [P('large nucleus', 'groot kern'), P('dividing cell', 'sel wat deel'), P('thin cell wall', 'dun selwand')] },
      epi: { nm: P('Epidermis', 'Epidermis'), found: P('the outer layer of leaves, stems and roots', 'die buitenste laag van blare, stingels en wortels'),
        st: P('a single layer of flat, closely fitting cells; a waxy cuticle on leaves; guard cells around stomata', '’n enkele laag plat, styf passende selle; ’n wasagtige kutikula op blare; sluitselle om huidmondjies'),
        fn: P('protects, cuts down water loss; stomata let gases in and out; root hairs absorb water', 'beskerm, verminder waterverlies; huidmondjies laat gasse in en uit; wortelhare absorbeer water'),
        fit: P('No gaps between the cells and a waterproof cuticle keep water in, while the stomata still let CO₂ in.', 'Geen spasies tussen die selle nie en ’n waterdigte kutikula hou water in, terwyl die huidmondjies steeds CO₂ inlaat.'),
        lab: [P('waxy cuticle', 'wasagtige kutikula'), P('epidermal cell', 'epidermissel'), P('guard cell', 'sluitsel'), P('stoma', 'huidmondjie')] },
      par: { nm: P('Parenchyma', 'Parenchiem'), found: P('the cortex and pith of stems and roots; the mesophyll of leaves', 'die korteks en murg van stingels en wortels; die mesofil van blare'),
        st: P('large, thin-walled, roundish cells with a large vacuole and air spaces between them', 'groot, dunwandige, rondagtige selle met ’n groot vakuool en lugruimtes tussen hulle'),
        fn: P('stores food and water; photosynthesis (as chlorenchyma); gas exchange through the air spaces', 'berg voedsel en water op; fotosintese (as chlorenchiem); gaswisseling deur die lugruimtes'),
        fit: P('Big vacuoles store water and food, and the air spaces let gases diffuse through the tissue.', 'Groot vakuole berg water en voedsel op, en die lugruimtes laat gasse deur die weefsel diffundeer.'),
        lab: [P('large vacuole', 'groot vakuool'), P('air space', 'lugruimte'), P('thin cellulose wall', 'dun sellulosewand')] },
      col: { nm: P('Collenchyma', 'Kollenchiem'), found: P('just under the epidermis of young stems and leaf stalks', 'net onder die epidermis van jong stingels en blaarstele'),
        st: P('living cells with cellulose walls thickened at the corners', 'lewende selle met sellulosewande wat by die hoeke verdik is'),
        fn: P('gives flexible support to growing parts', 'gee buigsame steun aan groeiende dele'),
        fit: P('Thickening only at the corners makes the cells strong but still able to bend and grow.', 'Verdikking net by die hoeke maak die selle sterk maar steeds in staat om te buig en te groei.'),
        lab: [P('thickened corners', 'verdikte hoeke'), P('living cytoplasm', 'lewende sitoplasma')] },
      scl: { nm: P('Sclerenchyma', 'Sklerenchiem'), found: P('fibres around vascular bundles; seed coats and nut shells (sclereids)', 'vesels om vaatbundels; saadhuide en neutdoppe (sklereïede)'),
        st: P('dead cells with very thick, lignified walls and a tiny or no lumen', 'dooie selle met baie dik, verhoute wande en ’n baie klein of geen lumen nie'),
        fn: P('gives rigid strength and support', 'gee stywe sterkte en steun'),
        fit: P('Thick lignin walls make the cells hard and strong; they do their job even when the cell content has died.', 'Dik lignienwande maak die selle hard en sterk; hulle doen hul werk selfs nadat die selinhoud gesterf het.'),
        lab: [P('thick lignified wall', 'dik verhoute wand'), P('tiny lumen (dead cell)', 'baie klein lumen (dooie sel)')] },
      xyl: { nm: P('Xylem', 'Xileem'), found: P('vascular bundles of roots, stems and leaves', 'vaatbundels van wortels, stingels en blare'),
        st: P('long, hollow, dead vessels joined end to end with no end walls; lignified rings or spirals; pits in the walls', 'lang, hol, dooie vate wat end aan end verbind is sonder endwande; verhoute ringe of spirale; putjies in die wande'),
        fn: P('carries water and mineral salts up from the roots; supports the plant', 'vervoer water en minerale soute op vanaf die wortels; steun die plant'),
        fit: P('An open tube with no cell contents or end walls lets water flow freely, and the lignin stops it collapsing.', '’n Oop buis sonder selinhoud of endwande laat water vrylik vloei, en die lignien keer dat dit inmekaar val.'),
        lab: [P('hollow vessel, no end walls', 'hol vat, geen endwande nie'), P('lignified thickening', 'verhoute verdikking'), P('pit', 'putjie')] },
      phl: { nm: P('Phloem', 'Floëem'), found: P('vascular bundles, beside the xylem', 'vaatbundels, langs die xileem'),
        st: P('living sieve tubes with sieve plates (no nucleus) and companion cells with a nucleus and many mitochondria', 'lewende sifbuise met sifplate (geen kern nie) en begeleidende selle met ’n kern en baie mitochondria'),
        fn: P('carries food (sugars made in the leaves) up and down the plant: translocation', 'vervoer voedsel (suikers wat in die blare gemaak word) op en af in die plant: translokasie'),
        fit: P('Pores in the sieve plates let the sugar solution pass from cell to cell; the companion cells supply the energy.', 'Porieë in die sifplate laat die suikeroplossing van sel tot sel beweeg; die begeleidende selle verskaf die energie.'),
        lab: [P('sieve tube', 'sifbuis'), P('sieve plate', 'sifplaat'), P('companion cell', 'begeleidende sel')] },
    },
    animal: {
      squ: { nm: P('Squamous epithelium', 'Plaveiselepiteel'), found: P('lining the alveoli, blood capillaries and the mouth', 'voer die alveoli, bloedkapillêre en die mond uit'),
        st: P('a single layer of flat, thin cells that fit together like paving stones', '’n enkele laag plat, dun selle wat soos plaveisel inmekaar pas'),
        fn: P('covers and lines surfaces; lets substances diffuse across easily', 'bedek en voer oppervlakke uit; laat stowwe maklik oor diffundeer'),
        fit: P('Very thin cells make a short distance for diffusion, for example for gases in the alveoli.', 'Baie dun selle maak ’n kort afstand vir diffusie, byvoorbeeld vir gasse in die alveoli.'),
        lab: [P('flat cell', 'plat sel'), P('nucleus', 'kern')] },
      cil: { nm: P('Ciliated columnar epithelium', 'Gesilieerde kolomepiteel'), found: P('lining the trachea, bronchi and oviducts', 'voer die tragea, brongi en eierleiers uit'),
        st: P('tall column-shaped cells with cilia on top, goblet cells between them, on a basement membrane', 'hoë kolomvormige selle met silia bo-op, bekerselle tussen hulle, op ’n basaalmembraan'),
        fn: P('goblet cells make mucus that traps dust and germs; cilia sweep it away', 'bekerselle maak slym wat stof en kieme vasvang; silia vee dit weg'),
        fit: P('The beating cilia move the mucus with its trapped particles up and out of the airways.', 'Die kloppende silia beweeg die slym met die vasgevangde deeltjies op en uit die lugweë.'),
        lab: [P('cilia', 'silia'), P('goblet cell (mucus)', 'bekersel (slym)'), P('nucleus', 'kern'), P('basement membrane', 'basaalmembraan')] },
      blo: { nm: P('Blood', 'Bloed'), found: P('in the heart and blood vessels', 'in die hart en bloedvate'),
        st: P('red blood cells, white blood cells and platelets in a liquid matrix, the plasma', 'rooibloedselle, witbloedselle en plaatjies in ’n vloeibare matriks, die plasma'),
        fn: P('transports oxygen, food and wastes; fights infection; clots wounds', 'vervoer suurstof, voedsel en afval; beveg infeksie; stol wonde'),
        fit: P('Red blood cells have no nucleus and a biconcave shape, leaving more room for haemoglobin and a large surface for oxygen.', 'Rooibloedselle het geen kern nie en ’n bikonkawe vorm, wat meer plek vir hemoglobien en ’n groot oppervlak vir suurstof laat.'),
        lab: [P('red blood cell', 'rooibloedsel'), P('white blood cell', 'witbloedsel'), P('platelets', 'bloedplaatjies'), P('plasma', 'plasma')] },
      bon: { nm: P('Bone', 'Been'), found: P('the skeleton', 'die skelet'),
        st: P('a hard matrix of calcium phosphate and collagen in rings (lamellae) around Haversian canals; bone cells in lacunae', '’n harde matriks van kalsiumfosfaat en kollageen in ringe (lamelle) om Haversiese kanale; beenselle in lakunes'),
        fn: P('supports and protects the body; muscles pull on it for movement', 'steun en beskerm die liggaam; spiere trek daaraan vir beweging'),
        fit: P('Calcium salts make the matrix hard, and blood vessels in the Haversian canals keep the bone cells alive.', 'Kalsiumsoute maak die matriks hard, en bloedvate in die Haversiese kanale hou die beenselle lewend.'),
        lab: [P('Haversian canal', 'Haversiese kanaal'), P('lamellae (hard matrix)', 'lamelle (harde matriks)'), P('bone cell in a lacuna', 'beensel in ’n lakune')] },
      car: { nm: P('Cartilage', 'Kraakbeen'), found: P('the ends of bones, the nose, ear and trachea rings', 'die punte van bene, die neus, oor en tragearinge'),
        st: P('a firm, rubbery matrix with cells (chondrocytes) in spaces called lacunae; no blood vessels', '’n ferm, rubberagtige matriks met selle (kondrosiete) in ruimtes wat lakunes genoem word; geen bloedvate nie'),
        fn: P('cushions joints, reduces friction and gives flexible support', 'demp gewrigte, verminder wrywing en gee buigsame steun'),
        fit: P('The smooth, flexible matrix absorbs shocks and lets the bones in a joint slide over each other.', 'Die gladde, buigsame matriks absorbeer skokke en laat die bene in ’n gewrig oor mekaar gly.'),
        lab: [P('matrix', 'matriks'), P('chondrocyte in a lacuna', 'kondrosiet in ’n lakune')] },
      ske: { nm: P('Skeletal muscle', 'Skeletspier'), found: P('attached to bones by tendons', 'deur senings aan bene geheg'),
        st: P('long, cylindrical fibres with cross stripes (striations) and many nuclei at the edge', 'lang, silindriese vesels met dwarsstrepe (strepe) en baie kerne aan die rand'),
        fn: P('contracts to move the skeleton; under voluntary control', 'trek saam om die skelet te beweeg; onder willekeurige beheer'),
        fit: P('Long fibres packed with contractile proteins pull hard and fast when you decide to move.', 'Lang vesels vol saamtrekbare proteïene trek hard en vinnig wanneer jy besluit om te beweeg.'),
        lab: [P('striations', 'strepe'), P('many nuclei', 'baie kerne'), P('muscle fibre', 'spiervesel')] },
      smo: { nm: P('Smooth muscle', 'Gladde spier'), found: P('walls of the gut, blood vessels and bladder', 'wande van die spysverteringskanaal, bloedvate en blaas'),
        st: P('spindle-shaped cells, each with one central nucleus and no striations', 'spoelvormige selle, elk met een sentrale kern en geen strepe nie'),
        fn: P('slow, steady contractions, such as peristalsis; involuntary', 'stadige, egalige sametrekkings, soos peristalse; onwillekeurig'),
        fit: P('Sheets of spindle cells squeeze slowly and for a long time without tiring.', 'Lae spoelselle druk stadig en vir ’n lang tyd sonder om moeg te word.'),
        lab: [P('spindle-shaped cell', 'spoelvormige sel'), P('one central nucleus', 'een sentrale kern')] },
      crd: { nm: P('Cardiac muscle', 'Hartspier'), found: P('the wall of the heart', 'die wand van die hart'),
        st: P('striated, branched fibres with one central nucleus per cell, joined by intercalated discs', 'gestreepte, vertakte vesels met een sentrale kern per sel, verbind deur interkalêre skywe'),
        fn: P('contracts rhythmically to pump blood; involuntary and never tires', 'trek ritmies saam om bloed te pomp; onwillekeurig en word nooit moeg nie'),
        fit: P('Branches and intercalated discs pass the signal quickly from cell to cell, so the heart beats as one.', 'Vertakkings en interkalêre skywe gee die sein vinnig van sel tot sel aan, sodat die hart as een klop.'),
        lab: [P('intercalated disc', 'interkalêre skyf'), P('branch', 'vertakking'), P('central nucleus', 'sentrale kern')] },
      ner: { nm: P('Nerve tissue', 'Senuweeweefsel'), found: P('the brain, spinal cord and nerves', 'die brein, rugmurg en senuwees'),
        st: P('neurons: a cell body with a nucleus, short branched dendrites and a long axon covered by a myelin sheath', 'neurone: ’n selliggaam met ’n kern, kort vertakte dendriete en ’n lang akson bedek met ’n miëlienskede'),
        fn: P('carries electrical impulses quickly around the body', 'gee elektriese impulse vinnig deur die liggaam'),
        fit: P('A long axon carries impulses far, and the fatty myelin sheath insulates it and speeds them up.', '’n Lang akson dra impulse ver, en die vetterige miëlienskede isoleer dit en versnel hulle.'),
        lab: [P('dendrites', 'dendriete'), P('cell body', 'selliggaam'), P('axon', 'akson'), P('myelin sheath', 'miëlienskede')] },
    },
  };
  const T = {
    aria: { en: 'A microscope view of a tissue with its parts labelled', af: '’n Mikroskoopbeeld van ’n weefsel met sy dele benoem' },
    tissue: { en: 'Tissue', af: 'Weefsel' }, kind: { en: 'Organism', af: 'Organisme' }, plant: { en: 'Plant', af: 'Plant' }, animal: { en: 'Animal', af: 'Dier' },
    found: { en: 'Found in', af: 'Kom voor in' }, st: { en: 'Structure', af: 'Struktuur' }, fn: { en: 'Function', af: 'Funksie' },
    labels: { en: 'Labels', af: 'Byskrifte' }, ns: { en: 'not to scale', af: 'nie volgens skaal nie' },
  };
  const S = { kind: root.dataset.kind || 'plant', t: null, labels: true };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 340 : Math.max(340, Math.min(400, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.tissue, unit: '' });
  prim.el.querySelector('.mlx-primary-val').style.fontSize = '20px';
  const ro = MLX.readout(prim.el, [['f', T.found], ['s', T.st], ['n', T.fn]]);
  const c1 = MLX.card(ui.side, null);
  MLX.seg(c1, { label: T.kind, options: [['plant', T.plant], ['animal', T.animal]], value: S.kind, onChange: (v) => { S.kind = v; S.t = null; build(); update(); } });
  const c2 = MLX.card(ui.side, null);
  let segT;
  function build() {
    c2.innerHTML = '';
    const list = TIS[S.kind]; if (!S.t || !list[S.t]) S.t = Object.keys(list)[0];
    segT = MLX.seg(c2, { label: T.tissue, options: Object.keys(list).map(k => [k, list[k].nm]), value: S.t, onChange: (v) => { S.t = v; update(); } });
    MLX.check(c2, { label: T.labels, value: S.labels, onChange: (v) => { S.labels = v; ui.cv.draw(); } });
  }
  function update() {
    const d = TIS[S.kind][S.t];
    prim.set(L(d.nm)); ro.set('f', L(d.found)); ro.set('s', L(d.st)); ro.set('n', L(d.fn));
    ui.setCaption(d.fit);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + ': ' + L(d.nm) + '. ' + d.lab.map(l => L(l)).join(', ') + '.');
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  // ---------- drawing helpers ----------
  let c, ctx, seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const hash = (x, y) => { let h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
  const jit = (x, y, a) => [x + (hash(Math.round(x), Math.round(y)) - 0.5) * a, y + (hash(Math.round(y), Math.round(x)) - 0.5) * a];
  function poly(pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); }
  function shrink(pts, k) { const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, my = pts.reduce((a, p) => a + p[1], 0) / pts.length; return pts.map(p => [mx + (p[0] - mx) * k, my + (p[1] - my) * k]); }
  function hexCells(cx, cy, R, s, jitter) {
    const out = [], h = s * Math.sqrt(3);
    for (let row = -Math.ceil(R / (1.5 * s)) - 1; row <= Math.ceil(R / (1.5 * s)) + 1; row++) {
      for (let col = -Math.ceil(R / h) - 1; col <= Math.ceil(R / h) + 1; col++) {
        const x = cx + col * h + (row & 1 ? h / 2 : 0), y = cy + row * 1.5 * s;
        const pts = []; for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; pts.push(jit(x + s * Math.cos(a), y + s * Math.sin(a), jitter)); }
        out.push({ x, y, pts });
      }
    }
    return out;
  }
  const NUC = '#6d28d9', PINK = '#f9a8d4', PINK2 = '#fbcfe8', GREEN = '#4d9a5b', RED = '#c2410c';
  function nucleus(x, y, r, col) { ctx.fillStyle = col || NUC; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.85, 0.3, 0, Math.PI * 2); ctx.fill(); }

  // each drawing returns label anchor points, in the order of the tissue's labels
  const DRAW = {
    mer(cx, cy, R) {
      const s = R / 6.5, an = [];
      ctx.fillStyle = '#e8f5e2'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      // small cells packed tightly together, slightly irregular, with thin walls
      for (let j = 0, y = cy - R; y < cy + R; y += s, j++) for (let x = cx - R - (j % 2 ? s * 0.5 : 0); x < cx + R; x += s) {
        const q = s * 0.17, p = [jit(x, y, q), jit(x + s / 2, y, q), jit(x + s, y, q), jit(x + s, y + s, q), jit(x + s / 2, y + s, q), jit(x, y + s, q)];
        ctx.fillStyle = '#f3e8d0'; poly(p); ctx.fill(); ctx.strokeStyle = GREEN; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.stroke();
        const mx = x + s / 2, my = y + s / 2, div = hash(Math.round(x), Math.round(y)) > 0.86;
        ctx.fillStyle = 'rgba(190,150,90,0.35)'; for (let k = 0; k < 7; k++) { const a = k * 2.4 + x, d = s * (0.3 + 0.05 * (k % 3)); ctx.beginPath(); ctx.arc(mx + d * Math.cos(a), my + d * Math.sin(a), 1.1, 0, Math.PI * 2); ctx.fill(); }
        if (div) { ctx.strokeStyle = NUC; ctx.lineWidth = 2; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(mx + k * s * 0.08, my - s * 0.22); ctx.lineTo(mx + k * s * 0.08, my + s * 0.22); ctx.stroke(); } if (!an[1] && Math.hypot(mx - cx, my - cy) < R * 0.6) an[1] = [mx, my]; }
        else { nucleus(mx, my, s * 0.27); if (!an[0] && Math.hypot(mx - cx, my - cy) < R * 0.3) an[0] = [mx, my]; }
      }
      an[1] = an[1] || [cx + R * 0.2, cy + R * 0.3]; an[2] = [cx - R * 0.5 + s * 0.02, cy - R * 0.5];
      return an;
    },
    epi(cx, cy, R) {
      const y0 = cy - R * 0.5, s = R / 4.2, eh = s * 0.65;
      ctx.fillStyle = '#eef7ff'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      // mesophyll below
      hexCells(cx, cy + R * 0.55, R, s * 0.6, s * 0.2).forEach(cl => { if (cl.y < y0 + eh + s * 0.4) return; ctx.fillStyle = '#d9f0cf'; poly(shrink(cl.pts, 0.86)); ctx.fill(); ctx.strokeStyle = GREEN; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = '#3f8f3a'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(cl.x + (k - 1) * s * 0.18, cl.y + (k % 2 ? 4 : -3), 2.4, 0, Math.PI * 2); ctx.fill(); } });
      const stx = cx + R * 0.2, an = [];
      ctx.fillStyle = '#facc15'; ctx.fillRect(cx - R, y0 - 7, 2 * R, 7);   // cuticle
      an[0] = [cx - R * 0.45, y0 - 3.5];
      for (let x = cx - R; x < cx + R; x += s) {
        if (x + s > stx - s * 0.55 && x < stx + s * 0.55) continue;
        ctx.fillStyle = '#f5faf0'; ctx.fillRect(x + 1, y0, s - 2, eh); ctx.strokeStyle = GREEN; ctx.lineWidth = 1.5; ctx.strokeRect(x + 1, y0, s - 2, eh);
        nucleus(x + s * 0.3, y0 + eh * 0.6, 3, '#7c3aed');
        if (!an[1] && x > cx - R * 0.2) an[1] = [x + s / 2, y0 + eh / 2];
      }
      // stoma between two guard cells
      [-1, 1].forEach(sg => { ctx.fillStyle = '#c9eab8'; ctx.beginPath(); ctx.ellipse(stx + sg * s * 0.3, y0 + eh * 0.45, s * 0.24, eh * 0.55, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = GREEN; ctx.stroke(); ctx.fillStyle = '#3f8f3a'; ctx.beginPath(); ctx.arc(stx + sg * s * 0.32, y0 + eh * 0.4, 2.4, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = '#eef7ff'; ctx.fillRect(stx - 2.5, y0 - 7, 5, eh + 8);
      an[2] = [stx + s * 0.38, y0 + eh * 0.5]; an[3] = [stx, y0 + eh * 0.9];
      return an;
    },
    par(cx, cy, R) {
      const s = R / 3.6, an = [];
      ctx.fillStyle = '#fffdf2'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      hexCells(cx, cy, R, s, s * 0.35).forEach((cl, i) => {
        const p = shrink(cl.pts, 0.9);
        ctx.fillStyle = '#e3f2d6'; poly(p); ctx.fill(); ctx.strokeStyle = GREEN; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.75)'; poly(shrink(cl.pts, 0.72)); ctx.fill();   // vacuole
        nucleus(p[0][0] - s * 0.08, p[0][1] - s * 0.05, 3.2, '#7c3aed');
        if (!an[0] && Math.hypot(cl.x - cx, cl.y - cy) < s * 0.6) an[0] = [cl.x, cl.y];
        if (!an[2] && Math.hypot(cl.x - cx - s * 1.8, cl.y - cy) < s) an[2] = [(cl.pts[4][0] + cl.pts[5][0]) / 2 * 0.98 + cl.x * 0.02, (cl.pts[4][1] + cl.pts[5][1]) / 2];
      });
      const h = s * Math.sqrt(3); an[1] = jit(cx + h / 2, cy - s * 0.5, s * 0.35);   // a corner where three cells meet (an air space)
      an[2] = an[2] || [cx + R * 0.5, cy]; return an;
    },
    col(cx, cy, R) {
      const s = R / 3.8, an = [];
      ctx.fillStyle = '#eef6e8'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      hexCells(cx, cy, R, s, s * 0.25).forEach(cl => {
        ctx.fillStyle = '#e9f4dd'; poly(shrink(cl.pts, 0.97)); ctx.fill(); ctx.strokeStyle = '#2f7d4d'; ctx.lineWidth = 2; ctx.stroke();
        nucleus(cl.x + s * 0.15, cl.y, 3.3, '#7c3aed');
        if (!an[1] && Math.hypot(cl.x - cx, cl.y - cy) < s * 0.6) an[1] = [cl.x - s * 0.2, cl.y + s * 0.2];
      });
      hexCells(cx, cy, R, s, s * 0.25).forEach(cl => cl.pts.forEach(p => { ctx.fillStyle = '#2f9e6a'; ctx.beginPath(); ctx.arc(p[0], p[1], s * 0.2, 0, Math.PI * 2); ctx.fill(); }));
      an[0] = jit(cx + s * Math.cos(Math.PI / 6), cy + s * Math.sin(Math.PI / 6), s * 0.25);
      return an;
    },
    scl(cx, cy, R) {
      const s = R / 6, an = [];
      ctx.fillStyle = '#fde8e0'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      hexCells(cx, cy, R, s, s * 0.3).forEach(cl => {
        ctx.fillStyle = '#d9480f'; poly(cl.pts); ctx.fill(); ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = '#fff7ed'; ctx.beginPath(); ctx.arc(cl.x, cl.y, s * 0.2, 0, Math.PI * 2); ctx.fill();
        if (!an[1] && Math.hypot(cl.x - cx, cl.y - cy) < s * 0.6) { an[1] = [cl.x, cl.y]; an[0] = [cl.x + s * 0.6, cl.y]; }
      });
      return an;
    },
    xyl(cx, cy, R) {
      ctx.fillStyle = '#fff1ea'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const w = R * 0.42, xs = [cx - R * 0.62, cx - R * 0.1, cx + R * 0.42], an = [];
      xs.forEach((x, i) => {
        ctx.fillStyle = '#fffaf5'; ctx.fillRect(x, cy - R, w, 2 * R);
        ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, cy - R); ctx.lineTo(x, cy + R); ctx.moveTo(x + w, cy - R); ctx.lineTo(x + w, cy + R); ctx.stroke();
        ctx.lineWidth = 2.2;
        if (i === 1) { for (let y = cy - R; y < cy + R; y += 12) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + 9); ctx.stroke(); } }   // spiral
        else if (i === 0) { for (let y = cy - R; y < cy + R; y += 18) { ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, 3, 0, 0, Math.PI * 2); ctx.stroke(); } }   // rings
        else { ctx.fillStyle = '#fffaf5'; for (let y = cy - R + 6; y < cy + R; y += 14) { ctx.strokeStyle = RED; ctx.beginPath(); ctx.ellipse(x + w * 0.5, y, w * 0.12, 3, 0, 0, Math.PI * 2); ctx.stroke(); } }
      });
      an[0] = [xs[1] + w * 0.5, cy - R * 0.55];
      an[1] = [xs[0] + w * 0.5, cy - R + 18 * Math.round(R / 18) + 3];
      an[2] = [xs[2] + w * 0.5, cy - R + 6 + 14 * Math.round((R * 1.2) / 14)];
      return an;
    },
    phl(cx, cy, R) {
      ctx.fillStyle = '#eef3ff'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const w = R * 0.5, cw = R * 0.16, an = [];
      [cx - R * 0.75, cx + R * 0.1].forEach((x, i) => {
        const seg = R * 0.7;
        for (let y = cy - R - (i ? seg / 2 : 0); y < cy + R; y += seg) {
          ctx.fillStyle = '#dfe9ff'; ctx.fillRect(x, y, w, seg); ctx.strokeStyle = '#2f6fb3'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, seg);
          ctx.fillStyle = '#2f6fb3'; for (let k = 1; k < 6; k++) { ctx.fillRect(x + (k * w) / 6 - 1.5, y - 2, 3, 4); }   // sieve plate pores
          // companion cell beside it, with a nucleus
          ctx.fillStyle = '#f3e9ff'; ctx.fillRect(x + w + 2, y + seg * 0.1, cw, seg * 0.8); ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 1.5; ctx.strokeRect(x + w + 2, y + seg * 0.1, cw, seg * 0.8);
          nucleus(x + w + 2 + cw / 2, y + seg * 0.5, cw * 0.32);
          if (i === 0 && !an[0] && y > cy - R * 0.4) { an[0] = [x + w / 2, y + seg * 0.5]; an[1] = [x + w * 0.5, y]; an[2] = [x + w + 2 + cw / 2, y + seg * 0.3]; }
        }
      });
      return an;
    },
    squ(cx, cy, R) {
      ctx.fillStyle = '#fdf2f8'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const s = R / 2.8, an = [];
      hexCells(cx, cy, R, s, s * 0.6).forEach(cl => {
        ctx.fillStyle = PINK2; poly(cl.pts); ctx.fill(); ctx.strokeStyle = '#be185d'; ctx.lineWidth = 1.2; ctx.stroke();
        nucleus(cl.x, cl.y, s * 0.18);
        if (!an[0] && Math.hypot(cl.x - cx, cl.y - cy) < s * 0.7) { an[1] = [cl.x, cl.y]; an[0] = [cl.x + s * 0.5, cl.y - s * 0.3]; }
      });
      return an;
    },
    cil(cx, cy, R) {
      ctx.fillStyle = '#fdf2f8'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const w = R / 4, top = cy - R * 0.55, bot = cy + R * 0.6, an = [];
      for (let x = cx - R; x < cx + R; x += w) {
        const gob = Math.abs(x - (cx + w * 0.5)) < 1;
        ctx.fillStyle = gob ? '#f5d0fe' : PINK; ctx.fillRect(x + 1, top, w - 2, bot - top); ctx.strokeStyle = '#be185d'; ctx.lineWidth = 1; ctx.strokeRect(x + 1, top, w - 2, bot - top);
        if (gob) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(x + w / 2, top + (bot - top) * 0.3, w * 0.36, (bot - top) * 0.26, 0, 0, Math.PI * 2); ctx.fill(); an[1] = [x + w / 2, top + (bot - top) * 0.3]; }
        else { ctx.strokeStyle = '#9d174d'; ctx.lineWidth = 1.2; for (let k = 1; k < 6; k++) { const xx = x + (k * w) / 6; ctx.beginPath(); ctx.moveTo(xx, top); ctx.quadraticCurveTo(xx + 3, top - 7, xx + 1, top - 13); ctx.stroke(); } }
        nucleus(x + w / 2, bot - (bot - top) * 0.22, w * 0.26);
        if (!an[0] && !gob && x > cx - R * 0.3) { an[0] = [x + w / 2, top - 8]; an[2] = [x + w / 2, bot - (bot - top) * 0.22]; }
      }
      ctx.fillStyle = '#9d174d'; ctx.fillRect(cx - R, bot, 2 * R, 4); an[3] = [cx - R * 0.4, bot + 2];
      return an;
    },
    blo(cx, cy, R) {
      ctx.fillStyle = '#fff6d6'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      seed = 7; const an = [], r = R / 9;
      for (let i = 0; i < 60; i++) {
        const x = cx + (rnd() * 2 - 1) * R, y = cy + (rnd() * 2 - 1) * R;
        if (Math.hypot(x - cx + R * 0.3, y - cy + R * 0.1) < r * 2.4 || Math.hypot(x - cx - R * 0.35, y - cy - R * 0.35) < r * 2.4) continue;
        ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f38b8e'; ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, Math.PI * 2); ctx.fill();
        if (!an[0] && Math.hypot(x - cx - R * 0.2, y - cy + R * 0.45) < R * 0.3) an[0] = [x, y];
      }
      [[cx - R * 0.3, cy - R * 0.1], [cx + R * 0.35, cy + R * 0.35]].forEach(([x, y]) => {
        ctx.fillStyle = '#ede0f5'; ctx.beginPath(); ctx.arc(x, y, r * 1.7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = NUC; [[-0.5, -0.3], [0.3, -0.4], [0.1, 0.45]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, r * 0.55, 0, Math.PI * 2); ctx.fill(); });
      });
      an[1] = [cx - R * 0.3, cy - R * 0.1];
      ctx.fillStyle = '#a855f7'; [[0.05, 0.62], [0.12, 0.55], [0.6, -0.2], [-0.6, 0.5]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(cx + dx * R, cy + dy * R, 2.4, 0, Math.PI * 2); ctx.fill(); });
      an[2] = [cx + 0.05 * R, cy + 0.62 * R]; an[3] = [cx - R * 0.72, cy - R * 0.62];
      an[0] = an[0] || [cx + R * 0.2, cy - R * 0.45];
      return an;
    },
    bon(cx, cy, R) {
      ctx.fillStyle = '#efe6dc'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const an = [], os = [[cx - R * 0.35, cy - R * 0.2, R * 0.5], [cx + R * 0.45, cy + R * 0.35, R * 0.45], [cx + R * 0.4, cy - R * 0.6, R * 0.35]];
      os.forEach(([x, y, rr], i) => {
        for (let k = 5; k >= 1; k--) { ctx.fillStyle = k % 2 ? '#e8dccd' : '#ddcdb9'; ctx.beginPath(); ctx.arc(x, y, rr * k / 5, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = '#7a4b2a'; ctx.beginPath(); ctx.arc(x, y, rr * 0.16, 0, Math.PI * 2); ctx.fill();
        for (let k = 2; k <= 4; k++) for (let a = 0; a < Math.PI * 2; a += Math.PI / (k + 1)) {
          const lx = x + Math.cos(a + k) * rr * (k / 5 + 0.1), ly = y + Math.sin(a + k) * rr * (k / 5 + 0.1);
          ctx.fillStyle = '#5b3a24'; ctx.beginPath(); ctx.ellipse(lx, ly, 3.2, 1.8, a + k, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(91,58,36,0.5)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + Math.cos(a + k) * 6, ly + Math.sin(a + k) * 6); ctx.stroke();
          if (i === 0 && k === 3 && !an[2]) an[2] = [lx, ly];
        }
        if (i === 0) { an[0] = [x, y]; an[1] = [x + rr * 0.9, y + rr * 0.15]; }
      });
      return an;
    },
    car(cx, cy, R) {
      ctx.fillStyle = '#dde4f7'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      seed = 11; const an = [];
      for (let i = 0; i < 16; i++) {
        const x = cx + (rnd() * 2 - 1) * R * 0.95, y = cy + (rnd() * 2 - 1) * R * 0.95, a = rnd() * Math.PI, two = rnd() > 0.5;
        (two ? [-1, 1] : [0]).forEach(sg => {
          const xx = x + Math.cos(a) * sg * 11, yy = y + Math.sin(a) * sg * 11;
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(xx, yy, 11, 8, a, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#8b5cf6'; ctx.beginPath(); ctx.ellipse(xx, yy, 7, 5, a, 0, Math.PI * 2); ctx.fill(); nucleus(xx, yy, 2.4, '#4c1d95');
          if (!an[1] && Math.hypot(xx - cx, yy - cy) < R * 0.35) an[1] = [xx, yy];
        });
      }
      an[0] = [cx - R * 0.5, cy + R * 0.55]; an[1] = an[1] || [cx, cy];
      return an;
    },
    ske(cx, cy, R) {
      ctx.fillStyle = '#fbe3ea'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const h = R / 2.6, an = [];
      for (let y = cy - R; y < cy + R; y += h) {
        ctx.fillStyle = '#f1a7bd'; ctx.fillRect(cx - R, y + 2, 2 * R, h - 4);
        ctx.strokeStyle = 'rgba(136,19,55,0.55)'; ctx.lineWidth = 1; for (let x = cx - R; x < cx + R; x += 5) { ctx.beginPath(); ctx.moveTo(x, y + 3); ctx.lineTo(x, y + h - 3); ctx.stroke(); }
        for (let x = cx - R + 10; x < cx + R; x += R * 0.38) { ctx.fillStyle = NUC; ctx.beginPath(); ctx.ellipse(x + (hash(x, y) - 0.5) * 20, y + 5, 7, 2.6, 0, 0, Math.PI * 2); ctx.fill(); }
        if (!an[0] && y > cy - h) { an[0] = [cx + R * 0.1, y + h / 2]; an[1] = [cx - R + 10 + R * 0.38, y + 5]; an[2] = [cx - R * 0.4, y + h * 0.7]; }
      }
      return an;
    },
    smo(cx, cy, R) {
      ctx.fillStyle = '#fbe3ea'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const h = R / 4.5, an = [];
      for (let row = 0, y = cy - R; y < cy + R + h; y += h * 0.8, row++) for (let x = cx - R - (row % 2) * R * 0.4; x < cx + R; x += R * 0.8) {
        ctx.fillStyle = row % 2 ? '#f1a7bd' : '#f4b8ca'; ctx.strokeStyle = '#be185d'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + R * 0.4, y - h * 0.6, x + R * 0.8, y); ctx.quadraticCurveTo(x + R * 0.4, y + h * 0.6, x, y); ctx.fill(); ctx.stroke();
        ctx.fillStyle = NUC; ctx.beginPath(); ctx.ellipse(x + R * 0.4, y, 8, 2.8, 0, 0, Math.PI * 2); ctx.fill();
        if (!an[0] && y > cy - h && x > cx - R * 0.5) { an[0] = [x + R * 0.2, y]; an[1] = [x + R * 0.4, y]; }
      }
      return an;
    },
    crd(cx, cy, R) {
      ctx.fillStyle = '#fbe3ea'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const h = R / 3.2, an = [];
      for (let y = cy - R, row = 0; y < cy + R; y += h, row++) {
        ctx.fillStyle = '#ee9fb6'; ctx.fillRect(cx - R, y + 3, 2 * R, h - 6);
        ctx.strokeStyle = 'rgba(136,19,55,0.45)'; ctx.lineWidth = 1; for (let x = cx - R; x < cx + R; x += 5) { ctx.beginPath(); ctx.moveTo(x, y + 4); ctx.lineTo(x, y + h - 4); ctx.stroke(); }
        // branches down to the next fibre
        const bx = cx - R * 0.55 + (row % 2) * R * 0.7; ctx.fillStyle = '#ee9fb6'; ctx.beginPath(); ctx.moveTo(bx, y + h - 4); ctx.lineTo(bx + 18, y + h - 4); ctx.lineTo(bx + 34, y + h + 4); ctx.lineTo(bx + 16, y + h + 4); ctx.fill();
        if (!an[1] && y > cy - h) an[1] = [bx + 17, y + h];
        for (let x = cx - R + (row % 2) * 30; x < cx + R; x += R * 0.62) {
          ctx.fillStyle = '#7f1d1d'; ctx.fillRect(x, y + 3, 3, h - 6);   // intercalated disc
          nucleus(x + R * 0.31, y + h / 2, 4.5);
          if (!an[0] && y > cy - h && x > cx - R * 0.5) { an[0] = [x + 1.5, y + h / 2]; an[2] = [x + R * 0.31, y + h / 2]; }
        }
      }
      return an;
    },
    ner(cx, cy, R) {
      ctx.fillStyle = '#f6eef8'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const bx = cx - R * 0.35, by = cy - R * 0.2, an = [];
      ctx.strokeStyle = '#7e22ce'; ctx.lineCap = 'round';
      for (let k = 0; k < 7; k++) { const a = Math.PI * 0.55 + k * 0.33, l = R * (0.3 + 0.08 * (k % 3)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by); const ex = bx + Math.cos(a) * l * 1.2, ey = by - Math.sin(a) * l; ctx.lineTo(ex, ey); ctx.stroke(); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 8, ey - 8); ctx.moveTo(ex, ey); ctx.lineTo(ex + 6, ey - 10); ctx.stroke(); if (k === 2) an[0] = [ex, ey]; }
      // axon to the lower right, with myelin
      const ax = (t) => [bx + (cx + R * 0.85 - bx) * t, by + (cy + R * 0.55 - by) * t];
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by); const e = ax(1); ctx.lineTo(e[0], e[1]); ctx.stroke();
      for (let t = 0.18; t < 0.95; t += 0.16) { const p = ax(t), q = ax(t + 0.12); ctx.strokeStyle = '#f5d76e'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      ctx.strokeStyle = '#7e22ce'; ctx.lineWidth = 1.5; [[-10, 6], [4, 12], [12, -2]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] + dx, e[1] + dy); ctx.stroke(); });
      ctx.lineCap = 'butt';
      ctx.fillStyle = '#c084fc'; ctx.beginPath(); ctx.arc(bx, by, R * 0.17, 0, Math.PI * 2); ctx.fill(); nucleus(bx, by, R * 0.065, '#4c1d95');
      an[1] = [bx + R * 0.1, by + R * 0.06]; const m = ax(0.5); an[3] = [m[0], m[1]]; const a2 = ax(0.82); an[2] = [a2[0] + 4, a2[1] - 2];
      return an;
    },
  };

  function draw(cx0, W, H) {
    ctx = cx0; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const d = TIS[S.kind][S.t], small = W < 640, labW = small ? 118 : 190;
    const R = Math.min((H - 30) / 2, (W - labW - 40) / 2), cx = 14 + R + (small ? 0 : Math.max(0, (W - labW - 2 * R - 60) / 3)), cy = H / 2 - 4;
    seed = 5;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const an = DRAW[S.t](cx, cy, R);
    ctx.restore();
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    text(ctx, L(T.ns), cx, H - 6, { size: 10, align: 'center', color: c.text3 });
    if (!S.labels) return;
    // labels in a column on the right, ordered top to bottom by their anchor, leader lines to the parts
    const items = d.lab.map((l, i) => ({ l: L(l), a: an[i] || [cx, cy] })).sort((p, q) => p.a[1] - q.a[1]);
    const lx = cx + R + 22, gap = Math.min(54, (2 * R) / items.length), y0 = cy - gap * (items.length - 1) / 2;
    items.forEach((it, i) => {
      const y = y0 + i * gap;
      // a dark line with a light edge reads on both the pale slide and the stage
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(it.a[0], it.a[1]); ctx.lineTo(lx - 6, y); ctx.stroke();
      ctx.strokeStyle = '#111827'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#111827'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(it.a[0], it.a[1], 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      wrap(it.l, lx, y + 4, W - lx - 8, small ? 11 : 12);
    });
  }
  function wrap(s, x, y, maxW, size) {
    ctx.font = '700 ' + size + 'px system-ui, sans-serif';
    const words = s.split(' '), lines = []; let line = '';
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    lines.push(line);
    lines.forEach((ln, i) => text(ctx, ln, x, y + (i - (lines.length - 1) / 2) * (size + 3), { size, weight: 700, color: c.ink }));
  }

  window.Tissues = { S, TIS, update, set(o) { Object.assign(S, o); build(); if (o.t) segT.set(o.t); update(); } };
  build(); update();
});
