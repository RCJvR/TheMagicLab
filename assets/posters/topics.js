/* The Magic Lab — the topics on subjects.html, one poster each, per grade and subject.
   A topic: [name, drawing (assets/posters/drawings.js), the drawing's starting value, 1 = fill the poster, lessons].
   Lessons are the site's fixed ids: mm: Math Magician, ss: Science Sage, cc: Computer Codex, cj: Code Conjurer
   (grade and lesson title), dd: a Drawing Druid chapter. After changing them run  node scripts/check-posters.js  */
window.ML_TOPICS = {
 10: {
  maths: [
   ["Expressions and surds","area",0.6,0,["mm:10:100","mm:10:101","mm:10:102","mm:10:103","mm:10:104"]],
   ["Exponents","pow2",0.65,0,["mm:10:200","mm:10:201","mm:10:202","mm:10:203"]],
   ["Number patterns","match",0.6,0,["mm:10:300","mm:10:301","mm:10:302"]],
   ["Equations and inequalities","simul",0.75,1,["mm:10:400","mm:10:401","mm:10:402","mm:10:403"]],
   ["Trigonometry 1","ratio",0.45,0,["mm:10:500","mm:10:501","mm:10:502","mm:10:503"]],
   ["Functions","parab",0.65,1,["mm:10:600","mm:10:601","mm:10:602","mm:10:603"]],
   ["Euclidean geometry 1","midpt",0.4,0,["mm:10:700","mm:10:701","mm:10:702","mm:10:703"]],
   ["Analytical geometry","dist",0.6,0,["mm:10:800","mm:10:801","mm:10:802","mm:10:803"]],
   ["Finance and growth","simp",0.65,0,["mm:10:900","mm:10:901","mm:10:902","mm:10:903"]],
   ["Statistics","box",0.8,0,["mm:10:1000","mm:10:1001","mm:10:1002","mm:10:1003"]],
   ["Trigonometry 2","bearing",0.16,0,["mm:10:1100","mm:10:1101","mm:10:1102","mm:10:1103"]],
   ["Euclidean geometry 2","pgram",0.8,0,["mm:10:1200","mm:10:1201","mm:10:1202","mm:10:1203"]],
   ["Measurement","scale",0.5,0,["mm:10:1300","mm:10:1301","mm:10:1302","mm:10:1303"]],
   ["Probability","venn",0.5,0,["mm:10:1400","mm:10:1401","mm:10:1402","mm:10:1403"]]
  ],
  phys: [
   ["Vectors and scalars","walk",0.5,0,["ss:10:physics/vectors-scalars"]],
   ["Motion in one dimension","phys:2",0.5,0,["ss:10:physics/motion-1d"]],
   ["Energy","pend",0.8,0,["ss:10:physics/energy"]],
   ["Waves, sound and light","wave",0.45,1,["ss:10:physics/waves-sound-light"]],
   ["Electro&shy;statics","share",0.75,0,["ss:10:physics/electrostatics"]],
   ["Electric circuits","par",0.6,0,["ss:10:physics/circuits"]],
   ["Classifying matter","kinds",0.9,0,["ss:10:chemistry/classification-matter"]],
   ["Atomic structure","bohr",0.52,0,["ss:10:chemistry/atomic-structure"]],
   ["The periodic table","ptab",0.5,0,["ss:10:chemistry/periodic-table"]],
   ["Chemical bonding","bond",0.4,0,["ss:10:chemistry/chemical-bonding"]],
   ["Forces between molecules","states",0.5,0,["ss:10:chemistry/intermolecular-forces"]],
   ["Physical and chemical change","change",0.9,0,["ss:10:chemistry/physical-chemical-change"]],
   ["Balancing equations","balance",0.9,0,["ss:10:chemistry/representing-chemical-change"]],
   ["Reactions in water","precip",0.6,0,["ss:10:chemistry/reactions-aqueous-solution"]],
   ["Stoichio&shy;metry","mole",0.5,0,["ss:10:chemistry/stoichiometry"]],
   ["The hydro&shy;sphere","wcycle",0.6,0,["ss:10:chemistry/hydrosphere"]]
  ],
  life: [
   ["Chemistry of life","enzyme",0.45,0,["ss:10:life/chemistry-of-life"]],
   ["The cell","cell",0.55,0,["ss:10:life/cell-structure"]],
   ["Mitosis","mito",0.5,0,["ss:10:life/cell-division-mitosis"]],
   ["Plant and animal tissues","stoma",0.7,1,["ss:10:life/plant-animal-tissues"]],
   ["Transport in plants","xylem",0.6,0,["ss:10:life/transport-in-plants"]],
   ["Skeleton and muscles","arm",0.3,0,["ss:10:life/support-systems-animals"]],
   ["Heart and blood","heart",0.9,0,["ss:10:life/transport-in-mammals"]],
   ["Ecosystems","pyr",0.4,0,["ss:10:life/biosphere-ecosystems"]],
   ["Biodiversity and classification","classif",0.6,0,["ss:10:life/biodiversity-classification"]],
   ["History of life on Earth","clock",0.55,0,["ss:10:life/history-of-life"]]
  ],
  it: [
   ["What Java does","java",0.9,0,["cj:10:What is Java?"]],
   ["Bits, bytes and number systems","bits",0.65,0,["cc:10:it-caps/bits-bytes-and-number-systems"]],
   ["Algorithms","algo",0.45,0,["cc:10:it-caps/what-is-an-algorithm","cc:10:it-caps/software-engineering-principles-solving-real-problems","cc:10:it-ieb/computational-thinking","cc:10:it-ieb/user-interface-design-and-testing"]],
   ["Variables and data types","vars",0.1,0,["cj:10:Variables and Data Types","cc:10:it-caps/variables-data-types-and-operators"]],
   ["Operators","mod",0.6,0,["cj:10:Operators and Expressions","cc:10:it-ieb/data-types-operators-and-boolean-logic"]],
   ["If, else and switch","branch",0.65,0,["cj:10:if / else if / else","cj:10:switch Statement","cc:10:it-caps/conditionals-loops-and-events","cc:10:it-ieb/selection-and-looping-algorithms"]],
   ["For loops","forl",0.65,0,["cj:10:for Loop"]],
   ["While loops","whil",0.55,0,["cj:10:while and do-while Loops"]],
   ["Arrays","arr",0.6,0,["cj:10:1D Arrays"]],
   ["Strings","str",0.05,0,["cj:10:String Methods"]],
   ["Methods","meth",0.5,0,["cj:10:Writing and Calling Methods","cc:10:it-ieb/methods-objects-and-passing-data"]],
   ["Hardware","hard",0.6,0,["cc:10:it-caps/what-is-information-technology","cc:10:it-caps/hardware-in-depth-and-computer-management","cc:10:it-ieb/hardware-software-and-computer-types","cc:10:it-ieb/inside-the-system-unit","cc:10:it-ieb/operating-systems-and-system-software","cc:10:it-ieb/managing-and-securing-your-computer"]],
   ["File storage","files",0.6,0,["cc:10:it-caps/file-management-and-data-storage","cc:10:it-ieb/introduction-to-databases-and-sql"]],
   ["Networks","topo",0.1,0,["cc:10:it-caps/networks-and-electronic-communication","cc:10:it-ieb/networking-fundamentals","cc:10:it-ieb/getting-online-and-communicating-responsibly"]],
   ["Licences and piracy","lic",0.6,0,["cc:10:it-caps/licensing-piracy-and-the-digital-divide","cc:10:it-ieb/using-computers-responsibly"]],
   ["The web and HTML","html",0.9,0,["cc:10:it-caps/the-web-search-and-evaluating-sources","cc:10:it-caps/introduction-to-html","cc:10:it-ieb/website-design-and-effective-searching"]]
  ],
  cat: [
   ["What is a computer system?","ipo",0.3,0,["cc:10:cat-caps/what-is-a-computer-system","cc:10:cat-ieb/computer-systems-and-computer-types"]],
   ["Hardware","hard",0.6,0,["cc:10:cat-caps/hardware-essentials-input-output-storage-and-processing","cc:10:cat-ieb/input-output-and-storage-devices"]],
   ["System and application software","layer",0.4,0,["cc:10:cat-caps/system-software-vs-application-software","cc:10:cat-ieb/software-licensing-and-the-operating-system"]],
   ["Files and folders","tree",0.6,0,["cc:10:cat-caps/organising-files-and-folders","cc:10:cat-ieb/windows-basics-and-file-organisation"]],
   ["Networks","topo",0.1,0,["cc:10:cat-caps/networks-connecting-computers-together","cc:10:cat-ieb/types-of-networks"]],
   ["The internet and searching","search",0.6,0,["cc:10:cat-caps/the-internet-the-web-and-search-engines","cc:10:cat-ieb/the-web-browsers-and-online-services"]],
   ["Online safety","phish",0.05,0,["cc:10:cat-caps/e-communication-netiquette-and-online-safety","cc:10:cat-ieb/e-communication-and-netiquette"]],
   ["Office programs","sheet",0.7,0,["cc:10:cat-caps/word-processing-spreadsheet-and-presentation-theory"]],
   ["Finding good information","trust",0.6,0,["cc:10:cat-caps/finding-evaluating-and-presenting-information","cc:10:cat-ieb/finding-sifting-and-presenting-information"]],
   ["Ergonomics and green computing","ergo",0.95,0,["cc:10:cat-caps/ergonomics-green-computing-and-digital-citizenship","cc:10:cat-ieb/digital-citizenship-society-ethics-and-safety"]]
  ],
  egd: [
   ["Drawing techniques","ltypes",0.6,0,["dd:drawing-techniques"]],
   ["Freehand drawing","free",0.95,0,["dd:freehand-drawing"]],
   ["Geometric constructions","hexa",0.95,0,["dd:geometric-constructions"]],
   ["Orthographic projection","ortho",0.1,0,["dd:orthographic-projection"]],
   ["Isometric drawing","egd:2",0.55,0,["dd:isometric-drawing"]],
   ["Solid geometry","egd:0",0.65,0,["dd:solid-geometry"]],
   ["Descriptive geometry","egd:1",0.5,0,["dd:descriptive-geometry"]],
   ["Civil drawing","plan",0.3,0,["dd:civil-drawing"]],
   ["One-point perspective","egd:3",0.62,0,["dd:perspective-drawing"]],
   ["Electrical drawing","egd:5",0.1,0,["dd:electrical-drawing"]],
   ["Mechanical analysis","tol",0.6,0,["dd:mechanical-analytical"]],
   ["Civil analysis","cont",0.6,0,["dd:civil-analytical"]]
  ],
 },
 11: {
  maths: [
   ["Exponents and surds","spiral",0.95,0,["mm:11:100","mm:11:101","mm:11:102"]],
   ["Equations and inequalities","disc",0.25,1,["mm:11:200","mm:11:201","mm:11:202","mm:11:203"]],
   ["Quadratic patterns","hand",0.6,0,["mm:11:300","mm:11:301","mm:11:302"]],
   ["Analytical geometry","incl",0.75,1,["mm:11:400","mm:11:401","mm:11:402"]],
   ["Functions","hyper",0.65,1,["mm:11:500","mm:11:501","mm:11:502","mm:11:503"]],
   ["Trigonometry","arear",0.5,0,["mm:11:600","mm:11:601","mm:11:602"]],
   ["Measurement","csc",0.5,0,["mm:11:700","mm:11:701","mm:11:702","mm:11:703"]],
   ["Circle geometry","circ",0.6,0,["mm:11:800","mm:11:801","mm:11:802","mm:11:803","mm:11:804"]],
   ["Finance: growth and decay","deprec",0.4,0,["mm:11:900","mm:11:901","mm:11:902","mm:11:903"]],
   ["Probability","indep",0.4,0,["mm:11:1000","mm:11:1001","mm:11:1002","mm:11:1003"]],
   ["Statistics","sd",0.5,0,["mm:11:1100","mm:11:1101","mm:11:1102","mm:11:1103"]],
   ["Linear programming","lp",0.84,0,["mm:11:1200","mm:11:1201"]]
  ],
  phys: [
   ["Vectors in two dimensions","resolve",0.6,0,["ss:11:physics/vectors-2d"]],
   ["Newton’s laws","incline",0.5,0,["ss:11:physics/newtons-laws"]],
   ["Momentum and impulse","phys:0",0.25,0,["ss:11:physics/momentum-impulse"]],
   ["Work, energy and power","work",0.2,0,["ss:11:physics/work-energy-power"]],
   ["Electro&shy;statics","coul",0.5,1,["ss:11:physics/electrostatics"]],
   ["Electric circuits","ohm",0.6,0,["ss:11:physics/electric-circuits"]],
   ["Electro&shy;magnetic induction","solen",0.7,0,["ss:11:physics/electromagnetic-induction"]],
   ["Light and optics","snell",0.4,0,["ss:11:physics/optical-phenomena"]],
   ["Forces between molecules","hbond",0.1,0,["ss:11:chemistry/intermolecular-forces"]],
   ["Ideal gases","boyle",0.35,0,["ss:11:chemistry/ideal-gases"]],
   ["Quantitative chemistry","limit",0.5,0,["ss:11:chemistry/stoichiometry"]],
   ["Acids and bases","phys:7",0.49,0,["ss:11:chemistry/acids-bases"]],
   ["Redox reactions","redox",0.5,0,["ss:11:chemistry/redox"]],
   ["Energy and chemical change","activ",0.45,1,["ss:11:chemistry/energy-chemical-change"]],
   ["Rate of reaction","maxw",0.6,0,["ss:11:chemistry/rate-of-reaction"]],
   ["Chemical equilibrium","phys:6",0.25,0,["ss:11:chemistry/chemical-equilibrium"]]
  ],
  life: [
   ["Micro-organisms","microbes",0.1,0,["ss:11:life/microorganisms-classification"]],
   ["Plant diversity","plants",0.6,0,["ss:11:life/biodiversity-plants"]],
   ["Reproduction in plants","flower",0.6,0,["ss:11:life/reproduction-plants"]],
   ["Animal diversity","animals",0.9,0,["ss:11:life/biodiversity-animals"]],
   ["Photo&shy;synthesis","photo",0.6,0,["ss:11:life/photosynthesis"]],
   ["Animal nutrition","villi",0.6,1,["ss:11:life/animal-nutrition"]],
   ["Respiration","atp",0.1,0,["ss:11:life/respiration"]],
   ["Gas exchange","lungs",0.9,0,["ss:11:life/gas-exchange"]],
   ["Excretion","neph",0.6,0,["ss:11:life/excretion"]],
   ["Population ecology","logis",0.55,0,["ss:11:life/population-ecology"]],
   ["Human impact","co2",0.95,0,["ss:11:life/human-impact-environment"]]
  ],
  it: [
   ["2D arrays","grid2",0.6,0,["cj:11:2D Arrays"]],
   ["Bubble sort","it:0",0.45,1,["cj:11:Bubble Sort"]],
   ["Linear and binary search","it:1",0.5,0,["cj:11:Linear and Binary Search"]],
   ["Classes and objects","it:2",0.6,0,["cj:11:Classes and Objects","cc:11:it-caps/introduction-to-oop-and-gui-programming","cc:11:it-ieb/computational-thinking-with-objects","cc:11:it-ieb/boolean-logic-and-designing-classes"]],
   ["Arrays of objects","objs",0.5,0,["cj:11:Arrays of Objects","cc:11:it-ieb/representing-data-and-data-structures"]],
   ["Private fields","priv",0.7,0,["cj:11:private Fields and Getters / Setters"]],
   ["Text files","text",0.5,0,["cc:11:it-caps/arrays-loops-and-file-handling","cc:11:it-ieb/passing-data-persistence-and-algorithms"]],
   ["Debugging and tools","gui",0.6,0,["cc:11:it-caps/variables-decisions-and-debugging","cc:11:it-caps/software-engineering-and-problem-solving-tools","cc:11:it-ieb/storage-compared-and-programming-tools"]],
   ["Inside the motherboard","mobo",0.1,0,["cc:11:it-caps/inside-the-motherboard","cc:11:it-ieb/cpu-design-and-the-machine-cycle"]],
   ["Operating systems","cat:1",0.6,0,["cc:11:it-caps/operating-systems-and-virtualisation"]],
   ["Security threats","threat",0.6,0,["cc:11:it-caps/computer-management-and-security-threats","cc:11:it-ieb/threats-to-data-integrity-and-security","cc:11:it-ieb/search-errors-and-data-validation"]],
   ["Network topology","topo",0.5,0,["cc:11:it-caps/networks-topology-and-innovation","cc:11:it-ieb/lan-and-wan-configuration"]],
   ["Secure communi&shy;cation","caes",0.12,0,["cc:11:it-caps/mobile-wireless-and-secure-communication"]],
   ["Databases","it:7",0.1,0,["cc:11:it-caps/databases-from-concepts-to-programming","cc:11:it-caps/relational-database-design","cc:11:it-ieb/databases-sql-and-software-quality"]],
   ["Web, careers and ethics","soc",0.6,0,["cc:11:it-caps/the-web-careers-and-ethics","cc:11:it-ieb/multimedia-and-the-evolving-web","cc:11:it-ieb/cybercrime-and-the-changing-workplace"]]
  ],
  cat: [
   ["Hardware and storage","files",0.6,0,["cc:11:cat-caps/extending-hardware-knowledge","cc:11:cat-ieb/devices-for-every-user"]],
   ["Inside the system unit","mobo",0.1,0,["cc:11:cat-caps/inside-the-system-unit-storage-and-processing","cc:11:cat-ieb/storage-the-system-unit-and-troubleshooting"]],
   ["Software and cloud storage","cloud",0.6,0,["cc:11:cat-caps/software-cloud-storage-and-computer-management","cc:11:cat-ieb/software-installation-and-management","cc:11:cat-ieb/windows-features-and-file-sharing","cc:11:cat-ieb/cloud-iot-and-web-applications"]],
   ["Local networks","topo",0.1,0,["cc:11:cat-caps/lans-wlans-and-network-components","cc:11:cat-ieb/network-security-and-topologies"]],
   ["Spreadsheets","cond",0.4,0,["cc:11:cat-caps/spreadsheet-skills-conditional-formatting-functions-and-charts"]],
   ["Databases","it:7",0.1,0,["cc:11:cat-caps/introduction-to-databases"]],
   ["HTML and web design","html",0.9,0,["cc:11:cat-caps/html-and-web-design-basics"]],
   ["Digital communi&shy;cation","comm",0.1,0,["cc:11:cat-caps/digital-communication-and-online-services","cc:11:cat-ieb/mobile-internet-and-digital-communication"]],
   ["Quality of information","trust",0.9,0,["cc:11:cat-caps/evaluating-information-quality","cc:11:cat-ieb/browser-privacy-and-effective-searching","cc:11:cat-ieb/preparing-for-the-pat"]],
   ["Security and ethics","threat",0.6,0,["cc:11:cat-caps/security-ethics-and-the-changing-workplace","cc:11:cat-ieb/economy-security-and-data-integrity"]]
  ],
  egd: [
   ["Mechanical assemblies","bolt",0.5,0,["dd:mechanical-assemblies"]],
   ["Loci and cams","cam",0.3,0,["dd:loci"]],
   ["Developments","dev",0.75,0,["dd:interpenetration-development"]],
   ["Transition pieces","trans",0.8,0,["dd:transition-pieces"]],
   ["Two-point perspective","persp2",0.05,0,["dd:perspective-drawing-2"]],
   ["Sectioned isometric","isosec",0.9,0,["dd:isometric-drawing-2"]],
   ["Civil construction","stair",0.4,0,["dd:civil-drawing-2"]],
   ["Mechanical analysis","tol",0.6,0,["dd:mechanical-analytical"]],
   ["Civil analysis","cont",0.6,0,["dd:civil-analytical"]]
  ],
 },
 12: {
  maths: [
   ["Sequences and series","maths:0",0.45,0,["mm:12:100","mm:12:101","mm:12:102","mm:12:103"]],
   ["Functions and logarithms","maths:1",0.35,1,["mm:12:200","mm:12:201","mm:12:202","mm:12:203","mm:12:204"]],
   ["Finance: annuities","maths:2",0.35,1,["mm:12:300","mm:12:301","mm:12:302","mm:12:303","mm:12:304"]],
   ["Trigonometry","maths:3",0.36,0,["mm:12:400","mm:12:401","mm:12:402","mm:12:403","mm:12:404","mm:12:405"]],
   ["Polynomials","maths:4",0.72,1,["mm:12:500","mm:12:501","mm:12:502","mm:12:503","mm:12:504"]],
   ["Differential calculus","maths:5",0.18,1,["mm:12:600","mm:12:601","mm:12:602","mm:12:603"]],
   ["Circles","maths:6",0.14,1,["mm:12:700","mm:12:701","mm:12:702","mm:12:703","mm:12:704"]],
   ["Euclidean geometry","maths:7",0.66,0,["mm:12:800","mm:12:801","mm:12:802","mm:12:803"]],
   ["Statistics","maths:8",0.25,0,["mm:12:900","mm:12:901","mm:12:902"]],
   ["Probability and counting","maths:9",0.66,0,["mm:12:1000","mm:12:1001","mm:12:1002","mm:12:1003"]]
  ],
  phys: [
   ["Momentum and impulse","phys:0",0.25,0,["ss:12:physics/momentum-newton2"]],
   ["Vertical projectiles","phys:1",0.4,0,["ss:12:physics/vertical-projectile"]],
   ["Motion graphs","phys:2",0.5,0,["ss:12:physics/motion-graphs-bounces"]],
   ["Gravitation","phys:3",0.55,1,["ss:12:physics/gravitation"]],
   ["The Doppler effect","phys:4",0.62,1,["ss:12:physics/doppler-effect"]],
   ["Organic chemistry","phys:5",0.45,0,["ss:12:chemistry/organic-chemistry","ss:12:chemistry/iupac-naming","ss:12:chemistry/vapour-pressure-investigations","ss:12:chemistry/organic-reactions"]],
   ["Chemical equilibrium","phys:6",0.25,0,["ss:12:chemistry/equilibrium-calculations","ss:12:chemistry/chemical-industry","ss:12:chemistry/fertiliser-industry"]],
   ["Acids and bases","phys:7",0.49,0,["ss:12:chemistry/acids-bases-gr12"]],
   ["Electrochemistry","phys:8",0.4,0,["ss:12:chemistry/electrochemistry","ss:12:chemistry/electrolysis-industry","ss:12:chemistry/faraday-calculations"]],
   ["Electric circuits","phys:9",0.3,0,["ss:12:physics/electric-circuits-gr12"]],
   ["Electrodynamics","phys:10",0.17,0,["ss:12:physics/electrodynamics","ss:12:physics/electrodynamics-direction-rules"]],
   ["Photoelectric effect","phys:11",0.6,0,["ss:12:physics/photoelectric-effect"]]
  ],
  life: [
   ["DNA: the code of life","life:0",0.1,1,["ss:12:life/dna-code-of-life","ss:12:life/genetic-engineering"]],
   ["Protein synthesis","life:1",0.6,0,["ss:12:life/protein-synthesis"]],
   ["Meiosis","life:2",0.5,0,["ss:12:life/meiosis"]],
   ["Human reproduction","life:3",0.5,0,["ss:12:life/reproduction-vertebrates","ss:12:life/human-reproduction","ss:12:life/gametogenesis-puberty","ss:12:life/contraception"]],
   ["Genetics and inheritance","life:4",0.1,0,["ss:12:life/genetics-inheritance","ss:12:life/dihybrid-pedigrees","ss:12:life/prenatal-diagnosis"]],
   ["Nervous system and senses","life:5",0.5,0,["ss:12:life/nervous-system-senses","ss:12:life/neurons-myelin","ss:12:life/brain-eye-ear-disorders"]],
   ["Endocrine system","life:6",0.85,0,["ss:12:life/human-endocrine-system"]],
   ["Homeostasis","life:7",0.85,0,["ss:12:life/homeostasis","ss:12:life/homeostasis-co2-salts","ss:12:life/osmoregulation-excretion"]],
   ["Plant responses","life:8",0.15,0,["ss:12:life/plant-responses","ss:12:life/plant-hormones-defence"]],
   ["Natural selection","life:9",0.45,0,["ss:12:life/darwinism-natural-selection","ss:12:life/adaptation-starvation","ss:12:life/population-genetics"]],
   ["Human evolution","life:10",0.95,0,["ss:12:life/evolution-human-evolution","ss:12:life/recent-hominids","ss:12:life/phylogenetics"]],
   ["Ecology","pyr",0.4,0,["ss:12:life/food-webs-niches","ss:12:life/sampling-population-size","ss:12:life/nature-based-farming"]]
  ],
  it: [
   ["Inheritance","it:3",0.95,0,["cj:12:Inheritance","cc:12:it-caps/oop-classes-objects-and-method-types","cc:12:it-ieb/complex-problem-solving-with-inheritance"]],
   ["Polymorphism","it:4",0.4,0,["cj:12:Polymorphism and @Override","cc:12:it-ieb/advanced-data-structures-and-inheritance"]],
   ["Exceptions","it:5",0.5,0,["cj:12:try / catch / finally","cc:12:it-ieb/persistence-with-json-and-array-algorithms"]],
   ["Recursion","it:6",0.9,0,["cj:12:Recursion"]],
   ["Relational database design","norm",0.9,0,["cc:12:it-caps/relational-database-design-g12","cc:12:it-ieb/designing-and-querying-multi-table-databases"]],
   ["Databases and SQL","sql",0.5,0,["cc:12:it-caps/programming-with-relational-databases","cc:12:it-caps/2d-arrays-and-advanced-sql"]],
   ["Big data and mining","big",0.7,0,["cc:12:it-caps/big-data-data-mining-and-the-semantic-web","cc:12:it-ieb/data-strategy-warehousing-mining-and-nosql"]],
   ["Mobile technology","mob",0.6,0,["cc:12:it-caps/mobile-technology-and-performance","cc:12:it-ieb/making-informed-hardware-decisions","cc:12:it-ieb/global-challenges-and-green-computing"]],
   ["Cloud and virtual computers","virt",0.6,0,["cc:12:it-caps/cloud-computing-and-virtualisation","cc:12:it-ieb/distributed-processing-and-cloud-extension","cc:12:it-ieb/cloud-services-security-and-digital-currency"]],
   ["Network security","fire",0.6,0,["cc:12:it-caps/setting-up-a-network-and-staying-secure","cc:12:it-caps/managing-and-protecting-data","cc:12:it-ieb/identifying-and-solving-security-risks"]],
   ["Software method&shy;ologies","sprint",0.4,0,["cc:12:it-caps/software-engineering-methodologies"]],
   ["Cybercrime","phish",0.05,0,["cc:12:it-caps/cybercriminals-and-cybercrime","cc:12:it-ieb/law-privacy-and-digital-responsibility"]],
   ["How the web works","pack",0.45,0,["cc:12:it-caps/how-the-web-actually-works","cc:12:it-ieb/the-deep-web-and-anonymous-browsing"]]
  ],
  cat: [
   ["Choosing the right system","cat:0",0.6,0,["cc:12:cat-caps/choosing-the-right-system-for-every-user","cc:12:cat-ieb/recommending-systems-for-real-scenarios"]],
   ["Accessible software","acc",0.65,0,["cc:12:cat-caps/software-for-accessibility-and-productivity","cc:12:cat-ieb/file-mastery-and-choosing-the-right-application"]],
   ["The operating system","cat:1",0.6,0,["cc:12:cat-caps/the-operating-system-and-computer-management","cc:12:cat-ieb/performance-troubleshooting-and-the-task-manager"]],
   ["User-centred design","ucd",0.6,0,["cc:12:cat-caps/user-centred-design-and-the-environment"]],
   ["Cybercrime and safety","cat:2",0.4,0,["cc:12:cat-caps/cybercrime-malware-and-online-safety","cc:12:cat-ieb/security-privacy-and-the-deep-web","cc:12:cat-ieb/staying-safe-online"]],
   ["Social networking and privacy","cat:3",0.95,0,["cc:12:cat-caps/social-networking-privacy-and-emerging-realities","cc:12:cat-ieb/society-social-media-and-emerging-tech","cc:12:cat-ieb/ethics-law-and-the-information-age"]],
   ["The internet and WANs","pack",0.45,0,["cc:12:cat-caps/wans-internet-services-and-getting-connected","cc:12:cat-ieb/getting-connected-and-buying-decisions"]],
   ["Browsers and mobile devices","mob",0.6,0,["cc:12:cat-caps/browsers-communication-and-mobile-devices","cc:12:cat-ieb/cloud-computing-and-the-internet-of-things"]],
   ["Advanced spreadsheets","pivot",0.5,0,["cc:12:cat-caps/advanced-spreadsheet-and-database-concepts","cc:12:cat-ieb/databases-reports-and-the-pat"]],
   ["Professional reports","report",0.6,0,["cc:12:cat-caps/professional-reports-and-final-exam-readiness"]]
  ],
  egd: [
   ["Assemblies: bolts","bolt",0.5,0,["dd:mechanical-assemblies"]],
   ["Assemblies: rivets and welds","rivet",0.4,0,["dd:mechanical-assemblies-2"]],
   ["Loci and helix","helix",0.7,0,["dd:loci"]],
   ["Inter&shy;penetration","inter",0.6,0,["dd:interpenetration-development"]],
   ["Transition pieces","trans",0.8,0,["dd:transition-pieces"]],
   ["Two-point perspective","persp2",0.05,0,["dd:perspective-drawing-2"]],
   ["Sectioned isometric","isosec",0.9,0,["dd:isometric-drawing-2"]],
   ["Civil drawing","egd:4",0.5,0,["dd:civil-drawing-2"]],
   ["Mechanical analysis","tol",0.6,0,["dd:mechanical-analytical"]],
   ["Civil analysis","cont",0.6,0,["dd:civil-analytical"]]
  ],
 },
};
/* How AI works (AI Oracle): the same nine lessons for Grades 10 to 12. */
[10, 11, 12].forEach(g => { window.ML_TOPICS[g].ai = [
 ["What is AI?","ai:0",0.7,0,["ao:8:what-is-ai"]],
 ["Neural networks","ai:1",0.6,0,["ao:8:neural-networks"]],
 ["Large language models","ai:2",0.1,0,["ao:8:large-language-models"]],
 ["A good prompt","ai:3",0.7,0,["ao:8:anatomy-of-a-prompt"]],
 ["Prompt techniques","ai:4",0.95,0,["ao:8:prompt-techniques"]],
 ["Build your own prompt","ai:5",1,0,["ao:8:build-your-own-prompt"]],
 ["AI and academic integrity","ai:6",0.3,0,["ao:8:academic-integrity"]],
 ["Verify, question, think","ai:7",0.6,0,["ao:8:verify-question-think"]],
 ["AI as your study partner","ai:8",0.7,0,["ao:8:study-partner"]]
]; });
/* Lessons that belong to the whole subject, listed under every topic and not counted towards "done". */
window.ML_TOPIC_EXTRA = {
 "10": {},
 "11": {},
 "12": {
  "phys": [
   "ss:12:physics/physics-definitions",
   "ss:12:chemistry/chemistry-definitions"
  ],
  "life": [
   "ss:12:life/scientific-investigations",
   "ss:12:life/graphs-data-skills",
   "ss:12:life/essay-source-based"
  ],
  "it": [
   "cj:12:IEB Exam Patterns and Tips"
  ]
 }
};
