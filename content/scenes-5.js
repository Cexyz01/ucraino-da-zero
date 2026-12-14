/* Scene s49–s60: fine del capitolo «Parlare di sé» e capitolo «Piani, festa e fine settimana».
   Chiudono la prima parte del corso a scene (vedi content/scenes-plan.md). */
window.SCENES = window.SCENES || [];
SCENES.push(

/* ===================== s49 ===================== */
{
  id: "s49", n: 49,
  chapter: "Parlare di sé",
  title: "Il fine settimana",
  situation: "Sei di nuovo al caffè con Olena. Lei ti chiede che cosa fai di solito nel fine settimana, quando non lavori.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, що ти ро`биш у вихідні`?", it: "Marco, che cosa fai nel fine settimana?"},
    {who: "me", uk: "У субо`ту і в неді`лю я не працю`ю.", it: "Il sabato e la domenica non lavoro."},
    {who: "Оле`на", sex: "f", uk: "А що ти ро`биш?", it: "E che cosa fai?"},
    {who: "me", uk: "Я люблю` гуля`ти і чита`ти. А ти?", it: "Mi piace passeggiare e leggere. E tu?"},
    {who: "Оле`на", sex: "f", uk: "А я працю`ю в субо`ту. Але` в неді`лю я теж гуля`ю.", it: "Io invece il sabato lavoro. Ma la domenica passeggio anch'io."},
    {who: "me", uk: "А в понеді`лок?", it: "E il lunedì?"},
    {who: "Оле`на", sex: "f", uk: "У понеді`лок і в п'я`тницю я працю`ю в о`фісі.", it: "Il lunedì e il venerdì lavoro in ufficio."}
  ],
  build: [
    {uk: "Я не працю`ю.", it: "Non lavoro.", add: "не", note: "come in «Я не розумі`ю»."},
    {uk: "У субо`ту я не працю`ю.", it: "Il sabato non lavoro.", add: "У субо`ту", note: "«sabato, di sabato»: у + il giorno."},
    {uk: "У субо`ту і в неді`лю я не працю`ю.", it: "Il sabato e la domenica non lavoro.", add: "і в неді`лю", note: "«e la domenica». Dopo і si dice в invece di у."}
  ],
  focus: {
    title: "«У субо`ту»: in che giorno",
    html: "<p>Per dire in che giorno fai qualcosa: <b>у</b> + il giorno. <b>У субо`ту</b> «sabato», <b>у неді`лю</b> «domenica», <b>у понеді`лок</b> «lunedì», <b>у п'я`тницю</b> «venerdì».</p><p><b>У вихідні`</b> vuol dire «nel fine settimana». Dopo una vocale <b>у</b> diventa spesso <b>в</b>: <b>і в неді`лю</b>.</p>",
    examples: [
      {uk: "Що ти ро`биш у вихідні`?", it: "Che cosa fai nel fine settimana?"},
      {uk: "У субо`ту я не працю`ю.", it: "Il sabato non lavoro."},
      {uk: "У неді`лю я люблю` гуля`ти.", it: "La domenica mi piace passeggiare."},
      {uk: "У понеді`лок я працю`ю в о`фісі.", it: "Il lunedì lavoro in ufficio."},
      {uk: "А в п'я`тницю?", it: "E il venerdì?"}
    ]
  },
  notice: "",
  words: [
    {uk: "у субо`ту", it: "sabato, di sabato"},
    {uk: "у неді`лю", it: "domenica, di domenica"},
    {uk: "у понеді`лок", it: "lunedì, di lunedì"},
    {uk: "у п'я`тницю", it: "venerdì, di venerdì"},
    {uk: "ро`биш", it: "fai"},
    {uk: "вихідні`", it: "fine settimana (у вихідні`: nel fine settimana)"}
  ],
  practice: [
    {type: "listen", uk: "Що ти ро`биш у вихідні`?", q: "Che cosa ti chiede Olena?", options: ["Dove abiti", "Che cosa fai nel fine settimana", "A che ora lavori"], a: 1},
    {type: "say", situation: "Il sabato e la domenica sei libero. Come lo dici?", options: ["У субо`ту і в неді`лю я не працю`ю.", "У понеді`лок я працю`ю.", "Я не розумі`ю."], a: 0},
    {type: "gap", uk: "У ___ я не працю`ю.", it: "Il sabato non lavoro.", options: ["субо`ту", "о`фісі", "вихідні`"], a: 0},
    {type: "listen", uk: "А я працю`ю в субо`ту.", q: "Che cosa fa Olena il sabato?", options: ["Passeggia", "Legge", "Lavora"], a: 2},
    {type: "gap", uk: "Що ти ___ у вихідні`?", it: "Che cosa fai nel fine settimana?", options: ["працю`ю", "ро`биш", "люблю`"], a: 1},
    {type: "say", situation: "Olena ti ha detto del sabato. Chiedile del lunedì.", options: ["У понеді`лок я в о`фісі.", "Що ти ро`биш?", "А в понеді`лок?"], a: 2},
    {type: "listen", uk: "У понеді`лок і в п'я`тницю я працю`ю в о`фісі.", q: "Quando lavora in ufficio Olena?", options: ["Lunedì e venerdì", "Sabato e domenica", "Solo il lunedì"], a: 0},
    {type: "build", it: "Il sabato e la domenica non lavoro.", tokens: ["У", "субо`ту", "і", "в", "неді`лю", "я", "не", "працю`ю."]}
  ],
  write: ["субо`ту", "ро`биш"]
},

/* ===================== s50 ===================== */
{
  id: "s50", n: 50,
  chapter: "Parlare di sé",
  title: "A che ora?",
  situation: "Olena deve andare. Prima di salutarti propone di vedervi domani sera e fissate l'ora.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, ході`мо за`втра в рестора`н?", it: "Marco, domani andiamo al ristorante?"},
    {who: "me", uk: "Так! О котрі`й?", it: "Sì! A che ora?"},
    {who: "Оле`на", sex: "f", uk: "О сьо`мій чи о восьмі`й?", it: "Alle sette o alle otto?"},
    {who: "me", uk: "До`бре, за`втра о сьо`мій.", it: "Va bene, domani alle sette."},
    {who: "me", uk: "А котра` годи`на за`раз?", it: "E che ore sono adesso?"},
    {who: "Оле`на", sex: "f", uk: "Вже шо`ста! Бува`й, Ма`рко!", it: "Sono già le sei! Ciao, Marco!"},
    {who: "me", uk: "Бува`й! До за`втра!", it: "Ciao! A domani!"}
  ],
  build: [
    {uk: "О сьо`мій.", it: "Alle sette.", add: "О сьо`мій", note: "«alle sette»"},
    {uk: "За`втра о сьо`мій.", it: "Domani alle sette.", add: "За`втра", note: "«domani», come in «До за`втра»."},
    {uk: "До`бре, за`втра о сьо`мій.", it: "Va bene, domani alle sette.", add: "До`бре", note: "accetti la proposta."}
  ],
  focus: {
    title: "«О сьо`мій»: a che ora",
    html: "<p>Per un appuntamento: <b>О котрі`й?</b> «A che ora?» — <b>О сьо`мій</b> «alle sette», <b>о восьмі`й</b> «alle otto». Dopo <b>о</b> l'ora finisce in <b>-ій</b>.</p><p>Per sapere che ore sono adesso chiedi <b>Котра` годи`на?</b>. La risposta è breve: <b>Шо`ста</b> «le sei», <b>Сьо`ма</b> «le sette».</p>",
    examples: [
      {uk: "О котрі`й? — О сьо`мій.", it: "A che ora? — Alle sette."},
      {uk: "За`втра о восьмі`й.", it: "Domani alle otto."},
      {uk: "До`бре, за`втра о сьо`мій.", it: "Va bene, domani alle sette."},
      {uk: "Котра` годи`на? — Вже шо`ста.", it: "Che ore sono? — Sono già le sei."},
      {uk: "Сніда`нок о восьмі`й.", it: "La colazione è alle otto."}
    ]
  },
  notice: "",
  words: [
    {uk: "за`втра", it: "domani"},
    {uk: "о котрі`й?", it: "a che ora?"},
    {uk: "о сьо`мій", it: "alle sette"},
    {uk: "о восьмі`й", it: "alle otto"},
    {uk: "котра` годи`на?", it: "che ore sono?"}
  ],
  practice: [
    {type: "listen", uk: "Ма`рко, ході`мо за`втра в рестора`н?", q: "Che cosa ti propone Olena?", options: ["Di andare al ristorante domani", "Di andare al parco oggi", "Di prendere un caffè adesso"], a: 0},
    {type: "say", situation: "Accetti, ma vuoi sapere l'ora.", options: ["Котра` годи`на?", "Так! О котрі`й?", "Бува`й!"], a: 1},
    {type: "listen", uk: "О сьо`мій чи о восьмі`й?", q: "Quali orari propone Olena?", options: ["Le sei o le sette", "Le otto o le nove", "Le sette o le otto"], a: 2},
    {type: "gap", uk: "До`бре, за`втра о ___.", it: "Va bene, domani alle sette.", options: ["сьо`мій", "восьмі`й", "котрі`й"], a: 0},
    {type: "say", situation: "Hai lasciato il telefono in albergo. Chiedi a Olena che ore sono.", options: ["О котрі`й?", "За`втра о сьо`мій.", "Котра` годи`на?"], a: 2},
    {type: "listen", uk: "Вже шо`ста!", q: "Che ore sono?", options: ["Le sette", "Le sei", "Le otto"], a: 1},
    {type: "gap", uk: "___ о восьмі`й.", it: "Domani alle otto.", options: ["До`бре", "За`втра", "Вже"], a: 1},
    {type: "build", it: "Va bene, domani alle sette.", tokens: ["До`бре,", "за`втра", "о", "сьо`мій."]}
  ],
  write: ["за`втра", "о сьо`мій"]
},

/* ===================== s51 ===================== */
{
  id: "s51", n: 51,
  chapter: "Parlare di sé",
  title: "Quanti anni hai?",
  situation: "Olena ti racconta che sabato è il suo compleanno. Da lì passate a parlare di età, anche dei tuoi genitori.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "У субо`ту в ме`не день наро`дження.", it: "Sabato è il mio compleanno."},
    {who: "me", uk: "Так? А скі`льки тобі` ро`ків?", it: "Davvero? E quanti anni hai?"},
    {who: "Оле`на", sex: "f", uk: "Бу`де три`дцять. А тобі`?", it: "Ne compio trenta (lett. saranno trenta). E tu?"},
    {who: "me", uk: "Мені` вже три`дцять ро`ків.", it: "Io ho già trent'anni."},
    {who: "Оле`на", sex: "f", uk: "А скі`льки ро`ків твоє`му та`тові?", it: "E quanti anni ha tuo papà?"},
    {who: "me", uk: "Та`то? П'ятдеся`т ві`сім.", it: "Papà? Cinquantotto."},
    {who: "Оле`на", sex: "f", uk: "А ма`мі?", it: "E la mamma?"},
    {who: "me", uk: "П'ятдеся`т п'ять.", it: "Cinquantacinque."}
  ],
  build: [
    {uk: "Три`дцять.", it: "Trenta.", add: "Три`дцять", note: "«trenta»"},
    {uk: "Мені` три`дцять.", it: "Ho trent'anni.", add: "Мені`", note: "«a me», come in «Мені` теж»."},
    {uk: "Мені` три`дцять ро`ків.", it: "Ho trent'anni.", add: "ро`ків", note: "«anni»"},
    {uk: "Мені` вже три`дцять ро`ків.", it: "Ho già trent'anni.", add: "вже", note: "«già», già noto."}
  ],
  focus: {
    title: "«Мені` три`дцять ро`ків»",
    html: "<p>L'età si dice con <b>мені`</b> «a me» e senza verbo: <b>Мені` три`дцять ро`ків</b>, lett. «a me trenta anni».</p><p>Per chiederla: <b>Скі`льки тобі` ро`ків?</b> a un amico, <b>Скі`льки вам ро`ків?</b> a chi dai del ви. Nella risposta <b>ро`ків</b> si può anche lasciare fuori: <b>Три`дцять.</b></p>",
    examples: [
      {uk: "Скі`льки тобі` ро`ків? — Три`дцять.", it: "Quanti anni hai? — Trenta."},
      {uk: "Мені` три`дцять ро`ків.", it: "Ho trent'anni."},
      {uk: "Мені` два`дцять п'ять ро`ків.", it: "Ho venticinque anni."},
      {uk: "Скі`льки вам ро`ків?", it: "Quanti anni ha? (cortese)"},
      {uk: "Та`то? П'ятдеся`т ві`сім.", it: "Papà? Cinquantotto."}
    ]
  },
  notice: "",
  words: [
    {uk: "скі`льки тобі` ро`ків?", it: "quanti anni hai?"},
    {uk: "ро`ків", it: "anni (dopo un numero)"},
    {uk: "три`дцять", it: "trenta"},
    {uk: "п'ятдеся`т", it: "cinquanta"}
  ],
  practice: [
    {type: "listen", uk: "У субо`ту в ме`не день наро`дження.", q: "Che cosa ti dice Olena?", options: ["Che sabato lavora", "Che sabato è il suo compleanno", "Che domenica va al parco"], a: 1},
    {type: "say", situation: "Vuoi sapere quanti anni compie Olena.", options: ["Скі`льки тобі` ро`ків?", "Скі`льки ко`штує?", "Мені` три`дцять ро`ків."], a: 0},
    {type: "say", situation: "Olena ti chiede la tua età. Hai trent'anni.", options: ["Мені` теж.", "Три`дцять гри`вень.", "Мені` три`дцять ро`ків."], a: 2},
    {type: "gap", uk: "___ вже три`дцять ро`ків.", it: "Io ho già trent'anni.", options: ["Я", "Мені`", "Тобі`"], a: 1},
    {type: "listen", uk: "Бу`де три`дцять.", q: "Quanti anni compie Olena?", options: ["Trenta", "Venti", "Cinquanta"], a: 0},
    {type: "gap", uk: "Скі`льки тобі` ___?", it: "Quanti anni hai?", options: ["гри`вень", "ро`ків", "ра`зи"], a: 1},
    {type: "listen", uk: "П'ятдеся`т п'ять.", q: "Quanti anni ha la mamma di Marco?", options: ["Quarantacinque", "Trentacinque", "Cinquantacinque"], a: 2},
    {type: "build", it: "Ho già trent'anni.", tokens: ["Мені`", "вже", "три`дцять", "ро`ків."]}
  ],
  write: ["ро`ків", "мені`"]
},

/* ===================== s52 ===================== */
{
  id: "s52", n: 52,
  chapter: "Parlare di sé",
  title: "Una giornata normale",
  situation: "È mattina presto e sei di nuovo al bancone di Natalka. Ormai ti conosce e ti chiede delle tue abitudini.",
  letters: [],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "До`брий ра`нок! Ви зно`ву тут. Ка`ву з молоко`м?", it: "Buongiorno! Di nuovo qui. Un caffè con latte?"},
    {who: "me", uk: "Так, будь ла`ска. Зазвича`й зра`нку я п'ю ка`ву з молоко`м.", it: "Sì, per favore. Di solito al mattino bevo il caffè con latte."},
    {who: "Ната`лка", sex: "f", uk: "Ви завжди` тут о восьмі`й!", it: "Lei è sempre qui alle otto!"},
    {who: "me", uk: "Так. Я встаю` о сьо`мій, а о восьмі`й я тут.", it: "Sì. Mi alzo alle sette, e alle otto sono qui."},
    {who: "Ната`лка", sex: "f", uk: "А вве`чері ви теж п'єте` ка`ву?", it: "E la sera beve caffè anche allora?"},
    {who: "me", uk: "Ні, вве`чері я п'ю чай.", it: "No, la sera bevo tè."},
    {who: "Ната`лка", sex: "f", uk: "Зеле`ний, так?", it: "Verde, vero?"},
    {who: "me", uk: "Так, зеле`ний!", it: "Sì, verde!"}
  ],
  build: [
    {uk: "Я п'ю ка`ву.", it: "Bevo il caffè.", add: "п'ю", note: "«bevo». Ка`ву come quando la chiedi."},
    {uk: "Зра`нку я п'ю ка`ву.", it: "Al mattino bevo il caffè.", add: "Зра`нку", note: "«al mattino, la mattina»"},
    {uk: "Зра`нку я п'ю ка`ву з молоко`м.", it: "Al mattino bevo il caffè con latte.", add: "з молоко`м", note: "«con latte», già noto."},
    {uk: "Зазвича`й зра`нку я п'ю ка`ву з молоко`м.", it: "Di solito al mattino bevo il caffè con latte.", add: "Зазвича`й", note: "«di solito»"}
  ],
  focus: {
    title: "Raccontare una giornata",
    html: "<p>Per le abitudini basta il presente con una parola di tempo davanti: <b>зазвича`й</b> «di solito», <b>зра`нку</b> «al mattino», <b>вве`чері</b> «la sera», e l'ora con <b>о</b>.</p><p><b>Я п'ю</b> «bevo», <b>ти п'єш</b> «bevi»; <b>я встаю`</b> «mi alzo». L'apostrofo separa п dal suono che segue: «p-ju».</p>",
    examples: [
      {uk: "Зазвича`й я встаю` о сьо`мій.", it: "Di solito mi alzo alle sette."},
      {uk: "Зра`нку я п'ю ка`ву.", it: "Al mattino bevo il caffè."},
      {uk: "Вве`чері я п'ю чай.", it: "La sera bevo tè."},
      {uk: "Що ти п'єш зра`нку?", it: "Che cosa bevi al mattino?"},
      {uk: "Вве`чері я люблю` чита`ти.", it: "La sera mi piace leggere."}
    ]
  },
  notice: "",
  words: [
    {uk: "п'ю", it: "bevo (ти п'єш: bevi)"},
    {uk: "зра`нку", it: "al mattino, la mattina"},
    {uk: "вве`чері", it: "la sera, di sera"},
    {uk: "зазвича`й", it: "di solito"},
    {uk: "встаю`", it: "mi alzo"}
  ],
  practice: [
    {type: "say", situation: "Natalka ti propone il solito caffè con latte. Spieghi che di solito al mattino prendi quello.", options: ["Зазвича`й зра`нку я п'ю ка`ву з молоко`м.", "Вве`чері я п'ю чай.", "Мо`жна раху`нок?"], a: 0},
    {type: "gap", uk: "Я ___ о сьо`мій.", it: "Mi alzo alle sette.", options: ["п'ю", "встаю`", "чека`ю"], a: 1},
    {type: "listen", uk: "Ви завжди` тут о восьмі`й!", q: "Che cosa nota Natalka?", options: ["Che arrivi sempre alle otto", "Che arrivi sempre tardi", "Che oggi non sei venuto"], a: 0},
    {type: "gap", uk: "___ я п'ю чай.", it: "La sera bevo tè.", options: ["Зра`нку", "Зазвича`й", "Вве`чері"], a: 2},
    {type: "listen", uk: "А вве`чері ви теж п'єте` ка`ву?", q: "Che cosa ti chiede Natalka?", options: ["Se la mattina bevi tè", "Se bevi caffè anche la sera", "Se vuoi lo zucchero"], a: 1},
    {type: "say", situation: "La sera non bevi caffè, ma tè.", options: ["Ні, вве`чері я п'ю чай.", "Так, я п'ю ка`ву.", "Ні, дя`кую."], a: 0},
    {type: "gap", uk: "Зазвича`й зра`нку я ___ ка`ву.", it: "Di solito al mattino bevo il caffè.", options: ["хо`чу", "люблю`", "п'ю"], a: 2},
    {type: "build", it: "Di solito al mattino bevo il caffè con latte.", tokens: ["Зазвича`й", "зра`нку", "я", "п'ю", "ка`ву", "з", "молоко`м."]}
  ],
  write: ["п'ю", "зра`нку"]
},

/* ===================== s53 ===================== */
{
  id: "s53", n: 53,
  chapter: "Piani, festa e fine settimana",
  title: "Che cosa farai domani?",
  situation: "Al ristorante, a fine cena, Olena ti chiede che programmi hai per domani.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, що ти бу`деш роби`ти за`втра?", it: "Marco, che cosa farai domani?"},
    {who: "me", uk: "За`втра я бу`ду гуля`ти в це`нтрі.", it: "Domani passeggerò in centro."},
    {who: "Оле`на", sex: "f", uk: "А вве`чері? Є пла`ни?", it: "E la sera? Hai programmi?"},
    {who: "me", uk: "Ні. Мо`же, бу`ду чита`ти.", it: "No. Forse leggerò."},
    {who: "Оле`на", sex: "f", uk: "Ні, ні! Вве`чері бу`демо ї`сти варе`ники на Подо`лі.", it: "No, no! La sera mangeremo i varenyky al Podil."},
    {who: "me", uk: "Ду`же до`бре! О котрі`й?", it: "Benissimo! A che ora?"},
    {who: "Оле`на", sex: "f", uk: "О восьмі`й.", it: "Alle otto."}
  ],
  build: [
    {uk: "Я бу`ду гуля`ти.", it: "Passeggerò.", add: "бу`ду", note: "«sarò, farò»: lo stesso бу`ду di «Я бу`ду борщ»."},
    {uk: "За`втра я бу`ду гуля`ти.", it: "Domani passeggerò.", add: "За`втра", note: "«domani»"},
    {uk: "За`втра я бу`ду гуля`ти в це`нтрі.", it: "Domani passeggerò in centro.", add: "в це`нтрі", note: "«in centro»: центр → в це`нтрі."}
  ],
  focus: {
    title: "Il futuro: «бу`ду» + verbo",
    html: "<p>Per i programmi metti <b>бу`ду</b> davanti al verbo in <b>-ти</b>: <b>Я бу`ду гуля`ти</b> «passeggerò», <b>Я бу`ду чита`ти</b> «leggerò».</p><p>Cambia solo <b>бу`ду</b>: <b>ти бу`деш</b>, <b>ми бу`демо</b>. Il verbo in <b>-ти</b> resta com'è.</p>",
    examples: [
      {uk: "Що ти бу`деш роби`ти за`втра?", it: "Che cosa farai domani?"},
      {uk: "За`втра я бу`ду гуля`ти в це`нтрі.", it: "Domani passeggerò in centro."},
      {uk: "Мо`же, я бу`ду чита`ти.", it: "Forse leggerò."},
      {uk: "Вве`чері бу`демо ї`сти варе`ники.", it: "La sera mangeremo i varenyky."},
      {uk: "У субо`ту ти бу`деш працюва`ти?", it: "Sabato lavorerai?"}
    ]
  },
  notice: "<p>Hai notato? Al ristorante hai detto <b>Я бу`ду борщ</b>, e ora <b>Я бу`ду гуля`ти</b>. È la stessa parola: <b>бу`ду</b> vuol dire «sarò», e con un altro verbo fa il futuro. Al ristorante «prenderò il borsch» è come dire «sarò (a mangiare) il borsch».</p>",
  words: [
    {uk: "бу`деш", it: "sarai; farai (con un verbo)"},
    {uk: "бу`демо", it: "saremo; faremo (con un verbo)"},
    {uk: "в це`нтрі", it: "in centro"},
    {uk: "мо`же", it: "forse"},
    {uk: "пла`ни", it: "programmi"}
  ],
  practice: [
    {type: "listen", uk: "Ма`рко, що ти бу`деш роби`ти за`втра?", q: "Che cosa ti chiede Olena?", options: ["Che cosa hai fatto ieri", "Che cosa fai oggi", "Che cosa farai domani"], a: 2},
    {type: "say", situation: "Domani vuoi passeggiare in centro. Come lo dici?", options: ["За`втра я бу`ду гуля`ти в це`нтрі.", "Я люблю` гуля`ти.", "Я йду в центр."], a: 0},
    {type: "gap", uk: "За`втра я ___ гуля`ти.", it: "Domani passeggerò.", options: ["хо`чу", "бу`ду", "бу`деш"], a: 1},
    {type: "say", situation: "La sera non hai programmi. Forse leggerai.", options: ["Ні. Мо`же, бу`ду чита`ти.", "Так, я чита`ю.", "Ні, дя`кую."], a: 0},
    {type: "listen", uk: "Вве`чері бу`демо ї`сти варе`ники на Подо`лі.", q: "Che cosa propone Olena per la sera?", options: ["Di passeggiare sul Dnipro", "Di mangiare i varenyky al Podil", "Di andare al cinema"], a: 1},
    {type: "gap", uk: "Що ти ___ роби`ти за`втра?", it: "Che cosa farai domani?", options: ["бу`ду", "бу`демо", "бу`деш"], a: 2},
    {type: "listen", uk: "А вве`чері? Є пла`ни?", q: "Che cosa vuole sapere Olena?", options: ["Se la sera hai programmi", "Se hai fame", "Se hai il biglietto"], a: 0},
    {type: "build", it: "Domani passeggerò in centro.", tokens: ["За`втра", "я", "бу`ду", "гуля`ти", "в", "це`нтрі."]}
  ],
  write: ["бу`ду", "пла`ни"]
},

/* ===================== s54 ===================== */
{
  id: "s54", n: 54,
  chapter: "Piani, festa e fine settimana",
  title: "L'invito",
  situation: "Mentre aspettate i varenyky, Olena ti invita alla festa per il suo compleanno, sabato, a casa sua.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, у субо`ту в ме`не вечі`рка. Прихо`дь!", it: "Marco, sabato faccio una festa (lett. da me c'è una festa). Vieni!"},
    {who: "me", uk: "Із задово`ленням! О котрі`й?", it: "Con piacere! A che ora?"},
    {who: "Оле`на", sex: "f", uk: "О сьо`мій. Ти при`йдеш?", it: "Alle sette. Verrai?"},
    {who: "me", uk: "Дя`кую! Так, я прийду`!", it: "Grazie! Sì, verrò!"},
    {who: "Оле`на", sex: "f", uk: "Тара`с теж бу`де. Ось моя` адре`са.", it: "Ci sarà anche Taras. Ecco il mio indirizzo."},
    {who: "me", uk: "Дя`кую. Обов'язко`во прийду`!", it: "Grazie. Verrò di sicuro!"},
    {who: "Оле`на", sex: "f", uk: "Чудо`во! До зу`стрічі!", it: "Benissimo! A presto!"}
  ],
  build: [
    {uk: "Прийду`.", it: "Verrò.", add: "Прийду`", note: "«verrò»"},
    {uk: "Я прийду`.", it: "Io verrò.", add: "Я", note: "«io»"},
    {uk: "Так, я прийду`!", it: "Sì, verrò!", add: "Так", note: "«sì»: accetti l'invito."},
    {uk: "Дя`кую! Так, я прийду`!", it: "Grazie! Sì, verrò!", add: "Дя`кую!", note: "prima ringrazi per l'invito."}
  ],
  focus: {
    title: "Accettare un invito",
    html: "<p>Un amico ti invita con <b>Прихо`дь!</b> «vieni!» (a chi dai del ви: <b>Прихо`дьте!</b>).</p><p>Per accettare: <b>Із задово`ленням!</b> «con piacere!», <b>Я прийду`</b> «verrò», <b>Обов'язко`во!</b> «di sicuro!». Per rifiutare con garbo basta il già noto <b>На жаль, ні</b>.</p>",
    examples: [
      {uk: "У субо`ту в ме`не вечі`рка. Прихо`дь!", it: "Sabato faccio una festa. Vieni!"},
      {uk: "Із задово`ленням!", it: "Con piacere!"},
      {uk: "Дя`кую! Так, я прийду`!", it: "Grazie! Sì, verrò!"},
      {uk: "Обов'язко`во прийду`.", it: "Verrò di sicuro."},
      {uk: "На жаль, ні.", it: "Purtroppo no."}
    ]
  },
  notice: "",
  words: [
    {uk: "вечі`рка", it: "festa (in casa, la sera)"},
    {uk: "прихо`дь", it: "vieni! (a un amico)"},
    {uk: "прийду`", it: "verrò (ти при`йдеш: verrai)"},
    {uk: "обов'язко`во", it: "di sicuro, senz'altro"},
    {uk: "із задово`ленням", it: "con piacere"}
  ],
  practice: [
    {type: "listen", uk: "Ма`рко, у субо`ту в ме`не вечі`рка. Прихо`дь!", q: "Che cosa ti dice Olena?", options: ["Che sabato lavora", "Che sabato fa una festa e ti invita", "Che sabato va a Roma"], a: 1},
    {type: "say", situation: "Accetti volentieri l'invito.", options: ["Ні, дя`кую.", "Не тре`ба.", "Із задово`ленням!"], a: 2},
    {type: "listen", uk: "О сьо`мій. Ти при`йдеш?", q: "Che cosa ti chiede Olena?", options: ["Se verrai", "Se hai fame", "Che ore sono"], a: 0},
    {type: "gap", uk: "Дя`кую! Так, я ___!", it: "Grazie! Sì, verrò!", options: ["прийду`", "прихо`дь", "бу`деш"], a: 0},
    {type: "say", situation: "Vuoi assicurare a Olena che verrai senz'altro.", options: ["Мо`же, прийду`.", "Обов'язко`во прийду`!", "Прихо`дь!"], a: 1},
    {type: "listen", uk: "Тара`с теж бу`де.", q: "Chi ci sarà alla festa?", options: ["Natalka", "Andrij", "Anche Taras"], a: 2},
    {type: "gap", uk: "Із ___!", it: "Con piacere!", options: ["за`втра", "задово`ленням", "сьо`мій"], a: 1},
    {type: "build", it: "Grazie! Sì, verrò!", tokens: ["Дя`кую!", "Так,", "я", "прийду`!"]}
  ],
  write: ["прийду`", "вечі`рка"]
},

/* ===================== s55 ===================== */
{
  id: "s55", n: 55,
  chapter: "Piani, festa e fine settimana",
  title: "Il regalo",
  situation: "Sabato pomeriggio entri in un negozio sotto l'albergo: non vuoi arrivare alla festa di Olena a mani vuote.",
  letters: [],
  lines: [
    {who: "Продавчи`ня", sex: "f", uk: "До`брий день! Що для вас?", it: "Buongiorno! Che cosa desidera?"},
    {who: "me", uk: "До`брий день! Мені` тре`ба подару`нок.", it: "Buongiorno! Mi serve un regalo."},
    {who: "Продавчи`ня", sex: "f", uk: "Мо`же, вино`? Черво`не чи бі`ле?", it: "Forse un vino? Rosso o bianco?"},
    {who: "me", uk: "Черво`не. Мо`жна це черво`не вино`?", it: "Rosso. Posso avere questo vino rosso?"},
    {who: "Продавчи`ня", sex: "f", uk: "Звича`йно. Ще щось?", it: "Certo. Altro?"},
    {who: "me", uk: "А кві`ти у вас є?", it: "E avete dei fiori?"},
    {who: "Продавчи`ня", sex: "f", uk: "На жаль, нема`є. Кві`ти там, бі`ля метро`.", it: "Purtroppo no. I fiori sono là, vicino alla metro."},
    {who: "me", uk: "Дя`кую! Це кві`ти для Оле`ни.", it: "Grazie! (Sono) fiori per Olena."}
  ],
  build: [
    {uk: "Вино`.", it: "Vino.", add: "Вино`", note: "«vino»"},
    {uk: "Черво`не вино`.", it: "Vino rosso.", add: "Черво`не", note: "«rosso»: con вино` finisce in -е."},
    {uk: "Мо`жна черво`не вино`?", it: "Posso avere un vino rosso?", add: "Мо`жна", note: "come «Мо`жна ка`ву?»"},
    {uk: "Мо`жна це черво`не вино`?", it: "Posso avere questo vino rosso?", add: "це", note: "«questo», indicando la bottiglia."}
  ],
  focus: {
    title: "Colori e «для»",
    html: "<p>I colori si comportano come gli altri aggettivi: <b>зеле`ний чай</b>, <b>черво`на маши`на</b>, <b>черво`не вино`</b>, <b>бі`ле вино`</b>. Con le parole in <b>-о</b> finiscono in <b>-е</b>, e anche «questo» diventa <b>це</b>: <b>це вино`</b>.</p><p>Per dire per chi è una cosa: <b>для</b>, come in «Що для вас?»: <b>кві`ти для Оле`ни</b>.</p>",
    examples: [
      {uk: "Черво`не чи бі`ле?", it: "Rosso o bianco?"},
      {uk: "Мо`жна це бі`ле вино`?", it: "Posso avere questo vino bianco?"},
      {uk: "Це подару`нок для Оле`ни.", it: "È un regalo per Olena."},
      {uk: "Кві`ти для Оле`ни.", it: "Fiori per Olena."},
      {uk: "Скі`льки ко`штує це вино`?", it: "Quanto costa questo vino?"}
    ]
  },
  notice: "",
  words: [
    {uk: "вино`", it: "vino"},
    {uk: "черво`не", it: "rosso (con вино`)"},
    {uk: "бі`ле", it: "bianco (con вино`)"},
    {uk: "кві`ти", it: "fiori"},
    {uk: "подару`нок", it: "regalo"}
  ],
  practice: [
    {type: "say", situation: "La commessa ti chiede che cosa desideri. Ti serve un regalo.", options: ["Мені` тре`ба подару`нок.", "Мені` тре`ба лі`ки.", "Мені` подо`бається вино`."], a: 0},
    {type: "listen", uk: "Черво`не чи бі`ле?", q: "Che cosa ti chiede la commessa?", options: ["Grande o piccolo", "Con la carta o in contanti", "Rosso o bianco"], a: 2},
    {type: "gap", uk: "Мо`жна це ___ вино`?", it: "Posso avere questo vino rosso?", options: ["зеле`ний", "черво`не", "вели`ку"], a: 1},
    {type: "say", situation: "Vuoi sapere se nel negozio ci sono fiori.", options: ["Де кві`ти?", "Кві`ти для Оле`ни.", "А кві`ти у вас є?"], a: 2},
    {type: "listen", uk: "На жаль, нема`є. Кві`ти там, бі`ля метро`.", q: "Dove trovi i fiori?", options: ["Vicino alla metro", "Al secondo piano", "Nel negozio accanto"], a: 0},
    {type: "gap", uk: "Це кві`ти ___ Оле`ни.", it: "Sono fiori per Olena.", options: ["з", "для", "до"], a: 1},
    {type: "listen", uk: "Скі`льки ко`штує це бі`ле вино`?", q: "Di che cosa si chiede il prezzo?", options: ["Del vino rosso", "Dei fiori", "Del vino bianco"], a: 2},
    {type: "build", it: "Posso avere questo vino rosso?", tokens: ["Мо`жна", "це", "черво`не", "вино`?"]}
  ],
  write: ["вино`", "кві`ти"]
},

/* ===================== s56 ===================== */
{
  id: "s56", n: 56,
  chapter: "Piani, festa e fine settimana",
  title: "Alla festa",
  situation: "Sabato sera, a casa di Olena. Ti apre lei e ti presenta subito un ragazzo che abita sullo stesso pianerottolo.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, приві`т! Знайо`мтеся: це Андрі`й, мій сусі`д.", it: "Marco, ciao! Vi presento: questo è Andrij, il mio vicino di casa."},
    {who: "Андрі`й", sex: "m", uk: "Приві`т! Ду`же приє`мно.", it: "Ciao! Molto piacere."},
    {who: "me", uk: "Мені` теж ду`же приє`мно. Я Ма`рко, друг Оле`ни.", it: "Piacere mio. Sono Marco, un amico di Olena."},
    {who: "Андрі`й", sex: "m", uk: "Друг Оле`ни? А зві`дки ти?", it: "Un amico di Olena? E di dove sei?"},
    {who: "me", uk: "Я з Іта`лії, з Ри`му.", it: "Sono italiano, di Roma."},
    {who: "Андрі`й", sex: "m", uk: "З Ри`му! Ду`же краси`ве мі`сто.", it: "Di Roma! Una città bellissima."},
    {who: "me", uk: "Оле`но, це для те`бе: вино` і кві`ти.", it: "Olena, questo è per te: vino e fiori."},
    {who: "Оле`на", sex: "f", uk: "Які` краси`ві кві`ти! Дя`кую!", it: "Che bei fiori! Grazie!"}
  ],
  build: [
    {uk: "Друг Оле`ни.", it: "Un amico di Olena.", add: "Друг Оле`ни", note: "«amico di Olena»: Оле`на diventa Оле`ни."},
    {uk: "Я друг Оле`ни.", it: "Sono un amico di Olena.", add: "Я", note: "«io», senza «sono»."},
    {uk: "Я Ма`рко, друг Оле`ни.", it: "Sono Marco, un amico di Olena.", add: "Ма`рко", note: "prima dici il tuo nome."}
  ],
  focus: {
    title: "«Друг Оле`ни»: di chi",
    html: "<p>Per dire «di» qualcuno non serve una parola in più: cambia la fine del nome. <b>Оле`на</b> → <b>друг Оле`ни</b> «amico di Olena»; <b>Тара`с</b> → <b>маши`на Тара`са</b> «la macchina di Taras».</p><p>Per presentare due persone: <b>Знайо`мтеся: це…</b> «Vi presento: questo è…».</p>",
    examples: [
      {uk: "Я Ма`рко, друг Оле`ни.", it: "Sono Marco, un amico di Olena."},
      {uk: "Андрі`й — сусі`д Оле`ни.", it: "Andrij è il vicino di Olena."},
      {uk: "Хто це? — Це сусі`д Оле`ни.", it: "Chi è? — È il vicino di Olena."},
      {uk: "Це маши`на Тара`са.", it: "Questa è la macchina di Taras."},
      {uk: "Знайо`мтеся: це Ма`рко.", it: "Vi presento: questo è Marco."}
    ]
  },
  notice: "",
  words: [
    {uk: "сусі`д", it: "vicino di casa"},
    {uk: "знайо`мтеся", it: "vi presento (lett. conoscetevi)"},
    {uk: "друг Оле`ни", it: "l'amico di Olena"}
  ],
  practice: [
    {type: "listen", uk: "Знайо`мтеся: це Андрі`й, мій сусі`д.", q: "Chi è Andrij?", options: ["Il fratello di Olena", "Il vicino di casa di Olena", "Un collega di Taras"], a: 1},
    {type: "say", situation: "Andrij ti dice «Ду`же приє`мно». Rispondi e presentati.", options: ["Мені` теж ду`же приє`мно. Я Ма`рко, друг Оле`ни.", "Ду`же дя`кую. Я з Ри`му.", "Хто це?"], a: 0},
    {type: "gap", uk: "Я Ма`рко, друг ___.", it: "Sono Marco, un amico di Olena.", options: ["Оле`на", "Оле`ну", "Оле`ни"], a: 2},
    {type: "listen", uk: "А зві`дки ти?", q: "Che cosa ti chiede Andrij?", options: ["Di dove sei", "Dove abiti", "Quanti anni hai"], a: 0},
    {type: "gap", uk: "___: це Ма`рко.", it: "Vi presento: questo è Marco.", options: ["Ви`бачте", "Знайо`мтеся", "Прихо`дь"], a: 1},
    {type: "say", situation: "Dai a Olena il vino e i fiori.", options: ["Де вино` і кві`ти?", "Мені` тре`ба кві`ти.", "Оле`но, це для те`бе: вино` і кві`ти."], a: 2},
    {type: "listen", uk: "Андрі`й — сусі`д Оле`ни.", q: "Che cosa hai capito?", options: ["Andrij è il vicino di Olena", "Olena è la vicina di Andrij", "Andrij è il fratello di Olena"], a: 0},
    {type: "build", it: "Sono Marco, un amico di Olena.", tokens: ["Я", "Ма`рко,", "друг", "Оле`ни."]}
  ],
  write: ["друг", "сусі`д"]
},

/* ===================== s57 ===================== */
{
  id: "s57", n: 57,
  chapter: "Piani, festa e fine settimana",
  title: "Brindisi",
  situation: "La casa di Olena è piena di gente. Andrij alza il bicchiere e tutti si girano verso di lui.",
  letters: [],
  lines: [
    {who: "Андрі`й", sex: "m", uk: "Дру`зі! За Оле`ну! Бу`дьмо!", it: "Amici! A Olena! Salute!"},
    {who: "me", uk: "Бу`дьмо!", it: "Salute!"},
    {who: "Оле`на", sex: "f", uk: "Дя`кую, дру`зі! Ма`рко, тобі` тут подо`бається?", it: "Grazie, amici! Marco, ti trovi bene qui?"},
    {who: "me", uk: "Ду`же! Тут бага`то люде`й.", it: "Moltissimo! Qui c'è tanta gente."},
    {who: "Оле`на", sex: "f", uk: "Це мої` дру`зі з робо`ти.", it: "Sono i miei amici del lavoro."},
    {who: "me", uk: "Мені` ду`же подо`баються твої` дру`зі.", it: "I tuoi amici mi piacciono molto."},
    {who: "Андрі`й", sex: "m", uk: "А нам подо`бається твоє` вино`!", it: "E a noi piace il tuo vino!"},
    {who: "me", uk: "Дя`кую! Бу`дьмо!", it: "Grazie! Salute!"}
  ],
  build: [
    {uk: "Твої` дру`зі.", it: "I tuoi amici.", add: "Твої` дру`зі", note: "«i tuoi amici»: твій per più persone diventa твої`."},
    {uk: "Мені` подо`баються твої` дру`зі.", it: "I tuoi amici mi piacciono.", add: "Мені` подо`баються", note: "«mi piacciono»: più persone o cose."},
    {uk: "Мені` ду`же подо`баються твої` дру`зі.", it: "I tuoi amici mi piacciono molto.", add: "ду`же", note: "«molto», già noto."}
  ],
  focus: {
    title: "Brindisi e complimenti",
    html: "<p>Al brindisi si dice <b>Бу`дьмо!</b> «salute!» (lett. «che siamo!»). Per dedicarlo a qualcuno: <b>За Оле`ну!</b> «a Olena!».</p><p>Per una cosa <b>подо`бається</b>, per più cose o persone <b>подо`баються</b>: <b>Мені` подо`бається Ки`їв</b>, <b>Мені` подо`баються твої` дру`зі</b>. E per la gente: <b>Тут бага`то люде`й</b> «qui c'è tanta gente».</p>",
    examples: [
      {uk: "Дру`зі! Бу`дьмо!", it: "Amici! Salute!"},
      {uk: "Тут бага`то люде`й.", it: "Qui c'è tanta gente."},
      {uk: "Мені` подо`баються твої` дру`зі.", it: "I tuoi amici mi piacciono."},
      {uk: "Мені` подо`бається твоє` мі`сто.", it: "Mi piace la tua città."},
      {uk: "У Ки`єві бага`то па`рків.", it: "A Kyiv ci sono tanti parchi."}
    ]
  },
  notice: "<p>Hai notato? <b>друг Оле`ни</b>, <b>до Хреща`тика</b>, <b>бага`то люде`й</b>, <b>скі`льки ро`ків</b>: dopo «di», dopo <b>до</b>, <b>бага`то</b> e <b>скі`льки</b> la parola cambia la fine, come dopo <b>з</b> «da», <b>без</b>, <b>бі`ля</b> e <b>нема`є</b>. È sempre la stessa forma.</p>",
  words: [
    {uk: "бу`дьмо!", it: "salute! (al brindisi)"},
    {uk: "дру`зі", it: "amici"},
    {uk: "твої`", it: "tuoi; tue"},
    {uk: "подо`баються", it: "piacciono"},
    {uk: "бага`то", it: "molto, tanti"},
    {uk: "люде`й", it: "persone, gente (бага`то люде`й)"}
  ],
  practice: [
    {type: "listen", uk: "Дру`зі! За Оле`ну! Бу`дьмо!", q: "Che cosa fa Andrij?", options: ["Saluta Olena che va via", "Fa un brindisi a Olena", "Presenta Olena agli amici"], a: 1},
    {type: "say", situation: "Tutti alzano il bicchiere. Che cosa dici?", options: ["Бу`дьмо!", "Смачно`го!", "Бува`й!"], a: 0},
    {type: "gap", uk: "Тут бага`то ___.", it: "Qui c'è tanta gente.", options: ["люде`й", "дру`зі", "сусі`д"], a: 0},
    {type: "say", situation: "Vuoi dire a Olena che i suoi amici ti piacciono molto.", options: ["Мені` ду`же подо`бається Ки`їв.", "Це мої` дру`зі.", "Мені` ду`же подо`баються твої` дру`зі."], a: 2},
    {type: "gap", uk: "Мені` ___ твої` дру`зі.", it: "I tuoi amici mi piacciono.", options: ["подо`бається", "подо`баються", "люблю`"], a: 1},
    {type: "listen", uk: "Це мої` дру`зі з робо`ти.", q: "Chi sono gli ospiti?", options: ["I vicini di Olena", "Gli amici di Taras", "Gli amici di lavoro di Olena"], a: 2},
    {type: "listen", uk: "А нам подо`бається твоє` вино`!", q: "Che cosa piace ad Andrij e agli altri?", options: ["I fiori", "Il tuo vino", "La musica"], a: 1},
    {type: "build", it: "I tuoi amici mi piacciono molto.", tokens: ["Мені`", "ду`же", "подо`баються", "твої`", "дру`зі."]}
  ],
  write: ["дру`зі", "твої`"]
},

/* ===================== s58 ===================== */
{
  id: "s58", n: 58,
  chapter: "Piani, festa e fine settimana",
  title: "Che cosa hai fatto sabato?",
  situation: "Lunedì mattina, di nuovo da Natalka. Ieri non sei passato, e lei se n'è accorta.",
  letters: [],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "До`брий ра`нок! Учо`ра вас тут не було`.", it: "Buongiorno! Ieri non è venuto (lett. ieri Lei qui non c'era)."},
    {who: "me", uk: "До`брий ра`нок! Так, учо`ра я тут не був.", it: "Buongiorno! Sì, ieri non sono venuto."},
    {who: "Ната`лка", sex: "f", uk: "А що ви роби`ли у вихідні`?", it: "E che cosa ha fatto nel fine settimana?"},
    {who: "me", uk: "Що я роби`в? У субо`ту я був на вечі`рці в Оле`ни.", it: "Che cosa ho fatto? Sabato sono stato a una festa da Olena."},
    {who: "Ната`лка", sex: "f", uk: "На вечі`рці! І як?", it: "A una festa! E com'è andata?"},
    {who: "me", uk: "Усе` було` ду`же до`бре!", it: "È andato tutto benissimo!"},
    {who: "Ната`лка", sex: "f", uk: "А вчо`ра, в неді`лю?", it: "E ieri, domenica?"}
  ],
  build: [
    {uk: "Я був на вечі`рці.", it: "Sono stato a una festa.", add: "був", note: "«ero, sono stato»: il passato di un uomo finisce in -в."},
    {uk: "У субо`ту я був на вечі`рці.", it: "Sabato sono stato a una festa.", add: "У субо`ту", note: "«sabato», già noto."},
    {uk: "У субо`ту я був на вечі`рці в Оле`ни.", it: "Sabato sono stato a una festa da Olena.", add: "в Оле`ни", note: "«da Olena, a casa sua»"}
  ],
  focus: {
    title: "Il passato: «був», «роби`в»",
    html: "<p>Per raccontare che cosa hai fatto, il verbo perde <b>-ти</b> e prende <b>-в</b>: <b>роби`ти</b> → <b>роби`в</b> «ho fatto». Il passato di «essere» è <b>був</b> «sono stato, ero».</p><p>Per un uomo la forma è la stessa con я, ти e він: <b>Що ти роби`в учо`ра?</b> — <b>Я був на вечі`рці.</b> Natalka ti dà del ви e dice <b>роби`ли</b>.</p>",
    examples: [
      {uk: "Що ти роби`в учо`ра?", it: "Che cosa hai fatto ieri?"},
      {uk: "Я був на вечі`рці.", it: "Sono stato a una festa."},
      {uk: "У субо`ту я був в Оле`ни.", it: "Sabato sono stato da Olena."},
      {uk: "Тара`с теж був на вечі`рці.", it: "Anche Taras era alla festa."},
      {uk: "Учо`ра я був у це`нтрі.", it: "Ieri sono stato in centro."}
    ]
  },
  notice: "",
  words: [
    {uk: "був", it: "ero, sono stato"},
    {uk: "роби`в", it: "facevo, ho fatto"},
    {uk: "учо`ра", it: "ieri (anche вчо`ра)"},
    {uk: "на вечі`рці", it: "alla festa"},
    {uk: "в Оле`ни", it: "da Olena (a casa sua)"}
  ],
  practice: [
    {type: "listen", uk: "Учо`ра вас тут не було`.", q: "Che cosa dice Natalka?", options: ["Che ieri non sei venuto", "Che ieri il bar era chiuso", "Che ieri c'era molta gente"], a: 0},
    {type: "say", situation: "Confermi: ieri non sei venuto.", options: ["Так, за`втра я бу`ду тут.", "Так, учо`ра я тут не був.", "Ні, я тут."], a: 1},
    {type: "gap", uk: "У субо`ту я ___ на вечі`рці.", it: "Sabato sono stato a una festa.", options: ["бу`ду", "був", "є"], a: 1},
    {type: "say", situation: "Racconti dove sei stato sabato.", options: ["У субо`ту я був на вечі`рці в Оле`ни.", "У субо`ту я бу`ду на вечі`рці.", "У субо`ту я не працю`ю."], a: 0},
    {type: "gap", uk: "Що ти ___ учо`ра?", it: "Che cosa hai fatto ieri?", options: ["ро`биш", "роби`ти", "роби`в"], a: 2},
    {type: "listen", uk: "А вчо`ра, в неді`лю?", q: "Di che giorno vuole sapere Natalka?", options: ["Di sabato", "Di oggi", "Di domenica"], a: 2},
    {type: "say", situation: "Natalka ti chiede com'è andata la festa. Benissimo.", options: ["До за`втра!", "Із задово`ленням!", "Усе` було` ду`же до`бре!"], a: 2},
    {type: "build", it: "Sabato sono stato a una festa da Olena.", tokens: ["У", "субо`ту", "я", "був", "на", "вечі`рці", "в", "Оле`ни."]}
  ],
  write: ["був", "учо`ра"]
},

/* ===================== s59 ===================== */
{
  id: "s59", n: 59,
  chapter: "Piani, festa e fine settimana",
  title: "Domenica al parco",
  situation: "Rispondi alla domanda di Natalka e le racconti la domenica passata con Olena.",
  letters: [],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "А в неді`лю? Що ви роби`ли?", it: "E domenica? Che cosa ha fatto?"},
    {who: "me", uk: "У неді`лю ми гуля`ли в па`рку бі`ля Дніпра`.", it: "Domenica abbiamo passeggiato nel parco vicino al Dnipro."},
    {who: "Ната`лка", sex: "f", uk: "Ми? Хто це «ми»?", it: "Abbiamo? Chi siete «voi»? (lett. chi è «noi»?)"},
    {who: "me", uk: "Оле`на і я. Ми були` там ра`зом.", it: "Olena e io. Eravamo lì insieme."},
    {who: "Ната`лка", sex: "f", uk: "А, Оле`на! Вона` теж була` тут, так?", it: "Ah, Olena! Anche lei è venuta qui, vero?"},
    {who: "me", uk: "Так, вона` була` тут. Вона` моя` по`друга.", it: "Sì, è stata qui. È una mia amica."},
    {who: "Ната`лка", sex: "f", uk: "І як було` в па`рку?", it: "E com'era al parco?"},
    {who: "me", uk: "Ду`же до`бре! Ми бага`то гуля`ли.", it: "Benissimo! Abbiamo camminato tanto."}
  ],
  build: [
    {uk: "Ми гуля`ли.", it: "Abbiamo passeggiato.", add: "Ми гуля`ли", note: "«noi» e il passato in -ли."},
    {uk: "Ми гуля`ли в па`рку.", it: "Abbiamo passeggiato nel parco.", add: "в па`рку", note: "парк → в па`рку: «nel parco»."},
    {uk: "У неді`лю ми гуля`ли в па`рку.", it: "Domenica abbiamo passeggiato nel parco.", add: "У неді`лю", note: "«domenica», già noto."},
    {uk: "У неді`лю ми гуля`ли в па`рку бі`ля Дніпра`.", it: "Domenica abbiamo passeggiato nel parco vicino al Dnipro.", add: "бі`ля Дніпра`", note: "«vicino al Dnipro»: Дніпро` → Дніпра`."}
  ],
  focus: {
    title: "«Ми гуля`ли», «вона` була`»",
    html: "<p>Quando racconti di più persone, il passato finisce in <b>-ли</b>: <b>ми гуля`ли</b> «abbiamo passeggiato», <b>ми були`</b> «eravamo, siamo stati».</p><p>Per una donna finisce in <b>-ла</b>: <b>Оле`на була` тут</b> «Olena è stata qui». E <b>ра`зом</b> vuol dire «insieme».</p>",
    examples: [
      {uk: "Ми гуля`ли в па`рку.", it: "Abbiamo passeggiato nel parco."},
      {uk: "Ми були` там ра`зом.", it: "Eravamo lì insieme."},
      {uk: "Оле`на теж була` тут.", it: "Anche Olena è stata qui."},
      {uk: "У неді`лю ми були` бі`ля Дніпра`.", it: "Domenica eravamo vicino al Dnipro."},
      {uk: "Ми ра`зом гуля`ли в це`нтрі.", it: "Abbiamo passeggiato insieme in centro."}
    ]
  },
  notice: "<p>Hai notato? <b>Він був</b>, <b>вона` була`</b>, <b>ми були`</b>; <b>він гуля`в</b>, <b>вона` гуля`ла</b>, <b>ми гуля`ли</b>. Al passato conta chi lo fa: <b>-в</b> per un uomo, <b>-ла</b> per una donna, <b>-ли</b> per più persone (e con <b>ви</b>, come in «Що ви роби`ли?»).</p>",
  words: [
    {uk: "ми", it: "noi"},
    {uk: "гуля`ли", it: "abbiamo passeggiato; passeggiavamo"},
    {uk: "була`", it: "era, è stata (lei)"},
    {uk: "були`", it: "eravamo, siamo stati"},
    {uk: "ра`зом", it: "insieme"}
  ],
  practice: [
    {type: "say", situation: "Racconti a Natalka che domenica avete passeggiato nel parco.", options: ["У неді`лю я бу`ду гуля`ти.", "У неді`лю ми гуля`ли в па`рку.", "Я люблю` гуля`ти в па`рку."], a: 1},
    {type: "listen", uk: "Ми? Хто це «ми»?", q: "Che cosa vuole sapere Natalka?", options: ["Con chi eri", "Dove eri", "A che ora sei tornato"], a: 0},
    {type: "gap", uk: "Ми були` там ___.", it: "Eravamo lì insieme.", options: ["тут", "ра`зом", "вже"], a: 1},
    {type: "gap", uk: "Оле`на теж ___ тут.", it: "Anche Olena è stata qui.", options: ["був", "були`", "була`"], a: 2},
    {type: "listen", uk: "І як було` в па`рку?", q: "Che cosa ti chiede Natalka?", options: ["Com'era al parco", "Dov'è il parco", "Quando vai al parco"], a: 0},
    {type: "say", situation: "Al parco è andata benissimo e avete camminato tanto.", options: ["Ду`же до`бре! Ми бага`то гуля`ли.", "Ні, дя`кую.", "Ду`же до`бре! Я бу`ду гуля`ти."], a: 0},
    {type: "gap", uk: "У неді`лю ми ___ в па`рку.", it: "Domenica abbiamo passeggiato nel parco.", options: ["гуля`ти", "гуля`ли", "люблю`"], a: 1},
    {type: "build", it: "Domenica abbiamo passeggiato nel parco vicino al Dnipro.", tokens: ["У", "неді`лю", "ми", "гуля`ли", "в", "па`рку", "бі`ля", "Дніпра`."]}
  ],
  write: ["ми", "ра`зом"]
},

/* ===================== s60 ===================== */
{
  id: "s60", n: 60,
  chapter: "Piani, festa e fine settimana",
  title: "Ieri, oggi, domani",
  situation: "Una nuova mattina da Natalka. Ti chiede come ti sembra Kyiv, e tu riassumi i tuoi giorni: ieri, oggi e domani.",
  letters: [],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "До`брий ра`нок, Ма`рко! Як вам Ки`їв?", it: "Buongiorno, Marco! Come le sembra Kyiv?"},
    {who: "me", uk: "Мені` ду`же подо`бається! Учо`ра я був у Ла`врі.", it: "Mi piace moltissimo! Ieri sono stato alla Lavra."},
    {who: "Ната`лка", sex: "f", uk: "У Ла`врі? Чудо`во! А сього`дні?", it: "Alla Lavra? Splendido! E oggi?"},
    {who: "me", uk: "Сього`дні я тут, а за`втра я бу`ду на Оболо`ні.", it: "Oggi sono qui, e domani sarò a Obolon."},
    {who: "Ната`лка", sex: "f", uk: "Ви вже до`бре розмовля`єте украї`нською!", it: "Parla già bene l'ucraino!"},
    {who: "me", uk: "Ще не ду`же до`бре. Я вчу украї`нську.", it: "Non ancora molto bene. Sto imparando l'ucraino."},
    {who: "Ната`лка", sex: "f", uk: "Але` ви вже зна`єте бага`то слів!", it: "Ma conosce già tante parole!"},
    {who: "me", uk: "Так, я вже зна`ю бага`то слів. Дя`кую, Ната`лко! До за`втра!", it: "Sì, conosco già tante parole. Grazie, Natalka! A domani!"}
  ],
  build: [
    {uk: "Учо`ра я був у Ла`врі.", it: "Ieri sono stato alla Lavra.", add: "у Ла`врі", note: "«alla Lavra»: Ла`вра → у Ла`врі."},
    {uk: "Учо`ра я був у Ла`врі, а сього`дні я тут.", it: "Ieri sono stato alla Lavra, e oggi sono qui.", add: "а сього`дні я тут", note: "oggi: niente verbo, come sempre al presente."},
    {uk: "Учо`ра я був у Ла`врі, сього`дні я тут, а за`втра я бу`ду на Оболо`ні.", it: "Ieri sono stato alla Lavra, oggi sono qui, e domani sarò a Obolon.", add: "а за`втра я бу`ду на Оболо`ні", note: "domani: я бу`ду, il futuro."}
  ],
  focus: {
    title: "Ieri, oggi, domani",
    html: "<p>Ora sai mettere in fila tre momenti. <b>Учо`ра</b> con il passato: <b>я був</b>. <b>Сього`дні</b> al presente, dove «essere» non si dice: <b>я тут</b>. <b>За`втра</b> con il futuro: <b>я бу`ду</b>.</p><p>Con <b>ще не</b> dici «non ancora»: <b>Я ще не був у Ла`врі</b> «non sono ancora stato alla Lavra».</p>",
    examples: [
      {uk: "Учо`ра я був у Ла`врі.", it: "Ieri sono stato alla Lavra."},
      {uk: "Сього`дні я тут.", it: "Oggi sono qui."},
      {uk: "За`втра я бу`ду на Оболо`ні.", it: "Domani sarò a Obolon."},
      {uk: "Я ще не був у Ла`врі.", it: "Non sono ancora stato alla Lavra."},
      {uk: "Я вже зна`ю бага`то слів.", it: "Conosco già tante parole."}
    ]
  },
  notice: "",
  words: [
    {uk: "Ла`вра", it: "la Lavra (il grande monastero di Kyiv)"},
    {uk: "зна`ю", it: "so, conosco"},
    {uk: "слів", it: "parole (бага`то слів: tante parole)"},
    {uk: "ще не", it: "non ancora"}
  ],
  practice: [
    {type: "listen", uk: "Як вам Ки`їв?", q: "Che cosa ti chiede Natalka?", options: ["Da quanto sei a Kyiv", "Come ti sembra Kyiv", "Dove abiti a Kyiv"], a: 1},
    {type: "say", situation: "Racconti che ieri sei stato alla Lavra.", options: ["За`втра я бу`ду в Ла`врі.", "Сього`дні я в Ла`врі.", "Учо`ра я був у Ла`врі."], a: 2},
    {type: "gap", uk: "Учо`ра я був у Ла`врі, а сього`дні я ___.", it: "Ieri sono stato alla Lavra, e oggi sono qui.", options: ["тут", "був", "бу`ду"], a: 0},
    {type: "listen", uk: "Ви вже до`бре розмовля`єте украї`нською!", q: "Che cosa ti dice Natalka?", options: ["Che parli già bene l'ucraino", "Che devi parlare più piano", "Che non capisce l'italiano"], a: 0},
    {type: "say", situation: "Natalka ti fa i complimenti, ma tu non parli ancora molto bene.", options: ["Так, ду`же до`бре.", "Ще не ду`же до`бре. Я вчу украї`нську.", "Я не розумі`ю."], a: 1},
    {type: "gap", uk: "Я вже ___ бага`то слів.", it: "Conosco già tante parole.", options: ["розумі`ю", "люблю`", "зна`ю"], a: 2},
    {type: "build", it: "Conosco già tante parole.", tokens: ["Я", "вже", "зна`ю", "бага`то", "слів."]},
    {type: "build", it: "Ieri sono stato alla Lavra, oggi sono qui, e domani sarò a Obolon.", tokens: ["Учо`ра", "я", "був", "у", "Ла`врі,", "сього`дні", "я", "тут,", "а", "за`втра", "я", "бу`ду", "на", "Оболо`ні."]}
  ],
  write: ["слів", "зна`ю"]
}

);
