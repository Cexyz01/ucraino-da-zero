/* Scene s37–s48: capitoli «Ristorante, farmacia, telefono» e «Parlare di sé».
   Vedi content/scenes-plan.md e content/BRIEF-SCENE.md. */
window.SCENES = window.SCENES || [];
SCENES.push(

/* ===================== s37 ===================== */
{
  id: "s37", n: 37,
  chapter: "Ristorante, farmacia, telefono",
  title: "Un tavolo per due",
  situation: "È sera. Olena ti porta in un ristorante di cucina ucraina in centro. Sulla porta vi accoglie il cameriere.",
  letters: [],
  lines: [
    {who: "Офіціа`нт", sex: "m", uk: "До`брий ве`чір!", it: "Buonasera!"},
    {who: "me", uk: "До`брий ве`чір! Сто`лик на двох, будь ла`ска.", it: "Buonasera! Un tavolo per due, per favore."},
    {who: "Офіціа`нт", sex: "m", uk: "Так, звича`йно. Ось тут, лі`воруч.", it: "Sì, certo. Ecco, qui a sinistra."},
    {who: "Оле`на", sex: "f", uk: "Мені` тут подо`бається.", it: "Qui mi piace."},
    {who: "me", uk: "Мо`жна меню`, будь ла`ска?", it: "Possiamo avere il menù, per favore?"},
    {who: "Офіціа`нт", sex: "m", uk: "Ось меню`. Хвили`нку!", it: "Ecco il menù. Torno tra un momento!"},
    {who: "Оле`на", sex: "f", uk: "Дя`кую!", it: "Grazie!"}
  ],
  build: [
    {uk: "Сто`лик.", it: "Un tavolo.", add: "Сто`лик", note: "«tavolo» al ristorante o al bar."},
    {uk: "Сто`лик на двох.", it: "Un tavolo per due.", add: "на двох", note: "«per due»: blocco fisso."},
    {uk: "Сто`лик на двох, будь ла`ска.", it: "Un tavolo per due, per favore.", add: "будь ла`ска", note: "il «per favore», già noto."},
    {uk: "До`брий ве`чір! Сто`лик на двох, будь ла`ска.", it: "Buonasera! Un tavolo per due, per favore.", add: "До`брий ве`чір!", note: "prima si saluta, come in albergo."}
  ],
  focus: {
    title: "Un tavolo e il menù",
    html: "<p>Entrando basta dire <b>Сто`лик на двох, будь ла`ска</b> «un tavolo per due, per favore». Il cameriere (<b>офіціа`нт</b>) vi accompagna al tavolo.</p><p>Per il menù usi la formula di sempre: <b>Мо`жна меню`?</b>. <b>Меню`</b> non cambia mai forma.</p>",
    examples: [
      {uk: "Сто`лик на двох, будь ла`ска.", it: "Un tavolo per due, per favore."},
      {uk: "Мо`жна меню`?", it: "Possiamo avere il menù?"},
      {uk: "Ви`бачте, мо`жна меню`, будь ла`ска?", it: "Mi scusi, possiamo avere il menù, per favore?"},
      {uk: "Мо`жна тут?", it: "Possiamo sederci qui?"},
      {uk: "Ось меню`. — Дя`кую.", it: "Ecco il menù. — Grazie."}
    ]
  },
  notice: "",
  words: [
    {uk: "сто`лик", it: "tavolo (al ristorante, al bar)"},
    {uk: "на двох", it: "per due"},
    {uk: "меню`", it: "menù"},
    {uk: "офіціа`нт", it: "cameriere"}
  ],
  practice: [
    {type: "say", situation: "Entri nel ristorante con Olena. Che cosa dici al cameriere?", options: ["Сто`лик на двох, будь ла`ска.", "Мо`жна ка`рткою?", "Де туале`т?"], a: 0},
    {type: "listen", uk: "Ось тут, лі`воруч.", q: "Dove vi fa sedere il cameriere?", options: ["Là, a destra", "Qui, a sinistra", "Fuori, sui gradini"], a: 1},
    {type: "gap", uk: "Сто`лик на ___, будь ла`ска.", it: "Un tavolo per due, per favore.", options: ["два", "п'ять", "двох"], a: 2},
    {type: "say", situation: "Siete seduti. Vuoi il menù.", options: ["Ось меню`.", "Мо`жна меню`, будь ла`ска?", "Це меню`."], a: 1},
    {type: "listen", uk: "Ось меню`. Хвили`нку!", q: "Che cosa fa il cameriere?", options: ["Vi dà il menù e torna tra poco", "Vi porta il conto", "Vi chiede di aspettare fuori"], a: 0},
    {type: "gap", uk: "До`брий ___! Сто`лик на двох, будь ла`ска.", it: "Buonasera! Un tavolo per due, per favore.", options: ["ра`нок", "день", "ве`чір"], a: 2},
    {type: "listen", uk: "Мені` тут подо`бається.", q: "Che cosa dice Olena del ristorante?", options: ["Che è troppo caro", "Che le piace", "Che è lontano"], a: 1},
    {type: "build", it: "Buonasera! Un tavolo per due, per favore.", tokens: ["До`брий", "ве`чір!", "Сто`лик", "на", "двох,", "будь", "ла`ска."]}
  ],
  write: ["меню`", "сто`лик"]
},

/* ===================== s38 ===================== */
{
  id: "s38", n: 38,
  chapter: "Ristorante, farmacia, telefono",
  title: "Prendo il borsch",
  situation: "Il cameriere torna con il blocchetto in mano. Olena ha già deciso; tu vuoi provare il borsch.",
  letters: [],
  lines: [
    {who: "Офіціа`нт", sex: "m", uk: "Що бу`дете?", it: "Che cosa prendete?"},
    {who: "Оле`на", sex: "f", uk: "Я бу`ду варе`ники.", it: "Io prendo i varenyky."},
    {who: "me", uk: "Я бу`ду борщ і хліб, будь ла`ска.", it: "Io prendo il borsch e il pane, per favore."},
    {who: "Офіціа`нт", sex: "m", uk: "До`бре. Ще щось? Сала`т?", it: "Bene. Altro? Un'insalata?"},
    {who: "me", uk: "Ні, дя`кую.", it: "No, grazie."},
    {who: "Офіціа`нт", sex: "m", uk: "Ось ваш борщ. Смачно`го!", it: "Ecco il suo borsch. Buon appetito!"},
    {who: "me", uk: "Дя`кую!", it: "Grazie!"}
  ],
  build: [
    {uk: "Борщ.", it: "Il borsch.", add: "Борщ", note: "la zuppa rossa di barbabietole."},
    {uk: "Я бу`ду борщ.", it: "Prendo il borsch.", add: "Я бу`ду", note: "«io prendo» (lett. «io sarò, avrò»)."},
    {uk: "Я бу`ду борщ і хліб.", it: "Prendo il borsch e il pane.", add: "і хліб", note: "«e il pane», già noto."},
    {uk: "Я бу`ду борщ і хліб, будь ла`ска.", it: "Prendo il borsch e il pane, per favore.", add: "будь ла`ска", note: "il «per favore»."}
  ],
  focus: {
    title: "«Я бу`ду…»: ordinare",
    html: "<p>Al ristorante si ordina con <b>Я бу`ду</b> + il piatto: <b>Я бу`ду борщ</b> «prendo il borsch». Alla lettera <b>бу`ду</b> vuol dire «sarò, avrò», ma qui è il modo più naturale per ordinare.</p><p>Il cameriere chiede <b>Що бу`дете?</b> «che cosa prendete?». Quando porta i piatti dice <b>Смачно`го!</b> «buon appetito!», e tu rispondi <b>Дя`кую!</b>.</p>",
    examples: [
      {uk: "Я бу`ду борщ.", it: "Prendo il borsch."},
      {uk: "Що бу`дете? — Я бу`ду варе`ники.", it: "Che cosa prende? — Prendo i varenyky."},
      {uk: "Я бу`ду сала`т і во`ду.", it: "Prendo un'insalata e dell'acqua."},
      {uk: "Я бу`ду чай, будь ла`ска.", it: "Prendo un tè, per favore."},
      {uk: "Смачно`го! — Дя`кую!", it: "Buon appetito! — Grazie!"}
    ]
  },
  notice: "",
  words: [
    {uk: "бу`ду", it: "prendo (al ristorante; lett. «sarò, avrò»)"},
    {uk: "бу`дете", it: "prende (Lei); prendete"},
    {uk: "борщ", it: "borsch (zuppa di barbabietole)"},
    {uk: "варе`ники", it: "varenyky (ravioli ucraini)"},
    {uk: "сала`т", it: "insalata"},
    {uk: "смачно`го!", it: "buon appetito!"}
  ],
  practice: [
    {type: "listen", uk: "Що бу`дете?", q: "Che cosa chiede il cameriere?", options: ["Quanti siete", "Che cosa prendete", "Se volete pagare"], a: 1},
    {type: "say", situation: "Vuoi ordinare il borsch.", options: ["Я бу`ду борщ.", "Ось борщ.", "Де борщ?"], a: 0},
    {type: "gap", uk: "Я ___ борщ і хліб.", it: "Prendo il borsch e il pane.", options: ["хо`чеш", "є", "бу`ду"], a: 2},
    {type: "listen", uk: "Ось ваш борщ. Смачно`го!", q: "Che cosa ti augura il cameriere?", options: ["Buona serata", "Buon appetito", "Buonanotte"], a: 1},
    {type: "say", situation: "Il cameriere chiede: «Ще щось? Сала`т?». Non vuoi altro.", options: ["Так, сала`т.", "Я бу`ду.", "Ні, дя`кую."], a: 2},
    {type: "listen", uk: "Я бу`ду варе`ники.", q: "Che cosa prende Olena?", options: ["I varenyky", "Il borsch", "Un'insalata"], a: 0},
    {type: "say", situation: "Il cameriere ti porta il piatto e dice «Смачно`го!». Che cosa rispondi?", options: ["Смачно`го!", "Дя`кую!", "Будь ла`ска."], a: 1},
    {type: "build", it: "Prendo il borsch e il pane, per favore.", tokens: ["Я", "бу`ду", "борщ", "і", "хліб,", "будь", "ла`ска."]}
  ],
  write: ["борщ", "бу`ду"]
},

/* ===================== s39 ===================== */
{
  id: "s39", n: 39,
  chapter: "Ristorante, farmacia, telefono",
  title: "Con patate o con carne?",
  situation: "Il borsch era ottimo e hai ancora fame: decidi di provare anche i varenyky, come Olena. Il cameriere vuole sapere con che ripieno.",
  letters: [],
  lines: [
    {who: "Офіціа`нт", sex: "m", uk: "Варе`ники з карто`плею чи з м'я`сом?", it: "Varenyky con patate o con carne?"},
    {who: "Оле`на", sex: "f", uk: "З м'я`сом, будь ла`ска.", it: "Con carne, per favore."},
    {who: "Офіціа`нт", sex: "m", uk: "А ви?", it: "E lei?"},
    {who: "me", uk: "Я бу`ду варе`ники з карто`плею.", it: "Io prendo i varenyky con patate."},
    {who: "Офіціа`нт", sex: "m", uk: "Зі смета`ною?", it: "Con la panna acida?"},
    {who: "me", uk: "Так, зі смета`ною, будь ла`ска.", it: "Sì, con la panna acida, per favore."}
  ],
  build: [
    {uk: "Варе`ники.", it: "I varenyky.", add: "Варе`ники", note: "già noti: ravioli ucraini."},
    {uk: "Варе`ники з карто`плею.", it: "Varenyky con patate.", add: "з карто`плею", note: "«con patate»"},
    {uk: "Я бу`ду варе`ники з карто`плею.", it: "Prendo i varenyky con patate.", add: "Я бу`ду", note: "«io prendo», come per il borsch."},
    {uk: "Я бу`ду варе`ники з карто`плею і зі смета`ною.", it: "Prendo i varenyky con patate e con la panna acida.", add: "і зі смета`ною", note: "«e con la panna acida»: qui «з» diventa «зі»."}
  ],
  focus: {
    title: "«З» + ingrediente, e la scelta con «чи»",
    html: "<p>Per dire con che cosa è fatto o servito un piatto usi <b>з</b> «con»: <b>з карто`плею</b> «con patate», <b>з м'я`сом</b> «con carne», <b>зі смета`ною</b> «con panna acida».</p><p>Per scegliere fra due cose c'è <b>чи</b> «o», come con il caffè grande o piccolo: <b>З карто`плею чи з м'я`сом?</b>. Rispondi ripetendo quello che vuoi.</p>",
    examples: [
      {uk: "З карто`плею чи з м'я`сом?", it: "Con patate o con carne?"},
      {uk: "З м'я`сом, будь ла`ска.", it: "Con carne, per favore."},
      {uk: "Борщ зі смета`ною.", it: "Borsch con panna acida."},
      {uk: "Чай з цу`кром чи без цу`кру?", it: "Il tè con zucchero o senza?"},
      {uk: "Ка`ву з молоко`м, будь ла`ска.", it: "Un caffè con latte, per favore."}
    ]
  },
  notice: "<p><b>з молоко`м</b>, <b>з цу`кром</b>, <b>з м'я`сом</b>, <b>з карто`плею</b>, <b>зі смета`ною</b>: quando «з» vuol dire «con», la parola che segue finisce in <b>-ом</b> o in <b>-ою</b> (per le parole in -а/-я). Davanti a certi gruppi di consonanti «з» diventa «зі». Per ora basta questo.</p>",
  words: [
    {uk: "з карто`плею", it: "con patate"},
    {uk: "з м'я`сом", it: "con carne"},
    {uk: "зі смета`ною", it: "con panna acida"},
    {uk: "м'я`со", it: "carne"}
  ],
  practice: [
    {type: "listen", uk: "Варе`ники з карто`плею чи з м'я`сом?", q: "Che cosa ti chiede il cameriere?", options: ["Se li vuoi con patate o con carne", "Se li vuoi grandi o piccoli", "Se vuoi pagare con la carta"], a: 0},
    {type: "say", situation: "Vuoi i varenyky con patate.", options: ["Я бу`ду м'я`со.", "Я бу`ду варе`ники з карто`плею.", "Варе`ники є?"], a: 1},
    {type: "gap", uk: "Так, ___ смета`ною, будь ла`ска.", it: "Sì, con la panna acida, per favore.", options: ["з", "без", "зі"], a: 2},
    {type: "gap", uk: "З карто`плею ___ з м'я`сом?", it: "Con patate o con carne?", options: ["чи", "і", "а"], a: 0},
    {type: "listen", uk: "З м'я`сом, будь ла`ска.", q: "Come prende i varenyky Olena?", options: ["Con patate", "Con panna acida", "Con carne"], a: 2},
    {type: "say", situation: "Il cameriere chiede: «Зі смета`ною?». Sì, la vuoi.", options: ["Ні, дя`кую.", "Так, зі смета`ною, будь ла`ска.", "З м'я`сом."], a: 1},
    {type: "build", it: "Prendo i varenyky con patate e con la panna acida.", tokens: ["Я", "бу`ду", "варе`ники", "з", "карто`плею", "і", "зі", "смета`ною."]}
  ],
  write: ["м'я`со"]
},

/* ===================== s40 ===================== */
{
  id: "s40", n: 40,
  chapter: "Ristorante, farmacia, telefono",
  title: "Il conto, per favore",
  situation: "La cena è finita. Il cameriere passa a sparecchiare e tu fai cenno che volete pagare.",
  letters: [],
  lines: [
    {who: "Офіціа`нт", sex: "m", uk: "Усе` до`бре?", it: "Tutto bene?"},
    {who: "me", uk: "Так, усе` було` ду`же до`бре!", it: "Sì, era tutto molto buono!"},
    {who: "Оле`на", sex: "f", uk: "Ду`же сма`чно!", it: "Buonissimo!"},
    {who: "me", uk: "Мо`жна раху`нок, будь ла`ска?", it: "Possiamo avere il conto, per favore?"},
    {who: "Офіціа`нт", sex: "m", uk: "Так, звича`йно. Ось ваш раху`нок.", it: "Sì, certo. Ecco il vostro conto."},
    {who: "me", uk: "Мо`жна ка`рткою?", it: "Si può pagare con la carta?"},
    {who: "Оле`на", sex: "f", uk: "А чайові` — готі`вкою.", it: "E la mancia in contanti."},
    {who: "me", uk: "До`бре. Ось сто гри`вень.", it: "Va bene. Ecco cento grivnie."}
  ],
  build: [
    {uk: "Раху`нок.", it: "Il conto.", add: "Раху`нок", note: "«conto» al ristorante o al bar."},
    {uk: "Раху`нок, будь ла`ска.", it: "Il conto, per favore.", add: "будь ла`ска", note: "il «per favore»."},
    {uk: "Мо`жна раху`нок, будь ла`ска?", it: "Possiamo avere il conto, per favore?", add: "Мо`жна", note: "la richiesta più cortese, come «Мо`жна меню`?»."}
  ],
  focus: {
    title: "Il conto e «Усе` до`бре?»",
    html: "<p>Per pagare: <b>Мо`жна раху`нок, будь ла`ска?</b>. Prima il cameriere chiede spesso <b>Усе` до`бре?</b> «tutto bene?».</p><p>La risposta più gentile: <b>Так, усе` було` ду`же до`бре!</b> «sì, era tutto molto buono». <b>Було`</b> vuol dire «era, è stato». La mancia si chiama <b>чайові`</b> (da <b>чай</b>: «per il tè»).</p>",
    examples: [
      {uk: "Мо`жна раху`нок, будь ла`ска?", it: "Possiamo avere il conto, per favore?"},
      {uk: "Усе` до`бре? — Так, ду`же до`бре.", it: "Tutto bene? — Sì, molto bene."},
      {uk: "Усе` було` ду`же до`бре!", it: "Era tutto molto buono!"},
      {uk: "Мо`жна ка`рткою? — Так, звича`йно.", it: "Si può con la carta? — Sì, certo."},
      {uk: "Ось чайові`. Дя`кую!", it: "Ecco la mancia. Grazie!"}
    ]
  },
  notice: "",
  words: [
    {uk: "раху`нок", it: "conto"},
    {uk: "усе`", it: "tutto"},
    {uk: "було`", it: "era, è stato"},
    {uk: "чайові`", it: "mancia"}
  ],
  practice: [
    {type: "say", situation: "Avete finito di mangiare. Chiedi il conto.", options: ["Мо`жна меню`?", "Сто`лик на двох.", "Мо`жна раху`нок, будь ла`ска?"], a: 2},
    {type: "listen", uk: "Усе` до`бре?", q: "Che cosa vuole sapere il cameriere?", options: ["Se è andato tutto bene", "Se volete il dolce", "Se pagate in contanti"], a: 0},
    {type: "gap", uk: "Мо`жна ___, будь ла`ска?", it: "Possiamo avere il conto, per favore?", options: ["меню`", "раху`нок", "сто`лик"], a: 1},
    {type: "say", situation: "Il cameriere chiede se è andato tutto bene. Era tutto ottimo.", options: ["Так, усе` було` ду`же до`бре!", "Ні, дя`кую.", "Я бу`ду борщ."], a: 0},
    {type: "gap", uk: "Усе` ___ ду`же до`бре!", it: "Era tutto molto buono!", options: ["бу`ду", "є", "було`"], a: 2},
    {type: "listen", uk: "А чайові` — готі`вкою.", q: "Che cosa suggerisce Olena?", options: ["Di pagare tutto in contanti", "Di lasciare la mancia in contanti", "Di non lasciare la mancia"], a: 1},
    {type: "say", situation: "Vuoi pagare il conto con la carta.", options: ["Ось чек.", "Мо`жна ка`рткою?", "Мо`жна готі`вкою?"], a: 1},
    {type: "build", it: "Possiamo avere il conto, per favore?", tokens: ["Мо`жна", "раху`нок,", "будь", "ла`ска?"]}
  ],
  write: ["усе`"]
},

/* ===================== s41 ===================== */
{
  id: "s41", n: 41,
  chapter: "Ristorante, farmacia, telefono",
  title: "In farmacia",
  situation: "La mattina dopo ti svegli con un forte mal di testa. Vicino all'albergo c'è una farmacia: entri e ti rivolgi al farmacista.",
  letters: [],
  lines: [
    {who: "Фармаце`вт", sex: "m", uk: "До`брий день! Що для вас?", it: "Buongiorno! Che cosa le serve?"},
    {who: "me", uk: "До`брий день! У ме`не боли`ть голова`.", it: "Buongiorno! Ho mal di testa."},
    {who: "Фармаце`вт", sex: "m", uk: "Ду`же боли`ть?", it: "Le fa molto male?"},
    {who: "me", uk: "Так, ду`же.", it: "Sì, molto."},
    {who: "Фармаце`вт", sex: "m", uk: "Ось табле`тки.", it: "Ecco delle compresse."},
    {who: "me", uk: "Дя`кую. Скі`льки ко`штує?", it: "Grazie. Quanto costa?"},
    {who: "Фармаце`вт", sex: "m", uk: "Сто гри`вень.", it: "Cento grivnie."}
  ],
  build: [
    {uk: "Голова`.", it: "La testa.", add: "Голова`", note: "«testa»"},
    {uk: "Боли`ть голова`.", it: "Fa male la testa.", add: "Боли`ть", note: "«fa male»"},
    {uk: "У ме`не боли`ть голова`.", it: "Ho mal di testa.", add: "У ме`не", note: "lo stesso «у ме`не» di «у ме`не бронюва`ння»."},
    {uk: "До`брий день! У ме`не боли`ть голова`.", it: "Buongiorno! Ho mal di testa.", add: "До`брий день!", note: "il saluto, già noto."}
  ],
  focus: {
    title: "«У ме`не боли`ть…»",
    html: "<p>Per dire che cosa ti fa male: <b>У ме`не боли`ть</b> + la parte del corpo. Alla lettera «presso di me fa male la testa».</p><p>È lo stesso <b>у ме`не</b> di <b>у ме`не бронюва`ння</b>. Per dire quanto: <b>ду`же</b> «molto», <b>тро`хи</b> «un po'».</p>",
    examples: [
      {uk: "У ме`не боли`ть голова`.", it: "Ho mal di testa."},
      {uk: "У ме`не боли`ть го`рло.", it: "Ho mal di gola."},
      {uk: "Ду`же боли`ть.", it: "Fa molto male."},
      {uk: "Тро`хи боли`ть.", it: "Fa un po' male."},
      {uk: "Ви`бачте, де тут апте`ка?", it: "Mi scusi, dov'è una farmacia qui?"}
    ]
  },
  notice: "",
  words: [
    {uk: "апте`ка", it: "farmacia"},
    {uk: "боли`ть", it: "fa male"},
    {uk: "голова`", it: "testa"},
    {uk: "го`рло", it: "gola"},
    {uk: "табле`тки", it: "compresse"}
  ],
  practice: [
    {type: "say", situation: "Per strada cerchi una farmacia. Che cosa chiedi a un passante?", options: ["Ви`бачте, де тут апте`ка?", "У ме`не апте`ка.", "Це апте`ка."], a: 0},
    {type: "say", situation: "Il farmacista ti chiede che cosa ti serve. Hai mal di testa.", options: ["У ме`не голова`.", "Я хо`чу голова`.", "У ме`не боли`ть голова`."], a: 2},
    {type: "gap", uk: "У ме`не ___ голова`.", it: "Ho mal di testa.", options: ["є", "боли`ть", "хо`чу"], a: 1},
    {type: "listen", uk: "Ду`же боли`ть?", q: "Che cosa ti chiede il farmacista?", options: ["Se ti fa molto male", "Dove ti fa male", "Da quanto tempo"], a: 0},
    {type: "listen", uk: "У ме`не боли`ть го`рло.", q: "Che cosa fa male a questa persona?", options: ["La testa", "La gola", "Niente"], a: 1},
    {type: "listen", uk: "Ось табле`тки.", q: "Che cosa ti dà il farmacista?", options: ["Lo scontrino", "Uno sciroppo", "Delle compresse"], a: 2},
    {type: "build", it: "Buongiorno! Ho mal di testa.", tokens: ["До`брий", "день!", "У", "ме`не", "боли`ть", "голова`."]}
  ],
  write: ["го`рло"]
},

/* ===================== s42 ===================== */
{
  id: "s42", n: 42,
  chapter: "Ristorante, farmacia, telefono",
  title: "Mi serve qualcosa",
  situation: "Mentre paghi le compresse ti accorgi che ti fa male anche la gola. Chiedi al farmacista qualcos'altro.",
  letters: [],
  lines: [
    {who: "me", uk: "Ви`бачте, мені` тре`ба щось від го`рла.", it: "Mi scusi, mi serve qualcosa per la gola."},
    {who: "Фармаце`вт", sex: "m", uk: "Від го`рла? Ось лі`ки.", it: "Per la gola? Ecco una medicina."},
    {who: "Фармаце`вт", sex: "m", uk: "Три ра`зи на день.", it: "Tre volte al giorno."},
    {who: "me", uk: "Три ра`зи на день? Розумі`ю.", it: "Tre volte al giorno? Capito."},
    {who: "Фармаце`вт", sex: "m", uk: "Ще щось? Паке`т?", it: "Altro? Un sacchetto?"},
    {who: "me", uk: "Ні, не тре`ба, дя`кую.", it: "No, non serve, grazie."}
  ],
  build: [
    {uk: "Щось від го`рла.", it: "Qualcosa per la gola.", add: "Щось від го`рла", note: "«qualcosa contro la gola»: від = contro."},
    {uk: "Мені` тре`ба щось від го`рла.", it: "Mi serve qualcosa per la gola.", add: "Мені` тре`ба", note: "«mi serve, ho bisogno»"},
    {uk: "Ви`бачте, мені` тре`ба щось від го`рла.", it: "Mi scusi, mi serve qualcosa per la gola.", add: "Ви`бачте", note: "per attirare l'attenzione, già noto."}
  ],
  focus: {
    title: "«Мені` тре`ба…»",
    html: "<p><b>Мені` тре`ба</b> vuol dire «mi serve, ho bisogno di». È il contrario di <b>не тре`ба</b> «non serve», che usi alla cassa.</p><p>Per le medicine si dice <b>від</b> «contro»: <b>щось від го`рла</b> «qualcosa per la gola». E ascolta bene le istruzioni: <b>три ра`зи на день</b> «tre volte al giorno».</p>",
    examples: [
      {uk: "Мені` тре`ба щось від го`рла.", it: "Mi serve qualcosa per la gola."},
      {uk: "Мені` тре`ба лі`ки.", it: "Mi serve una medicina."},
      {uk: "Тобі` тре`ба табле`тки?", it: "Ti servono delle compresse?"},
      {uk: "Два ра`зи на день.", it: "Due volte al giorno."},
      {uk: "Паке`т? — Ні, не тре`ба.", it: "Un sacchetto? — No, non serve."}
    ]
  },
  notice: "<p><b>мені` теж</b>, <b>мені` подо`бається</b>, <b>мені` тре`ба</b>, <b>тобі` подо`бається?</b>: <b>мені`</b> vuol dire «a me», <b>тобі`</b> «a te». Molte frasi ucraine cominciano così: «a me piace», «a me serve», «a te piace?».</p>",
  words: [
    {uk: "мені` тре`ба", it: "mi serve, ho bisogno"},
    {uk: "щось", it: "qualcosa"},
    {uk: "від", it: "contro (per le medicine); da"},
    {uk: "лі`ки", it: "medicina, medicinali"},
    {uk: "ра`зи на день", it: "volte al giorno"}
  ],
  practice: [
    {type: "say", situation: "Ti fa male la gola. Che cosa chiedi al farmacista?", options: ["У ме`не го`рло.", "Мені` тре`ба щось від го`рла.", "Мені` подо`бається го`рло."], a: 1},
    {type: "listen", uk: "Три ра`зи на день.", q: "Quante volte al giorno devi prendere la medicina?", options: ["Tre", "Due", "Cinque"], a: 0},
    {type: "gap", uk: "Мені` ___ щось від го`рла.", it: "Mi serve qualcosa per la gola.", options: ["бу`ду", "хо`чеш", "тре`ба"], a: 2},
    {type: "gap", uk: "Щось ___ го`рла.", it: "Qualcosa per la gola.", options: ["від", "з", "на"], a: 0},
    {type: "listen", uk: "Ще щось? Паке`т?", q: "Che cosa ti chiede il farmacista?", options: ["Se vuoi altro, magari un sacchetto", "Se hai la ricetta", "Se paghi in contanti"], a: 0},
    {type: "say", situation: "Il sacchetto non ti serve.", options: ["Мені` тре`ба паке`т.", "Так, паке`т.", "Ні, не тре`ба, дя`кую."], a: 2},
    {type: "listen", uk: "Ось лі`ки.", q: "Che cosa ti dà?", options: ["Lo scontrino", "Una medicina", "Il resto"], a: 1},
    {type: "build", it: "Mi scusi, mi serve qualcosa per la gola.", tokens: ["Ви`бачте,", "мені`", "тре`ба", "щось", "від", "го`рла."]}
  ],
  write: ["щось", "лі`ки"]
},

/* ===================== s43 ===================== */
{
  id: "s43", n: 43,
  chapter: "Ristorante, farmacia, telefono",
  title: "La SIM",
  situation: "Il tuo numero italiano costa troppo. Entri in un negozio di telefonia per comprare una SIM ucraina.",
  letters: [],
  lines: [
    {who: "Продавчи`ня", sex: "f", uk: "До`брий день! Що для вас?", it: "Buongiorno! Che cosa le serve?"},
    {who: "me", uk: "До`брий день! Мені` потрі`бна сім-ка`ртка з інтерне`том.", it: "Buongiorno! Mi serve una SIM con internet."},
    {who: "Продавчи`ня", sex: "f", uk: "Є тари`ф на мі`сяць: сто со`рок гри`вень.", it: "C'è una tariffa mensile: centoquaranta grivnie."},
    {who: "me", uk: "Сто со`рок гри`вень на мі`сяць? До`бре. Мо`жна ка`рткою?", it: "Centoquaranta grivnie al mese? Va bene. Si può con la carta?"},
    {who: "Продавчи`ня", sex: "f", uk: "Так, звича`йно. Ось ва`ша сім-ка`ртка.", it: "Sì, certo. Ecco la sua SIM."},
    {who: "me", uk: "Ду`же дя`кую!", it: "Grazie mille!"}
  ],
  build: [
    {uk: "Сім-ка`ртка.", it: "Una SIM.", add: "Сім-ка`ртка", note: "«SIM»"},
    {uk: "Мені` потрі`бна сім-ка`ртка.", it: "Mi serve una SIM.", add: "Мені` потрі`бна", note: "«mi serve», come мені` тре`ба."},
    {uk: "Мені` потрі`бна сім-ка`ртка з інтерне`том.", it: "Mi serve una SIM con internet.", add: "з інтерне`том", note: "«con internet»: з + -ом, come з молоко`м."}
  ],
  focus: {
    title: "«Мені` потрі`бна…»",
    html: "<p><b>Мені` потрі`бна</b> + cosa è un altro modo di dire «mi serve». Con una parola femminile come <b>сім-ка`ртка</b> si dice <b>потрі`бна</b>.</p><p>Per i prezzi mensili: <b>на мі`сяць</b> «al mese». La domanda la sai già: <b>Скі`льки ко`штує?</b>.</p>",
    examples: [
      {uk: "Мені` потрі`бна сім-ка`ртка.", it: "Mi serve una SIM."},
      {uk: "Мені` потрі`бна сім-ка`ртка з інтерне`том.", it: "Mi serve una SIM con internet."},
      {uk: "Скі`льки ко`штує тари`ф?", it: "Quanto costa la tariffa?"},
      {uk: "Сто со`рок гри`вень на мі`сяць.", it: "Centoquaranta grivnie al mese."},
      {uk: "Мені` потрі`бна апте`ка.", it: "Mi serve una farmacia."}
    ]
  },
  notice: "",
  words: [
    {uk: "сім-ка`ртка", it: "SIM"},
    {uk: "потрі`бна", it: "necessaria (мені` потрі`бна = mi serve)"},
    {uk: "інтерне`т", it: "internet"},
    {uk: "тари`ф", it: "tariffa, piano tariffario"},
    {uk: "мі`сяць", it: "mese"}
  ],
  practice: [
    {type: "say", situation: "La commessa ti chiede che cosa ti serve. Vuoi una SIM.", options: ["Мені` потрі`бна сім-ка`ртка.", "Ось сім-ка`ртка.", "Де сім-ка`ртка?"], a: 0},
    {type: "listen", uk: "Є тари`ф на мі`сяць: сто со`рок гри`вень.", q: "Quanto costa la tariffa?", options: ["100 grivnie al mese", "140 grivnie al mese", "40 grivnie al mese"], a: 1},
    {type: "gap", uk: "Мені` ___ сім-ка`ртка.", it: "Mi serve una SIM.", options: ["боли`ть", "бу`ду", "потрі`бна"], a: 2},
    {type: "gap", uk: "Сім-ка`ртка з ___.", it: "Una SIM con internet.", options: ["інтерне`т", "інтерне`том", "мі`сяць"], a: 1},
    {type: "say", situation: "Vuoi sapere quanto costa la tariffa.", options: ["Скі`льки ко`штує тари`ф?", "У вас є тари`ф?", "Мо`жна тари`ф?"], a: 0},
    {type: "listen", uk: "Ось ва`ша сім-ка`ртка.", q: "Che cosa ti dice la commessa?", options: ["Che le SIM sono finite", "Che ti serve il passaporto", "Ecco la tua SIM"], a: 2},
    {type: "build", it: "Mi serve una SIM con internet.", tokens: ["Мені`", "потрі`бна", "сім-ка`ртка", "з", "інтерне`том."]}
  ],
  write: ["тари`ф"]
},

/* ===================== s44 ===================== */
{
  id: "s44", n: 44,
  chapter: "Ristorante, farmacia, telefono",
  title: "La telefonata",
  situation: "La SIM funziona. La prima chiamata dal numero nuovo è per Taras, che non lo conosce ancora.",
  letters: [],
  lines: [
    {who: "Тара`с", sex: "m", uk: "Алло`?", it: "Pronto?"},
    {who: "me", uk: "Алло`! Тара`се, приві`т! Це Ма`рко.", it: "Pronto! Taras, ciao! Sono Marco."},
    {who: "Тара`с", sex: "m", uk: "Ма`рко! Приві`т! Як спра`ви?", it: "Marco! Ciao! Come va?"},
    {who: "me", uk: "До`бре, дя`кую. У ме`не нови`й но`мер.", it: "Bene, grazie. Ho un numero nuovo."},
    {who: "Тара`с", sex: "m", uk: "Ду`же до`бре! Я тобі` подзвоню`. До зу`стрічі!", it: "Benissimo! Ti chiamo io. A presto!"},
    {who: "me", uk: "До зу`стрічі!", it: "A presto!"}
  ],
  build: [
    {uk: "Це Ма`рко.", it: "Sono Marco.", add: "Це Ма`рко", note: "al telefono: «questo è Marco»."},
    {uk: "Приві`т! Це Ма`рко.", it: "Ciao! Sono Marco.", add: "Приві`т!", note: "il saluto tra amici."},
    {uk: "Тара`се, приві`т! Це Ма`рко.", it: "Taras, ciao! Sono Marco.", add: "Тара`се", note: "chiamando Taras per nome, come «Тара`се, я вже на Хреща`тику»."},
    {uk: "Алло`! Тара`се, приві`т! Це Ма`рко.", it: "Pronto! Taras, ciao! Sono Marco.", add: "Алло`!", note: "«pronto» al telefono."}
  ],
  focus: {
    title: "Al telefono: «Це Ма`рко»",
    html: "<p>Al telefono ci si presenta con <b>Це Ма`рко</b>, alla lettera «questo è Marco». Chi risponde dice <b>Алло`?</b> «pronto?».</p><p>Per chiudere: <b>Я тобі` подзвоню`</b> «ti chiamo io» e <b>До зу`стрічі!</b> «a presto» (lett. «fino all'incontro»).</p>",
    examples: [
      {uk: "Алло`? — Приві`т! Це Ма`рко.", it: "Pronto? — Ciao! Sono Marco."},
      {uk: "У ме`не нови`й но`мер.", it: "Ho un numero nuovo."},
      {uk: "Це мій нови`й но`мер.", it: "Questo è il mio numero nuovo."},
      {uk: "Я подзвоню`.", it: "Chiamo io."},
      {uk: "До зу`стрічі!", it: "A presto!"}
    ]
  },
  notice: "<p><b>Ната`лко</b>, <b>Тара`се</b>, <b>Оле`но</b>: quando chiami qualcuno per nome, la fine del nome cambia. <b>Ната`лка → Ната`лко</b>, <b>Оле`на → Оле`но</b>, <b>Тара`с → Тара`се</b>. Per ora prendili come blocchi: li senti ogni volta che qualcuno si rivolge a un amico.</p>",
  words: [
    {uk: "алло`", it: "pronto (al telefono)"},
    {uk: "нови`й", it: "nuovo"},
    {uk: "подзвоню`", it: "chiamerò, ti chiamo"},
    {uk: "до зу`стрічі", it: "a presto (lett. fino all'incontro)"}
  ],
  practice: [
    {type: "listen", uk: "Алло`?", q: "Che cosa dice Taras rispondendo?", options: ["Chi è?", "Ciao!", "Pronto?"], a: 2},
    {type: "say", situation: "Taras non conosce il tuo numero nuovo. Come ti presenti?", options: ["Це Ма`рко.", "Ти Ма`рко?", "Де Ма`рко?"], a: 0},
    {type: "gap", uk: "___, приві`т! Це Ма`рко.", it: "Taras, ciao! Sono Marco.", options: ["Тара`с", "Тара`се", "Оле`на"], a: 1},
    {type: "say", situation: "Dici a Taras che hai un numero nuovo.", options: ["Це твій но`мер?", "Де мій но`мер?", "У ме`не нови`й но`мер."], a: 2},
    {type: "listen", uk: "Я тобі` подзвоню`.", q: "Che cosa dice Taras?", options: ["Che ti aspetta", "Che ti chiamerà", "Che non capisce"], a: 1},
    {type: "gap", uk: "Це мій ___ но`мер.", it: "Questo è il mio numero nuovo.", options: ["нови`й", "стари`й", "вели`кий"], a: 0},
    {type: "say", situation: "Taras saluta con «До зу`стрічі!». Che cosa rispondi?", options: ["Алло`!", "До зу`стрічі!", "Приві`т!"], a: 1},
    {type: "build", it: "Pronto! Taras, ciao! Sono Marco.", tokens: ["Алло`!", "Тара`се,", "приві`т!", "Це", "Ма`рко."]}
  ],
  write: ["алло`"]
},

/* ===================== s45 ===================== */
{
  id: "s45", n: 45,
  chapter: "Parlare di sé",
  title: "Hai fratelli?",
  situation: "Pomeriggio al caffè di Natalka con Olena. Mentre bevete il caffè parlate delle vostre famiglie.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, у те`бе є брат чи сестра`?", it: "Marco, hai un fratello o una sorella?"},
    {who: "me", uk: "Так, у ме`не є сестра` і брат. А ти?", it: "Sì, ho una sorella e un fratello. E tu?"},
    {who: "Оле`на", sex: "f", uk: "У ме`не є брат. Сестри` нема`є.", it: "Io ho un fratello. Sorelle no."},
    {who: "Оле`на", sex: "f", uk: "А ді`ти? У те`бе є ді`ти?", it: "E figli? Hai figli?"},
    {who: "me", uk: "Ні, діте`й нема`є.", it: "No, non ho figli."},
    {who: "Оле`на", sex: "f", uk: "У ме`не теж.", it: "Neanch'io."}
  ],
  build: [
    {uk: "Сестра`.", it: "Una sorella.", add: "Сестра`", note: "«sorella»"},
    {uk: "У ме`не є сестра`.", it: "Ho una sorella.", add: "У ме`не є", note: "«ho» (lett. presso di me c'è)."},
    {uk: "У ме`не є сестра` і брат.", it: "Ho una sorella e un fratello.", add: "і брат", note: "«e un fratello»"},
    {uk: "Так, у ме`не є сестра` і брат.", it: "Sì, ho una sorella e un fratello.", add: "Так", note: "rispondi alla domanda di Olena."}
  ],
  focus: {
    title: "«У ме`не є…» e «нема`є»",
    html: "<p><b>У ме`не є сестра`</b> = «ho una sorella», alla lettera «presso di me c'è una sorella». A un amico chiedi <b>У те`бе є…?</b>, a chi non conosci <b>У вас є…?</b>, come al supermercato.</p><p>Se non c'è, rispondi con <b>нема`є</b>, e la parola cambia la fine come per <b>молока` нема`є</b>: <b>діте`й нема`є</b> «non ho figli».</p>",
    examples: [
      {uk: "У ме`не є брат.", it: "Ho un fratello."},
      {uk: "У те`бе є сестра`?", it: "Hai una sorella?"},
      {uk: "Так, є.", it: "Sì (ce l'ho)."},
      {uk: "Ні, діте`й нема`є.", it: "No, non ho figli."},
      {uk: "У ме`не вели`ка сім'я`.", it: "Ho una famiglia numerosa."}
    ]
  },
  notice: "",
  words: [
    {uk: "брат", it: "fratello"},
    {uk: "сестра`", it: "sorella"},
    {uk: "у те`бе є…?", it: "hai…? (a un amico)"},
    {uk: "сім'я`", it: "famiglia"},
    {uk: "ді`ти", it: "figli, bambini (нема`є діте`й: non ci sono figli)"}
  ],
  practice: [
    {type: "listen", uk: "У те`бе є брат чи сестра`?", q: "Che cosa ti chiede Olena?", options: ["Se hai fratelli o sorelle", "Dove vive tua sorella", "Se hai figli"], a: 0},
    {type: "say", situation: "Hai una sorella e un fratello. Come lo dici?", options: ["Це сестра` і брат.", "У ме`не є сестра` і брат.", "У те`бе є сестра`?"], a: 1},
    {type: "gap", uk: "У ме`не ___ брат.", it: "Ho un fratello.", options: ["де", "і", "є"], a: 2},
    {type: "listen", uk: "У ме`не є брат. Сестри` нема`є.", q: "Che famiglia ha Olena?", options: ["Ha un fratello, nessuna sorella", "Ha una sorella, nessun fratello", "Ha un fratello e una sorella"], a: 0},
    {type: "say", situation: "Olena ti chiede se hai figli. Non ne hai.", options: ["Так, є.", "У ме`не ді`ти.", "Ні, діте`й нема`є."], a: 2},
    {type: "gap", uk: "___ є ді`ти?", it: "Hai figli? (a un amico)", options: ["У ме`не", "У те`бе", "У вас"], a: 1},
    {type: "build", it: "Sì, ho una sorella e un fratello.", tokens: ["Так,", "у", "ме`не", "є", "сестра`", "і", "брат."]}
  ],
  write: ["брат", "сім'я`"]
},

/* ===================== s46 ===================== */
{
  id: "s46", n: 46,
  chapter: "Parlare di sé",
  title: "Mia sorella vive a Roma",
  situation: "Olena vuole vedere la tua famiglia. Apri il telefono e le mostri una foto.",
  letters: [],
  lines: [
    {who: "me", uk: "Ось фо`то. Це моя` сім'я`.", it: "Ecco la foto. Questa è la mia famiglia."},
    {who: "Оле`на", sex: "f", uk: "Хто це? Твої` батьки`?", it: "Chi sono? I tuoi genitori?"},
    {who: "me", uk: "Так, це ма`ма і та`то.", it: "Sì, sono la mamma e il papà."},
    {who: "Оле`на", sex: "f", uk: "А де живе` твій брат?", it: "E dove vive tuo fratello?"},
    {who: "me", uk: "Мій брат живе` в Ри`мі.", it: "Mio fratello vive a Roma."},
    {who: "Оле`на", sex: "f", uk: "А сестра`?", it: "E tua sorella?"},
    {who: "me", uk: "Моя` сестра` теж живе` в Ри`мі.", it: "Anche mia sorella vive a Roma."}
  ],
  build: [
    {uk: "Моя` сестра`.", it: "Mia sorella.", add: "Моя` сестра`", note: "моя` perché сестра` è femminile."},
    {uk: "Моя` сестра` в Ри`мі.", it: "Mia sorella è a Roma.", add: "в Ри`мі", note: "«a Roma»: Рим → в Ри`мі, come в готе`лі."},
    {uk: "Моя` сестра` живе` в Ри`мі.", it: "Mia sorella vive a Roma.", add: "живе`", note: "«vive»: per lui o per lei."},
    {uk: "Моя` сестра` теж живе` в Ри`мі.", it: "Anche mia sorella vive a Roma.", add: "теж", note: "«anche», già noto."}
  ],
  focus: {
    title: "Parlare di lui e di lei: «живе`»",
    html: "<p>Sai già <b>я живу`</b> e <b>ти живе`ш</b>. Per un'altra persona si dice <b>живе`</b>: <b>Моя` сестра` живе` в Ри`мі</b>.</p><p>Al posto del nome puoi dire <b>він</b> «lui» o <b>вона`</b> «lei»: <b>Він живе` в Ри`мі</b>, <b>Вона` живе` в Ки`єві</b>.</p>",
    examples: [
      {uk: "Моя` сестра` живе` в Ри`мі.", it: "Mia sorella vive a Roma."},
      {uk: "Мій брат теж живе` в Ри`мі.", it: "Anche mio fratello vive a Roma."},
      {uk: "Оле`на живе` в Ки`єві.", it: "Olena vive a Kyiv."},
      {uk: "Вона` живе` на Подо`лі.", it: "Lei vive a Podil."},
      {uk: "Де живе` твій брат?", it: "Dove vive tuo fratello?"}
    ]
  },
  notice: "",
  words: [
    {uk: "ма`ма", it: "mamma"},
    {uk: "та`то", it: "papà"},
    {uk: "батьки`", it: "genitori"},
    {uk: "живе`", it: "abita, vive (lui/lei)"},
    {uk: "фо`то", it: "foto"}
  ],
  practice: [
    {type: "say", situation: "Mostri la foto a Olena. Che cosa dici?", options: ["Ось фо`то. Це моя` сім'я`.", "Де фо`то?", "Це твоя` сім'я`?"], a: 0},
    {type: "listen", uk: "А де живе` твій брат?", q: "Che cosa vuole sapere Olena?", options: ["Come si chiama tuo fratello", "Dove vive tuo fratello", "Che lavoro fa tuo fratello"], a: 1},
    {type: "gap", uk: "Мій брат ___ в Ри`мі.", it: "Mio fratello vive a Roma.", options: ["живу`", "живе`ш", "живе`"], a: 2},
    {type: "gap", uk: "Так, це ма`ма і ___.", it: "Sì, sono la mamma e il papà.", options: ["та`то", "брат", "батьки`"], a: 0},
    {type: "say", situation: "Anche tua sorella vive a Roma, come tuo fratello.", options: ["Моя` сестра` в Ки`єві.", "Моя` сестра` теж живе` в Ри`мі.", "Я живу` в Ри`мі."], a: 1},
    {type: "listen", uk: "Твої` батьки`?", q: "Chi pensa Olena di vedere nella foto?", options: ["I tuoi fratelli", "I tuoi amici", "I tuoi genitori"], a: 2},
    {type: "build", it: "Anche mia sorella vive a Roma.", tokens: ["Моя`", "сестра`", "теж", "живе`", "в", "Ри`мі."]}
  ],
  write: ["ма`ма", "та`то"]
},

/* ===================== s47 ===================== */
{
  id: "s47", n: 47,
  chapter: "Parlare di sé",
  title: "Che lavoro fai?",
  situation: "Olena ti chiede che cosa fai a Roma quando non sei in viaggio.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "А де ти працю`єш?", it: "E tu dove lavori?"},
    {who: "me", uk: "Я працю`ю в о`фісі. Я інжене`р.", it: "Lavoro in un ufficio. Sono ingegnere."},
    {who: "Оле`на", sex: "f", uk: "Інжене`р? Тобі` подо`бається робо`та?", it: "Ingegnere? Ti piace il lavoro?"},
    {who: "me", uk: "Так, ду`же подо`бається. А ти? Де ти працю`єш?", it: "Sì, mi piace molto. E tu? Dove lavori?"},
    {who: "Оле`на", sex: "f", uk: "Я теж працю`ю в о`фісі, на Подо`лі.", it: "Anch'io lavoro in un ufficio, a Podil."},
    {who: "Оле`на", sex: "f", uk: "Мій брат теж працю`є там.", it: "Anche mio fratello lavora lì."}
  ],
  build: [
    {uk: "Я працю`ю.", it: "Lavoro.", add: "працю`ю", note: "«lavoro» (verbo)"},
    {uk: "Я працю`ю в о`фісі.", it: "Lavoro in un ufficio.", add: "в о`фісі", note: "«in ufficio»: о`фіс → в о`фісі, come в готе`лі."},
    {uk: "Я працю`ю в о`фісі. Я інжене`р.", it: "Lavoro in un ufficio. Sono ingegnere.", add: "Я інжене`р", note: "«sono ingegnere»: niente verbo."}
  ],
  focus: {
    title: "«Я працю`ю…» e «Я інжене`р»",
    html: "<p><b>Я працю`ю</b> «lavoro», <b>ти працю`єш</b> «lavori»: le stesse fini di <b>розмовля`ю / розмовля`єш</b>.</p><p>La professione si dice senza verbo e senza articolo, come il nome: <b>Я інжене`р</b> «sono ingegnere», come <b>Я Ма`рко</b>.</p>",
    examples: [
      {uk: "Де ти працю`єш?", it: "Dove lavori?"},
      {uk: "Я працю`ю в о`фісі.", it: "Lavoro in un ufficio."},
      {uk: "Я інжене`р.", it: "Sono ingegnere."},
      {uk: "Ти теж інжене`р?", it: "Anche tu sei ingegnere?"},
      {uk: "Сього`дні я не працю`ю.", it: "Oggi non lavoro."}
    ]
  },
  notice: "",
  words: [
    {uk: "працю`ю", it: "lavoro (verbo: io lavoro)"},
    {uk: "працю`єш", it: "lavori"},
    {uk: "о`фіс", it: "ufficio"},
    {uk: "інжене`р", it: "ingegnere"},
    {uk: "робо`та", it: "lavoro (il posto, l'attività)"}
  ],
  practice: [
    {type: "listen", uk: "А де ти працю`єш?", q: "Che cosa ti chiede Olena?", options: ["Dove abiti", "Dove lavori", "Dove vai"], a: 1},
    {type: "say", situation: "Dici a Olena che lavori in un ufficio.", options: ["Я працю`ю в о`фісі.", "Я живу` в о`фісі.", "Ти працю`єш в о`фісі?"], a: 0},
    {type: "gap", uk: "Я ___ в о`фісі.", it: "Lavoro in un ufficio.", options: ["працю`єш", "живе`", "працю`ю"], a: 2},
    {type: "say", situation: "Olena vuole sapere la tua professione.", options: ["Я з Ри`му.", "Я інжене`р.", "Я італі`єць."], a: 1},
    {type: "listen", uk: "Я теж працю`ю в о`фісі, на Подо`лі.", q: "Dove lavora Olena?", options: ["In un ufficio a Podil", "In un caffè in centro", "A casa"], a: 0},
    {type: "gap", uk: "Тобі` подо`бається ___?", it: "Ti piace il lavoro?", options: ["о`фіс", "робо`та", "працю`ю"], a: 1},
    {type: "say", situation: "Ora tocca a te chiedere a Olena dove lavora.", options: ["Де ти живе`ш?", "Ти інжене`р?", "А ти? Де ти працю`єш?"], a: 2},
    {type: "build", it: "Lavoro in un ufficio. Sono ingegnere.", tokens: ["Я", "працю`ю", "в", "о`фісі.", "Я", "інжене`р."]}
  ],
  write: ["о`фіс"]
},

/* ===================== s48 ===================== */
{
  id: "s48", n: 48,
  chapter: "Parlare di sé",
  title: "Che cosa ti piace fare?",
  situation: "Finito il caffè, Olena ti chiede che cosa ti piace fare nel tempo libero.",
  letters: [],
  lines: [
    {who: "Оле`на", sex: "f", uk: "Ма`рко, що ти лю`биш роби`ти?", it: "Marco, che cosa ti piace fare?"},
    {who: "me", uk: "Я ду`же люблю` гуля`ти і чита`ти.", it: "Mi piace molto passeggiare e leggere."},
    {who: "Оле`на", sex: "f", uk: "Я теж люблю` гуля`ти. А футбо`л ти лю`биш?", it: "Anche a me piace passeggiare. E il calcio, ti piace?"},
    {who: "me", uk: "Так, люблю`. А ти?", it: "Sì, mi piace. E a te?"},
    {who: "Оле`на", sex: "f", uk: "Я ні. А мій брат ду`же лю`бить футбо`л.", it: "A me no. Mio fratello invece lo adora."},
    {who: "Оле`на", sex: "f", uk: "Ході`мо гуля`ти?", it: "Andiamo a fare una passeggiata?"},
    {who: "me", uk: "Так, ході`мо!", it: "Sì, andiamo!"}
  ],
  build: [
    {uk: "Гуля`ти.", it: "Passeggiare.", add: "Гуля`ти", note: "«passeggiare»: un verbo in -ти."},
    {uk: "Я люблю` гуля`ти.", it: "Mi piace passeggiare.", add: "люблю`", note: "«amo, mi piace (fare)»"},
    {uk: "Я люблю` гуля`ти і чита`ти.", it: "Mi piace passeggiare e leggere.", add: "і чита`ти", note: "«e leggere»"},
    {uk: "Я ду`же люблю` гуля`ти і чита`ти.", it: "Mi piace molto passeggiare e leggere.", add: "ду`же", note: "«molto», già noto."}
  ],
  focus: {
    title: "«Я люблю`» + verbo",
    html: "<p>Per dire che cosa ti piace fare: <b>Я люблю`</b> + un verbo in <b>-ти</b>, come <b>Я хо`чу ї`сти</b>. <b>Я люблю` гуля`ти</b> «mi piace passeggiare» (lett. «amo passeggiare»).</p><p>La domanda: <b>Що ти лю`биш роби`ти?</b> «che cosa ti piace fare?». Funziona anche con una cosa: <b>Я люблю` футбо`л</b>.</p>",
    examples: [
      {uk: "Що ти лю`биш роби`ти?", it: "Che cosa ti piace fare?"},
      {uk: "Я люблю` чита`ти.", it: "Mi piace leggere."},
      {uk: "Ти лю`биш футбо`л? — Так, ду`же.", it: "Ti piace il calcio? — Sì, molto."},
      {uk: "Я люблю` гуля`ти в па`рку.", it: "Mi piace passeggiare nel parco."},
      {uk: "Я люблю` ка`ву з молоко`м.", it: "Mi piace il caffè con il latte."}
    ]
  },
  notice: "<p><b>він живе`</b>, <b>вона` працю`є</b>, <b>ми гуля`ємо</b>, <b>вони` живу`ть</b>: per «lui» o «lei» il verbo finisce in <b>-е/-є</b>, per «noi» (<b>ми</b>) in <b>-емо/-ємо</b>, per «loro» (<b>вони`</b>) in <b>-уть/-ють</b>. Con я e ти lo sai già: <b>живу`</b>, <b>живе`ш</b>.</p>",
  words: [
    {uk: "люблю`", it: "amo, mi piace (fare)"},
    {uk: "лю`биш", it: "ami, ti piace (fare)"},
    {uk: "гуля`ти", it: "passeggiare"},
    {uk: "чита`ти", it: "leggere"},
    {uk: "роби`ти", it: "fare"},
    {uk: "футбо`л", it: "calcio"}
  ],
  practice: [
    {type: "listen", uk: "Що ти лю`биш роби`ти?", q: "Che cosa ti chiede Olena?", options: ["Che cosa vuoi mangiare", "Che cosa ti piace fare", "Che cosa fai domani"], a: 1},
    {type: "say", situation: "Ti piace passeggiare.", options: ["Я люблю` гуля`ти.", "Я хо`чу гуля`ти?", "Ти лю`биш гуля`ти."], a: 0},
    {type: "gap", uk: "Я люблю` гуля`ти і ___.", it: "Mi piace passeggiare e leggere.", options: ["ї`сти", "пи`ти", "чита`ти"], a: 2},
    {type: "gap", uk: "Ти ___ футбо`л?", it: "Ti piace il calcio?", options: ["люблю`", "лю`биш", "лю`бить"], a: 1},
    {type: "listen", uk: "Я ні. А мій брат ду`же лю`бить футбо`л.", q: "A chi piace il calcio?", options: ["A Olena", "A nessuno dei due", "Al fratello di Olena"], a: 2},
    {type: "say", situation: "Olena propone: «Ході`мо гуля`ти?». Accetti.", options: ["Так, ході`мо!", "Ні, дя`кую.", "Я не розумі`ю."], a: 0},
    {type: "build", it: "Mi piace molto passeggiare e leggere.", tokens: ["Я", "ду`же", "люблю`", "гуля`ти", "і", "чита`ти."]}
  ],
  write: ["люблю`"]
}

);
