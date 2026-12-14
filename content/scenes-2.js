window.SCENES = window.SCENES || [];
/* Scene s13–s24: capitoli «Il primo caffè» e «La spesa e la metro» (prima parte).
   Vedi content/scenes-plan.md e content/BRIEF-SCENE.md. */
SCENES.push(

/* ===================== s13 ===================== */
{
  id: "s13", n: 13,
  chapter: "Il primo caffè",
  title: "Che cosa prende?",
  situation: "È la tua prima mattina a Kyiv. Chiedi alla receptionist dove bere un caffè: c'è un piccolo bar proprio accanto all'albergo. Al bancone c'è una barista, Natalka.",
  letters: ["щ"],
  lines: [
    {who: "me", uk: "Ви`бачте, тут є ка`ва?", it: "Mi scusi, qui c'è un caffè?"},
    {who: "Адміністра`торка", sex: "f", uk: "Так, кафе` тут, пра`воруч.", it: "Sì, c'è un bar qui, a destra."},
    {who: "Ната`лка", sex: "f", uk: "До`брий ра`нок! Що для вас?", it: "Buongiorno! Che cosa prende? (lett. che cosa per Lei?)"},
    {who: "me", uk: "До`брий ра`нок! Ка`ву, будь ла`ска.", it: "Buongiorno! Un caffè, per favore."},
    {who: "Ната`лка", sex: "f", uk: "Ще щось?", it: "Altro?"},
    {who: "me", uk: "Ні, дя`кую.", it: "No, grazie."},
    {who: "Ната`лка", sex: "f", uk: "Ось ва`ша ка`ва.", it: "Ecco il suo caffè."},
    {who: "me", uk: "Дя`кую!", it: "Grazie!"}
  ],
  build: [
    {uk: "Ка`ву.", it: "Un caffè.", add: "Ка`ву", note: "come al chiosco dell'aeroporto."},
    {uk: "Ка`ву, будь ла`ска.", it: "Un caffè, per favore.", add: "будь ла`ска", note: "«per favore», già noto."},
    {uk: "До`брий ра`нок! Ка`ву, будь ла`ска.", it: "Buongiorno! Un caffè, per favore.", add: "До`брий ра`нок!", note: "«buongiorno», ma solo di mattina."}
  ],
  focus: {
    title: "«Що для вас?» e «Ще щось?»",
    html: "<p>Ogni barista ti fa due domande. La prima: <b>Що для вас?</b> «che cosa per Lei?», cioè «che cosa prende?». La seconda, dopo il tuo ordine: <b>Ще щось?</b> «ancora qualcosa?».</p><p>Se hai finito basta <b>Ні, дя`кую</b>. Di mattina si saluta con <b>До`брий ра`нок!</b>.</p>",
    examples: [
      {uk: "Що для вас? — Ка`ву, будь ла`ска.", it: "Che cosa prende? — Un caffè, per favore."},
      {uk: "Ще щось? — Ні, дя`кую.", it: "Altro? — No, grazie."},
      {uk: "Ще щось? — Так, чай.", it: "Altro? — Sì, un tè."},
      {uk: "До`брий ра`нок! Чай, будь ла`ска.", it: "Buongiorno! Un tè, per favore."},
      {uk: "Кафе` тут, лі`воруч.", it: "Il bar è qui, a sinistra."}
    ]
  },
  notice: "",
  words: [
    {uk: "до`брий ра`нок", it: "buongiorno (di mattina)"},
    {uk: "кафе`", it: "caffè, bar (il locale)"},
    {uk: "що", it: "che cosa"},
    {uk: "для вас", it: "per Lei"},
    {uk: "ще щось?", it: "altro? (lett. ancora qualcosa?)"}
  ],
  practice: [
    {type: "say", situation: "Sono le otto di mattina ed entri nel bar. Come saluti?", options: ["До`брий ве`чір!", "До`брий ра`нок!", "На добра`ніч!"], a: 1},
    {type: "listen", uk: "Що для вас?", q: "Che cosa ti chiede la barista?", options: ["Di dove sei", "Se vuoi altro", "Che cosa prendi"], a: 2},
    {type: "gap", uk: "Ка`ву, ___ ла`ска.", it: "Un caffè, per favore.", options: ["будь", "ось", "ще"], a: 0},
    {type: "say", situation: "Natalka ti chiede «Ще щось?». Non ti serve altro.", options: ["Так, ка`ву.", "Ще раз, будь ла`ска.", "Ні, дя`кую."], a: 2},
    {type: "listen", uk: "Кафе` тут, пра`воруч.", q: "Dov'è il bar?", options: ["Là, a sinistra", "Qui, a destra", "Al quinto piano"], a: 1},
    {type: "gap", uk: "___ щось?", it: "Altro? (lett. ancora qualcosa?)", options: ["Ще", "Що", "Ось"], a: 0},
    {type: "build", it: "Buongiorno! Un caffè, per favore.", tokens: ["До`брий", "ра`нок!", "Ка`ву,", "будь", "ла`ска."]}
  ],
  write: ["що", "ще"]
},

/* ===================== s14 ===================== */
{
  id: "s14", n: 14,
  chapter: "Il primo caffè",
  title: "Posso avere…?",
  situation: "Il caffè è finito in fretta e hai ancora fame. Torni al bancone: Natalka ti chiede di nuovo che cosa prendi. Questa volta provi la forma più cortese.",
  letters: ["ж"],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "Що для вас?", it: "Che cosa prende?"},
    {who: "me", uk: "Мо`жна ка`ву і круаса`н, будь ла`ска?", it: "Posso avere un caffè e un cornetto, per favore?"},
    {who: "Ната`лка", sex: "f", uk: "Так, звича`йно.", it: "Sì, certo."},
    {who: "me", uk: "Мо`жна тут?", it: "Posso sedermi qui? (lett. si può qui?)"},
    {who: "Ната`лка", sex: "f", uk: "Звича`йно. Ось ка`ва і круаса`н.", it: "Certo. Ecco il caffè e il cornetto."},
    {who: "me", uk: "Дя`кую!", it: "Grazie!"}
  ],
  build: [
    {uk: "Ка`ву.", it: "Un caffè.", add: "Ка`ву", note: "la richiesta più breve, già nota."},
    {uk: "Мо`жна ка`ву?", it: "Posso avere un caffè?", add: "Мо`жна", note: "«si può?»: rende la richiesta cortese."},
    {uk: "Мо`жна ка`ву, будь ла`ска?", it: "Posso avere un caffè, per favore?", add: "будь ла`ска", note: "ancora più gentile."},
    {uk: "Мо`жна ка`ву і круаса`н, будь ла`ска?", it: "Posso avere un caffè e un cornetto, per favore?", add: "і круаса`н", note: "«e un cornetto»"}
  ],
  focus: {
    title: "«Мо`жна…?»: posso avere…?",
    html: "<p><b>Мо`жна</b> vuol dire «si può». Messo davanti a una cosa diventa la richiesta più cortese: <b>Мо`жна ка`ву?</b> «Posso avere un caffè?».</p><p>Funziona anche da solo, indicando un posto: <b>Мо`жна тут?</b> «Posso (sedermi) qui?». La risposta tipica: <b>Так, звича`йно</b> «Sì, certo».</p>",
    examples: [
      {uk: "Мо`жна ка`ву?", it: "Posso avere un caffè?"},
      {uk: "Мо`жна чай, будь ла`ска?", it: "Posso avere un tè, per favore?"},
      {uk: "Мо`жна круаса`н?", it: "Posso avere un cornetto?"},
      {uk: "Мо`жна тут? — Так, звича`йно.", it: "Posso sedermi qui? — Sì, certo."},
      {uk: "Мо`жна паро`ль?", it: "Posso avere la password?"}
    ]
  },
  notice: "<p>Hai detto <b>ка`ву</b>, non <b>ка`ва</b>: quando chiedi o vuoi una cosa, molte parole in <b>-а</b> finiscono in <b>-у</b>. <b>Чай</b> e <b>круаса`н</b> invece non cambiano. Per ora basta questo.</p>",
  words: [
    {uk: "мо`жна", it: "si può; posso avere"},
    {uk: "круаса`н", it: "cornetto"},
    {uk: "звича`йно", it: "certo"}
  ],
  practice: [
    {type: "say", situation: "Vuoi un caffè e lo chiedi nel modo più cortese.", options: ["Мо`жна ка`ву, будь ла`ска?", "Ось ка`ва.", "Ка`ва тут?"], a: 0},
    {type: "gap", uk: "___ круаса`н?", it: "Posso avere un cornetto?", options: ["Що", "Мо`жна", "Ще"], a: 1},
    {type: "listen", uk: "Так, звича`йно.", q: "Che cosa risponde Natalka?", options: ["No, mi dispiace", "Non capisco", "Sì, certo"], a: 2},
    {type: "say", situation: "Indichi un tavolino libero: vuoi sapere se puoi sederti.", options: ["Де тут?", "Мо`жна тут?", "Ось тут."], a: 1},
    {type: "gap", uk: "Мо`жна ка`ву ___ круаса`н?", it: "Posso avere un caffè e un cornetto?", options: ["а", "з", "і"], a: 2},
    {type: "listen", uk: "Ось ка`ва і круаса`н.", q: "Che cosa ti porta Natalka?", options: ["Un caffè e un cornetto", "Un tè e un cornetto", "Solo un caffè"], a: 0},
    {type: "build", it: "Posso avere un caffè e un cornetto, per favore?", tokens: ["Мо`жна", "ка`ву", "і", "круаса`н,", "будь", "ла`ска?"]}
  ],
  write: ["мо`жна", "круаса`н"]
},

/* ===================== s15 ===================== */
{
  id: "s15", n: 15,
  chapter: "Il primo caffè",
  title: "Grande o piccolo?",
  situation: "Prima di uscire vuoi un altro caffè da portare via. Natalka prende il bicchiere e ti chiede la misura.",
  letters: ["ь"],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "Що для вас?", it: "Che cosa prende?"},
    {who: "me", uk: "Мо`жна ка`ву, будь ла`ска?", it: "Posso avere un caffè, per favore?"},
    {who: "Ната`лка", sex: "f", uk: "Вели`ку чи мале`ньку?", it: "Grande o piccolo?"},
    {who: "me", uk: "Ви`бачте, ще раз, будь ла`ска.", it: "Mi scusi, può ripetere, per favore?"},
    {who: "Ната`лка", sex: "f", uk: "Ка`ву. Вели`ку чи мале`ньку?", it: "Il caffè. Grande o piccolo?"},
    {who: "me", uk: "А! Вели`ку, будь ла`ска.", it: "Ah! Grande, per favore."},
    {who: "Ната`лка", sex: "f", uk: "До`бре.", it: "Va bene."}
  ],
  build: [
    {uk: "Мо`жна ка`ву?", it: "Posso avere un caffè?", add: "Мо`жна ка`ву", note: "la richiesta cortese, già nota."},
    {uk: "Мо`жна вели`ку ка`ву?", it: "Posso avere un caffè grande?", add: "вели`ку", note: "«grande», detto di ка`ву."},
    {uk: "Мо`жна вели`ку ка`ву, будь ла`ска?", it: "Posso avere un caffè grande, per favore?", add: "будь ла`ска", note: "«per favore», già noto."}
  ],
  focus: {
    title: "Scegliere: «…чи…?»",
    html: "<p><b>Чи</b> vuol dire «o, oppure» nelle domande: <b>Вели`ку чи мале`ньку?</b> «Grande o piccolo?». In ucraino il caffè è femminile, per questo le parole finiscono in <b>-у</b> come <b>ка`ву</b>.</p><p>Per rispondere basta ripetere la parola scelta: <b>Вели`ку, будь ла`ска.</b></p>",
    examples: [
      {uk: "Вели`ку чи мале`ньку? — Вели`ку.", it: "Grande o piccolo? — Grande."},
      {uk: "Мале`ньку, будь ла`ска.", it: "Piccolo, per favore."},
      {uk: "Мо`жна мале`ньку ка`ву?", it: "Posso avere un caffè piccolo?"},
      {uk: "Ка`ву чи чай?", it: "Caffè o tè?"},
      {uk: "Тут чи там?", it: "Qui o là?"}
    ]
  },
  notice: "",
  words: [
    {uk: "вели`ку", it: "grande (detto del caffè)"},
    {uk: "мале`ньку", it: "piccolo (detto del caffè)"},
    {uk: "чи", it: "o, oppure (nelle domande)"}
  ],
  practice: [
    {type: "listen", uk: "Вели`ку чи мале`ньку?", q: "Che cosa ti chiede Natalka?", options: ["Se vuoi zucchero", "Se lo vuoi grande o piccolo", "Se vuoi caffè o tè"], a: 1},
    {type: "say", situation: "Vuoi un caffè piccolo.", options: ["Мале`ньку, будь ла`ска.", "Вели`ку, будь ла`ска.", "Ні, дя`кую."], a: 0},
    {type: "gap", uk: "Мо`жна ___ ка`ву?", it: "Posso avere un caffè grande?", options: ["мале`ньку", "мо`жна", "вели`ку"], a: 2},
    {type: "gap", uk: "Ка`ву ___ чай?", it: "Caffè o tè?", options: ["чи", "з", "а"], a: 0},
    {type: "say", situation: "Natalka ha parlato troppo in fretta. Chiedile di ripetere.", options: ["Мо`жна тут?", "До`бре.", "Ще раз, будь ла`ска."], a: 2},
    {type: "listen", uk: "Ка`ву. Вели`ку чи мале`ньку?", q: "Di che cosa parla Natalka?", options: ["Del tè", "Del caffè", "Del cornetto"], a: 1},
    {type: "build", it: "Posso avere un caffè grande, per favore?", tokens: ["Мо`жна", "вели`ку", "ка`ву,", "будь", "ла`ска?"]}
  ],
  write: ["мале`ньку", "вели`ку"]
},

/* ===================== s16 ===================== */
{
  id: "s16", n: 16,
  chapter: "Il primo caffè",
  title: "Con latte, senza zucchero",
  situation: "Natalka prepara il tuo caffè grande. Prima di chiudere il bicchiere ti chiede latte e zucchero.",
  letters: ["ц"],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "З молоко`м?", it: "Con latte?"},
    {who: "me", uk: "Так, з молоко`м, будь ла`ска.", it: "Sì, con latte, per favore."},
    {who: "Ната`лка", sex: "f", uk: "З цу`кром?", it: "Con zucchero?"},
    {who: "me", uk: "Ні, без цу`кру, дя`кую.", it: "No, senza zucchero, grazie."},
    {who: "Ната`лка", sex: "f", uk: "До`бре: ка`ва з молоко`м, без цу`кру.", it: "Bene: caffè con latte, senza zucchero."},
    {who: "me", uk: "Так, ду`же до`бре.", it: "Sì, perfetto."}
  ],
  build: [
    {uk: "Мо`жна вели`ку ка`ву?", it: "Posso avere un caffè grande?", add: "Мо`жна вели`ку ка`ву", note: "già noto."},
    {uk: "Мо`жна вели`ку ка`ву з молоко`м?", it: "Posso avere un caffè grande con latte?", add: "з молоко`м", note: "«con latte»"},
    {uk: "Мо`жна вели`ку ка`ву з молоко`м, будь ла`ска?", it: "Posso avere un caffè grande con latte, per favore?", add: "будь ла`ска", note: "«per favore», già noto."}
  ],
  focus: {
    title: "«З» e «без»: con e senza",
    html: "<p><b>З</b> vuol dire «con», <b>без</b> «senza»: <b>з молоко`м</b> «con latte», <b>без цу`кру</b> «senza zucchero». Per ora prendi questi pezzi interi.</p><p>Attenzione: in <b>з Іта`лії</b> la stessa <b>з</b> voleva dire «da». È la fine della parola che ti dice quale dei due significati vale.</p>",
    examples: [
      {uk: "Ка`ву з молоко`м, будь ла`ска.", it: "Un caffè con latte, per favore."},
      {uk: "Чай без цу`кру.", it: "Un tè senza zucchero."},
      {uk: "З цу`кром? — Ні, дя`кую.", it: "Con zucchero? — No, grazie."},
      {uk: "Чай з молоко`м?", it: "Un tè con latte?"},
      {uk: "Мо`жна ка`ву без цу`кру?", it: "Posso avere un caffè senza zucchero?"}
    ]
  },
  notice: "",
  words: [
    {uk: "з молоко`м", it: "con latte"},
    {uk: "з цу`кром", it: "con zucchero"},
    {uk: "без цу`кру", it: "senza zucchero"}
  ],
  practice: [
    {type: "listen", uk: "З молоко`м?", q: "Che cosa ti chiede Natalka?", options: ["Se vuoi il latte", "Se vuoi lo zucchero", "Se vuoi un cornetto"], a: 0},
    {type: "say", situation: "Vuoi il caffè senza zucchero.", options: ["З цу`кром, будь ла`ска.", "Без цу`кру, будь ла`ска.", "Мале`ньку, будь ла`ска."], a: 1},
    {type: "gap", uk: "Ка`ву ___ молоко`м, будь ла`ска.", it: "Un caffè con latte, per favore.", options: ["без", "і", "з"], a: 2},
    {type: "gap", uk: "Чай ___ цу`кру.", it: "Un tè senza zucchero.", options: ["без", "з", "чи"], a: 0},
    {type: "listen", uk: "До`бре: ка`ва з молоко`м, без цу`кру.", q: "Che caffè ti prepara Natalka?", options: ["Senza latte, con zucchero", "Con latte e zucchero", "Con latte, senza zucchero"], a: 2},
    {type: "say", situation: "Natalka chiede «З цу`кром?». Non lo vuoi.", options: ["Так, з цу`кром.", "Ні, дя`кую.", "Ще раз."], a: 1},
    {type: "build", it: "Posso avere un caffè grande con latte, per favore?", tokens: ["Мо`жна", "вели`ку", "ка`ву", "з", "молоко`м,", "будь", "ла`ска?"]}
  ],
  write: ["цу`кру", "без"]
},

/* ===================== s17 ===================== */
{
  id: "s17", n: 17,
  chapter: "Il primo caffè",
  title: "Quanto costa?",
  situation: "Il caffè è pronto. Prima di pagare vuoi sapere quanto devi per tutto: il primo caffè, il cornetto e questo.",
  letters: ["ш"],
  lines: [
    {who: "me", uk: "Ви`бачте, скі`льки це ко`штує?", it: "Mi scusi, quanto costa?"},
    {who: "Ната`лка", sex: "f", uk: "Ка`ва, круаса`н і ка`ва з молоко`м — сто гри`вень.", it: "Caffè, cornetto e caffè con latte: cento grivnie."},
    {who: "me", uk: "Пові`льніше, будь ла`ска.", it: "Più piano, per favore."},
    {who: "Ната`лка", sex: "f", uk: "Сто. Сто гри`вень.", it: "Cento. Cento grivnie."},
    {who: "me", uk: "А! Сто гри`вень. Розумі`ю.", it: "Ah! Cento grivnie. Capisco."}
  ],
  build: [
    {uk: "Скі`льки?", it: "Quanto?", add: "Скі`льки", note: "«quanto»"},
    {uk: "Скі`льки ко`штує?", it: "Quanto costa?", add: "ко`штує", note: "«costa»"},
    {uk: "Скі`льки це ко`штує?", it: "Quanto costa questo?", add: "це", note: "«questo», già noto."},
    {uk: "Ви`бачте, скі`льки це ко`штує?", it: "Mi scusi, quanto costa?", add: "Ви`бачте", note: "per attirare l'attenzione, già noto."}
  ],
  focus: {
    title: "«Скі`льки це ко`штує?»",
    html: "<p>Per chiedere il prezzo: <b>Скі`льки це ко`штує?</b> «Quanto costa questo?». <b>Скі`льки</b> = «quanto», <b>ко`штує</b> = «costa».</p><p>La risposta arriva in grivnie, la moneta ucraina: <b>сто гри`вень</b> «cento grivnie». Se il numero è troppo veloce, usa le tue richieste di salvataggio: <b>Пові`льніше</b>, <b>Ще раз</b>.</p>",
    examples: [
      {uk: "Скі`льки це ко`штує? — Сто гри`вень.", it: "Quanto costa? — Cento grivnie."},
      {uk: "Скі`льки ко`штує ка`ва?", it: "Quanto costa il caffè?"},
      {uk: "Скі`льки ко`штує чай?", it: "Quanto costa il tè?"},
      {uk: "Скі`льки ко`штує круаса`н?", it: "Quanto costa il cornetto?"},
      {uk: "Ка`ва з молоко`м — сто гри`вень.", it: "Il caffè con latte costa cento grivnie."}
    ]
  },
  notice: "",
  words: [
    {uk: "скі`льки", it: "quanto"},
    {uk: "ко`штує", it: "costa"},
    {uk: "сто", it: "cento"},
    {uk: "гри`вень", it: "grivnie (la moneta ucraina)"}
  ],
  practice: [
    {type: "say", situation: "Vuoi sapere quanto devi pagare.", options: ["Скі`льки це ко`штує?", "Що для вас?", "Де це?"], a: 0},
    {type: "listen", uk: "Сто гри`вень.", q: "Quanto devi pagare?", options: ["Dieci grivnie", "Cento grivnie", "Mille grivnie"], a: 1},
    {type: "gap", uk: "Скі`льки це ___?", it: "Quanto costa questo?", options: ["мо`жна", "є", "ко`штує"], a: 2},
    {type: "gap", uk: "___ ко`штує ка`ва?", it: "Quanto costa il caffè?", options: ["Де", "Що", "Скі`льки"], a: 2},
    {type: "listen", uk: "Ка`ва, круаса`н і ка`ва з молоко`м — сто гри`вень.", q: "Che cosa costa cento grivnie?", options: ["Solo il caffè con latte", "Tutto quello che hai preso", "Solo il cornetto"], a: 1},
    {type: "say", situation: "Natalka dice il prezzo troppo in fretta.", options: ["Пові`льніше, будь ла`ска.", "Сто гри`вень.", "Без цу`кру."], a: 0},
    {type: "build", it: "Mi scusi, quanto costa?", tokens: ["Ви`бачте,", "скі`льки", "це", "ко`штує?"]}
  ],
  write: ["скі`льки", "ко`штує"]
},

/* ===================== s18 ===================== */
{
  id: "s18", n: 18,
  chapter: "Il primo caffè",
  title: "Con la carta",
  situation: "Hai pochi contanti e preferisci pagare con la carta. Natalka prepara il terminale e poi ti dà lo scontrino.",
  letters: ["х"],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "Ка`рткою чи готі`вкою?", it: "Con la carta o in contanti?"},
    {who: "me", uk: "Мо`жна ка`рткою, будь ла`ска?", it: "Posso pagare con la carta, per favore?"},
    {who: "Ната`лка", sex: "f", uk: "Так, звича`йно. Хвили`нку… Ось, будь ла`ска.", it: "Sì, certo. Un momento… Ecco, prego."},
    {who: "me", uk: "Дя`кую.", it: "Grazie."},
    {who: "Ната`лка", sex: "f", uk: "Ось ваш чек.", it: "Ecco il suo scontrino."},
    {who: "me", uk: "Ду`же дя`кую!", it: "Grazie mille!"}
  ],
  build: [
    {uk: "Ка`рткою.", it: "Con la carta.", add: "Ка`рткою", note: "«con la carta»"},
    {uk: "Мо`жна ка`рткою?", it: "Posso pagare con la carta?", add: "Мо`жна", note: "la richiesta cortese, già nota."},
    {uk: "Мо`жна ка`рткою, будь ла`ска?", it: "Posso pagare con la carta, per favore?", add: "будь ла`ска", note: "«per favore», già noto."}
  ],
  focus: {
    title: "Come paghi: «ка`рткою» o «готі`вкою»",
    html: "<p>Per dire come paghi: <b>ка`рткою</b> «con la carta», <b>готі`вкою</b> «in contanti». Basta metterli nella richiesta che già conosci: <b>Мо`жна ка`рткою?</b>.</p><p>Mentre prepara il terminale, la barista dice <b>Хвили`нку</b> «un momento».</p>",
    examples: [
      {uk: "Мо`жна ка`рткою? — Так, звича`йно.", it: "Posso pagare con la carta? — Sì, certo."},
      {uk: "Мо`жна готі`вкою?", it: "Posso pagare in contanti?"},
      {uk: "Ка`рткою чи готі`вкою? — Ка`рткою.", it: "Con la carta o in contanti? — Con la carta."},
      {uk: "Хвили`нку… Ось, будь ла`ска.", it: "Un momento… Ecco, prego."},
      {uk: "Ось ваш чек.", it: "Ecco il suo scontrino."}
    ]
  },
  notice: "",
  words: [
    {uk: "ка`рткою", it: "con la carta"},
    {uk: "готі`вкою", it: "in contanti"},
    {uk: "хвили`нку", it: "un momento"},
    {uk: "чек", it: "scontrino"}
  ],
  practice: [
    {type: "listen", uk: "Ка`рткою чи готі`вкою?", q: "Che cosa ti chiede Natalka?", options: ["Se vuoi lo scontrino", "Come paghi", "Quanto costa"], a: 1},
    {type: "say", situation: "Vuoi pagare con la carta.", options: ["Мо`жна готі`вкою?", "Ось ваш чек.", "Мо`жна ка`рткою?"], a: 2},
    {type: "gap", uk: "Мо`жна ___, будь ла`ска?", it: "Posso pagare in contanti, per favore?", options: ["готі`вкою", "ка`рткою", "хвили`нку"], a: 0},
    {type: "listen", uk: "Хвили`нку…", q: "Che cosa vuol dire Natalka?", options: ["Ecco a lei", "Un momento", "Grazie"], a: 1},
    {type: "gap", uk: "Ось ваш ___.", it: "Ecco il suo scontrino.", options: ["ключ", "па`спорт", "чек"], a: 2},
    {type: "say", situation: "Natalka ti porge lo scontrino.", options: ["Ду`же дя`кую!", "Будь ла`ска.", "Хвили`нку."], a: 0},
    {type: "build", it: "Posso pagare con la carta, per favore?", tokens: ["Мо`жна", "ка`рткою,", "будь", "ла`ска?"]}
  ],
  write: ["ка`рткою", "хвили`нку"]
},

/* ===================== s19 ===================== */
{
  id: "s19", n: 19,
  chapter: "Il primo caffè",
  title: "Oggi un tè",
  situation: "La mattina dopo torni nello stesso bar. Natalka ti riconosce subito e pensa di sapere già che cosa prendi.",
  letters: ["ч"],
  lines: [
    {who: "Ната`лка", sex: "f", uk: "До`брий ра`нок! Зно`ву ка`ву з молоко`м?", it: "Buongiorno! Di nuovo un caffè con latte?"},
    {who: "me", uk: "До`брий ра`нок! Ні, сього`дні чай. Мо`жна зеле`ний чай?", it: "Buongiorno! No, oggi un tè. Posso avere un tè verde?"},
    {who: "Ната`лка", sex: "f", uk: "Звича`йно. Вели`кий чи мале`нький?", it: "Certo. Grande o piccolo?"},
    {who: "me", uk: "Вели`кий, будь ла`ска.", it: "Grande, per favore."},
    {who: "Ната`лка", sex: "f", uk: "Вели`кий зеле`ний чай. Хвили`нку…", it: "Un tè verde grande. Un momento…"},
    {who: "me", uk: "Дя`кую!", it: "Grazie!"}
  ],
  build: [
    {uk: "Чай.", it: "Un tè.", add: "Чай", note: "«tè», già noto."},
    {uk: "Зеле`ний чай.", it: "Un tè verde.", add: "Зеле`ний", note: "«verde»"},
    {uk: "Мо`жна зеле`ний чай?", it: "Posso avere un tè verde?", add: "Мо`жна", note: "la richiesta cortese, già nota."},
    {uk: "Мо`жна вели`кий зеле`ний чай?", it: "Posso avere un tè verde grande?", add: "вели`кий", note: "«grande»: con чай si dice вели`кий."}
  ],
  focus: {
    title: "Cambiare il solito: «Ні, сього`дні…»",
    html: "<p>Chi ti conosce ti propone il solito: <b>Зно`ву ка`ву?</b> «Di nuovo un caffè?». Per cambiare: <b>Ні, сього`дні чай</b> «No, oggi un tè».</p><p><b>Сього`дні</b> = «oggi», <b>зно`ву</b> = «di nuovo».</p>",
    examples: [
      {uk: "Зно`ву ка`ву? — Ні, сього`дні чай.", it: "Di nuovo un caffè? — No, oggi un tè."},
      {uk: "Так, зно`ву ка`ву з молоко`м.", it: "Sì, di nuovo un caffè con latte."},
      {uk: "Сього`дні зеле`ний чай, будь ла`ска.", it: "Oggi un tè verde, per favore."},
      {uk: "Мо`жна мале`нький чай?", it: "Posso avere un tè piccolo?"},
      {uk: "Сього`дні без цу`кру.", it: "Oggi senza zucchero."}
    ]
  },
  notice: "<p>Hai detto <b>вели`ку ка`ву</b> ma <b>вели`кий чай</b>, <b>мале`ньку ка`ву</b> ma <b>мале`нький чай</b>. L'aggettivo cambia la fine insieme alla parola che accompagna. Per ora ascolta e ripeti le coppie intere.</p>",
  words: [
    {uk: "зеле`ний", it: "verde"},
    {uk: "сього`дні", it: "oggi"},
    {uk: "зно`ву", it: "di nuovo"},
    {uk: "вели`кий", it: "grande (con чай)"},
    {uk: "мале`нький", it: "piccolo (con чай)"}
  ],
  practice: [
    {type: "listen", uk: "Зно`ву ка`ву з молоко`м?", q: "Che cosa ti chiede Natalka?", options: ["Se vuoi di nuovo il caffè con latte", "Se vuoi un tè verde", "Se paghi con la carta"], a: 0},
    {type: "say", situation: "Oggi non vuoi il caffè, ma un tè.", options: ["Так, зно`ву ка`ву.", "Ні, сього`дні чай.", "Ка`ву з молоко`м."], a: 1},
    {type: "gap", uk: "Мо`жна ___ чай?", it: "Posso avere un tè verde?", options: ["вели`ку", "мале`ньку", "зеле`ний"], a: 2},
    {type: "gap", uk: "Мо`жна ___ чай?", it: "Posso avere un tè grande?", options: ["вели`ку", "вели`кий", "мо`жна"], a: 1},
    {type: "listen", uk: "Вели`кий чи мале`нький?", q: "Che cosa vuole sapere Natalka?", options: ["Se il tè è verde", "Se il tè è con zucchero", "Se il tè è grande o piccolo"], a: 2},
    {type: "say", situation: "Un altro giorno vuoi un caffè piccolo.", options: ["Мале`ньку ка`ву, будь ла`ска.", "Вели`кий чай, будь ла`ска.", "Мале`нький чай, будь ла`ска."], a: 0},
    {type: "build", it: "Posso avere un tè verde grande?", tokens: ["Мо`жна", "вели`кий", "зеле`ний", "чай?"]}
  ],
  write: ["чай", "зеле`ний"]
},

/* ===================== s20 ===================== */
{
  id: "s20", n: 20,
  chapter: "Il primo caffè",
  title: "A domani!",
  situation: "Hai finito il tè. Saluti Natalka; fuori, sui gradini d'ingresso del bar, ti aspetta Taras.",
  letters: ["ґ"],
  lines: [
    {who: "me", uk: "Дя`кую, Ната`лко! До за`втра!", it: "Grazie, Natalka! A domani!"},
    {who: "Ната`лка", sex: "f", uk: "До поба`чення! Га`рного дня!", it: "Arrivederci! Buona giornata!"},
    {who: "Тара`с", sex: "m", uk: "Ма`рко! Я тут, на ґа`нку.", it: "Marco! Sono qui, sui gradini."},
    {who: "me", uk: "Приві`т! Як спра`ви?", it: "Ciao! Come va?"},
    {who: "Тара`с", sex: "m", uk: "До`бре. Дава`й, маши`на там.", it: "Bene. Dai, la macchina è là."}
  ],
  build: [
    {uk: "До за`втра!", it: "A domani!", add: "До за`втра!", note: "«a domani»"},
    {uk: "Дя`кую! До за`втра!", it: "Grazie! A domani!", add: "Дя`кую!", note: "il grazie, già noto."},
    {uk: "Дя`кую, Ната`лко! До за`втра!", it: "Grazie, Natalka! A domani!", add: "Ната`лко", note: "chiamando Natalka si dice Ната`лко."}
  ],
  focus: {
    title: "Congedarsi",
    html: "<p>Quando te ne vai: <b>Бува`й!</b> con gli amici, <b>До поба`чення!</b> in modo cortese, <b>До за`втра!</b> «a domani» se vi rivedete. Chi resta spesso aggiunge <b>Га`рного дня!</b> «buona giornata».</p><p>Quando chiami Natalka si dice <b>Ната`лко</b>: per ora prendilo come un blocco.</p>",
    examples: [
      {uk: "До поба`чення! — До поба`чення!", it: "Arrivederci! — Arrivederci!"},
      {uk: "Дя`кую! До за`втра!", it: "Grazie! A domani!"},
      {uk: "Га`рного дня! — Дя`кую!", it: "Buona giornata! — Grazie!"},
      {uk: "Бува`й! До за`втра!", it: "Ciao! A domani!"},
      {uk: "Тара`с тут, на ґа`нку.", it: "Taras è qui, sui gradini."}
    ]
  },
  notice: "",
  words: [
    {uk: "до за`втра", it: "a domani"},
    {uk: "до поба`чення", it: "arrivederci"},
    {uk: "га`рного дня", it: "buona giornata"},
    {uk: "ґа`нок", it: "gradini d'ingresso (на ґа`нку: sui gradini)"}
  ],
  practice: [
    {type: "say", situation: "Esci dal bar e saluti Natalka: domani torni.", options: ["До за`втра!", "До`брий ра`нок!", "Приві`т!"], a: 0},
    {type: "listen", uk: "Га`рного дня!", q: "Che cosa ti augura Natalka?", options: ["Buonanotte", "Buona giornata", "Buon viaggio"], a: 1},
    {type: "gap", uk: "Дя`кую, ___! До за`втра!", it: "Grazie, Natalka! A domani!", options: ["Ната`лка", "Ната`лку", "Ната`лко"], a: 2},
    {type: "say", situation: "Saluti in modo cortese una persona che non conosci bene.", options: ["Бува`й!", "До поба`чення!", "Приві`т!"], a: 1},
    {type: "listen", uk: "Я тут, на ґа`нку.", q: "Dov'è Taras?", options: ["In macchina", "Al bancone", "Sui gradini d'ingresso"], a: 2},
    {type: "gap", uk: "До ___!", it: "A domani!", options: ["за`втра", "поба`чення", "ра`нок"], a: 0},
    {type: "build", it: "Grazie, Natalka! A domani!", tokens: ["Дя`кую,", "Ната`лко!", "До", "за`втра!"]}
  ],
  write: ["ґа`нок", "за`втра"]
},

/* ===================== s21 ===================== */
{
  id: "s21", n: 21,
  chapter: "La spesa e la metro",
  title: "Dov'è il pane?",
  situation: "Pomeriggio. Nel supermercato vicino all'albergo cerchi qualcosa per la camera. Fermi una commessa.",
  letters: [],
  lines: [
    {who: "me", uk: "Ви`бачте, де тут хліб?", it: "Mi scusi, dov'è il pane qui?"},
    {who: "Працівни`ця", sex: "f", uk: "Хліб? Там, лі`воруч.", it: "Il pane? Là, a sinistra."},
    {who: "me", uk: "Дя`кую. А молоко`?", it: "Grazie. E il latte?"},
    {who: "Працівни`ця", sex: "f", uk: "Молоко` пра`воруч. Сир теж там, бі`ля молока`.", it: "Il latte è a destra. Anche il formaggio è là, vicino al latte."},
    {who: "me", uk: "А вода` тут є?", it: "E l'acqua qui c'è?"},
    {who: "Працівни`ця", sex: "f", uk: "Так, є. Ось, тут.", it: "Sì, c'è. Eccola, qui."},
    {who: "me", uk: "Ду`же дя`кую!", it: "Grazie mille!"}
  ],
  build: [
    {uk: "Хліб?", it: "Il pane?", add: "Хліб", note: "«pane»"},
    {uk: "Де хліб?", it: "Dov'è il pane?", add: "Де", note: "«dove», già noto."},
    {uk: "Де тут хліб?", it: "Dov'è il pane qui?", add: "тут", note: "«qui»: in questo negozio."},
    {uk: "Ви`бачте, де тут хліб?", it: "Mi scusi, dov'è il pane qui?", add: "Ви`бачте", note: "per fermare la commessa, già noto."}
  ],
  focus: {
    title: "«Де тут…?»",
    html: "<p><b>Де тут хліб?</b> = «dov'è il pane, qui?». Con <b>тут</b> chiedi di un posto preciso: questo negozio, questa strada.</p><p>Nelle risposte senti spesso <b>бі`ля</b> «vicino a»: <b>бі`ля молока`</b> «vicino al latte». Dopo <b>бі`ля</b> la parola cambia la fine (<b>молоко` → молока`</b>): per ora riconoscila come blocco.</p>",
    examples: [
      {uk: "Де тут хліб? — Там, лі`воруч.", it: "Dov'è il pane? — Là, a sinistra."},
      {uk: "Де тут сир?", it: "Dov'è il formaggio?"},
      {uk: "Де тут туале`т?", it: "Dov'è il bagno qui?"},
      {uk: "Сир бі`ля молока`.", it: "Il formaggio è vicino al latte."},
      {uk: "Вода` тут, пра`воруч.", it: "L'acqua è qui, a destra."}
    ]
  },
  notice: "",
  words: [
    {uk: "хліб", it: "pane"},
    {uk: "вода`", it: "acqua"},
    {uk: "молоко`", it: "latte"},
    {uk: "сир", it: "formaggio"},
    {uk: "бі`ля", it: "vicino a"}
  ],
  practice: [
    {type: "say", situation: "Cerchi il pane nel supermercato. Lo chiedi a una commessa.", options: ["Ви`бачте, де тут хліб?", "Ось хліб.", "Хліб тут є."], a: 0},
    {type: "listen", uk: "Хліб? Там, лі`воруч.", q: "Dov'è il pane?", options: ["A destra", "A sinistra", "Qui"], a: 1},
    {type: "gap", uk: "Сир ___ молока`.", it: "Il formaggio è vicino al latte.", options: ["з", "без", "бі`ля"], a: 2},
    {type: "listen", uk: "Молоко` пра`воруч.", q: "Che cosa c'è a destra?", options: ["Il latte", "L'acqua", "Il pane"], a: 0},
    {type: "gap", uk: "Де ___ вода`?", it: "Dov'è l'acqua qui?", options: ["ось", "є", "тут"], a: 2},
    {type: "say", situation: "Vuoi sapere se qui vendono l'acqua.", options: ["Ось вода`.", "А вода` тут є?", "Вода` бі`ля молока`."], a: 1},
    {type: "build", it: "Mi scusi, dov'è il pane qui?", tokens: ["Ви`бачте,", "де", "тут", "хліб?"]}
  ],
  write: ["хліб", "сир"]
},

/* ===================== s22 ===================== */
{
  id: "s22", n: 22,
  chapter: "La spesa e la metro",
  title: "Voglio…",
  situation: "Taras ti raggiunge al supermercato con un carrello e ti chiede che cosa vuoi comprare.",
  letters: [],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Приві`т! Що ти хо`чеш?", it: "Ciao! Che cosa vuoi?"},
    {who: "me", uk: "Я хо`чу во`ду, хліб і сир.", it: "Voglio acqua, pane e formaggio."},
    {who: "Тара`с", sex: "m", uk: "Ще щось? Сік? Я`блука?", it: "Altro? Un succo? Delle mele?"},
    {who: "me", uk: "Так, я`блука. А ти? Що ти хо`чеш?", it: "Sì, delle mele. E tu? Che cosa vuoi?"},
    {who: "Тара`с", sex: "m", uk: "Я хо`чу сік.", it: "Io voglio un succo."},
    {who: "me", uk: "Сік тут, пра`воруч.", it: "Il succo è qui, a destra."}
  ],
  build: [
    {uk: "Во`ду.", it: "Acqua.", add: "Во`ду", note: "«acqua», quando la chiedi o la vuoi."},
    {uk: "Я хо`чу во`ду.", it: "Voglio acqua.", add: "хо`чу", note: "«voglio»"},
    {uk: "Я хо`чу во`ду і хліб.", it: "Voglio acqua e pane.", add: "і хліб", note: "«e pane»"},
    {uk: "Я хо`чу во`ду, хліб і сир.", it: "Voglio acqua, pane e formaggio.", add: "сир", note: "«formaggio», già noto."}
  ],
  focus: {
    title: "«Хо`чу» e «хо`чеш»",
    html: "<p>Il primo verbo con due persone: <b>я хо`чу</b> «io voglio», <b>ти хо`чеш</b> «tu vuoi». La domanda di Taras: <b>Що ти хо`чеш?</b> «Che cosa vuoi?».</p><p>Dopo <b>хо`чу</b> la cosa cambia come quando la chiedi: <b>Я хо`чу ка`ву</b>, <b>Я хо`чу во`ду</b>.</p>",
    examples: [
      {uk: "Що ти хо`чеш? — Я хо`чу сік.", it: "Che cosa vuoi? — Voglio un succo."},
      {uk: "Я хо`чу ка`ву з молоко`м.", it: "Voglio un caffè con latte."},
      {uk: "Ти хо`чеш чай?", it: "Vuoi un tè?"},
      {uk: "Я хо`чу я`блука.", it: "Voglio delle mele."},
      {uk: "Ти хо`чеш во`ду? — Так, дя`кую.", it: "Vuoi dell'acqua? — Sì, grazie."}
    ]
  },
  notice: "<p><b>Вода`</b> diventa <b>во`ду</b>: come <b>ка`ва → ка`ву</b>, ma qui si sposta anche l'accento, dalla fine all'inizio. Ascolta bene: <b>Я хо`чу во`ду</b>.</p>",
  words: [
    {uk: "хо`чу", it: "voglio"},
    {uk: "хо`чеш", it: "vuoi (tu)"},
    {uk: "во`ду", it: "acqua (quando la chiedi o la vuoi)"},
    {uk: "сік", it: "succo"},
    {uk: "я`блука", it: "mele"}
  ],
  practice: [
    {type: "listen", uk: "Що ти хо`чеш?", q: "Che cosa ti chiede Taras?", options: ["Dove vai", "Che cosa vuoi", "Quanto costa"], a: 1},
    {type: "say", situation: "Vuoi dire a Taras che vuoi dell'acqua.", options: ["Я хо`чу во`ду.", "Я хо`чу вода`.", "Ти хо`чеш во`ду?"], a: 0},
    {type: "gap", uk: "Я ___ во`ду і хліб.", it: "Voglio acqua e pane.", options: ["хо`чеш", "є", "хо`чу"], a: 2},
    {type: "gap", uk: "Ти ___ сік?", it: "Vuoi un succo?", options: ["хо`чеш", "хо`чу", "мо`жна"], a: 0},
    {type: "listen", uk: "Я хо`чу сік.", q: "Che cosa vuole Taras?", options: ["Delle mele", "Un succo", "Del formaggio"], a: 1},
    {type: "say", situation: "Hai detto che cosa vuoi. Ora lo chiedi a Taras.", options: ["Я хо`чу сир.", "Сік тут.", "А ти? Що ти хо`чеш?"], a: 2},
    {type: "build", it: "Voglio acqua, pane e formaggio.", tokens: ["Я", "хо`чу", "во`ду,", "хліб", "і", "сир."]}
  ],
  write: ["хо`чу", "сік"]
},

/* ===================== s23 ===================== */
{
  id: "s23", n: 23,
  chapter: "La spesa e la metro",
  title: "Quanto costa questo?",
  situation: "Il carrello si riempie. Taras mette le mele nel sacchetto, tu controlli i prezzi; un'etichetta manca e chiedi alla commessa.",
  letters: [],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Я`блука? Два?", it: "Le mele? Due?"},
    {who: "me", uk: "Ні, чоти`ри.", it: "No, quattro."},
    {who: "Тара`с", sex: "m", uk: "Оди`н, два, три, чоти`ри. До`бре.", it: "Una, due, tre, quattro. Ecco."},
    {who: "me", uk: "Ви`бачте, скі`льки ко`штує цей сир?", it: "Mi scusi, quanto costa questo formaggio?"},
    {who: "Працівни`ця", sex: "f", uk: "Цей? Сто п'ять гри`вень.", it: "Questo? Centocinque grivnie."},
    {who: "me", uk: "Сто п'ять? Дя`кую.", it: "Centocinque? Grazie."}
  ],
  build: [
    {uk: "Скі`льки ко`штує?", it: "Quanto costa?", add: "Скі`льки ко`штує", note: "già noto."},
    {uk: "Скі`льки ко`штує сир?", it: "Quanto costa il formaggio?", add: "сир", note: "la cosa di cui chiedi il prezzo."},
    {uk: "Скі`льки ко`штує цей сир?", it: "Quanto costa questo formaggio?", add: "цей", note: "«questo», indicando."}
  ],
  focus: {
    title: "Da uno a cinque, e «цей»",
    html: "<p>I primi numeri: <b>оди`н, два, три, чоти`ри, п'ять</b>. Con le cose: <b>оди`н хліб</b>, <b>два я`блука</b>, <b>чоти`ри я`блука</b>. Nei prezzi: <b>сто п'ять гри`вень</b>.</p><p>Per indicare una cosa precisa usa <b>цей</b> «questo»: <b>цей сир</b> «questo formaggio».</p>",
    examples: [
      {uk: "Скі`льки ко`штує цей сир?", it: "Quanto costa questo formaggio?"},
      {uk: "Цей сир — сто гри`вень.", it: "Questo formaggio costa cento grivnie."},
      {uk: "Два я`блука, будь ла`ска.", it: "Due mele, per favore."},
      {uk: "Оди`н хліб і три я`блука.", it: "Un pane e tre mele."},
      {uk: "Скі`льки ко`штує цей сік?", it: "Quanto costa questo succo?"}
    ]
  },
  notice: "",
  words: [
    {uk: "цей", it: "questo (indicando)"},
    {uk: "оди`н", it: "uno"},
    {uk: "два", it: "due"},
    {uk: "три", it: "tre"},
    {uk: "чоти`ри", it: "quattro"},
    {uk: "п'ять", it: "cinque"}
  ],
  practice: [
    {type: "say", situation: "Indichi un formaggio sullo scaffale e chiedi il prezzo.", options: ["Скі`льки ко`штує цей сир?", "Де тут сир?", "Я хо`чу сир."], a: 0},
    {type: "listen", uk: "Сто п'ять гри`вень.", q: "Quanto costa il formaggio?", options: ["Cento grivnie", "Centocinque grivnie", "Centoquattro grivnie"], a: 1},
    {type: "gap", uk: "Скі`льки ко`штує ___ сік?", it: "Quanto costa questo succo?", options: ["це", "де", "цей"], a: 2},
    {type: "listen", uk: "Оди`н, два, три, чоти`ри.", q: "Quante mele mette Taras nel sacchetto?", options: ["Quattro", "Tre", "Cinque"], a: 0},
    {type: "gap", uk: "___ я`блука, будь ла`ска.", it: "Due mele, per favore.", options: ["Оди`н", "Два", "П'ять"], a: 1},
    {type: "say", situation: "Taras chiede «Я`блука? Два?». Ne vuoi tre.", options: ["Так, два.", "Чоти`ри, будь ла`ска.", "Ні, три."], a: 2},
    {type: "build", it: "Quanto costa questo formaggio?", tokens: ["Скі`льки", "ко`штує", "цей", "сир?"]}
  ],
  write: ["цей", "два"]
},

/* ===================== s24 ===================== */
{
  id: "s24", n: 24,
  chapter: "La spesa e la metro",
  title: "Il latte non c'è",
  situation: "Ti manca solo il latte, ma lo scaffale vicino al formaggio è vuoto. Chiedi alla commessa.",
  letters: [],
  lines: [
    {who: "me", uk: "Ви`бачте, у вас є молоко`?", it: "Mi scusi, avete del latte?"},
    {who: "Працівни`ця", sex: "f", uk: "На жаль, молока` нема`є.", it: "Purtroppo il latte non c'è."},
    {who: "me", uk: "Нема`є?", it: "Non c'è?"},
    {who: "Працівни`ця", sex: "f", uk: "Нема`є. Молоко` — за`втра ра`нком.", it: "No. Il latte arriva domani mattina."},
    {who: "me", uk: "Розумі`ю. А сік у вас є?", it: "Capisco. E il succo ce l'avete?"},
    {who: "Працівни`ця", sex: "f", uk: "Так, є. Там, бі`ля води`.", it: "Sì. È là, vicino all'acqua."},
    {who: "me", uk: "Дя`кую!", it: "Grazie!"}
  ],
  build: [
    {uk: "Молоко` є?", it: "C'è il latte?", add: "Молоко` є", note: "«c'è il latte?», con parole già note."},
    {uk: "У вас є молоко`?", it: "Avete del latte?", add: "У вас", note: "«presso di voi»: avete…?"},
    {uk: "Ви`бачте, у вас є молоко`?", it: "Mi scusi, avete del latte?", add: "Ви`бачте", note: "per fermare la commessa, già noto."}
  ],
  focus: {
    title: "«У вас є…?» e «нема`є»",
    html: "<p>Per chiedere se un negozio ha una cosa: <b>У вас є…?</b> «avete…?», costruito come <b>у ме`не</b> «ho».</p><p>La risposta negativa: <b>нема`є</b> «non c'è», spesso con <b>на жаль</b> «purtroppo»: <b>На жаль, молока` нема`є</b>. Dopo <b>нема`є</b> si dice <b>молока`</b>, non <b>молоко`</b>.</p>",
    examples: [
      {uk: "У вас є сир? — Так, є.", it: "Avete del formaggio? — Sì."},
      {uk: "У вас є хліб? — На жаль, нема`є.", it: "Avete del pane? — Purtroppo no."},
      {uk: "У вас є молоко`? — Нема`є.", it: "Avete del latte? — Non c'è."},
      {uk: "Сік є, а молока` нема`є.", it: "Il succo c'è, il latte no."},
      {uk: "На жаль, тут нема`є Wi-Fi.", it: "Purtroppo qui non c'è il Wi-Fi."}
    ]
  },
  notice: "<p><b>з Іта`лії</b>, <b>без цу`кру</b>, <b>бі`ля молока`</b>, <b>бі`ля води`</b>, <b>молока` нема`є</b>: dopo <b>з</b> (da), <b>без</b>, <b>бі`ля</b> e <b>нема`є</b> la parola cambia la fine. Spesso <b>-а</b> diventa <b>-и</b> o <b>-і</b>, e <b>-о</b> diventa <b>-а</b>. Per ora basta riconoscerlo.</p>",
  words: [
    {uk: "у вас є", it: "avete (lett. presso di voi c'è)"},
    {uk: "на жаль", it: "purtroppo"},
    {uk: "нема`є", it: "non c'è; non ci sono"}
  ],
  practice: [
    {type: "say", situation: "Vuoi sapere se nel negozio hanno il latte.", options: ["Ось молоко`.", "Ви`бачте, у вас є молоко`?", "Молоко` там, пра`воруч."], a: 1},
    {type: "listen", uk: "На жаль, молока` нема`є.", q: "Che cosa dice la commessa?", options: ["Che il latte è finito", "Che il latte è a destra", "Che il latte costa cento grivnie"], a: 0},
    {type: "gap", uk: "У вас ___ сік?", it: "Avete del succo?", options: ["де", "ось", "є"], a: 2},
    {type: "listen", uk: "Молоко` — за`втра ра`нком.", q: "Quando arriva il latte?", options: ["Oggi pomeriggio", "Domani mattina", "Stasera"], a: 1},
    {type: "gap", uk: "На ___, молока` нема`є.", it: "Purtroppo il latte non c'è.", options: ["жаль", "вас", "ла`ска"], a: 0},
    {type: "say", situation: "La commessa ti ha detto dov'è il succo. La ringrazi.", options: ["Нема`є.", "На жаль.", "Дя`кую!"], a: 2},
    {type: "build", it: "Mi scusi, avete del latte?", tokens: ["Ви`бачте,", "у", "вас", "є", "молоко`?"]}
  ],
  write: ["нема`є", "жаль"]
}

);
