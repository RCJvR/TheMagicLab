{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  restart: 'Begin weer',
  // Sim 1
  s1tag: 'Verken 1 · Groei en ontwikkel', s1title: 'Baie Eiers of Baie Sorg?',
  s1how: 'Volg ’n padda se eiers en ’n olifantkalf deur hul lewe. Druk "Volgende stadium" en tel hoeveel nog lewe.',
  s1predict: '<strong>Voorspel eers:</strong> Uit 200 paddaeiers, hoeveel sal groot paddas word? <strong>Toets dit dan:</strong> volg hulle tot aan die einde.',
  s1aria: 'Die kleintjies van die dier wat jy gekies het, in een stadium van sy lewe', s1animal: 'Kies ’n dier',
  frog: 'Padda', elephant: 'Olifant', alive: 'Lewe nog', nextStage: 'Volgende stadium',
  stages: { frog: ['Eiers', 'Paddavissies', 'Klein paddatjies', 'Volwasse paddas'], elephant: ['Pasgebore kalf', 'Jong kalf', 'Jong olifant', 'Volwasse olifant'] },
  say: {
    frog: ['’n Paddawyfie lê <b>honderde eiers</b> in die water, en los hulle dan. Niemand sorg vir hulle nie.',
      'Baie eiers is deur visse en voëls opgeëet, of het uitgedroog. Die res het as <b>paddavissies</b> uitgebroei.',
      'Die meeste paddavissies is opgeëet. Die paar wat oor is, het pote gekry en <b>klein paddatjies</b> geword.',
      'Net <b>2 uit 200</b> het groot paddas geword. Paddas lê soveel eiers omdat soveel in elke stadium van die lewensiklus doodgaan.'],
    elephant: ['’n Olifantma het <b>een kalf</b> op ’n slag, nadat sy dit amper twee jaar lank gedra het.',
      'Die ma voed die kalf met melk, en die hele trop beskerm dit teen leeus en hiënas.',
      'Die jong olifant bly jare lank by sy ma en leer waar om kos en water te kry.',
      'Omdat dit versorg is, het die kalf <b>oorleef</b> en ’n volwassene geword. Diere wat hul kleintjies versorg, het net ’n paar kleintjies.']
  },
  // Sim 2
  s2tag: 'Verken 2 · Die lewensiklus van ’n plant', s2title: 'Kweek ’n Boontjieplant',
  s2how: 'Wat gebeur volgende? Kies die regte proses om die boontjie na die volgende stadium van sy lewensiklus te neem.',
  s2predict: '<strong>Voorspel eers:</strong> Wat kom eerste: blom of sade maak? <strong>Toets dit dan:</strong> kweek die boontjie die hele siklus deur.',
  s2aria: '’n Boontjieplant in een stadium van sy lewensiklus', s2what: 'Wat gebeur volgende?',
  beanStages: ['Stadium 1 · Saad', 'Stadium 2 · Saailing', 'Stadium 3 · Volwasse plant', 'Stadium 4 · Blomplant', 'Stadium 5 · Vrugdraende plant', 'Sade versprei: ’n nuwe generasie!'],
  proc: { germinate: 'Ontkiem', grow: 'Groei en volwasse word', flower: 'Blom', pollinate: 'Bestuif word', disperse: 'Sade versprei' },
  hintProc: ['’n Saad moet eers uitspruit.', 'Dit is nog klein.', 'Dit het blomme nodig voordat dit sade kan maak.', 'Stuifmeel moet die blomme bereik voordat vrugte kan vorm.', 'Die sade moet uit die peule kom.'],
  s2start: 'Dit is ’n boontjiesaad in klam grond. Wat gebeur eerste daarmee?',
  notYet: (p, st, h) => `Nog nie: <b>${p.toLowerCase()}</b> kom nie volgende nie. ${h}`,
  did: {
    germinate: 'Die saad het <b>ontkiem</b>: ’n wortel het afwaarts gegroei en ’n loot opwaarts. Dit is nou ’n <b>saailing</b>.',
    grow: 'Die saailing het <b>gegroei en volwasse geword</b> tot ’n plant met baie blare.',
    flower: 'Die volwasse plant het <b>geblom</b>. ’n By kom besoek die blomme.',
    pollinate: 'Die by het stuifmeel tussen die blomme gedra: hulle is <b>bestuif</b>. Nou word die blomme vrugte: boontjiepeule met sade binne.',
    disperse: 'Die peule het uitgedroog en oopgebars, en die <b>sade versprei</b>. Druk enige proses om die volgende generasie te begin!'
  },
  newGen: 'Een van die sade het in die grond geval. Die lewensiklus begin weer met ’n <b>nuwe generasie</b>.',
  gen: n => `Generasie ${n}`,
  // Sim 3
  s3tag: 'Verken 3 · Die lewensiklus van ’n gewerwelde', s3title: 'Lewensiklus-wiel',
  s3how: 'Kies ’n dier. Tik op die stadiumkaarte in volgorde, begin met die jongste, om sy lewensiklus te bou.',
  s3predict: '<strong>Voorspel eers:</strong> Wat kom ná die kuiken? <strong>Toets dit dan:</strong> bou die hoender se lewensiklus.',
  s3animal: 'Kies ’n dier', s3cards: 'Stadiumkaarte',
  cyAni: { chicken: 'Hoender', elephant: 'Olifant', human: 'Mens' },
  cyStage: { chicken: ['Eier', 'Kuiken', 'Volwasse hen en haan'], elephant: ['Kalf (baba)', 'Jong olifant', 'Volwasse koei en bul'], human: ['Baba', 'Kind', 'Volwasse man en vrou'] },
  cyProc: { chicken: ['uitbroei', 'groei, volwasse word', 'paar, eiers lê'], elephant: ['groei', 'volwasse word', 'paar, geboorte gee'], human: ['groei', 'grootword', '’n baba kry'] },
  s3start: 'Watter stadium kom eerste? Begin met die jongste.',
  startYoung: 'Begin met die <b>jongste</b> stadium: die eier of die baba.',
  notNext: prev => `Dit kom nie direk ná die <b>${prev.toLowerCase()}</b> nie. Waartoe groei dit volgende?`,
  cyOk: s => `Ja: <b>${s.toLowerCase()}</b>. Wat kom volgende?`,
  cyDone: {
    chicken: 'Lewensiklus voltooi! Die hen en haan <b>paar</b>, en die hen lê eiers. Sy sit omtrent 3 weke lank daarop om hulle warm te hou, en <b>sorg dan vir haar kuikens</b>. Die siklus begin weer.',
    elephant: 'Lewensiklus voltooi! ’n Olifantkoei gee ná amper 2 jaar geboorte aan een kalf. Die <b>trop sorg baie jare lank vir die kalf</b>.',
    human: 'Lewensiklus voltooi! Menslike babas het hul ouers nodig om <b>baie jare lank vir hulle te sorg</b> terwyl hulle grootword.'
  }
}
