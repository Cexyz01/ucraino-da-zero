window.UNITS = window.UNITS || [];
UNITS.push(

/* ===================== UNITÀ 1 ===================== */
{
  id: 1,
  title: "Приві`т!",
  titleIt: "Saluti e presentazioni",
  goal: "Saprai salutare in ogni momento della giornata, presentarti, chiedere il nome e come va, ringraziare e congedarti.",
  words: [
    {uk:"приві`т", it:"ciao (quando arrivi, informale)"},
    {uk:"до`брий день", it:"buongiorno (formula universale e cortese)"},
    {uk:"до`брий ра`нок", it:"buongiorno (al mattino)"},
    {uk:"до`брий ве`чір", it:"buonasera"},
    {uk:"на добра`ніч", it:"buonanotte"},
    {uk:"до поба`чення", it:"arrivederci"},
    {uk:"бува`й", it:"ciao (quando te ne vai, informale)"},
    {uk:"до зу`стрічі", it:"a presto, alla prossima"},
    {uk:"дя`кую", it:"grazie"},
    {uk:"будь ла`ска", it:"per favore; prego"},
    {uk:"так", it:"sì"},
    {uk:"ні", it:"no"},
    {uk:"ви`бачте", it:"mi scusi; scusate (formale)"},
    {uk:"вибача`й", it:"scusa (informale)"},
    {uk:"гара`зд", it:"va bene, d'accordo"},
    {uk:"до`бре", it:"bene"},
    {uk:"ду`же", it:"molto"},
    {uk:"приє`мно", it:"piacevole; piacere (di conoscerti)"},
    {uk:"теж", it:"anche"},
    {uk:"чудо`во", it:"benissimo, magnifico"}
  ],
  phrases: [
    {uk:"Як спра`ви?", it:"Come va? (lett. come vanno le faccende?)"},
    {uk:"До`бре, дя`кую. А в тебе`?", it:"Bene, grazie. E tu?"},
    {uk:"Норма`льно.", it:"Così così / Tutto normale."},
    {uk:"Як тебе` зва`ти?", it:"Come ti chiami?"},
    {uk:"Як вас зва`ти?", it:"Come si chiama? (formale)"},
    {uk:"Мене` зва`ти Ма`рко.", it:"Mi chiamo Marco."},
    {uk:"Ду`же приє`мно!", it:"Molto piacere!"},
    {uk:"Я з Іта`лії.", it:"Sono italiano/a. (lett. sono dall'Italia)"},
    {uk:"Я не розумі`ю.", it:"Non capisco."},
    {uk:"Повторі`ть, будь ла`ска.", it:"Ripeta, per favore."}
  ],
  dialogue: {
    title: "In un caffè di Leopoli",
    lines: [
      {who:"Оле`на", uk:"Приві`т! Я Оле`на. А як тебе` зва`ти?", it:"Ciao! Sono Olena. E tu come ti chiami?"},
      {who:"Ма`рко", uk:"Приві`т! Мене` зва`ти Ма`рко.", it:"Ciao! Mi chiamo Marco."},
      {who:"Оле`на", uk:"Ду`же приє`мно! Як спра`ви?", it:"Molto piacere! Come va?"},
      {who:"Ма`рко", uk:"До`бре, дя`кую. А в тебе`?", it:"Bene, grazie. E tu?"},
      {who:"Оле`на", uk:"Теж до`бре. Ти з Іта`лії?", it:"Bene anch'io. Sei italiano?"},
      {who:"Ма`рко", uk:"Так, я з Іта`лії. Я з Ри`му.", it:"Sì, sono italiano. Sono di Roma."},
      {who:"Оле`на", uk:"Чудо`во! Ти тут студе`нт?", it:"Magnifico! Sei qui come studente?"},
      {who:"Ма`рко", uk:"Ой, вибача`й... Я не розумі`ю. Повтори`, будь ла`ска.", it:"Oh, scusa... Non capisco. Ripeti, per favore."},
      {who:"Оле`на", uk:"Ти — тут — студе`нт?", it:"Tu... qui... studente?"},
      {who:"Ма`рко", uk:"А! Так, я студе`нт.", it:"Ah! Sì, sono studente."},
      {who:"Оле`на", uk:"Чудо`во! Гара`зд, до зу`стрічі!", it:"Magnifico! Va bene, a presto!"},
      {who:"Ма`рко", uk:"Бува`й!", it:"Ciao!"}
    ]
  },
  grammar: [
    {
      title: "Il verbo «essere» al presente sparisce",
      html: "<p>Prima buona notizia: al presente l'ucraino <b>non usa il verbo essere</b>. Dove in italiano dici «io <i>sono</i> Marco», in ucraino dici semplicemente <b>Я Ма`рко</b> — letteralmente «io Marco».</p><p>Funziona per tutto: <b>Я студе`нт</b> (sono studente), <b>Він лі`кар</b> (lui è medico), <b>Ти з Іта`лії?</b> (sei dall'Italia?). Se senti la mancanza del verbo, immagina una pausa al suo posto.</p><p>Seconda buona notizia: <b>non esistono articoli</b>. Niente il/lo/la/un/una: <b>студе`нт</b> = studente, lo studente, uno studente.</p>",
      table: {head:["Italiano","Ucraino","Letteralmente"], rows:[
        ["Io sono Marco.","Я Ма`рко.","io Marco"],
        ["Tu sei Olena?","Ти Оле`на?","tu Olena?"],
        ["Sono di Roma.","Я з Ри`му.","io da Roma"],
        ["Va bene.","До`бре.","bene"]
      ]}
    },
    {
      title: "Ти e ви: dare del tu e del Lei",
      html: "<p>Come in italiano, l'ucraino distingue tra informale e formale:</p><ul><li><b>ти</b> = tu (amici, familiari, bambini, coetanei giovani)</li><li><b>ви</b> = voi, ma anche il <b>Lei</b> di cortesia (sconosciuti, persone più anziane, negozi, uffici)</li></ul><p>Comodo: il «Lei» ucraino è il plurale <b>ви</b>, come il vecchio «voi» di cortesia in italiano o il «vous» francese. Nelle lettere e nelle email si scrive con la maiuscola: <b>Ви</b>.</p><p>Per questo ci sono coppie di saluti: <b>приві`т / бува`й</b> sono da ti, <b>до`брий день / до поба`чення</b> vanno bene con tutti. <b>Ви`бачте</b> è formale, <b>вибача`й</b> informale. Nel dubbio, usa la forma formale: nessuno si offende.</p>"
    },
    {
      title: "Мене` зва`ти: «mi chiamano»",
      html: "<p>Per dire il nome, l'ucraino usa una costruzione simile all'italiano antico «mi chiamano»: <b>Мене` зва`ти Ма`рко</b> = «me (si) chiama Marco». Il nome resta invariato, cambia solo il pronome (<i>me, te, lui, lei...</i>). Esiste anche la variante <b>Мене` звуть</b>, identica nel significato.</p>",
      table: {head:["Domanda","Risposta","Italiano"], rows:[
        ["Як тебе` зва`ти?","Мене` зва`ти Ма`рко.","Come ti chiami? / Mi chiamo Marco."],
        ["Як вас зва`ти?","Мене` зва`ти Джу`лія.","Come si chiama? / Mi chiamo Giulia."],
        ["Як його` зва`ти?","Його` зва`ти Андрі`й.","Come si chiama lui? / Si chiama Andrij."],
        ["Як її` зва`ти?","Її` зва`ти Оле`на.","Come si chiama lei? / Si chiama Olena."]
      ]}
    },
    {
      title: "Un saluto per ogni ora",
      html: "<p><b>До`брий день</b> è il jolly: funziona dalla mattina fino a sera ed è sempre cortese. Al mattino presto puoi dire <b>До`брий ра`нок</b> (o <b>До`брого ра`нку</b>), la sera <b>До`брий ве`чір</b>, prima di dormire <b>На добра`ніч</b>. Trucco: <b>на добра`ніч</b> contiene <b>ніч</b> = notte.</p><p><b>Будь ла`ска</b> vale sia «per favore» sia «prego» (in risposta a <b>дя`кую</b>), esattamente come l'italiano «prego» ha più usi.</p>"
    }
  ],
  culture: "<p><b>Come va? Rispondi davvero!</b> In Ucraina <b>Як спра`ви?</b> non è un semplice «hi, how are you?» all'americana: spesso chi chiede si aspetta una risposta vera. Rispondere <b>Норма`льно</b> («normale, così così») è comunissimo e non suona affatto negativo. Tra sconosciuti, invece, si salta la domanda e si usa <b>До`брий день</b>.</p><p>Gli uomini si stringono la mano quando si incontrano; tra amici stretti e tra donne è frequente l'abbraccio. Sorridere agli sconosciuti per strada non è un'abitudine diffusa: non è freddezza, è solo un altro codice. Quando un ucraino diventa tuo amico, il calore arriva tutto insieme.</p>",
  drills: [
    {type:"choice", q:"Saluti un amico in modo informale:", options:["Приві`т!","До поба`чення!","Ви`бачте!"], answer:0, explain:"Приві`т è il «ciao» d'arrivo tra amici."},
    {type:"choice", q:"Entri in un ufficio alle 15:00 e saluti l'impiegata:", options:["Приві`т!","До`брий день!","Бува`й!"], answer:1, explain:"До`брий день è cortese e va bene a qualsiasi ora del giorno."},
    {type:"choice", q:"Я ___ Ма`рко. (Io sono Marco.)", options:["— (niente)","є","бу`ти"], answer:0, explain:"Al presente il verbo essere non si usa: Я Ма`рко."},
    {type:"choice", q:"Qualcuno ti dice «Дя`кую!». Rispondi:", options:["Будь ла`ска!","Так!","Приві`т!"], answer:0, explain:"Будь ла`ска = prego, in risposta al grazie."},
    {type:"choice", q:"Parli con un poliziotto che non conosci. Usi...", options:["ти","ви"], answer:1, explain:"Con gli sconosciuti e in contesti ufficiali si usa ви (il Lei)."},
    {type:"fill", q:"Як тебе` ___?", hint:"chiamare (formula del nome)", answer:"зва`ти", accept:["звати","звуть"]},
    {type:"fill", q:"Ду`же ___!", hint:"piacere (di conoscerti)", answer:"приє`мно", accept:["приємно"]},
    {type:"fill", q:"До`бре, ___. А в тебе`?", hint:"grazie", answer:"дя`кую", accept:["дякую"]},
    {type:"order", it:"Mi chiamo Marco.", answer:"Мене` зва`ти Ма`рко"},
    {type:"order", it:"Bene, grazie. E tu?", answer:"До`бре дя`кую а в тебе`"},
    {type:"translate", it:"Come va?", answer:["Як спра`ви?"]},
    {type:"translate", it:"Come si chiama? (formale)", answer:["Як вас зва`ти?","Як вас звуть?"]},
    {type:"translate", it:"Arrivederci!", answer:["До поба`чення!"]},
    {type:"translate", it:"Non capisco.", answer:["Я не розумі`ю.","Не розумі`ю."]}
  ],
  mission: "Registra un audio di 20 secondi in cui ti presenti: saluta, di' come ti chiami, da dove vieni e congedati (Приві`т! Мене` зва`ти... Я з Іта`лії... Бува`й!). Riascoltalo e confrontalo con l'audio del dialogo. Da oggi, per una settimana, ogni mattina saluta allo specchio con До`брий ра`нок!"
},

/* ===================== UNITÀ 2 ===================== */
{
  id: 2,
  title: "Хто це? Що це?",
  titleIt: "Chi è? Che cos'è?",
  goal: "Saprai usare i pronomi personali, chiedere chi è una persona e cos'è una cosa, dire la professione e fare domande sì/no.",
  words: [
    {uk:"я", it:"io"},
    {uk:"ти", it:"tu"},
    {uk:"він", it:"lui"},
    {uk:"вона`", it:"lei"},
    {uk:"воно`", it:"esso (neutro)"},
    {uk:"ми", it:"noi"},
    {uk:"ви", it:"voi; Lei (formale)"},
    {uk:"вони`", it:"loro"},
    {uk:"хто", it:"chi"},
    {uk:"що", it:"che cosa (si pronuncia «shcho»)"},
    {uk:"це", it:"questo/a è; ciò"},
    {uk:"чолові`к", it:"uomo; marito (m.)"},
    {uk:"жі`нка", it:"donna (f.)"},
    {uk:"хло`пець", it:"ragazzo (m.)"},
    {uk:"ді`вчина", it:"ragazza (f.)"},
    {uk:"друг", it:"amico (m.)"},
    {uk:"по`друга", it:"amica (f.)"},
    {uk:"студе`нт", it:"studente (m.)"},
    {uk:"лі`кар", it:"medico (m.)"},
    {uk:"вчи`тель", it:"insegnante, maestro (m.)"}
  ],
  phrases: [
    {uk:"Хто це?", it:"Chi è?"},
    {uk:"Що це?", it:"Che cos'è?"},
    {uk:"Це Оле`на.", it:"Questa è Olena."},
    {uk:"Ти студе`нт?", it:"Sei studente?"},
    {uk:"Так, я студе`нт.", it:"Sì, sono studente."},
    {uk:"Ні, я не лі`кар.", it:"No, non sono medico."},
    {uk:"Він вчи`тель, а вона` лі`кар.", it:"Lui è insegnante, e lei invece è medico."},
    {uk:"Ми дру`зі.", it:"Siamo amici."},
    {uk:"Чи ти студе`нтка?", it:"Sei studentessa? (con la particella interrogativa чи)"}
  ],
  dialogue: {
    title: "A una festa tra studenti a Kyiv",
    lines: [
      {who:"Ма`рко", uk:"Хто це?", it:"Chi è?"},
      {who:"Оле`на", uk:"Це Андрі`й. Він студе`нт.", it:"È Andrij. È uno studente."},
      {who:"Ма`рко", uk:"А хто вона`?", it:"E lei chi è?"},
      {who:"Оле`на", uk:"Це Іри`на. Вона` лі`кар.", it:"È Iryna. È medico."},
      {who:"Ма`рко", uk:"А він? Він теж лі`кар?", it:"E lui? Anche lui è medico?"},
      {who:"Оле`на", uk:"Ні, він не лі`кар. Він вчи`тель.", it:"No, non è medico. È insegnante."},
      {who:"Ма`рко", uk:"А що це?", it:"E questo cos'è?"},
      {who:"Оле`на", uk:"Це борщ!", it:"È borsch!"},
      {who:"Ма`рко", uk:"Чудо`во! А ти студе`нтка?", it:"Magnifico! E tu sei studentessa?"},
      {who:"Оле`на", uk:"Так, я студе`нтка. І ти студе`нт, так?", it:"Sì, sono studentessa. E anche tu sei studente, vero?"},
      {who:"Ма`рко", uk:"Так! Ми студе`нти і ми дру`зі!", it:"Sì! Siamo studenti e siamo amici!"}
    ]
  },
  grammar: [
    {
      title: "I pronomi personali",
      html: "<p>I pronomi ucraini sono brevi e regolari. Attenzione a <b>воно`</b>: è il pronome per i nomi <b>neutri</b> (un genere che l'italiano non ha). Lo vedrai bene nell'unità 3.</p><p>A differenza dell'italiano, in ucraino il pronome soggetto si usa spesso anche quando il verbo basterebbe: <b>Я студе`нт</b> — e del resto senza verbo «essere» serve proprio il pronome!</p>",
      table: {head:["Ucraino","Italiano"], rows:[
        ["я","io"],["ти","tu"],["він","lui"],["вона`","lei"],["воно`","esso (neutro)"],
        ["ми","noi"],["ви","voi / Lei"],["вони`","loro"]
      ]}
    },
    {
      title: "Це: la parola magica",
      html: "<p><b>Це</b> significa «questo è / questa è / questi sono» ed è <b>invariabile</b>: <b>Це Андрі`й</b> (questo è Andrij), <b>Це Іри`на</b> (questa è Iryna), <b>Це дру`зі</b> (questi sono amici).</p><p>Le due domande base:</p><ul><li><b>Хто це?</b> = Chi è? (per le persone <i>e per gli animali!</i>: <b>Хто це? — Це кіт.</b>)</li><li><b>Що це?</b> = Che cos'è? (per le cose)</li></ul><p>Pronuncia: <b>що</b> si legge «shcho», con una «sc» seguita da «ci».</p>"
    },
    {
      title: "Le domande sì/no: basta la voce",
      html: "<p>Come in italiano! La frase interrogativa ha lo stesso ordine della frase affermativa; cambia solo l'intonazione, che <b>sale sulla parola chiave</b>:</p><ul><li><b>Ти студе`нт.</b> = Sei studente.</li><li><b>Ти студе`нт?</b> = Sei studente? (la voce sale su студе`нт)</li></ul><p>Nella lingua scritta o più formale puoi aggiungere all'inizio la particella <b>чи</b>, che segnala la domanda (un po' come «est-ce que» in francese): <b>Чи ти студе`нт?</b></p><p>Per negare metti <b>не</b> davanti alla parola negata: <b>Я не лі`кар</b>.</p>"
    },
    {
      title: "і (й), а, але: e, e invece, ma",
      html: "<ul><li><b>і</b> = e (semplice aggiunta): <b>Оле`на і Ма`рко</b>. Dopo una vocale si preferisce <b>й</b> per fluidità: <b>Оле`на й Ма`рко</b>. Esiste anche <b>та</b> con lo stesso significato.</li><li><b>а</b> = «e invece, mentre» (contrasto leggero): <b>Він вчи`тель, а вона` лі`кар</b>. È una parola che all'italiano manca: usala ogni volta che confronti due cose.</li><li><b>але`</b> = ma (contrasto forte): <b>Я студе`нт, але` я не розумі`ю</b>.</li></ul><p>Professioni al femminile: in ucraino si usano molto le forme femminili (<i>фемініти`ви</i>): <b>студе`нтка</b>, <b>вчи`телька</b>, <b>лі`карка</b>.</p>",
      table: {head:["Maschile","Femminile","Italiano"], rows:[
        ["студе`нт","студе`нтка","studente / studentessa"],
        ["вчи`тель","вчи`телька","insegnante"],
        ["лі`кар","лі`карка","medico / dottoressa"],
        ["друг","по`друга","amico / amica"]
      ]}
    }
  ],
  culture: "<p><b>Nomi ucraini da riconoscere.</b> Alcuni nomi molto comuni: per le donne <b>Оле`на</b>, <b>Окса`на</b>, <b>Іри`на</b>, <b>Софі`я</b>, <b>Га`нна</b>; per gli uomini <b>Андрі`й</b>, <b>Тара`с</b>, <b>Олекса`ндр</b>, <b>Дмитро`</b>, <b>Богда`н</b>. Molti corrispondono a nomi italiani: Оле`на è Elena, Андрі`й è Andrea, Га`нна è Anna.</p><p><b>Femminili delle professioni.</b> L'ortografia ucraina del 2019 ha confermato le forme femminili come <b>лі`карка</b> o <b>вчи`телька</b>, che oggi senti ovunque, dai notiziari alla scuola. Se una donna ti dice <b>Я лі`карка</b>, sta usando una forma perfettamente standard.</p>",
  drills: [
    {type:"choice", q:"Come si dice «lei»?", options:["він","вона`","воно`"], answer:1},
    {type:"choice", q:"Come si dice «loro»?", options:["ви","ми","вони`"], answer:2},
    {type:"choice", q:"___ це? — Це Андрі`й.", options:["Хто","Що","Чи"], answer:0, explain:"Per le persone si chiede Хто."},
    {type:"choice", q:"Він студе`нт, ___ вона` лі`кар.", options:["а","хто","що"], answer:0, explain:"а esprime un contrasto leggero: «lui... mentre lei...»."},
    {type:"choice", q:"Хто це? — Це кіт. Perché si usa хто per un gatto?", options:["È un errore","In ucraino хто vale anche per gli animali","Perché il gatto è maschile"], answer:1, explain:"Хто si usa per persone e animali; що per le cose."},
    {type:"fill", q:"___ це? — Це борщ.", hint:"che cosa", answer:"що", accept:["що"]},
    {type:"fill", q:"Я не ___, я студе`нт.", hint:"medico", answer:"лі`кар", accept:["лікар"]},
    {type:"fill", q:"Він вчи`тель, а вона` вчи`тель___.", hint:"forma femminile", answer:"ка", accept:["ка"]},
    {type:"order", it:"Lei non è medico.", answer:"Вона` не лі`кар"},
    {type:"order", it:"Sì, sono studente.", answer:"Так я студе`нт"},
    {type:"translate", it:"Siamo amici.", answer:["Ми дру`зі."]},
    {type:"translate", it:"Chi è?", answer:["Хто це?"]},
    {type:"translate", it:"Lui è medico, e lei invece è insegnante.", answer:["Він лі`кар, а вона` вчи`телька.","Він лі`кар, а вона` вчи`тель.","Він лі`кар, а вона` учи`телька."]}
  ],
  mission: "Prendi 5 foto dal telefono (amici, parenti, personaggi famosi) e descrivile ad alta voce: Хто це? — Це... Він/Вона` студе`нт / лі`кар / вчи`тель. Ricorda di far salire la voce nelle domande."
},

/* ===================== UNITÀ 3 ===================== */
{
  id: 3,
  title: "Він, вона`, воно`",
  titleIt: "Il genere dei nomi: gli oggetti intorno a te",
  goal: "Saprai riconoscere il genere di un nome dalla sua finale, nominare gli oggetti di casa, dire «eccolo/eccola» e formare il plurale più semplice.",
  words: [
    {uk:"стіл", it:"tavolo (m.)"},
    {uk:"стіле`ць", it:"sedia (m.)"},
    {uk:"кни`жка", it:"libro (f.)"},
    {uk:"ру`чка", it:"penna (f.)"},
    {uk:"телефо`н", it:"telefono (m.)"},
    {uk:"су`мка", it:"borsa (f.)"},
    {uk:"вікно`", it:"finestra (n.)"},
    {uk:"лі`жко", it:"letto (n.)"},
    {uk:"ключ", it:"chiave (m.)"},
    {uk:"ча`шка", it:"tazza (f.)"},
    {uk:"мо`ре", it:"mare (n.)"},
    {uk:"мі`сто", it:"città (n.)"},
    {uk:"буди`нок", it:"edificio, casa (m.)"},
    {uk:"кварти`ра", it:"appartamento (f.)"},
    {uk:"ла`мпа", it:"lampada (f.)"},
    {uk:"комп'ю`тер", it:"computer (m.)"},
    {uk:"кіт", it:"gatto (m.)"},
    {uk:"ім'я`", it:"nome (n.)"},
    {uk:"тут", it:"qui"},
    {uk:"там", it:"là"}
  ],
  phrases: [
    {uk:"Що це таке`?", it:"Che cos'è questo?"},
    {uk:"Ось кни`жка.", it:"Ecco il libro."},
    {uk:"Ось він!", it:"Eccolo! (per un nome maschile)"},
    {uk:"Ось вона`!", it:"Eccola! (per un nome femminile)"},
    {uk:"Це не стіл, це стіле`ць.", it:"Non è un tavolo, è una sedia."},
    {uk:"Тут вікно`, а там ла`мпа.", it:"Qui c'è la finestra, e là la lampada."},
    {uk:"Як це украї`нською?", it:"Come si dice in ucraino?"},
    {uk:"Пові`льніше, будь ла`ска.", it:"Più lentamente, per favore."}
  ],
  dialogue: {
    title: "Il nuovo appartamento a Odesa",
    lines: [
      {who:"Га`нна", uk:"До`брий день! Ось кварти`ра.", it:"Buongiorno! Ecco l'appartamento."},
      {who:"Джу`лія", uk:"Дя`кую! Що це?", it:"Grazie! Cos'è questo?"},
      {who:"Га`нна", uk:"Це лі`жко. А тут стіл і стіле`ць.", it:"È il letto. E qui il tavolo e la sedia."},
      {who:"Джу`лія", uk:"А ла`мпа?", it:"E la lampada?"},
      {who:"Га`нна", uk:"Ось вона`! А ось ключ.", it:"Eccola! Ed ecco la chiave."},
      {who:"Джу`лія", uk:"Ой! А хто це?", it:"Oh! E questo chi è?"},
      {who:"Га`нна", uk:"Це кіт. Його` зва`ти Ба`рсик.", it:"È il gatto. Si chiama Barsyk."},
      {who:"Джу`лія", uk:"Кіт теж тут?!", it:"Anche il gatto sta qui?!"},
      {who:"Га`нна", uk:"Так! Він ду`же до`брий.", it:"Sì! È buonissimo."},
      {who:"Джу`лія", uk:"Ха-ха, гара`зд. А там вікно` і мо`ре! Чудо`во!", it:"Ah ah, va bene. E là c'è la finestra e il mare! Magnifico!"}
    ]
  },
  grammar: [
    {
      title: "Tre generi, e la finale li rivela",
      html: "<p>L'ucraino ha <b>tre generi</b>: maschile, femminile e <b>neutro</b>. La buona notizia è che quasi sempre basta guardare l'ultima lettera:</p>",
      table: {head:["Genere","Finale tipica","Esempi"], rows:[
        ["maschile (він)","consonante","стіл, телефо`н, ключ, кіт"],
        ["femminile (вона`)","-а / -я","кни`жка, ла`мпа, кварти`ра"],
        ["neutro (воно`)","-о / -е","вікно`, лі`жко, мо`ре, мі`сто"]
      ]}
    },
    {
      title: "Він, вона`, воно` anche per le cose",
      html: "<p>Gli oggetti non sono «it» come in inglese: come in italiano hanno un genere, e il pronome lo segue. Il libro è femminile (<b>кни`жка</b>), quindi «eccolo» diventa <b>Ось вона`!</b> (eccola!).</p><ul><li><b>Де стіл? — Ось він!</b> (il tavolo: maschile)</li><li><b>Де ла`мпа? — Ось вона`!</b> (la lampada: femminile)</li><li><b>Де вікно`? — Ось воно`!</b> (la finestra: neutro)</li></ul><p>Attenzione ai «falsi amici di genere»: la finestra in ucraino è neutra, il libro è femminile, la sedia (<b>стіле`ць</b>) è maschile. Impara sempre la parola insieme al suo pronome: «стіле`ць — він».</p>"
    },
    {
      title: "Le eccezioni da tenere d'occhio",
      html: "<ul><li><b>-ь</b> (segno molle) alla fine: può essere maschile (<b>день</b>, giorno) o femminile (<b>ніч</b>, notte; <b>сіль</b>, sale). Va imparato.</li><li><b>та`то</b> (papà) finisce in -о ma è ovviamente maschile: conta il significato.</li><li><b>ім'я`</b> (nome) finisce in -я ma è <b>neutro</b>, come poche altre parole in <b>-м'я</b>.</li></ul>"
    },
    {
      title: "Il plurale: -и, -і, -а",
      html: "<p>Al plurale i generi si fondono quasi del tutto. Regola di base:</p><ul><li>maschili e femminili: <b>-и</b> (dopo consonante «dura») o <b>-і</b> (dopo consonante «molle» o ж, ч, ш, щ)</li><li>neutri: <b>-о → -а</b>, <b>-е → -я</b></li></ul><p>L'accento spesso si sposta al plurale: ascolta sempre l'audio!</p>",
      table: {head:["Singolare","Plurale","Italiano"], rows:[
        ["стіл","столи`","tavoli"],
        ["телефо`н","телефо`ни","telefoni"],
        ["ла`мпа","ла`мпи","lampade"],
        ["кварти`ра","кварти`ри","appartamenti"],
        ["ключ","ключі`","chiavi"],
        ["кіт","коти`","gatti"],
        ["вікно`","ві`кна","finestre"],
        ["мі`сто","міста`","città"],
        ["мо`ре","моря`","mari"]
      ]}
    }
  ],
  culture: "<p><b>Odesa e gli italiani.</b> Odesa, sul Mar Nero (<b>Чо`рне мо`ре</b>), fu fondata nel 1794; tra i fondatori c'era José de Ribas, nato a Napoli, a cui è dedicata la via più famosa della città, la <b>Дериба`сівська</b>. Nell'Ottocento a Odesa viveva una numerosa comunità italiana di mercanti, architetti e musicisti, e l'italiano si sentiva spesso nel porto e nei commerci.</p><p>Un'altra curiosità: in moltissime case ucraine c'è un gatto, e <b>Ба`рсик</b> o <b>Му`рчик</b> sono nomi da gatto classici, un po' come il nostro «Micio».</p>",
  drills: [
    {type:"choice", q:"Di che genere è вікно`?", options:["maschile","femminile","neutro"], answer:2, explain:"Finisce in -о: neutro."},
    {type:"choice", q:"кни`жка → quale pronome?", options:["він","вона`","воно`"], answer:1, explain:"Finisce in -а: femminile, quindi вона`."},
    {type:"choice", q:"Стіл? — Ось ___!", options:["він","вона`","воно`"], answer:0, explain:"стіл finisce in consonante: maschile."},
    {type:"choice", q:"Di che genere è ім'я`?", options:["maschile","femminile","neutro"], answer:2, explain:"Eccezione: ім'я` è neutro, nonostante la -я."},
    {type:"choice", q:"Quale parola è femminile?", options:["стіле`ць","су`мка","мо`ре"], answer:1},
    {type:"fill", q:"стіл → ___ (plurale)", hint:"plurale; l'accento si sposta alla fine", answer:"столи`", accept:["столи"]},
    {type:"fill", q:"ла`мпа → ___ (plurale)", hint:"plurale", answer:"ла`мпи", accept:["лампи"]},
    {type:"fill", q:"мі`сто → ___ (plurale)", hint:"neutro: -о diventa -а", answer:"міста`", accept:["міста"]},
    {type:"fill", q:"ключ → ___ (plurale)", hint:"dopo ч si usa -і", answer:"ключі`", accept:["ключі"]},
    {type:"order", it:"Ecco il libro e la penna.", answer:"Ось кни`жка і ру`чка"},
    {type:"order", it:"Non è un tavolo, è una sedia.", answer:"Це не стіл це стіле`ць"},
    {type:"translate", it:"Che cos'è?", answer:["Що це?","Що це таке`?"]},
    {type:"translate", it:"Come si dice in ucraino?", answer:["Як це украї`нською?"]}
  ],
  mission: "Etichetta casa tua: scrivi su 10 post-it il nome ucraino degli oggetti (стіл, лі`жко, вікно`, ла`мпа...) con accanto він / вона` / воно`, e attaccali. Ogni volta che passi davanti a un oggetto, dillo ad alta voce: «Ось вона`, ла`мпа!»."
},

/* ===================== UNITÀ 4 ===================== */
{
  id: 4,
  title: "Моя` сім'я`",
  titleIt: "La mia famiglia",
  goal: "Saprai presentare la tua famiglia, usare gli aggettivi possessivi (mio, tuo, suo, nostro...) e descrivere una foto di famiglia.",
  words: [
    {uk:"сім'я`", it:"famiglia (f.)"},
    {uk:"роди`на", it:"famiglia, parentela (f.)"},
    {uk:"ма`ма", it:"mamma (f.)"},
    {uk:"та`то", it:"papà (m.)"},
    {uk:"ма`ти", it:"madre (f.)"},
    {uk:"ба`тько", it:"padre (m.)"},
    {uk:"батьки`", it:"genitori (pl.)"},
    {uk:"брат", it:"fratello (m.)"},
    {uk:"сестра`", it:"sorella (f.)"},
    {uk:"син", it:"figlio (m.)"},
    {uk:"дочка`", it:"figlia (f.)"},
    {uk:"ді`ти", it:"bambini; figli (pl.)"},
    {uk:"бабу`ся", it:"nonna (f.)"},
    {uk:"діду`сь", it:"nonno (m.)"},
    {uk:"дружи`на", it:"moglie (f.)"},
    {uk:"ті`тка", it:"zia (f.)"},
    {uk:"дя`дько", it:"zio (m.)"},
    {uk:"ста`рший", it:"maggiore, più grande (d'età)"},
    {uk:"моло`дший", it:"minore, più giovane"}
  ],
  phrases: [
    {uk:"Це моя` ма`ма.", it:"Questa è mia mamma."},
    {uk:"Це мій та`то.", it:"Questo è mio papà."},
    {uk:"Це мої` батьки`.", it:"Questi sono i miei genitori."},
    {uk:"Це моє` фо`то.", it:"Questa è la mia foto."},
    {uk:"Хто це на фо`то?", it:"Chi è nella foto?"},
    {uk:"Як її` зва`ти?", it:"Come si chiama (lei)?"},
    {uk:"Як його` зва`ти?", it:"Come si chiama (lui)?"},
    {uk:"Моя` сестра` — студе`нтка.", it:"Mia sorella è studentessa."},
    {uk:"Це твоя` сім'я`?", it:"Questa è la tua famiglia?"},
    {uk:"Яка` га`рна сім'я`!", it:"Che bella famiglia!"}
  ],
  dialogue: {
    title: "Una foto di famiglia, a Kyiv",
    lines: [
      {who:"Окса`на", uk:"Хто це на фо`то?", it:"Chi c'è nella foto?"},
      {who:"Ма`рко", uk:"Це моя` сім'я`. Це мій та`то, а це моя` ма`ма.", it:"È la mia famiglia. Questo è mio papà e questa è mia mamma."},
      {who:"Окса`на", uk:"А хто це?", it:"E questa chi è?"},
      {who:"Ма`рко", uk:"Це моя` ста`рша сестра`. Її` зва`ти К'я`ра.", it:"È mia sorella maggiore. Si chiama Chiara."},
      {who:"Окса`на", uk:"Вона` студе`нтка?", it:"È studentessa?"},
      {who:"Ма`рко", uk:"Ні, вона` лі`карка. А це мій моло`дший брат, Лу`ка.", it:"No, è medico. E questo è mio fratello minore, Luca."},
      {who:"Окса`на", uk:"А це твоя` бабу`ся?", it:"E questa è tua nonna?"},
      {who:"Ма`рко", uk:"Так! Це моя` бабу`ся і мій діду`сь.", it:"Sì! Questa è mia nonna e questo è mio nonno."},
      {who:"Окса`на", uk:"Яка` га`рна сім'я`!", it:"Che bella famiglia!"},
      {who:"Ма`рко", uk:"Дя`кую!", it:"Grazie!"}
    ]
  },
  grammar: [
    {
      title: "Mio, tuo, nostro: si accordano come aggettivi",
      html: "<p>Come in italiano, il possessivo si accorda con la <b>cosa posseduta</b>: <b>мій брат</b> (mio fratello), <b>моя` сестра`</b> (mia sorella), <b>моє` фо`то</b> (la mia foto, neutro), <b>мої` батьки`</b> (i miei genitori).</p><p>E come nell'unità 1: <b>niente articolo</b>. «Il mio libro» è solo <b>моя` кни`жка</b>.</p>",
      table: {head:["","maschile","femminile","neutro","plurale"], rows:[
        ["mio","мій","моя`","моє`","мої`"],
        ["tuo","твій","твоя`","твоє`","твої`"],
        ["nostro","наш","на`ша","на`ше","на`ші"],
        ["vostro / Suo","ваш","ва`ша","ва`ше","ва`ші"],
        ["loro","ї`хній","ї`хня","ї`хнє","ї`хні"]
      ]}
    },
    {
      title: "Його` e її`: suo di lui, suo di lei",
      html: "<p>Qui l'ucraino funziona come l'inglese <i>his / her</i>: si guarda <b>chi possiede</b>, e la parola <b>non cambia mai</b>.</p><ul><li><b>його`</b> = di lui: <b>його` сестра`</b>, <b>його` брат</b> (sua sorella, suo fratello — di Marco)</li><li><b>її`</b> = di lei: <b>її` сестра`</b>, <b>її` брат</b> (sua sorella, suo fratello — di Olena)</li></ul><p>Più chiaro dell'italiano, dove «sua sorella» non ti dice di chi!</p>"
    },
    {
      title: "Mamma o madre? Marito o uomo?",
      html: "<ul><li><b>ма`ма / та`то</b> sono affettuosi e quotidiani (si usano anche da adulti); <b>ма`ти / ба`тько</b> sono più neutri o formali.</li><li><b>та`то</b> finisce in -о ma è maschile: <b>мій та`то</b>. Il significato vince sulla finale.</li><li><b>чолові`к</b> significa sia «uomo» sia «marito»; <b>жі`нка</b> significa «donna», ma per «moglie» si usa di solito <b>дружи`на</b>.</li><li><b>батьки`</b> = genitori (attenzione: non «padri»!). <b>ді`ти</b> = bambini e anche figli.</li></ul>"
    }
  ],
  culture: "<p><b>Il ruolo della бабу`ся.</b> In Ucraina i nonni hanno spesso un ruolo centrale: molte nonne aiutano a crescere i nipoti, cucinano per tutta la famiglia e custodiscono ricette e tradizioni. Curiosità: <b>бабу`ся</b> e <b>діду`сь</b> sono già forme affettuose (diminutivi) di <b>ба`ба</b> e <b>дід</b>.</p><p><b>Diminutivi ovunque.</b> Gli ucraini amano i vezzeggiativi: <b>ма`ма → ма`туся</b>, <b>дочка` → до`нька</b>, <b>Олекса`ндр → Сашко`</b>, <b>Окса`на → Ксе`ня</b>. Quando un ucraino usa il diminutivo del tuo nome, è un segno di affetto. Nei documenti e nelle situazioni formali si aggiunge anche il patronimico (lo vedremo nell'unità 24).</p>",
  drills: [
    {type:"choice", q:"___ сестра`", options:["мій","моя`","моє`"], answer:1, explain:"сестра` è femminile: моя`."},
    {type:"choice", q:"___ брат", options:["мій","моя`","мої`"], answer:0},
    {type:"choice", q:"___ фо`то", options:["мій","моя`","моє`"], answer:2, explain:"фо`то è neutro: моє`."},
    {type:"choice", q:"___ батьки`", options:["моя`","мої`","мій"], answer:1, explain:"батьки` è plurale: мої`."},
    {type:"choice", q:"Marco parla di sua sorella Chiara: «___ зва`ти К'я`ра.»", options:["Його`","Її`","Мене`"], answer:1, explain:"Si chiama lei: її` зва`ти."},
    {type:"choice", q:"Cosa significa дружи`на?", options:["amica","moglie","figlia"], answer:1},
    {type:"fill", q:"Це ___ ма`ма. (nostra)", hint:"nostro, femminile", answer:"на`ша", accept:["наша"]},
    {type:"fill", q:"Це ___ та`то? (vostro / Suo)", hint:"vostro, maschile", answer:"ваш", accept:["ваш"]},
    {type:"fill", q:"Це мій ___ брат. (minore)", hint:"più giovane", answer:"моло`дший", accept:["молодший"]},
    {type:"order", it:"Questa è mia madre.", answer:"Це моя` ма`ма"},
    {type:"order", it:"Mio fratello è studente.", answer:"Мій брат студе`нт"},
    {type:"translate", it:"Questa è la mia famiglia.", answer:["Це моя` сім'я`.","Це моя` роди`на."]},
    {type:"translate", it:"Chi è nella foto?", answer:["Хто це на фо`то?","Хто на фо`то?"]}
  ],
  mission: "Scegli una foto della tua famiglia (o disegna un albero genealogico) e scrivi 6 frasi: Це мій та`то. Його` зва`ти... Це моя` сестра`. Вона` студе`нтка... Poi leggile ad alta voce e registrati."
},

/* ===================== UNITÀ 5 ===================== */
{
  id: 5,
  title: "Чи`сла 0–20",
  titleIt: "I numeri da 0 a 20",
  goal: "Saprai contare fino a 20, dettare un numero di telefono e dire quanti anni hai (e chiederlo).",
  words: [
    {uk:"нуль", it:"zero"},
    {uk:"оди`н", it:"uno"},
    {uk:"два", it:"due"},
    {uk:"три", it:"tre"},
    {uk:"чоти`ри", it:"quattro"},
    {uk:"п'ять", it:"cinque"},
    {uk:"шість", it:"sei"},
    {uk:"сім", it:"sette"},
    {uk:"ві`сім", it:"otto"},
    {uk:"де`в'ять", it:"nove"},
    {uk:"де`сять", it:"dieci"},
    {uk:"одина`дцять", it:"undici"},
    {uk:"двана`дцять", it:"dodici"},
    {uk:"трина`дцять", it:"tredici"},
    {uk:"чотирна`дцять", it:"quattordici"},
    {uk:"п'ятна`дцять", it:"quindici"},
    {uk:"шістна`дцять", it:"sedici"},
    {uk:"сімна`дцять", it:"diciassette"},
    {uk:"вісімна`дцять", it:"diciotto"},
    {uk:"дев'ятна`дцять", it:"diciannove"},
    {uk:"два`дцять", it:"venti"},
    {uk:"но`мер", it:"numero (m.)"}
  ],
  phrases: [
    {uk:"Скі`льки тобі` ро`ків?", it:"Quanti anni hai?"},
    {uk:"Скі`льки вам ро`ків?", it:"Quanti anni ha? (formale)"},
    {uk:"Мені` два`дцять ро`ків.", it:"Ho vent'anni."},
    {uk:"Йому` три ро`ки.", it:"Lui ha tre anni."},
    {uk:"Їй п'ять ро`ків.", it:"Lei ha cinque anni."},
    {uk:"Яки`й твій но`мер телефо`ну?", it:"Qual è il tuo numero di telefono?"},
    {uk:"Одну` хвили`нку!", it:"Un attimo! (lett. un minutino)"},
    {uk:"Все до`бре.", it:"Va tutto bene."}
  ],
  dialogue: {
    title: "Iscrizione alla scuola di lingue, a Leopoli",
    lines: [
      {who:"Тара`с", uk:"До`брий день! Як вас зва`ти?", it:"Buongiorno! Come si chiama?"},
      {who:"Джу`лія", uk:"До`брий день! Мене` зва`ти Джу`лія Ро`ссі.", it:"Buongiorno! Mi chiamo Giulia Rossi."},
      {who:"Тара`с", uk:"Ду`же приє`мно. Скі`льки вам ро`ків?", it:"Molto piacere. Quanti anni ha?"},
      {who:"Джу`лія", uk:"Мені` дев'ятна`дцять ро`ків.", it:"Ho diciannove anni."},
      {who:"Тара`с", uk:"Яки`й ваш но`мер телефо`ну?", it:"Qual è il suo numero di telefono?"},
      {who:"Джу`лія", uk:"Нуль, де`в'ять, сім, три, п'ять, оди`н, ві`сім, два, шість, чоти`ри.", it:"Zero, nove, sette, tre, cinque, uno, otto, due, sei, quattro."},
      {who:"Тара`с", uk:"Пові`льніше, будь ла`ска!", it:"Più lentamente, per favore!"},
      {who:"Джу`лія", uk:"Ой, ви`бачте! Нуль... де`в'ять... сім...", it:"Oh, mi scusi! Zero... nove... sette..."},
      {who:"Тара`с", uk:"Одну` хвили`нку... Так. Дя`кую! Все до`бре.", it:"Un attimo... Ecco. Grazie! Tutto a posto."}
    ]
  },
  grammar: [
    {
      title: "Da 0 a 20, con un trucco",
      html: "<p>Da 11 a 19 i numeri si formano tutti allo stesso modo: <b>unità + на + дцять</b>, dove <b>-дцять</b> è una forma abbreviata di <b>де`сять</b> (dieci). Quindi <b>одина`дцять</b> = «uno-sopra-dieci». E l'accento cade sempre su <b>-на`-</b>: fantastico, una sola regola per nove numeri!</p><p>Attenzione all'apostrofo in <b>п'ять</b> e <b>де`в'ять</b>: separa la consonante dalla vocale, si legge «p-jat'», «dév-jat'».</p>",
      table: {head:["0–10","11–20"], rows:[
        ["0 нуль",""],
        ["1 оди`н","11 одина`дцять"],
        ["2 два","12 двана`дцять"],
        ["3 три","13 трина`дцять"],
        ["4 чоти`ри","14 чотирна`дцять"],
        ["5 п'ять","15 п'ятна`дцять"],
        ["6 шість","16 шістна`дцять"],
        ["7 сім","17 сімна`дцять"],
        ["8 ві`сім","18 вісімна`дцять"],
        ["9 де`в'ять","19 дев'ятна`дцять"],
        ["10 де`сять","20 два`дцять"]
      ]}
    },
    {
      title: "Uno e due hanno il genere",
      html: "<p>Come in italiano «uno / una», anche in ucraino <b>1</b> e <b>2</b> cambiano col genere del nome:</p><ul><li><b>оди`н</b> стіл (m.), <b>одна`</b> кни`жка (f.), <b>одне`</b> вікно` (n.)</li><li><b>два</b> столи` (m. e n.), <b>дві</b> кни`жки (f.)</li></ul><p>Per ora ricorda soprattutto <b>дві</b> davanti ai femminili. Dal 3 in poi la forma non cambia più.</p>"
    },
    {
      title: "L'età: «a me sono venti anni»",
      html: "<p>Per l'età l'ucraino non usa «avere»: dice letteralmente <b>«a me venti anni»</b>: <b>Мені` два`дцять ро`ків</b>. Il pronome è al caso dativo (lo studieremo nell'unità 20): per ora impara le forme come formule.</p><p>La parola «anno» cambia secondo il numero, e questa regola tornerà con tutti i nomi:</p><ul><li><b>1</b> (e 21, 31...) → <b>рік</b></li><li><b>2, 3, 4</b> (e 22–24...) → <b>ро`ки</b></li><li><b>5–20</b> (e 25–30...) → <b>ро`ків</b></li></ul>",
      table: {head:["Chi","Formula","Esempio"], rows:[
        ["io","мені`","Мені` два`дцять ро`ків."],
        ["tu","тобі`","Тобі` вісімна`дцять ро`ків."],
        ["lui","йому`","Йому` три ро`ки."],
        ["lei","їй","Їй оди`н рік."],
        ["noi","нам","Нам п'ятна`дцять ро`ків."],
        ["voi / Lei","вам","Скі`льки вам ро`ків?"],
        ["loro","їм","Їм два ро`ки."]
      ]}
    }
  ],
  culture: "<p><b>Numeri di telefono.</b> Il prefisso internazionale dell'Ucraina è <b>+380</b>. I cellulari ucraini, scritti in formato nazionale, iniziano con lo 0 e un codice dell'operatore (per esempio 050, 067, 093) e hanno dieci cifre in tutto. A voce spesso si leggono a gruppi di due cifre («quarantacinque, sessantasette»); quando non conosci ancora i numeri grandi, puoi tranquillamente dirli cifra per cifra.</p><p><b>Età e buone maniere.</b> Come in Italia, chiedere l'età a un adulto appena conosciuto (soprattutto a una signora) è considerato poco delicato. Con i bambini e tra giovani, invece, <b>Скі`льки тобі` ро`ків?</b> è una domanda naturalissima.</p>",
  drills: [
    {type:"choice", q:"7", options:["шість","сім","ві`сім"], answer:1},
    {type:"choice", q:"12", options:["двана`дцять","два`дцять","дві"], answer:0},
    {type:"choice", q:"15", options:["п'ятна`дцять","п'ять","п'ятдеся`т"], answer:0, explain:"п'ятдеся`т è 50: lo vedremo nell'unità 10."},
    {type:"choice", q:"Мені` два`дцять ___.", options:["рік","ро`ки","ро`ків"], answer:2, explain:"Con 5–20 si usa ро`ків."},
    {type:"choice", q:"Йому` три ___.", options:["рік","ро`ки","ро`ків"], answer:1, explain:"Con 2, 3, 4 si usa ро`ки."},
    {type:"choice", q:"Їй оди`н ___.", options:["рік","ро`ки","ро`ків"], answer:0, explain:"Con 1 si usa рік."},
    {type:"fill", q:"п'ять + шість = ___", hint:"scrivi il numero in lettere", answer:"одина`дцять", accept:["одинадцять","11"]},
    {type:"fill", q:"де`сять + де`сять = ___", hint:"in lettere", answer:"два`дцять", accept:["двадцять","20"]},
    {type:"fill", q:"___ кни`жки (2, femminile)", hint:"il due davanti ai femminili", answer:"дві", accept:["дві"]},
    {type:"order", it:"Quanti anni hai?", answer:"Скі`льки тобі` ро`ків"},
    {type:"order", it:"Ho diciotto anni.", answer:"Мені` вісімна`дцять ро`ків"},
    {type:"translate", it:"Più lentamente, per favore.", answer:["Пові`льніше, будь ла`ска."]},
    {type:"translate", it:"Un attimo!", answer:["Одну` хвили`нку!","Хвили`нку!"]}
  ],
  mission: "Conta in ucraino tutto quello che fai oggi: i gradini delle scale, i cucchiaini di zucchero, i minuti di attesa. Poi detta ad alta voce il tuo numero di telefono cifra per cifra e di' l'età di 5 persone della tua famiglia (Моя` ма`ма — їй ... ро`ків.)."
},

/* ===================== UNITÀ 6 ===================== */
{
  id: 6,
  title: "Що ти ро`биш?",
  titleIt: "Cosa fai? La prima coniugazione",
  goal: "Saprai coniugare al presente i verbi della prima coniugazione, dire cosa fai di solito e quanto spesso, e usare la doppia negazione.",
  words: [
    {uk:"чита`ти", it:"leggere"},
    {uk:"зна`ти", it:"sapere, conoscere"},
    {uk:"працюва`ти", it:"lavorare (я працю`ю)"},
    {uk:"слу`хати", it:"ascoltare"},
    {uk:"гуля`ти", it:"passeggiare; divertirsi"},
    {uk:"ду`мати", it:"pensare"},
    {uk:"розумі`ти", it:"capire"},
    {uk:"відпочива`ти", it:"riposare, rilassarsi"},
    {uk:"гра`ти", it:"giocare; suonare"},
    {uk:"сні`дати", it:"fare colazione"},
    {uk:"обі`дати", it:"pranzare"},
    {uk:"вечеря`ти", it:"cenare"},
    {uk:"ча`сто", it:"spesso"},
    {uk:"завжди`", it:"sempre"},
    {uk:"і`ноді", it:"a volte"},
    {uk:"ніко`ли", it:"mai (con не: не... ніко`ли)"},
    {uk:"за`раз", it:"adesso"},
    {uk:"ра`зом", it:"insieme"},
    {uk:"му`зика", it:"musica (f.)"}
  ],
  phrases: [
    {uk:"Що ти ро`биш?", it:"Cosa fai? / Cosa stai facendo?"},
    {uk:"Я чита`ю.", it:"Leggo. / Sto leggendo."},
    {uk:"Я не зна`ю.", it:"Non lo so."},
    {uk:"Ти зна`єш?", it:"Lo sai?"},
    {uk:"Я розумі`ю.", it:"Capisco."},
    {uk:"Я ніко`ли не сні`даю.", it:"Non faccio mai colazione."},
    {uk:"Ми ча`сто гуля`ємо ра`зом.", it:"Passeggiamo spesso insieme."},
    {uk:"Я ду`маю, що це до`бре.", it:"Penso che sia una buona cosa."},
    {uk:"Що ти слу`хаєш?", it:"Cosa ascolti?"}
  ],
  dialogue: {
    title: "Una telefonata di domenica, a Kyiv",
    lines: [
      {who:"Оле`на", uk:"Приві`т! Що ти ро`биш?", it:"Ciao! Cosa fai?"},
      {who:"Ма`рко", uk:"Приві`т! Я чита`ю. А ти?", it:"Ciao! Sto leggendo. E tu?"},
      {who:"Оле`на", uk:"Я гуля`ю. Тут парк і му`зика.", it:"Sto passeggiando. Qui c'è un parco e c'è musica."},
      {who:"Ма`рко", uk:"Ти за`раз не працю`єш?", it:"Adesso non lavori?"},
      {who:"Оле`на", uk:"Ні, я відпочива`ю. А ти вже сні`даєш?", it:"No, mi riposo. E tu stai già facendo colazione?"},
      {who:"Ма`рко", uk:"Ні, я ніко`ли не сні`даю. Я ду`маю, що ка`ва — це сніда`нок!", it:"No, non faccio mai colazione. Penso che il caffè sia la colazione!"},
      {who:"Оле`на", uk:"Ха-ха! А ти ча`сто гуля`єш?", it:"Ah ah! E tu passeggi spesso?"},
      {who:"Ма`рко", uk:"І`ноді. Але` за`раз я чита`ю.", it:"A volte. Ma adesso sto leggendo."},
      {who:"Оле`на", uk:"Зна`єш що? Гуля`ймо ра`зом!", it:"Sai cosa? Passeggiamo insieme!"},
      {who:"Ма`рко", uk:"Гара`зд! До зу`стрічі!", it:"D'accordo! A dopo!"}
    ]
  },
  grammar: [
    {
      title: "La prima coniugazione: -ю, -єш, -є...",
      html: "<p>Moltissimi verbi in <b>-ати / -яти / -іти</b> seguono questo modello. Togli <b>-ти</b> dall'infinito e aggiungi le desinenze. Bellissima notizia: l'accento <b>resta fermo</b> dove era nell'infinito.</p>",
      table: {head:["","чита`ти (leggere)","розумі`ти (capire)","desinenza"], rows:[
        ["я","чита`ю","розумі`ю","-ю"],
        ["ти","чита`єш","розумі`єш","-єш"],
        ["він / вона`","чита`є","розумі`є","-є"],
        ["ми","чита`ємо","розумі`ємо","-ємо"],
        ["ви","чита`єте","розумі`єте","-єте"],
        ["вони`","чита`ють","розумі`ють","-ють"]
      ]}
    },
    {
      title: "Un solo presente per due italiani",
      html: "<p>L'ucraino non ha la forma «sto + gerundio». <b>Я чита`ю</b> significa sia «leggo» sia «sto leggendo»: decide il contesto. Per sottolineare il «proprio adesso» basta aggiungere <b>за`раз</b>: <b>Я за`раз чита`ю</b>.</p><p>Il pronome si può omettere, perché la desinenza indica già la persona (<b>Чита`ю</b> = leggo), ma nella lingua parlata gli ucraini lo usano più spesso degli italiani.</p>"
    },
    {
      title: "I verbi in -ува`ти: lavorare, viaggiare, disegnare",
      html: "<p>I verbi in <b>-ува`ти</b> (sono tantissimi!) perdono il pezzo <b>-ува-</b> e al suo posto mettono <b>-у-</b>: <b>працюва`ти → я працю`ю, ти працю`єш, вони` працю`ють</b>. Allo stesso modo: <b>малюва`ти</b> (disegnare) → <b>малю`ю</b>; <b>подорожува`ти</b> (viaggiare) → <b>подорожу`ю</b>. Trucco: se vedi <b>-ува`ти</b>, pensa subito <b>-у`ю</b>.</p>"
    },
    {
      title: "Quanto spesso? E la doppia negazione",
      html: "<p>Gli avverbi di frequenza vanno di solito prima del verbo: <b>Я ча`сто чита`ю</b>, <b>Він завжди` працю`є</b>, <b>Ми і`ноді гуля`ємо</b>.</p><p>Con <b>ніко`ли</b> (mai) serve anche <b>не</b> davanti al verbo, esattamente come in italiano «non... mai»: <b>Я ніко`ли не сні`даю</b> = Non faccio mai colazione. Senza <b>не</b> la frase è sbagliata. Lo stesso vale per <b>ніхто` не</b> (nessuno) e <b>нічо`го не</b> (niente).</p><p>Nota: <b>завжди`</b> si sente anche con l'accento <b>за`вжди</b>; i dizionari accettano entrambe le pronunce.</p>"
    }
  ],
  culture: "<p><b>Leopoli e il caffè.</b> Leopoli (<b>Льві`в</b>) è considerata la capitale ucraina del caffè: il centro storico, patrimonio UNESCO, è pieno di caffetterie storiche e torrefazioni, e bere un caffè «a la leopolitana» è quasi un rito. Per un italiano è un ottimo posto per esercitarsi: ordinare un caffè è la prima conversazione vera di molti studenti.</p><p><b>La colazione ucraina.</b> Una colazione tipica può includere <b>си`рники</b> (frittelline di formaggio fresco, servite con panna acida o marmellata), <b>ка`ша</b> (porridge di grano saraceno, avena o altri cereali), uova e pane. Molto più salata e sostanziosa del nostro cornetto e cappuccino!</p>",
  drills: [
    {type:"fill", q:"Я чита`___.", hint:"io", answer:"ю", accept:["ю"]},
    {type:"fill", q:"Ти зна`___?", hint:"tu", answer:"єш", accept:["єш"]},
    {type:"fill", q:"Вони` гуля`___.", hint:"loro", answer:"ють", accept:["ють"]},
    {type:"fill", q:"Ми ду`ма___.", hint:"noi", answer:"ємо", accept:["ємо"]},
    {type:"choice", q:"Він ___ (lavora).", options:["працюва`є","працю`є","працю`ю"], answer:1, explain:"-ува`ти → -у`є: він працю`є."},
    {type:"choice", q:"Ви ___? (capite)", options:["розумі`єте","розумі`ємо","розумі`ють"], answer:0},
    {type:"choice", q:"«Non faccio mai colazione.»", options:["Я ніко`ли сні`даю.","Я ніко`ли не сні`даю.","Я не ніко`ли сні`даю."], answer:1, explain:"Doppia negazione: ніко`ли + не davanti al verbo, come in italiano."},
    {type:"fill", q:"Ти ___? (riposi)", hint:"відпочива`ти, 2ª persona", answer:"відпочива`єш", accept:["відпочиваєш"]},
    {type:"order", it:"Loro giocano insieme.", answer:"Вони` гра`ють ра`зом"},
    {type:"order", it:"Non lo so.", answer:"Я не зна`ю"},
    {type:"translate", it:"Cosa fai?", answer:["Що ти ро`биш?"]},
    {type:"translate", it:"Capisco.", answer:["Я розумі`ю.","Розумі`ю."]},
    {type:"translate", it:"A volte faccio colazione.", answer:["І`ноді я сні`даю.","Я і`ноді сні`даю."]},
    {type:"translate", it:"Lavoriamo insieme.", answer:["Ми працю`ємо ра`зом.","Працю`ємо ра`зом."]}
  ],
  mission: "Scrivi il tuo «diario di una giornata tipo» in 6 frasi con i verbi dell'unità e un avverbio in ognuna (Я завжди` сні`даю. Я ча`сто чита`ю. Я ніко`ли не...). Poi, per 3 giorni, appena fai una di queste azioni, dilla ad alta voce: «Я за`раз обі`даю!»."
},

/* ===================== UNITÀ 7 ===================== */
{
  id: 7,
  title: "Я розмовля`ю украї`нською",
  titleIt: "Parlo ucraino: la seconda coniugazione",
  goal: "Saprai coniugare i verbi della seconda coniugazione, gestire i cambi di consonante alla prima persona, usare i verbi riflessivi e parlare delle lingue che conosci.",
  words: [
    {uk:"говори`ти", it:"parlare (я говорю`, ти гово`риш)"},
    {uk:"ро`бити", it:"fare (я ро`блю)"},
    {uk:"люби`ти", it:"amare, voler bene; piacere molto (я люблю`)"},
    {uk:"вчи`ти", it:"imparare/studiare qualcosa; insegnare"},
    {uk:"вчи`тися", it:"studiare (a scuola, all'università)"},
    {uk:"диви`тися", it:"guardare (я дивлю`ся)"},
    {uk:"ходи`ти", it:"andare a piedi, camminare (я ходжу`)"},
    {uk:"ба`чити", it:"vedere"},
    {uk:"розмовля`ти", it:"parlare, conversare (I coniugazione)"},
    {uk:"мо`ва", it:"lingua (f.)"},
    {uk:"украї`нська", it:"ucraina (lingua) (f.)"},
    {uk:"італі`йська", it:"italiana (lingua) (f.)"},
    {uk:"англі`йська", it:"inglese (lingua) (f.)"},
    {uk:"сло`во", it:"parola (n.)"},
    {uk:"фільм", it:"film (m.)"},
    {uk:"тро`хи", it:"un po'"},
    {uk:"пога`но", it:"male"},
    {uk:"шви`дко", it:"velocemente"},
    {uk:"пові`льно", it:"lentamente"}
  ],
  phrases: [
    {uk:"Я розмовля`ю украї`нською.", it:"Parlo ucraino."},
    {uk:"Я тро`хи розмовля`ю украї`нською.", it:"Parlo un po' ucraino."},
    {uk:"Ти розмовля`єш італі`йською?", it:"Parli italiano?"},
    {uk:"Ви гово`рите англі`йською?", it:"Parla inglese? (formale)"},
    {uk:"Я вчу украї`нську мо`ву.", it:"Studio la lingua ucraina."},
    {uk:"Я люблю` Украї`ну.", it:"Amo l'Ucraina."},
    {uk:"Як сказа`ти «grazie» украї`нською?", it:"Come si dice «grazie» in ucraino?"},
    {uk:"Говорі`ть пові`льніше, будь ла`ска.", it:"Parli più lentamente, per favore."},
    {uk:"Я дивлю`ся фільм.", it:"Sto guardando un film."}
  ],
  dialogue: {
    title: "Scambio linguistico in una caffetteria di Kyiv",
    lines: [
      {who:"Софі`я", uk:"Приві`т! Ти розмовля`єш украї`нською?", it:"Ciao! Parli ucraino?"},
      {who:"Ма`рко", uk:"Так, тро`хи. Я вчу украї`нську.", it:"Sì, un po'. Sto studiando l'ucraino."},
      {who:"Софі`я", uk:"Ду`же до`бре! А я вчу італі`йську.", it:"Benissimo! E io studio l'italiano."},
      {who:"Ма`рко", uk:"Пра`вда?", it:"Davvero?"},
      {who:"Софі`я", uk:"Так! Я люблю` Іта`лію. Я ча`сто дивлю`ся італі`йські фі`льми.", it:"Sì! Amo l'Italia. Guardo spesso film italiani."},
      {who:"Ма`рко", uk:"А я слу`хаю украї`нську му`зику.", it:"E io ascolto musica ucraina."},
      {who:"Софі`я", uk:"Ти гово`риш ду`же до`бре!", it:"Parli molto bene!"},
      {who:"Ма`рко", uk:"Дя`кую, але` я говорю` пові`льно.", it:"Grazie, ma parlo lentamente."},
      {who:"Софі`я", uk:"Нічо`го! Ході`мо на ка`ву?", it:"Non importa! Andiamo a prendere un caffè?"},
      {who:"Ма`рко", uk:"Ході`мо!", it:"Andiamo!"}
    ]
  },
  grammar: [
    {
      title: "La seconda coniugazione: -ю, -иш, -ить...",
      html: "<p>I verbi in <b>-ити</b> (e alcuni in <b>-іти</b>, <b>-ати</b>) seguono la seconda coniugazione. Il segnale più facile è la forma di <b>ти</b>: nella prima coniugazione finisce in <b>-єш</b> (<b>чита`єш</b>), nella seconda in <b>-иш</b> (<b>гово`риш</b>).</p><p>Attenzione all'accento: in molti verbi della seconda coniugazione la forma <b>я</b> ha l'accento sulla desinenza, poi l'accento si sposta indietro: <b>говорю`</b>, ma <b>гово`риш</b>. Ascolta e ripeti!</p>",
      table: {head:["","говори`ти (parlare)","ба`чити (vedere)","desinenza"], rows:[
        ["я","говорю`","ба`чу","-ю / -у"],
        ["ти","гово`риш","ба`чиш","-иш"],
        ["він / вона`","гово`рить","ба`чить","-ить"],
        ["ми","гово`римо","ба`чимо","-имо"],
        ["ви","гово`рите","ба`чите","-ите"],
        ["вони`","гово`рять","ба`чать","-ять / -ать"]
      ]}
    },
    {
      title: "Il cambio di consonante nella forma «я»",
      html: "<p>Molti verbi della seconda coniugazione cambiano la consonante finale della radice <b>solo nella prima persona singolare</b>. Le altre forme sono regolari. Le alternanze più comuni:</p><ul><li><b>д → дж</b>: ходи`ти → <b>ходжу`</b>, ma ти <b>хо`диш</b></li><li><b>б, в, м, п, ф → + л</b>: люби`ти → <b>люблю`</b>; ро`бити → <b>ро`блю</b>; купи`ти (comprare) → <b>куплю`</b>. Con queste consonanti la <b>л</b> compare anche in вони`: <b>лю`блять</b>, <b>ро`блять</b>.</li><li><b>с → ш</b>: проси`ти (chiedere) → <b>прошу`</b></li><li><b>т → ч</b>: плати`ти (pagare) → <b>плачу`</b></li></ul>",
      table: {head:["Infinito","я","ти","вони`"], rows:[
        ["ходи`ти","ходжу`","хо`диш","хо`дять"],
        ["люби`ти","люблю`","лю`биш","лю`блять"],
        ["ро`бити","ро`блю","ро`биш","ро`блять"],
        ["ба`чити","ба`чу","ба`чиш","ба`чать"]
      ]}
    },
    {
      title: "I verbi riflessivi in -ся",
      html: "<p>Come l'italiano «-si» (lavarsi, chiamarsi), l'ucraino ha verbi con <b>-ся</b> attaccato alla fine. Il verbo si coniuga normalmente e <b>-ся</b> resta in coda. Alcuni sono riflessivi anche in italiano, altri no: <b>диви`тися</b> = guardare, <b>вчи`тися</b> = studiare (andare a scuola/università).</p><p>Nel parlato, dopo vocale, <b>-ся</b> diventa spesso <b>-сь</b>: <b>я дивлю`сь</b>, <b>я вчусь</b>. Entrambe le forme sono corrette.</p>",
      table: {head:["","диви`тися (guardare)"], rows:[
        ["я","дивлю`ся"],["ти","ди`вишся"],["він / вона`","ди`виться"],
        ["ми","ди`вимося"],["ви","ди`витеся"],["вони`","ди`вляться"]
      ]}
    },
    {
      title: "Parlare «in ucraino»: -ською",
      html: "<p>Per dire <b>in quale lingua</b> parli, l'ucraino usa l'aggettivo della lingua al caso strumentale femminile (sottinteso <b>мо`вою</b>, «con la lingua»): <b>розмовля`ти украї`нською</b> = parlare (con la lingua) ucraina. Per ora impara la formula: <b>-ська → -ською</b>.</p><p>Quando invece <b>studi</b> una lingua, la lingua è l'oggetto diretto (caso accusativo, unità 9): <b>-ська → -ську</b>: <b>Я вчу украї`нську (мо`ву)</b>.</p>",
      table: {head:["Lingua","Parlo... (in)","Studio..."], rows:[
        ["украї`нська","розмовля`ю украї`нською","вчу украї`нську"],
        ["італі`йська","розмовля`ю італі`йською","вчу італі`йську"],
        ["англі`йська","розмовля`ю англі`йською","вчу англі`йську"],
        ["німе`цька (tedesco)","розмовля`ю німе`цькою","вчу німе`цьку"],
        ["францу`зька (francese)","розмовля`ю францу`зькою","вчу францу`зьку"]
      ]}
    }
  ],
  culture: "<p><b>Ucraino e russo: due lingue diverse.</b> L'ucraino è una lingua slava orientale a sé, con una propria storia letteraria, grammatica e ortografia; non è un dialetto del russo. A colpo d'occhio si riconosce dall'alfabeto: l'ucraino ha <b>і, ї, є, ґ</b>, che il russo non ha, e non usa <b>ы, э, ё, ъ</b>. Per lessico l'ucraino è più vicino al bielorusso e, in molte parole quotidiane, al polacco che al russo: «grazie» è <b>дя`кую</b> (polacco <i>dziękuję</i>).</p><p>Dopo il 2014, e ancora di più dal 2022, moltissimi ucraini che prima parlavano spesso russo in famiglia sono passati all'ucraino anche nella vita privata. Per questo uno straniero che fa lo sforzo di parlare ucraino viene accolto con grande calore: anche un semplice <b>Я тро`хи розмовля`ю украї`нською</b> apre molte porte.</p>",
  drills: [
    {type:"fill", q:"Я говор___.", hint:"io (говори`ти)", answer:"ю", accept:["ю"]},
    {type:"fill", q:"Ти гово`р___.", hint:"tu", answer:"иш", accept:["иш"]},
    {type:"fill", q:"Вони` гово`р___.", hint:"loro", answer:"ять", accept:["ять"]},
    {type:"choice", q:"Я ___ Украї`ну. (amo)", options:["любю","люблю`","лю`бить"], answer:1, explain:"б + л alla prima persona: люблю`."},
    {type:"choice", q:"Я ча`сто ___. (vado a piedi)", options:["ходю","ходжу`","хо`диш"], answer:1, explain:"д → дж alla prima persona: ходжу`."},
    {type:"choice", q:"Він ___ фільм. (guarda)", options:["дивлю`ся","ди`виться","ди`вляться"], answer:1},
    {type:"choice", q:"«Parli italiano?»", options:["Ти розмовля`єш італі`йською?","Ти розмовля`єш італі`йська?","Ти розмовля`єш Іта`лія?"], answer:0, explain:"Per «in una lingua» si usa la forma in -ською."},
    {type:"fill", q:"Ми ди`вимо___ фільм.", hint:"particella riflessiva", answer:"ся", accept:["ся","сь"]},
    {type:"order", it:"Parlo un po' ucraino.", answer:"Я тро`хи розмовля`ю украї`нською"},
    {type:"order", it:"Studio la lingua ucraina.", answer:"Я вчу украї`нську мо`ву"},
    {type:"translate", it:"Parli più lentamente, per favore. (formale)", answer:["Говорі`ть пові`льніше, будь ла`ска.","Будь ла`ска, говорі`ть пові`льніше."]},
    {type:"translate", it:"Parli inglese? (informale)", answer:["Ти розмовля`єш англі`йською?","Ти гово`риш англі`йською?"]},
    {type:"translate", it:"Vedo.", answer:["Я ба`чу.","Ба`чу."]}
  ],
  mission: "Fai «shadowing» del dialogo: ascolta ogni battuta e ripetila subito sopra l'audio, imitando ritmo e accento, per 5 minuti. Poi scrivi 4 frasi su di te: quali lingue parli (Я розмовля`ю італі`йською...), cosa studi e cosa ami (Я люблю`...)."
},

/* ===================== UNITÀ 8 ===================== */
{
  id: 8,
  title: "Яки`й? Яка`?",
  titleIt: "Aggettivi, colori e dimostrativi",
  goal: "Saprai descrivere persone e cose con gli aggettivi accordati, nominare i colori, usare «questo» e «quello» ed esclamare «che bello!».",
  words: [
    {uk:"яки`й", it:"quale, che tipo di; che (esclamativo)"},
    {uk:"вели`кий", it:"grande"},
    {uk:"мале`нький", it:"piccolo"},
    {uk:"нови`й", it:"nuovo"},
    {uk:"стари`й", it:"vecchio, anziano"},
    {uk:"молоди`й", it:"giovane"},
    {uk:"га`рний", it:"bello"},
    {uk:"пога`ний", it:"cattivo, brutto (di qualità)"},
    {uk:"смачни`й", it:"buono, gustoso (cibo)"},
    {uk:"ціка`вий", it:"interessante"},
    {uk:"черво`ний", it:"rosso"},
    {uk:"си`ній", it:"blu (tema molle)"},
    {uk:"блаки`тний", it:"azzurro, celeste"},
    {uk:"жо`втий", it:"giallo"},
    {uk:"зеле`ний", it:"verde"},
    {uk:"бі`лий", it:"bianco"},
    {uk:"чо`рний", it:"nero"},
    {uk:"цей", it:"questo (m.)"},
    {uk:"той", it:"quello (m.)"}
  ],
  phrases: [
    {uk:"Яка` га`рна кварти`ра!", it:"Che bell'appartamento!"},
    {uk:"Яки`й це ко`лір?", it:"Che colore è?"},
    {uk:"Це ду`же ціка`во!", it:"È molto interessante!"},
    {uk:"Ця кни`жка ду`же ціка`ва.", it:"Questo libro è molto interessante."},
    {uk:"Цей борщ ду`же смачни`й!", it:"Questo borsch è buonissimo!"},
    {uk:"Той буди`нок стари`й, а цей нови`й.", it:"Quell'edificio è vecchio, e questo invece è nuovo."},
    {uk:"Мій улю`блений ко`лір — си`ній.", it:"Il mio colore preferito è il blu."},
    {uk:"Пра`пор Украї`ни си`ньо-жо`втий.", it:"La bandiera dell'Ucraina è blu e gialla."}
  ],
  dialogue: {
    title: "Passeggiata nel centro di Leopoli",
    lines: [
      {who:"Андрі`й", uk:"Подиви`ся! Це пло`ща Ри`нок.", it:"Guarda! Questa è piazza Rynok."},
      {who:"Джу`лія", uk:"Яка` га`рна! Вона` ду`же стара`?", it:"Che bella! È molto antica?"},
      {who:"Андрі`й", uk:"Так, ду`же стара`. А цей буди`нок нови`й.", it:"Sì, molto antica. Ma questo edificio è nuovo."},
      {who:"Джу`лія", uk:"А що це?", it:"E questo cos'è?"},
      {who:"Андрі`й", uk:"Це сувені`ри. Ця вишива`нка ду`же га`рна.", it:"Sono souvenir. Questa vyshyvanka è molto bella."},
      {who:"Джу`лія", uk:"Так! Вона` бі`ла, черво`на і чо`рна.", it:"Sì! È bianca, rossa e nera."},
      {who:"Андрі`й", uk:"Яки`й твій улю`блений ко`лір?", it:"Qual è il tuo colore preferito?"},
      {who:"Джу`лія", uk:"Си`ній. А твій?", it:"Il blu. E il tuo?"},
      {who:"Андрі`й", uk:"Жо`втий! Як со`нце.", it:"Il giallo! Come il sole."},
      {who:"Джу`лія", uk:"Си`ній і жо`втий — як пра`пор Украї`ни!", it:"Blu e giallo: come la bandiera dell'Ucraina!"}
    ]
  },
  grammar: [
    {
      title: "L'aggettivo si accorda: -ий, -а, -е, -і",
      html: "<p>Come in italiano, l'aggettivo prende genere e numero del nome. Le desinenze sono quattro e regolarissime:</p><ul><li>maschile <b>-ий</b>: <b>нови`й стіл</b></li><li>femminile <b>-а</b>: <b>нова` кни`жка</b></li><li>neutro <b>-е</b>: <b>нове` вікно`</b></li><li>plurale (tutti i generi) <b>-і</b>: <b>нові` кни`жки</b></li></ul><p>L'aggettivo sta di solito <b>prima</b> del nome. Se l'accento cade sulla desinenza al maschile (<b>нови`й</b>), resta sulla desinenza anche nelle altre forme (<b>нова`, нове`, нові`</b>).</p>",
      table: {head:["maschile","femminile","neutro","plurale"], rows:[
        ["нови`й","нова`","нове`","нові`"],
        ["вели`кий","вели`ка","вели`ке","вели`кі"],
        ["га`рний","га`рна","га`рне","га`рні"],
        ["черво`ний","черво`на","черво`не","черво`ні"]
      ]}
    },
    {
      title: "Gli aggettivi «molli»: си`ній",
      html: "<p>Un piccolo gruppo di aggettivi ha il maschile in <b>-ій</b> invece di <b>-ий</b>: è il tema molle. Le desinenze diventano <b>-я, -є, -і</b>. Il modello da ricordare è il colore <b>си`ній</b> (blu): <b>си`ній олі`вець</b>, <b>си`ня су`мка</b>, <b>си`нє мо`ре</b>, <b>си`ні ві`кна</b>. Altri esempi comuni: <b>оста`нній</b> (ultimo), <b>лі`тній</b> (estivo).</p><p>Nota: <b>си`ній</b> è il blu scuro e intenso; per l'azzurro chiaro del cielo si usa <b>блаки`тний</b>. L'ucraino distingue i due colori più nettamente dell'italiano.</p>",
      table: {head:["maschile","femminile","neutro","plurale"], rows:[
        ["си`ній","си`ня","си`нє","си`ні"]
      ]}
    },
    {
      title: "Questo e quello",
      html: "<p>I dimostrativi si accordano come gli aggettivi:</p><ul><li><b>цей / ця / це / ці</b> = questo / questa / questo (n.) / questi</li><li><b>той / та / те / ті</b> = quello / quella / quello (n.) / quelli</li></ul><p>Attenzione a <b>це</b>: può essere il dimostrativo neutro o il «questo è» invariabile dell'unità 2. Confronta: <b>це нове` вікно`</b> (questa nuova finestra / questa è una finestra nuova) e <b>це вікно` нове`</b> (questa finestra è nuova). L'ordine delle parole e l'intonazione chiariscono il senso.</p>",
      table: {head:["","maschile","femminile","neutro","plurale"], rows:[
        ["questo","цей","ця","це","ці"],
        ["quello","той","та","те","ті"]
      ]}
    },
    {
      title: "Aggettivo o avverbio? Cambia la -o",
      html: "<p>Da molti aggettivi si forma un avverbio con <b>-о</b>: <b>га`рний → га`рно</b>, <b>пога`ний → пога`но</b>, <b>ціка`вий → ціка`во</b>. L'avverbio si usa anche per giudicare una situazione intera (con <b>це</b>):</p><ul><li><b>Ця кни`жка ціка`ва.</b> = Questo libro è interessante. (aggettivo: si accorda con кни`жка)</li><li><b>Це ціка`во!</b> = È interessante! (la situazione: avverbio)</li></ul><p>E per esclamare: <b>Яки`й / Яка` / Яке` / Які`</b> + aggettivo: <b>Яка` га`рна кварти`ра!</b> = Che bell'appartamento!</p>"
    }
  ],
  culture: "<p><b>La bandiera e i suoi colori.</b> La bandiera ucraina è a due bande orizzontali: blu sopra, giallo sotto. L'interpretazione popolare più diffusa è un cielo azzurro sopra un campo di grano maturo, immagine molto cara in un paese famoso per le sue pianure coltivate.</p><p><b>La вишива`нка.</b> È la camicia tradizionale ricamata a mano, con motivi e colori che cambiano da regione a regione: rosso e nero sono molto comuni, ma esistono anche ricami bianco su bianco, blu, multicolori. Ogni anno, il terzo giovedì di maggio, si celebra la <b>Giornata della vyshyvanka</b> (<b>День вишива`нки</b>): milioni di persone la indossano al lavoro, a scuola e per strada.</p>",
  drills: [
    {type:"choice", q:"___ кни`жка", options:["нови`й","нова`","нове`"], answer:1},
    {type:"choice", q:"___ вікно`", options:["вели`кий","вели`ка","вели`ке"], answer:2, explain:"вікно` è neutro: -е."},
    {type:"choice", q:"___ стіл", options:["стари`й","стара`","старі`"], answer:0},
    {type:"choice", q:"___ ключі`", options:["нови`й","нові`","нова`"], answer:1, explain:"Plurale: -і."},
    {type:"fill", q:"си`н___ мо`ре", hint:"neutro, tema molle", answer:"є", accept:["є"]},
    {type:"fill", q:"___ буди`нок (questo)", hint:"dimostrativo maschile", answer:"цей", accept:["цей"]},
    {type:"fill", q:"___ кварти`ра (quella)", hint:"dimostrativo femminile", answer:"та", accept:["та"]},
    {type:"choice", q:"Ця кни`жка ___!", options:["ціка`вий","ціка`ва","ціка`во"], answer:1, explain:"Si riferisce a кни`жка (f.): aggettivo femminile."},
    {type:"choice", q:"Це ду`же ___! (È molto interessante!)", options:["ціка`вий","ціка`ва","ціка`во"], answer:2, explain:"Giudizio su una situazione: avverbio in -о."},
    {type:"choice", q:"Il contrario di молоди`й (per una persona):", options:["стари`й","нови`й","вели`кий"], answer:0, explain:"Per le persone: молоди`й ↔ стари`й; per le cose: нови`й ↔ стари`й."},
    {type:"order", it:"Questo borsch è molto buono.", answer:"Цей борщ ду`же смачни`й"},
    {type:"order", it:"Il mio colore preferito è il giallo.", answer:"Мій улю`блений ко`лір жо`втий"},
    {type:"translate", it:"Che bell'appartamento!", answer:["Яка` га`рна кварти`ра!"]},
    {type:"translate", it:"La bandiera dell'Ucraina è blu e gialla.", answer:["Пра`пор Украї`ни си`ньо-жо`втий.","Пра`пор Украї`ни си`ній і жо`втий."]}
  ],
  mission: "Gioco dei colori: per una giornata, ogni volta che vedi un oggetto colorato, descrivilo ad alta voce con aggettivo accordato e dimostrativo (Ця ча`шка бі`ла. Той буди`нок вели`кий і жо`втий.). Sera: scrivi 5 frasi sulla tua stanza usando цей/ця/це e almeno 5 colori diversi."
}

);
