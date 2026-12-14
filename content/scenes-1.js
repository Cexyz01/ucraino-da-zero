/* Scene s01–s12: capitoli «Arrivo a Kyiv» e «In albergo».
   Modello di stile per le altre scene (vedi content/scenes-plan.md). */
window.SCENES = window.SCENES || [];
SCENES.push(

/* ===================== s01 ===================== */
{
  id: "s01", n: 1,
  chapter: "Arrivo a Kyiv",
  title: "Il primo saluto",
  situation: "Sei appena uscito dagli arrivi dell'aeroporto di Boryspil. Un ragazzo tiene un cartello con il tuo nome, ma prima lo chiede a un altro passeggero.",
  letters: ["т", "а", "к"],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Приві`т! Ти Ма`рко?", it: "Ciao! Sei Marco?"},
    {who: "Чолові`к", sex: "m", uk: "Ні.", it: "No."},
    {who: "me", uk: "Приві`т! Я Ма`рко.", it: "Ciao! Marco sono io."},
    {who: "Тара`с", sex: "m", uk: "Ти Ма`рко? Так?", it: "Sei tu Marco? Sì?"},
    {who: "me", uk: "Так, я Ма`рко.", it: "Sì, sono Marco."},
    {who: "Тара`с", sex: "m", uk: "Я Тара`с. Приві`т!", it: "Io sono Taras. Ciao!"}
  ],
  build: [
    {uk: "Так.", it: "Sì.", add: "Так", note: "«sì»"},
    {uk: "Так, я Ма`рко.", it: "Sì, sono Marco.", add: "я", note: "«io». «Sono» non si dice: «io Marco»."},
    {uk: "Приві`т! Так, я Ма`рко.", it: "Ciao! Sì, sono Marco.", add: "Приві`т!", note: "«ciao» quando incontri qualcuno; informale."}
  ],
  focus: {
    title: "«Я Ма`рко»: niente «sono»",
    html: "<p>Al presente l'ucraino non dice il verbo «essere»: <b>Я Ма`рко</b> è letteralmente «io Marco», cioè «sono Marco».</p><p>La domanda è identica, cambia solo il tono della voce: <b>Ти Ма`рко?</b> «Sei Marco?».</p>",
    examples: [
      {uk: "Я Ма`рко.", it: "Sono Marco."},
      {uk: "Ти Ма`рко?", it: "Sei Marco?"},
      {uk: "Ти Тара`с?", it: "Sei Taras?"},
      {uk: "Так, я Тара`с.", it: "Sì, sono Taras."},
      {uk: "Ні, я Ма`рко.", it: "No, sono Marco."}
    ]
  },
  notice: "",
  words: [
    {uk: "приві`т", it: "ciao (quando incontri qualcuno, informale)"},
    {uk: "так", it: "sì"},
    {uk: "ні", it: "no"},
    {uk: "я", it: "io"},
    {uk: "ти", it: "tu"}
  ],
  practice: [
    {type: "say", situation: "Taras ti guarda e chiede: «Ти Ма`рко?». Rispondi di sì.", options: ["Ні.", "Так, я Ма`рко.", "Ти Тара`с?"], a: 1},
    {type: "listen", uk: "Ти Ма`рко?", q: "Che cosa chiede Taras all'altro passeggero?", options: ["Come si chiama", "Da dove viene", "Se è Marco"], a: 2},
    {type: "gap", uk: "___, я Ма`рко.", it: "Sì, sono Marco.", options: ["Так", "Ні", "Ти"], a: 0},
    {type: "gap", uk: "___ Тара`с.", it: "Io sono Taras.", options: ["Ти", "Так", "Я"], a: 2},
    {type: "say", situation: "Un signore ti chiede se sei Taras. Tu sei Marco.", options: ["Ні, я Ма`рко.", "Так, я Тара`с.", "Приві`т! Ти Ма`рко?"], a: 0},
    {type: "listen", uk: "Ні.", q: "Il passeggero è Marco?", options: ["Sì", "No", "Non lo dice"], a: 1},
    {type: "build", it: "Ciao! Sì, sono Marco.", tokens: ["Приві`т!", "Так,", "я", "Ма`рко."]}
  ],
  write: ["так"]
},

/* ===================== s02 ===================== */
{
  id: "s02", n: 2,
  chapter: "Arrivo a Kyiv",
  title: "Grazie",
  situation: "Taras ti prende la valigia senza aspettare la risposta. Poi guarda anche il tuo zaino.",
  letters: ["д", "я"],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Валі`за? Дава`й.", it: "La valigia? Da' qua."},
    {who: "me", uk: "Так, ду`же дя`кую!", it: "Sì, grazie mille!"},
    {who: "Тара`с", sex: "m", uk: "Будь ла`ска.", it: "Prego."},
    {who: "Тара`с", sex: "m", uk: "Рюкза`к? Дава`й!", it: "E lo zaino? Dammi anche quello!"},
    {who: "me", uk: "Ні, ні, дя`кую.", it: "No, no, grazie."}
  ],
  build: [
    {uk: "Дя`кую.", it: "Grazie.", add: "Дя`кую", note: "«grazie»"},
    {uk: "Ду`же дя`кую.", it: "Grazie mille.", add: "Ду`же", note: "«molto»: grazie mille."},
    {uk: "Так, ду`же дя`кую.", it: "Sì, grazie mille.", add: "Так", note: "accetti l'aiuto."}
  ],
  focus: {
    title: "«Будь ла`ска»: per favore e prego",
    html: "<p><b>Будь ла`ска</b> serve in due momenti: quando chiedi qualcosa («per favore») e quando rispondi a un grazie («prego»).</p><p>Per rifiutare un aiuto con garbo: <b>Ні, дя`кую</b>.</p>",
    examples: [
      {uk: "Дя`кую! — Будь ла`ска.", it: "Grazie! — Prego."},
      {uk: "Ду`же дя`кую!", it: "Grazie mille!"},
      {uk: "Так, дя`кую.", it: "Sì, grazie."},
      {uk: "Ні, дя`кую.", it: "No, grazie."},
      {uk: "Валі`за, будь ла`ска.", it: "La valigia, per favore."}
    ]
  },
  notice: "",
  words: [
    {uk: "дя`кую", it: "grazie"},
    {uk: "ду`же", it: "molto"},
    {uk: "будь ла`ска", it: "per favore; prego"},
    {uk: "валі`за", it: "valigia"},
    {uk: "дава`й", it: "dai, da' qua (informale)"}
  ],
  practice: [
    {type: "say", situation: "Taras prende la tua valigia pesante. Che cosa gli dici?", options: ["Ні.", "Будь ла`ска.", "Дя`кую!"], a: 2},
    {type: "say", situation: "Taras ti ringrazia perché gli tieni la porta. Che cosa rispondi?", options: ["Будь ла`ска.", "Дя`кую.", "Так."], a: 0},
    {type: "gap", uk: "___ дя`кую.", it: "Grazie mille.", options: ["Так", "Ду`же", "Ні"], a: 1},
    {type: "say", situation: "Taras vuole prendere anche lo zaino, ma è leggero e non serve.", options: ["Так, ду`же дя`кую.", "Ні, дя`кую.", "Будь ла`ска."], a: 1},
    {type: "listen", uk: "Валі`за? Дава`й.", q: "Che cosa ti propone Taras?", options: ["Di portarti la valigia", "Di prendere un taxi", "Di bere qualcosa"], a: 0},
    {type: "listen", uk: "Будь ла`ска.", q: "Che cosa vuol dire Taras, dopo il tuo grazie?", options: ["Grazie", "Ciao", "Prego"], a: 2},
    {type: "build", it: "Sì, grazie mille.", tokens: ["Так,", "ду`же", "дя`кую."]}
  ],
  write: ["так"]
},

/* ===================== s03 ===================== */
{
  id: "s03", n: 3,
  chapter: "Arrivo a Kyiv",
  title: "Come va?",
  situation: "Camminate verso il parcheggio. Taras ti chiede come stai e com'è andato il volo.",
  letters: ["о", "р"],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Як спра`ви?", it: "Come va?"},
    {who: "me", uk: "До`бре, дя`кую. А ти?", it: "Bene, grazie. E tu?"},
    {who: "Тара`с", sex: "m", uk: "Теж до`бре. Як полі`т?", it: "Bene anch'io. Com'è andato il volo?"},
    {who: "me", uk: "Ду`же до`бре!", it: "Benissimo!"}
  ],
  build: [
    {uk: "До`бре.", it: "Bene.", add: "До`бре", note: "«bene»"},
    {uk: "До`бре, дя`кую.", it: "Bene, grazie.", add: "дя`кую", note: "il grazie, già noto."},
    {uk: "До`бре, дя`кую. А ти?", it: "Bene, grazie. E tu?", add: "А ти?", note: "«e tu?»: restituisci la domanda."}
  ],
  focus: {
    title: "«А ти?»",
    html: "<p>Dopo aver risposto, restituisci la domanda con <b>А ти?</b> «e tu?». <b>А</b> introduce un piccolo contrasto, come «e invece».</p><p>La risposta più comune: <b>Теж до`бре</b> «bene anch'io».</p>",
    examples: [
      {uk: "До`бре, дя`кую. А ти?", it: "Bene, grazie. E tu?"},
      {uk: "Теж до`бре.", it: "Bene anch'io."},
      {uk: "Ду`же до`бре!", it: "Benissimo!"},
      {uk: "Як спра`ви? — До`бре.", it: "Come va? — Bene."},
      {uk: "Як полі`т? — Ду`же до`бре.", it: "Com'è andato il volo? — Benissimo."}
    ]
  },
  notice: "",
  words: [
    {uk: "як спра`ви?", it: "come va?"},
    {uk: "до`бре", it: "bene"},
    {uk: "а", it: "e; invece"},
    {uk: "теж", it: "anche"},
    {uk: "полі`т", it: "volo"}
  ],
  practice: [
    {type: "say", situation: "Taras ti chiede «Як спра`ви?». Rispondi e restituisci la domanda.", options: ["Ні, дя`кую.", "Будь ла`ска.", "До`бре, дя`кую. А ти?"], a: 2},
    {type: "listen", uk: "Як полі`т?", q: "Che cosa ti chiede Taras?", options: ["Come ti chiami", "Com'è andato il volo", "Dov'è la valigia"], a: 1},
    {type: "gap", uk: "До`бре, дя`кую. ___ ти?", it: "Bene, grazie. E tu?", options: ["А", "Так", "Я"], a: 0},
    {type: "gap", uk: "___ до`бре.", it: "Bene anch'io.", options: ["Ду`же", "Теж", "Ні"], a: 1},
    {type: "listen", uk: "Теж до`бре.", q: "Come sta Taras?", options: ["Bene anche lui", "Non molto bene", "Non lo dice"], a: 0},
    {type: "say", situation: "Il volo è andato benissimo. Come lo dici?", options: ["Ду`же дя`кую.", "Так, я Ма`рко.", "Ду`же до`бре!"], a: 2},
    {type: "build", it: "Bene, grazie. E tu?", tokens: ["До`бре,", "дя`кую.", "А", "ти?"]}
  ],
  write: ["як", "так"]
},

/* ===================== s04 ===================== */
{
  id: "s04", n: 4,
  chapter: "Arrivo a Kyiv",
  title: "Dov'è il bagno?",
  situation: "Prima di uscire dall'aeroporto vuoi passare in bagno. Ti avvicini a un'addetta in divisa; Taras resta con le valigie.",
  letters: ["у", "л", "е"],
  lines: [
    {who: "me", uk: "Ви`бачте, де туале`т?", it: "Mi scusi, dov'è il bagno?"},
    {who: "Працівни`ця", sex: "f", uk: "Туале`т? Там.", it: "Il bagno? È laggiù."},
    {who: "me", uk: "Там? Дя`кую!", it: "Laggiù? Grazie!"},
    {who: "Працівни`ця", sex: "f", uk: "Будь ла`ска.", it: "Prego."},
    {who: "Тара`с", sex: "m", uk: "Я тут.", it: "Ti aspetto qui. (lett. io qui)"},
    {who: "me", uk: "До`бре.", it: "Va bene."}
  ],
  build: [
    {uk: "Туале`т?", it: "Il bagno?", add: "Туале`т", note: "«bagno, toilette»"},
    {uk: "Де туале`т?", it: "Dov'è il bagno?", add: "Де", note: "«dove». Anche qui niente verbo: «dove il bagno?»"},
    {uk: "Ви`бачте, де туале`т?", it: "Mi scusi, dov'è il bagno?", add: "Ви`бачте", note: "«mi scusi»: per rivolgerti a uno sconosciuto."}
  ],
  focus: {
    title: "«Ви`бачте, де…?»",
    html: "<p>Per chiedere qualcosa a uno sconosciuto comincia con <b>Ви`бачте</b> «mi scusi», poi <b>де…?</b> «dov'è…?».</p><p>Le risposte più brevi sono <b>тут</b> «qui» e <b>там</b> «là».</p>",
    examples: [
      {uk: "Ви`бачте, де туале`т?", it: "Mi scusi, dov'è il bagno?"},
      {uk: "Туале`т тут.", it: "Il bagno è qui."},
      {uk: "Туале`т там.", it: "Il bagno è là."},
      {uk: "Де Тара`с? — Тара`с тут.", it: "Dov'è Taras? — Taras è qui."},
      {uk: "Де валі`за? — Там.", it: "Dov'è la valigia? — Là."}
    ]
  },
  notice: "",
  words: [
    {uk: "ви`бачте", it: "mi scusi; scusate"},
    {uk: "де", it: "dove"},
    {uk: "туале`т", it: "bagno, toilette"},
    {uk: "там", it: "là"},
    {uk: "тут", it: "qui"}
  ],
  practice: [
    {type: "say", situation: "Vuoi chiedere all'addetta dov'è il bagno.", options: ["Ви`бачте, де туале`т?", "Туале`т тут.", "Дя`кую, туале`т."], a: 0},
    {type: "listen", uk: "Туале`т там.", q: "Dov'è il bagno?", options: ["Qui", "Là", "Non c'è"], a: 1},
    {type: "gap", uk: "Ви`бачте, ___ туале`т?", it: "Mi scusi, dov'è il bagno?", options: ["так", "тут", "де"], a: 2},
    {type: "listen", uk: "Я тут.", q: "Dove ti aspetta Taras?", options: ["Qui", "Là", "In macchina"], a: 0},
    {type: "gap", uk: "Де валі`за? — Валі`за ___.", it: "Dov'è la valigia? — È là.", options: ["тут", "там", "де"], a: 1},
    {type: "say", situation: "L'addetta ti ha indicato la strada. Che cosa le dici?", options: ["Ви`бачте.", "Ні.", "Дя`кую!"], a: 2},
    {type: "build", it: "Mi scusi, dov'è il bagno?", tokens: ["Ви`бачте,", "де", "туале`т?"]}
  ],
  write: ["тут", "де"]
},

/* ===================== s05 ===================== */
{
  id: "s05", n: 5,
  chapter: "Arrivo a Kyiv",
  title: "Un caffè al volo",
  situation: "Vicino all'uscita c'è un chiosco. Taras ha voglia di qualcosa di caldo e ti chiede se vuoi un caffè.",
  letters: ["в", "і"],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Ка`ва?", it: "Un caffè?"},
    {who: "me", uk: "Так! Ка`ву, будь ла`ска.", it: "Sì! Un caffè, per favore."},
    {who: "Тара`с", sex: "m", uk: "І чай, будь ла`ска.", it: "E un tè, per favore."},
    {who: "Продавчи`ня", sex: "f", uk: "Ось, будь ла`ска.", it: "Ecco a voi."},
    {who: "me", uk: "Дя`кую!", it: "Grazie!"}
  ],
  build: [
    {uk: "Ка`ва.", it: "Caffè.", add: "Ка`ва", note: "«caffè»"},
    {uk: "Ка`ву, будь ла`ска.", it: "Un caffè, per favore.", add: "будь ла`ска", note: "Chiedendo si dice ка`ву, non ка`ва."},
    {uk: "Ка`ву і чай, будь ла`ска.", it: "Un caffè e un tè, per favore.", add: "і чай", note: "«e un tè»: і = e."}
  ],
  focus: {
    title: "Chiedere: la cosa + «будь ла`ска»",
    html: "<p>Per ordinare basta il nome della cosa e <b>будь ла`ска</b>.</p><p>Ascolta bene: chiedendo, <b>ка`ва</b> diventa <b>ка`ву</b>. Per ora prendila così; il perché arriva più avanti. <b>Чай</b> invece non cambia.</p>",
    examples: [
      {uk: "Ка`ву, будь ла`ска.", it: "Un caffè, per favore."},
      {uk: "Чай, будь ла`ска.", it: "Un tè, per favore."},
      {uk: "Ка`ву і чай, будь ла`ска.", it: "Un caffè e un tè, per favore."},
      {uk: "Ось ка`ва.", it: "Ecco il caffè."},
      {uk: "Ось чай.", it: "Ecco il tè."}
    ]
  },
  notice: "",
  words: [
    {uk: "ка`ва", it: "caffè"},
    {uk: "чай", it: "tè"},
    {uk: "і", it: "e"},
    {uk: "ось", it: "ecco"}
  ],
  practice: [
    {type: "say", situation: "Al chiosco vuoi un caffè.", options: ["Ось ка`ва.", "Ка`ву, будь ла`ска.", "Ка`ва там."], a: 1},
    {type: "gap", uk: "Ка`ву ___ чай, будь ла`ска.", it: "Un caffè e un tè, per favore.", options: ["і", "а", "де"], a: 0},
    {type: "listen", uk: "Ось, будь ла`ска.", q: "Che cosa dice la venditrice porgendo i bicchieri?", options: ["Non c'è", "Grazie", "Ecco a voi"], a: 2},
    {type: "say", situation: "Taras vuole un tè. Che cosa dice?", options: ["Чай, будь ла`ска.", "Ка`ва, дя`кую.", "Ні, дя`кую."], a: 0},
    {type: "listen", uk: "Ка`ва?", q: "Che cosa ti propone Taras?", options: ["Un tè", "Un caffè", "Un taxi"], a: 1},
    {type: "gap", uk: "___ ка`ва.", it: "Ecco il caffè.", options: ["Де", "Так", "Ось"], a: 2},
    {type: "build", it: "Un caffè e un tè, per favore.", tokens: ["Ка`ву", "і", "чай,", "будь", "ла`ска."]}
  ],
  write: ["ка`ва", "і"]
},

/* ===================== s06 ===================== */
{
  id: "s06", n: 6,
  chapter: "Arrivo a Kyiv",
  title: "Non capisco",
  situation: "Al parcheggio Taras ti spiega dov'è la sua macchina. Parla velocissimo.",
  letters: ["н", "м", "ю"],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Моя` маши`на там, на дру`гому по`версі, пра`воруч.", it: "La mia macchina è là, al secondo piano, a destra."},
    {who: "me", uk: "Ви`бачте, я не розумі`ю. Ще раз, будь ла`ска.", it: "Scusa, non capisco. Ancora una volta, per favore."},
    {who: "Тара`с", sex: "m", uk: "Моя` маши`на там, на дру`гому по`версі!", it: "La mia macchina è là, al secondo piano!"},
    {who: "me", uk: "Пові`льніше, будь ла`ска.", it: "Più piano, per favore."},
    {who: "Тара`с", sex: "m", uk: "Ой, ви`бач! Маши`на… там.", it: "Oh, scusa! La macchina… è là."},
    {who: "me", uk: "А! Розумі`ю. Дя`кую!", it: "Ah! Capisco. Grazie!"}
  ],
  build: [
    {uk: "Розумі`ю.", it: "Capisco.", add: "Розумі`ю", note: "«capisco»"},
    {uk: "Не розумі`ю.", it: "Non capisco.", add: "Не", note: "«non»: sempre subito prima del verbo."},
    {uk: "Я не розумі`ю.", it: "Non capisco.", add: "Я", note: "«io»: più chiaro e più gentile."},
    {uk: "Ви`бачте, я не розумі`ю.", it: "Mi scusi, non capisco.", add: "Ви`бачте", note: "«mi scusi», già noto."}
  ],
  focus: {
    title: "«Не» davanti al verbo",
    html: "<p>Per negare un'azione metti <b>не</b> davanti al verbo: <b>розумі`ю</b> «capisco», <b>не розумі`ю</b> «non capisco».</p><p>Quando non capisci hai due richieste di salvataggio: <b>Ще раз, будь ла`ска</b> «ancora una volta» e <b>Пові`льніше, будь ла`ска</b> «più piano».</p>",
    examples: [
      {uk: "Я не розумі`ю.", it: "Non capisco."},
      {uk: "Ще раз, будь ла`ска.", it: "Ancora una volta, per favore."},
      {uk: "Пові`льніше, будь ла`ска.", it: "Più piano, per favore."},
      {uk: "А! Розумі`ю.", it: "Ah! Capisco."},
      {uk: "Маши`на там? Розумі`ю.", it: "La macchina è là? Capisco."}
    ]
  },
  notice: "",
  words: [
    {uk: "не", it: "non"},
    {uk: "розумі`ю", it: "capisco"},
    {uk: "ще раз", it: "ancora una volta"},
    {uk: "пові`льніше", it: "più piano, più lentamente"},
    {uk: "маши`на", it: "macchina, auto"}
  ],
  practice: [
    {type: "say", situation: "Taras parla troppo veloce e non hai capito niente.", options: ["Я не розумі`ю.", "Я розумі`ю.", "Ось маши`на."], a: 0},
    {type: "gap", uk: "Я ___ розумі`ю.", it: "Non capisco.", options: ["ні", "не", "так"], a: 1},
    {type: "say", situation: "Vuoi che Taras ripeta la frase.", options: ["Пові`льніше, дя`кую.", "Ні, дя`кую.", "Ще раз, будь ла`ска."], a: 2},
    {type: "listen", uk: "Маши`на там.", q: "Dov'è la macchina?", options: ["Qui", "Là", "Non lo sa"], a: 1},
    {type: "gap", uk: "___, будь ла`ска.", it: "Più piano, per favore.", options: ["Пові`льніше", "Розумі`ю", "Ще"], a: 0},
    {type: "say", situation: "Adesso hai capito dov'è la macchina.", options: ["Не розумі`ю.", "Ще раз.", "А! Розумі`ю. Дя`кую!"], a: 2},
    {type: "build", it: "Mi scusi, non capisco.", tokens: ["Ви`бачте,", "я", "не", "розумі`ю."]}
  ],
  write: ["не", "ні"]
},

/* ===================== s07 ===================== */
{
  id: "s07", n: 7,
  chapter: "Arrivo a Kyiv",
  title: "Da dove vieni?",
  situation: "In macchina verso la città. Il traffico è lento e Taras fa conversazione.",
  letters: ["з", "ї"],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Ти з Іта`лії?", it: "Sei italiano? (lett. sei dall'Italia?)"},
    {who: "me", uk: "Так, я з Іта`лії.", it: "Sì, sono italiano."},
    {who: "Тара`с", sex: "m", uk: "А зві`дки? З Міла`на?", it: "E di dove? Di Milano?"},
    {who: "me", uk: "Ні, з Ри`му. А ти?", it: "No, di Roma. E tu?"},
    {who: "Тара`с", sex: "m", uk: "Я з Ки`єва.", it: "Io sono di Kyiv."}
  ],
  build: [
    {uk: "З Іта`лії.", it: "Dall'Italia.", add: "З Іта`лії", note: "«dall'Italia»: Іта`лія diventa Іта`лії dopo з."},
    {uk: "Я з Іта`лії.", it: "Sono italiano.", add: "Я", note: "«io (vengo) dall'Italia»"},
    {uk: "Так, я з Іта`лії.", it: "Sì, sono italiano.", add: "Так", note: "«sì»"},
    {uk: "Так, я з Іта`лії, з Ри`му.", it: "Sì, sono italiano, di Roma.", add: "з Ри`му", note: "«da Roma»"}
  ],
  focus: {
    title: "«Я з…»: da dove vieni",
    html: "<p><b>З</b> vuol dire «da». <b>Я з Іта`лії</b> = «vengo dall'Italia», cioè «sono italiano».</p><p>Dopo <b>з</b> il nome cambia un po' la fine: <b>Іта`лія → з Іта`лії</b>, <b>Рим → з Ри`му</b>, <b>Ки`їв → з Ки`єва</b>. Per ora impara i blocchi interi. La domanda: <b>Зві`дки ти?</b> «Di dove sei?».</p>",
    examples: [
      {uk: "Я з Іта`лії.", it: "Sono italiano."},
      {uk: "Я з Ри`му.", it: "Sono di Roma."},
      {uk: "Тара`с з Ки`єва.", it: "Taras è di Kyiv."},
      {uk: "Зві`дки ти?", it: "Di dove sei?"},
      {uk: "Ти з Ки`єва?", it: "Sei di Kyiv?"}
    ]
  },
  notice: "",
  words: [
    {uk: "зві`дки", it: "da dove"},
    {uk: "з Іта`лії", it: "dall'Italia"},
    {uk: "з Ри`му", it: "da Roma"},
    {uk: "з Ки`єва", it: "da Kyiv"},
    {uk: "Ки`їв", it: "Kyiv"}
  ],
  practice: [
    {type: "listen", uk: "Ти з Іта`лії?", q: "Che cosa ti chiede Taras?", options: ["Se sei italiano", "Se sei stanco", "Se hai fame"], a: 0},
    {type: "say", situation: "Taras ti chiede di che città sei. Sei di Roma.", options: ["Я з Ки`єва.", "Я з Ри`му.", "Ти з Ри`му?"], a: 1},
    {type: "gap", uk: "Я ___ Іта`лії.", it: "Sono italiano.", options: ["і", "а", "з"], a: 2},
    {type: "listen", uk: "Я з Ки`єва.", q: "Di dov'è Taras?", options: ["Di Roma", "Di Milano", "Di Kyiv"], a: 2},
    {type: "gap", uk: "___ ти?", it: "Di dove sei?", options: ["Зві`дки", "Де", "Як"], a: 0},
    {type: "say", situation: "Hai detto di dove sei. Ora vuoi saperlo da Taras.", options: ["Я з Іта`лії.", "А ти?", "Ні, дя`кую."], a: 1},
    {type: "build", it: "Sì, sono italiano, di Roma.", tokens: ["Так,", "я", "з", "Іта`лії,", "з", "Ри`му."]}
  ],
  write: ["з", "Іта`лії"]
},

/* ===================== s08 ===================== */
{
  id: "s08", n: 8,
  chapter: "Arrivo a Kyiv",
  title: "Ecco l'albergo",
  situation: "La macchina si ferma davanti a un palazzo con l'insegna dell'albergo. Taras scarica la valigia e ti lascia il suo numero.",
  letters: ["г", "й"],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Ось твій готе`ль.", it: "Ecco il tuo albergo."},
    {who: "me", uk: "Це мій готе`ль? Ду`же до`бре!", it: "È questo il mio albergo? Molto bene!"},
    {who: "Тара`с", sex: "m", uk: "Так. Ось мій но`мер.", it: "Sì. Ecco il mio numero."},
    {who: "me", uk: "Ду`же дя`кую!", it: "Grazie mille!"},
    {who: "Тара`с", sex: "m", uk: "Будь ла`ска. Бува`й!", it: "Prego. Ciao!"},
    {who: "me", uk: "Бува`й!", it: "Ciao!"}
  ],
  build: [
    {uk: "Готе`ль?", it: "L'albergo?", add: "Готе`ль", note: "«albergo»"},
    {uk: "Це готе`ль?", it: "È questo l'albergo?", add: "Це", note: "«questo è / è»"},
    {uk: "Це мій готе`ль?", it: "È questo il mio albergo?", add: "мій", note: "«mio»"}
  ],
  focus: {
    title: "«Це…»: questo è",
    html: "<p><b>Це</b> indica una cosa e vale «questo è» o semplicemente «è»: <b>Це готе`ль</b> «Questo è l'albergo». Con il tono di domanda: <b>Це готе`ль?</b>.</p><p>Per dire di chi è: <b>мій</b> «mio», <b>твій</b> «tuo».</p>",
    examples: [
      {uk: "Це готе`ль.", it: "Questo è l'albergo."},
      {uk: "Це мій готе`ль?", it: "È questo il mio albergo?"},
      {uk: "Так, це твій готе`ль.", it: "Sì, è il tuo albergo."},
      {uk: "Це мій но`мер.", it: "Questo è il mio numero."},
      {uk: "Це Тара`с.", it: "Questo è Taras."}
    ]
  },
  notice: "<p><b>Я Ма`рко</b>, <b>Ти з Іта`лії?</b>, <b>Це готе`ль</b>: al presente «sono», «sei», «è» non si dicono. Bastano le parole una accanto all'altra; la domanda la fa il tono.</p>",
  words: [
    {uk: "це", it: "questo è; è"},
    {uk: "готе`ль", it: "albergo"},
    {uk: "мій", it: "mio"},
    {uk: "твій", it: "tuo"},
    {uk: "но`мер", it: "numero (anche: camera d'albergo)"},
    {uk: "бува`й", it: "ciao (quando te ne vai, informale)"}
  ],
  practice: [
    {type: "say", situation: "Davanti al palazzo vuoi sapere se è il tuo albergo.", options: ["Це мій готе`ль?", "Де готе`ль?", "Ось мій но`мер."], a: 0},
    {type: "gap", uk: "___ твій готе`ль.", it: "Ecco il tuo albergo.", options: ["Де", "Ось", "Ні"], a: 1},
    {type: "listen", uk: "Ось мій но`мер.", q: "Che cosa ti dà Taras?", options: ["La chiave", "La valigia", "Il suo numero"], a: 2},
    {type: "gap", uk: "Так, це ___ готе`ль.", it: "Sì, è il tuo albergo.", options: ["мій", "я", "твій"], a: 2},
    {type: "say", situation: "Taras risale in macchina e riparte. Lo saluti.", options: ["Приві`т!", "Бува`й!", "Будь ла`ска."], a: 1},
    {type: "listen", uk: "Так, це твій готе`ль.", q: "Che cosa dice Taras?", options: ["Sì, è il tuo albergo", "No, l'albergo è là", "È il mio albergo"], a: 0},
    {type: "build", it: "È questo il mio albergo?", tokens: ["Це", "мій", "готе`ль?"]}
  ],
  write: ["мій", "твій"]
},

/* ===================== s09 ===================== */
{
  id: "s09", n: 9,
  chapter: "In albergo",
  title: "Ho una prenotazione",
  situation: "Entri nella hall con la valigia. È sera; alla reception c'è una giovane receptionist.",
  letters: ["б", "и"],
  lines: [
    {who: "Адміністра`торка", sex: "f", uk: "До`брий ве`чір!", it: "Buonasera!"},
    {who: "me", uk: "До`брий ве`чір! У ме`не бронюва`ння.", it: "Buonasera! Ho una prenotazione."},
    {who: "Адміністра`торка", sex: "f", uk: "Хвили`нку… Так, ось ва`ше бронюва`ння.", it: "Un attimo… Sì, ecco la sua prenotazione."},
    {who: "me", uk: "Дя`кую!", it: "Grazie!"}
  ],
  build: [
    {uk: "Бронюва`ння.", it: "Prenotazione.", add: "Бронюва`ння", note: "«prenotazione»"},
    {uk: "У ме`не бронюва`ння.", it: "Ho una prenotazione.", add: "У ме`не", note: "«ho», lett. «presso di me»."},
    {uk: "До`брий ве`чір! У ме`не бронюва`ння.", it: "Buonasera! Ho una prenotazione.", add: "До`брий ве`чір!", note: "«buonasera»"}
  ],
  focus: {
    title: "«У ме`не…»: ho",
    html: "<p>Per dire «ho» l'ucraino usa <b>у ме`не</b>, letteralmente «presso di me»: <b>У ме`не бронюва`ння</b> «Ho una prenotazione». Anche qui nessun verbo.</p><p>Il saluto cortese cambia con l'ora: <b>До`брий день</b> di giorno, <b>До`брий ве`чір</b> la sera.</p>",
    examples: [
      {uk: "У ме`не бронюва`ння.", it: "Ho una prenotazione."},
      {uk: "До`брий день! У ме`не бронюва`ння.", it: "Buongiorno! Ho una prenotazione."},
      {uk: "У ме`не валі`за.", it: "Ho una valigia."},
      {uk: "У ме`не ка`ва.", it: "Ho un caffè."},
      {uk: "До`брий ве`чір!", it: "Buonasera!"}
    ]
  },
  notice: "",
  words: [
    {uk: "до`брий ве`чір", it: "buonasera"},
    {uk: "до`брий день", it: "buongiorno"},
    {uk: "у ме`не", it: "ho (lett. presso di me)"},
    {uk: "бронюва`ння", it: "prenotazione"}
  ],
  practice: [
    {type: "say", situation: "Arrivi alla reception alle nove di sera. Come saluti?", options: ["До`брий день!", "До`брий ве`чір!", "Бува`й!"], a: 1},
    {type: "say", situation: "Dici alla receptionist che hai una prenotazione.", options: ["У ме`не бронюва`ння.", "Це бронюва`ння?", "Де бронюва`ння?"], a: 0},
    {type: "gap", uk: "___ ме`не бронюва`ння.", it: "Ho una prenotazione.", options: ["Я", "Це", "У"], a: 2},
    {type: "listen", uk: "Так, ось ва`ше бронюва`ння.", q: "Che cosa dice la receptionist?", options: ["Che non trova la prenotazione", "Che ecco la tua prenotazione", "Che l'albergo è pieno"], a: 1},
    {type: "say", situation: "In un altro albergo arrivi a mezzogiorno. Come saluti?", options: ["До`брий день!", "До`брий ве`чір!", "Приві`т!"], a: 0},
    {type: "gap", uk: "До`брий ___!", it: "Buonasera!", options: ["так", "день", "ве`чір"], a: 2},
    {type: "build", it: "Buonasera! Ho una prenotazione.", tokens: ["До`брий", "ве`чір!", "У", "ме`не", "бронюва`ння."]}
  ],
  write: ["до`брий", "ме`не"]
},

/* ===================== s10 ===================== */
{
  id: "s10", n: 10,
  chapter: "In albergo",
  title: "Il passaporto",
  situation: "La receptionist ti chiede come ti chiami e il passaporto per la registrazione.",
  letters: ["п", "с"],
  lines: [
    {who: "Адміністра`торка", sex: "f", uk: "Як вас зва`ти?", it: "Come si chiama?"},
    {who: "me", uk: "Мене` зва`ти Ма`рко Ро`ссі.", it: "Mi chiamo Marco Rossi."},
    {who: "Адміністра`торка", sex: "f", uk: "Ваш па`спорт, будь ла`ска.", it: "Il suo passaporto, per favore."},
    {who: "me", uk: "Ось мій па`спорт.", it: "Ecco il mio passaporto."},
    {who: "Адміністра`торка", sex: "f", uk: "Дя`кую.", it: "Grazie."}
  ],
  build: [
    {uk: "Ма`рко.", it: "Marco.", add: "Ма`рко", note: "il tuo nome"},
    {uk: "Мене` зва`ти Ма`рко.", it: "Mi chiamo Marco.", add: "Мене` зва`ти", note: "«mi chiamo», lett. «mi chiamano»."},
    {uk: "Мене` зва`ти Ма`рко. Ось па`спорт.", it: "Mi chiamo Marco. Ecco il passaporto.", add: "Ось па`спорт", note: "«ecco il passaporto»"},
    {uk: "Мене` зва`ти Ма`рко. Ось мій па`спорт.", it: "Mi chiamo Marco. Ecco il mio passaporto.", add: "мій", note: "«mio», già noto."}
  ],
  focus: {
    title: "«Мене` зва`ти…»",
    html: "<p><b>Мене` зва`ти Ма`рко</b> = «mi chiamo Marco» (lett. «mi chiamano Marco»).</p><p>Per chiederlo a uno sconosciuto: <b>Як вас зва`ти?</b>. A un amico o a un coetaneo: <b>Як тебе` зва`ти?</b>.</p>",
    examples: [
      {uk: "Мене` зва`ти Ма`рко.", it: "Mi chiamo Marco."},
      {uk: "Як вас зва`ти?", it: "Come si chiama?"},
      {uk: "Як тебе` зва`ти?", it: "Come ti chiami?"},
      {uk: "Мене` зва`ти Тара`с.", it: "Mi chiamo Taras."},
      {uk: "Ваш па`спорт? — Ось.", it: "Il suo passaporto? — Ecco."}
    ]
  },
  notice: "<p>A Taras dici <b>ти</b>, e lui ti dice <b>ви`бач</b>. La receptionist invece dice <b>вас</b>, <b>ваш</b>, e tu le dici <b>ви`бачте</b>. È il «lei» di cortesia: <b>ти</b> con amici e coetanei, <b>ви</b> con chi non conosci.</p>",
  words: [
    {uk: "як вас зва`ти?", it: "come si chiama?"},
    {uk: "мене` зва`ти", it: "mi chiamo"},
    {uk: "ваш", it: "Suo; vostro"},
    {uk: "па`спорт", it: "passaporto"}
  ],
  practice: [
    {type: "listen", uk: "Як вас зва`ти?", q: "Che cosa ti chiede la receptionist?", options: ["Come ti chiami", "Di dove sei", "Quanti anni hai"], a: 0},
    {type: "say", situation: "Rispondi con il tuo nome.", options: ["Ти Ма`рко?", "Мене` зва`ти Ма`рко.", "Ось Ма`рко."], a: 1},
    {type: "gap", uk: "___ зва`ти Ма`рко.", it: "Mi chiamo Marco.", options: ["Мій", "Я", "Мене`"], a: 2},
    {type: "say", situation: "Ti chiede il passaporto. Glielo porgi.", options: ["Де па`спорт?", "Ось мій па`спорт.", "Твій па`спорт?"], a: 1},
    {type: "listen", uk: "Ваш па`спорт, будь ла`ска.", q: "Che cosa vuole?", options: ["Il passaporto", "La prenotazione", "Il numero di telefono"], a: 0},
    {type: "gap", uk: "Як ___ зва`ти?", it: "Come si chiama? (cortese)", options: ["ти", "мене`", "вас"], a: 2},
    {type: "build", it: "Mi chiamo Marco. Ecco il mio passaporto.", tokens: ["Мене`", "зва`ти", "Ма`рко.", "Ось", "мій", "па`спорт."]}
  ],
  write: ["па`спорт", "вас"]
},

/* ===================== s11 ===================== */
{
  id: "s11", n: 11,
  chapter: "In albergo",
  title: "La chiave e l'ascensore",
  situation: "La receptionist ti dà la chiave della camera. La valigia è pesante: ti serve l'ascensore.",
  letters: ["ф", "'"],
  lines: [
    {who: "Адміністра`торка", sex: "f", uk: "Ось ваш ключ. Но`мер п'ятсо`т два, п'я`тий по`верх.", it: "Ecco la sua chiave. Camera cinquecentodue, quinto piano."},
    {who: "me", uk: "Дя`кую. А де ліфт?", it: "Grazie. E dov'è l'ascensore?"},
    {who: "Адміністра`торка", sex: "f", uk: "Ліфт там, пра`воруч.", it: "L'ascensore è là, a destra."},
    {who: "me", uk: "Пра`воруч? Дя`кую.", it: "A destra? Grazie."},
    {who: "Адміністра`торка", sex: "f", uk: "Будь ла`ска.", it: "Prego."}
  ],
  build: [
    {uk: "Ліфт?", it: "L'ascensore?", add: "Ліфт", note: "«ascensore»"},
    {uk: "Де ліфт?", it: "Dov'è l'ascensore?", add: "Де", note: "«dove», già noto."},
    {uk: "А де ліфт?", it: "E dov'è l'ascensore?", add: "А", note: "«e…?»: passi a un'altra domanda."},
    {uk: "Дя`кую. А де ліфт?", it: "Grazie. E dov'è l'ascensore?", add: "Дя`кую", note: "prima ringrazi per la chiave."}
  ],
  focus: {
    title: "Destra e sinistra",
    html: "<p>Le indicazioni più brevi: <b>тут</b> «qui», <b>там</b> «là», <b>пра`воруч</b> «a destra», <b>лі`воруч</b> «a sinistra». Spesso arrivano insieme: <b>Там, пра`воруч</b> «Là, a destra».</p><p>L'apostrofo di <b>п'я`тий</b> separa п da я: si legge «p-jatyj».</p>",
    examples: [
      {uk: "Ліфт там, пра`воруч.", it: "L'ascensore è là, a destra."},
      {uk: "Туале`т тут, лі`воруч.", it: "Il bagno è qui, a sinistra."},
      {uk: "Де ліфт? — Пра`воруч.", it: "Dov'è l'ascensore? — A destra."},
      {uk: "Ось ваш ключ.", it: "Ecco la sua chiave."},
      {uk: "Це п'я`тий по`верх.", it: "È il quinto piano."}
    ]
  },
  notice: "",
  words: [
    {uk: "ключ", it: "chiave"},
    {uk: "ліфт", it: "ascensore"},
    {uk: "пра`воруч", it: "a destra"},
    {uk: "лі`воруч", it: "a sinistra"},
    {uk: "п'я`тий по`верх", it: "quinto piano"}
  ],
  practice: [
    {type: "listen", uk: "Ліфт там, пра`воруч.", q: "Dov'è l'ascensore?", options: ["A sinistra", "A destra", "Qui"], a: 1},
    {type: "say", situation: "Hai la chiave. Ora chiedi dov'è l'ascensore.", options: ["Де ліфт?", "Ось ліфт.", "Ліфт тут."], a: 0},
    {type: "gap", uk: "Ось ваш ___.", it: "Ecco la sua chiave.", options: ["ліфт", "па`спорт", "ключ"], a: 2},
    {type: "listen", uk: "Но`мер п'ятсо`т два, п'я`тий по`верх.", q: "A che piano è la camera?", options: ["Al quinto", "Al primo", "Al secondo"], a: 0},
    {type: "gap", uk: "Туале`т тут, ___.", it: "Il bagno è qui, a sinistra.", options: ["пра`воруч", "лі`воруч", "там"], a: 1},
    {type: "listen", uk: "Пра`воруч.", q: "Da che parte devi andare?", options: ["A sinistra", "Dritto", "A destra"], a: 2},
    {type: "build", it: "Grazie. E dov'è l'ascensore?", tokens: ["Дя`кую.", "А", "де", "ліфт?"]}
  ],
  write: ["ліфт", "п'я`тий"]
},

/* ===================== s12 ===================== */
{
  id: "s12", n: 12,
  chapter: "In albergo",
  title: "C'è la colazione?",
  situation: "Prima di salire in camera hai ancora due domande per la receptionist: il Wi-Fi e la colazione.",
  letters: ["є"],
  lines: [
    {who: "me", uk: "Ви`бачте, тут є Wi-Fi?", it: "Mi scusi, qui c'è il Wi-Fi?"},
    {who: "Адміністра`торка", sex: "f", uk: "Так, є. Ось паро`ль.", it: "Sì, c'è. Ecco la password."},
    {who: "me", uk: "Дя`кую. А сніда`нок теж є?", it: "Grazie. E c'è anche la colazione?"},
    {who: "Адміністра`торка", sex: "f", uk: "Так, є. Ра`нком, там, лі`воруч.", it: "Sì, c'è. Di mattina, là a sinistra."},
    {who: "me", uk: "Ду`же до`бре. На добра`ніч!", it: "Benissimo. Buonanotte!"},
    {who: "Адміністра`торка", sex: "f", uk: "На добра`ніч!", it: "Buonanotte!"}
  ],
  build: [
    {uk: "Сніда`нок?", it: "La colazione?", add: "Сніда`нок", note: "«colazione»"},
    {uk: "Сніда`нок є?", it: "C'è la colazione?", add: "є", note: "«c'è»"},
    {uk: "А сніда`нок є?", it: "E la colazione c'è?", add: "А", note: "«e…?», dopo la domanda sul Wi-Fi."},
    {uk: "А сніда`нок теж є?", it: "E c'è anche la colazione?", add: "теж", note: "«anche», già noto."}
  ],
  focus: {
    title: "«Є»: c'è",
    html: "<p><b>Є</b> vuol dire «c'è» o «ci sono». Con il tono di domanda chiedi se una cosa c'è: <b>Тут є Wi-Fi?</b> «Qui c'è il Wi-Fi?».</p><p>La risposta breve ripete la stessa parola: <b>Так, є.</b> «Sì, c'è.»</p>",
    examples: [
      {uk: "Тут є Wi-Fi? — Так, є.", it: "Qui c'è il Wi-Fi? — Sì, c'è."},
      {uk: "Сніда`нок є?", it: "C'è la colazione?"},
      {uk: "А ліфт тут є?", it: "E qui c'è l'ascensore?"},
      {uk: "Ось паро`ль.", it: "Ecco la password."},
      {uk: "Сніда`нок ра`нком, там.", it: "La colazione è di mattina, là."}
    ]
  },
  notice: "",
  words: [
    {uk: "є", it: "c'è; ci sono"},
    {uk: "паро`ль", it: "password"},
    {uk: "сніда`нок", it: "colazione"},
    {uk: "ра`нком", it: "di mattina"},
    {uk: "на добра`ніч", it: "buonanotte"}
  ],
  practice: [
    {type: "say", situation: "Vuoi sapere se in albergo c'è il Wi-Fi.", options: ["Ось Wi-Fi.", "Тут є Wi-Fi?", "Де паро`ль?"], a: 1},
    {type: "listen", uk: "Так, є. Ось паро`ль.", q: "Che cosa ti risponde?", options: ["Che il Wi-Fi c'è e ti dà la password", "Che il Wi-Fi non c'è", "Che la colazione è alle otto"], a: 0},
    {type: "gap", uk: "А сніда`нок теж ___?", it: "E c'è anche la colazione?", options: ["де", "є", "тут"], a: 1},
    {type: "listen", uk: "Ра`нком, там, лі`воруч.", q: "Quando e dove si fa colazione?", options: ["Di sera, a destra", "Di mattina, a destra", "Di mattina, a sinistra"], a: 2},
    {type: "say", situation: "Hai finito e vai a dormire. Che cosa dici alla receptionist?", options: ["На добра`ніч!", "До`брий ве`чір!", "Приві`т!"], a: 0},
    {type: "gap", uk: "Так, ___.", it: "Sì, c'è.", options: ["тут", "ось", "є"], a: 2},
    {type: "build", it: "E c'è anche la colazione?", tokens: ["А", "сніда`нок", "теж", "є?"]}
  ],
  write: ["є", "сніда`нок"]
}

);
