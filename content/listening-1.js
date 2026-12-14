/* Conversazioni per l'ascolto, blocco 1: l01–l14 (A1 dopo le unità 3–12, A2 dopo le unità 13–24) */
window.LISTENING = window.LISTENING || [];
LISTENING.push(

/* ===================== l01 — A1, dopo l'unità 3 ===================== */
{
  id: "l01",
  after: 3,
  level: "A1",
  place: "Festa",
  title: "Un amico di un'amica",
  intro: "Sei a una festa a casa di amici. Olena porta Marco da un ragazzo che lui non conosce ancora.",
  speakers: {A: {name: "Оле`на", sex: "f"}, B: {name: "Ма`рко", sex: "m"}, C: {name: "Тара`с", sex: "m"}},
  lines: [
    {s: "A", uk: "Ма`рко, приві`т! Ну, ось... Це Тара`с.", it: "Marco, ciao! Allora, ecco... Questo è Taras."},
    {s: "B", uk: "Приві`т! Я Ма`рко.", it: "Ciao! Io sono Marco."},
    {s: "C", uk: "Приві`т, приві`т. Ду`же приє`мно.", it: "Ciao, ciao. Molto piacere."},
    {s: "B", uk: "Ага`, теж ду`же приє`мно.", it: "Sì, piacere mio."},
    {s: "C", uk: "Ма`рко... Ти з Іта`лії?", it: "Marco... Sei italiano?"},
    {s: "B", uk: "Так, з Іта`лії. З Ри`му.", it: "Sì, italiano. Di Roma."},
    {s: "C", uk: "О, Рим! Чудо`во! А тут ти... студе`нт?", it: "Oh, Roma! Magnifico! E qui sei... studente?"},
    {s: "B", uk: "Ні-ні, не студе`нт. Я вчи`тель.", it: "No, no, non sono studente. Sono insegnante."},
    {s: "A", uk: "А Тара`с — лі`кар.", it: "E Taras è medico."},
    {s: "B", uk: "Та ну! Пра`вда?", it: "Ma dai! Davvero?"},
    {s: "C", uk: "Ага`, пра`вда. Ой... телефо`н! Вибача`й. Бува`й, Ма`рко!", it: "Sì, davvero. Oh... il telefono! Scusa. Ciao, Marco!"},
    {s: "B", uk: "Бува`й!", it: "Ciao!"}
  ],
  gist: [
    {q: "Che cosa succede in questa scena?", opts: ["Marco presenta Olena a Taras", "Olena presenta Taras a Marco", "Taras e Marco si conoscono già"], a: 1},
    {q: "Perché Taras si allontana alla fine?", opts: ["Arriva un'altra amica", "Deve andare a lavorare", "Gli squilla il telefono"], a: 2}
  ],
  detail: [
    {q: "Di dove è Marco?", opts: ["Di Roma", "Di Milano", "Di Kyiv"], a: 0},
    {q: "Che lavoro fa Marco?", opts: ["Lo studente", "Il medico", "L'insegnante"], a: 2},
    {q: "Chi dice che Taras è medico?", opts: ["Marco", "Taras stesso", "Olena"], a: 2}
  ],
  vocab: [
    {uk: "ну", it: "beh, allora (riempitivo)"},
    {uk: "ось", it: "ecco"},
    {uk: "ага`", it: "sì, già (informale)"},
    {uk: "та ну!", it: "ma dai!"},
    {uk: "пра`вда?", it: "davvero? (lett. verità?)"},
    {uk: "ой", it: "oh (sorpresa, piccolo imprevisto)"},
    {uk: "Ні-ні.", it: "No, no."}
  ],
  notes: "<p>Una presentazione a una festa: tutto è informale, quindi <b>приві`т</b>, <b>бува`й</b> e <b>вибача`й</b>, mai le forme di cortesia.</p><p><b>Ну, ось...</b> è il modo tipico di cominciare una presentazione: «allora, ecco...». <b>Ну</b> riempie le pause, proprio come «beh» o «allora».</p><p>Taras non dice «sei italiano?», ma <b>Ти з Іта`лії?</b>, «sei dall'Italia?»: è la domanda normale sulla provenienza.</p><p><b>Та ну! Пра`вда?</b> esprime stupore: «ma dai! davvero?». La risposta <b>Ага`, пра`вда</b> conferma.</p><p>Nota come la frase <b>А Тара`с — лі`кар</b> non ha verbo: al presente «essere» non si dice, e nel parlato si sente solo una piccola pausa.</p>"
},

/* ===================== l02 — A1, dopo l'unità 5 ===================== */
{
  id: "l02",
  after: 5,
  level: "A1",
  place: "Ostello",
  title: "Alla reception di sera",
  intro: "È sera, sei in fila alla reception di un ostello. Ascolta il ragazzo davanti a te che fa il check-in.",
  speakers: {A: {name: "Іри`на", sex: "f"}, B: {name: "Дени`с", sex: "m"}},
  lines: [
    {s: "A", uk: "До`брий ве`чір!", it: "Buonasera!"},
    {s: "B", uk: "До`брий ве`чір. Я Дени`с... Дени`с Ковале`нко.", it: "Buonasera. Sono Denys... Denys Kovalenko."},
    {s: "A", uk: "Ковале`нко... Одну` хвили`нку. Так, є. Па`спорт, будь ла`ска.", it: "Kovalenko... Un attimo. Sì, c'è. Il passaporto, per favore."},
    {s: "B", uk: "Ось.", it: "Ecco."},
    {s: "A", uk: "Дя`кую. Так... Ось ключ. Но`мер дев'ятна`дцять.", it: "Grazie. Allora... Ecco la chiave. Stanza diciannove."},
    {s: "B", uk: "Дев'ятна`дцять?", it: "Diciannove?"},
    {s: "A", uk: "Ой, ні, ви`бачте! Шістна`дцять. Оди`н, шість.", it: "Oh, no, mi scusi! Sedici. Uno, sei."},
    {s: "B", uk: "Шістна`дцять. Я`сно. А інтерне`т?", it: "Sedici. Chiaro. E internet?"},
    {s: "A", uk: "Інтерне`т є. Паро`ль — нуль, сім, сім, два, ві`сім.", it: "Internet c'è. La password è zero, sette, sette, due, otto."},
    {s: "B", uk: "Нуль, сім, сім, два, ві`сім. Дя`кую!", it: "Zero, sette, sette, due, otto. Grazie!"},
    {s: "A", uk: "Будь ла`ска. На добра`ніч!", it: "Prego. Buonanotte!"},
    {s: "B", uk: "На добра`ніч.", it: "Buonanotte."}
  ],
  gist: [
    {q: "Che cosa riceve Denys alla reception?", opts: ["Una mappa della città", "La chiave della stanza e la password del wifi", "Solo la chiave della stanza"], a: 1},
    {q: "Che cosa succede con il numero della stanza?", opts: ["La receptionist prima sbaglia numero e poi si corregge", "Denys non capisce e chiede tre volte", "La stanza non è ancora pronta"], a: 0}
  ],
  detail: [
    {q: "Qual è il cognome di Denys?", opts: ["Kovalčuk", "Kovalenko", "Kozak"], a: 1},
    {q: "Qual è il numero giusto della stanza?", opts: ["19", "6", "16"], a: 2},
    {q: "Qual è la password del wifi?", opts: ["07728", "07782", "70728"], a: 0},
    {q: "Che cosa chiede la receptionist prima di dare la chiave?", opts: ["Il numero di telefono", "Una carta di credito", "Il passaporto"], a: 2}
  ],
  vocab: [
    {uk: "Одну` хвили`нку.", it: "Un attimo."},
    {uk: "Так, є.", it: "Sì, c'è (la prenotazione)."},
    {uk: "па`спорт", it: "passaporto"},
    {uk: "но`мер", it: "numero; camera d'albergo"},
    {uk: "Я`сно.", it: "Chiaro. Capito."},
    {uk: "інтерне`т", it: "internet, wifi"},
    {uk: "паро`ль", it: "password"},
    {uk: "На добра`ніч!", it: "Buonanotte!"}
  ],
  notes: "<p>In albergo e in ostello la camera si chiama <b>но`мер</b>: <b>Но`мер шістна`дцять</b> vuol dire sia «numero sedici» sia «camera sedici».</p><p>I numeri lunghi (telefono, password, codici) si dicono quasi sempre <b>cifra per cifra</b>: <b>нуль, сім, сім, два, ві`сім</b>. Anche la receptionist, per essere chiara, ripete il numero della stanza così: <b>оди`н, шість</b>.</p><p><b>Ой, ні, ви`бачте!</b> è la correzione tipica quando ci si accorge di un errore. Con un cliente si usa <b>ви`бачте</b> (formale), non <b>вибача`й</b>.</p><p>Denys ripete quello che sente (<b>Шістна`дцять. Я`сно.</b>): è il modo più naturale per confermare di aver capito. Fallo anche tu.</p><p><b>А інтерне`т?</b> — una domanda di sole due parole: nel parlato il contesto basta.</p>"
},

/* ===================== l03 — A1, dopo l'unità 7 ===================== */
{
  id: "l03",
  after: 7,
  level: "A1",
  place: "Sul pianerottolo",
  title: "La nuova vicina",
  intro: "Giulia abita da poco in un condominio di Kyiv. Sul pianerottolo incontra un'anziana signora.",
  speakers: {A: {name: "Га`нна", sex: "f"}, B: {name: "Джу`лія", sex: "f"}},
  lines: [
    {s: "A", uk: "Ой, до`брий день! А ви хто?", it: "Oh, buongiorno! E lei chi è?"},
    {s: "B", uk: "До`брий день. Я Джу`лія. Кварти`ра шість.", it: "Buongiorno. Sono Giulia. Appartamento sei."},
    {s: "A", uk: "А я Га`нна, кварти`ра сім. Ду`же приє`мно. Ви з Іта`лії?", it: "E io sono Hanna, appartamento sette. Molto piacere. Lei è italiana?"},
    {s: "B", uk: "Так, з Іта`лії.", it: "Sì, sono italiana."},
    {s: "A", uk: "О! А ви гово`рите украї`нською?", it: "Oh! E parla ucraino?"},
    {s: "B", uk: "Тро`хи. Я вчу украї`нську... пові`льно.", it: "Un po'. Sto imparando l'ucraino... piano piano."},
    {s: "A", uk: "Ну, до`бре гово`рите! Молоде`ць!", it: "Ma parla bene! Brava!"},
    {s: "B", uk: "Ой, ні... Ще пога`но.", it: "Oh, no... Ancora male."},
    {s: "A", uk: "А мій син гово`рить італі`йською. Він працю`є в Міла`ні.", it: "Sa, mio figlio parla italiano. Lavora a Milano."},
    {s: "B", uk: "Та ну! Пра`вда?", it: "Ma dai! Davvero?"},
    {s: "A", uk: "Так-так. Ну, до поба`чення!", it: "Sì, sì. Bene, arrivederci!"},
    {s: "B", uk: "До поба`чення!", it: "Arrivederci!"}
  ],
  gist: [
    {q: "Chi sono le due donne?", opts: ["Due vicine che si conoscono da anni", "Due vicine che si presentano per la prima volta", "Un'insegnante e la sua studentessa"], a: 1},
    {q: "Di che cosa parlano soprattutto?", opts: ["Dell'ucraino di Giulia e del figlio di Hanna", "Dell'affitto dell'appartamento", "Del lavoro di Giulia"], a: 0}
  ],
  detail: [
    {q: "Qual è l'appartamento di Giulia?", opts: ["Il 7", "Il 16", "Il 6"], a: 2},
    {q: "Come giudica Giulia il suo ucraino?", opts: ["Dice che parla ancora male", "Dice che parla bene", "Dice che non lo studia più"], a: 0},
    {q: "Dove lavora il figlio di Hanna?", opts: ["A Roma", "A Milano", "A Kyiv"], a: 1},
    {q: "Quale lingua parla il figlio di Hanna?", opts: ["L'inglese", "L'italiano", "Il polacco"], a: 1}
  ],
  vocab: [
    {uk: "А ви хто?", it: "E lei chi è?"},
    {uk: "кварти`ра", it: "appartamento"},
    {uk: "пові`льно", it: "piano, lentamente"},
    {uk: "Молоде`ць!", it: "Bravo! Brava!"},
    {uk: "ще", it: "ancora"},
    {uk: "Так-так.", it: "Sì, sì. (conferma)"},
    {uk: "Та ну!", it: "Ma dai!"}
  ],
  notes: "<p><b>А ви хто?</b> suona brusco in italiano, ma da una signora anziana sul pianerottolo è normale curiosità, non scortesia. Hanna usa <b>ви</b>, la forma di cortesia.</p><p><b>Молоде`ць!</b> è il complimento più comune: «bravo, brava». Vale per uomini e donne, anche adulti.</p><p>Quando qualcuno ti fa un complimento sulla lingua, la risposta modesta è come quella di Giulia: <b>Ой, ні... Ще пога`но.</b></p><p><b>Так-так</b> conferma con insistenza: «sì, sì, proprio così».</p><p>Ascolta l'accento di <b>гово`рите</b> (lei parla) e <b>гово`рить</b> (lui parla): al presente cade sulla seconda sillaba, mentre all'infinito è <b>говори`ти</b>.</p>"
},

/* ===================== l04 — A1, dopo l'unità 9 ===================== */
{
  id: "l04",
  after: 9,
  level: "A1",
  place: "Bar",
  title: "Due amici al bancone",
  intro: "Due amici ordinano al bancone di un piccolo bar vicino all'università.",
  speakers: {A: {name: "Мари`на", sex: "f"}, B: {name: "Богда`н", sex: "m"}, C: {name: "Со`ня", sex: "f"}},
  lines: [
    {s: "A", uk: "Приві`т! Що вам?", it: "Ciao! Cosa vi do?"},
    {s: "B", uk: "Приві`т. Мені` ка`ву з молоко`м.", it: "Ciao. Per me un caffè con latte."},
    {s: "A", uk: "Вели`ку чи мале`ньку?", it: "Grande o piccolo?"},
    {s: "B", uk: "Вели`ку. А ти що?", it: "Grande. E tu che prendi?"},
    {s: "C", uk: "Мені`... чай. Зеле`ний, будь ла`ска.", it: "Per me... un tè. Verde, per favore."},
    {s: "A", uk: "Зеле`ний... Ой, ви`бачте. Ті`льки чо`рний.", it: "Verde... Oh, scusate. C'è solo nero."},
    {s: "C", uk: "Ну... тоді` чо`рний.", it: "Beh... allora nero."},
    {s: "A", uk: "Тут чи з собо`ю?", it: "Qui o da portar via?"},
    {s: "B", uk: "Тут, тут.", it: "Qui, qui."},
    {s: "A", uk: "А ї`сти? Є суп, є сала`т.", it: "E da mangiare? C'è una zuppa, c'è un'insalata."},
    {s: "B", uk: "Ні, дя`кую. Це все.", it: "No, grazie. È tutto."},
    {s: "A", uk: "До`бре. Хвили`нку!", it: "Va bene. Un attimo!"}
  ],
  gist: [
    {q: "Che cosa ordinano da bere?", opts: ["Due tè neri", "Un caffè con latte e un tè verde", "Un caffè con latte e un tè nero"], a: 2},
    {q: "Prendono anche qualcosa da mangiare?", opts: ["No, niente", "Sì, una zuppa", "Sì, un'insalata"], a: 0}
  ],
  detail: [
    {q: "Che misura prende Bohdan?", opts: ["Piccolo", "Grande", "Non lo dice"], a: 1},
    {q: "Che cosa manca al bar?", opts: ["Il latte", "Il tè verde", "Il caffè"], a: 1},
    {q: "Dove bevono?", opts: ["Al bar", "Lo portano via", "Uno al bar e l'altra lo porta via"], a: 0}
  ],
  vocab: [
    {uk: "Що вам?", it: "Cosa vi/le do?"},
    {uk: "Мені` ка`ву.", it: "Per me un caffè."},
    {uk: "з молоко`м", it: "con latte"},
    {uk: "ті`льки", it: "solo, soltanto"},
    {uk: "тоді`", it: "allora, in tal caso"},
    {uk: "Тут чи з собо`ю?", it: "Qui o da portar via?"},
    {uk: "Це все.", it: "È tutto."},
    {uk: "Хвили`нку!", it: "Un attimo!"}
  ],
  notes: "<p>Al bancone si ordina senza verbo: <b>Мені` ка`ву з молоко`м</b>, «a me un caffè con latte». È la forma più comune in assoluto.</p><p><b>Вели`ку чи мале`ньку?</b> concorda con <b>ка`ву</b> (femminile, all'accusativo): la barista non ripete la parola «caffè».</p><p><b>Тут чи з собо`ю?</b> è la domanda fissa di ogni bar: «qui o da portare via?». Prepara la risposta: <b>тут</b> oppure <b>з собо`ю</b>.</p><p><b>Ну... тоді` чо`рний</b>: Sonja accetta il ripiego. <b>Тоді`</b> qui significa «allora, in questo caso».</p><p><b>Тут, тут</b>: ripetere una parola breve è un modo naturale per rispondere in fretta.</p>"
},

/* ===================== l05 — A1, dopo l'unità 10 ===================== */
{
  id: "l05",
  after: 10,
  level: "A1",
  place: "Mercato",
  title: "Pomodori e formaggio",
  intro: "Al mercato coperto, una ragazza si ferma a un banco di verdura e latticini.",
  speakers: {A: {name: "Ната`ля", sex: "f"}, B: {name: "Мар'я`на", sex: "f"}},
  lines: [
    {s: "B", uk: "До`брий день! Скі`льки ко`штують помідо`ри?", it: "Buongiorno! Quanto costano i pomodori?"},
    {s: "A", uk: "Со`рок гри`вень кілогра`м.", it: "Quaranta grivne al chilo."},
    {s: "B", uk: "Со`рок? Ой, до`рого...", it: "Quaranta? Oh, è caro..."},
    {s: "A", uk: "Та ну, до`рого! Ду`же смачні` помідо`ри.", it: "Ma quale caro! Sono pomodori buonissimi."},
    {s: "B", uk: "Ну, до`бре. Да`йте кілогра`м.", it: "Va be'. Me ne dia un chilo."},
    {s: "A", uk: "Ось. Що ще?", it: "Ecco. Che altro?"},
    {s: "B", uk: "Сир. Скі`льки ко`штує сир?", it: "Formaggio. Quanto costa il formaggio?"},
    {s: "A", uk: "Сто два`дцять. Але це кілогра`м.", it: "Centoventi. Però è al chilo."},
    {s: "B", uk: "Тоді` пів кілогра`ма.", it: "Allora mezzo chilo."},
    {s: "A", uk: "До`бре... Все? Сто гри`вень.", it: "Bene... È tutto? Cento grivne."},
    {s: "B", uk: "Мо`жна ка`рткою?", it: "Si può pagare con la carta?"},
    {s: "A", uk: "Ні, ті`льки готі`вка. Ви`бачте.", it: "No, solo contanti. Mi scusi."}
  ],
  gist: [
    {q: "Che cosa compra Mar'jana?", opts: ["Pomodori e pane", "Pomodori e formaggio", "Solo formaggio"], a: 1},
    {q: "Che cosa pensa all'inizio del prezzo dei pomodori?", opts: ["Che è giusto", "Che è basso", "Che è alto"], a: 2}
  ],
  detail: [
    {q: "Quanto costano i pomodori al chilo?", opts: ["40 grivne", "14 grivne", "50 grivne"], a: 0},
    {q: "Quanto formaggio compra?", opts: ["Un chilo", "Mezzo chilo", "Due etti"], a: 1},
    {q: "Quanto paga in tutto?", opts: ["120 grivne", "160 grivne", "100 grivne"], a: 2},
    {q: "Come si può pagare a questo banco?", opts: ["Solo in contanti", "Solo con la carta", "In contanti o con la carta"], a: 0}
  ],
  vocab: [
    {uk: "помідо`ри", it: "pomodori"},
    {uk: "Скі`льки ко`штують...?", it: "Quanto costano...?"},
    {uk: "до`рого", it: "è caro"},
    {uk: "Що ще?", it: "Che altro?"},
    {uk: "пів кілогра`ма", it: "mezzo chilo"},
    {uk: "Мо`жна ка`рткою?", it: "Si può con la carta?"},
    {uk: "ті`льки готі`вка", it: "solo contanti"}
  ],
  notes: "<p>Al mercato il prezzo si dice senza verbo e senza «al»: <b>Со`рок гри`вень кілогра`м</b>, «quaranta grivne (il) chilo».</p><p><b>Та ну, до`рого!</b> — la venditrice ripete la parola della cliente per contestarla: «ma quale caro!». È un modo molto vivo di ribattere.</p><p><b>Пів</b> (mezzo) vuole il genitivo: <b>пів кілогра`ма</b>.</p><p><b>Все?</b> da sola è la domanda «è tutto?». La risposta sarebbe <b>Так, все</b>.</p><p>Nei mercati e nei piccoli banchi capita spesso <b>ті`льки готі`вка</b>: tieni qualche banconota in tasca.</p>"
},

/* ===================== l06 — A1, dopo l'unità 12 ===================== */
{
  id: "l06",
  after: 12,
  level: "A1",
  place: "Taxi",
  title: "In taxi verso il centro",
  intro: "Paolo sale su un taxi la sera. L'autista è chiacchierone.",
  speakers: {A: {name: "Ві`ктор", sex: "m"}, B: {name: "Па`оло", sex: "m"}},
  lines: [
    {s: "A", uk: "До`брий ве`чір! Куди` ї`демо?", it: "Buonasera! Dove andiamo?"},
    {s: "B", uk: "До`брий ве`чір. На Хреща`тик, будь ла`ска. Но`мер вісімна`дцять.", it: "Buonasera. In via Chreščatyk, per favore. Numero diciotto."},
    {s: "A", uk: "До`бре. Ви не з Ки`єва, так?", it: "Va bene. Lei non è di Kyiv, vero?"},
    {s: "B", uk: "Ні, я з Іта`лії.", it: "No, sono italiano."},
    {s: "A", uk: "О! А зві`дки? З Ри`му?", it: "Oh! E di dove? Di Roma?"},
    {s: "B", uk: "Ні, з Міла`на.", it: "No, di Milano."},
    {s: "A", uk: "Міла`н! Футбо`л! Я ду`же люблю` італі`йський футбо`л.", it: "Milano! Il calcio! Io adoro il calcio italiano."},
    {s: "B", uk: "Ага`... А я не ду`же.", it: "Già... Io non tanto."},
    {s: "A", uk: "Ну, нічо`го. А я зі Льво`ва. Але живу` тут.", it: "Be', pazienza. Io sono di Leopoli. Ma vivo qui."},
    {s: "A", uk: "Ну все, ось Хреща`тик. Вісімна`дцять.", it: "Ecco fatto, questo è il Chreščatyk. Il diciotto."},
    {s: "B", uk: "Дя`кую! Скі`льки з ме`не?", it: "Grazie! Quanto le devo?"},
    {s: "A", uk: "Сто со`рок гри`вень. Мо`жна ка`рткою.", it: "Centoquaranta grivne. Si può con la carta."}
  ],
  gist: [
    {q: "Di che cosa parlano durante il viaggio?", opts: ["Del traffico in centro", "Di dove vengono e del calcio", "Del tempo"], a: 1},
    {q: "A Paolo piace il calcio?", opts: ["Non molto", "Moltissimo", "Non lo dice"], a: 0}
  ],
  detail: [
    {q: "A che numero va Paolo?", opts: ["8", "80", "18"], a: 2},
    {q: "Di quale città è Paolo?", opts: ["Roma", "Milano", "Torino"], a: 1},
    {q: "Di dove è l'autista?", opts: ["Di Leopoli", "Di Kyiv", "Di Milano"], a: 0},
    {q: "Quanto costa la corsa?", opts: ["114 grivne", "104 grivne", "140 grivne"], a: 2}
  ],
  vocab: [
    {uk: "Куди` ї`демо?", it: "Dove andiamo? (domanda del tassista)"},
    {uk: "Ви не з Ки`єва, так?", it: "Lei non è di Kyiv, vero?"},
    {uk: "зві`дки", it: "da dove"},
    {uk: "футбо`л", it: "calcio"},
    {uk: "не ду`же", it: "non tanto"},
    {uk: "Нічо`го.", it: "Fa niente, pazienza."},
    {uk: "Скі`льки з ме`не?", it: "Quanto le devo?"}
  ],
  notes: "<p>Il tassista dice <b>Куди` ї`демо?</b>, «dove andiamo?», al plurale: è la formula fissa, non «dove va lei?».</p><p><b>..., так?</b> alla fine di una frase chiede conferma, come il nostro «..., vero?».</p><p><b>з Ки`єва</b>, <b>з Міла`на</b>, <b>з Ри`му</b>: dopo <b>з</b> (da) il nome della città cambia la desinenza. Davanti a due consonanti <b>з</b> diventa <b>зі</b>: <b>зі Льво`ва</b>.</p><p><b>Ну, нічо`го</b> chiude con gentilezza un piccolo disaccordo: «be', pazienza, non importa».</p><p><b>Ну все</b> annuncia che qualcosa è finito: qui, che siete arrivati.</p>"
},

/* ===================== l07 — A2, dopo l'unità 13 ===================== */
{
  id: "l07",
  after: 13,
  level: "A2",
  place: "Al telefono",
  title: "Che fai domani?",
  intro: "Natalka chiama un amico per proporgli qualcosa per il fine settimana.",
  speakers: {A: {name: "Ната`лка", sex: "f"}, B: {name: "Макси`м", sex: "m"}},
  lines: [
    {s: "B", uk: "Алло`?", it: "Pronto?"},
    {s: "A", uk: "Приві`т, це Ната`лка.", it: "Ciao, sono Natalka."},
    {s: "B", uk: "О, приві`т! Шо таке`?", it: "Oh, ciao! Che c'è?"},
    {s: "A", uk: "Слу`хай, ти за`втра працю`єш?", it: "Senti, domani lavori?"},
    {s: "B", uk: "За`втра... це неді`ля?", it: "Domani... è domenica?"},
    {s: "A", uk: "Та ні, субо`та.", it: "Ma no, sabato."},
    {s: "B", uk: "А, субо`та. Ні, не працю`ю. А шо?", it: "Ah, sabato. No, non lavoro. Perché?"},
    {s: "A", uk: "Ході`мо в кіно`? Там нови`й фільм, ду`же ціка`вий.", it: "Andiamo al cinema? C'è un film nuovo, molto interessante."},
    {s: "B", uk: "О, дава`й! О котрі`й?", it: "Oh, dai! A che ora?"},
    {s: "A", uk: "Ну... о сьо`мій?", it: "Mah... alle sette?"},
    {s: "B", uk: "Ой, о сьо`мій ні... Дава`й о восьмі`й.", it: "Oh, alle sette no... Facciamo alle otto."},
    {s: "A", uk: "До`бре, о восьмі`й. Кіно` на Поді`лі, так?", it: "Va bene, alle otto. Il cinema al Podil, giusto?"},
    {s: "B", uk: "Ага`, зна`ю.", it: "Sì, lo conosco."},
    {s: "A", uk: "Ну все, квитки` я ща куплю`.", it: "Bene, i biglietti li compro io adesso."},
    {s: "B", uk: "Су`пер. До за`втра!", it: "Super. A domani!"},
    {s: "A", uk: "Бува`й!", it: "Ciao!"}
  ],
  gist: [
    {q: "Perché Natalka telefona?", opts: ["Per chiedere un favore", "Per spostare un appuntamento", "Per invitare Maksym al cinema"], a: 2},
    {q: "Si mettono d'accordo?", opts: ["Sì, per domani sera", "No, Maksym lavora", "Sì, per domenica mattina"], a: 0}
  ],
  detail: [
    {q: "Che giorno è domani?", opts: ["Domenica", "Sabato", "Venerdì"], a: 1},
    {q: "A che ora si vedono?", opts: ["Alle 7", "Alle 9", "Alle 8"], a: 2},
    {q: "Dove si trova il cinema?", opts: ["Al Podil", "Sul Chreščatyk", "All'Obolon'"], a: 0},
    {q: "Chi compra i biglietti?", opts: ["Maksym", "Natalka", "Li compreranno alla cassa"], a: 1}
  ],
  vocab: [
    {uk: "Алло`?", it: "Pronto? (al telefono)"},
    {uk: "шо", it: "che, cosa (= що, parlato)"},
    {uk: "Шо таке`?", it: "Che c'è?"},
    {uk: "А шо?", it: "Perché? Come mai? (lett. e cosa?)"},
    {uk: "ща", it: "adesso, subito (= за`раз, parlato)"},
    {uk: "Дава`й!", it: "Dai! Va bene! / Facciamo..."},
    {uk: "О котрі`й?", it: "A che ora?"},
    {uk: "квитки`", it: "biglietti"},
    {uk: "Су`пер.", it: "Super, perfetto."}
  ],
  notes: "<p><b>Шо</b> è la pronuncia parlata di <b>що</b>: la si sente ovunque a Kyiv, anche da persone istruite. Scrivendo si usa <b>що</b>.</p><p><b>Ща</b> è la forma ridotta di <b>за`раз</b> (adesso): <b>я ща куплю`</b> = «li compro subito».</p><p><b>А шо?</b> risponde a una domanda con un'altra domanda: «perché me lo chiedi?». È il modo naturale per dire «come mai?».</p><p><b>Дава`й</b> ha due usi: da solo è un «dai, ci sto!»; con un complemento propone qualcosa: <b>Дава`й о восьмі`й</b>, «facciamo alle otto».</p><p><b>Та ні</b> corregge con tono amichevole: «ma no».</p><p>Al telefono si risponde <b>Алло`?</b> (anche <b>Так?</b> o <b>Слу`хаю</b>).</p>"
},

/* ===================== l08 — A2, dopo l'unità 14 ===================== */
{
  id: "l08",
  after: 14,
  level: "A2",
  place: "Panetteria",
  title: "Il pane di ieri",
  intro: "Andrij torna nella panetteria sotto casa: cerca un pane che ha comprato il giorno prima.",
  speakers: {A: {name: "Окса`на", sex: "f"}, B: {name: "Андрі`й", sex: "m"}},
  lines: [
    {s: "A", uk: "До`брий день! Шо вам?", it: "Buongiorno! Che cosa le do?"},
    {s: "B", uk: "До`брий. Слу`хайте, вчо`ра тут був таки`й хліб... чо`рний, кру`глий.", it: "Buongiorno. Senta, ieri qui c'era un pane... nero, rotondo."},
    {s: "A", uk: "А, жи`тній?", it: "Ah, quello di segale?"},
    {s: "B", uk: "Мабу`ть. Ду`же смачни`й.", it: "Forse. Buonissimo."},
    {s: "A", uk: "Ой, а жи`тнього вже нема`. Все купи`ли вра`нці.", it: "Oh, quello di segale non c'è più. L'hanno comprato tutto stamattina."},
    {s: "B", uk: "Шо, вже нема`? Блін...", it: "Come, non c'è più? Accidenti..."},
    {s: "A", uk: "Ну, є бі`лий. Сві`жий.", it: "Be', c'è il bianco. Fresco."},
    {s: "B", uk: "Бі`лий... Не зна`ю. А за`втра жи`тній бу`де?", it: "Bianco... Non so. E domani quello di segale ci sarà?"},
    {s: "A", uk: "Бу`де. Ті`льки тре прийти` ра`но. Учо`ра о дев'я`тій вже все купи`ли.", it: "Sì. Solo che bisogna venire presto. Ieri alle nove avevano già comprato tutto."},
    {s: "B", uk: "О дев'я`тій? Ого`.", it: "Alle nove? Caspita."},
    {s: "A", uk: "Ага`. Лю`ди ду`же лю`блять.", it: "Eh sì. Alla gente piace tantissimo."},
    {s: "B", uk: "Ну до`бре. Тоді` сього`дні — бі`лий.", it: "Va bene. Allora oggi il bianco."},
    {s: "A", uk: "Ось. Со`рок дві гри`вні.", it: "Ecco. Quarantadue grivne."},
    {s: "B", uk: "Ка`рткою мо`жна?", it: "Posso pagare con la carta?"},
    {s: "A", uk: "Так, ось тут.", it: "Sì, qui."},
    {s: "B", uk: "Дя`кую. До за`втра!", it: "Grazie. A domani!"}
  ],
  gist: [
    {q: "Che cosa cerca Andrij?", opts: ["Una torta per un compleanno", "Il pane di segale che ha comprato ieri", "Il pane bianco"], a: 1},
    {q: "Come finisce?", opts: ["Compra il pane bianco e pensa di tornare domani", "Trova l'ultimo pane di segale", "Se ne va senza comprare niente"], a: 0}
  ],
  detail: [
    {q: "Com'era il pane di ieri?", opts: ["Bianco e lungo", "Nero e lungo", "Nero e rotondo"], a: 2},
    {q: "A che ora ieri il pane era già finito?", opts: ["Alle 9", "Alle 7", "Alle 10"], a: 0},
    {q: "Quanto paga Andrij?", opts: ["24 grivne", "42 grivne", "52 grivne"], a: 1},
    {q: "Come paga?", opts: ["In contanti", "Non paga, passerà domani", "Con la carta"], a: 2}
  ],
  vocab: [
    {uk: "кру`глий", it: "rotondo"},
    {uk: "жи`тній хліб", it: "pane di segale"},
    {uk: "мабу`ть", it: "forse, probabilmente"},
    {uk: "нема`", it: "non c'è (parlato, = нема`є)"},
    {uk: "блін", it: "accidenti (leggero)"},
    {uk: "сві`жий", it: "fresco"},
    {uk: "тре", it: "bisogna (= тре`ба, parlato)"},
    {uk: "Ого`.", it: "Caspita. Accidenti."}
  ],
  notes: "<p><b>Тре</b> è la forma ridotta di <b>тре`ба</b> (bisogna): <b>тре прийти` ра`но</b> = «bisogna venire presto». Nel parlato veloce è normalissima.</p><p><b>Нема`</b> è la variante parlata di <b>нема`є</b> (non c'è). Vuole il genitivo: <b>жи`тнього нема`</b>.</p><p><b>Шо, вже нема`?</b> — Andrij ripete la notizia con stupore: è il modo naturale di reagire a una delusione.</p><p><b>Все купи`ли</b> — «hanno comprato tutto»: senza soggetto, la terza persona plurale significa «la gente, qualcuno».</p><p><b>Блін</b> è un'imprecazione leggera, accettabile tra adulti ma non in contesti formali. <b>Ого`</b> esprime sorpresa.</p><p>Il prezzo: <b>со`рок дві гри`вні</b>. Dopo 2, 3, 4 si dice <b>гри`вні</b>; dopo 5 e oltre <b>гри`вень</b>.</p>"
},

/* ===================== l09 — A2, dopo l'unità 16 ===================== */
{
  id: "l09",
  after: 16,
  level: "A2",
  place: "Supermercato",
  title: "Alla cassa",
  intro: "Oleh paga alla cassa del supermercato. A un certo punto qualcosa non gli torna.",
  speakers: {A: {name: "Світла`на", sex: "f"}, B: {name: "Оле`г", sex: "m"}},
  lines: [
    {s: "A", uk: "До`брий день. Паке`т тре?", it: "Buongiorno. Le serve un sacchetto?"},
    {s: "B", uk: "Ні, дя`кую, у ме`не є.", it: "No, grazie, ce l'ho."},
    {s: "A", uk: "Ка`ртка магази`ну є?", it: "Ha la carta del negozio?"},
    {s: "B", uk: "Шо? А, ні, нема`.", it: "Come? Ah, no, non ce l'ho."},
    {s: "A", uk: "Так... хліб, сир, молоко`, дві пля`шки води`...", it: "Allora... pane, formaggio, latte, due bottiglie d'acqua..."},
    {s: "B", uk: "Ой, чека`йте. Скі`льки вода`?", it: "Oh, aspetti. Quanto costa l'acqua?"},
    {s: "A", uk: "Два`дцять ві`сім.", it: "Ventotto."},
    {s: "B", uk: "Як два`дцять ві`сім? На поли`ці — два`дцять два.", it: "Come ventotto? Sullo scaffale c'è scritto ventidue."},
    {s: "A", uk: "Та ну? Ща, хвили`нку...", it: "Davvero? Un attimo..."},
    {s: "A", uk: "А, так, є а`кція. Два`дцять два. Ви`бачте.", it: "Ah, sì, c'è l'offerta. Ventidue. Mi scusi."},
    {s: "B", uk: "Та нічо`го.", it: "Ma niente, si figuri."},
    {s: "A", uk: "Ра`зом сто трина`дцять гри`вень.", it: "In tutto centotredici grivne."},
    {s: "B", uk: "Ка`рткою.", it: "Con la carta."},
    {s: "A", uk: "Ось тут, будь ла`ска... Чек тре?", it: "Qui, prego... Vuole lo scontrino?"},
    {s: "B", uk: "Ні, не тре. Дя`кую!", it: "No, non serve. Grazie!"},
    {s: "A", uk: "Га`рного дня!", it: "Buona giornata!"}
  ],
  gist: [
    {q: "Qual è il problema alla cassa?", opts: ["Il prezzo dell'acqua non corrisponde a quello dello scaffale", "Oleh non ha abbastanza soldi", "La carta di Oleh non funziona"], a: 0},
    {q: "Come si risolve?", opts: ["Oleh lascia l'acqua", "La cassiera controlla e applica l'offerta", "Chiamano il direttore"], a: 1}
  ],
  detail: [
    {q: "Quante bottiglie d'acqua compra Oleh?", opts: ["Una", "Tre", "Due"], a: 2},
    {q: "Quanto costa l'acqua con l'offerta?", opts: ["22 grivne", "28 grivne", "12 grivne"], a: 0},
    {q: "Quanto paga in tutto?", opts: ["130 grivne", "113 grivne", "103 grivne"], a: 1},
    {q: "Che cosa rifiuta Oleh?", opts: ["Il sacchetto e lo scontrino", "Solo lo scontrino", "La carta del negozio e il sacchetto"], a: 0}
  ],
  vocab: [
    {uk: "паке`т", it: "sacchetto, busta"},
    {uk: "Паке`т тре?", it: "Le serve un sacchetto?"},
    {uk: "ка`ртка магази`ну", it: "carta fedeltà del negozio"},
    {uk: "поли`ця", it: "scaffale"},
    {uk: "а`кція", it: "offerta, promozione"},
    {uk: "Та нічо`го.", it: "Ma niente, si figuri."},
    {uk: "ра`зом", it: "in tutto (qui); insieme"},
    {uk: "чек", it: "scontrino"},
    {uk: "Га`рного дня!", it: "Buona giornata!"}
  ],
  notes: "<p>Alla cassa le domande sono sempre le stesse, e velocissime: <b>Паке`т тре?</b>, <b>Ка`ртка магази`ну є?</b>, <b>Чек тре?</b>. Basta rispondere <b>Ні, дя`кую</b> o <b>Ні, не тре</b>.</p><p><b>Тре</b> = <b>тре`ба</b> (serve, bisogna), forma ridotta del parlato. <b>Ща</b> = <b>за`раз</b>.</p><p><b>Як два`дцять ві`сім?</b> — <b>як</b> + la parola dell'altro esprime incredulità: «come, ventotto?».</p><p><b>дві пля`шки води`</b>: dopo <b>пля`шка</b> il contenuto va al genitivo (<b>вода`</b> → <b>води`</b>).</p><p><b>Та нічо`го</b> è la risposta cortese a una scusa: «ma niente, non fa niente».</p><p><b>Ра`зом</b> alla cassa significa «in totale».</p>"
},

/* ===================== l10 — A2, dopo l'unità 17 ===================== */
{
  id: "l10",
  after: 17,
  level: "A2",
  place: "Davanti all'ufficio",
  title: "Che tempo farà?",
  intro: "Due colleghi si incontrano all'ingresso dell'ufficio in una giornata d'autunno.",
  speakers: {A: {name: "Ле`ся", sex: "f"}, B: {name: "Бори`с", sex: "m"}},
  lines: [
    {s: "A", uk: "Ну і пого`да... Ти ба`чив?", it: "Che tempo... Hai visto?"},
    {s: "B", uk: "Ага`. Дощ, ві`тер, хо`лодно... Жах.", it: "Sì. Pioggia, vento, freddo... Un disastro."},
    {s: "A", uk: "А на вихідні` шо ка`жуть?", it: "E per il fine settimana cosa dicono?"},
    {s: "B", uk: "Ка`жуть, у субо`ту бу`де со`нячно. І те`пло, гра`дусів п'ятна`дцять.", it: "Dicono che sabato ci sarà il sole. E caldo, sui quindici gradi."},
    {s: "A", uk: "Та ну! Серйо`зно?", it: "Ma dai! Sul serio?"},
    {s: "B", uk: "Ну, так пи`шуть. А в неді`лю — зно`ву дощ.", it: "Be', così scrivono. E domenica di nuovo pioggia."},
    {s: "A", uk: "О, то в субо`ту ми, мо`же, пої`демо за мі`сто.", it: "Oh, allora sabato forse andiamo fuori città."},
    {s: "B", uk: "Куди`?", it: "Dove?"},
    {s: "A", uk: "Ще не зна`ю. Мо`же, на Дніпро`. Якшо` бу`де со`нце.", it: "Non lo so ancora. Forse sul Dnipro. Se c'è il sole."},
    {s: "B", uk: "Кла`сно. А я в субо`ту працю`ю.", it: "Bello. Io invece sabato lavoro."},
    {s: "A", uk: "Ой, шко`да. А в неді`лю шо бу`деш роби`ти?", it: "Oh, peccato. E domenica che farai?"},
    {s: "B", uk: "У неді`лю? Дощ... Бу`ду вдо`ма. Фі`льми, чай. Ну, шо зро`биш.", it: "Domenica? Piove... Starò a casa. Film, tè. Be', che ci vuoi fare."},
    {s: "A", uk: "Ну, теж непога`но.", it: "Be', non è male neanche così."},
    {s: "B", uk: "Ага`. Ну все, я пішо`в. Бува`й!", it: "Già. Bene, io vado. Ciao!"}
  ],
  gist: [
    {q: "Di che cosa parlano?", opts: ["Di un viaggio all'estero", "Di un film visto al cinema", "Del tempo e dei programmi per il fine settimana"], a: 2},
    {q: "Che tempo fa oggi?", opts: ["Brutto: pioggia, vento e freddo", "Sole e caldo", "Nevica"], a: 0}
  ],
  detail: [
    {q: "Che tempo prevedono per sabato?", opts: ["Pioggia, circa 15 gradi", "Sole, circa 15 gradi", "Sole, circa 25 gradi"], a: 1},
    {q: "Dove vorrebbe andare Lesja sabato?", opts: ["In montagna", "Al cinema", "Sul Dnipro"], a: 2},
    {q: "Che cosa fa Borys sabato?", opts: ["Lavora", "Va fuori città", "Resta a casa"], a: 0},
    {q: "Che cosa farà Borys domenica?", opts: ["Lavorerà", "Starà a casa con film e tè", "Andrà sul Dnipro"], a: 1}
  ],
  vocab: [
    {uk: "Ну і пого`да!", it: "Che tempo! (con disappunto)"},
    {uk: "Жах.", it: "Un disastro, che orrore."},
    {uk: "ка`жуть", it: "dicono"},
    {uk: "гра`дусів п'ятна`дцять", it: "sui quindici gradi"},
    {uk: "зно`ву", it: "di nuovo"},
    {uk: "за мі`сто", it: "fuori città"},
    {uk: "якшо`", it: "se (= якщо`, parlato)"},
    {uk: "Шко`да.", it: "Peccato."},
    {uk: "Шо зро`биш.", it: "Che ci vuoi fare."}
  ],
  notes: "<p><b>Ну і пого`да...</b> — <b>ну і</b> + nome è un'esclamazione: «ma che tempo!». Di solito è negativa.</p><p><b>Гра`дусів п'ятна`дцять</b>: mettendo il numero <b>dopo</b> il nome si esprime un'approssimazione, «circa quindici gradi».</p><p><b>Якшо`</b> è la pronuncia parlata di <b>якщо`</b> (se), come <b>шо</b> per <b>що</b>.</p><p><b>Мо`же</b> (lett. «può») nel parlato significa «forse»: <b>Мо`же, на Дніпро`</b>.</p><p><b>Шо зро`биш</b> — «che ci puoi fare»: rassegnazione davanti a qualcosa che non dipende da noi, come la pioggia.</p><p><b>Я пішо`в</b> — al passato, ma significa «io vado, me ne vado adesso». È il modo tipico di congedarsi.</p>"
},

/* ===================== l11 — A2, dopo l'unità 19 ===================== */
{
  id: "l11",
  after: 19,
  level: "A2",
  place: "Ristorante",
  title: "Varenyky per due",
  intro: "Olja e Roman cenano in un ristorante di cucina ucraina sul Podil.",
  speakers: {A: {name: "Дмитро`", sex: "m"}, B: {name: "О`ля", sex: "f"}, C: {name: "Рома`н", sex: "m"}},
  lines: [
    {s: "A", uk: "До`брий ве`чір. Ви вже ви`брали?", it: "Buonasera. Avete già scelto?"},
    {s: "B", uk: "Ще ні... А шо ви ра`дите?", it: "Non ancora... Lei che cosa consiglia?"},
    {s: "A", uk: "Варе`ники. Є з карто`плею, з м'я`сом, з ви`шнею.", it: "I varenyky. Ci sono con le patate, con la carne, con le amarene."},
    {s: "B", uk: "Мені` з карто`плею. І борщ.", it: "Per me con le patate. E un boršč."},
    {s: "A", uk: "Борщ вели`кий чи мале`нький?", it: "Il boršč grande o piccolo?"},
    {s: "B", uk: "Мале`нький, будь ла`ска.", it: "Piccolo, per favore."},
    {s: "C", uk: "А шо у вас з м'я`сом? Ну, не варе`ники.", it: "E di carne cosa avete? Cioè, non varenyky."},
    {s: "A", uk: "Котле`та по-ки`ївськи. Ду`же ра`джу.", it: "Il pollo alla Kyiv. Lo consiglio molto."},
    {s: "C", uk: "О, дава`й... то`бто да`йте, да`йте.", it: "Oh, dai... cioè, me lo porti, sì."},
    {s: "A", uk: "А пи`ти шо бу`дете?", it: "E da bere che cosa prendete?"},
    {s: "B", uk: "Мені` во`ду. Без га`зу.", it: "Per me acqua. Naturale."},
    {s: "C", uk: "А мені` пи`во.", it: "E per me una birra."},
    {s: "A", uk: "До`бре. Ща бу`де.", it: "Bene. Arriva subito."},
    {s: "C", uk: "Перепро`шую! Раху`нок, будь ла`ска.", it: "Scusi! Il conto, per favore."},
    {s: "A", uk: "Так... Ра`зом п'ятсо`т со`рок гри`вень.", it: "Allora... In tutto cinquecentoquaranta grivne."},
    {s: "C", uk: "Ка`рткою мо`жна?", it: "Si può con la carta?"},
    {s: "A", uk: "Звича`йно. Ось, будь ла`ска.", it: "Certo. Ecco, prego."},
    {s: "B", uk: "Дя`кую! Все було` ду`же сма`чно.", it: "Grazie! Era tutto buonissimo."}
  ],
  gist: [
    {q: "Che cosa ordinano da mangiare?", opts: ["Varenyky con la carne e un boršč grande", "Varenyky con le patate, un boršč piccolo e il pollo alla Kyiv", "Solo boršč e insalata"], a: 1},
    {q: "Com'è andata la cena, secondo Olja?", opts: ["Tutto buonissimo", "Troppo cara", "Servizio lento"], a: 0}
  ],
  detail: [
    {q: "Con che ripieno prende i varenyky Olja?", opts: ["Carne", "Amarene", "Patate"], a: 2},
    {q: "Che cosa beve Olja?", opts: ["Acqua naturale", "Acqua frizzante", "Birra"], a: 0},
    {q: "Perché Roman si corregge?", opts: ["Ha sbagliato piatto", "Ha dato del tu al cameriere e passa al lei", "Ha sbagliato il prezzo"], a: 1},
    {q: "Quanto spendono?", opts: ["450 grivne", "504 grivne", "540 grivne"], a: 2}
  ],
  vocab: [
    {uk: "Ви вже ви`брали?", it: "Avete già scelto?"},
    {uk: "Що ви ра`дите?", it: "Che cosa consiglia?"},
    {uk: "з карто`плею, з ви`шнею", it: "con le patate, con le amarene"},
    {uk: "котле`та по-ки`ївськи", it: "pollo alla Kyiv (cotoletta ripiena di burro)"},
    {uk: "то`бто", it: "cioè"},
    {uk: "без га`зу", it: "naturale (lett. senza gas)"},
    {uk: "пи`во", it: "birra"},
    {uk: "Ща бу`де.", it: "Arriva subito."},
    {uk: "Перепро`шую!", it: "Mi scusi! (per chiamare qualcuno)"}
  ],
  notes: "<p>Con lo strumentale si dice il ripieno: <b>варе`ники з карто`плею</b>, <b>з м'я`сом</b>, <b>з ви`шнею</b>. Nel parlato il nome si sottintende: <b>Мені` з карто`плею</b>.</p><p><b>Дава`й... то`бто да`йте</b>: Roman parte con il «tu» colloquiale (<b>дава`й</b>) e si corregge subito con il «lei» (<b>да`йте</b>) perché parla con un cameriere. Errore comune anche tra ucraini.</p><p><b>Ща бу`де</b> — «arriva subito»: <b>ща</b> = <b>за`раз</b>.</p><p><b>Перепро`шую!</b> è il modo cortese per attirare l'attenzione del cameriere, meglio di «Офіціа`нте!».</p><p><b>А пи`ти шо бу`дете?</b> — lett. «e da bere cosa sarete (a bere)?»: è la domanda standard del cameriere.</p>"
},

/* ===================== l12 — A2, dopo l'unità 21 ===================== */
{
  id: "l12",
  after: 21,
  level: "A2",
  place: "Farmacia",
  title: "Mal di gola",
  intro: "Danylo non sta bene ed entra in una farmacia vicino alla metro.",
  speakers: {A: {name: "Людми`ла", sex: "f"}, B: {name: "Дани`ло", sex: "m"}},
  lines: [
    {s: "A", uk: "До`брий день. Слу`хаю вас.", it: "Buongiorno. Mi dica."},
    {s: "B", uk: "До`брий. У ме`не го`рло боли`ть... І ка`шель.", it: "Buongiorno. Ho mal di gola... E la tosse."},
    {s: "A", uk: "Температу`ра є?", it: "Ha la febbre?"},
    {s: "B", uk: "Учо`ра була`, три`дцять ві`сім. Сього`дні не зна`ю, не мі`ряв.", it: "Ieri sì, trentotto. Oggi non so, non l'ho misurata."},
    {s: "A", uk: "Я`сно. Ось табле`тки для го`рла. Три ра`зи на день.", it: "Capito. Ecco delle pastiglie per la gola. Tre volte al giorno."},
    {s: "B", uk: "Три ра`зи... До ї`жі чи пі`сля?", it: "Tre volte... Prima o dopo i pasti?"},
    {s: "A", uk: "Пі`сля ї`жі. І пи`йте бага`то те`плого ча`ю.", it: "Dopo i pasti. E beva molto tè caldo."},
    {s: "B", uk: "Ага`. А шось від ка`шлю є?", it: "Va bene. E qualcosa per la tosse c'è?"},
    {s: "A", uk: "Є сиро`п. Ось цей — сто шістдеся`т, а цей — дев'яно`сто.", it: "C'è lo sciroppo. Questo costa centosessanta, e questo novanta."},
    {s: "B", uk: "А яка` рі`зниця?", it: "E che differenza c'è?"},
    {s: "A", uk: "Че`сно? Ті`льки ціна`.", it: "Sinceramente? Solo il prezzo."},
    {s: "B", uk: "Тоді` за дев'яно`сто.", it: "Allora quello da novanta."},
    {s: "A", uk: "До`бре. Табле`тки — сто два`дцять, сиро`п — дев'яно`сто. Ра`зом дві`сті де`сять.", it: "Bene. Le pastiglie centoventi, lo sciroppo novanta. In tutto duecentodieci."},
    {s: "B", uk: "Ось, ка`рткою.", it: "Ecco, con la carta."},
    {s: "A", uk: "Дя`кую. І якшо` за`втра температу`ра — тре до лі`каря, до`бре?", it: "Grazie. E se domani ha la febbre, deve andare dal medico, d'accordo?"},
    {s: "B", uk: "Так, зрозумі`ло. Дя`кую!", it: "Sì, ho capito. Grazie!"},
    {s: "A", uk: "Оду`жуйте!", it: "Si rimetta presto!"}
  ],
  gist: [
    {q: "Che problemi ha Danylo?", opts: ["Mal di testa e mal di schiena", "Mal di gola e tosse", "Mal di pancia"], a: 1},
    {q: "Che cosa gli consiglia la farmacista se domani ha la febbre?", opts: ["Di prendere più pastiglie", "Di restare a letto", "Di andare dal medico"], a: 2}
  ],
  detail: [
    {q: "Quanta febbre aveva ieri?", opts: ["38", "37", "39"], a: 0},
    {q: "Come deve prendere le pastiglie?", opts: ["Due volte al giorno, prima dei pasti", "Tre volte al giorno, dopo i pasti", "Tre volte al giorno, prima dei pasti"], a: 1},
    {q: "Quale sciroppo sceglie?", opts: ["Quello da 160 grivne", "Non prende lo sciroppo", "Quello da 90 grivne"], a: 2},
    {q: "Quanto paga in tutto?", opts: ["210 grivne", "250 grivne", "120 grivne"], a: 0}
  ],
  vocab: [
    {uk: "Слу`хаю вас.", it: "Mi dica. (lett. la ascolto)"},
    {uk: "не мі`ряв", it: "non l'ho misurata"},
    {uk: "три ра`зи на день", it: "tre volte al giorno"},
    {uk: "до ї`жі / пі`сля ї`жі", it: "prima / dopo i pasti"},
    {uk: "шось", it: "qualcosa (= щось, parlato)"},
    {uk: "сиро`п від ка`шлю", it: "sciroppo per la tosse"},
    {uk: "Яка` рі`зниця?", it: "Che differenza c'è?"},
    {uk: "Че`сно?", it: "Sinceramente?"},
    {uk: "Оду`жуйте!", it: "Si rimetta presto!"}
  ],
  notes: "<p><b>Слу`хаю вас</b> — «la ascolto»: è la formula con cui farmacisti, impiegati e commessi invitano a parlare.</p><p><b>Шось</b> = <b>щось</b> (qualcosa), e <b>якшо`</b> = <b>якщо`</b> (se): la <b>щ</b> nel parlato rapido diventa spesso <b>ш</b>.</p><p>Il rimedio «contro» qualcosa si dice con <b>від</b> + genitivo: <b>сиро`п від ка`шлю</b>, <b>табле`тки від головно`го бо`лю</b>. Per la parte del corpo si usa <b>для</b>: <b>табле`тки для го`рла</b>.</p><p><b>Тре до лі`каря</b>: manca il verbo di moto, ma è chiarissimo: «bisogna (andare) dal medico».</p><p><b>Оду`жуйте!</b> è l'augurio standard a chi è malato.</p>"
},

/* ===================== l13 — A2, dopo l'unità 22 ===================== */
{
  id: "l13",
  after: 22,
  level: "A2",
  place: "Strada e metro",
  title: "Dov'è la metro?",
  intro: "Katja chiede a un passante dov'è la metro, poi va alla cassa della stazione.",
  speakers: {A: {name: "Степа`н", sex: "m"}, B: {name: "Ка`тя", sex: "f"}, C: {name: "Ла`риса", sex: "f"}},
  lines: [
    {s: "B", uk: "Перепро`шую, а де тут метро`?", it: "Mi scusi, dov'è la metro qui?"},
    {s: "A", uk: "Метро`? Іді`ть пря`мо, до світлофо`ра.", it: "La metro? Vada dritto, fino al semaforo."},
    {s: "B", uk: "До світлофо`ра... Ага`.", it: "Fino al semaforo... Sì."},
    {s: "A", uk: "По`тім лі`воруч. Там поба`чите — вели`ка бу`ква «М».", it: "Poi a sinistra. Lì vedrà una grande lettera «M»."},
    {s: "B", uk: "Це дале`ко?", it: "È lontano?"},
    {s: "A", uk: "Та ні, хвили`н п'ять пі`шки.", it: "Ma no, cinque minuti a piedi, più o meno."},
    {s: "B", uk: "Дя`кую!", it: "Grazie!"},
    {s: "B", uk: "До`брий день. Мені` квито`к. Оди`н.", it: "Buongiorno. Un biglietto, per favore. Uno."},
    {s: "C", uk: "Ві`сім гри`вень. Але мо`жна про`сто ка`рткою, на вхо`ді.", it: "Otto grivne. Ma si può anche pagare direttamente con la carta, all'ingresso."},
    {s: "B", uk: "Шо, ба`нківською ка`рткою?", it: "Cioè, con la carta di credito?"},
    {s: "C", uk: "Ага`. Приклада`єте — і все.", it: "Sì. La avvicina e basta."},
    {s: "B", uk: "О, кла`сно. А мені` тре на Золоті` воро`та. Це дале`ко?", it: "Oh, comodo. E io devo andare alla Porta d'Oro. È lontano?"},
    {s: "C", uk: "Ні. Переса`дка на «Театра`льній», і по`тім одна` ста`нція.", it: "No. Cambio a «Teatral'na» e poi una fermata."},
    {s: "B", uk: "На «Театра`льній»... Зрозумі`ло. Дя`кую!", it: "A «Teatral'na»... Capito. Grazie!"},
    {s: "C", uk: "Нема` за що.", it: "Di niente."}
  ],
  gist: [
    {q: "Che cosa chiede Katja per strada?", opts: ["La strada per la metro", "Dove comprare una carta della metro", "La strada per la Porta d'Oro"], a: 0},
    {q: "Che cosa scopre alla cassa?", opts: ["Che i biglietti sono finiti", "Che la metro è chiusa", "Che può pagare con la carta bancaria all'ingresso"], a: 2}
  ],
  detail: [
    {q: "Che strada deve fare per arrivare alla metro?", opts: ["Dritto fino al semaforo, poi a destra", "Dritto fino al semaforo, poi a sinistra", "Subito a sinistra, poi dritto"], a: 1},
    {q: "Quanto ci vuole a piedi?", opts: ["Circa 5 minuti", "Circa 15 minuti", "Circa 2 minuti"], a: 0},
    {q: "Quanto costa un biglietto?", opts: ["18 grivne", "80 grivne", "8 grivne"], a: 2},
    {q: "Dove deve cambiare linea?", opts: ["A Teatral'na", "A Chreščatyk", "Non deve cambiare"], a: 0}
  ],
  vocab: [
    {uk: "Перепро`шую...", it: "Mi scusi... (per fermare qualcuno)"},
    {uk: "до світлофо`ра", it: "fino al semaforo"},
    {uk: "хвили`н п'ять", it: "cinque minuti circa"},
    {uk: "на вхо`ді", it: "all'ingresso"},
    {uk: "ба`нківська ка`ртка", it: "carta bancaria"},
    {uk: "приклада`ти", it: "avvicinare, appoggiare (la carta)"},
    {uk: "переса`дка", it: "cambio (di linea)"},
    {uk: "ста`нція", it: "stazione, fermata della metro"},
    {uk: "Нема` за що.", it: "Di niente."}
  ],
  notes: "<p>Per fermare un passante si usa <b>Перепро`шую</b> o <b>Ви`бачте</b>, seguito subito dalla domanda: <b>а де тут метро`?</b>. La <b>а</b> iniziale rende la domanda più morbida.</p><p><b>Хвили`н п'ять</b>: come <b>гра`дусів п'ятна`дцять</b>, il numero messo dopo il nome indica una stima, «cinque minuti circa».</p><p><b>Шо, ба`нківською ка`рткою?</b> — <b>шо</b> all'inizio chiede conferma con un po' di sorpresa: «cioè, proprio con la carta?».</p><p><b>Тре на Золоті` воро`та</b> — «devo andare alla Porta d'Oro»: il verbo di moto si sottintende. <b>Тре</b> = <b>тре`ба</b>.</p><p>Nella metro di Kyiv la fermata si chiama <b>ста`нція</b>; per gli autobus si dice <b>зупи`нка</b>.</p>"
},

/* ===================== l14 — A2, dopo l'unità 24 ===================== */
{
  id: "l14",
  after: 24,
  level: "A2",
  place: "Negozio di telefonia",
  title: "Una SIM ucraina",
  intro: "Marco è appena arrivato a Kyiv. Con un'amica entra in un negozio di telefonia.",
  speakers: {A: {name: "Ю`ля", sex: "f"}, B: {name: "Ма`рко", sex: "m"}, C: {name: "Іри`на", sex: "f"}},
  lines: [
    {s: "B", uk: "Ді`вчино, ви`бачте... Мені` тре сім-ка`ртку.", it: "Signorina, scusi... Mi serve una SIM."},
    {s: "A", uk: "Так, без пробле`м.", it: "Sì, nessun problema."},
    {s: "B", uk: "Па`спорт тре?", it: "Serve il passaporto?"},
    {s: "A", uk: "Ні, не тре.", it: "No, non serve."},
    {s: "C", uk: "Ба`чиш, Ма`рку? Я ж каза`ла.", it: "Visto, Marco? Te l'avevo detto."},
    {s: "A", uk: "Вам бага`то інтерне`ту?", it: "Le serve molto internet?"},
    {s: "B", uk: "Так, ду`же бага`то. Я тут на мі`сяць... мо`же, на два.", it: "Sì, moltissimo. Sono qui per un mese... forse due."},
    {s: "A", uk: "Тоді` ось цей тари`ф. Інтерне`т — скі`льки хо`чете. Дві`сті п'ятдеся`т гри`вень на мі`сяць.", it: "Allora questa tariffa. Internet quanto ne vuole. Duecentocinquanta grivne al mese."},
    {s: "B", uk: "Дві`сті п'ятдеся`т... Норма`льно. А дзвони`ти в Іта`лію?", it: "Duecentocinquanta... Va bene. E per chiamare in Italia?"},
    {s: "A", uk: "Це окре`мо. І ду`же до`рого, че`сно.", it: "Quello è a parte. E costa molto, sinceramente."},
    {s: "C", uk: "Та наві`що? Є ж інтерне`т!", it: "Ma a che serve? C'è internet!"},
    {s: "B", uk: "А, ну так. До`бре, беру`.", it: "Ah, già. Va bene, la prendo."},
    {s: "A", uk: "Ща я вста`влю... Так. Працю`є?", it: "Adesso la inserisco... Ecco. Funziona?"},
    {s: "B", uk: "Так... О, є інтерне`т!", it: "Sì... Oh, c'è internet!"},
    {s: "A", uk: "Ра`зом із сім-ка`рткою — дві`сті сімдеся`т.", it: "In tutto, con la SIM, duecentosettanta."},
    {s: "B", uk: "Ка`рткою мо`жна?", it: "Si può con la carta?"},
    {s: "A", uk: "Мо`жна. Ну все, гото`во. Щасли`во!", it: "Sì. Ecco fatto. Buona fortuna, arrivederci!"},
    {s: "C", uk: "Дя`кую! Ході`мо, Ма`рку.", it: "Grazie! Andiamo, Marco."}
  ],
  gist: [
    {q: "Che cosa compra Marco?", opts: ["Un telefono nuovo", "Una ricarica per la SIM italiana", "Una SIM ucraina con molto internet"], a: 2},
    {q: "Che cosa pensa Iryna delle chiamate in Italia?", opts: ["Che si può chiamare via internet", "Che conviene una tariffa speciale", "Che costano poco"], a: 0}
  ],
  detail: [
    {q: "Per comprare la SIM serve il passaporto?", opts: ["Sì", "No", "Solo per gli stranieri"], a: 1},
    {q: "Per quanto tempo resta Marco?", opts: ["Una settimana", "Un mese o forse due", "Un anno"], a: 1},
    {q: "Quanto costa la tariffa al mese?", opts: ["200 grivne", "270 grivne", "250 grivne"], a: 2},
    {q: "Quanto paga in tutto oggi?", opts: ["250 grivne", "207 grivne", "270 grivne"], a: 2}
  ],
  vocab: [
    {uk: "Ді`вчино!", it: "Signorina! (per rivolgersi a una giovane donna)"},
    {uk: "сім-ка`ртка", it: "SIM"},
    {uk: "Без пробле`м.", it: "Nessun problema."},
    {uk: "Я ж каза`ла.", it: "Te l'avevo detto."},
    {uk: "тари`ф", it: "tariffa, piano"},
    {uk: "окре`мо", it: "a parte"},
    {uk: "наві`що", it: "a che scopo, perché mai"},
    {uk: "Беру`.", it: "La prendo."},
    {uk: "Щасли`во!", it: "Buona fortuna! Arrivederci! (congedo cordiale)"}
  ],
  notes: "<p>Il vocativo nel parlato: <b>Ді`вчино!</b> per chiamare una commessa giovane, <b>Ма`рку!</b> per Marco. Sono forme normalissime, non solenni.</p><p><b>Тре</b> = <b>тре`ба</b>: <b>Мені` тре сім-ка`ртку</b>, <b>Па`спорт тре?</b>. <b>Ща</b> = <b>за`раз</b>.</p><p>La particella <b>ж</b> dà enfasi: <b>Я ж каза`ла</b> «te l'avevo detto, no?»; <b>Є ж інтерне`т!</b> «ma c'è internet!».</p><p><b>Скі`льки хо`чете</b> — «quanto vuole»: modo colloquiale per dire «senza limiti».</p><p><b>Беру`</b> — «lo/la prendo»: al negozio è il modo più breve per decidere.</p><p><b>Щасли`во!</b> è un congedo caldo e informale, «buona fortuna, ciao».</p>"
}

);
