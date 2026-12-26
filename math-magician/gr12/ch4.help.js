/* Hints, worked solutions and CAPS cognitive levels for Grade 12, chapter 4 practice questions.
   Entry: [level, fingerprint, hint EN, hint AF, steps EN, steps AF]. Levels: K knowledge, R routine, C complex, P problem solving. */
MMHelp.add(12, 4, {
  "400": [
    ["K","m4:1","The sign in the middle flips for cos.","Die teken in die middel draai om vir cos.",["cos(A − B) = cos A cos B + sin A sin B"],["cos(A − B) = cos A cos B + sin A sin B"]],
    ["K","m4:1","Double angle for sin.","Dubbelhoek vir sin.",["sin 2θ = 2 sin θ cos θ"],["sin 2θ = 2 sin θ cos θ"]],
    ["R","m4:0","Expand cos(45° − 30°).","Brei cos(45° − 30°) uit.",["(√2/2)(√3/2) + (√2/2)(½)","= √6/4 + √2/4 = (√6 + √2)/4"],["(√2/2)(√3/2) + (√2/2)(½)","= √6/4 + √2/4 = (√6 + √2)/4"]],
    ["K","m4:1","Replace cos²x with 1 − sin²x.","Vervang cos²x met 1 − sin²x.",["cos 2x = 1 − 2sin²x"],["cos 2x = 1 − 2sin²x"]],
    ["R","i:24/25","Find cos α, then use 2 sin α cos α.","Vind cos α en gebruik dan 2 sin α cos α.",["cos α = 4/5","sin 2α = 2 × 3/5 × 4/5 = 24/25"],["cos α = 4/5","sin 2α = 2 × 3/5 × 4/5 = 24/25"]],
    ["C","i:56/65","sin(A + B) = sin A cos B + cos A sin B.","sin(A + B) = sin A cos B + cos A sin B.",["cos A = 4/5 and sin B = 5/13","3/5 × 12/13 + 4/5 × 5/13 = 36/65 + 20/65 = 56/65"],["cos A = 4/5 en sin B = 5/13","3/5 × 12/13 + 4/5 × 5/13 = 36/65 + 20/65 = 56/65"]],
    ["P","i:1","Recognise a compound angle expansion.","Herken 'n saamgestelde-hoek-uitbreiding.",["sin A cos B + cos A sin B = sin(A + B)","sin(75° + 15°) = sin 90° = 1"],["sin A cos B + cos A sin B = sin(A + B)","sin(75° + 15°) = sin 90° = 1"]]
  ],
  "401": [
    ["K","m4:1","tan repeats every 180°.","tan herhaal elke 180°.",["x = 45° + 180°n, n ∈ ℤ"],["x = 45° + 180°n, n ∈ ℤ"]],
    ["R","m4:1","Solve for (x − 20°) first.","Los eers op vir (x − 20°).",["x − 20° = 30° or 150°","x = 50° or 170°"],["x − 20° = 30° of 150°","x = 50° of 170°"]],
    ["K","m4:0","The tower and the ground form a right angle.","Die toring en die grond vorm 'n regte hoek.",["tan(angle) = BT/AB"],["tan(angle) = BT/AB"]],
    ["C","m4:0","Factorise as a quadratic in sin x.","Faktoriseer as 'n kwadratiese uitdrukking in sin x.",["(2 sin x + 1)(sin x − 1) = 0","sin x = 1 → 90°; sin x = −½ → 210°, 330°"],["(2 sin x + 1)(sin x − 1) = 0","sin x = 1 → 90°; sin x = −½ → 210°, 330°"]],
    ["R","i:225","sin = −1 only at 270°.","sin = −1 net by 270°.",["x + 45° = 270°","x = 225°"],["x + 45° = 270°","x = 225°"]],
    ["C","m4:0","Write cos 2x in terms of sin x.","Skryf cos 2x in terme van sin x.",["1 − 2sin²x = sin x → 2sin²x + sin x − 1 = 0","(2 sin x − 1)(sin x + 1) = 0","sin x = ½ → 30°, 150°; sin x = −1 → 270°"],["1 − 2sin²x = sin x → 2sin²x + sin x − 1 = 0","(2 sin x − 1)(sin x + 1) = 0","sin x = ½ → 30°, 150°; sin x = −1 → 270°"]]
  ],
  "402": [
    ["K","m4:0","Two sides and the included angle.","Twee sye en die ingeslote hoek.",["Area = ½ab sin C"],["Oppervlakte = ½ab sin C"]],
    ["K","m4:2","No matching side-angle pair.","Geen passende sy-hoek-paar nie.",["SAS or SSS → cosine rule"],["SHS of SSS → cosinusreël"]],
    ["R","i:23.38","Area = ½ab sin C.","Oppervlakte = ½ab sin C.",["½ × 6 × 9 × sin 60°","≈ 23.38"],["½ × 6 × 9 × sin 60°","≈ 23,38"]],
    ["K","m4:1","The tower stands at 90° to the ground.","Die toring staan teen 90° met die grond.",["Right-triangle trig, e.g. tan"],["Reghoekdriehoek-trig, bv. tan"]],
    ["R","i:90","cos C = (a² + b² − c²) ÷ 2ab.","cos C = (a² + b² − c²) ÷ 2ab.",["(36 + 64 − 100) ÷ 96 = 0","C = 90°"],["(36 + 64 − 100) ÷ 96 = 0","C = 90°"]],
    ["K","m4:0","A circle through all three vertices.","'n Sirkel deur al drie hoekpunte.",["The common ratio equals 2R (the circumcircle's diameter)."],["Die gemeenskaplike verhouding is 2R (die omsirkel se middellyn)."]],
    ["P","i:78.98","Find QP in △PQR, then use tan 42°.","Vind QP in △PQR en gebruik dan tan 42°.",["∠QPR = 180° − 130° − 30° = 20°","QP = 60 sin 30° ÷ sin 20° ≈ 87.71 m","TP = QP tan 42° ≈ 78.98 m"],["∠QPR = 180° − 130° − 30° = 20°","QP = 60 sin 30° ÷ sin 20° ≈ 87,71 m","TP = QP tan 42° ≈ 78,98 m"]],
    ["P","i:23.53","Find AC in the horizontal triangle ACD first, then use the vertical triangle ABC.","Vind eers AC in die horisontale driehoek ACD, en gebruik dan die vertikale driehoek ABC.",["∠CAD = 180° − 60° − 50° = 70°","AC = 50 sin 50° ÷ sin 70° ≈ 40.76 m (sine rule)","AB = AC tan 30° ≈ 23.53 m"],["∠CAD = 180° − 60° − 50° = 70°","AC = 50 sin 50° ÷ sin 70° ≈ 40,76 m (sinusreël)","AB = AC tan 30° ≈ 23,53 m"]]
  ],
  "403": [
    ["K","m4:1","Start from the harder side.","Begin by die moeiliker kant.",["Work from the more complex side to the other side."],["Werk van die meer komplekse kant na die ander kant."]],
    ["R","m4:0","Use cos 2A = 1 − 2sin²A and sin 2A = 2 sin A cos A.","Gebruik cos 2A = 1 − 2sin²A en sin 2A = 2 sin A cos A.",["2sin²A/(2 sin A cos A)","= sin A/cos A = tan A"],["2sin²A/(2 sin A cos A)","= sin A/cos A = tan A"]],
    ["R","m4:1","Expand the square first.","Brei eers die kwadraat uit.",["1 − (sin²A − 2 sin A cos A + cos²A) = 1 − (1 − 2 sin A cos A)","= 2 sin A cos A = sin 2A"],["1 − (sin²A − 2 sin A cos A + cos²A) = 1 − (1 − 2 sin A cos A)","= 2 sin A cos A = sin 2A"]],
    ["R","i:2","Expand and use sin²A + cos²A = 1.","Brei uit en gebruik sin²A + cos²A = 1.",["1 + 2 sin A cos A − 1","= sin 2A"],["1 + 2 sin A cos A − 1","= sin 2A"]],
    ["K","m4:3","Which one is sin 2A instead?","Watter een is eerder sin 2A?",["2 cos A sin A = sin 2A, not cos 2A"],["2 cos A sin A = sin 2A, nie cos 2A nie"]],
    ["C","i:","1 − cos 2A = 2sin²A.","1 − cos 2A = 2sin²A.",["2sin²A / (2 sin A cos A)","= sin A/cos A = tan A"],["2sin²A / (2 sin A cos A)","= sin A/cos A = tan A"]],
    ["P","i:1.26","Square sin θ + cos θ.","Kwadreer sin θ + cos θ.",["(sin θ + cos θ)² = sin²θ + cos²θ + 2 sin θ cos θ = 1 + sin 2θ = 1.6","θ acute → sin θ + cos θ > 0 → √1.6 ≈ 1.26"],["(sin θ + cos θ)² = sin²θ + cos²θ + 2 sin θ cos θ = 1 + sin 2θ = 1,6","θ skerp → sin θ + cos θ > 0 → √1,6 ≈ 1,26"]]
  ],
  "404": [
    ["K","m4:1","sin and cos swap for 90°.","sin en cos ruil om by 90°.",["90° − x lies in quadrant 1, where sin is positive","sin(90° − x) = cos x"],["90° − x lê in kwadrant 1, waar sin positief is","sin(90° − x) = cos x"]],
    ["K","m4:3","90° + x lies in quadrant 2.","90° + x lê in kwadrant 2.",["cos becomes sin, and cos is negative in quadrant 2","cos(90° + x) = −sin x"],["cos word sin, en cos is negatief in kwadrant 2","cos(90° + x) = −sin x"]],
    ["R","i:1/2","300° = 360° − 60°.","300° = 360° − 60°.",["cos(360° − 60°) = cos 60°","= 1/2"],["cos(360° − 60°) = cos 60°","= 1/2"]],
    ["R","m4:3","Take away 360° first.","Trek eers 360° af.",["cos(540° + x) = cos(180° + x)","= −cos x"],["cos(540° + x) = cos(180° + x)","= −cos x"]],
    ["C","i:-","Reduce every ratio to an angle of x.","Herlei elke verhouding na ’n hoek van x.",["sin(360° − x) = −sin x; sin(90° + x) = cos x; cos(−x) = cos x","−sin x · cos x ÷ cos x = −sin x"],["sin(360° − x) = −sin x; sin(90° + x) = cos x; cos(−x) = cos x","−sin x · cos x ÷ cos x = −sin x"]],
    ["K","m4:1","180° − x lies in quadrant 2.","180° − x lê in kwadrant 2.",["tan is negative in quadrant 2","tan(180° − x) = −tan x"],["tan is negatief in kwadrant 2","tan(180° − x) = −tan x"]],
    ["R","i:-1/2","120° = 180° − 60°.","120° = 180° − 60°.",["cos(180° − 60°) = −cos 60°","= −1/2"],["cos(180° − 60°) = −cos 60°","= −1/2"]]
  ],
  "405": [
    ["K","m4:1","Divide 360° by the number in front of x.","Deel 360° deur die getal voor x.",["360° ÷ 2 = 180°","The + 3 only moves the graph up"],["360° ÷ 2 = 180°","Die + 3 skuif die grafiek net op"]],
    ["R","m4:1","cos(90° + θ) = −sin θ.","cos(90° + θ) = −sin θ.",["Here θ = 3x","cos(3x + 90°) = −sin 3x"],["Hier is θ = 3x","cos(3x + 90°) = −sin 3x"]],
    ["R","i:","Replace x with x + 90°.","Vervang x met x + 90°.",["y = sin(x + 90°)","= cos x"],["y = sin(x + 90°)","= cos x"]],
    ["R","m4:1","sin x lies between −1 and 1.","sin x lê tussen −1 en 1.",["Smallest: 3(−1) − 2 = −5","Largest: 3(1) − 2 = 1"],["Kleinste: 3(−1) − 2 = −5","Grootste: 3(1) − 2 = 1"]],
    ["R","i:","Replace x with x − 90°.","Vervang x met x − 90°.",["y = cos(x − 90°)","= sin x"],["y = cos(x − 90°)","= sin x"]],
    ["K","m4:2","The amplitude is never negative.","Die amplitude is nooit negatief nie.",["Take the size of the number in front of cos x: 3"],["Neem die grootte van die getal voor cos x: 3"]],
    ["R","i:","Reduce each term on its own.","Herlei elke term op sy eie.",["cos(x − 90°) = sin x","sin(x + 90°) = cos x","The sum is sin x + cos x"],["cos(x − 90°) = sin x","sin(x + 90°) = cos x","Die som is sin x + cos x"]]
  ]
});
