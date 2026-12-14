/* Scene s25–s36: fine del capitolo «La spesa e la metro» e capitolo «Con Olena in centro».
   Segue content/scenes-plan.md e lo stile di content/scenes-1.js. */
window.SCENES = window.SCENES || [];
SCENES.push(

/* ===================== s25 ===================== */
{
  id: "s25", n: 25,
  chapter: "La spesa e la metro",
  title: "Alla cassa",
  situation: "Sei alla cassa del supermercato con acqua, pane e formaggio. La cassiera passa la spesa e ti chiede se ti serve un sacchetto.",
  letters: [],
  lines: [
    {who: "Каси`рка", sex: "f", uk: "До`брий день! Паке`т тре`ба?", it: "Buongiorno! Le serve un sacchetto?"},
    {who: "me", uk: "Ні, не тре`ба, дя`кую.", it: "No, non serve, grazie."},
    {who: "Каси`рка", sex: "f", uk: "Сто со`рок гри`вень.", it: "Centoquaranta grivnie."},
    {who: "me", uk: "Мо`жна ка`рткою?", it: "Posso pagare con la carta?"},
    {who: "Каси`рка", sex: "f", uk: "Так, звича`йно. Чек тре`ба?", it: "Sì, certo. Le serve lo scontrino?"},
    {who: "me", uk: "Ні, не тре`ба. Дя`кую! До поба`чення!", it: "No, non serve. Grazie! Arrivederci!"}
  ],
  build: [
    {uk: "Не тре`ба.", it: "Non serve.", add: "Не тре`ба", note: "«non serve»: per rifiutare qualcosa che ti offrono."},
    {uk: "Ні, не тре`ба.", it: "No, non serve.", add: "Ні", note: "«no», già noto."},
    {uk: "Ні, не тре`ба, дя`кую.", it: "No, non serve, grazie.", add: "дя`кую", note: "il grazie rende gentile il rifiuto."}
  ],
  focus: {
    title: "«Не тре`ба»: non serve",
    html: "<p><b>Тре`ба</b> vuol dire «serve, bisogna». Con <b>не</b> davanti, <b>не тре`ба</b> è il modo più rapido per rifiutare: il sacchetto, lo scontrino, un aiuto.</p><p>Alla cassa ascolta il totale: <b>сто со`рок гри`вень</b> «140 grivnie». Il nome della moneta cambia con il numero: <b>одна` гри`вня</b>, <b>дві гри`вні</b>, <b>п'ять гри`вень</b>. Per ora basta riconoscerlo.</p>",
    examples: [
      {uk: "Паке`т тре`ба? — Ні, не тре`ба.", it: "Le serve un sacchetto? — No, non serve."},
      {uk: "Чек тре`ба? — Ні, дя`кую.", it: "Le serve lo scontrino? — No, grazie."},
      {uk: "Сто со`рок гри`вень.", it: "Centoquaranta grivnie."},
      {uk: "Хліб — два`дцять гри`вень.", it: "Il pane costa venti grivnie."},
      {uk: "Со`рок гри`вень? Ось, будь ла`ска.", it: "Quaranta grivnie? Ecco, prego."}
    ]
  },
  notice: "",
  words: [
    {uk: "паке`т", it: "sacchetto"},
    {uk: "не тре`ба", it: "non serve, non c'è bisogno"},
    {uk: "де`сять", it: "dieci"},
    {uk: "два`дцять", it: "venti"},
    {uk: "со`рок", it: "quaranta"}
  ],
  practice: [
    {type: "say", situation: "La cassiera chiede: «Паке`т тре`ба?». Hai già la tua borsa.", options: ["Так, паке`т.", "Ні, не тре`ба, дя`кую.", "Скі`льки ко`штує?"], a: 1},
    {type: "listen", uk: "Сто со`рок гри`вень.", q: "Quanto devi pagare?", options: ["40 grivnie", "100 grivnie", "140 grivnie"], a: 2},
    {type: "gap", uk: "Ні, не ___, дя`кую.", it: "No, non serve, grazie.", options: ["тре`ба", "є", "тут"], a: 0},
    {type: "listen", uk: "Хліб — два`дцять гри`вень.", q: "Quanto costa il pane?", options: ["20 grivnie", "10 grivnie", "2 grivnie"], a: 0},
    {type: "say", situation: "Vuoi pagare con la carta.", options: ["Мо`жна готі`вкою?", "Чек, будь ла`ска.", "Мо`жна ка`рткою?"], a: 2},
    {type: "gap", uk: "___ гри`вень.", it: "Dieci grivnie.", options: ["Со`рок", "Де`сять", "Два`дцять"], a: 1},
    {type: "build", it: "No, non serve, grazie.", tokens: ["Ні,", "не", "тре`ба,", "дя`кую."]}
  ],
  write: ["паке`т", "со`рок"]
},

/* ===================== s26 ===================== */
{
  id: "s26", n: 26,
  chapter: "La spesa e la metro",
  title: "Dov'è la metro?",
  situation: "Esci dal supermercato con la spesa. Vuoi andare in centro in metro, ma non sai dov'è la stazione. Fermi una signora.",
  letters: [],
  lines: [
    {who: "me", uk: "Ви`бачте, метро` тут бли`зько?", it: "Mi scusi, la metro è vicina?"},
    {who: "Жі`нка", sex: "f", uk: "Так, бли`зько. Пря`мо, а по`тім пра`воруч.", it: "Sì, è vicina. Dritto, e poi a destra."},
    {who: "me", uk: "Пря`мо, а по`тім пра`воруч?", it: "Dritto, e poi a destra?"},
    {who: "Жі`нка", sex: "f", uk: "Так. Це не дале`ко.", it: "Sì. Non è lontano."},
    {who: "me", uk: "Ду`же дя`кую!", it: "Grazie mille!"},
    {who: "Жі`нка", sex: "f", uk: "Будь ла`ска.", it: "Prego."}
  ],
  build: [
    {uk: "Метро` тут?", it: "La metro è qui?", add: "Метро`", note: "«metro»: questa parola non cambia mai forma."},
    {uk: "Метро` тут бли`зько?", it: "La metro è vicina?", add: "бли`зько", note: "«vicino»"},
    {uk: "Ви`бачте, метро` тут бли`зько?", it: "Mi scusi, la metro è vicina?", add: "Ви`бачте", note: "per fermare un passante, già noto."}
  ],
  focus: {
    title: "Capire le indicazioni",
    html: "<p>Le risposte arrivano a pezzi brevi: <b>пря`мо</b> «dritto», <b>по`тім</b> «poi», <b>пра`воруч</b> «a destra», <b>лі`воруч</b> «a sinistra».</p><p><b>Бли`зько</b> «vicino» e <b>дале`ко</b> «lontano» ti dicono subito se conviene andare a piedi. Per controllare di aver capito, ripeti l'indicazione con il tono di domanda: è la cosa più naturale.</p>",
    examples: [
      {uk: "Пря`мо, а по`тім пра`воруч.", it: "Dritto, e poi a destra."},
      {uk: "Пря`мо, а по`тім лі`воруч.", it: "Dritto, e poi a sinistra."},
      {uk: "Метро` бли`зько.", it: "La metro è vicina."},
      {uk: "Це не дале`ко.", it: "Non è lontano."},
      {uk: "Метро` там, пря`мо.", it: "La metro è là, dritto."}
    ]
  },
  notice: "",
  words: [
    {uk: "метро`", it: "metro, metropolitana"},
    {uk: "бли`зько", it: "vicino"},
    {uk: "дале`ко", it: "lontano"},
    {uk: "пря`мо", it: "dritto"},
    {uk: "по`тім", it: "poi"}
  ],
  practice: [
    {type: "say", situation: "Vuoi sapere da una passante se la metro è vicina.", options: ["Ви`бачте, метро` тут бли`зько?", "Метро` дале`ко.", "Ви`бачте, де тут хліб?"], a: 0},
    {type: "listen", uk: "Пря`мо, а по`тім лі`воруч.", q: "Che strada devi fare?", options: ["Dritto e poi a destra", "Dritto e poi a sinistra", "A sinistra e poi dritto"], a: 1},
    {type: "gap", uk: "Метро` тут ___?", it: "La metro è vicina?", options: ["дале`ко", "пря`мо", "бли`зько"], a: 2},
    {type: "listen", uk: "Ні, метро` дале`ко.", q: "Com'è la metro?", options: ["Lontana", "Vicina", "Proprio qui"], a: 0},
    {type: "gap", uk: "Пря`мо, а ___ пра`воруч.", it: "Dritto, e poi a destra.", options: ["тут", "по`тім", "ось"], a: 1},
    {type: "say", situation: "La signora ti ha spiegato la strada. Che cosa le dici?", options: ["Ви`бачте.", "Ні, не тре`ба.", "Ду`же дя`кую!"], a: 2},
    {type: "build", it: "Mi scusi, la metro è vicina?", tokens: ["Ви`бачте,", "метро`", "тут", "бли`зько?"]}
  ],
  write: ["метро`", "пря`мо"]
},

/* ===================== s27 ===================== */
{
  id: "s27", n: 27,
  chapter: "La spesa e la metro",
  title: "Vado in centro",
  situation: "Stai camminando verso la metro quando squilla il telefono: è Taras.",
  letters: [],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Приві`т, Ма`рко! Куди` ти йдеш?", it: "Ciao, Marco! Dove stai andando?"},
    {who: "me", uk: "Приві`т! Я йду до метро`.", it: "Ciao! Sto andando alla metro."},
    {who: "Тара`с", sex: "m", uk: "А по`тім куди`?", it: "E poi dove?"},
    {who: "me", uk: "По`тім я ї`ду до Хреща`тика на метро`.", it: "Poi vado al Khreshchatyk in metro."},
    {who: "Тара`с", sex: "m", uk: "Ду`же до`бре! Я теж за`раз ї`ду в центр.", it: "Benissimo! Anch'io sto andando in centro adesso."},
    {who: "me", uk: "До`бре! Бува`й!", it: "Va bene! Ciao!"}
  ],
  build: [
    {uk: "До Хреща`тика.", it: "Al Khreshchatyk.", add: "До Хреща`тика", note: "«verso il Khreshchatyk», la via principale. Dopo до la fine cambia."},
    {uk: "Я ї`ду до Хреща`тика.", it: "Vado al Khreshchatyk.", add: "Я ї`ду", note: "«vado» con un mezzo: metro, taxi, macchina."},
    {uk: "Я ї`ду до Хреща`тика на метро`.", it: "Vado al Khreshchatyk in metro.", add: "на метро`", note: "«in metro»: con i mezzi si usa на."},
    {uk: "За`раз я ї`ду до Хреща`тика на метро`.", it: "Adesso vado al Khreshchatyk in metro.", add: "За`раз", note: "«adesso»"}
  ],
  focus: {
    title: "«Йду» o «ї`ду»?",
    html: "<p>L'ucraino distingue come ti muovi: <b>я йду</b> «vado a piedi», <b>я ї`ду</b> «vado con un mezzo» (metro, taxi, macchina).</p><p>La domanda è <b>Куди` ти йдеш?</b> o <b>Куди` ти ї`деш?</b> «dove vai?». <b>Куди`</b> chiede la direzione; <b>де</b> chiede il posto in cui sei.</p>",
    examples: [
      {uk: "Куди` ти йдеш?", it: "Dove vai? (a piedi)"},
      {uk: "Я йду до метро`.", it: "Vado alla metro (a piedi)."},
      {uk: "Я ї`ду в центр.", it: "Vado in centro (con un mezzo)."},
      {uk: "Куди` ти ї`деш? — До Хреща`тика.", it: "Dove vai? — Al Khreshchatyk."},
      {uk: "За`раз я ї`ду на метро`.", it: "Adesso vado in metro."}
    ]
  },
  notice: "",
  words: [
    {uk: "куди`", it: "dove (verso dove)"},
    {uk: "до", it: "fino a, verso"},
    {uk: "ї`ду", it: "vado (con un mezzo)"},
    {uk: "йду", it: "vado (a piedi)"},
    {uk: "за`раз", it: "adesso"},
    {uk: "центр", it: "centro"}
  ],
  practice: [
    {type: "listen", uk: "Куди` ти йдеш?", q: "Che cosa ti chiede Taras?", options: ["Dove sei", "Dove vai", "Di dove sei"], a: 1},
    {type: "say", situation: "Stai andando a piedi fino alla metro. Come lo dici?", options: ["Я ї`ду до метро`.", "Я йду до метро`.", "Метро` тут бли`зько?"], a: 1},
    {type: "gap", uk: "Я ___ до Хреща`тика на метро`.", it: "Vado al Khreshchatyk in metro.", options: ["ї`ду", "йду", "де"], a: 0},
    {type: "gap", uk: "___ ти йдеш?", it: "Dove vai?", options: ["Де", "Зві`дки", "Куди`"], a: 2},
    {type: "listen", uk: "Я теж за`раз ї`ду в центр.", q: "Dove va Taras?", options: ["In centro", "In albergo", "Al supermercato"], a: 0},
    {type: "say", situation: "Taras ti chiede dove vai. Adesso prendi la metro per il Khreshchatyk.", options: ["Я з Ки`єва.", "Метро` дале`ко.", "За`раз я ї`ду до Хреща`тика на метро`."], a: 2},
    {type: "build", it: "Adesso vado al Khreshchatyk in metro.", tokens: ["За`раз", "я", "ї`ду", "до", "Хреща`тика", "на", "метро`."]}
  ],
  write: ["йду", "куди`"]
},

/* ===================== s28 ===================== */
{
  id: "s28", n: 28,
  chapter: "La spesa e la metro",
  title: "Dove sei?",
  situation: "Esci dalla stazione Khreshchatyk: c'è tantissima gente. Taras ti richiama per trovarti.",
  letters: [],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Ма`рко, ти де? Ще на ста`нції?", it: "Marco, dove sei? Ancora in stazione?"},
    {who: "me", uk: "Ні, Тара`се, я вже на Хреща`тику, бі`ля метро`.", it: "No, Taras, sono già sul Khreshchatyk, vicino alla metro."},
    {who: "Тара`с", sex: "m", uk: "Я теж тут. Я чека`ю бі`ля ви`ходу, пра`воруч.", it: "Anch'io sono qui. Ti aspetto vicino all'uscita, a destra."},
    {who: "me", uk: "Пра`воруч? До`бре, я йду!", it: "A destra? Va bene, arrivo!"},
    {who: "Тара`с", sex: "m", uk: "Ось ти! Приві`т!", it: "Eccoti! Ciao!"}
  ],
  build: [
    {uk: "Я на Хреща`тику.", it: "Sono sul Khreshchatyk.", add: "на Хреща`тику", note: "«sul Khreshchatyk»: dicendo dove sei, la fine cambia."},
    {uk: "Я вже на Хреща`тику.", it: "Sono già sul Khreshchatyk.", add: "вже", note: "«già»"},
    {uk: "Я вже на Хреща`тику, бі`ля метро`.", it: "Sono già sul Khreshchatyk, vicino alla metro.", add: "бі`ля метро`", note: "«vicino alla metro»: бі`ля è già noto."},
    {uk: "Тара`се, я вже на Хреща`тику, бі`ля метро`.", it: "Taras, sono già sul Khreshchatyk, vicino alla metro.", add: "Тара`се", note: "chiamando Taras: Тара`с → Тара`се, come Ната`лко."}
  ],
  focus: {
    title: "«Я на…»: dire dove sei",
    html: "<p>Al telefono la prima domanda è sempre <b>Ти де?</b> «dove sei?». Rispondi con <b>Я на…</b> o <b>Я в…</b> e il posto: <b>Я на Хреща`тику</b>, <b>Я в метро`</b>. Per ora prendi questi blocchi interi.</p><p><b>Вже</b> «già» e <b>ще</b> «ancora» dicono a che punto sei: <b>Я вже тут</b> «sono già qui».</p>",
    examples: [
      {uk: "Ти де? — Я на Хреща`тику.", it: "Dove sei? — Sono sul Khreshchatyk."},
      {uk: "Я вже тут.", it: "Sono già qui."},
      {uk: "Я ще в метро`.", it: "Sono ancora in metro."},
      {uk: "Я чека`ю бі`ля ви`ходу.", it: "Aspetto vicino all'uscita."},
      {uk: "Тара`се, ти де?", it: "Taras, dove sei?"}
    ]
  },
  notice: "",
  words: [
    {uk: "вже", it: "già"},
    {uk: "ста`нція", it: "stazione (на ста`нції: in stazione)"},
    {uk: "ви`хід", it: "uscita (бі`ля ви`ходу: vicino all'uscita)"},
    {uk: "чека`ю", it: "aspetto"}
  ],
  practice: [
    {type: "listen", uk: "Ма`рко, ти де? Ще на ста`нції?", q: "Che cosa vuole sapere Taras?", options: ["Dove sei", "Dove vai", "Quando arrivi"], a: 0},
    {type: "say", situation: "Sei già uscito sul Khreshchatyk, vicino alla metro.", options: ["Я ї`ду до Хреща`тика.", "Я вже на Хреща`тику, бі`ля метро`.", "Метро` тут бли`зько?"], a: 1},
    {type: "gap", uk: "Я ___ на Хреща`тику.", it: "Sono già sul Khreshchatyk.", options: ["ще", "тут", "вже"], a: 2},
    {type: "listen", uk: "Я чека`ю бі`ля ви`ходу.", q: "Dove ti aspetta Taras?", options: ["In albergo", "Vicino all'uscita", "Al caffè"], a: 1},
    {type: "gap", uk: "Я ___ бі`ля ви`ходу.", it: "Aspetto vicino all'uscita.", options: ["чека`ю", "йду", "хо`чу"], a: 0},
    {type: "say", situation: "Finalmente vedi Taras che ti fa un cenno. Che cosa dici?", options: ["Бува`й!", "На добра`ніч!", "Ось ти! Приві`т!"], a: 2},
    {type: "build", it: "Taras, sono già sul Khreshchatyk, vicino alla metro.", tokens: ["Тара`се,", "я", "вже", "на", "Хреща`тику,", "бі`ля", "метро`."]}
  ],
  write: ["вже", "ви`хід"]
},

/* ===================== s29 ===================== */
{
  id: "s29", n: 29,
  chapter: "Con Olena in centro",
  title: "Ti presento Olena",
  situation: "Sul Khreshchatyk Taras non è solo: con lui c'è una ragazza che ti sorride. Te la presenta.",
  letters: [],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Ма`рко, це Оле`на, моя` по`друга.", it: "Marco, questa è Olena, una mia amica."},
    {who: "Тара`с", sex: "m", uk: "Оле`но, це Ма`рко, мій друг з Іта`лії.", it: "Olena, questo è Marco, un mio amico dall'Italia."},
    {who: "Оле`на", sex: "f", uk: "Приві`т, Ма`рко! Ду`же приє`мно.", it: "Ciao, Marco! Piacere."},
    {who: "me", uk: "Приві`т! Мені` теж ду`же приє`мно.", it: "Ciao! Piacere mio."},
    {who: "Оле`на", sex: "f", uk: "Як спра`ви? Як полі`т?", it: "Come va? Com'è andato il volo?"},
    {who: "me", uk: "Ду`же до`бре, дя`кую!", it: "Benissimo, grazie!"}
  ],
  build: [
    {uk: "Приє`мно.", it: "Piacere.", add: "Приє`мно", note: "«è piacevole»: si dice quando conosci qualcuno."},
    {uk: "Ду`же приє`мно.", it: "Molto piacere.", add: "Ду`же", note: "«molto»: piacere, molto lieto."},
    {uk: "Мені` теж ду`же приє`мно.", it: "Piacere mio.", add: "Мені` теж", note: "«anche a me»"},
    {uk: "Приві`т! Мені` теж ду`же приє`мно.", it: "Ciao! Piacere mio.", add: "Приві`т!", note: "il saluto informale, già noto."}
  ],
  focus: {
    title: "Presentare qualcuno",
    html: "<p>Per presentare basta <b>Це…</b> e il nome: <b>Це Оле`на, моя` по`друга</b> «Questa è Olena, una mia amica».</p><p>Chi viene presentato dice <b>Ду`же приє`мно</b> «piacere»; l'altro risponde <b>Мені` теж</b> «anche a me».</p>",
    examples: [
      {uk: "Це Оле`на, моя` по`друга.", it: "Questa è Olena, una mia amica."},
      {uk: "Це Тара`с, мій друг.", it: "Questo è Taras, un mio amico."},
      {uk: "Ду`же приє`мно!", it: "Piacere!"},
      {uk: "Мені` теж ду`же приє`мно.", it: "Piacere mio."},
      {uk: "Це Ма`рко, мій друг з Іта`лії.", it: "Questo è Marco, un mio amico dall'Italia."}
    ]
  },
  notice: "<p><b>мій друг</b> ma <b>моя` по`друга</b>; <b>мій готе`ль</b> ma <b>моя` валі`за</b>. Le parole ucraine sono maschili (di solito finiscono in consonante) o femminili (di solito in -а o -я), e <b>мій</b> / <b>моя`</b> si adeguano.</p>",
  words: [
    {uk: "приє`мно", it: "piacere (lett. è piacevole)"},
    {uk: "мені` теж", it: "anche a me"},
    {uk: "моя`", it: "mia"},
    {uk: "по`друга", it: "amica"},
    {uk: "друг", it: "amico"}
  ],
  practice: [
    {type: "listen", uk: "Це Оле`на, моя` по`друга.", q: "Chi è Olena?", options: ["La sorella di Taras", "Un'amica di Taras", "La barista"], a: 1},
    {type: "say", situation: "Olena ti dice «Ду`же приє`мно». Che cosa rispondi?", options: ["Мені` теж ду`же приє`мно.", "Будь ла`ска.", "Ні, дя`кую."], a: 0},
    {type: "gap", uk: "Це Тара`с, ___ друг.", it: "Questo è Taras, un mio amico.", options: ["моя`", "я", "мій"], a: 2},
    {type: "gap", uk: "Це Оле`на, ___ по`друга.", it: "Questa è Olena, una mia amica.", options: ["моя`", "мій", "мене`"], a: 0},
    {type: "say", situation: "Presenti Taras a un collega: «Questo è Taras, un mio amico».", options: ["Це Тара`с, моя` по`друга.", "Я Тара`с.", "Це Тара`с, мій друг."], a: 2},
    {type: "listen", uk: "Оле`но, це Ма`рко, мій друг з Іта`лії.", q: "Come presenta Taras Marco a Olena?", options: ["Come un collega di Roma", "Come un suo amico dall'Italia", "Come suo fratello"], a: 1},
    {type: "build", it: "Ciao! Piacere mio.", tokens: ["Приві`т!", "Мені`", "теж", "ду`же", "приє`мно."]}
  ],
  write: ["друг", "моя`"]
},

/* ===================== s30 ===================== */
{
  id: "s30", n: 30,
  chapter: "Con Olena in centro",
  title: "Sei italiano?",
  situation: "Camminate tutti e tre lungo il Khreshchatyk. Olena è curiosa e ti fa le prime domande.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, ти італі`єць, так?", it: "Marco, sei italiano, vero?"},
    {who: "me", uk: "Так, я італі`єць. А ти украї`нка?", it: "Sì, sono italiano. E tu sei ucraina?"},
    {who: "Оле`на", sex: "f", uk: "Так, я украї`нка. І Тара`с украї`нець.", it: "Sì, sono ucraina. E anche Taras è ucraino."},
    {who: "Тара`с", sex: "m", uk: "А хто там? Італі`йці?", it: "E chi sono quelli là? Italiani?"},
    {who: "me", uk: "Так, з Іта`лії!", it: "Sì, sono italiani!"}
  ],
  build: [
    {uk: "Італі`єць.", it: "Italiano.", add: "Італі`єць", note: "«italiano», detto di un uomo."},
    {uk: "Я італі`єць.", it: "Sono italiano.", add: "Я", note: "ancora niente «sono»."},
    {uk: "Так, я італі`єць.", it: "Sì, sono italiano.", add: "Так", note: "«sì», già noto."},
    {uk: "Так, я італі`єць. А ти украї`нка?", it: "Sì, sono italiano. E tu sei ucraina?", add: "А ти украї`нка?", note: "«e tu sei ucraina?»: a una donna si dice украї`нка."}
  ],
  focus: {
    title: "Italiano, italiana",
    html: "<p>Le nazionalità hanno una forma per l'uomo e una per la donna: <b>італі`єць</b> / <b>італі`йка</b>, <b>украї`нець</b> / <b>украї`нка</b>.</p><p>Per chiedere di una persona si usa <b>хто</b> «chi»: <b>Хто це?</b> «Chi è?».</p>",
    examples: [
      {uk: "Я італі`єць.", it: "Sono italiano."},
      {uk: "Оле`на украї`нка.", it: "Olena è ucraina."},
      {uk: "Тара`с украї`нець.", it: "Taras è ucraino."},
      {uk: "Ти італі`йка?", it: "Sei italiana?"},
      {uk: "Хто це? — Це Оле`на.", it: "Chi è? — È Olena."}
    ]
  },
  notice: "",
  words: [
    {uk: "італі`єць", it: "italiano (un uomo)"},
    {uk: "італі`йка", it: "italiana"},
    {uk: "украї`нець", it: "ucraino (un uomo)"},
    {uk: "украї`нка", it: "ucraina"},
    {uk: "хто", it: "chi"}
  ],
  practice: [
    {type: "say", situation: "Olena ti chiede se sei italiano.", options: ["Так, я італі`єць.", "Так, я італі`йка.", "Я украї`нець."], a: 0},
    {type: "gap", uk: "Оле`на ___.", it: "Olena è ucraina.", options: ["украї`нець", "украї`нка", "італі`єць"], a: 1},
    {type: "listen", uk: "І Тара`с украї`нець.", q: "Che cosa dice Olena di Taras?", options: ["Che è italiano", "Che è di Roma", "Che è ucraino"], a: 2},
    {type: "gap", uk: "___ це? — Це Оле`на.", it: "Chi è? — È Olena.", options: ["Що", "Хто", "Де"], a: 1},
    {type: "say", situation: "Vuoi sapere se Olena è ucraina.", options: ["Ти італі`йка?", "Ти з Ри`му?", "А ти украї`нка?"], a: 2},
    {type: "listen", uk: "А хто там? Італі`йці?", q: "Che cosa chiede Taras?", options: ["Se quelle persone sono italiane", "Dove sono gli italiani", "Se vuoi un caffè italiano"], a: 0},
    {type: "build", it: "Sì, sono italiano. E tu sei ucraina?", tokens: ["Так,", "я", "італі`єць.", "А", "ти", "украї`нка?"]}
  ],
  write: ["хто", "украї`нка"]
},

/* ===================== s31 ===================== */
{
  id: "s31", n: 31,
  chapter: "Con Olena in centro",
  title: "Parli ucraino?",
  situation: "Olena si accorge che capisci qualche parola e ti fa una domanda diretta.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ти розмовля`єш украї`нською?", it: "Parli ucraino?"},
    {who: "me", uk: "Так, я тро`хи розмовля`ю украї`нською. Я вчу украї`нську.", it: "Sì, parlo un po' ucraino. Sto studiando l'ucraino."},
    {who: "Оле`на", sex: "f", uk: "Ду`же до`бре! А я тро`хи розмовля`ю італі`йською.", it: "Benissimo! E io parlo un po' d'italiano."},
    {who: "Оле`на", sex: "f", uk: "Ти давно` вчиш украї`нську?", it: "Studi ucraino da tanto?"},
    {who: "me", uk: "Ви`бач, я не розумі`ю. Пові`льніше, будь ла`ска.", it: "Scusa, non capisco. Più piano, per favore."},
    {who: "Оле`на", sex: "f", uk: "Ти… давно`… вчиш… украї`нську?", it: "Studi… ucraino… da tanto?"}
  ],
  build: [
    {uk: "Розмовля`ю.", it: "Parlo.", add: "Розмовля`ю", note: "«parlo»"},
    {uk: "Я розмовля`ю украї`нською.", it: "Parlo ucraino.", add: "украї`нською", note: "«in ucraino»: un blocco, come італі`йською «in italiano»."},
    {uk: "Я тро`хи розмовля`ю украї`нською.", it: "Parlo un po' ucraino.", add: "тро`хи", note: "«un po'»: va prima del verbo."}
  ],
  focus: {
    title: "«Розмовля`ю», «розмовля`єш»",
    html: "<p>Il verbo cambia la fine secondo la persona: <b>я розмовля`ю</b> «parlo», <b>ти розмовля`єш</b> «parli». La lingua si dice con un blocco: <b>украї`нською</b> «in ucraino», <b>італі`йською</b> «in italiano».</p><p>Per dire che la stai studiando: <b>Я вчу украї`нську</b>.</p>",
    examples: [
      {uk: "Ти розмовля`єш украї`нською?", it: "Parli ucraino?"},
      {uk: "Я тро`хи розмовля`ю украї`нською.", it: "Parlo un po' ucraino."},
      {uk: "Я розмовля`ю італі`йською.", it: "Parlo italiano."},
      {uk: "Я вчу украї`нську.", it: "Studio l'ucraino."},
      {uk: "Ти розмовля`єш італі`йською? — Тро`хи.", it: "Parli italiano? — Un po'."}
    ]
  },
  notice: "",
  words: [
    {uk: "розмовля`ю", it: "parlo"},
    {uk: "розмовля`єш", it: "parli"},
    {uk: "украї`нською", it: "in ucraino"},
    {uk: "італі`йською", it: "in italiano"},
    {uk: "тро`хи", it: "un po'"},
    {uk: "вчу", it: "studio, imparo (вчу украї`нську: studio l'ucraino)"}
  ],
  practice: [
    {type: "listen", uk: "Ти розмовля`єш украї`нською?", q: "Che cosa ti chiede Olena?", options: ["Se parli ucraino", "Se sei ucraino", "Se studi a Kyiv"], a: 0},
    {type: "say", situation: "Rispondi che parli un po' ucraino.", options: ["Я не розумі`ю.", "Я тро`хи розмовля`ю украї`нською.", "Я розмовля`ю італі`йською."], a: 1},
    {type: "gap", uk: "Я ___ розмовля`ю украї`нською.", it: "Parlo un po' ucraino.", options: ["ду`же", "не", "тро`хи"], a: 2},
    {type: "gap", uk: "Ти ___ італі`йською?", it: "Parli italiano?", options: ["розмовля`ю", "розмовля`єш", "вчу"], a: 1},
    {type: "listen", uk: "А я тро`хи розмовля`ю італі`йською.", q: "Che cosa dice Olena?", options: ["Che studia l'inglese", "Che non parla italiano", "Che parla un po' d'italiano"], a: 2},
    {type: "say", situation: "Vuoi dire a Olena che stai studiando l'ucraino.", options: ["Я вчу украї`нську.", "Я украї`нка.", "Я з Ки`єва."], a: 0},
    {type: "build", it: "Parlo un po' ucraino.", tokens: ["Я", "тро`хи", "розмовля`ю", "украї`нською."]}
  ],
  write: ["вчу", "тро`хи"]
},

/* ===================== s32 ===================== */
{
  id: "s32", n: 32,
  chapter: "Con Olena in centro",
  title: "Che bella cattedrale",
  situation: "Dal Khreshchatyk salite a piedi verso Santa Sofia. Davanti alla cattedrale ti fermi a guardare le cupole dorate.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ось Софі`йський собо`р.", it: "Ecco la cattedrale di Santa Sofia."},
    {who: "me", uk: "Це ду`же краси`вий собо`р!", it: "È una cattedrale molto bella!"},
    {who: "Оле`на", sex: "f", uk: "Так, і ду`же стари`й.", it: "Sì, e molto antica."},
    {who: "Тара`с", sex: "m", uk: "А це Володи`мирська ву`лиця. Теж краси`ва, так?", it: "E questa è via Volodymyrska. Bella anche lei, no?"},
    {who: "me", uk: "Так, ду`же краси`ва. Яке` краси`ве мі`сто!", it: "Sì, bellissima. Che bella città!"}
  ],
  build: [
    {uk: "Собо`р.", it: "Cattedrale.", add: "Собо`р", note: "«cattedrale»"},
    {uk: "Краси`вий собо`р.", it: "Una bella cattedrale.", add: "Краси`вий", note: "«bello»: l'aggettivo va prima del nome."},
    {uk: "Ду`же краси`вий собо`р.", it: "Una cattedrale molto bella.", add: "Ду`же", note: "«molto», già noto."},
    {uk: "Це ду`же краси`вий собо`р.", it: "È una cattedrale molto bella.", add: "Це", note: "«questo è»: ancora niente verbo."}
  ],
  focus: {
    title: "Bello, bella",
    html: "<p>L'aggettivo cambia la fine con la parola che accompagna: <b>краси`вий собо`р</b> (-ий), <b>краси`ва ву`лиця</b> (-а), <b>краси`ве мі`сто</b> (-е).</p><p>Per esclamare metti davanti <b>яки`й</b>, <b>яка`</b>, <b>яке`</b>: <b>Яке` краси`ве мі`сто!</b> «Che bella città!».</p>",
    examples: [
      {uk: "Краси`вий собо`р.", it: "Una bella cattedrale."},
      {uk: "Краси`ва ву`лиця.", it: "Una bella via."},
      {uk: "Краси`ве мі`сто.", it: "Una bella città."},
      {uk: "Яки`й стари`й собо`р!", it: "Che cattedrale antica!"},
      {uk: "Ки`їв — ду`же краси`ве мі`сто.", it: "Kyiv è una città molto bella."}
    ]
  },
  notice: "",
  words: [
    {uk: "собо`р", it: "cattedrale"},
    {uk: "краси`вий", it: "bello"},
    {uk: "ву`лиця", it: "via, strada"},
    {uk: "мі`сто", it: "città"},
    {uk: "стари`й", it: "vecchio, antico"},
    {uk: "яки`й", it: "che…! (esclamando); quale"}
  ],
  practice: [
    {type: "say", situation: "Davanti a Santa Sofia vuoi dire che è una cattedrale molto bella.", options: ["Це ду`же краси`вий собо`р.", "Це ду`же стари`й готе`ль.", "Де тут собо`р?"], a: 0},
    {type: "gap", uk: "Краси`ва ___.", it: "Una bella via.", options: ["собо`р", "мі`сто", "ву`лиця"], a: 2},
    {type: "gap", uk: "Яке` ___ мі`сто!", it: "Che bella città!", options: ["краси`вий", "краси`ве", "краси`ва"], a: 1},
    {type: "listen", uk: "Так, і ду`же стари`й.", q: "Che cosa aggiunge Olena sulla cattedrale?", options: ["Che è molto antica", "Che è chiusa", "Che è lontana"], a: 0},
    {type: "listen", uk: "А це Володи`мирська ву`лиця.", q: "Che cosa ti mostra Taras?", options: ["Una cattedrale", "Una via", "Una stazione"], a: 1},
    {type: "say", situation: "Guardi i tetti e le cupole. Esclami: «Che bella città!».", options: ["Це мій готе`ль.", "Мі`сто дале`ко?", "Яке` краси`ве мі`сто!"], a: 2},
    {type: "build", it: "È una cattedrale molto bella.", tokens: ["Це", "ду`же", "краси`вий", "собо`р."]}
  ],
  write: ["мі`сто", "собо`р"]
},

/* ===================== s33 ===================== */
{
  id: "s33", n: 33,
  chapter: "Con Olena in centro",
  title: "Dove abiti?",
  situation: "Vi sedete su una panchina davanti a Santa Sofia. Olena ti chiede dove stai a Kyiv.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, де ти живе`ш?", it: "Marco, dove abiti?"},
    {who: "me", uk: "Тепе`р я живу` в готе`лі на Подо`лі.", it: "Adesso abito in un albergo a Podil."},
    {who: "Оле`на", sex: "f", uk: "На Подо`лі? Я теж живу` на Подо`лі!", it: "A Podil? Anch'io abito a Podil!"},
    {who: "me", uk: "Ду`же до`бре! А ти, Тара`се?", it: "Benissimo! E tu, Taras?"},
    {who: "Тара`с", sex: "m", uk: "Я живу` дале`ко, на Оболо`ні.", it: "Io abito lontano, a Obolon."}
  ],
  build: [
    {uk: "Я живу` в готе`лі.", it: "Abito in albergo.", add: "живу` в готе`лі", note: "«abito in albergo»: готе`ль diventa в готе`лі."},
    {uk: "Я живу` в готе`лі на Подо`лі.", it: "Abito in un albergo a Podil.", add: "на Подо`лі", note: "«a Podil», il quartiere vecchio vicino al fiume."},
    {uk: "Тепе`р я живу` в готе`лі на Подо`лі.", it: "Adesso abito in un albergo a Podil.", add: "Тепе`р", note: "«ora, per il momento»"}
  ],
  focus: {
    title: "«Де ти живе`ш?»",
    html: "<p><b>Я живу`</b> «abito», <b>ти живе`ш</b> «abiti»: la stessa coppia di <b>хо`чу / хо`чеш</b>. La domanda: <b>Де ти живе`ш?</b></p><p>Il posto viene dopo <b>в</b> o <b>на</b>: <b>в готе`лі</b> «in albergo», <b>на Подо`лі</b> «a Podil», <b>в Ри`мі</b> «a Roma».</p>",
    examples: [
      {uk: "Де ти живе`ш?", it: "Dove abiti?"},
      {uk: "Я живу` в Ри`мі.", it: "Abito a Roma."},
      {uk: "Тепе`р я живу` в Ки`єві.", it: "Adesso abito a Kyiv."},
      {uk: "Я живу` в готе`лі.", it: "Abito in albergo."},
      {uk: "Я теж живу` на Подо`лі.", it: "Anch'io abito a Podil."}
    ]
  },
  notice: "<p><b>на ґа`нку</b>, <b>на Хреща`тику</b>, <b>в готе`лі</b>, <b>на Подо`лі</b>: quando dici dove sei o dove abiti, dopo <b>в</b> o <b>на</b> la parola finisce in -і o in -у. Non serve calcolarlo: ascolta e riusa i blocchi.</p>",
  words: [
    {uk: "живу`", it: "abito, vivo"},
    {uk: "живе`ш", it: "abiti, vivi"},
    {uk: "тепе`р", it: "ora, adesso"},
    {uk: "Поді`л", it: "Podil, quartiere di Kyiv (на Подо`лі: a Podil)"}
  ],
  practice: [
    {type: "listen", uk: "Ма`рко, де ти живе`ш?", q: "Che cosa ti chiede Olena?", options: ["Dove vai", "Dove abiti", "Di dove sei"], a: 1},
    {type: "say", situation: "Dici che adesso abiti in un albergo a Podil.", options: ["Я ї`ду на Поді`л.", "Я з Ки`єва.", "Тепе`р я живу` в готе`лі на Подо`лі."], a: 2},
    {type: "gap", uk: "Я ___ в Ри`мі.", it: "Abito a Roma.", options: ["живу`", "живе`ш", "ї`ду"], a: 0},
    {type: "gap", uk: "Де ти ___?", it: "Dove abiti?", options: ["живу`", "йду", "живе`ш"], a: 2},
    {type: "listen", uk: "Я живу` дале`ко, на Оболо`ні.", q: "Dove abita Taras?", options: ["Lontano, a Obolon", "Vicino, a Podil", "In centro"], a: 0},
    {type: "say", situation: "Olena abita a Podil. Anche tu!", options: ["Ти живе`ш дале`ко?", "Я теж живу` на Подо`лі!", "Ні, не тре`ба."], a: 1},
    {type: "build", it: "Adesso abito in un albergo a Podil.", tokens: ["Тепе`р", "я", "живу`", "в", "готе`лі", "на", "Подо`лі."]}
  ],
  write: ["живу`", "тепе`р"]
},

/* ===================== s34 ===================== */
{
  id: "s34", n: 34,
  chapter: "Con Olena in centro",
  title: "Mi piace Kyiv",
  situation: "Nel tardo pomeriggio arrivate al belvedere sopra il Dnipro. Sotto di voi il fiume, i ponti e i parchi.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ось Дніпро`!", it: "Ecco il Dnipro!"},
    {who: "Тара`с", sex: "m", uk: "Ма`рко, тобі` подо`бається Ки`їв?", it: "Marco, ti piace Kyiv?"},
    {who: "me", uk: "Так! Мені` ду`же подо`бається Ки`їв.", it: "Sì! Kyiv mi piace molto."},
    {who: "Оле`на", sex: "f", uk: "А парк? Тобі` подо`бається?", it: "E il parco? Ti piace?"},
    {who: "me", uk: "Так, це ду`же краси`вий парк.", it: "Sì, è un parco molto bello."},
    {who: "Оле`на", sex: "f", uk: "Мені` теж ду`же подо`бається.", it: "Piace molto anche a me."}
  ],
  build: [
    {uk: "Подо`бається.", it: "Piace.", add: "Подо`бається", note: "«piace»"},
    {uk: "Мені` подо`бається.", it: "Mi piace.", add: "Мені`", note: "«a me»: lo conosci da «мені` теж»."},
    {uk: "Мені` подо`бається Ки`їв.", it: "Mi piace Kyiv.", add: "Ки`їв", note: "la cosa che piace va dopo, come in italiano."},
    {uk: "Мені` ду`же подо`бається Ки`їв.", it: "Kyiv mi piace molto.", add: "ду`же", note: "«molto»: va prima del verbo."}
  ],
  focus: {
    title: "«Мені` подо`бається»",
    html: "<p>Come in italiano, una cosa «piace a qualcuno»: <b>мені` подо`бається</b> «a me piace», <b>тобі` подо`бається?</b> «a te piace?».</p><p>Per dire che non ti piace metti <b>не</b> davanti al verbo: <b>Мені` не подо`бається</b>.</p>",
    examples: [
      {uk: "Мені` подо`бається Ки`їв.", it: "Mi piace Kyiv."},
      {uk: "Тобі` подо`бається Ки`їв?", it: "Ti piace Kyiv?"},
      {uk: "Мені` ду`же подо`бається Дніпро`.", it: "Il Dnipro mi piace molto."},
      {uk: "Тобі` подо`бається парк? — Так, ду`же.", it: "Ti piace il parco? — Sì, molto."},
      {uk: "Мені` не подо`бається ка`ва без цу`кру.", it: "Il caffè senza zucchero non mi piace."}
    ]
  },
  notice: "",
  words: [
    {uk: "подо`бається", it: "piace"},
    {uk: "тобі`", it: "a te"},
    {uk: "парк", it: "parco"},
    {uk: "Дніпро`", it: "il Dnipro (il fiume di Kyiv)"}
  ],
  practice: [
    {type: "listen", uk: "Ма`рко, тобі` подо`бається Ки`їв?", q: "Che cosa ti chiede Taras?", options: ["Se Kyiv ti piace", "Se abiti a Kyiv", "Se vai a Kyiv"], a: 0},
    {type: "say", situation: "Kyiv ti piace moltissimo.", options: ["Мені` теж.", "Мені` ду`же подо`бається Ки`їв.", "Тобі` подо`бається Ки`їв?"], a: 1},
    {type: "gap", uk: "___ подо`бається парк?", it: "Ti piace il parco?", options: ["Мені`", "Ти", "Тобі`"], a: 2},
    {type: "gap", uk: "Мені` ___ подо`бається Ки`їв.", it: "Kyiv mi piace molto.", options: ["ду`же", "вже", "тут"], a: 0},
    {type: "listen", uk: "Мені` не подо`бається ка`ва без цу`кру.", q: "Che cosa non piace a Olena?", options: ["Il tè verde", "Il caffè senza zucchero", "Il caffè con latte"], a: 1},
    {type: "say", situation: "Olena dice «Мені` ду`же подо`бається Дніпро`». Piace anche a te.", options: ["Ні, дя`кую.", "Тобі` теж?", "Мені` теж!"], a: 2},
    {type: "build", it: "Kyiv mi piace molto.", tokens: ["Мені`", "ду`же", "подо`бається", "Ки`їв."]}
  ],
  write: ["парк", "тобі`"]
},

/* ===================== s35 ===================== */
{
  id: "s35", n: 35,
  chapter: "Con Olena in centro",
  title: "Ho fame",
  situation: "È ormai sera e avete camminato per ore. Ti accorgi di avere una gran fame.",
  letters: [],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Ма`рко, ти хо`чеш ї`сти?", it: "Marco, hai fame? (lett. vuoi mangiare?)"},
    {who: "me", uk: "Так, я ду`же хо`чу ї`сти і пи`ти!", it: "Sì, ho tanta fame e sete!"},
    {who: "Оле`на", sex: "f", uk: "Я теж. Тут бли`зько є до`брий рестора`н.", it: "Anch'io. Qui vicino c'è un buon ristorante."},
    {who: "me", uk: "Дале`ко?", it: "È lontano?"},
    {who: "Оле`на", sex: "f", uk: "Ні, ду`же бли`зько. Пря`мо, а по`тім лі`воруч.", it: "No, vicinissimo. Dritto, e poi a sinistra."},
    {who: "Тара`с", sex: "m", uk: "Ході`мо!", it: "Andiamo!"},
    {who: "me", uk: "Ході`мо!", it: "Andiamo!"}
  ],
  build: [
    {uk: "Ї`сти.", it: "Mangiare.", add: "Ї`сти", note: "«mangiare»"},
    {uk: "Я хо`чу ї`сти.", it: "Ho fame.", add: "Я хо`чу", note: "«voglio», già noto: «voglio mangiare» = ho fame."},
    {uk: "Я ду`же хо`чу ї`сти.", it: "Ho tanta fame.", add: "ду`же", note: "«molto»: prima del verbo."},
    {uk: "Я ду`же хо`чу ї`сти і пи`ти.", it: "Ho tanta fame e sete.", add: "і пи`ти", note: "«e bere»: voglio mangiare e bere."}
  ],
  focus: {
    title: "«Хо`чу» + un'azione",
    html: "<p>Dopo <b>хо`чу</b> puoi mettere una cosa (<b>хо`чу во`ду</b>) o un'azione: <b>хо`чу ї`сти</b> «voglio mangiare», <b>хо`чу пи`ти</b> «voglio bere». L'azione finisce in <b>-ти</b>, come l'italiano «-re».</p><p><b>Ході`мо!</b> «Andiamo!» chiude ogni discussione.</p>",
    examples: [
      {uk: "Я хо`чу ї`сти.", it: "Ho fame. (lett. voglio mangiare)"},
      {uk: "Ти хо`чеш пи`ти?", it: "Hai sete? (lett. vuoi bere?)"},
      {uk: "Я хо`чу пи`ти. Мо`жна во`ду?", it: "Ho sete. Posso avere dell'acqua?"},
      {uk: "Тут бли`зько є рестора`н.", it: "Qui vicino c'è un ristorante."},
      {uk: "Ході`мо в рестора`н!", it: "Andiamo al ristorante!"}
    ]
  },
  notice: "<p><b>розумі`ю</b>, <b>хо`чу / хо`чеш</b>, <b>живу` / живе`ш</b>, <b>розмовля`ю / розмовля`єш</b>: con <b>я</b> il verbo finisce in -у o -ю, con <b>ти</b> in -еш o -єш. Con <b>ви</b> la fine si allunga: <b>ви хо`чете</b>, <b>ви розмовля`єте</b>.</p>",
  words: [
    {uk: "ї`сти", it: "mangiare"},
    {uk: "пи`ти", it: "bere"},
    {uk: "ході`мо", it: "andiamo"},
    {uk: "рестора`н", it: "ristorante"}
  ],
  practice: [
    {type: "say", situation: "Hai molta fame. Come lo dici?", options: ["Я ду`же хо`чу ї`сти.", "Я ду`же хо`чу пи`ти.", "Мені` подо`бається рестора`н."], a: 0},
    {type: "listen", uk: "Ти хо`чеш ї`сти?", q: "Che cosa ti chiede Taras?", options: ["Se hai sete", "Se hai fame", "Se vuoi tornare in albergo"], a: 1},
    {type: "gap", uk: "Я хо`чу ___. Мо`жна во`ду?", it: "Ho sete. Posso avere dell'acqua?", options: ["ї`сти", "ході`мо", "пи`ти"], a: 2},
    {type: "listen", uk: "Тут бли`зько є до`брий рестора`н.", q: "Che cosa dice Olena?", options: ["Che il ristorante è lontano", "Che il ristorante è chiuso", "Che qui vicino c'è un buon ristorante"], a: 2},
    {type: "gap", uk: "Я ду`же хо`чу ї`сти і ___.", it: "Ho tanta fame e sete.", options: ["пи`ти", "ї`сти", "чай"], a: 0},
    {type: "say", situation: "Siete pronti per andare al ristorante.", options: ["Бува`й!", "Ході`мо!", "На добра`ніч!"], a: 1},
    {type: "build", it: "Ho tanta fame e sete.", tokens: ["Я", "ду`же", "хо`чу", "ї`сти", "і", "пи`ти."]}
  ],
  write: ["пи`ти", "ї`сти"]
},

/* ===================== s36 ===================== */
{
  id: "s36", n: 36,
  chapter: "Con Olena in centro",
  title: "Il tuo numero",
  situation: "Dopo cena, davanti al ristorante, vi salutate. Chiedi a Olena il suo numero e lo scrivi mentre lo detta.",
  letters: [],
  lines: [
    {who: "me", uk: "Оле`но, мо`жна твій но`мер телефо`ну?", it: "Olena, posso avere il tuo numero di telefono?"},
    {who: "Оле`на", sex: "f", uk: "Так, звича`йно. Нуль, де`в'ять, сім, шість, п'ять…", it: "Sì, certo. Zero, nove, sette, sei, cinque…"},
    {who: "me", uk: "Пові`льніше, будь ла`ска.", it: "Più piano, per favore."},
    {who: "Оле`на", sex: "f", uk: "Нуль, де`в'ять, сім. Шість, п'ять, ві`сім. Два, оди`н. Чоти`ри, три.", it: "Zero, nove, sette. Sei, cinque, otto. Due, uno. Quattro, tre."},
    {who: "me", uk: "Дя`кую! Ось мій но`мер.", it: "Grazie! Ecco il mio numero."},
    {who: "Оле`на", sex: "f", uk: "Дя`кую! На добра`ніч, Ма`рко!", it: "Grazie! Buonanotte, Marco!"}
  ],
  build: [
    {uk: "Твій но`мер?", it: "Il tuo numero?", add: "Твій но`мер", note: "«il tuo numero»: due parole già note."},
    {uk: "Мо`жна твій но`мер?", it: "Posso avere il tuo numero?", add: "Мо`жна", note: "«si può…?», la richiesta gentile."},
    {uk: "Мо`жна твій но`мер телефо`ну?", it: "Posso avere il tuo numero di telefono?", add: "телефо`ну", note: "«di telefono»: senza, но`мер può essere anche la camera."}
  ],
  focus: {
    title: "Le cifre da 0 a 9",
    html: "<p>I numeri di telefono si dettano a cifre o a piccoli gruppi. Le cifre: <b>нуль</b> 0, <b>оди`н</b> 1, <b>два</b> 2, <b>три</b> 3, <b>чоти`ри</b> 4, <b>п'ять</b> 5, <b>шість</b> 6, <b>сім</b> 7, <b>ві`сім</b> 8, <b>де`в'ять</b> 9.</p><p>Se dettano troppo in fretta: <b>Пові`льніше, будь ла`ска</b> o <b>Ще раз, будь ла`ска</b>.</p>",
    examples: [
      {uk: "Мо`жна твій но`мер телефо`ну?", it: "Posso avere il tuo numero di telefono?"},
      {uk: "Нуль, де`в'ять, сім.", it: "Zero, nove, sette."},
      {uk: "Шість, п'ять, ві`сім.", it: "Sei, cinque, otto."},
      {uk: "Ось мій но`мер.", it: "Ecco il mio numero."},
      {uk: "Ще раз, будь ла`ска.", it: "Ancora una volta, per favore."}
    ]
  },
  notice: "",
  words: [
    {uk: "телефо`ну", it: "di telefono (но`мер телефо`ну: numero di telefono)"},
    {uk: "нуль", it: "zero"},
    {uk: "шість", it: "sei"},
    {uk: "сім", it: "sette"},
    {uk: "ві`сім", it: "otto"},
    {uk: "де`в'ять", it: "nove"}
  ],
  practice: [
    {type: "say", situation: "Vuoi chiedere a Olena il suo numero di telefono.", options: ["Ось мій но`мер.", "Це твій но`мер?", "Мо`жна твій но`мер телефо`ну?"], a: 2},
    {type: "listen", uk: "Шість, п'ять, ві`сім.", q: "Quali cifre detta Olena?", options: ["6 5 8", "7 5 9", "6 9 8"], a: 0},
    {type: "gap", uk: "Нуль, ___, сім.", it: "Zero, nove, sette.", options: ["ві`сім", "де`в'ять", "шість"], a: 1},
    {type: "listen", uk: "Нуль, де`в'ять, сім.", q: "Come comincia il numero di Olena?", options: ["0 8 7", "0 9 6", "0 9 7"], a: 2},
    {type: "gap", uk: "Мо`жна твій но`мер ___?", it: "Posso avere il tuo numero di telefono?", options: ["телефо`ну", "готе`ль", "па`спорт"], a: 0},
    {type: "say", situation: "Olena detta troppo in fretta. Che cosa le chiedi?", options: ["До за`втра!", "Пові`льніше, будь ла`ска.", "Ось мій но`мер."], a: 1},
    {type: "build", it: "Posso avere il tuo numero di telefono?", tokens: ["Мо`жна", "твій", "но`мер", "телефо`ну?"]}
  ],
  write: ["сім", "нуль"]
}

);
