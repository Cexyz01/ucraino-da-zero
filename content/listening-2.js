/* Conversazioni per l'ascolto, blocco 2: l21–l34 (A2 dopo le unità 25–27, B1 dopo le unità 28–39).
   Amici e colleghi al bar, a casa, al lavoro, al telefono. Convenzione: il backtick ` segue la vocale accentata. */
window.LISTENING = window.LISTENING || [];
LISTENING.push(

/* ===================== l21 — A2, dopo l'unità 25 ===================== */
{
  id: "l21",
  after: 25,
  level: "A2",
  place: "Ufficio, cucina",
  title: "Venerdì sera, ma dove?",
  intro: "Pausa caffè in ufficio. Tre colleghi cercano di mettersi d'accordo per venerdì sera.",
  speakers: {A: {name: "Ю`ля", sex: "f"}, B: {name: "Тара`с", sex: "m"}, C: {name: "Ді`ма", sex: "m"}},
  lines: [
    {s: "A", uk: "Слу`хай, а шо ми ро`бимо в п'я`тницю?", it: "Senti, cosa facciamo venerdì?"},
    {s: "B", uk: "Не зна`ю. Мо`же, в бар на Подо`лі?", it: "Non so. Magari in un bar a Podil?"},
    {s: "A", uk: "Ой, там у п'я`тницю на`товп. Нема`є де сі`сти.", it: "Oh, lì il venerdì c'è una calca. Non c'è dove sedersi."},
    {s: "C", uk: "А скі`льки нас бу`де?", it: "E quanti saremo?"},
    {s: "B", uk: "Ну, нас тро`є, і ще О`ля з Макси`мом.", it: "Be', noi tre, più Olja e Maksym."},
    {s: "C", uk: "Зна`чить, п'я`теро. Тре сто`лик бронюва`ти.", it: "Quindi cinque. Bisogna prenotare un tavolo."},
    {s: "A", uk: "Або до ме`не? Ку`пимо пи`ва, замо`вимо пі`цу…", it: "Oppure da me? Compriamo un po' di birra, ordiniamo la pizza…"},
    {s: "B", uk: "Та ні. Мину`лого ра`зу твоя` сусі`дка о деся`тій у две`рі сту`кала.", it: "Ma no. L'ultima volta la tua vicina alle dieci bussava alla porta."},
    {s: "A", uk: "Ну так… О деся`тій ве`чора! Коро`тше, не варіа`нт.", it: "Eh già… Alle dieci di sera! Insomma, non se ne parla."},
    {s: "C", uk: "Слу`хайте, я зна`ю одне` мі`сце на Оболо`ні. Там жива` му`зика і небага`то люде`й.", it: "Sentite, conosco un posto a Obolon'. C'è musica dal vivo e non c'è tanta gente."},
    {s: "A", uk: "На Оболо`ні? Це ж дале`ко!", it: "A Obolon'? Ma è lontano!"},
    {s: "C", uk: "Від о`фісу — два`дцять хвили`н на метро`.", it: "Dall'ufficio sono venti minuti di metro."},
    {s: "B", uk: "А ці`ни там які`?", it: "E i prezzi lì come sono?"},
    {s: "C", uk: "Норма`льні. Пи`во — сто гри`вень, ке`лих вина` — сто п'ятдеся`т.", it: "Normali. La birra cento grivne, un calice di vino centocinquanta."},
    {s: "A", uk: "Норма`льно. Ну все, ї`демо туди`. О котрі`й?", it: "Va bene. Allora è deciso, andiamo lì. A che ora?"},
    {s: "B", uk: "О сьо`мій я не всти`гну. Дава`йте о во`сьмій.", it: "Alle sette non ce la faccio. Facciamo alle otto."},
    {s: "C", uk: "До`бре. Я ща напишу` в чат і заброню`ю.", it: "Va bene. Adesso scrivo nella chat e prenoto."}
  ],
  gist: [
    {q: "Dove decidono di andare alla fine?", opts: ["In un bar a Podil", "In un locale a Obolon' con musica dal vivo", "A casa di Julja"], a: 1},
    {q: "Perché non vanno a casa di Julja?", opts: ["Perché casa sua è troppo piccola", "Perché Julja venerdì lavora fino a tardi", "Perché l'ultima volta la vicina ha bussato alle dieci"], a: 2}
  ],
  detail: [
    {q: "Quanti saranno venerdì?", opts: ["Cinque", "Quattro", "Tre"], a: 0},
    {q: "Quanto costa una birra nel locale proposto da Dima?", opts: ["Cinquanta grivne", "Cento grivne", "Centocinquanta grivne"], a: 1},
    {q: "Quanto ci vuole per arrivarci dall'ufficio?", opts: ["Venti minuti di metro", "Dieci minuti a piedi", "Mezz'ora di autobus"], a: 0},
    {q: "Perché si vedono alle otto e non alle sette?", opts: ["Perché il locale apre alle otto", "Perché Taras alle sette non fa in tempo", "Perché Olja finisce di lavorare alle otto"], a: 1}
  ],
  vocab: [
    {uk: "на`товп", it: "folla, calca"},
    {uk: "бронюва`ти / забронюва`ти сто`лик", it: "prenotare un tavolo"},
    {uk: "тре", it: "bisogna (parlato, = тре`ба)"},
    {uk: "не варіа`нт", it: "non se ne parla, non è un'opzione"},
    {uk: "жива` му`зика", it: "musica dal vivo"},
    {uk: "ке`лих вина`", it: "un calice di vino"},
    {uk: "всти`гнути", it: "fare in tempo (perf.)"},
    {uk: "ща", it: "adesso, subito (parlato, = за`раз)"}
  ],
  notes: "<p><b>Шо</b> e <b>тре</b>: nel parlato veloce що diventa <b>шо</b> e тре`ба si accorcia in <b>тре</b>. Li sentirai continuamente; scritti li trovi solo in chat.</p><p><b>Ща</b> = за`раз, «adesso, subito»: «Я ща напишу`» = scrivo subito.</p><p><b>Нас тро`є… п'я`теро</b>: per contare persone si usano i numerali collettivi (дво`є, тро`є, п'я`теро). «Скі`льки нас бу`де?» = quanti saremo?</p><p><b>Коро`тше</b> («più breve») come intercalare vuol dire «insomma, per farla breve». <b>Не варіа`нт</b> è un modo giovane e secco per scartare una proposta.</p><p><b>Ну все</b> chiude una discussione: «ok, deciso».</p>"
},

/* ===================== l22 — A2, dopo l'unità 26 ===================== */
{
  id: "l22",
  after: 26,
  level: "A2",
  place: "Centro commerciale",
  title: "Un regalo per Marta",
  intro: "Due amici sono in un centro commerciale: sabato è il compleanno di un'amica comune e non hanno ancora il regalo.",
  speakers: {A: {name: "Окса`на", sex: "f"}, B: {name: "Богда`н", sex: "m"}},
  lines: [
    {s: "A", uk: "Ну шо, ма`єш іде`ї для Ма`рти?", it: "Allora, hai qualche idea per Marta?"},
    {s: "B", uk: "Ні. Я вже дру`гу годи`ну ходжу` по магази`нах.", it: "No. È già la seconda ora che giro per negozi."},
    {s: "A", uk: "Слу`хай, а мо`же, парфу`ми?", it: "Senti, e se le prendessimo un profumo?"},
    {s: "B", uk: "Парфу`ми — ні. В не`ї свої` улю`блені, і вона` і`нших не лю`бить.", it: "Il profumo no. Ha il suo preferito e gli altri non le piacciono."},
    {s: "A", uk: "Тоді` кни`жку? Вона` ж бага`то чита`є.", it: "Allora un libro? Legge tanto."},
    {s: "B", uk: "Чита`є, ага`. Але` ті`льки електро`нні.", it: "Legge, sì. Ma solo libri elettronici."},
    {s: "A", uk: "Ой… А шось для до`му? Вона` ж нову` кварти`ру зніма`є.", it: "Oh… E qualcosa per la casa? Ha appena preso in affitto un appartamento nuovo."},
    {s: "B", uk: "О! Вона` каза`ла, шо в не`ї нема`є норма`льної кавова`рки.", it: "Ecco! Ha detto che non ha una macchina del caffè decente."},
    {s: "A", uk: "Кавова`рка? Ти зна`єш, скі`льки вони` ко`штують?", it: "Una macchina del caffè? Sai quanto costano?"},
    {s: "B", uk: "Тут є одна` за три ти`сячі. На а`кції.", it: "Qui ce n'è una a tremila. In offerta."},
    {s: "A", uk: "Три ти`сячі на нас двох — це по ти`сячі п'ятсо`т.", it: "Tremila in due fa millecinquecento a testa."},
    {s: "B", uk: "А якшо` ще Ю`ля з Тара`сом ски`нуться — бу`де по сімсо`т п'ятдеся`т.", it: "E se fanno la colletta anche Julja e Taras, sono settecentocinquanta a testa."},
    {s: "A", uk: "Ідеа`льно. Я ща їм напишу`.", it: "Perfetto. Scrivo loro subito."},
    {s: "B", uk: "І листі`вку тре. Вона` лю`бить листі`вки.", it: "E serve un biglietto. Le piacciono i biglietti."},
    {s: "A", uk: "Листі`вку я сама` намалю`ю. Бери` кавова`рку, по`ки на а`кції.", it: "Il biglietto lo disegno io. Prendi la macchina del caffè finché è in offerta."},
    {s: "B", uk: "Беру`. А ти тоді` ку`пиш кві`ти в субо`ту, домо`вились?", it: "La prendo. E tu allora sabato compri i fiori, d'accordo?"},
    {s: "A", uk: "Домо`вились. І торт не забу`дь! Вона` ж лю`бить медо`вик.", it: "D'accordo. E non dimenticare la torta! Lei adora il medovyk."}
  ],
  gist: [
    {q: "Che cosa decidono di regalare a Marta?", opts: ["Un profumo", "Un libro", "Una macchina del caffè"], a: 2},
    {q: "Perché scartano il libro?", opts: ["Perché Marta legge solo libri elettronici", "Perché Marta ha già troppi libri", "Perché costa troppo"], a: 0}
  ],
  detail: [
    {q: "Quanto costa il regalo?", opts: ["Millecinquecento grivne", "Tremila grivne", "Settecentocinquanta grivne"], a: 1},
    {q: "Quanto pagherà ciascuno se partecipano anche Julja e Taras?", opts: ["Settecentocinquanta grivne", "Mille grivne", "Millecinquecento grivne"], a: 0},
    {q: "Che cosa farà Oksana?", opts: ["Comprerà la torta", "Disegnerà il biglietto", "Comprerà i fiori"], a: 1},
    {q: "Che cosa deve comprare Bohdan sabato?", opts: ["Il biglietto", "La torta", "I fiori"], a: 2}
  ],
  vocab: [
    {uk: "парфу`ми", it: "profumo (pl.)"},
    {uk: "кавова`рка", it: "macchina del caffè"},
    {uk: "на а`кції", it: "in offerta, in promozione"},
    {uk: "ски`нутися", it: "fare la colletta, mettere i soldi insieme (perf., colloquiale)"},
    {uk: "по ти`сячі", it: "mille a testa (по + numero = a testa)"},
    {uk: "листі`вка", it: "biglietto d'auguri, cartolina"},
    {uk: "шось", it: "qualcosa (parlato, = щось)"},
    {uk: "якшо`", it: "se (parlato, = якщо`)"},
    {uk: "медо`вик", it: "torta al miele a strati"}
  ],
  notes: "<p><b>Шось</b> e <b>якшо`</b>: come шо per що, anche щось e якщо` perdono la <i>ш-ч</i> e si pronunciano con una semplice <b>ш</b>.</p><p><b>Я вже дру`гу годи`ну ходжу`</b>: «è la seconda ora che giro», cioè da più di un'ora. Costruzione molto comune per lamentarsi del tempo perso.</p><p><b>По</b> + numero indica la quota di ciascuno: <b>по ти`сячі п'ятсо`т</b>, <b>по сімсо`т п'ятдеся`т</b> = a testa.</p><p><b>Ски`нутися</b> è il verbo di tutti i giorni per la colletta tra amici. <b>Домо`вились?</b> — <b>Домо`вились.</b> chiude un accordo.</p>"
},

/* ===================== l23 — A2, dopo l'unità 27 ===================== */
{
  id: "l23",
  after: 27,
  level: "A2",
  place: "Caffè",
  title: "Il nuovo ragazzo di Solja",
  intro: "Due amiche al caffè parlano di un'amica comune. Poi arriva un terzo amico, che ne sa qualcosa di più.",
  speakers: {A: {name: "Іри`на", sex: "f"}, B: {name: "Ка`тя", sex: "f"}, C: {name: "Анто`н", sex: "m"}},
  lines: [
    {s: "A", uk: "Ти вже ба`чила ново`го хло`пця Со`лі?", it: "Hai già visto il nuovo ragazzo di Solja?"},
    {s: "B", uk: "Ба`чила! У субо`ту, в кав'я`рні на Хреща`тику.", it: "Sì! Sabato, in un caffè sul Chreščatyk."},
    {s: "A", uk: "Ну і як він?", it: "E allora, com'è?"},
    {s: "B", uk: "Ста`рший за не`ї. Ро`ків на де`сять.", it: "Più grande di lei. Di una decina d'anni."},
    {s: "A", uk: "На де`сять? Серйо`зно?", it: "Di dieci? Davvero?"},
    {s: "B", uk: "Ага`. Але` вигляда`є моло`дше. Висо`кий, спорти`вний…", it: "Sì. Ma sembra più giovane. Alto, sportivo…"},
    {s: "A", uk: "Кра`щий за Ві`тю?", it: "Meglio di Vitja?"},
    {s: "B", uk: "Ой, набага`то кра`щий. Ві`тя ж ті`льки в і`гри грав.", it: "Oh, molto meglio. Vitja non faceva altro che giocare ai videogiochi."},
    {s: "A", uk: "Пра`вда. А цей шо ро`бить?", it: "Vero. E questo che lavoro fa?"},
    {s: "B", uk: "Архіте`ктор. Ма`є свою` фі`рму, ні`бито.", it: "Architetto. Ha uno studio suo, a quanto pare."},
    {s: "C", uk: "Приві`т, дівча`та! Про ко`го плітку`єте?", it: "Ciao, ragazze! Di chi state spettegolando?"},
    {s: "A", uk: "Ні про ко`го. Про ново`го хло`пця Со`лі.", it: "Di nessuno. Del nuovo ragazzo di Solja."},
    {s: "C", uk: "А, Оле`г? Я його` зна`ю. Ми хо`димо в оди`н спортза`л.", it: "Ah, Oleh? Lo conosco. Andiamo nella stessa palestra."},
    {s: "B", uk: "І як він? Норма`льний?", it: "E com'è? A posto?"},
    {s: "C", uk: "Ду`же спокі`йний. Спокі`йніший за ме`не то`чно.", it: "Molto tranquillo. Più tranquillo di me di sicuro."},
    {s: "A", uk: "Це не ва`жко.", it: "Non ci vuole molto."},
    {s: "C", uk: "Дя`кую, Іри`но. До ре`чі, вони` в п'я`тницю всіх запро`шують на шашлики`.", it: "Grazie, Iryna. A proposito, venerdì invitano tutti a una grigliata."},
    {s: "B", uk: "Ну от. Там і поди`вимося на ньо`го бли`жче.", it: "Ecco. Lì lo vediamo da vicino."}
  ],
  gist: [
    {q: "Di chi parlano Iryna e Katja?", opts: ["Dell'ex ragazzo di Iryna", "Del nuovo ragazzo di un'amica", "Di un collega di Anton"], a: 1},
    {q: "Che cosa pensa Katja del nuovo ragazzo rispetto all'ex di Solja?", opts: ["Che è molto meglio", "Che è peggio", "Che sono uguali"], a: 0}
  ],
  detail: [
    {q: "Di quanti anni è più grande di Solja?", opts: ["Di cinque", "Di quindici", "Di circa dieci"], a: 2},
    {q: "Che lavoro fa?", opts: ["L'allenatore", "L'architetto", "Il programmatore"], a: 1},
    {q: "Come lo conosce Anton?", opts: ["Vanno nella stessa palestra", "Lavorano insieme", "Erano a scuola insieme"], a: 0},
    {q: "Che cosa succede venerdì?", opts: ["Solja e Oleh vanno al cinema", "Anton gioca a calcio con Oleh", "Solja e Oleh invitano tutti a una grigliata"], a: 2}
  ],
  vocab: [
    {uk: "ста`рший за не`ї", it: "più grande di lei (за + accusativo)"},
    {uk: "ро`ків на де`сять", it: "di una decina d'anni (l'inversione rende il numero approssimativo)"},
    {uk: "вигляда`ти моло`дше", it: "sembrare più giovane"},
    {uk: "ні`бито", it: "a quanto pare, si dice che"},
    {uk: "пліткува`ти", it: "spettegolare"},
    {uk: "спортза`л", it: "palestra"},
    {uk: "до ре`чі", it: "a proposito"},
    {uk: "шашлики`", it: "grigliata (spiedini alla brace)"}
  ],
  notes: "<p><b>Ро`ків на де`сять</b>: mettendo il sostantivo prima del numero, il numero diventa approssimativo («una decina d'anni»). Confronta <b>на де`сять ро`ків</b> = esattamente dieci.</p><p><b>Ста`рший за не`ї</b>, <b>кра`щий за Ві`тю</b>, <b>спокі`йніший за ме`не</b>: nel parlato il secondo termine di paragone si introduce quasi sempre con <b>за</b> + accusativo, più raramente con ніж.</p><p><b>Ні`бито</b> segnala che chi parla riferisce una voce non verificata.</p><p><b>Це не ва`жко</b> è una battuta: Iryna prende in giro Anton, che evidentemente non è una persona tranquilla.</p><p><b>Ну от</b> = «ecco, appunto»: conclude un ragionamento.</p>"
},

/* ===================== l24 — A2, dopo l'unità 27 ===================== */
{
  id: "l24",
  after: 27,
  level: "A2",
  place: "Ufficio, cucina",
  title: "La serie di cui parlano tutti",
  intro: "In ufficio tutti guardano la stessa serie. Un collega non l'ha ancora vista.",
  speakers: {A: {name: "Ната`лка", sex: "f"}, B: {name: "Макси`м", sex: "m"}, C: {name: "Лі`на", sex: "f"}},
  lines: [
    {s: "A", uk: "Ти вже диви`вся «Ти`ху во`ду»?", it: "Hai già visto «Acqua cheta»?"},
    {s: "B", uk: "Ні. Усі` про не`ї гово`рять, а я ще не поча`в.", it: "No. Ne parlano tutti, ma non l'ho ancora cominciata."},
    {s: "A", uk: "Та ти шо! Це найкра`щий серіа`л ро`ку.", it: "Ma dai! È la serie migliore dell'anno."},
    {s: "B", uk: "Ну не зна`ю. Мені` каза`ли, шо він ду`же пові`льний.", it: "Mah, non so. Mi hanno detto che è molto lenta."},
    {s: "A", uk: "Пе`рші дві се`рії — так. А по`тім — ва`у!", it: "I primi due episodi sì. Ma poi… wow!"},
    {s: "C", uk: "Про шо мо`ва? Про «Ти`ху во`ду»? Я вчо`ра до тре`тьої но`чі диви`лася.", it: "Di che parlate? Di «Acqua cheta»? Ieri l'ho guardata fino alle tre di notte."},
    {s: "B", uk: "До тре`тьої? А на робо`ту?", it: "Fino alle tre? E il lavoro?"},
    {s: "C", uk: "Ну, як ба`чиш, прийшла`. Але` ка`ву п'ю вже тре`тю.", it: "Be', come vedi, sono venuta. Ma è già il terzo caffè."},
    {s: "B", uk: "Скі`льки там се`рій?", it: "Quanti episodi sono?"},
    {s: "C", uk: "Ві`сім. По годи`ні. Коро`тше, на два вечори`.", it: "Otto. Di un'ora l'uno. Insomma, due serate."},
    {s: "B", uk: "А про шо там узагалі`?", it: "E di che parla, in generale?"},
    {s: "A", uk: "Мале` мі`сто в Карпа`тах, зника`є дівчи`на…", it: "Una cittadina nei Carpazi, sparisce una ragazza…"},
    {s: "C", uk: "Не кажи` бі`льше! Він ще не диви`вся.", it: "Non dire altro! Lui non l'ha ancora vista."},
    {s: "B", uk: "Ага`, без спо`йлерів, будь ла`ска.", it: "Sì, niente spoiler, per favore."},
    {s: "A", uk: "До`бре-до`бре. Скажу` ті`льки, шо він кра`щий за всі на`ші серіа`ли за оста`нні ро`ки.", it: "Va bene, va bene. Dico solo che è meglio di tutte le nostre serie degli ultimi anni."},
    {s: "C", uk: "І акто`ри кра`щі. Особли`во головна` герої`ня.", it: "E anche gli attori sono migliori. Soprattutto la protagonista."},
    {s: "B", uk: "Гара`зд, переко`нали. Сього`дні вве`чері почну`.", it: "D'accordo, mi avete convinto. Stasera comincio."},
    {s: "A", uk: "Ті`льки не до тре`тьої но`чі!", it: "Solo non fino alle tre di notte!"}
  ],
  gist: [
    {q: "Di che cosa parlano i colleghi?", opts: ["Di un film al cinema", "Di un libro", "Di una serie TV"], a: 2},
    {q: "Che cosa decide di fare Maksym alla fine?", opts: ["Cominciare la serie stasera", "Aspettare il fine settimana", "Non guardarla affatto"], a: 0}
  ],
  detail: [
    {q: "Fino a che ora ha guardato la serie Lina ieri?", opts: ["Fino all'una", "Fino alle tre di notte", "Fino alle cinque"], a: 1},
    {q: "Quanti episodi ha la serie?", opts: ["Otto, di un'ora l'uno", "Sei, di un'ora l'uno", "Dieci, di mezz'ora l'uno"], a: 0},
    {q: "Dove si svolge la storia?", opts: ["A Kyiv", "In una cittadina nei Carpazi", "In un villaggio al mare"], a: 1},
    {q: "Che cosa ha sentito dire Maksym sulla serie?", opts: ["Che è troppo violenta", "Che è troppo lunga", "Che è molto lenta"], a: 2}
  ],
  vocab: [
    {uk: "серіа`л", it: "serie TV"},
    {uk: "се`рія", it: "episodio"},
    {uk: "пові`льний", it: "lento"},
    {uk: "Про шо мо`ва?", it: "Di che si parla? Di che parlate?"},
    {uk: "спо`йлер", it: "spoiler"},
    {uk: "головна` герої`ня", it: "la protagonista"},
    {uk: "переко`нати", it: "convincere (perf.)"},
    {uk: "Та ти шо!", it: "Ma dai! Ma che dici!"}
  ],
  notes: "<p><b>Та ти шо!</b> esprime stupore o disaccordo affettuoso: «ma che dici!». Il <b>та</b> iniziale rafforza.</p><p><b>Про шо мо`ва?</b> (lett. «di che è il discorso?») è il modo tipico per inserirsi in una conversazione già avviata.</p><p><b>Ка`ву п'ю вже тре`тю</b>: «il caffè lo bevo già il terzo», con l'ordinale accordato a ка`ву. Ordine delle parole molto parlato.</p><p><b>Він</b> riferito alla serie: серіа`л è maschile, quindi si dice «він ду`же пові`льний» anche se in italiano diciamo «è lenta».</p><p><b>До`бре-до`бре</b> ripetuto = «va bene, va bene, ho capito».</p>"
},

/* ===================== l25 — B1, dopo l'unità 28 ===================== */
{
  id: "l25",
  after: 28,
  level: "B1",
  place: "Al telefono",
  title: "Ma dove sei?",
  intro: "Ostap aspetta Zorjana davanti alla metro per andare al cinema. Lei non c'è, e lui la chiama.",
  speakers: {A: {name: "Оста`п", sex: "m"}, B: {name: "Зо`ряна", sex: "f"}},
  lines: [
    {s: "A", uk: "Зо`ряно, ти де? Я вже два`дцять хвили`н стою` біля метро` на Контра`ктовій.", it: "Zorjana, dove sei? Sono già venti minuti che sto davanti alla metro a Kontraktova."},
    {s: "B", uk: "Як — де? Вдо`ма. Ми ж на сьо`му домо`вилися.", it: "Come dove? A casa. Eravamo d'accordo per le sette."},
    {s: "A", uk: "На сьо`му? Я писа`в «пів на сьо`му»!", it: "Per le sette? Ho scritto «le sei e mezza»!"},
    {s: "B", uk: "Чека`й, ща подивлю`ся… Ой. Так, «пів на сьо`му». Ви`бач!", it: "Aspetta, guardo subito… Oh. Sì, «le sei e mezza». Scusa!"},
    {s: "A", uk: "Ну кла`сно. А фільм о сьо`мій п'ятна`дцять.", it: "Ah, bene. E il film è alle sette e un quarto."},
    {s: "B", uk: "Я всти`гну! Я ж на Подо`лі живу`. Ви`йду ща, за де`сять хвили`н дійду`.", it: "Ce la faccio! Abito a Podil. Esco adesso, in dieci minuti arrivo."},
    {s: "A", uk: "До`бре. Я на ву`лиці, біля фонта`ну.", it: "Va bene. Sono fuori, vicino alla fontana."},
    {s: "B", uk: "Ой, ті`льки не біля фонта`ну, там завжди` на`товп. Зайди` кра`ще в кав'я`рню на розі`.", it: "Oh, non vicino alla fontana, lì c'è sempre una folla. Entra piuttosto nel caffè all'angolo."},
    {s: "A", uk: "В кав'я`рню? Ми ж не всти`гнемо.", it: "Nel caffè? Ma non faremo in tempo."},
    {s: "B", uk: "Всти`гнемо. Кінотеа`тр через доро`гу. Візьми` мені` ка`ву, будь ла`ска.", it: "Ce la facciamo. Il cinema è dall'altra parte della strada. Prendimi un caffè, per favore."},
    {s: "A", uk: "Ну до`бре. Тобі` яку`?", it: "E va bene. Che caffè vuoi?"},
    {s: "B", uk: "Капучи`но. Вели`ке. Ні, стоп — сере`днє.", it: "Un cappuccino. Grande. No, aspetta… medio."},
    {s: "A", uk: "Зрозумі`в. І квитки` ти ж купи`ла? Бо я ду`мав, шо ти.", it: "Capito. E i biglietti li hai comprati tu, vero? Perché pensavo che li avessi presi tu."},
    {s: "B", uk: "Я? Ти ж сказа`в, шо ку`пиш онла`йн!", it: "Io? Ma hai detto tu che li compravi online!"},
    {s: "A", uk: "Чека`й… Блін. Ну все, ща куплю`. Ли`ше б місця` були`.", it: "Aspetta… Accidenti. Va bene, li compro adesso. Speriamo solo che ci siano posti."},
    {s: "B", uk: "Коро`тше, насту`пного ра`зу домовля`ємося голосови`м, а не в ча`ті.", it: "Insomma, la prossima volta ci mettiamo d'accordo con un vocale, non in chat."},
    {s: "A", uk: "Домо`вились. Біжи`!", it: "D'accordo. Corri!"}
  ],
  gist: [
    {q: "Perché Zorjana è ancora a casa?", opts: ["Ha capito l'ora sbagliata", "Ha dimenticato l'appuntamento", "Si è persa"], a: 0},
    {q: "Quale altro problema scoprono?", opts: ["Il cinema è chiuso", "Nessuno dei due ha comprato i biglietti", "Il film è già cominciato"], a: 1}
  ],
  detail: [
    {q: "A che ora era l'appuntamento secondo Ostap?", opts: ["Alle sei", "Alle sette", "Alle sei e mezza"], a: 2},
    {q: "Quanto tempo serve a Zorjana per arrivare?", opts: ["Cinque minuti", "Dieci minuti", "Venti minuti"], a: 1},
    {q: "Dove deve aspettarla Ostap?", opts: ["Vicino alla fontana", "Davanti al cinema", "Nel caffè all'angolo"], a: 2},
    {q: "Che cosa ordina Zorjana alla fine?", opts: ["Un cappuccino medio", "Un cappuccino grande", "Un tè"], a: 0}
  ],
  vocab: [
    {uk: "домо`витися на сьо`му", it: "mettersi d'accordo per le sette"},
    {uk: "пів на сьо`му", it: "le sei e mezza (lett. «mezza verso la settima»)"},
    {uk: "дійти`", it: "arrivare a piedi (perf.)"},
    {uk: "на розі`", it: "all'angolo"},
    {uk: "через доро`гу", it: "dall'altra parte della strada"},
    {uk: "Ли`ше б…", it: "Purché…, speriamo che…"},
    {uk: "голосове` / голосови`м", it: "(messaggio) vocale / con un vocale"},
    {uk: "Біжи`!", it: "Corri!"}
  ],
  notes: "<p><b>Пів на сьо`му</b> significa «le sei e mezza», non le sette e mezza: si conta la mezz'ora che manca all'ora successiva. È proprio l'equivoco della conversazione.</p><p><b>Ну кла`сно</b> detto in questo tono è ironico: «ah, bene, splendido».</p><p><b>Ви`йду… дійду`</b>: i prefissi dei verbi di moto. ви- = uscire, ді- = arrivare fino a una meta; <b>зайди`</b> = entra un momento.</p><p><b>Ли`ше б місця` були`</b>: <b>ли`ше б</b> + passato esprime un desiderio, «speriamo solo che…».</p><p><b>Блін</b> è un'imprecazione leggerissima, tipo «accidenti».</p>"
},

/* ===================== l26 — B1, dopo l'unità 29 ===================== */
{
  id: "l26",
  after: 29,
  level: "B1",
  place: "A casa",
  title: "Tre giorni nei Carpazi",
  intro: "Tre coinquilini vogliono andare qualche giorno in montagna. Bisogna decidere dove, come e quando.",
  speakers: {A: {name: "Андрі`й", sex: "m"}, B: {name: "Ма`рта", sex: "f"}, C: {name: "Наза`р", sex: "m"}},
  lines: [
    {s: "A", uk: "Ну шо, Карпа`ти. Ми ї`демо чи ні?", it: "Allora, i Carpazi. Ci andiamo o no?"},
    {s: "B", uk: "Я б пої`хала. Хоч на три дні.", it: "Io ci andrei. Almeno per tre giorni."},
    {s: "C", uk: "Я теж. Ті`льки не туди`, де всі ли`жники. Там ду`же до`рого.", it: "Anch'io. Solo non dove vanno tutti gli sciatori. Lì è carissimo."},
    {s: "B", uk: "А якби` ми пої`хали в Яре`мче? Там га`рно.", it: "E se andassimo a Jaremče? È bello."},
    {s: "A", uk: "Яре`мче — це ж зо`всім туристи`чне.", it: "Jaremče è turisticissima."},
    {s: "B", uk: "Тоді` да`лі. Я ба`чила одну` хати`нку біля Воро`хти.", it: "Allora più in là. Ho visto una casetta vicino a Vorochta."},
    {s: "C", uk: "Скі`льки за ніч?", it: "Quanto a notte?"},
    {s: "B", uk: "Дві ти`сячі. За всю хати`нку. Це ме`нше, ніж по сімсо`т з люди`ни.", it: "Duemila. Per tutta la casetta. Fa meno di settecento a persona."},
    {s: "A", uk: "Норма`льно. А як ми туди` добере`мося? Маши`ни ж ні в ко`го нема`.", it: "Va bene. E come ci arriviamo? Nessuno ha la macchina."},
    {s: "C", uk: "По`тягом до Франкі`вська, а да`лі авто`бусом.", it: "In treno fino a Frankivs'k, e poi in autobus."},
    {s: "B", uk: "Або` нічни`м з Ки`єва. Виїжджа`ємо в четве`р уве`чері — і вра`нці ми вже там.", it: "Oppure con il notturno da Kyiv. Partiamo giovedì sera e la mattina siamo già lì."},
    {s: "A", uk: "У четве`р? Я б не відмо`вився, але` в ме`не в п'я`тницю нара`да о дев'я`тій.", it: "Giovedì? Non direi di no, ma venerdì alle nove ho una riunione."},
    {s: "C", uk: "Перенеси`. Або` підключи`ся з телефо`ну.", it: "Spostala. Oppure collegati dal telefono."},
    {s: "A", uk: "З гір? Там же зв'язку` нема`.", it: "Dalla montagna? Lì non c'è campo."},
    {s: "B", uk: "Є. Я диви`лася ві`дгуки: пи`шуть, шо інтерне`т у хати`нці норма`льний.", it: "C'è. Ho guardato le recensioni: scrivono che in casetta internet funziona bene."},
    {s: "A", uk: "Ну, якшо` так… Тоді` я б пої`хав.", it: "Be', se è così… Allora ci verrei."},
    {s: "C", uk: "А шо ми там ро`бимо три дні? Ті`льки хо`димо в го`ри?", it: "E cosa facciamo lì per tre giorni? Andiamo solo a camminare in montagna?"},
    {s: "B", uk: "Я б хоті`ла на Гове`рлу. Хоча` б раз у житті`.", it: "Io vorrei salire sull'Hoverla. Almeno una volta nella vita."},
    {s: "A", uk: "На Гове`рлу в гру`дні? Там же сніг по по`яс.", it: "Sull'Hoverla a dicembre? C'è la neve fino alla vita."},
    {s: "C", uk: "Без гі`да — то`чно ні. Але` гі`да мо`жна найня`ти.", it: "Senza guida di sicuro no. Ma una guida si può ingaggiare."},
    {s: "B", uk: "Гара`зд, про Гове`рлу поду`маємо. Але` хати`нку я броню`ю сього`дні, бо її` за`ймуть.", it: "D'accordo, all'Hoverla ci pensiamo. Ma la casetta la prenoto oggi, se no ce la prendono."},
    {s: "A", uk: "Броню`й. І квитки` на по`тяг тре бра`ти вже.", it: "Prenota. E i biglietti del treno bisogna prenderli subito."},
    {s: "C", uk: "Квитки` беру` на се`бе.", it: "Dei biglietti mi occupo io."}
  ],
  gist: [
    {q: "Dove decidono di stare?", opts: ["In un albergo a Jaremče", "In una casetta vicino a Vorochta", "In una stazione sciistica"], a: 1},
    {q: "Perché Andrij all'inizio esita?", opts: ["Ha una riunione venerdì mattina", "Non ha soldi", "Non gli piace la montagna"], a: 0}
  ],
  detail: [
    {q: "Quanto costa la casetta a notte?", opts: ["Settecento grivne", "Tremila grivne", "Duemila grivne"], a: 2},
    {q: "Quando partirebbero con il treno notturno?", opts: ["Venerdì mattina", "Giovedì sera", "Mercoledì sera"], a: 1},
    {q: "Che cosa vorrebbe fare Marta?", opts: ["Salire sull'Hoverla", "Sciare", "Visitare Frankivs'k"], a: 0},
    {q: "Chi si occupa dei biglietti del treno?", opts: ["Marta", "Andrij", "Nazar"], a: 2}
  ],
  vocab: [
    {uk: "ли`жник", it: "sciatore"},
    {uk: "хати`нка", it: "casetta, baita"},
    {uk: "з люди`ни", it: "a persona"},
    {uk: "добра`тися (добере`мося)", it: "arrivare (con una certa fatica)"},
    {uk: "нічни`й (по`тяг)", it: "il (treno) notturno"},
    {uk: "ві`дгук", it: "recensione"},
    {uk: "по по`яс", it: "fino alla vita"},
    {uk: "найня`ти гі`да", it: "ingaggiare una guida"},
    {uk: "бра`ти на се`бе", it: "occuparsi di qualcosa, prendersene carico"}
  ],
  notes: "<p>Il condizionale nel parlato: <b>Я б пої`хала</b>, <b>Я б не відмо`вився</b> («non direi di no»), <b>Я б хоті`ла</b>. Dopo vocale <b>б</b>, dopo consonante <b>би</b>.</p><p><b>А якби` ми пої`хали…?</b> è il modo naturale di proporre: «e se andassimo…?».</p><p><b>Ні в ко`го нема`</b>: la doppia negazione è obbligatoria. La preposizione si inserisce tra ні e ко`го.</p><p><b>Нічни`м</b> sottintende по`тягом: nel parlato l'aggettivo basta.</p><p><b>З гір?</b> è un'ellissi: «(collegarmi) dalla montagna?». <b>Хоча` б раз</b> = almeno una volta.</p>"
},

/* ===================== l27 — B1, dopo l'unità 30 ===================== */
{
  id: "l27",
  after: 30,
  level: "B1",
  place: "A casa, in cucina",
  title: "Un primo appuntamento",
  intro: "Daryna torna a casa dopo un appuntamento con un ragazzo conosciuto in un'app. La coinquilina vuole sapere tutto.",
  speakers: {A: {name: "Дари`на", sex: "f"}, B: {name: "Соломі`я", sex: "f"}},
  lines: [
    {s: "B", uk: "Ну? Розповіда`й! Як поба`чення?", it: "Allora? Racconta! Com'è andato l'appuntamento?"},
    {s: "A", uk: "Ой, не пита`й.", it: "Oh, non chiedere."},
    {s: "B", uk: "Так пога`но?", it: "Così male?"},
    {s: "A", uk: "Коро`тше. Пам'ята`єш хло`пця, з яки`м я в застосу`нку листува`лася?", it: "Allora. Ti ricordi il ragazzo con cui chattavo nell'app?"},
    {s: "B", uk: "Той, шо з соба`кою на фо`то?", it: "Quello con il cane nella foto?"},
    {s: "A", uk: "Ага`. Так от: на фо`то він ро`ків на п'ять моло`дший.", it: "Sì. Ecco: nella foto ha cinque anni di meno."},
    {s: "B", uk: "Та ну!", it: "Ma dai!"},
    {s: "A", uk: "І соба`ка, ви`явилося, не його`. Його` сестри`.", it: "E il cane, è venuto fuori, non è suo. È di sua sorella."},
    {s: "B", uk: "Ну, це ще не катастро`фа.", it: "Be', non è ancora una catastrofe."},
    {s: "A", uk: "Чека`й. Він ви`брав кав'я`рню, де ду`же гу`чно гра`є му`зика. Я нічо`го не чу`ла.", it: "Aspetta. Ha scelto un caffè dove la musica è altissima. Non sentivo niente."},
    {s: "B", uk: "А він шо?", it: "E lui?"},
    {s: "A", uk: "А він весь час говори`в. Про свою` робо`ту, про свою` маши`ну, про свою` ко`лишню…", it: "E lui parlava tutto il tempo. Del suo lavoro, della sua macchina, della sua ex…"},
    {s: "B", uk: "Про ко`лишню? На пе`ршому поба`ченні?", it: "Della ex? Al primo appuntamento?"},
    {s: "A", uk: "Со`рок хвили`н! Я рахува`ла.", it: "Quaranta minuti! Li ho contati."},
    {s: "B", uk: "Ну, це вже жах.", it: "Be', questo è un disastro."},
    {s: "A", uk: "А по`тім принесли` раху`нок, і він ка`же: «Пла`тимо на`впіл?»", it: "E poi hanno portato il conto e lui dice: «Facciamo a metà?»"},
    {s: "B", uk: "Ну, на`впіл — це норма`льно, як на ме`не.", it: "Be', a metà è normale, secondo me."},
    {s: "A", uk: "Норма`льно, якби` він не замо`вив собі` стейк за шістсо`т гри`вень. А в ме`не був ті`льки чай!", it: "Normale, se lui non si fosse ordinato una bistecca da seicento grivne. E io avevo preso solo un tè!"},
    {s: "B", uk: "І ти заплати`ла?", it: "E tu hai pagato?"},
    {s: "A", uk: "Заплати`ла за свій чай і пішла`. Сказа`ла, шо в ме`не ра`но робо`та.", it: "Ho pagato il mio tè e me ne sono andata. Ho detto che la mattina presto lavoro."},
    {s: "B", uk: "Молоде`ць. А він?", it: "Brava. E lui?"},
    {s: "A", uk: "А він уве`чері написа`в: «Коли` насту`пне поба`чення?»", it: "E stasera mi ha scritto: «Quando ci rivediamo?»"},
    {s: "B", uk: "Серйо`зно?! І шо ти відповіла`?", it: "Sul serio?! E tu cosa hai risposto?"},
    {s: "A", uk: "Нічо`го. По`ки шо нічо`го.", it: "Niente. Per ora niente."}
  ],
  gist: [
    {q: "Com'è andato l'appuntamento di Daryna?", opts: ["Bene, si rivedranno presto", "Male, il ragazzo l'ha delusa in tutto", "Non si sono incontrati"], a: 1},
    {q: "Come è finita la serata?", opts: ["Daryna ha pagato il suo tè e se n'è andata", "Lui ha pagato tutto", "Sono andati in un altro locale"], a: 0}
  ],
  detail: [
    {q: "Di chi è il cane della foto?", opts: ["Di un amico di lui", "Della sua ex", "Della sorella di lui"], a: 2},
    {q: "Per quanto tempo lui ha parlato della sua ex?", opts: ["Dieci minuti", "Quaranta minuti", "Un'ora"], a: 1},
    {q: "Quanto costava la bistecca?", opts: ["Seicento grivne", "Quattrocento grivne", "Mille grivne"], a: 0},
    {q: "Che cosa ha risposto Daryna al suo messaggio?", opts: ["Che non vuole rivederlo", "Che lo richiama domani", "Per ora niente"], a: 2}
  ],
  vocab: [
    {uk: "поба`чення", it: "appuntamento (romantico)"},
    {uk: "застосу`нок", it: "app, applicazione"},
    {uk: "листува`тися", it: "scriversi, chattare"},
    {uk: "ви`явилося", it: "è venuto fuori che, si è scoperto che"},
    {uk: "ко`лишня", it: "la ex"},
    {uk: "плати`ти на`впіл", it: "pagare a metà"},
    {uk: "Молоде`ць.", it: "Brava. / Bravo."},
    {uk: "по`ки шо", it: "per ora (parlato, = по`ки що)"}
  ],
  notes: "<p><b>Хло`пця, з яки`м я листува`лася</b>, <b>кав'я`рню, де гу`чно гра`є му`зика</b>: le frasi relative con <b>яки`й</b> (declinato) e con <b>де</b>.</p><p><b>Так от</b> introduce il punto principale del racconto: «ecco, allora».</p><p><b>Ро`ків на п'ять моло`дший</b>: numero approssimativo (sostantivo prima del numero) + comparativo.</p><p><b>Та ну!</b> = «ma dai!», incredulità. <b>Серйо`зно?!</b> ha la stessa funzione.</p><p><b>Як на ме`не</b> = «secondo me», molto frequente nel parlato.</p><p><b>Норма`льно, якби` він не замо`вив…</b>: condizionale irreale nel passato, «sarebbe normale, se non avesse ordinato…».</p>"
},

/* ===================== l28 — B1, dopo l'unità 31 ===================== */
{
  id: "l28",
  after: 31,
  level: "B1",
  place: "Caffè",
  title: "La padrona di casa",
  intro: "Saško si sfoga con un'amica: con il suo appartamento in affitto le cose non vanno bene.",
  speakers: {A: {name: "Сашко`", sex: "m"}, B: {name: "Ле`ся", sex: "f"}},
  lines: [
    {s: "A", uk: "Уявля`єш, господи`ня зно`ву підніма`є ціну`.", it: "Ti immagini, la padrona di casa alza di nuovo il prezzo."},
    {s: "B", uk: "Зно`ву? Вона` ж у бе`резні підніма`ла.", it: "Di nuovo? Ma l'ha già alzato a marzo."},
    {s: "A", uk: "Ага`. Було` п'ятна`дцять ти`сяч, тепе`р хо`че вісімна`дцять.", it: "Già. Erano quindicimila, adesso ne vuole diciottomila."},
    {s: "B", uk: "За однокімна`тну на Лук'я`нівці? Це ж ду`же бага`то.", it: "Per un monolocale a Luk'janivka? Ma è tantissimo."},
    {s: "A", uk: "Ка`же, за`раз усі` так беру`ть. Ри`нок таки`й.", it: "Dice che adesso tutti chiedono così. Il mercato è questo."},
    {s: "B", uk: "А догові`р у вас є?", it: "E un contratto ce l'avete?"},
    {s: "A", uk: "Є. Але` він закі`нчується в сі`чні.", it: "Sì. Ma scade a gennaio."},
    {s: "B", uk: "А шо з кра`ном? Ти ж каза`в, шо в те`бе кран тече`.", it: "E il rubinetto? Avevi detto che ti perde il rubinetto."},
    {s: "A", uk: "Тече`. Уже` мі`сяць. Я їй три`чі писа`в.", it: "Perde. Da un mese. Le ho scritto tre volte."},
    {s: "B", uk: "І шо?", it: "E allora?"},
    {s: "A", uk: "Ка`же: «Пола`годь сам, а я пото`м відніму` з опла`ти».", it: "Dice: «Aggiustalo tu, poi te lo scalo dall'affitto»."},
    {s: "B", uk: "Ну, це ще нічо`го. Мій мину`лий господа`р узагалі` не відповіда`в на дзвінки`.", it: "Be', non è ancora il peggio. Il mio vecchio padrone di casa non rispondeva proprio al telefono."},
    {s: "A", uk: "А ще вона` хо`че прихо`дити щомі`сяця, перевіря`ти кварти`ру.", it: "E poi vuole venire ogni mese a controllare l'appartamento."},
    {s: "B", uk: "Без попере`дження?", it: "Senza preavviso?"},
    {s: "A", uk: "Ну, пи`ше за годи`ну: «Бу`ду о шо`стій».", it: "Be', scrive un'ora prima: «Sarò lì alle sei»."},
    {s: "B", uk: "Слу`хай, а мо`же, тобі` переї`хати? На Лівобере`жній деше`вше.", it: "Senti, e se ti trasferissi? Sulla riva sinistra costa meno."},
    {s: "A", uk: "Деше`вше, але` мені` тоді` годи`ну ї`хати до о`фісу.", it: "Costa meno, ma poi ci metto un'ora per arrivare in ufficio."},
    {s: "B", uk: "Тоді` поговори` з не`ю. Мо`же, пого`диться на сімна`дцять.", it: "Allora parlale. Magari accetta diciassettemila."},
    {s: "A", uk: "Якшо` пола`годить кран — пого`джуся на сімна`дцять.", it: "Se aggiusta il rubinetto, accetto diciassettemila."},
    {s: "B", uk: "От це пра`вильно. І домовля`йтеся в ча`ті, не по телефо`ну.", it: "Ecco, così va bene. E mettetevi d'accordo per chat, non al telefono."},
    {s: "A", uk: "Зрозумі`в. Ну все, ща їй напишу`.", it: "Capito. Ok, adesso le scrivo."}
  ],
  gist: [
    {q: "Perché Saško è arrabbiato?", opts: ["La padrona di casa vuole alzare l'affitto", "Deve lasciare l'appartamento domani", "I vicini fanno rumore"], a: 0},
    {q: "Che cosa proporrà alla padrona di casa?", opts: ["Di firmare un contratto di due anni", "Diciassettemila, se lei aggiusta il rubinetto", "Di pagare diciottomila da gennaio"], a: 1}
  ],
  detail: [
    {q: "Quanto paga adesso Saško?", opts: ["Diciottomila grivne", "Diciassettemila grivne", "Quindicimila grivne"], a: 2},
    {q: "Da quanto tempo perde il rubinetto?", opts: ["Da una settimana", "Da un mese", "Da marzo"], a: 1},
    {q: "Quando scade il contratto?", opts: ["A gennaio", "A marzo", "A dicembre"], a: 0},
    {q: "Perché Saško non vuole trasferirsi sulla riva sinistra?", opts: ["Perché è troppo caro", "Perché non conosce nessuno lì", "Perché ci metterebbe un'ora per andare in ufficio"], a: 2}
  ],
  vocab: [
    {uk: "господи`ня / господа`р", it: "padrona / padrone di casa"},
    {uk: "підніма`ти ціну`", it: "alzare il prezzo"},
    {uk: "однокімна`тна (кварти`ра)", it: "monolocale (con una stanza oltre a cucina e bagno)"},
    {uk: "догові`р", it: "contratto"},
    {uk: "кран тече`", it: "il rubinetto perde"},
    {uk: "відня`ти з опла`ти", it: "scalare dall'affitto"},
    {uk: "без попере`дження", it: "senza preavviso"},
    {uk: "пого`дитися на…", it: "accettare (una cifra, una proposta)"}
  ],
  notes: "<p><b>Уявля`єш</b> (lett. «immagini») apre uno sfogo: «ti rendi conto?».</p><p>L'aspetto: <b>підніма`є ціну`</b> (imperfettivo, sta alzando, lo fa di continuo) contro <b>пола`годь сам</b> (imperativo perfettivo: aggiustalo, una volta, con un risultato).</p><p><b>Однокімна`тна</b>, <b>двокімна`тна</b>: l'aggettivo da solo indica l'appartamento, кварти`ра si sottintende.</p><p><b>Ну, це ще нічо`го</b> = «be', non è niente, c'è di peggio», per introdurre una storia peggiore.</p><p><b>Лівобере`жна</b> è sia una stazione della metro sia, nel parlato, tutta la riva sinistra del Dnipro, dove gli affitti costano meno.</p>"
},

/* ===================== l29 — B1, dopo l'unità 32 ===================== */
{
  id: "l29",
  after: 32,
  level: "B1",
  place: "Bar sportivo",
  title: "La partita",
  intro: "Due amici di vecchia data guardano una partita in un bar. Con loro c'è Natalka, che di calcio sa poco.",
  speakers: {A: {name: "Богда`н", sex: "m"}, B: {name: "Рома`н", sex: "m"}, C: {name: "Ната`лка", sex: "f"}},
  lines: [
    {s: "A", uk: "Ну все, почина`ється! Ната`лко, сіда`й бли`жче.", it: "Ecco, comincia! Natalka, siediti più vicino."},
    {s: "C", uk: "Я ті`льки за компа`нію. Хто з ким гра`є?", it: "Io sono qui solo per compagnia. Chi gioca contro chi?"},
    {s: "B", uk: "Дина`мо з Шахтаре`м. Найголовні`ший матч сезо`ну.", it: "Dinamo contro Šachtar. La partita più importante della stagione."},
    {s: "C", uk: "А ви за ко`го вболіва`єте?", it: "E voi per chi tifate?"},
    {s: "A", uk: "Я — за Дина`мо, все життя`.", it: "Io per la Dinamo, da sempre."},
    {s: "B", uk: "А я за Шахта`р. Тому` ми з ним сього`дні не розмовля`ємо.", it: "E io per lo Šachtar. Per questo oggi non ci parliamo."},
    {s: "C", uk: "Серйо`зно? Ви ж дру`зі зі шко`ли.", it: "Davvero? Ma siete amici dai tempi della scuola."},
    {s: "A", uk: "Дру`зі. Але` дев'яно`сто хвили`н — вороги`.", it: "Amici. Ma per novanta minuti nemici."},
    {s: "B", uk: "О! Пена`льті! Ну!", it: "Oh! Rigore! Dai!"},
    {s: "A", uk: "Яке` пена`льті?! Він же сам упа`в!", it: "Ma che rigore?! È caduto da solo!"},
    {s: "B", uk: "Сам? Ти шо, не ба`чив? Його` ж штовхну`ли!", it: "Da solo? Ma non hai visto? L'hanno spinto!"},
    {s: "C", uk: "А хто он той, шо весь час сва`риться з судде`ю?", it: "E chi è quello là che litiga sempre con l'arbitro?"},
    {s: "A", uk: "Це наш капіта`н. Він завжди` так.", it: "È il nostro capitano. Fa sempre così."},
    {s: "B", uk: "Гол! Гол! Оди`н — нуль!", it: "Gol! Gol! Uno a zero!"},
    {s: "A", uk: "Ну все. Не мо`жу на це диви`тися. Я по пи`во.", it: "Basta. Non ce la faccio a guardare. Vado a prendere la birra."},
    {s: "C", uk: "Візьми` й мені`. І карто`плю фрі.", it: "Prendine una anche a me. E le patatine fritte."},
    {s: "B", uk: "Богда`не, де ти? Дру`гий тайм уже` поча`вся!", it: "Bohdan, dove sei? Il secondo tempo è già cominciato!"},
    {s: "A", uk: "Я тут. Шо я пропусти`в?", it: "Sono qui. Cosa mi sono perso?"},
    {s: "C", uk: "Твої` заби`ли. Оди`н — оди`н.", it: "I tuoi hanno segnato. Uno a uno."},
    {s: "A", uk: "Та ти шо! Хто?", it: "Ma dai! Chi?"},
    {s: "C", uk: "Не зна`ю. Таки`й висо`кий, з бородо`ю. Усі` крича`ли.", it: "Non so. Uno alto, con la barba. Gridavano tutti."},
    {s: "B", uk: "Нови`й нападни`к. Ду`же га`рно заби`в, му`шу ви`знати.", it: "Il nuovo attaccante. Ha segnato benissimo, devo ammetterlo."},
    {s: "A", uk: "Ну от! Я пиша`юся на`шими хло`пцями.", it: "Ecco! Sono fiero dei nostri ragazzi."},
    {s: "C", uk: "А пи`во де?", it: "E la birra dov'è?"},
    {s: "A", uk: "Ой… Забу`в. Ща принесу`.", it: "Oh… L'ho dimenticata. Ora la porto."}
  ],
  gist: [
    {q: "Per quali squadre tifano i due amici?", opts: ["Entrambi per la Dinamo", "Bohdan per lo Šachtar, Roman per la Dinamo", "Bohdan per la Dinamo, Roman per lo Šachtar"], a: 2},
    {q: "Perché Bohdan si perde il gol della sua squadra?", opts: ["È andato a prendere la birra", "Era al telefono", "Litigava con Roman"], a: 0}
  ],
  detail: [
    {q: "Come finisce il punteggio che si sente alla fine?", opts: ["Uno a zero", "Uno a uno", "Due a uno"], a: 1},
    {q: "Chi ha segnato per la squadra di Bohdan?", opts: ["Il capitano", "Un difensore", "Il nuovo attaccante, alto e con la barba"], a: 2},
    {q: "Da quando si conoscono Bohdan e Roman?", opts: ["Dai tempi della scuola", "Dall'università", "Dal lavoro"], a: 0},
    {q: "Che cosa chiede Natalka a Bohdan?", opts: ["Un caffè", "Una birra e le patatine", "Il risultato"], a: 1}
  ],
  vocab: [
    {uk: "вболіва`ти за…", it: "tifare per…"},
    {uk: "матч", it: "partita"},
    {uk: "пена`льті", it: "rigore"},
    {uk: "штовхну`ти", it: "spingere (perf.)"},
    {uk: "сва`ритися з судде`ю", it: "litigare con l'arbitro"},
    {uk: "заби`ти (гол)", it: "segnare (un gol)"},
    {uk: "нападни`к", it: "attaccante"},
    {uk: "пиша`тися (+ strum.)", it: "essere fiero di"},
    {uk: "му`шу ви`знати", it: "devo ammetterlo"}
  ],
  notes: "<p>La reggenza dei verbi: <b>вболіва`ти за</b> + accusativo (за ко`го?), <b>сва`ритися з</b> + strumentale, <b>пиша`тися</b> + strumentale senza preposizione (на`шими хло`пцями).</p><p><b>Ми з ним не розмовля`ємо</b>: «noi con lui» = «io e lui». Costruzione tipica con i verbi reciproci.</p><p><b>Я по пи`во</b>: ellissi di «я піду` по пи`во», «vado a prendere la birra».</p><p><b>Твої` заби`ли</b>: «i tuoi», cioè la tua squadra. <b>Оди`н — нуль</b> si legge così il punteggio.</p><p><b>Он той</b> = «quello là» (indicando).</p>"
},

/* ===================== l30 — B1, dopo l'unità 33 ===================== */
{
  id: "l30",
  after: 33,
  level: "B1",
  place: "A casa, poi al telefono",
  title: "Un bilocale a Obolon'",
  intro: "Olena e Marko cercano un appartamento da dividere. Trovano un annuncio e chiamano la proprietaria.",
  speakers: {A: {name: "Оле`на", sex: "f"}, B: {name: "Ма`рко", sex: "m"}, C: {name: "Ві`ра Іва`нівна", sex: "f"}},
  lines: [
    {s: "A", uk: "Диви`сь, ось ця, на Оболо`ні. Двокімна`тна, сімна`дцять ти`сяч.", it: "Guarda, questo qui, a Obolon'. Bilocale, diciassettemila."},
    {s: "B", uk: "Сімна`дцять на двох — норма`льно. А з яко`го числа`?", it: "Diciassette in due va bene. E da che giorno?"},
    {s: "A", uk: "З пе`ршого лю`того.", it: "Dal primo febbraio."},
    {s: "B", uk: "З пе`ршого лю`того? Ми ж зі старо`ї виїжджа`ємо п'ятна`дцятого сі`чня.", it: "Dal primo febbraio? Ma dal vecchio usciamo il quindici gennaio."},
    {s: "A", uk: "Ну, два ти`жні поживе`мо в моє`ї ма`ми.", it: "Be', per due settimane stiamo da mia madre."},
    {s: "B", uk: "Твоя` ма`ма нас уб'є`.", it: "Tua madre ci ammazza."},
    {s: "A", uk: "Не вб'є`. Два ти`жні — не пів ро`ку.", it: "Non ci ammazza. Due settimane non sono sei mesi."},
    {s: "B", uk: "Гара`зд. А депози`т?", it: "Va bene. E il deposito?"},
    {s: "A", uk: "Пи`шуть: опла`та за пе`рший мі`сяць плюс депози`т. І аге`нту — полови`на мі`сяця.", it: "Scrivono: il primo mese più il deposito. E all'agente metà mensilità."},
    {s: "B", uk: "Ой. Це скі`льки ра`зом?", it: "Ahi. E quanto fa in tutto?"},
    {s: "A", uk: "Со`рок дві ти`сячі з полови`ною.", it: "Quarantaduemila e cinquecento."},
    {s: "B", uk: "Ну, на двох — терпи`мо. Дзвони`!", it: "Be', in due si può sopportare. Chiama!"},
    {s: "C", uk: "Слу`хаю.", it: "Pronto."},
    {s: "A", uk: "До`брий день! Я щодо кварти`ри на Оболо`ні. Вона` ще ві`льна?", it: "Buongiorno! Chiamo per l'appartamento a Obolon'. È ancora libero?"},
    {s: "C", uk: "Ві`льна. Але` вже бага`то хто дзвони`в. Коли` хо`чете подиви`тися?", it: "Sì. Ma hanno già chiamato in tanti. Quando volete vederlo?"},
    {s: "A", uk: "А сього`дні мо`жна? Пі`сля шо`стої?", it: "Si può oggi? Dopo le sei?"},
    {s: "C", uk: "Пі`сля шо`стої мене` не бу`де. Мо`жу сього`дні о пів на шо`сту або` за`втра о дев'я`тій ра`нку.", it: "Dopo le sei non ci sono. Posso oggi alle cinque e mezza oppure domani alle nove di mattina."},
    {s: "A", uk: "О пів на шо`сту ми з робо`ти не всти`гнемо…", it: "Alle cinque e mezza dal lavoro non facciamo in tempo…"},
    {s: "B", uk: "Бери` за`втра! Я відпрошу`ся.", it: "Prendi domani! Chiedo un permesso."},
    {s: "A", uk: "Тоді` за`втра о дев'я`тій. А ви здає`те мі`німум на рік?", it: "Allora domani alle nove. Lei affitta per minimo un anno?"},
    {s: "C", uk: "Мі`німум на рік. І без твари`н, будь ла`ска.", it: "Minimo un anno. E niente animali, per favore."},
    {s: "A", uk: "У нас ті`льки ка`ктус.", it: "Abbiamo solo un cactus."},
    {s: "C", uk: "Ка`ктус мо`жна. Адре`су ски`ну в повідо`мленні.", it: "Il cactus si può. L'indirizzo ve lo mando per messaggio."},
    {s: "A", uk: "Дя`кую! До за`втра!", it: "Grazie! A domani!"}
  ],
  gist: [
    {q: "Che cosa ottengono alla fine della telefonata?", opts: ["Firmano subito il contratto", "Un appuntamento per vedere l'appartamento domani mattina", "Uno sconto sull'affitto"], a: 1},
    {q: "Perché non vanno a vederlo oggi?", opts: ["Alle cinque e mezza sono ancora al lavoro", "La proprietaria è in vacanza", "L'appartamento è già affittato"], a: 0}
  ],
  detail: [
    {q: "Da quando è libero l'appartamento?", opts: ["Dal quindici gennaio", "Dal primo marzo", "Dal primo febbraio"], a: 2},
    {q: "Dove staranno per due settimane?", opts: ["Dalla madre di Olena", "Da un amico di Marko", "In un ostello"], a: 0},
    {q: "Quanto devono pagare all'inizio in tutto?", opts: ["Diciassettemila", "Trentaquattromila", "Quarantaduemila e cinquecento"], a: 2},
    {q: "Quale condizione pone la proprietaria?", opts: ["Niente fumo", "Niente animali", "Niente ospiti"], a: 1}
  ],
  vocab: [
    {uk: "двокімна`тна (кварти`ра)", it: "bilocale (due stanze)"},
    {uk: "з яко`го числа`?", it: "da che giorno?"},
    {uk: "депози`т", it: "deposito cauzionale"},
    {uk: "аге`нт", it: "agente immobiliare"},
    {uk: "терпи`мо", it: "sopportabile, si può fare"},
    {uk: "відпроси`тися (відпрошу`ся)", it: "chiedere un permesso al lavoro"},
    {uk: "здава`ти (кварти`ру)", it: "dare in affitto"},
    {uk: "ски`нути в повідо`мленні", it: "mandare per messaggio"}
  ],
  notes: "<p>Le date: <b>з пе`ршого лю`того</b> (dal primo febbraio), <b>п'ятна`дцятого сі`чня</b> (il quindici gennaio): numero ordinale e mese al genitivo.</p><p><b>Пів на шо`сту</b> = le cinque e mezza: la mezz'ora che manca alle sei. <b>Мі`німум на рік</b>, <b>пів ро`ку</b>: le durate con на + accusativo.</p><p><b>Ві`льна</b> si riferisce a кварти`ра: per questo è femminile, anche se in italiano diciamo «libero» (l'appartamento).</p><p><b>Бага`то хто дзвони`в</b> = «hanno chiamato in molti»: бага`то хто regge il verbo al singolare.</p><p><b>Слу`хаю</b> («ascolto») è un modo comune di rispondere al telefono.</p>"
},

/* ===================== l31 — B1, dopo l'unità 34 ===================== */
{
  id: "l31",
  after: 34,
  level: "B1",
  place: "Caffè",
  title: "Il colloquio di lavoro",
  intro: "Katja è appena uscita da un colloquio di lavoro e lo racconta a un amico.",
  speakers: {A: {name: "Ка`тя", sex: "f"}, B: {name: "Іва`н", sex: "m"}},
  lines: [
    {s: "B", uk: "Ну як співбе`сіда? Розка`зуй!", it: "Allora, com'è andato il colloquio? Racconta!"},
    {s: "A", uk: "Ой, ди`вна була`. Їх було` тро`є, і всі ста`вили рі`зні пита`ння.", it: "Oh, è stato strano. Erano in tre, e tutti facevano domande diverse."},
    {s: "B", uk: "Тро`є? Ого`.", it: "In tre? Accidenti."},
    {s: "A", uk: "Споча`тку ме`неджерка з персона`лу запита`ла, чому` я йду з тепері`шньої робо`ти.", it: "Prima la responsabile del personale mi ha chiesto perché lascio il lavoro attuale."},
    {s: "B", uk: "І шо ти сказа`ла?", it: "E tu cosa hai detto?"},
    {s: "A", uk: "Сказа`ла пра`вду: шо мені` ма`ло пла`тять.", it: "Ho detto la verità: che mi pagano poco."},
    {s: "B", uk: "Ну, че`сно.", it: "Be', onesto."},
    {s: "A", uk: "По`тім дире`ктор запита`в, чи я гото`ва працюва`ти у вихідні`.", it: "Poi il direttore mi ha chiesto se sono disposta a lavorare nel fine settimana."},
    {s: "B", uk: "О-о. І шо ти?", it: "Oh oh. E tu?"},
    {s: "A", uk: "Сказа`ла, шо і`ноді — так, а щоти`жня — ні.", it: "Ho detto che ogni tanto sì, ma ogni settimana no."},
    {s: "B", uk: "Пра`вильно. А тре`тій?", it: "Giusto. E il terzo?"},
    {s: "A", uk: "А тре`тій — це наві`ть смі`шно. Попроси`в, шоб я розказа`ла про се`бе англі`йською.", it: "Il terzo, è quasi comico. Mi ha chiesto di presentarmi in inglese."},
    {s: "B", uk: "Англі`йською? Ти ж каза`ла, шо там англі`йська не потрі`бна.", it: "In inglese? Ma avevi detto che lì l'inglese non serve."},
    {s: "A", uk: "От і я так ду`мала. А він ка`же, шо з насту`пного ро`ку в них бу`дуть кліє`нти з По`льщі.", it: "Lo pensavo anch'io. E lui dice che dall'anno prossimo avranno clienti dalla Polonia."},
    {s: "B", uk: "І як? Ти ж давно` не практикува`ла.", it: "E com'è andata? Non ti eserciti da tanto."},
    {s: "A", uk: "Ну, шось сказа`ла. Здає`ться, норма`льно.", it: "Be', qualcosa ho detto. Mi sembra bene."},
    {s: "B", uk: "А про гро`ші говори`ли?", it: "E dei soldi avete parlato?"},
    {s: "A", uk: "Ага`. Сказа`ли, шо на поча`тку бу`де три`дцять ти`сяч, а пі`сля випробува`льного те`рміну — три`дцять п'ять.", it: "Sì. Hanno detto che all'inizio sono trentamila, e dopo il periodo di prova trentacinquemila."},
    {s: "B", uk: "Нічо`го собі`! Це ж на де`сять бі`льше, ніж за`раз.", it: "Caspita! Sono diecimila in più di adesso."},
    {s: "A", uk: "На ві`сім. За`раз у ме`не два`дцять сім.", it: "Ottomila. Adesso ne prendo ventisette."},
    {s: "B", uk: "І коли` вони` даду`ть ві`дповідь?", it: "E quando ti danno una risposta?"},
    {s: "A", uk: "Обіця`ли зателефонува`ти до п'я`тниці.", it: "Hanno promesso di chiamare entro venerdì."},
    {s: "B", uk: "Трима`ю кулаки`!", it: "Incrocio le dita!"}
  ],
  gist: [
    {q: "Quante persone hanno fatto il colloquio a Katja?", opts: ["Una", "Tre", "Due"], a: 1},
    {q: "Che cosa ha sorpreso Katja?", opts: ["Le hanno chiesto di presentarsi in inglese", "Le hanno offerto meno soldi", "Il colloquio è durato pochissimo"], a: 0}
  ],
  detail: [
    {q: "Perché Katja vuole lasciare il lavoro attuale?", opts: ["È troppo lontano", "Lavora anche nel fine settimana", "La pagano poco"], a: 2},
    {q: "Quanto guadagnerebbe dopo il periodo di prova?", opts: ["Trentamila", "Trentacinquemila", "Ventisettemila"], a: 1},
    {q: "Perché serve l'inglese nel nuovo lavoro?", opts: ["Dall'anno prossimo avranno clienti dalla Polonia", "Il direttore è straniero", "Dovrà viaggiare all'estero"], a: 0},
    {q: "Quando le daranno una risposta?", opts: ["Domani", "Lunedì", "Entro venerdì"], a: 2}
  ],
  vocab: [
    {uk: "співбе`сіда", it: "colloquio di lavoro"},
    {uk: "ме`неджерка з персона`лу", it: "responsabile del personale (donna)"},
    {uk: "тепері`шній", it: "attuale"},
    {uk: "ста`вити пита`ння", it: "fare domande"},
    {uk: "випробува`льний те`рмін", it: "periodo di prova"},
    {uk: "Нічо`го собі`!", it: "Caspita! Però!"},
    {uk: "Трима`ю кулаки`!", it: "Incrocio le dita! (lett. «tengo i pugni»)"}
  ],
  notes: "<p>Il discorso indiretto: <b>запита`ла, чому` я йду…</b>; <b>запита`в, чи я гото`ва…</b> (domanda sì/no con <b>чи</b>); <b>попроси`в, шоб я розказа`ла…</b> (richiesta con <b>щоб</b> + passato); <b>ка`же, шо…</b>. Il tempo del verbo resta quello della frase originale.</p><p><b>Шоб</b> è la pronuncia parlata di щоб.</p><p><b>От і я так ду`мала</b> = «è quello che pensavo anch'io».</p><p><b>На ві`сім</b>: Katja corregge l'amico con un'ellissi («di ottomila»). Nel parlato le migliaia spesso non si dicono: <b>два`дцять сім</b> = 27 000.</p>"
},

/* ===================== l32 — B1, dopo l'unità 35 ===================== */
{
  id: "l32",
  after: 35,
  level: "B1",
  place: "In ufficio",
  title: "Il telefono rotto",
  intro: "Vika cerca da stamattina di chiamare un collega, che non risponde mai. Quando finalmente lo vede, capisce perché.",
  speakers: {A: {name: "Яросла`в", sex: "m"}, B: {name: "Ві`ка", sex: "f"}},
  lines: [
    {s: "B", uk: "Яросла`ве, ти чому` не відповіда`єш? Я тобі` зра`нку дзвоню`.", it: "Jaroslav, perché non rispondi? Ti chiamo da stamattina."},
    {s: "A", uk: "Бо телефо`н… Ось, диви`сь.", it: "Perché il telefono… Ecco, guarda."},
    {s: "B", uk: "Ой! Шо з ним?", it: "Oh! Che gli è successo?"},
    {s: "A", uk: "Упа`в у метро`. На ескала`торі.", it: "È caduto in metro. Sulla scala mobile."},
    {s: "B", uk: "Як?", it: "Come?"},
    {s: "A", uk: "Хтось мене` штовхну`в, і він ви`пав з руки`. Пря`мо на схо`ди.", it: "Qualcuno mi ha spinto e mi è scivolato di mano. Dritto sui gradini."},
    {s: "B", uk: "І ніхто` не допомі`г?", it: "E nessuno ti ha aiutato?"},
    {s: "A", uk: "Яка`сь жі`нка підняла` і відда`ла. Але` екра`н… сама` ба`чиш.", it: "Una signora l'ha raccolto e me l'ha dato. Ma lo schermo… vedi tu stessa."},
    {s: "B", uk: "А він узагалі` вмика`ється?", it: "Ma almeno si accende?"},
    {s: "A", uk: "Вмика`ється, але` нічо`го не ви`дно. І сенсо`р не працю`є.", it: "Si accende, ma non si vede niente. E il touch non funziona."},
    {s: "B", uk: "Тре в ремо`нт. Тут десь недале`ко є яка`сь майсте`рня, біля по`шти.", it: "Bisogna portarlo a riparare. Qui vicino c'è un laboratorio, vicino alla posta."},
    {s: "A", uk: "Я вже ходи`в. Ка`жуть, екра`на нема`, тре замовля`ти. Два ти`жні чека`ти.", it: "Ci sono già andato. Dicono che lo schermo non ce l'hanno, bisogna ordinarlo. Due settimane di attesa."},
    {s: "B", uk: "Два ти`жні без телефо`ну? Як ти бу`деш?", it: "Due settimane senza telefono? E come farai?"},
    {s: "A", uk: "Не зна`ю. У ме`не там усе`: банк, квитки`, паро`лі…", it: "Non so. Lì ho tutto: la banca, i biglietti, le password…"},
    {s: "B", uk: "А ста`рого в те`бе нема`? Хоч яко`гось?", it: "E un vecchio telefono non ce l'hai? Uno qualsiasi?"},
    {s: "A", uk: "Десь удо`ма був. Але` я не пам'ята`ю, куди` його` покла`в.", it: "Da qualche parte a casa c'era. Ma non ricordo dove l'ho messo."},
    {s: "B", uk: "У ме`не є запасни`й. Нічо`го особли`вого, але` дзвони`ти мо`жна.", it: "Io ne ho uno di riserva. Niente di speciale, ma si può telefonare."},
    {s: "A", uk: "Серйо`зно? Ві`ко, ти мене` ряту`єш.", it: "Davvero? Vika, mi salvi."},
    {s: "B", uk: "Принесу` за`втра. Але` в ме`не умо`ва.", it: "Te lo porto domani. Ma ho una condizione."},
    {s: "A", uk: "Яка`?", it: "Quale?"},
    {s: "B", uk: "На ескала`торі — ніко`ли з телефо`ном у руці`.", it: "Sulla scala mobile mai con il telefono in mano."},
    {s: "A", uk: "Домо`вились. Відтепе`р ті`льки в рюкзаку`.", it: "D'accordo. D'ora in poi solo nello zaino."},
    {s: "B", uk: "А до ре`чі, скі`льки ко`штує ремо`нт?", it: "A proposito, quanto costa la riparazione?"},
    {s: "A", uk: "Три ти`сячі вісімсо`т. Деше`вше, ніж нови`й, але`…", it: "Tremilaottocento. Meno di uno nuovo, ma…"}
  ],
  gist: [
    {q: "Che cosa è successo al telefono di Jaroslav?", opts: ["Gliel'hanno rubato in metro", "È caduto sulla scala mobile e si è rotto lo schermo", "È caduto nell'acqua"], a: 1},
    {q: "Come lo aiuterà Vika?", opts: ["Gli presterà il suo telefono di riserva", "Lo accompagnerà a riparare il telefono", "Gli presterà i soldi per un telefono nuovo"], a: 0}
  ],
  detail: [
    {q: "Chi ha raccolto il telefono?", opts: ["Un poliziotto", "Jaroslav stesso", "Una signora"], a: 2},
    {q: "Quanto deve aspettare per la riparazione?", opts: ["Due giorni", "Due settimane", "Un mese"], a: 1},
    {q: "Quanto costa la riparazione?", opts: ["Tremilaottocento grivne", "Ottocento grivne", "Tremila grivne"], a: 0},
    {q: "Perché Jaroslav non usa il suo vecchio telefono?", opts: ["È rotto anche quello", "L'ha regalato", "Non ricorda dove l'ha messo"], a: 2}
  ],
  vocab: [
    {uk: "ескала`тор", it: "scala mobile"},
    {uk: "ви`пасти з руки`", it: "sfuggire di mano, cadere di mano"},
    {uk: "екра`н", it: "schermo"},
    {uk: "вмика`тися", it: "accendersi"},
    {uk: "майсте`рня", it: "laboratorio di riparazioni"},
    {uk: "паро`ль", it: "password"},
    {uk: "запасни`й", it: "di riserva"},
    {uk: "ряту`вати", it: "salvare"},
    {uk: "відтепе`р", it: "d'ora in poi"}
  ],
  notes: "<p>I pronomi indefiniti e negativi: <b>хтось</b> (qualcuno), <b>яка`сь жі`нка</b> (una signora qualunque), <b>десь</b> (da qualche parte), <b>хоч яко`гось</b> (almeno uno qualsiasi); <b>ніхто` не допомі`г</b>, <b>нічо`го не ви`дно</b>, <b>ніко`ли</b>: con i negativi il verbo resta negato.</p><p><b>Сама` ба`чиш</b> = «vedi da sola», cioè «guarda tu stessa».</p><p><b>Екра`на нема`</b>: genitivo di assenza («non c'è lo schermo» in magazzino).</p><p><b>Як ти бу`деш?</b> = «come farai?», con бу`ти da solo, molto colloquiale.</p>"
},

/* ===================== l33 — B1, dopo l'unità 37 ===================== */
{
  id: "l33",
  after: 37,
  level: "B1",
  place: "In ufficio, lunedì mattina",
  title: "Il viaggio a Leopoli",
  intro: "Petro è tornato da un fine settimana a Leopoli e racconta ai colleghi come ci è arrivato. Loro lo interrompono di continuo.",
  speakers: {A: {name: "Петро`", sex: "m"}, B: {name: "Га`ля", sex: "f"}, C: {name: "Ю`рій", sex: "m"}},
  lines: [
    {s: "B", uk: "Пе`тре, ну як Львів?", it: "Petro, allora, com'è andata a Leopoli?"},
    {s: "A", uk: "Львів — чудо`во. А от доро`га… Слу`хайте. Сіда`ю я в по`тяг у п'я`тницю…", it: "Leopoli benissimo. Ma il viaggio… Sentite. Salgo sul treno venerdì…"},
    {s: "C", uk: "Нічни`й?", it: "Il notturno?"},
    {s: "A", uk: "Ні, о шо`стій ве`чора. Мав бу`ти у Льво`ві о пів на двана`дцяту.", it: "No, alle sei di sera. Dovevo essere a Leopoli alle undici e mezza."},
    {s: "B", uk: "І?", it: "E?"},
    {s: "A", uk: "І десь пі`сля Ві`нниці ми стоїмо`. Годи`ну стоїмо`, дві…", it: "E da qualche parte dopo Vinnycja ci fermiamo. Fermi un'ora, due…"},
    {s: "C", uk: "Затри`мка?", it: "Un ritardo?"},
    {s: "A", uk: "Ага`, провідни`ця ка`же: техні`чні причи`ни. Коро`тше, стоїмо`.", it: "Sì, la capotreno dice: motivi tecnici. Insomma, siamo fermi."},
    {s: "B", uk: "Ну, це бува`є.", it: "Be', capita."},
    {s: "A", uk: "Чека`й, це ще не все. На які`йсь ста`нції я ви`йшов по ка`ву.", it: "Aspetta, non è finita. A una stazione sono sceso a prendere un caffè."},
    {s: "C", uk: "Ой, ні. Не кажи` мені`…", it: "Oh, no. Non dirmi che…"},
    {s: "A", uk: "Так. Поверта`юся — а по`тяга нема`.", it: "Sì. Torno, e il treno non c'è più."},
    {s: "B", uk: "Та ну! А ре`чі?", it: "Ma dai! E i bagagli?"},
    {s: "A", uk: "Ре`чі в ваго`ні. До`бре, хоч телефо`н був у кише`ні.", it: "I bagagli nel vagone. Per fortuna almeno il telefono era in tasca."},
    {s: "C", uk: "І шо ти зроби`в?", it: "E cosa hai fatto?"},
    {s: "A", uk: "Побі`г до ка`си. А ка`са зачи`нена — пі`зно ж.", it: "Sono corso alla biglietteria. Ma la biglietteria era chiusa, era tardi."},
    {s: "B", uk: "Жах.", it: "Che incubo."},
    {s: "A", uk: "І тут підхо`дить такси`ст. Ка`же: «Дожене`мо на насту`пній ста`нції. Ти`сяча гри`вень».", it: "E a quel punto si avvicina un tassista. Dice: «Lo raggiungiamo alla prossima stazione. Mille grivne»."},
    {s: "C", uk: "Ти`сяча? І ти пої`хав?", it: "Mille? E tu sei andato?"},
    {s: "A", uk: "А шо мені` було` роби`ти? Пої`хав.", it: "E che altro potevo fare? Sono andato."},
    {s: "B", uk: "І встиг?", it: "E hai fatto in tempo?"},
    {s: "A", uk: "Встиг! За дві хвили`ни до відпра`влення. Провідни`ця так здивува`лася!", it: "Sì! Due minuti prima della partenza. La capotreno era stupitissima!"},
    {s: "C", uk: "А у Львів коли` приї`хав?", it: "E a Leopoli quando sei arrivato?"},
    {s: "A", uk: "О пів на тре`тю но`чі. А не о пів на двана`дцяту.", it: "Alle due e mezza di notte. Invece che alle undici e mezza."},
    {s: "B", uk: "Ну, зате бу`де шо розка`зувати.", it: "Be', in compenso avrai qualcosa da raccontare."}
  ],
  gist: [
    {q: "Che cosa è successo a Petro durante il viaggio?", opts: ["Ha perso il portafoglio", "Ha perso la coincidenza a Vinnycja", "È sceso a prendere un caffè e il treno è ripartito senza di lui"], a: 2},
    {q: "Come ha risolto il problema?", opts: ["Ha raggiunto il treno in taxi alla stazione successiva", "Ha preso il treno del mattino", "Ha dormito alla stazione"], a: 0}
  ],
  detail: [
    {q: "A che ora doveva arrivare a Leopoli?", opts: ["Alle sei di sera", "Alle undici e mezza", "Alle due e mezza"], a: 1},
    {q: "Dove si è fermato il treno a lungo?", opts: ["Dopo Vinnycja", "Prima di Kyiv", "A Leopoli"], a: 0},
    {q: "Quanto gli è costato il taxi?", opts: ["Cinquecento grivne", "Duemila grivne", "Mille grivne"], a: 2},
    {q: "Dove erano le sue cose mentre il treno ripartiva?", opts: ["In tasca", "Nel vagone", "Nel taxi"], a: 1}
  ],
  vocab: [
    {uk: "затри`мка", it: "ritardo"},
    {uk: "провідни`ця", it: "capotreno, addetta al vagone"},
    {uk: "техні`чні причи`ни", it: "motivi tecnici"},
    {uk: "ви`йти по ка`ву", it: "scendere a prendere un caffè"},
    {uk: "ре`чі", it: "cose, bagagli"},
    {uk: "догна`ти (дожене`мо)", it: "raggiungere, riprendere (chi è partito prima)"},
    {uk: "за дві хвили`ни до відпра`влення", it: "due minuti prima della partenza"},
    {uk: "зате", it: "in compenso"}
  ],
  notes: "<p>Il <b>presente narrativo</b>: per rendere vivo un racconto al passato si passa al presente, «<b>сіда`ю</b> я в по`тяг… <b>стоїмо`</b>… <b>поверта`юся</b>…», proprio come in italiano.</p><p><b>А от доро`га…</b>: <b>а от</b> introduce un contrasto, «ma invece…».</p><p><b>По ка`ву</b> = per (prendere) il caffè: <b>по</b> + accusativo indica lo scopo di un movimento.</p><p><b>А шо мені` було` роби`ти?</b> = «e che altro dovevo fare?»: dativo + було` + infinito.</p><p>Le domande brevi degli ascoltatori (<b>І?</b>, <b>Нічни`й?</b>, <b>Затри`мка?</b>) servono a spingere il racconto: imparare a farle rende la conversazione naturale.</p>"
},

/* ===================== l34 — B1, dopo l'unità 39 ===================== */
{
  id: "l34",
  after: 39,
  level: "B1",
  place: "In ufficio, al mattino",
  title: "Dopo una notte di allarme",
  intro: "Mattina in ufficio dopo una notte con l'allarme aereo. Tre colleghi raccontano come l'hanno passata e si organizzano per la giornata.",
  speakers: {A: {name: "Со`ня", sex: "f"}, B: {name: "Вади`м", sex: "m"}, C: {name: "Тетя`на", sex: "f"}},
  lines: [
    {s: "C", uk: "До`брий ра`нок. Ой, які` ви сього`дні…", it: "Buongiorno. Oh, che facce che avete oggi…"},
    {s: "A", uk: "Не кажи`. Я спа`ла годи`ни три.", it: "Non dirlo. Avrò dormito tre ore."},
    {s: "B", uk: "Я теж. О дру`гій но`чі триво`га, а відбі`й аж о п'я`тій.", it: "Anch'io. Alle due di notte l'allarme, e il cessato allarme solo alle cinque."},
    {s: "C", uk: "У нас на Лівобере`жній теж. Я ли`ше о шо`стій засну`ла.", it: "Da noi sulla riva sinistra uguale. Mi sono addormentata solo alle sei."},
    {s: "A", uk: "Ви ходи`ли в укриття`?", it: "Siete andati al rifugio?"},
    {s: "B", uk: "Ми з дружи`ною й дітьми` — в метро`. У нас ста`нція по`руч, п'ять хвили`н.", it: "Io con mia moglie e i bambini in metro. Abbiamo la stazione vicino, cinque minuti."},
    {s: "C", uk: "А ді`ти як?", it: "E i bambini come stanno?"},
    {s: "B", uk: "Спа`ли пря`мо на ла`вці. Вони` вже зви`кли.", it: "Hanno dormito direttamente sulla panchina. Ormai ci sono abituati."},
    {s: "A", uk: "А я в коридо`рі. Пра`вило двох стін.", it: "Io invece in corridoio. La regola delle due pareti."},
    {s: "C", uk: "Я теж у коридо`рі. З ко`вдрою, водо`ю і заря`дкою.", it: "Anch'io in corridoio. Con una coperta, l'acqua e il caricabatterie."},
    {s: "B", uk: "До ре`чі, триво`жна валі`за в те`бе зі`брана?", it: "A proposito, ce l'hai pronta la borsa d'emergenza?"},
    {s: "C", uk: "Ну… наполови`ну.", it: "Be'… a metà."},
    {s: "B", uk: "Збери`. Докуме`нти, лі`ки, вода`, гро`ші готі`вкою. Це п'ять хвили`н.", it: "Preparala. Documenti, medicine, acqua, contanti. Sono cinque minuti."},
    {s: "C", uk: "Та`к-та`к, зна`ю. Сього`дні вве`чері зберу`.", it: "Sì, sì, lo so. Stasera la preparo."},
    {s: "A", uk: "Слу`хайте, а нара`да о дев'я`тій бу`де? Бо я сього`дні зо`всім не в фо`рмі.", it: "Sentite, ma la riunione delle nove si fa? Perché oggi non sono proprio in forma."},
    {s: "C", uk: "Перенесли` на одина`дцяту. Керівни`к написа`в о сьо`мій.", it: "L'hanno spostata alle undici. Il capo l'ha scritto alle sette."},
    {s: "B", uk: "О, це до`бре.", it: "Oh, bene."},
    {s: "A", uk: "Тоді` я ще всти`гну ви`пити ка`ву.", it: "Allora faccio ancora in tempo a bere un caffè."},
    {s: "B", uk: "А якшо` вдень зно`ву триво`га?", it: "E se di giorno c'è di nuovo l'allarme?"},
    {s: "C", uk: "Тоді` як завжди`: ідемо` в укриття` в підва`лі, і нара`да там.", it: "Allora come sempre: andiamo nel rifugio in cantina e la riunione si fa lì."},
    {s: "A", uk: "З ноутбу`ками на колі`нах. Уже` зви`чно.", it: "Con i portatili sulle ginocchia. Ormai è normale."},
    {s: "B", uk: "Головне` — всі живі` й здоро`ві.", it: "L'importante è che stiamo tutti bene."},
    {s: "C", uk: "Так. Ну, ка`ва на ку`хні, хто хо`че.", it: "Sì. Allora, il caffè è in cucina, per chi lo vuole."}
  ],
  gist: [
    {q: "Perché i colleghi sono stanchi?", opts: ["Hanno lavorato fino a tardi", "Di notte c'è stato un allarme aereo", "Hanno festeggiato un compleanno"], a: 1},
    {q: "Che cosa è cambiato nella giornata di lavoro?", opts: ["La riunione è stata spostata alle undici", "La riunione è stata annullata", "Lavorano tutti da casa"], a: 0}
  ],
  detail: [
    {q: "Quanto è durato l'allarme?", opts: ["Dall'una alle tre", "Dalle due alle sei", "Dalle due alle cinque"], a: 2},
    {q: "Dove ha passato la notte Vadym con la famiglia?", opts: ["Nella metro", "In corridoio", "In cantina"], a: 0},
    {q: "Che cosa deve fare Tetjana stasera?", opts: ["Comprare una coperta", "Finire di preparare la borsa d'emergenza", "Scrivere al capo"], a: 1},
    {q: "Dove si terrà la riunione se di giorno suona l'allarme?", opts: ["Nella stazione della metro", "Online da casa", "Nel rifugio in cantina"], a: 2}
  ],
  vocab: [
    {uk: "(повітря`на) триво`га", it: "allarme (aereo)"},
    {uk: "відбі`й", it: "cessato allarme"},
    {uk: "укриття`", it: "rifugio"},
    {uk: "пра`вило двох стін", it: "la regola delle due pareti (ripararsi dietro almeno due muri)"},
    {uk: "заря`дка", it: "caricabatterie"},
    {uk: "триво`жна валі`за", it: "borsa d'emergenza (lett. «valigia d'allarme»)"},
    {uk: "підва`л", it: "cantina, seminterrato"},
    {uk: "не в фо`рмі", it: "non in forma"},
    {uk: "Головне` — …", it: "L'importante è che…"}
  ],
  notes: "<p>Nel parlato si dice semplicemente <b>триво`га</b> per повітря`на триво`га, e <b>відбі`й</b> per la fine dell'allarme.</p><p><b>Годи`ни три</b>: ancora il numero dopo il sostantivo = «circa tre ore».</p><p><b>Аж о п'я`тій</b>: <b>аж</b> sottolinea che è tardi, «solo alle cinque».</p><p><b>Ми з дружи`ною</b> = «io e mia moglie» (lett. «noi con la moglie»).</p><p><b>Уже` зви`чно</b>, <b>вони` вже зви`кли</b>: la conversazione è pratica e senza drammi; così ne parlano davvero i colleghi a Kyiv.</p><p><b>Головне` — всі живі` й здоро`ві</b> è una frase che si sente spesso dopo una notte difficile.</p>"
}

);
