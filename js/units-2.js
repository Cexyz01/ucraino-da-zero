// Unità 9–16 — livello A1 (seconda parte del corso)
// Convenzione: il backtick ` segue la vocale accentata (convertito dal motore in accento acuto).
window.UNITS = window.UNITS || [];
UNITS.push(

/* ============================================================ 9 */
{
  id: 9,
  title: "Ї`жа і напо`ї",
  titleIt: "Cibo e bevande",
  goal: "Ordinare da mangiare e da bere in un caffè, dire cosa vuoi, mangi e bevi, usando l'accusativo.",
  words: [
    {uk:"ка`ва", it:"caffè (f.)"},
    {uk:"чай", it:"tè (m.)"},
    {uk:"вода`", it:"acqua (f.) — acc. во`ду"},
    {uk:"молоко`", it:"latte (n.)"},
    {uk:"сік", it:"succo (m.)"},
    {uk:"хліб", it:"pane (m.)"},
    {uk:"сир", it:"formaggio (m.)"},
    {uk:"м'я`со", it:"carne (n.)"},
    {uk:"ри`ба", it:"pesce (f.)"},
    {uk:"суп", it:"zuppa, minestra (m.)"},
    {uk:"сала`т", it:"insalata (m.)"},
    {uk:"борщ", it:"borsch, zuppa di barbabietola (m.)"},
    {uk:"варе`ники", it:"varenyky, ravioli ucraini (pl.)"},
    {uk:"цу`кор", it:"zucchero (m.)"},
    {uk:"меню`", it:"menù (n., invariabile)"},
    {uk:"раху`нок", it:"conto (m.)"},
    {uk:"ї`сти", it:"mangiare (їм, їси`)"},
    {uk:"пи`ти", it:"bere (п'ю, п'єш)"},
    {uk:"хоті`ти", it:"volere (хо`чу, хо`чеш)"},
    {uk:"смачни`й", it:"buono, gustoso"}
  ],
  phrases: [
    {uk:"Мені` ка`ву, будь ла`ска.", it:"Per me un caffè, per favore."},
    {uk:"Що ви хо`чете?", it:"Cosa desidera? / Cosa volete?"},
    {uk:"Мо`жна меню`, будь ла`ска?", it:"Posso avere il menù, per favore?"},
    {uk:"Що ви ра`дите?", it:"Cosa mi consiglia?"},
    {uk:"Я хо`чу ка`ву з молоко`м.", it:"Voglio un caffè con il latte."},
    {uk:"Смачно`го!", it:"Buon appetito!"},
    {uk:"Ду`же сма`чно!", it:"Buonissimo! (Molto gustoso!)"},
    {uk:"Раху`нок, будь ла`ска.", it:"Il conto, per favore."},
    {uk:"Я вегетаріа`нець. / Я вегетаріа`нка.", it:"Sono vegetariano. / Sono vegetariana."}
  ],
  dialogue: {
    title: "In una caffetteria di Leopoli",
    lines: [
      {who:"Офіціа`нтка", uk:"До`брий день! Що ви хо`чете?", it:"Buongiorno! Cosa desidera?"},
      {who:"Ма`рко", uk:"До`брий день! Мені` ка`ву, будь ла`ска.", it:"Buongiorno! Per me un caffè, per favore."},
      {who:"Офіціа`нтка", uk:"Чо`рну ка`ву чи з молоко`м?", it:"Caffè nero o con il latte?"},
      {who:"Ма`рко", uk:"З молоко`м. А що ви ра`дите з'ї`сти?", it:"Con il latte. E cosa mi consiglia da mangiare?"},
      {who:"Офіціа`нтка", uk:"У нас ду`же смачні` варе`ники і борщ.", it:"Abbiamo dei varenyky e un borsch buonissimi."},
      {who:"Ма`рко", uk:"Тоді` я хо`чу борщ і хліб.", it:"Allora prendo il borsch e del pane."},
      {who:"Офіціа`нтка", uk:"Гара`зд. Ось ва`ша ка`ва і борщ. Смачно`го!", it:"Va bene. Ecco il suo caffè e il borsch. Buon appetito!"},
      {who:"Ма`рко", uk:"Дя`кую! Ду`же сма`чно! Раху`нок, будь ла`ска.", it:"Grazie! Buonissimo! Il conto, per favore."}
    ]
  },
  grammar: [
    {
      title: "L'accusativo: il caso del complemento oggetto",
      html: "<p>In italiano <i>il caffè</i> resta sempre uguale, sia che sia soggetto («il caffè è caldo») sia che sia oggetto («bevo il caffè»). In ucraino invece <b>la fine della parola cambia</b> secondo la funzione nella frase. Questi cambi si chiamano <b>casi</b>. Il primo caso dopo il nominativo (la forma del dizionario) è l'<b>accusativo</b> (знахі`дний відмі`нок): risponde alla domanda <b>що?</b> (che cosa?) o <b>кого`?</b> (chi?) dopo un verbo come хоті`ти, ї`сти, пи`ти, ба`чити, люби`ти.</p><p>Buona notizia: all'accusativo singolare cambiano <b>quasi solo i femminili</b>. Trucco: <b>-а diventa -у, -я diventa -ю</b>. Pensa a «una» che perde la «n»: ка`ва → ка`ву.</p><p>Attenzione a un'eccezione utilissima: вода` → во`ду (l'accento si sposta!).</p>",
      table: {head:["Genere","Nominativo (chi/che cosa?)","Accusativo (chi/che cosa vedo, voglio…?)"], rows:[
        ["femminile -а","ка`ва, ри`ба, сестра`","ка`ву, ри`бу, сестру`"],
        ["femminile -я","ди`ня, Марі`я","ди`ню, Ма`рію"],
        ["maschile non animato","чай, сік, борщ","чай, сік, борщ (uguale)"],
        ["neutro","молоко`, м'я`со, вино`","молоко`, м'я`со, вино` (uguale)"],
        ["maschile animato","брат, друг","бра`та, дру`га (= genitivo)"]
      ]}
    },
    {
      title: "Persone e animali maschili: un'eccezione da conoscere",
      html: "<p>Se il nome maschile indica un <b>essere vivente</b> (persona o animale), all'accusativo prende la desinenza <b>-а/-я</b>: Я ба`чу бра`та (vedo il fratello), Я люблю` дру`га. È la stessa forma del genitivo, che studieremo nell'unità 16. Per ora basta il riflesso: <b>maschile vivo → -а</b>.</p><p>Gli oggetti maschili invece restano identici: Я хо`чу сік. Я ба`чу стіл.</p>"
    },
    {
      title: "Anche l'aggettivo si accorda",
      html: "<p>L'aggettivo femminile segue il nome: <b>-а → -у</b>, <b>-я → -ю</b>.</p><ul><li>чо`рна ка`ва → Я п'ю чо`рну ка`ву.</li><li>холо`дна вода` → Я хо`чу холо`дну во`ду.</li><li>си`ня су`мка → Я ба`чу си`ню су`мку.</li></ul><p>Maschili non animati e neutri non cambiano: Я хо`чу зеле`ний чай. Я п'ю смачне` молоко`.</p>"
    },
    {
      title: "Tre verbi irregolari indispensabili",
      html: "<p>хоті`ти (volere), ї`сти (mangiare) e пи`ти (bere) non seguono le regole delle unità 6–7: imparali a memoria come i nostri «voglio, vuoi, vuole». Nota in хоті`ти il cambio <b>т → ч</b> (хоті`ти → хо`чу) e in ї`сти le forme brevissime їм, їсть.</p>",
      table: {head:["","хоті`ти (volere)","ї`сти (mangiare)","пи`ти (bere)"], rows:[
        ["я","хо`чу","їм","п'ю"],
        ["ти","хо`чеш","їси`","п'єш"],
        ["він / вона`","хо`че","їсть","п'є"],
        ["ми","хо`чемо","їмо`","п'ємо`"],
        ["ви","хо`чете","їсте`","п'єте`"],
        ["вони`","хо`чуть","їдя`ть","п'ють"]
      ]}
    }
  ],
  culture: "<p><b>Борщ</b> non è solo una zuppa: nel 2022 l'UNESCO ha iscritto la «cultura della preparazione del borsch ucraino» nella lista del patrimonio immateriale da salvaguardare con urgenza. Ogni famiglia e ogni regione ha la sua ricetta (rosso con barbabietola, verde con acetosa in primavera), quasi sempre servito con смета`на (panna acida) e пампу`шки, panini morbidi all'aglio.</p><p>Leopoli (Львів) è famosa per la cultura del caffè, con decine di caffetterie storiche nel centro. Prima di mangiare si dice <b>Смачно`го!</b> (letteralmente «di gustoso!»), e il cameriere spesso lo dice quando porta il piatto.</p>",
  drills: [
    {type:"choice", q:"Я хо`чу ___.", options:["ка`ва","ка`ву","ка`ви"], answer:1, explain:"Dopo хоті`ти serve l'accusativo: femminile -а → -у."},
    {type:"choice", q:"Ти ___ чай?", options:["п'ю","п'єш","п'є"], answer:1, explain:"ти → п'єш (come «bevi»)."},
    {type:"fill", q:"Я хо`ч___ сік.", hint:"хоті`ти, persona «я»", answer:"у", accept:["у"], explain:"я хо`чу."},
    {type:"choice", q:"Ми ___ борщ.", options:["їмо`","їсть","їм"], answer:0, explain:"ми → їмо`. їм = io mangio, їсть = lui/lei mangia."},
    {type:"fill", q:"Вони` п'___ во`ду.", hint:"пи`ти, «loro»", answer:"ють", accept:["ють"], explain:"вони` п'ють."},
    {type:"choice", q:"Я ба`чу ___. (il fratello)", options:["брат","бра`та","бра`ту"], answer:1, explain:"Maschile animato all'accusativo → -а: бра`та."},
    {type:"fill", q:"Він п'є холо`дн___ во`ду.", hint:"aggettivo femminile all'accusativo", answer:"у", accept:["у"], explain:"холо`дна → холо`дну, come il nome во`ду."},
    {type:"choice", q:"Вона` хо`че ___ ка`ву.", options:["чо`рна","чо`рну","чо`рний"], answer:1, explain:"Femminile accusativo: чо`рну ка`ву."},
    {type:"choice", q:"Я п'ю ___.", options:["молоко`","молоку`","молока`"], answer:0, explain:"I neutri non cambiano all'accusativo."},
    {type:"fill", q:"Що ви хо`ч___?", hint:"хоті`ти, «voi / Lei»", answer:"ете", accept:["ете"], explain:"ви хо`чете."},
    {type:"order", it:"Voglio mangiare il borsch.", answer:"Я хо`чу ї`сти борщ"},
    {type:"order", it:"Bevete il caffè con il latte?", answer:"Ви п'єте` ка`ву з молоко`м"},
    {type:"translate", it:"Il conto, per favore.", answer:["Раху`нок, будь ла`ска."]},
    {type:"translate", it:"Mangio il pesce.", answer:["Я їм ри`бу.","Їм ри`бу."], explain:"ри`ба → ри`бу all'accusativo."}
  ],
  mission: "Apri il frigorifero e la dispensa: attacca un post-it in ucraino su almeno 8 alimenti (молоко`, сир, хліб…). Poi, ad alta voce, ordina la tua colazione come se fossi a Leopoli: «Мені` ка`ву і хліб з си`ром, будь ла`ска»."
},

/* ============================================================ 10 */
{
  id: 10,
  title: "Скі`льки ко`штує?",
  titleIt: "Quanto costa? Numeri e spesa",
  goal: "Contare fino a 1000, capire i prezzi in hryvnia e fare la spesa al mercato o al negozio.",
  words: [
    {uk:"два`дцять", it:"venti"},
    {uk:"три`дцять", it:"trenta"},
    {uk:"со`рок", it:"quaranta"},
    {uk:"п'ятдеся`т", it:"cinquanta"},
    {uk:"дев'яно`сто", it:"novanta"},
    {uk:"сто", it:"cento"},
    {uk:"ти`сяча", it:"mille (f.)"},
    {uk:"гри`вня", it:"hryvnia, moneta ucraina (f.)"},
    {uk:"гро`ші", it:"soldi (pl.)"},
    {uk:"ціна`", it:"prezzo (f.)"},
    {uk:"до`рого", it:"caro, costoso (avverbio)"},
    {uk:"де`шево", it:"economico, a buon prezzo (avverbio)"},
    {uk:"купува`ти", it:"comprare (купу`ю, купу`єш)"},
    {uk:"продава`ти", it:"vendere (продаю`, продає`ш)"},
    {uk:"ко`штувати", it:"costare (ко`штує)"},
    {uk:"магази`н", it:"negozio (m.)"},
    {uk:"ри`нок", it:"mercato (m.)"},
    {uk:"кілогра`м", it:"chilogrammo (m.)"},
    {uk:"ка`ртка", it:"carta di pagamento (f.)"},
    {uk:"готі`вка", it:"contanti (f.)"}
  ],
  phrases: [
    {uk:"Скі`льки це ко`штує?", it:"Quanto costa (questo)?"},
    {uk:"Да`йте, будь ла`ска, хліб.", it:"Mi dia del pane, per favore."},
    {uk:"Це ду`же до`рого!", it:"È molto caro!"},
    {uk:"Мо`жна ка`рткою?", it:"Posso pagare con la carta?"},
    {uk:"Готі`вкою чи ка`рткою?", it:"In contanti o con la carta?"},
    {uk:"Це все?", it:"È tutto?"},
    {uk:"Скі`льки з ме`не?", it:"Quanto le devo?"},
    {uk:"Ось ре`шта.", it:"Ecco il resto."},
    {uk:"Я купу`ю хліб і молоко`.", it:"Compro pane e latte."}
  ],
  dialogue: {
    title: "Al mercato di Kyiv",
    lines: [
      {who:"Джу`лія", uk:"До`брий день! Скі`льки ко`штують помідо`ри?", it:"Buongiorno! Quanto costano i pomodori?"},
      {who:"Продаве`ць", uk:"Со`рок гри`вень за кілогра`м.", it:"Quaranta hryvnie al chilo."},
      {who:"Джу`лія", uk:"А я`блука?", it:"E le mele?"},
      {who:"Продаве`ць", uk:"П'ятдеся`т гри`вень. Ду`же смачні`!", it:"Cinquanta hryvnie. Buonissime!"},
      {who:"Джу`лія", uk:"Да`йте, будь ла`ска, оди`н кілогра`м помідо`рів і оди`н кілогра`м я`блук.", it:"Mi dia, per favore, un chilo di pomodori e un chilo di mele."},
      {who:"Продаве`ць", uk:"Це все? Дев'яно`сто гри`вень.", it:"È tutto? Novanta hryvnie."},
      {who:"Джу`лія", uk:"Мо`жна ка`рткою?", it:"Posso pagare con la carta?"},
      {who:"Продаве`ць", uk:"На жаль, ті`льки готі`вка.", it:"Purtroppo, solo contanti."},
      {who:"Джу`лія", uk:"Гара`зд. Ось сто гри`вень.", it:"Va bene. Ecco cento hryvnie."},
      {who:"Продаве`ць", uk:"Дя`кую! Ось де`сять гри`вень ре`шти.", it:"Grazie! Ecco dieci hryvnie di resto."}
    ]
  },
  grammar: [
    {
      title: "I numeri da 20 a 1000",
      html: "<p>Le decine da 50 a 80 sono «cinque-dieci», «sei-dieci»…: п'ятдеся`т = п'ять + де`сять. Il 40 (со`рок) e il 90 (дев'яно`сто) sono irregolari, come in italiano «quaranta» non è «quattro-anta». I numeri composti si dicono come in italiano, ma separati: <b>два`дцять оди`н</b> (21), <b>со`рок п'ять</b> (45), <b>сто два`дцять три</b> (123).</p><p>Attenzione all'accento: ві`сімдесят (80) ha l'accento sulla prima sillaba, mentre п'ятдеся`т, шістдеся`т, сімдеся`т sull'ultima.</p>",
      table: {head:["Numero","Ucraino","Numero","Ucraino"], rows:[
        ["20","два`дцять","200","дві`сті"],
        ["30","три`дцять","300","три`ста"],
        ["40","со`рок","400","чоти`риста"],
        ["50","п'ятдеся`т","500","п'ятсо`т"],
        ["60","шістдеся`т","600","шістсо`т"],
        ["70","сімдеся`т","700","сімсо`т"],
        ["80","ві`сімдесят","800","вісімсо`т"],
        ["90","дев'яно`сто","900","дев'ятсо`т"],
        ["100","сто","1000","ти`сяча"]
      ]}
    },
    {
      title: "1 гри`вня, 2 гри`вні, 5 гри`вень: la regola 1 / 2–4 / 5+",
      html: "<p>Dopo un numero, il nome cambia forma. Hai già visto lo schema con рік, ро`ки, ро`ків nell'unità 5. Funziona sempre così, e <b>conta solo l'ultima cifra</b>:</p><ul><li><b>1</b> (e 21, 31, 101…) → nominativo singolare: одна` гри`вня</li><li><b>2, 3, 4</b> (e 22–24, 32–34…) → nominativo plurale: дві гри`вні</li><li><b>5–20</b> e tutto il resto → genitivo plurale: п'ять гри`вень</li></ul><p>Eccezione-trappola: <b>11, 12, 13, 14</b> vogliono il genitivo plurale (одина`дцять гри`вень), perché finiscono in «-dici», non in 1–4.</p><p>Nota: «uno» e «due» hanno il femminile, perché гри`вня è femminile: <b>одна`</b> гри`вня, <b>дві</b> гри`вні (ma оди`н до`лар, два до`лари).</p>",
      table: {head:["Numero","гри`вня (f.)","копі`йка (f.)","до`лар (m.)"], rows:[
        ["1, 21, 101","гри`вня","копі`йка","до`лар"],
        ["2–4, 22–24","гри`вні","копі`йки","до`лари"],
        ["5–20, 25–30…","гри`вень","копі`йок","до`ларів"]
      ]}
    },
    {
      title: "Verbi in -ува-/-ава-: купува`ти e продава`ти",
      html: "<p>Molti verbi utilissimi finiscono in <b>-ува`ти</b>. Al presente il pezzo -ува- diventa <b>-у-</b>: купува`ти → купу`ю. Quelli in <b>-ава`ти</b> perdono -ва-: продава`ти → продаю`. Le desinenze poi sono quelle della prima coniugazione (unità 6).</p>",
      table: {head:["","купува`ти (comprare)","продава`ти (vendere)"], rows:[
        ["я","купу`ю","продаю`"],
        ["ти","купу`єш","продає`ш"],
        ["він / вона`","купу`є","продає`"],
        ["ми","купу`ємо","продаємо`"],
        ["ви","купу`єте","продаєте`"],
        ["вони`","купу`ють","продаю`ть"]
      ]}
    }
  ],
  culture: "<p>La moneta ucraina è la <b>гри`вня</b> (simbolo ₴, codice UAH), introdotta nel 1996; si divide in 100 <b>копі`йок</b>. Il nome viene da un'antica unità di valore della Rus' di Kyiv. Sulle banconote ci sono grandi figure della storia e della cultura: Taras Shevchenko sui 100, Ivan Franko sui 20, Lesja Ukrajinka sui 200, Hryhorij Skovoroda sui 500, Volodymyr Vernadskyj sui 1000.</p><p>In Ucraina il pagamento contactless con carta o telefono è diffusissimo, anche in metropolitana. Nei mercati (ри`нок, in alcune regioni база`р) però alcuni venditori accettano solo contanti: tieni sempre qualche banconota piccola.</p>",
  drills: [
    {type:"choice", q:"40 = ?", options:["со`рок","чоти`ри","чотирна`дцять"], answer:0},
    {type:"choice", q:"90 = ?", options:["дев'ятна`дцять","дев'яно`сто","дев'ятсо`т"], answer:1},
    {type:"choice", q:"2 ___", options:["гри`вня","гри`вні","гри`вень"], answer:1, explain:"2, 3, 4 → гри`вні."},
    {type:"choice", q:"5 ___", options:["гри`вня","гри`вні","гри`вень"], answer:2, explain:"Da 5 in su → гри`вень."},
    {type:"choice", q:"21 ___", options:["гри`вня","гри`вні","гри`вень"], answer:0, explain:"Conta l'ultima cifra: два`дцять одна` гри`вня."},
    {type:"choice", q:"12 ___", options:["гри`вня","гри`вні","гри`вень"], answer:2, explain:"11–14 sono eccezioni: двана`дцять гри`вень."},
    {type:"choice", q:"1000 = ?", options:["сто","ти`сяча","дев'ятсо`т"], answer:1},
    {type:"fill", q:"Я купу`___ хліб.", hint:"купува`ти, «io»", answer:"ю", accept:["ю"], explain:"я купу`ю."},
    {type:"fill", q:"Ти купу`___ молоко`?", hint:"купува`ти, «tu»", answer:"єш", accept:["єш"]},
    {type:"fill", q:"Вона` прода___ я`блука.", hint:"продава`ти, «lei»", answer:"є", accept:["є"], explain:"вона` продає`."},
    {type:"order", it:"Quanto costa il formaggio?", answer:"Скі`льки ко`штує сир"},
    {type:"translate", it:"È molto caro!", answer:["Це ду`же до`рого!","Ду`же до`рого!"]},
    {type:"translate", it:"Si può pagare con la carta?", answer:["Мо`жна ка`рткою?"]},
    {type:"translate", it:"Quanto costa?", answer:["Скі`льки ко`штує?","Скі`льки це ко`штує?"]}
  ],
  mission: "Prendi lo scontrino dell'ultima spesa: leggi ad alta voce ogni prezzo in ucraino come se fosse in hryvnie (es. 45 → со`рок п'ять гри`вень), facendo attenzione a гри`вня / гри`вні / гри`вень."
},

/* ============================================================ 11 */
{
  id: 11,
  title: "Де?",
  titleIt: "Dove? Il locativo",
  goal: "Dire dove sei, dove abiti e dove lavori usando у/в, на e il caso locativo.",
  words: [
    {uk:"де", it:"dove (stato in luogo)"},
    {uk:"тут", it:"qui"},
    {uk:"там", it:"lì, là"},
    {uk:"вдо`ма", it:"a casa (stato)"},
    {uk:"жи`ти", it:"vivere, abitare (живу`, живе`ш)"},
    {uk:"шко`ла", it:"scuola (f.)"},
    {uk:"робо`та", it:"lavoro (f.)"},
    {uk:"магази`н", it:"negozio (m.)"},
    {uk:"банк", it:"banca (m.)"},
    {uk:"апте`ка", it:"farmacia (f.)"},
    {uk:"по`шта", it:"ufficio postale, posta (f.)"},
    {uk:"вокза`л", it:"stazione ferroviaria (m.)"},
    {uk:"ліка`рня", it:"ospedale (f.)"},
    {uk:"парк", it:"parco (m.)"},
    {uk:"ву`лиця", it:"via, strada (f.)"},
    {uk:"мі`сто", it:"città (n.)"},
    {uk:"кімна`та", it:"stanza (f.)"},
    {uk:"кафе`", it:"bar, caffè (n., invariabile)"},
    {uk:"рестора`н", it:"ristorante (m.)"},
    {uk:"бібліоте`ка", it:"biblioteca (f.)"}
  ],
  phrases: [
    {uk:"Де ти живе`ш?", it:"Dove abiti?"},
    {uk:"Я живу` в Іта`лії.", it:"Abito in Italia."},
    {uk:"Де ти? — Я вдо`ма.", it:"Dove sei? — Sono a casa."},
    {uk:"Він на робо`ті.", it:"È al lavoro."},
    {uk:"Де тут апте`ка?", it:"Dov'è una farmacia qui?"},
    {uk:"Я працю`ю в ба`нку.", it:"Lavoro in banca."},
    {uk:"Ма`ма на ри`нку.", it:"La mamma è al mercato."},
    {uk:"Ми в кафе`.", it:"Siamo al bar."},
    {uk:"Вони` живу`ть у Ки`єві.", it:"Vivono a Kyiv."}
  ],
  dialogue: {
    title: "Una telefonata",
    lines: [
      {who:"Окса`на", uk:"Приві`т, Ма`рко! Де ти?", it:"Ciao Marco! Dove sei?"},
      {who:"Ма`рко", uk:"Приві`т! Я в бібліоте`ці. А ти де?", it:"Ciao! Sono in biblioteca. E tu dove sei?"},
      {who:"Окса`на", uk:"Я на ри`нку. А де Джу`лія?", it:"Sono al mercato. E dov'è Giulia?"},
      {who:"Ма`рко", uk:"Вона` вдо`ма. Сього`дні вона` не працю`є.", it:"È a casa. Oggi non lavora."},
      {who:"Окса`на", uk:"Слу`хай, а де ти живе`ш? У це`нтрі?", it:"Senti, ma tu dove abiti? In centro?"},
      {who:"Ма`рко", uk:"Ні, я живу` в гуртожи`тку. А ти?", it:"No, abito in uno studentato. E tu?"},
      {who:"Окса`на", uk:"А я живу` в це`нтрі, на ву`лиці Франка`.", it:"Io abito in centro, in via Franko."},
      {who:"Ма`рко", uk:"Чудо`во! До зу`стрічі!", it:"Fantastico! A presto!"}
    ]
  },
  grammar: [
    {
      title: "Il locativo: la forma del «dove»",
      html: "<p>Dopo <b>у/в</b> (in) e <b>на</b> (su, a) per indicare <b>dove si trova qualcosa</b>, il nome va al <b>locativo</b> (місце`вий відмі`нок). È il caso più facile: la desinenza tipica è <b>-і</b>.</p><ul><li>femminili: шко`ла → у шко`лі, кімна`та → у кімна`ті, Іта`лія → в Іта`лії</li><li>neutri: мі`сто → у мі`сті, мо`ре → на мо`рі</li><li>maschili: магази`н → у магази`ні, теа`тр → у теа`трі</li></ul><p><b>Due finezze:</b></p><ul><li>Davanti a -і, <b>к → ц, г → з, х → с</b>: апте`ка → в апте`ці, рука` → у руці`. Lo fa anche l'italiano: amico → amici!</li><li>I maschili che finiscono in <b>-к, -г, -х</b> preferiscono <b>-у</b>: парк → у па`рку, банк → у ба`нку, ри`нок → на ри`нку.</li></ul><p>Le parole straniere in vocale come кафе`, метро`, таксі` non cambiano mai: у кафе`, у метро`.</p>",
      table: {head:["Nominativo","Locativo","Nota"], rows:[
        ["шко`ла","у шко`лі","-а → -і"],
        ["Іта`лія","в Іта`лії","-ія → -ії"],
        ["апте`ка","в апте`ці","к → ц"],
        ["мі`сто","у мі`сті","-о → -і"],
        ["магази`н","у магази`ні","+ -і"],
        ["парк","у па`рку","-к → -у"],
        ["ри`нок","на ри`нку","la о cade"],
        ["стіл","на столі`","і → о"],
        ["Ки`їв","у Ки`єві","città in -ів"],
        ["Львів","у Льво`ві","і → о"],
        ["кафе`","у кафе`","invariabile"]
      ]}
    },
    {
      title: "У o в? Una questione di suono",
      html: "<p>у e в sono <b>la stessa preposizione</b>: l'ucraino sceglie quella che rende la frase più fluida, alternando vocali e consonanti.</p><ul><li>Dopo una vocale, davanti a consonante → <b>в</b>: Я в бібліоте`ці. Вона` в ба`нку.</li><li>Dopo una consonante → <b>у</b>: Він у шко`лі. Брат у Ки`єві.</li><li>Davanti a una vocale → <b>в</b>: в Іта`лії, в апте`ці.</li><li>Davanti a в, ф, льв, св… → <b>у</b> (per evitare «вв»): у Льво`ві.</li></ul><p>Non preoccuparti: se sbagli, ti capiscono benissimo. È eleganza, non grammatica di sopravvivenza.</p>"
    },
    {
      title: "На o у? Spazi aperti ed eventi",
      html: "<p><b>у/в</b> = dentro uno spazio chiuso: у шко`лі, у магази`ні, у ба`нку, в апте`ці, у кімна`ті.</p><p><b>на</b> = su una superficie, all'aperto, a un evento o in certi luoghi fissi da imparare: на робо`ті, на ри`нку, на по`шті, на вокза`лі, на ву`лиці, на конце`рті, на мо`рі.</p><p>Paese e città vogliono sempre <b>у/в</b>: в Украї`ні, в Іта`лії, у Ки`єві.</p>"
    },
    {
      title: "Il verbo жи`ти (vivere, abitare)",
      html: "<p>Il tema del presente è <b>жив-</b>, con l'accento sulla desinenza. Al passato: жив, жила`, жили` (lo vedrai nell'unità 14).</p>",
      table: {head:["Persona","жи`ти"], rows:[
        ["я","живу`"],["ти","живе`ш"],["він / вона`","живе`"],["ми","живемо`"],["ви","живете`"],["вони`","живу`ть"]
      ]}
    }
  ],
  culture: "<p>Si dice <b>в Украї`ні</b>, non «на Украї`ні». La forma con на, usata in epoca sovietica e in russo, tratta l'Ucraina come una regione o un territorio; la norma ucraina moderna usa в/у, come per ogni stato sovrano. Molti ucraini ci tengono: usare в Украї`ні è un piccolo segno di rispetto che verrà notato.</p><p>Allo stesso modo la capitale si scrive <b>Kyiv</b> (dall'ucraino Ки`їв), non «Kiev», che deriva dal russo. Altre città: Львів (Leopoli), Оде`са (Odesa: в Оде`сі), Ха`рків (у Ха`ркові), Дніпро` (у Дніпрі`).</p>",
  drills: [
    {type:"choice", q:"Я живу` ___ Іта`лії.", options:["у","в","на"], answer:1, explain:"Davanti a vocale → в."},
    {type:"choice", q:"Ма`ма ___ робо`ті.", options:["у","на","в"], answer:1, explain:"робо`та vuole на: на робо`ті."},
    {type:"fill", q:"Ми у шко`л___.", hint:"locativo di шко`ла", answer:"і", accept:["і"]},
    {type:"fill", q:"Він в апте`___.", hint:"к → ?", answer:"ці", accept:["ці"], explain:"апте`ка → в апте`ці (к diventa ц davanti a -і)."},
    {type:"choice", q:"Де ти? — Я ___.", options:["вдо`ма","дім","додо`му"], answer:0, explain:"вдо`ма = a casa (stato). додо`му = verso casa (unità 12)."},
    {type:"fill", q:"Де ти жив___?", hint:"жи`ти, «tu»", answer:"еш", accept:["еш"]},
    {type:"choice", q:"Вони` живу`ть у ___. (Kyiv)", options:["Ки`їв","Ки`єві","Ки`єва"], answer:1},
    {type:"choice", q:"Ми в ___.", options:["кафе`","кафі`","кафу`"], answer:0, explain:"кафе` è invariabile."},
    {type:"choice", q:"Кни`жка на ___. (стіл)", options:["стіл","столі`","сті`лі"], answer:1, explain:"стіл → на столі`: la і torna o."},
    {type:"choice", q:"Брат працю`є у ___. (парк)", options:["па`рку","па`рці","парк"], answer:0, explain:"Maschili in -к → -у."},
    {type:"order", it:"Lavoro in banca.", answer:"Я працю`ю в ба`нку"},
    {type:"order", it:"Dov'è una farmacia qui?", answer:"Де тут апте`ка"},
    {type:"translate", it:"Dove abiti?", answer:["Де ти живе`ш?","Де ви живете`?"]},
    {type:"translate", it:"Abito in Italia.", answer:["Я живу` в Іта`лії.","Живу` в Іта`лії.","Я живу` в Іта`лії"]}
  ],
  mission: "Scrivi 6 frasi su dove si trovano adesso le persone della tua vita (Ма`ма вдо`ма. Мій друг на робо`ті. Сестра` в Міла`ні…). Poi registra la tua voce mentre le leggi e ascoltala confrontandola con l'audio dell'app."
},

/* ============================================================ 12 */
{
  id: 12,
  title: "Куди`?",
  titleIt: "Dove vai? Verbi di moto e trasporti",
  goal: "Dire dove stai andando, con quale mezzo e da dove vieni; distinguere «andare a piedi» e «andare con un mezzo».",
  words: [
    {uk:"куди`", it:"dove (moto a luogo)"},
    {uk:"зві`дки", it:"da dove"},
    {uk:"іти`", it:"andare a piedi, ora (іду`, іде`ш)"},
    {uk:"ї`хати", it:"andare con un mezzo, ora (ї`ду, ї`деш)"},
    {uk:"ходи`ти", it:"andare a piedi, abitualmente (ходжу`, хо`диш)"},
    {uk:"ї`здити", it:"andare con un mezzo, abitualmente (ї`жджу, ї`здиш)"},
    {uk:"додо`му", it:"a casa (moto: verso casa)"},
    {uk:"авто`бус", it:"autobus (m.)"},
    {uk:"метро`", it:"metropolitana (n., invariabile)"},
    {uk:"по`їзд", it:"treno (m.)"},
    {uk:"таксі`", it:"taxi (n., invariabile)"},
    {uk:"трамва`й", it:"tram (m.)"},
    {uk:"маршру`тка", it:"marshrutka, minibus di linea (f.)"},
    {uk:"зупи`нка", it:"fermata (f.)"},
    {uk:"квито`к", it:"biglietto (m.)"},
    {uk:"літа`к", it:"aereo (m.)"},
    {uk:"кіно`", it:"cinema (n., invariabile)"},
    {uk:"ра`зом", it:"insieme"},
    {uk:"пі`шки", it:"a piedi"},
    {uk:"шви`дко", it:"velocemente, in fretta"}
  ],
  phrases: [
    {uk:"Куди` ти іде`ш?", it:"Dove vai (a piedi)?"},
    {uk:"Я іду` додо`му.", it:"Vado a casa."},
    {uk:"Я ї`ду на робо`ту авто`бусом.", it:"Vado al lavoro in autobus."},
    {uk:"Зві`дки ти? — Я з Іта`лії.", it:"Di dove sei? — Sono dell'Italia."},
    {uk:"Ході`мо ра`зом!", it:"Andiamo insieme!"},
    {uk:"Де зупи`нка авто`буса?", it:"Dov'è la fermata dell'autobus?"},
    {uk:"Я ходжу` на робо`ту пі`шки.", it:"Vado al lavoro a piedi (di solito)."},
    {uk:"Оди`н квито`к до Льво`ва, будь ла`ска.", it:"Un biglietto per Leopoli, per favore."}
  ],
  dialogue: {
    title: "Per strada a Kyiv",
    lines: [
      {who:"Оле`г", uk:"Приві`т! Куди` ти іде`ш?", it:"Ciao! Dove vai?"},
      {who:"Джу`лія", uk:"Приві`т! Я іду` на ри`нок. А ти?", it:"Ciao! Vado al mercato. E tu?"},
      {who:"Оле`г", uk:"А я ї`ду на робо`ту.", it:"Io vado al lavoro."},
      {who:"Джу`лія", uk:"Ти ї`деш авто`бусом?", it:"Vai in autobus?"},
      {who:"Оле`г", uk:"Ні, на метро`. Це шви`дко.", it:"No, in metro. È veloce."},
      {who:"Джу`лія", uk:"А я за`вжди ходжу` пі`шки.", it:"Io vado sempre a piedi."},
      {who:"Оле`г", uk:"Молоде`ць! Слу`хай, ході`мо вве`чері в кіно`?", it:"Brava! Senti, andiamo al cinema stasera?"},
      {who:"Джу`лія", uk:"Ході`мо! До ве`чора!", it:"Andiamo! A stasera!"}
    ]
  },
  grammar: [
    {
      title: "Де? o Куди`? Stato e moto",
      html: "<p>L'italiano usa «dove» per tutto («dove sei?», «dove vai?»). L'ucraino distingue, come il latino <i>ubi / quo</i>:</p><ul><li><b>Де?</b> = dove sei → <b>locativo</b> (unità 11): Я в шко`лі.</li><li><b>Куди`?</b> = dove vai → <b>accusativo</b>: Я іду` в шко`лу.</li></ul><p>Stesse preposizioni (у/в, на), caso diverso. Trucco: con il movimento la parola prende la desinenza dell'oggetto (-у), come se la destinazione fosse il «bersaglio» del verbo.</p>",
      table: {head:["Де? (locativo)","Куди`? (accusativo)"], rows:[
        ["у шко`лі","у шко`лу"],
        ["на робо`ті","на робо`ту"],
        ["в Украї`ні","в Украї`ну"],
        ["у Ки`єві","у Ки`їв"],
        ["у па`рку","у парк"],
        ["вдо`ма","додо`му"]
      ]}
    },
    {
      title: "Quattro verbi per «andare»",
      html: "<p>L'ucraino si chiede due cose: <b>a piedi o con un mezzo?</b> e <b>un viaggio in corso, in una direzione, oppure un'abitudine / andata e ritorno?</b></p><ul><li>Я <b>іду`</b> в магази`н. = Sto andando ora al negozio (a piedi).</li><li>Я ча`сто <b>ходжу`</b> в магази`н. = Vado spesso al negozio.</li><li>Я <b>ї`ду</b> в Ки`їв. = Sto andando (o vado ora) a Kyiv con un mezzo.</li><li>Я ча`сто <b>ї`жджу</b> в Ки`їв. = Vado spesso a Kyiv.</li></ul><p>Se sei in città e prendi un mezzo, usa ї`хати / ї`здити anche per tragitti brevi.</p>",
      table: {head:["","A piedi","Con un mezzo"], rows:[
        ["Ora, una direzione","іти` (іду`, іде`ш)","ї`хати (ї`ду, ї`деш)"],
        ["Abitudine, avanti e indietro","ходи`ти (ходжу`, хо`диш)","ї`здити (ї`жджу, ї`здиш)"]
      ]}
    },
    {
      title: "Le coniugazioni complete",
      html: "<p>Nota: іти` ha anche la forma <b>йти</b> dopo una vocale (Куди` ти йдеш?). In ходи`ти e ї`здити la prima persona ha l'alternanza д → дж (come люби`ти → люблю` nell'unità 7).</p>",
      table: {head:["","іти`","ї`хати","ходи`ти","ї`здити"], rows:[
        ["я","іду`","ї`ду","ходжу`","ї`жджу"],
        ["ти","іде`ш","ї`деш","хо`диш","ї`здиш"],
        ["він / вона`","іде`","ї`де","хо`дить","ї`здить"],
        ["ми","ідемо`","ї`демо","хо`димо","ї`здимо"],
        ["ви","ідете`","ї`дете","хо`дите","ї`здите"],
        ["вони`","іду`ть","ї`дуть","хо`дять","ї`здять"]
      ]}
    },
    {
      title: "Con che mezzo? E da dove?",
      html: "<p>Per il mezzo di trasporto si usa una forma che per ora impari come formula (è lo strumentale, unità 19): <b>авто`бусом, по`їздом, трамва`єм, маршру`ткою</b>. Con le parole invariabili si usa на: <b>на метро`, на таксі`</b>.</p><p>«Da dove?» = <b>Зві`дки?</b> Risposta: <b>з</b> + genitivo (unità 16): з Іта`лії, з Украї`ни, з Ри`му, з Міла`на, з Ки`єва.</p><p>Per i biglietti: «a, fino a» = <b>до</b> + genitivo: квито`к до Льво`ва, до Ки`єва.</p>"
    }
  ],
  culture: "<p>La <b>metropolitana di Kyiv</b> è stata inaugurata nel 1960. La stazione Арсена`льна è tra le più profonde del mondo (oltre 100 metri sotto terra): la scala mobile dura parecchi minuti!</p><p>La <b>маршру`тка</b> è un minibus privato su un percorso fisso, tipico delle città ucraine: si paga spesso direttamente all'autista e, per scendere, si dice ad alta voce <b>На зупи`нці, будь ла`ска!</b> («Alla fermata, per favore!»). Le ferrovie nazionali, Укрзалізни`ця, collegano tutto il paese con treni notturni e veloci Intercity.</p>",
  drills: [
    {type:"choice", q:"Куди` ти іде`ш? — Я іду` ___.", options:["у шко`лі","у шко`лу","шко`ла"], answer:1, explain:"Куди`? → accusativo."},
    {type:"choice", q:"Де ти? — Я ___.", options:["на робо`ту","на робо`ті"], answer:1, explain:"Де? → locativo."},
    {type:"choice", q:"Я ко`жен день ___ на робо`ту авто`бусом.", options:["ї`ду","ї`жджу","іду`"], answer:1, explain:"Abitudine + mezzo → ї`здити: ї`жджу."},
    {type:"choice", q:"За`раз я ___ додо`му. (a piedi)", options:["іду`","ходжу`","ї`жджу"], answer:0, explain:"Ora, una direzione, a piedi → іти`."},
    {type:"fill", q:"Ми ї`д___ в Ки`їв.", hint:"ї`хати, «noi»", answer:"емо", accept:["емо"]},
    {type:"fill", q:"Вони` хо`д___ в кіно`.", hint:"ходи`ти, «loro»", answer:"ять", accept:["ять"]},
    {type:"fill", q:"Ти ід___ додо`му?", hint:"іти`, «tu»", answer:"еш", accept:["еш"]},
    {type:"choice", q:"Я з ___.", options:["Іта`лія","Іта`лії","Іта`лію"], answer:1, explain:"з + genitivo: з Іта`лії."},
    {type:"choice", q:"Він ї`де в Оде`су ___.", options:["по`їзд","по`їздом","на по`їзд"], answer:1, explain:"Formula: ї`хати по`їздом."},
    {type:"order", it:"Vado a casa a piedi.", answer:"Я іду` додо`му пі`шки"},
    {type:"order", it:"Andiamo a Leopoli in treno.", answer:"Ми ї`демо у Львів по`їздом"},
    {type:"translate", it:"Dove vai?", answer:["Куди` ти іде`ш?","Куди` ти йдеш?","Куди` ти ї`деш?"]},
    {type:"translate", it:"Di dove sei?", answer:["Зві`дки ти?"]},
    {type:"translate", it:"Andiamo insieme!", answer:["Ході`мо ра`зом!"]}
  ],
  mission: "Domani, ogni volta che ti sposti, dillo a bassa voce in ucraino: «Я іду` на ку`хню», «Я ї`ду на робо`ту авто`бусом», «Я іду` додо`му». Almeno 10 volte nella giornata."
},

/* ============================================================ 13 */
{
  id: 13,
  title: "Коли`?",
  titleIt: "Quando? Giorni, ore e routine",
  goal: "Dire che ore sono, a che ora fai qualcosa, i giorni della settimana e raccontare la tua giornata tipo.",
  words: [
    {uk:"коли`", it:"quando"},
    {uk:"день", it:"giorno (m.)"},
    {uk:"ти`ждень", it:"settimana (m.)"},
    {uk:"годи`на", it:"ora (f.)"},
    {uk:"сього`дні", it:"oggi"},
    {uk:"за`втра", it:"domani"},
    {uk:"учо`ра", it:"ieri (anche вчо`ра)"},
    {uk:"вра`нці", it:"la mattina"},
    {uk:"вдень", it:"di giorno, il pomeriggio"},
    {uk:"уве`чері", it:"la sera (anche вве`чері)"},
    {uk:"вночі`", it:"di notte"},
    {uk:"понеді`лок", it:"lunedì (m.)"},
    {uk:"вівто`рок", it:"martedì (m.)"},
    {uk:"середа`", it:"mercoledì (f.)"},
    {uk:"четве`р", it:"giovedì (m.)"},
    {uk:"п'я`тниця", it:"venerdì (f.)"},
    {uk:"субо`та", it:"sabato (f.)"},
    {uk:"неді`ля", it:"domenica (f.)"},
    {uk:"прокида`тися", it:"svegliarsi (прокида`юся)"},
    {uk:"сні`дати", it:"fare colazione (сні`даю)"}
  ],
  phrases: [
    {uk:"Котра` годи`на?", it:"Che ore sono?"},
    {uk:"За`раз тре`тя годи`на.", it:"Adesso sono le tre."},
    {uk:"О котрі`й?", it:"A che ora?"},
    {uk:"Я прокида`юся о сьо`мій.", it:"Mi sveglio alle sette."},
    {uk:"Яки`й сього`дні день?", it:"Che giorno è oggi?"},
    {uk:"Сього`дні п'я`тниця.", it:"Oggi è venerdì."},
    {uk:"Коли` ти працю`єш? — У понеді`лок і в се`реду.", it:"Quando lavori? — Lunedì e mercoledì."},
    {uk:"Уве`чері я відпочива`ю.", it:"La sera mi riposo."},
    {uk:"До за`втра!", it:"A domani!"}
  ],
  dialogue: {
    title: "Fissare un appuntamento",
    lines: [
      {who:"Ма`рко", uk:"Ти ві`льна в субо`ту?", it:"Sei libera sabato?"},
      {who:"Окса`на", uk:"У субо`ту вра`нці я працю`ю. А вдень я ві`льна.", it:"Sabato mattina lavoro. Ma il pomeriggio sono libera."},
      {who:"Ма`рко", uk:"Ході`мо в кафе`? О котрі`й?", it:"Andiamo al bar? A che ora?"},
      {who:"Окса`на", uk:"О тре`тій?", it:"Alle tre?"},
      {who:"Ма`рко", uk:"Ой, о тре`тій я не мо`жу. Мо`жна о п'я`тій?", it:"Oh, alle tre non posso. Si può alle cinque?"},
      {who:"Окса`на", uk:"Так, о п'я`тій чудо`во.", it:"Sì, alle cinque va benissimo."},
      {who:"Ма`рко", uk:"До`бре! О`тже, у субо`ту о п'я`тій.", it:"Bene! Quindi sabato alle cinque."},
      {who:"Окса`на", uk:"Так! До субо`ти!", it:"Sì! A sabato!"}
    ]
  },
  grammar: [
    {
      title: "I giorni: «di lunedì» = у + accusativo",
      html: "<p>Per dire <b>quando</b> succede qualcosa in un certo giorno, si usa <b>у/в + accusativo</b>. I giorni maschili non cambiano; quelli femminili prendono -у/-ю (come nell'unità 9). Attenzione all'accento di <b>се`реду</b>!</p><p>Curiosità: in ucraino i giorni si scrivono con la <b>minuscola</b>, come in italiano.</p>",
      table: {head:["Giorno","Коли`? (quando)"], rows:[
        ["понеді`лок","у понеді`лок"],
        ["вівто`рок","у вівто`рок"],
        ["середа`","у се`реду"],
        ["четве`р","у четве`р"],
        ["п'я`тниця","у п'я`тницю"],
        ["субо`та","у субо`ту"],
        ["неді`ля","у неді`лю"]
      ]}
    },
    {
      title: "Le parti del giorno sono avverbi",
      html: "<p>Niente preposizioni, basta una parola: <b>вра`нці</b> (di mattina), <b>вдень</b> (di giorno), <b>уве`чері</b> (di sera), <b>вночі`</b> (di notte). Si combinano liberamente: <b>за`втра вра`нці</b> = domattina, <b>учо`ра вве`чері</b> = ieri sera, <b>сього`дні вве`чері</b> = stasera.</p>"
    },
    {
      title: "Che ore sono? Si usano gli ordinali",
      html: "<p>Gli ucraini dicono letteralmente «è la terza ora», con il numero <b>ordinale femminile</b> (perché годи`на è femminile): <b>Котра` годи`на? — Тре`тя.</b></p><p>Per «a che ora?» si usa <b>о + locativo</b>: <b>О котрі`й? — О тре`тій.</b> Davanti a vocale diventa <b>об</b>: об одина`дцятій.</p><p>La mezz'ora è un rompicapo simpatico: <b>пів на дру`гу</b> = «mezza verso la seconda» = <b>l'una e mezza</b>! Si guarda all'ora che arriva, non a quella passata. Nella vita reale si usa molto anche il formato digitale: <b>о дев'я`тій три`дцять</b> (alle 9:30).</p>",
      table: {head:["Ora","Котра` годи`на?","О котрі`й?"], rows:[
        ["1:00","пе`рша","о пе`ршій"],
        ["2:00","дру`га","о дру`гій"],
        ["3:00","тре`тя","о тре`тій"],
        ["4:00","четве`рта","о четве`ртій"],
        ["5:00","п'я`та","о п'я`тій"],
        ["6:00","шо`ста","о шо`стій"],
        ["7:00","сьо`ма","о сьо`мій"],
        ["8:00","восьма`","о восьмі`й"],
        ["9:00","дев'я`та","о дев'я`тій"],
        ["10:00","деся`та","о деся`тій"],
        ["11:00","одина`дцята","об одина`дцятій"],
        ["12:00","двана`дцята","о двана`дцятій"]
      ]}
    },
    {
      title: "La routine: verbi riflessivi in -ся",
      html: "<p>Come «svegliarsi», molti verbi della routine sono riflessivi: aggiungono <b>-ся</b> alla fine (unità 7). Al presente la forma «io» è <b>-юся</b>. Altri verbi utili della giornata (prima coniugazione, regolari): сні`дати (colazione), обі`дати (pranzo), вече`ряти (cena), ляга`ти спа`ти (andare a dormire).</p>",
      table: {head:["Persona","прокида`тися"], rows:[
        ["я","прокида`юся"],["ти","прокида`єшся"],["він / вона`","прокида`ється"],["ми","прокида`ємося"],["ви","прокида`єтеся"],["вони`","прокида`ються"]
      ]}
    }
  ],
  culture: "<p>I nomi ucraini di giorni e mesi sono slavi, non latini, e raccontano qualcosa. <b>Середа`</b> è «il mezzo» della settimana; <b>четве`р</b> e <b>п'я`тниця</b> vengono da «quattro» e «cinque»; <b>неді`ля</b> significa «il giorno in cui non si lavora» (не + ді`яти, «non fare»).</p><p>I mesi seguono la natura: <b>кві`тень</b> (aprile) dai fiori, <b>ли`пень</b> (luglio) dal tiglio in fiore, <b>се`рпень</b> (agosto) dal falcetto della mietitura, <b>жо`втень</b> (ottobre) dal giallo delle foglie, <b>листопа`д</b> (novembre) è letteralmente «caduta delle foglie». Gli altri: сі`чень, лю`тий, бе`резень, тра`вень, че`рвень, ве`ресень, гру`день. In Ucraina si usa molto il formato a 24 ore e la settimana comincia di lunedì.</p>",
  drills: [
    {type:"choice", q:"Mercoledì (quando?) = у ___", options:["середа`","се`реду","се`реді"], answer:1, explain:"Accusativo con spostamento d'accento: у се`реду."},
    {type:"choice", q:"Котра` годи`на? (3:00)", options:["Тре`тя.","Три.","Тре`тій."], answer:0},
    {type:"choice", q:"О котрі`й? (alle 7)", options:["Сьо`ма.","О сьо`мій.","Сім."], answer:1},
    {type:"fill", q:"Я прокида`ю___ о шо`стій.", hint:"verbo riflessivo", answer:"ся", accept:["ся"]},
    {type:"choice", q:"Ieri = ?", options:["за`втра","учо`ра","сього`дні"], answer:1},
    {type:"fill", q:"У п'я`тниц___ я відпочива`ю.", hint:"у + accusativo femminile in -я", answer:"ю", accept:["ю"]},
    {type:"choice", q:"La sera = ?", options:["вра`нці","уве`чері","вночі`"], answer:1},
    {type:"choice", q:"Sabato = ?", options:["субо`та","неді`ля","п'я`тниця"], answer:0},
    {type:"choice", q:"13:30 = ?", options:["пів на дру`гу","пів на пе`ршу","дру`га три`дцять"], answer:0, explain:"«Mezza verso le due»: si guarda all'ora che arriva."},
    {type:"order", it:"Domenica mi riposo.", answer:"У неді`лю я відпочива`ю"},
    {type:"order", it:"Faccio colazione alle otto.", answer:"Я сні`даю о восьмі`й"},
    {type:"translate", it:"Che ore sono?", answer:["Котра` годи`на?"]},
    {type:"translate", it:"A domani!", answer:["До за`втра!"]},
    {type:"translate", it:"Oggi è lunedì.", answer:["Сього`дні понеді`лок."]}
  ],
  mission: "Scrivi la tua settimana tipo in ucraino, un giorno per riga (У понеді`лок я працю`ю. У вівто`рок уве`чері я ходжу` в спортза`л…) e la tua giornata con gli orari (Я прокида`юся о сьо`мій. О восьмі`й я сні`даю…). Appendila vicino al letto."
},

/* ============================================================ 14 */
{
  id: 14,
  title: "Учо`ра",
  titleIt: "Ieri: il passato",
  goal: "Raccontare cosa hai fatto ieri, lo scorso fine settimana e l'anno scorso, accordando il verbo con il genere.",
  words: [
    {uk:"позавчо`ра", it:"l'altro ieri"},
    {uk:"торі`к", it:"l'anno scorso"},
    {uk:"мину`лий", it:"scorso, passato"},
    {uk:"тому`", it:"fa (due giorni fa = два дні тому`)"},
    {uk:"давно`", it:"tanto tempo fa, da molto"},
    {uk:"неда`вно", it:"recentemente, poco fa"},
    {uk:"ра`ніше", it:"prima, una volta"},
    {uk:"споча`тку", it:"prima, all'inizio"},
    {uk:"по`тім", it:"poi, dopo"},
    {uk:"бу`ти", it:"essere (passato: був, була`)"},
    {uk:"могти`", it:"potere (мо`жу, мо`жеш; passato міг)"},
    {uk:"нести`", it:"portare (несу`, несе`ш; passato ніс)"},
    {uk:"писа`ти", it:"scrivere (пишу`, пи`шеш)"},
    {uk:"подорожува`ти", it:"viaggiare (подорожу`ю)"},
    {uk:"ві`дпустка", it:"ferie, vacanza dal lavoro (f.)"},
    {uk:"вихідні`", it:"fine settimana (pl.)"},
    {uk:"вечі`рка", it:"festa, serata (f.)"},
    {uk:"фільм", it:"film (m.)"},
    {uk:"лист", it:"lettera (m.)"},
    {uk:"ціка`во", it:"interessante (avverbio)"}
  ],
  phrases: [
    {uk:"Що ти роби`в учо`ра?", it:"Cosa hai fatto ieri? (a un uomo)"},
    {uk:"Що ти роби`ла вчо`ра?", it:"Cosa hai fatto ieri? (a una donna)"},
    {uk:"Учо`ра я був удо`ма.", it:"Ieri ero a casa. (uomo)"},
    {uk:"Учо`ра я була` вдо`ма.", it:"Ieri ero a casa. (donna)"},
    {uk:"Ми диви`лися фільм.", it:"Abbiamo guardato un film."},
    {uk:"Торі`к я був в Украї`ні.", it:"L'anno scorso sono stato in Ucraina."},
    {uk:"Було` ду`же ціка`во!", it:"È stato molto interessante!"},
    {uk:"Годи`ну тому` я обі`дав.", it:"Ho pranzato un'ora fa."},
    {uk:"Як вихідні`?", it:"Com'è andato il fine settimana?"}
  ],
  dialogue: {
    title: "Lunedì mattina in ufficio",
    lines: [
      {who:"Окса`на", uk:"Приві`т! Як вихідні`?", it:"Ciao! Com'è andato il fine settimana?"},
      {who:"Ма`рко", uk:"Приві`т! Чудо`во! У субо`ту я був у Льво`ві.", it:"Ciao! Benissimo! Sabato sono stato a Leopoli."},
      {who:"Окса`на", uk:"Ого`! Що ти там роби`в?", it:"Wow! Cosa hai fatto lì?"},
      {who:"Ма`рко", uk:"Гуля`в у це`нтрі, пив ка`ву і їв варе`ники.", it:"Ho passeggiato in centro, ho bevuto caffè e mangiato varenyky."},
      {who:"Окса`на", uk:"А в неді`лю?", it:"E domenica?"},
      {who:"Ма`рко", uk:"У неді`лю я був удо`ма і чита`в. А ти?", it:"Domenica sono stato a casa e ho letto. E tu?"},
      {who:"Окса`на", uk:"А я ходи`ла в кіно`. Фільм був ду`же ціка`вий.", it:"Io sono andata al cinema. Il film era molto interessante."},
      {who:"Ма`рко", uk:"Як він назива`ється?", it:"Come si intitola?"},
      {who:"Окса`на", uk:"Ой… Я не пам'ята`ю!", it:"Oh… Non me lo ricordo!"}
    ]
  },
  grammar: [
    {
      title: "Il passato: un'unica forma, come un aggettivo",
      html: "<p>Notizia fantastica: in ucraino esiste <b>un solo tempo passato</b> (niente passato prossimo/remoto/imperfetto!). Si forma togliendo <b>-ти</b> dall'infinito e aggiungendo:</p><ul><li><b>-в</b> per il maschile</li><li><b>-ла</b> per il femminile</li><li><b>-ло</b> per il neutro</li><li><b>-ли</b> per il plurale</li></ul><p>Il verbo <b>non cambia per persona</b> ma per <b>genere e numero</b>, esattamente come il participio italiano «sono andat<b>o</b> / andat<b>a</b> / andat<b>i</b>». Per questo il pronome si dice sempre: я чита`в, ти чита`в, він чита`в.</p>",
      table: {head:["Infinito","Maschile","Femminile","Neutro","Plurale"], rows:[
        ["чита`ти","чита`в","чита`ла","чита`ло","чита`ли"],
        ["говори`ти","говори`в","говори`ла","говори`ло","говори`ли"],
        ["роби`ти","роби`в","роби`ла","роби`ло","роби`ли"],
        ["бу`ти","був","була`","було`","були`"],
        ["жи`ти","жив","жила`","жи`ло","жили`"]
      ]}
    },
    {
      title: "Marco o Giulia? Il genere di chi parla",
      html: "<p>Se sei un uomo dici <b>я був</b>, <b>я чита`в</b>; se sei una donna <b>я була`</b>, <b>я чита`ла</b>. Lo stesso con «tu»: a un amico Що ти роби`в?, a un'amica Що ти роби`ла?</p><p>Con <b>ви</b> (voi, ma anche il «Lei» di cortesia) si usa sempre il <b>plurale</b>: Ви були` в Ки`єві? — anche parlando con una sola persona.</p><p>Il neutro serve per frasi impersonali: <b>Було` ціка`во</b> (è stato interessante), <b>Було` хо`лодно</b> (faceva freddo).</p>"
    },
    {
      title: "Passati irregolari",
      html: "<p>Alcuni verbi hanno il maschile senza -в. Nota l'alternanza <b>о → і</b> nel maschile (могла` → міг), la stessa di стіл / столу`.</p>",
      table: {head:["Infinito","Maschile","Femminile","Plurale"], rows:[
        ["могти` (potere)","міг","могла`","могли`"],
        ["нести` (portare)","ніс","несла`","несли`"],
        ["ї`сти (mangiare)","їв","ї`ла","ї`ли"],
        ["іти` (andare)","ішо`в / йшов","ішла` / йшла","ішли` / йшли"]
      ]}
    },
    {
      title: "Riflessivi al passato e parole del tempo",
      html: "<p>Con i verbi in -ся basta aggiungere <b>-ся</b> alla forma del passato: я прокида`вся, я прокида`лася, ми диви`лися.</p><p>Espressioni utili: учо`ра, позавчо`ра, мину`лого ти`жня (la settimana scorsa), торі`к (l'anno scorso), два дні тому` (due giorni fa), годи`ну тому` (un'ora fa). Per raccontare in ordine: <b>споча`тку… по`тім…</b> (prima… poi…).</p>"
    }
  ],
  culture: "<p>Perché il passato ucraino si accorda col genere? Perché in origine era un participio, come il nostro «andato/andata»: l'antica lingua aveva un ausiliare («sono andato» = «є ходи`в»), che poi è caduto lasciando solo il participio. Per questo oggi dici я ходи`в senza «sono».</p><p>Un consiglio pratico: in Ucraina la domanda del lunedì è <b>Як вихідні`?</b> Prepara sempre tre frasi al passato per rispondere: è la conversazione più frequente in assoluto con colleghi e amici.</p>",
  drills: [
    {type:"choice", q:"(Marco) Учо`ра я ___ вдо`ма.", options:["був","була`","було`"], answer:0},
    {type:"choice", q:"(Giulia) Я ___ кни`жку.", options:["чита`в","чита`ла","чита`ли"], answer:1},
    {type:"fill", q:"Ми гуля`___ у па`рку.", hint:"passato plurale", answer:"ли", accept:["ли"]},
    {type:"fill", q:"Вона` бу___ на робо`ті.", hint:"бу`ти, femminile", answer:"ла", accept:["ла"]},
    {type:"choice", q:"Він не ___ прийти`.", options:["міг","могла`","мо`же"], answer:0, explain:"могти` → міг (maschile)."},
    {type:"choice", q:"Ді`ти ___ вдо`ма.", options:["був","були`","було`"], answer:1, explain:"Soggetto plurale → були`."},
    {type:"choice", q:"Ма`ма ___ хліб. (portava)", options:["ніс","несла`","несли`"], answer:1},
    {type:"fill", q:"Я (Giulia) ї`___ борщ.", hint:"ї`сти, femminile", answer:"ла", accept:["ла"]},
    {type:"choice", q:"L'anno scorso = ?", options:["торі`к","учо`ра","за`втра"], answer:0},
    {type:"choice", q:"Ви ___ в Ки`єві? (a una signora, con il Lei)", options:["була`","були`","був"], answer:1, explain:"Con ви si usa sempre il plurale."},
    {type:"order", it:"Ieri ho guardato un film. (Marco)", answer:"Учо`ра я диви`вся фільм"},
    {type:"order", it:"Dove sei stata?", answer:"Де ти була`"},
    {type:"translate", it:"È stato molto interessante!", answer:["Було` ду`же ціка`во!"]},
    {type:"translate", it:"Ieri ero a casa.", answer:["Учо`ра я був удо`ма.","Учо`ра я була` вдо`ма.","Учо`ра я був вдо`ма.","Учо`ра я була` удо`ма.","Вчо`ра я був удо`ма.","Вчо`ра я була` вдо`ма.","Вчо`ра я був вдо`ма.","Вчо`ра я була` удо`ма."]}
  ],
  mission: "Stasera, prima di dormire, scrivi un mini-diario in ucraino: 5 frasi su cosa hai fatto oggi (Споча`тку я… По`тім я… Уве`чері я…). Fallo per 7 sere di fila: è il modo migliore per fissare il passato."
},

/* ============================================================ 15 */
{
  id: 15,
  title: "У ме`не є…",
  titleIt: "Ho… Il possesso",
  goal: "Dire cosa hai e cosa non hai (persone, oggetti, animali, tempo), chiedere «hai…?» e rispondere.",
  words: [
    {uk:"є", it:"c'è, ci sono; (у ме`не є = ho)"},
    {uk:"нема`є", it:"non c'è, non ho (anche нема`)"},
    {uk:"ма`ти", it:"avere (ма`ю, ма`єш)"},
    {uk:"маши`на", it:"macchina, auto (f.)"},
    {uk:"соба`ка", it:"cane (m.)"},
    {uk:"кіт", it:"gatto (m.; gen. кота`)"},
    {uk:"кі`шка", it:"gatta, gatto in generale (f.)"},
    {uk:"ключ", it:"chiave (m.)"},
    {uk:"гамане`ць", it:"portafoglio (m.)"},
    {uk:"па`спорт", it:"passaporto (m.)"},
    {uk:"кварти`ра", it:"appartamento (f.)"},
    {uk:"велосипе`д", it:"bicicletta (m.)"},
    {uk:"ноутбу`к", it:"computer portatile (m.)"},
    {uk:"парасо`лька", it:"ombrello (f.)"},
    {uk:"окуля`ри", it:"occhiali (pl.)"},
    {uk:"час", it:"tempo (m.; gen. ча`су)"},
    {uk:"пита`ння", it:"domanda, questione (n.)"},
    {uk:"пробле`ма", it:"problema (f.)"},
    {uk:"іде`я", it:"idea (f.)"},
    {uk:"подару`нок", it:"regalo (m.)"}
  ],
  phrases: [
    {uk:"У ме`не є брат і сестра`.", it:"Ho un fratello e una sorella."},
    {uk:"У тебе` є маши`на? — Ні, нема`є.", it:"Hai la macchina? — No, non ce l'ho."},
    {uk:"У ме`не нема`є ча`су.", it:"Non ho tempo."},
    {uk:"У вас є пита`ння?", it:"Avete domande? / Ha domande?"},
    {uk:"Чи є у вас ка`ва?", it:"Avete del caffè?"},
    {uk:"У не`ї є кіт.", it:"Lei ha un gatto."},
    {uk:"Нема`є пробле`м!", it:"Nessun problema!"},
    {uk:"У ме`не є іде`я!", it:"Ho un'idea!"},
    {uk:"Я ма`ю соба`ку.", it:"Ho un cane."}
  ],
  dialogue: {
    title: "La nuova vicina",
    lines: [
      {who:"Гали`на", uk:"До`брий ве`чір! Ви на`ша нова` сусі`дка?", it:"Buonasera! Lei è la nostra nuova vicina?"},
      {who:"Джу`лія", uk:"Так! Мене` зва`ти Джу`лія. Я з Іта`лії.", it:"Sì! Mi chiamo Giulia. Sono italiana."},
      {who:"Гали`на", uk:"Ду`же приє`мно! Я Гали`на. У вас є кіт? Я ба`чила кота` на балко`ні.", it:"Piacere! Io sono Halyna. Lei ha un gatto? Ho visto un gatto sul balcone."},
      {who:"Джу`лія", uk:"Ні, у ме`не нема`є кота`. У ме`не є соба`ка, Ло`ла.", it:"No, non ho un gatto. Ho un cane, Lola."},
      {who:"Гали`на", uk:"О, у ме`не теж є соба`ка!", it:"Oh, anch'io ho un cane!"},
      {who:"Джу`лія", uk:"Чудо`во! Ми мо`жемо гуля`ти ра`зом.", it:"Fantastico! Possiamo passeggiare insieme."},
      {who:"Гали`на", uk:"Із задово`ленням! А у вас є пита`ння про буди`нок?", it:"Con piacere! Ha domande sul palazzo?"},
      {who:"Джу`лія", uk:"Так, у ме`не є одне` пита`ння: де тут по`шта?", it:"Sì, ho una domanda: dov'è la posta qui?"}
    ]
  },
  grammar: [
    {
      title: "«Avere» all'ucraina: «presso di me c'è»",
      html: "<p>Per dire «ho», l'ucraino preferisce una costruzione che suona come «<b>presso di me c'è</b>»: <b>у</b> + pronome al genitivo + <b>є</b>. Il nome posseduto resta al <b>nominativo</b>, perché grammaticalmente è il soggetto: У ме`не є <b>маши`на</b> = «presso di me c'è una macchina».</p><p><b>є</b> non cambia mai: У ме`не є брат. У ме`не є дві сестри`. Nelle risposte brevi basta: <b>Так, є.</b></p><p>Accento: мене`, тебе` hanno l'accento sull'ultima sillaba.</p>",
      table: {head:["Pronome","«Ho, hai…»","Italiano"], rows:[
        ["я","у ме`не є","ho"],
        ["ти","у тебе` є","hai"],
        ["він / воно`","у ньо`го є","lui ha"],
        ["вона`","у не`ї є","lei ha"],
        ["ми","у нас є","abbiamo"],
        ["ви","у вас є","avete / Lei ha"],
        ["вони`","у них є","hanno"]
      ]}
    },
    {
      title: "Нема`є + genitivo: «non ho»",
      html: "<p>Per la negazione, <b>є</b> diventa <b>нема`є</b> (colloquiale: нема`), e la cosa che manca passa al <b>genitivo</b>, il caso dell'«assenza». Lo studierai bene nell'unità 16; intanto impara queste forme frequentissime come blocchi:</p>",
      table: {head:["У ме`не є…","У ме`не нема`є…"], rows:[
        ["час","ча`су"],
        ["маши`на","маши`ни"],
        ["брат","бра`та"],
        ["сестра`","сестри`"],
        ["кіт","кота`"],
        ["соба`ка","соба`ки"],
        ["пита`ння","пита`ння"]
      ]}
    },
    {
      title: "Il verbo ма`ти: anche «avere» esiste",
      html: "<p>Esiste anche il verbo <b>ма`ти</b> (avere), regolare della prima coniugazione: я ма`ю, ти ма`єш, він ма`є, ми ма`ємо, ви ма`єте, вони` ма`ють. Qui l'oggetto va all'accusativo: <b>Я ма`ю соба`ку.</b></p><p>Nella conversazione quotidiana è più naturale <b>у ме`не є</b>; ма`ти è comunissimo in espressioni fisse: <b>ма`ти час</b> (avere tempo), <b>ма`ти пра`во</b> (avere il diritto), <b>ма`ти ра`цію</b> (avere ragione): Ти ма`єш ра`цію! = Hai ragione!</p>"
    },
    {
      title: "Domande con чи",
      html: "<p>Una domanda sì/no si fa con l'intonazione (У тебе` є маши`на?) oppure, in modo un po' più formale o chiaro, con la particella <b>чи</b> all'inizio: <b>Чи є у вас ка`ва?</b> È come il francese «est-ce que»: non si traduce.</p>"
    }
  ],
  culture: "<p>Gli ucraini amano gli animali: cani e gatti sono ovunque, anche nei bar e negli uffici. Il cane più famoso del paese è <b>Патро`н</b>, un piccolo Jack Russell terrier del servizio di protezione civile, diventato nel 2022 un simbolo nazionale per il suo lavoro nel rilevamento di ordigni nella regione di Chernihiv.</p><p>Una curiosità di galateo: quando entri in una casa ucraina spesso ti offrono le pantofole (ка`пці). Toglierti le scarpe all'ingresso è la norma.</p>",
  drills: [
    {type:"choice", q:"___ є брат. (io)", options:["Я","У ме`не","Мене`"], answer:1},
    {type:"choice", q:"У ___ є маши`на? (tu)", options:["ти","тебе`","тобі`"], answer:1},
    {type:"choice", q:"У ___ є кіт. (lei)", options:["вона`","не`ї","ньо`го"], answer:1},
    {type:"fill", q:"У на___ є кварти`ра.", hint:"«noi»", answer:"с", accept:["с"]},
    {type:"choice", q:"У ме`не нема`є ___.", options:["час","ча`су","ча`сом"], answer:1, explain:"Dopo нема`є → genitivo: ча`су."},
    {type:"choice", q:"У ньо`го нема`є ___. (la macchina)", options:["маши`на","маши`ни","маши`ну"], answer:1},
    {type:"fill", q:"У не`ї нема`є кот___.", hint:"genitivo di кіт", answer:"а", accept:["а"], explain:"кіт → кота`."},
    {type:"fill", q:"Я ма`___ іде`ю.", hint:"ма`ти, «io»", answer:"ю", accept:["ю"]},
    {type:"choice", q:"У вас є соба`ка? — Так, ___.", options:["є","ма`ю","нема`є"], answer:0},
    {type:"order", it:"Non ho tempo.", answer:"У ме`не нема`є ча`су"},
    {type:"order", it:"Hai un cane?", answer:"У тебе` є соба`ка"},
    {type:"translate", it:"Nessun problema!", answer:["Нема`є пробле`м!","Нема` пробле`м!"]},
    {type:"translate", it:"Avete domande?", answer:["У вас є пита`ння?","Чи є у вас пита`ння?"]},
    {type:"translate", it:"Ho un'idea!", answer:["У ме`не є іде`я!","Я ма`ю іде`ю!"]}
  ],
  mission: "Svuota lo zaino o la borsa sul tavolo e, oggetto per oggetto, di' cosa hai e cosa non hai: «У ме`не є ключ. У ме`не є телефо`н. У ме`не нема`є парасо`льки…» (anche se non conosci il genitivo di tutto, prova e poi controlla)."
},

/* ============================================================ 16 */
{
  id: 16,
  title: "Родови`й відмі`нок",
  titleIt: "Il genitivo: di, senza, da, dopo…",
  goal: "Usare il genitivo singolare per dire «di» (possesso e quantità), «senza», «per», «da», «fino a», «vicino a», «dopo».",
  words: [
    {uk:"без", it:"senza (+ gen.)"},
    {uk:"для", it:"per (+ gen.)"},
    {uk:"з", it:"da, (provenienza) (+ gen.); anche із, зі"},
    {uk:"до", it:"fino a, verso, da (qualcuno) (+ gen.)"},
    {uk:"бі`ля", it:"vicino a (+ gen.)"},
    {uk:"пі`сля", it:"dopo (+ gen.)"},
    {uk:"бага`то", it:"molto, tanto (+ gen.)"},
    {uk:"ма`ло", it:"poco (+ gen.)"},
    {uk:"тро`хи", it:"un po' (+ gen.)"},
    {uk:"до`сить", it:"abbastanza (+ gen.)"},
    {uk:"ча`шка", it:"tazza (f.)"},
    {uk:"пля`шка", it:"bottiglia (f.)"},
    {uk:"скля`нка", it:"bicchiere (f.)"},
    {uk:"шмато`к", it:"pezzo, fetta (m.)"},
    {uk:"па`чка", it:"pacco, pacchetto (f.)"},
    {uk:"сіль", it:"sale (f.; gen. со`лі)"},
    {uk:"пе`рець", it:"pepe (m.; gen. пе`рцю)"},
    {uk:"сусі`д", it:"vicino di casa (m.)"},
    {uk:"смета`на", it:"panna acida (f.)"},
    {uk:"кіне`ць", it:"fine (m.; до кінця` = fino alla fine)"}
  ],
  phrases: [
    {uk:"Ка`ву без цу`кру, будь ла`ска.", it:"Un caffè senza zucchero, per favore."},
    {uk:"Ча`шку ча`ю, будь ла`ска.", it:"Una tazza di tè, per favore."},
    {uk:"Я з Іта`лії, з Міла`на.", it:"Sono dell'Italia, di Milano."},
    {uk:"Це подару`нок для ма`ми.", it:"È un regalo per la mamma."},
    {uk:"Пі`сля робо`ти я іду` додо`му.", it:"Dopo il lavoro vado a casa."},
    {uk:"У ме`не бага`то робо`ти.", it:"Ho tanto lavoro."},
    {uk:"Це маши`на бра`та.", it:"È la macchina del fratello."},
    {uk:"Апте`ка бі`ля вокза`лу.", it:"La farmacia è vicino alla stazione."},
    {uk:"Тро`хи молока`, будь ла`ска.", it:"Un po' di latte, per favore."}
  ],
  dialogue: {
    title: "Oggi si cucina il borsch!",
    lines: [
      {who:"Окса`на", uk:"Сього`дні ми готу`ємо борщ!", it:"Oggi prepariamo il borsch!"},
      {who:"Ма`рко", uk:"Чудо`во! Що нам тре`ба?", it:"Fantastico! Cosa ci serve?"},
      {who:"Окса`на", uk:"Вели`кий буря`к, капу`ста, карто`пля, цибу`ля і мо`рква.", it:"Una barbabietola grande, cavolo, patate, cipolla e carote."},
      {who:"Ма`рко", uk:"А м'я`со?", it:"E la carne?"},
      {who:"Окса`на", uk:"Так, кілогра`м м'я`са. І тро`хи со`лі та пе`рцю.", it:"Sì, un chilo di carne. E un po' di sale e pepe."},
      {who:"Ма`рко", uk:"А мо`жна борщ без м'я`са?", it:"Ma si può fare il borsch senza carne?"},
      {who:"Окса`на", uk:"Звича`йно! Є пісни`й борщ, без м'я`са.", it:"Certo! C'è il borsch di magro, senza carne."},
      {who:"Ма`рко", uk:"А смета`на?", it:"E la panna acida?"},
      {who:"Окса`на", uk:"Борщ без смета`ни — це не борщ!", it:"Un borsch senza panna acida non è un borsch!"}
    ]
  },
  grammar: [
    {
      title: "Il genitivo: il caso del «di»",
      html: "<p>Il genitivo (родови`й відмі`нок) è il caso più usato dopo il nominativo. Corrisponde quasi sempre all'italiano <b>«di»</b>:</p><ul><li><b>appartenenza</b>: маши`на бра`та = la macchina <i>del</i> fratello</li><li><b>quantità</b>: ча`шка ча`ю = una tazza <i>di</i> tè, бага`то робо`ти = tanto lavoro</li><li><b>assenza</b>: нема`є ча`су (unità 15), без цу`кру</li><li>dopo molte <b>preposizioni</b>: без, для, з, до, бі`ля, пі`сля…</li></ul><p>Risponde alle domande <b>кого`?</b> (di chi?) e <b>чого`?</b> (di che cosa?).</p>"
    },
    {
      title: "Le desinenze del genitivo singolare",
      html: "<p><b>Femminili</b>: -а → <b>-и</b>; -я → <b>-і</b>. Dopo ж, ч, ш, щ si scrive <b>-і</b> (ка`ша → ка`ші). Anche i femminili in consonante prendono -і: ніч → но`чі, сіль → со`лі.</p><p><b>Neutri</b>: -о → <b>-а</b>; -е → <b>-я</b>.</p><p><b>Maschili</b>: <b>-а/-я</b> oppure <b>-у/-ю</b> (vedi la sezione seguente).</p><p>Occhio all'accento che a volte si sposta: вода` → води`, сестра` → сестри`, стіл → стола`.</p>",
      table: {head:["Genere","Nominativo","Genitivo"], rows:[
        ["femminile -а","ка`ва, шко`ла, вода`","ка`ви, шко`ли, води`"],
        ["femminile -я","неді`ля, Іта`лія","неді`лі, Іта`лії"],
        ["femminile in consonante","сіль, ніч","со`лі, но`чі"],
        ["neutro -о","молоко`, мі`сто","молока`, мі`ста"],
        ["neutro -е","мо`ре","мо`ря"],
        ["maschile (persone, oggetti)","брат, стіл, Ки`їв","бра`та, стола`, Ки`єва"],
        ["maschile (sostanze, luoghi, astratti)","цу`кор, чай, час, парк","цу`кру, ча`ю, ча`су, па`рку"]
      ]}
    },
    {
      title: "Maschili: -а oppure -у? Le tendenze",
      html: "<p>È uno dei punti più famosi dell'ucraino. Non c'è una regola assoluta (il dizionario indica sempre il genitivo), ma ci sono tendenze affidabili:</p><ul><li><b>-а/-я</b>: persone e animali (бра`та, дру`га, кота`), oggetti concreti e contabili (стола`, телефо`на, ноутбу`ка), città ucraine e unità di misura (Ки`єва, Льво`ва, кілогра`ма), mesi (сі`чня).</li><li><b>-у/-ю</b>: sostanze e materiali (цу`кру, ча`ю, си`ру, со`ку), concetti astratti (ча`су, сму`тку), edifici, luoghi e istituzioni (магази`ну, па`рку, вокза`лу, теа`тру), molte città straniere (Ри`му, Пари`жа*).</li></ul><p>Eccezione famosa: <b>хліб → хлі`ба</b>. *Le città straniere oscillano: Пари`жа è la forma più diffusa, Ри`му è normale. Non stressarti: se sbagli -а/-у, ti capiscono comunque al 100%.</p>"
    },
    {
      title: "Preposizioni e parole di quantità + genitivo",
      html: "<ul><li><b>без</b> (senza): ка`ва без цу`кру</li><li><b>для</b> (per): подару`нок для ма`ми</li><li><b>з / із / зі</b> (da, provenienza): з Ки`єва, з робо`ти. Attenzione: з + strumentale vuol dire «con» (ка`ва з молоко`м, unità 19)!</li><li><b>до</b> (fino a, verso): до шко`ли, до кінця`, квито`к до Льво`ва</li><li><b>бі`ля</b> (vicino a): бі`ля вокза`лу</li><li><b>пі`сля</b> (dopo): пі`сля робо`ти</li></ul><p>Quantità: <b>бага`то, ма`ло, тро`хи, до`сить, скі`льки</b> + genitivo: тро`хи молока`, бага`то ча`су. Contenitori: ча`шка ча`ю, пля`шка води`, скля`нка со`ку, шмато`к си`ру, па`чка ма`сла. Con le cose contabili si usa il genitivo plurale (кілогра`м я`блук): per ora imparalo come formula.</p>"
    }
  ],
  culture: "<p>Ogni famiglia ucraina ha la sua ricetta del <b>борщ</b>: la base è barbabietola (буря`к), cavolo, patate, carote, cipolla e spesso fagioli; esiste la versione con carne e il <b>пісни`й борщ</b> «di magro», senza carne, tradizionale nei periodi di digiuno e alla vigilia di Natale. Si serve con un cucchiaio di <b>смета`на</b> e i <b>пампу`шки</b> all'aglio.</p><p>Al bar sentirai continuamente il genitivo: <b>без цу`кру</b> (senza zucchero), <b>з молоко`м</b> (con latte — ma questo è strumentale!), <b>скля`нку води`</b> (un bicchiere d'acqua). Imparare queste formule ti farà sembrare subito più naturale.</p>",
  drills: [
    {type:"choice", q:"Ка`ва без ___.", options:["цу`кор","цу`кру","цу`кра"], answer:1, explain:"Sostanza → -у: цу`кру (la о cade)."},
    {type:"choice", q:"Ча`шка ___.", options:["чай","ча`ю","ча`я"], answer:1},
    {type:"fill", q:"Пля`шка вод___.", hint:"genitivo di вода`", answer:"и", accept:["и"], explain:"вода` → води` (accento sull'ultima)."},
    {type:"choice", q:"Вона` з ___. (Kyiv)", options:["Ки`їв","Ки`єва","Ки`єві"], answer:1},
    {type:"fill", q:"Це подару`нок для мам___.", hint:"genitivo femminile", answer:"и", accept:["и"]},
    {type:"choice", q:"Пі`сля ___ я відпочива`ю.", options:["робо`та","робо`ти","робо`ту"], answer:1},
    {type:"fill", q:"Бага`то молок___.", hint:"genitivo neutro", answer:"а", accept:["а"]},
    {type:"choice", q:"Маши`на ___. (del fratello)", options:["брат","бра`та","бра`ту"], answer:1},
    {type:"fill", q:"Апте`ка бі`ля вокза`л___.", hint:"luogo/edificio → ?", answer:"у", accept:["у"]},
    {type:"choice", q:"Тро`хи ___, будь ла`ска. (sale)", options:["сіль","со`лі","сі`лі"], answer:1, explain:"сіль → со`лі: la і torna o."},
    {type:"choice", q:"Борщ без ___.", options:["смета`на","смета`ни","смета`ну"], answer:1},
    {type:"order", it:"Bevo il tè senza zucchero.", answer:"Я п'ю чай без цу`кру"},
    {type:"order", it:"Dopo il lavoro vado a casa.", answer:"Пі`сля робо`ти я іду` додо`му"},
    {type:"translate", it:"Sono di Roma.", answer:["Я з Ри`му.","Я з Ри`му"]}
  ],
  mission: "Scrivi la lista della spesa per un borsch (o per la tua ricetta preferita) usando le quantità: «кілогра`м м'я`са, пля`шка олі`ї, тро`хи со`лі…». Se puoi, cucinalo davvero guardando una ricetta ucraina su YouTube con i sottotitoli."
}

);
