/* Ucraino e russo: le differenze. Accento: ` dopo la vocale tonica SOLO nelle parole ucraine.
   Le parole russe sono in <i lang='ru'>…</i>, senza accento. */
window.RUSSIAN = [

/* ================= 1. QUADRO GENERALE ================= */
{
  id: "quadro",
  title: "Quadro generale",
  html:
    "<p>Ucraino, russo e bielorusso sono le tre lingue <b>slave orientali</b>. Discendono da una base comune medievale, usano l'alfabeto cirillico e hanno una grammatica simile: sei o sette casi, tre generi, verbi divisi in aspetto perfettivo e imperfettivo. Sono però <b>lingue distinte</b>, non varianti di una stessa lingua, come lo sono l'italiano e lo spagnolo.</p>" +

    "<p><b>Quanto si capiscono davvero.</b> Il lessico è la differenza più grande. Secondo stime spesso citate (del linguista K. Tyščenko), l'ucraino condivide circa l'84% del lessico di base con il bielorusso, circa il 70% con il polacco e solo il 62% circa con il russo. In altre parole, per il vocabolario l'ucraino è più vicino al polacco che al russo. Parole quotidiane come дя`кую (grazie), мо`ва (lingua), ти`ждень (settimana), ціка`вий (interessante) non hanno nulla a che fare con i corrispondenti russi (<i lang='ru'>спасибо, язык, неделя, интересный</i>).</p>" +

    "<p>La comprensione è <b>asimmetrica</b>. Quasi tutti gli ucraini capiscono il russo, perché per generazioni è stato onnipresente a scuola, nei media e nelle città. Un russo che non ha mai sentito l'ucraino ne capisce invece solo una parte: legge con fatica un giornale, segue a tratti una conversazione lenta, si perde in una conversazione veloce. Per te, che impari l'ucraino da zero, il russo non è necessario: conoscerne le differenze serve soprattutto a non confondere le due lingue quando le senti o le leggi.</p>" +

    "<p><b>Una storia di lingua imposta.</b> Per secoli l'ucraino è stato ostacolato dal potere centrale:</p>" +
    "<ul>" +
    "<li>nel 1863 la <b>circolare Valuev</b> vietò nell'Impero russo le pubblicazioni religiose e scolastiche in ucraino, affermando che una lingua «piccolo-russa» separata non era mai esistita;</li>" +
    "<li>nel 1876 l'<b>ukaz di Ems</b> vietò di stampare e importare libri in ucraino e di usarlo a teatro;</li>" +
    "<li>dopo una breve fase di promozione negli anni Venti (la cosiddetta «ucrainizzazione»), negli anni Trenta il regime sovietico represse duramente l'intelligencija ucraina: molti scrittori di quella generazione furono fucilati, e la si ricorda come il «Rinascimento fucilato». La riforma ortografica del 1933 avvicinò la scrittura al russo (eliminò, per esempio, la lettera ґ);</li>" +
    "<li>nel dopoguerra il russo divenne la lingua della carriera, dell'università e delle città; dalla riforma scolastica del 1958–59 i genitori potevano «scegliere» la lingua d'insegnamento, il che in pratica favorì il russo.</li>" +
    "</ul>" +
    "<p>Dal 1991 l'ucraino è l'unica lingua di Stato (la Costituzione del 1996 e la legge sulla lingua di Stato del 2019 lo confermano). Il risultato storico è un paese in cui molte persone, soprattutto a est, a sud e nelle grandi città, sono cresciute parlando russo o un misto delle due lingue, pur sentendosi pienamente ucraine.</p>" +

    "<p><b>Perché è un tema delicato.</b> La propaganda russa presenta da tempo ucraini e russi come «un solo popolo» e l'ucraino come un dialetto; la «difesa dei russofoni» è stata usata come pretesto per l'aggressione del 2014 e per l'invasione su larga scala del 2022. Dopo il 2022 moltissimi ucraini russofoni sono passati volontariamente all'ucraino, anche in famiglia. Per questo:</p>" +
    "<ul>" +
    "<li>non rivolgerti a un ucraino in russo «per semplificare»: parla ucraino, o una lingua terza come l'inglese; se è l'altro a scegliere il russo, è una sua decisione;</li>" +
    "<li>non dire mai che l'ucraino è un dialetto del russo, né che «tanto è uguale»;</li>" +
    "<li>usa i nomi ucraini delle città: Ки`їв, Ха`рків, Оде`са, Львів, Дніпро` (non <i lang='ru'>Киев, Харьков, Одесса, Львов</i>); in italiano, Kyiv è ormai la forma più usata;</li>" +
    "<li>si dice в Украї`ні («in Ucraina»): la forma russa tradizionale <i lang='ru'>на Украине</i> («sull'Ucraina», come per una regione) è percepita come offensiva;</li>" +
    "<li>non giudicare chi parla russo o un misto: la lingua di una persona spesso racconta la storia della sua famiglia, non le sue idee politiche.</li>" +
    "</ul>"
},

/* ================= 2. ALFABETO ================= */
{
  id: "alfabeto",
  title: "Alfabeto: lettere diverse e lettere ingannevoli",
  html:
    "<p>Entrambi gli alfabeti hanno 33 lettere, ma non sono le stesse. Riconoscere a colpo d'occhio poche lettere basta quasi sempre per capire se un testo è ucraino o russo.</p>" +

    "<p><b>Lettere solo ucraine.</b> Se in un testo vedi una di queste, è ucraino (o bielorusso, che ha і e l'apostrofo).</p>" +
    "<table>" +
    "<tr><th>Lettera</th><th>Suono</th><th>Esempio ucraino</th><th>In russo</th></tr>" +
    "<tr><td>і</td><td>[i], come la i italiana</td><td>ді`ти (bambini), кіт (gatto), і (e)</td><td><i lang='ru'>дети, кот, и</i></td></tr>" +
    "<tr><td>ї</td><td>[ji], sempre con la i preceduta da j</td><td>Украї`на, ї`жа (cibo)</td><td><i lang='ru'>Украина, еда</i></td></tr>" +
    "<tr><td>є</td><td>[jɛ]</td><td>єди`ний (unico), моє` (mio, neutro)</td><td><i lang='ru'>единый, моё</i></td></tr>" +
    "<tr><td>ґ</td><td>[g] dura, come in «gatto»; rara</td><td>ґрунт (terreno), ґу`дзик (bottone), ґа`нок (portico)</td><td><i lang='ru'>грунт, пуговица, крыльцо</i></td></tr>" +
    "<tr><td>' (apostrofo)</td><td>separa la consonante dalla [j] che segue</td><td>м'я`со (carne), сім'я` (famiglia), п'ять (cinque), об'є`кт</td><td><i lang='ru'>мясо, семья, пять, объект</i></td></tr>" +
    "</table>" +
    "<p>La ґ fu tolta dall'alfabeto ucraino nel 1933 e reintrodotta nel 1990: per questo in alcune parole si trova ancora scritta г.</p>" +

    "<p><b>Lettere solo russe.</b> Se ne vedi una, il testo è russo (in ucraino non si usano mai).</p>" +
    "<table>" +
    "<tr><th>Lettera russa</th><th>Suono</th><th>Esempio russo</th><th>In ucraino</th></tr>" +
    "<tr><td><i lang='ru'>ы</i></td><td>[ɨ], vocale cupa senza equivalenti in italiano</td><td><i lang='ru'>мы, ты, сын</i></td><td>ми, ти, син (con и)</td></tr>" +
    "<tr><td><i lang='ru'>э</i></td><td>[e] che non ammorbidisce la consonante</td><td><i lang='ru'>экономика, это</i></td><td>економі`ка (con е), це</td></tr>" +
    "<tr><td><i lang='ru'>ё</i></td><td>[jo], sempre tonica</td><td><i lang='ru'>лён, ещё, моё</i></td><td>льон, ще, моє` (con йо / ьо, oppure con altre vocali)</td></tr>" +
    "<tr><td><i lang='ru'>ъ</i></td><td>segno duro: separa la consonante dalla [j]</td><td><i lang='ru'>объект, подъезд</i></td><td>об'є`кт, під'ї`зд (con l'apostrofo)</td></tr>" +
    "</table>" +

    "<p><b>Stesse lettere, suono diverso.</b> Queste sono le vere trappole: la lettera è identica, ma si legge in un altro modo.</p>" +
    "<table>" +
    "<tr><th>Lettera</th><th>In ucraino</th><th>In russo</th></tr>" +
    "<tr><td>и</td><td>[ɪ]: suono intermedio tra i ed e, più aperto della i italiana (ми, син, мир)</td><td>[i], come la i italiana: corrisponde alla і ucraina (<i lang='ru'>мир</i> si legge «mir»)</td></tr>" +
    "<tr><td>е</td><td>[ɛ], come la e italiana; la consonante prima resta dura (не`бо = «nèbo»)</td><td>[je] a inizio parola; dopo consonante la rende molle (<i lang='ru'>небо</i> = «n'eba»); corrisponde alla є ucraina</td></tr>" +
    "<tr><td>г</td><td>[ɦ], una h sonora, aspirata e vibrante (гора`, голова`)</td><td>[g], come in «gatto» (<i lang='ru'>гора, голова</i>)</td></tr>" +
    "<tr><td>щ</td><td>[ʃtʃ], come «sc» di «scena» + «c» di «cena» (борщ, що)</td><td>[ɕː], una sc lunga e molle (<i lang='ru'>борщ, щи</i>)</td></tr>" +
    "</table>" +
    "<p>Riassumendo: la і ucraina vale la и russa, la е ucraina vale la <i lang='ru'>э</i> russa, la є ucraina vale la е russa, e la и ucraina ricorda, senza esserle identica, la <i lang='ru'>ы</i> russa.</p>"
},

/* ================= 3. PRONUNCIA ================= */
{
  id: "pronuncia",
  title: "Pronuncia: dove le due lingue suonano diverse",
  html:
    "<p>Anche quando una parola si scrive quasi allo stesso modo, ucraino e russo la pronunciano in modo diverso. In generale l'ucraino suona più «pieno» e vicino alla scrittura, il russo più ridotto nelle sillabe atone.</p>" +

    "<p><b>1. La г è [ɦ], non [g].</b> È il tratto che un russo nota per primo. L'ucraino гора` (montagna) si pronuncia con una h sonora, quasi «hora»; il russo <i lang='ru'>гора</i> con una g dura. Lo stesso in голова` (testa), доро`га (strada), сніг (neve). Se la [g] serve davvero, l'ucraino ha la lettera ґ.</p>" +

    "<p><b>2. La о non si riduce.</b> In russo la о atona diventa una specie di a o di vocale indistinta (il fenomeno si chiama «akan'e»): <i lang='ru'>молоко</i> suona circa «malakò», <i lang='ru'>хорошо</i> circa «haraśò». In ucraino ogni о resta una o chiara: молоко` si legge «molokò», come si scrive. Lo stesso vale per la а. In ucraino le sole vocali atone che si avvicinano tra loro sono е e и: сестра` può suonare quasi «sestrà» o «sistrà».</p>" +

    "<p><b>3. La в a fine sillaba diventa [w].</b> In ucraino, alla fine di una parola o prima di una consonante, la в si pronuncia come una u breve, simile alla w inglese: Ки`їв suona «Kyjiu», вовк (lupo) «vouk», любо`в (amore) «liubóu», був (era) «buu». In russo la в in quella posizione diventa [f]: <i lang='ru'>Киев</i> suona «Kìjef», <i lang='ru'>любовь</i> «liubòf'».</p>" +

    "<p><b>4. Le consonanti sonore finali restano sonore.</b> In russo b, d, g, z, ž a fine parola si «assordano»: <i lang='ru'>дуб</i> (quercia) suona «dup», <i lang='ru'>хлеб</i> (pane) «hlep», <i lang='ru'>снег</i> (neve) «sn'ek». In ucraino si pronunciano come sono scritte: дуб «dub», хліб «hlib», сніг «snih». Eccezione da ricordare: la г prima di к e т diventa [x], come in ле`гко «lèhko» (facile) e ні`гті «nìhti» (unghie).</p>" +

    "<p><b>5. L'alternanza о / е → і.</b> Molte parole ucraine hanno і nella sillaba chiusa (che finisce per consonante) e о oppure е quando la sillaba si apre nelle altre forme. Il russo conserva quasi sempre о / е:</p>" +
    "<table>" +
    "<tr><th>Ucraino</th><th>Russo</th><th>Italiano</th></tr>" +
    "<tr><td>кінь – коня`</td><td><i lang='ru'>конь – коня</i></td><td>cavallo – del cavallo</td></tr>" +
    "<tr><td>ніч – но`чі</td><td><i lang='ru'>ночь – ночи</i></td><td>notte – della notte</td></tr>" +
    "<tr><td>стіл – стола`</td><td><i lang='ru'>стол – стола</i></td><td>tavolo – del tavolo</td></tr>" +
    "<tr><td>піч – пе`чі</td><td><i lang='ru'>печь – печи</i></td><td>stufa – della stufa</td></tr>" +
    "<tr><td>Ки`їв – Ки`єва</td><td><i lang='ru'>Киев – Киева</i></td><td>Kyiv – di Kyiv</td></tr>" +
    "</table>" +
    "<p>Una seconda serie: dove il russo ha е derivata dall'antica lettera «jat'», l'ucraino ha і in tutte le forme: хліб / <i lang='ru'>хлеб</i>, ліс / <i lang='ru'>лес</i> (bosco), сніг / <i lang='ru'>снег</i>, ді`ти / <i lang='ru'>дети</i>, бі`лий / <i lang='ru'>белый</i> (bianco), мі`сто / <i lang='ru'>место</i> (ma attenzione: significano cose diverse, vedi i falsi amici).</p>" +

    "<p><b>6. Altre differenze minori.</b> La ч ucraina è dura (come in «ciao», ma più scura), quella russa è sempre molle. Le labiali ucraine (б, п, в, м, ф) non sono mai molli: per questo l'ucraino scrive м'я`со con l'apostrofo, dove il russo scrive <i lang='ru'>мясо</i> con la consonante ammorbidita. Infine, l'ucraino preferisce alternare suoni per evitare incontri difficili di vocali e consonanti (lo vedrai con у / в e і / й nella grammatica).</p>"
},

/* ================= 4. GRAMMATICA ================= */
{
  id: "grammatica",
  title: "Grammatica: le differenze che contano",
  html:
    "<p>La struttura è simile, ma molti dettagli cambiano. Ecco le differenze più frequenti nel parlato quotidiano.</p>" +

    "<p><b>1. Il vocativo è vivo.</b> In ucraino, quando ti rivolgi a qualcuno, il nome cambia forma: Оле`на → Оле`но!, Андрі`й → Андрі`ю!, Тара`с → Тара`се!, ма`ма → ма`мо!, друг → дру`же!, пан → па`не! (па`не Андрі`ю). Non usarlo suona scorretto o freddo. Il russo moderno ha perso il vocativo (resta in forme fisse come <i lang='ru'>Боже</i> e in quelle familiari troncate come <i lang='ru'>мам!</i>): si dice <i lang='ru'>Елена!</i>, <i lang='ru'>мама!</i>.</p>" +

    "<p><b>2. Il futuro sintetico.</b> Il futuro imperfettivo ucraino ha due forme equivalenti: бу`ду роби`ти (farò, come il russo <i lang='ru'>буду делать</i>) e una forma in una sola parola, роби`тиму, роби`тимеш, чита`тиму. Il russo ha solo la forma con <i lang='ru'>буду</i>.</p>" +

    "<p><b>3. L'infinito in -ти.</b> Dove il russo ha l'infinito in <i lang='ru'>-ть</i>, l'ucraino ha -ти: чита`ти / <i lang='ru'>читать</i>, писа`ти / <i lang='ru'>писать</i>, жи`ти / <i lang='ru'>жить</i>.</p>" +

    "<p><b>4. Il passato maschile in -в.</b> Il russo forma il passato con <i lang='ru'>-л</i>, l'ucraino al maschile con -в (pronunciato [w]): він чита`в / <i lang='ru'>он читал</i>, він був / <i lang='ru'>он был</i>. Al femminile e al plurale le due lingue coincidono: вона` чита`ла / <i lang='ru'>она читала</i>.</p>" +

    "<p><b>5. Il presente.</b> La terza persona singolare ucraina non ha la -т finale del russo: він чита`є / <i lang='ru'>он читает</i>, вона` ро`бить / <i lang='ru'>она делает</i>. Per il «facciamo!» esortativo l'ucraino ha una forma propria: ході`мо! (andiamo!), почина`ймо! (cominciamo!), dove il russo dice <i lang='ru'>пойдём!, давайте начнём!</i>.</p>" +

    "<p><b>6. Il comparativo.</b> «Più grande di me» in ucraino si dice ста`рший, ніж я oppure ста`рший за ме`не (за + accusativo). Il russo usa <i lang='ru'>старше, чем я</i> oppure il genitivo semplice <i lang='ru'>старше меня</i>, costruzione che in ucraino non si usa.</p>" +

    "<p><b>7. «Avere»: у ме`не є e ма`ти.</b> Entrambe le lingue dicono «presso di me c'è»: у ме`не є брат / <i lang='ru'>у меня есть брат</i>. Ma l'ucraino usa moltissimo anche il verbo ма`ти (avere), come l'italiano: я ма`ю сестру` (ho una sorella), ма`ю час (ho tempo), ти ма`єш ра`цію (hai ragione). In russo il corrispondente <i lang='ru'>иметь</i> è libresco e quasi mai usato per le cose di tutti i giorni. In ucraino ма`ти significa anche «dovere»: я ма`ю йти = devo andare (russo <i lang='ru'>я должен идти</i>).</p>" +

    "<p><b>8. Preposizioni e casi.</b></p>" +
    "<ul>" +
    "<li><b>з / із / зі</b> copre sia il russo <i lang='ru'>с</i> (con) sia <i lang='ru'>из</i> (da): з дру`гом (con un amico) / <i lang='ru'>с другом</i>; з Ки`єва (da Kyiv) / <i lang='ru'>из Киева</i>. La forma cambia per suonare meglio: із сестро`ю, зі мно`ю.</li>" +
    "<li><b>у / в</b> si alternano per eufonia, a seconda dei suoni vicini: він був у Ки`єві, вона` була` в Ки`єві (dopo vocale в, dopo consonante у). Allo stesso modo і / й: брат і сестра`, ма`ма й та`то. Il russo ha solo <i lang='ru'>в</i> e <i lang='ru'>и</i>.</li>" +
    "<li><b>Le lingue «in» ucraino</b> si esprimono spesso con lo strumentale: розмовля`ти украї`нською (parlare ucraino), anche по-украї`нськи; il russo usa quasi solo <i lang='ru'>говорить по-украински</i>.</li>" +
    "<li><b>L'ora</b>: о п'я`тій годи`ні (alle cinque) / <i lang='ru'>в пять часов</i>; Котра` годи`на? (che ore sono?) / <i lang='ru'>Который час?</i></li>" +
    "<li><b>Reggenze diverse</b>: дя`кую вам (dativo: «grazie a voi») / russo <i lang='ru'>благодарю вас</i> (accusativo); хворі`ти на грип (avere l'influenza) / <i lang='ru'>болеть гриппом</i>; смія`тися з ко`гось (ridere di qualcuno) / <i lang='ru'>смеяться над кем-то</i>.</li>" +
    "</ul>" +

    "<p><b>9. Desinenze diverse.</b> Dativo maschile: бра`тові (al fratello) / <i lang='ru'>брату</i>; strumentale femminile: з ма`мою / <i lang='ru'>с мамой</i>. Le forme brevi degli aggettivi, comuni in russo (<i lang='ru'>он болен, я рад</i>), in ucraino sono rare: він хво`рий, я ра`дий.</p>" +

    "<p><b>10. Il genere di alcune parole cambia.</b> біль (dolore) è maschile in ucraino (си`льний біль) e femminile in russo (<i lang='ru'>сильная боль</i>).</p>" +

    "<p><b>11. Il riflessivo -ся.</b> In ucraino -ся resta -ся anche dopo vocale (вона` вчи`лася), mentre il russo in quella posizione usa <i lang='ru'>-сь</i> (<i lang='ru'>она училась</i>); nel parlato ucraino -сь compare solo come variante colloquiale. In alcune espressioni fisse, di origine occidentale e popolare, -ся si stacca dal verbo e lo precede: Як ся ма`єш? (come stai?).</p>" +

    "<p><b>12. I numerali.</b></p>" +
    "<table>" +
    "<tr><th>Ucraino</th><th>Russo</th><th>Italiano</th></tr>" +
    "<tr><td>оди`н, два, три</td><td><i lang='ru'>один, два, три</i></td><td>uno, due, tre</td></tr>" +
    "<tr><td>чоти`ри</td><td><i lang='ru'>четыре</i></td><td>quattro</td></tr>" +
    "<tr><td>п'ять, шість, сім</td><td><i lang='ru'>пять, шесть, семь</i></td><td>cinque, sei, sette</td></tr>" +
    "<tr><td>ві`сім, де`в'ять, де`сять</td><td><i lang='ru'>восемь, девять, десять</i></td><td>otto, nove, dieci</td></tr>" +
    "<tr><td>со`рок, дев'яно`сто, сто</td><td><i lang='ru'>сорок, девяносто, сто</i></td><td>quaranta, novanta, cento</td></tr>" +
    "<tr><td>ти`сяча</td><td><i lang='ru'>тысяча</i></td><td>mille</td></tr>" +
    "<tr><td>пе`рший, дру`гий</td><td><i lang='ru'>первый, второй</i></td><td>primo, secondo</td></tr>" +
    "</table>" +
    "<p>Dopo 2, 3, 4 l'ucraino usa il nominativo plurale: два студе`нти (due studenti); il russo usa il genitivo singolare: <i lang='ru'>два студента</i>. Da 5 in su le due lingue coincidono nel genitivo plurale: п'ять студе`нтів / <i lang='ru'>пять студентов</i>. Attenzione a дру`гий: in ucraino significa «secondo», mentre il russo <i lang='ru'>другой</i> significa «altro» (in ucraino і`нший).</p>"
},

/* ================= 5. LESSICO ================= */
{
  id: "lessico",
  title: "Lessico: parole quotidiane completamente diverse",
  html:
    "<p>Queste parole di uso quotidiano non hanno nulla in comune tra le due lingue. Molte parole ucraine dell'elenco si ritrovano invece, simili, in polacco o in bielorusso.</p>" +
    "<table>" +
    "<tr><th>Ucraino</th><th>Russo</th><th>Italiano</th></tr>" +
    "<tr><td>дя`кую</td><td><i lang='ru'>спасибо</i></td><td>grazie</td></tr>" +
    "<tr><td>так</td><td><i lang='ru'>да</i></td><td>sì</td></tr>" +
    "<tr><td>будь ла`ска</td><td><i lang='ru'>пожалуйста</i></td><td>per favore, prego</td></tr>" +
    "<tr><td>ви`бачте</td><td><i lang='ru'>извините</i></td><td>mi scusi</td></tr>" +
    "<tr><td>до поба`чення</td><td><i lang='ru'>до свидания</i></td><td>arrivederci</td></tr>" +
    "<tr><td>зві`сно</td><td><i lang='ru'>конечно</i></td><td>certo</td></tr>" +
    "<tr><td>мабу`ть</td><td><i lang='ru'>наверное</i></td><td>probabilmente</td></tr>" +
    "<tr><td>ду`же</td><td><i lang='ru'>очень</i></td><td>molto</td></tr>" +
    "<tr><td>тро`хи</td><td><i lang='ru'>немного</i></td><td>un po'</td></tr>" +
    "<tr><td>ча`сом</td><td><i lang='ru'>иногда</i></td><td>a volte</td></tr>" +
    "<tr><td>завжди`</td><td><i lang='ru'>всегда</i></td><td>sempre</td></tr>" +
    "<tr><td>ніко`ли</td><td><i lang='ru'>никогда</i></td><td>mai</td></tr>" +
    "<tr><td>за`раз</td><td><i lang='ru'>сейчас</i></td><td>adesso</td></tr>" +
    "<tr><td>ра`зом</td><td><i lang='ru'>вместе</i></td><td>insieme</td></tr>" +
    "<tr><td>ра`птом</td><td><i lang='ru'>вдруг</i></td><td>all'improvviso</td></tr>" +
    "<tr><td>наре`шті</td><td><i lang='ru'>наконец</i></td><td>finalmente</td></tr>" +
    "<tr><td>ма`йже</td><td><i lang='ru'>почти</i></td><td>quasi</td></tr>" +
    "<tr><td>наві`ть</td><td><i lang='ru'>даже</i></td><td>perfino</td></tr>" +
    "<tr><td>спра`вді</td><td><i lang='ru'>действительно</i></td><td>davvero</td></tr>" +
    "<tr><td>споча`тку</td><td><i lang='ru'>сначала</i></td><td>all'inizio, prima</td></tr>" +
    "<tr><td>якщо`</td><td><i lang='ru'>если</i></td><td>se</td></tr>" +
    "<tr><td>чому`</td><td><i lang='ru'>почему</i></td><td>perché</td></tr>" +
    "<tr><td>зві`дки</td><td><i lang='ru'>откуда</i></td><td>da dove</td></tr>" +
    "<tr><td>тре`ба</td><td><i lang='ru'>нужно, надо</i></td><td>bisogna</td></tr>" +
    "<tr><td>люди`на</td><td><i lang='ru'>человек</i></td><td>persona</td></tr>" +
    "<tr><td>дити`на</td><td><i lang='ru'>ребёнок</i></td><td>bambino</td></tr>" +
    "<tr><td>ба`тько</td><td><i lang='ru'>отец</i></td><td>padre</td></tr>" +
    "<tr><td>батьки`</td><td><i lang='ru'>родители</i></td><td>genitori</td></tr>" +
    "<tr><td>ро`дичі</td><td><i lang='ru'>родственники</i></td><td>parenti</td></tr>" +
    "<tr><td>дружи`на</td><td><i lang='ru'>жена</i></td><td>moglie</td></tr>" +
    "<tr><td>ді`вчина</td><td><i lang='ru'>девушка</i></td><td>ragazza</td></tr>" +
    "<tr><td>хло`пець</td><td><i lang='ru'>парень</i></td><td>ragazzo</td></tr>" +
    "<tr><td>ти`ждень</td><td><i lang='ru'>неделя</i></td><td>settimana</td></tr>" +
    "<tr><td>неді`ля</td><td><i lang='ru'>воскресенье</i></td><td>domenica</td></tr>" +
    "<tr><td>годи`на</td><td><i lang='ru'>час</i></td><td>ora</td></tr>" +
    "<tr><td>хвили`на</td><td><i lang='ru'>минута</i></td><td>minuto</td></tr>" +
    "<tr><td>доба`</td><td><i lang='ru'>сутки</i></td><td>giorno intero (24 ore)</td></tr>" +
    "<tr><td>ра`нок</td><td><i lang='ru'>утро</i></td><td>mattina</td></tr>" +
    "<tr><td>столі`ття</td><td><i lang='ru'>век</i></td><td>secolo</td></tr>" +
    "<tr><td>сі`чень</td><td><i lang='ru'>январь</i></td><td>gennaio</td></tr>" +
    "<tr><td>лю`тий</td><td><i lang='ru'>февраль</i></td><td>febbraio</td></tr>" +
    "<tr><td>бе`резень</td><td><i lang='ru'>март</i></td><td>marzo</td></tr>" +
    "<tr><td>кві`тень</td><td><i lang='ru'>апрель</i></td><td>aprile</td></tr>" +
    "<tr><td>тра`вень</td><td><i lang='ru'>май</i></td><td>maggio</td></tr>" +
    "<tr><td>че`рвень</td><td><i lang='ru'>июнь</i></td><td>giugno</td></tr>" +
    "<tr><td>ли`пень</td><td><i lang='ru'>июль</i></td><td>luglio</td></tr>" +
    "<tr><td>се`рпень</td><td><i lang='ru'>август</i></td><td>agosto</td></tr>" +
    "<tr><td>ве`ресень</td><td><i lang='ru'>сентябрь</i></td><td>settembre</td></tr>" +
    "<tr><td>жо`втень</td><td><i lang='ru'>октябрь</i></td><td>ottobre</td></tr>" +
    "<tr><td>листопа`д</td><td><i lang='ru'>ноябрь</i></td><td>novembre</td></tr>" +
    "<tr><td>гру`день</td><td><i lang='ru'>декабрь</i></td><td>dicembre</td></tr>" +
    "<tr><td>буди`нок</td><td><i lang='ru'>здание, дом</i></td><td>edificio, casa</td></tr>" +
    "<tr><td>по`верх</td><td><i lang='ru'>этаж</i></td><td>piano (di un edificio)</td></tr>" +
    "<tr><td>схо`ди</td><td><i lang='ru'>лестница</i></td><td>scale</td></tr>" +
    "<tr><td>лі`жко</td><td><i lang='ru'>кровать</i></td><td>letto</td></tr>" +
    "<tr><td>ко`вдра</td><td><i lang='ru'>одеяло</i></td><td>coperta</td></tr>" +
    "<tr><td>стіле`ць</td><td><i lang='ru'>стул</i></td><td>sedia</td></tr>" +
    "<tr><td>ки`лим</td><td><i lang='ru'>ковёр</i></td><td>tappeto</td></tr>" +
    "<tr><td>рушни`к</td><td><i lang='ru'>полотенце</i></td><td>asciugamano</td></tr>" +
    "<tr><td>годи`нник</td><td><i lang='ru'>часы</i></td><td>orologio</td></tr>" +
    "<tr><td>парасо`лька</td><td><i lang='ru'>зонтик</i></td><td>ombrello</td></tr>" +
    "<tr><td>валі`за</td><td><i lang='ru'>чемодан</i></td><td>valigia</td></tr>" +
    "<tr><td>світли`на</td><td><i lang='ru'>фотография</i></td><td>fotografia (anche фо`то in entrambe)</td></tr>" +
    "<tr><td>мі`сто</td><td><i lang='ru'>город</i></td><td>città</td></tr>" +
    "<tr><td>кра`мниця</td><td><i lang='ru'>магазин</i></td><td>negozio (anche магази`н in ucraino)</td></tr>" +
    "<tr><td>ліка`рня</td><td><i lang='ru'>больница</i></td><td>ospedale</td></tr>" +
    "<tr><td>лі`кар</td><td><i lang='ru'>врач</i></td><td>medico</td></tr>" +
    "<tr><td>лі`ки</td><td><i lang='ru'>лекарство</i></td><td>medicine</td></tr>" +
    "<tr><td>по`тяг</td><td><i lang='ru'>поезд</i></td><td>treno</td></tr>" +
    "<tr><td>квито`к</td><td><i lang='ru'>билет</i></td><td>biglietto</td></tr>" +
    "<tr><td>зупи`нка</td><td><i lang='ru'>остановка</i></td><td>fermata</td></tr>" +
    "<tr><td>ро`зклад</td><td><i lang='ru'>расписание</i></td><td>orario</td></tr>" +
    "<tr><td>черга`</td><td><i lang='ru'>очередь</i></td><td>fila, coda</td></tr>" +
    "<tr><td>гро`ші</td><td><i lang='ru'>деньги</i></td><td>soldi</td></tr>" +
    "<tr><td>ї`жа</td><td><i lang='ru'>еда</i></td><td>cibo</td></tr>" +
    "<tr><td>сніда`нок</td><td><i lang='ru'>завтрак</i></td><td>colazione</td></tr>" +
    "<tr><td>вече`ря</td><td><i lang='ru'>ужин</i></td><td>cena</td></tr>" +
    "<tr><td>ка`ва</td><td><i lang='ru'>кофе</i></td><td>caffè</td></tr>" +
    "<tr><td>цу`кор</td><td><i lang='ru'>сахар</i></td><td>zucchero</td></tr>" +
    "<tr><td>цибу`ля</td><td><i lang='ru'>лук</i></td><td>cipolla</td></tr>" +
    "<tr><td>буря`к</td><td><i lang='ru'>свёкла</i></td><td>barbabietola</td></tr>" +
    "<tr><td>полуни`ця</td><td><i lang='ru'>клубника</i></td><td>fragola</td></tr>" +
    "<tr><td>каву`н</td><td><i lang='ru'>арбуз</i></td><td>anguria</td></tr>" +
    "<tr><td>ціка`вий</td><td><i lang='ru'>интересный</i></td><td>interessante</td></tr>" +
    "<tr><td>га`рний</td><td><i lang='ru'>красивый</i></td><td>bello</td></tr>" +
    "<tr><td>смачни`й</td><td><i lang='ru'>вкусный</i></td><td>buono, saporito</td></tr>" +
    "<tr><td>вели`кий</td><td><i lang='ru'>большой</i></td><td>grande</td></tr>" +
    "<tr><td>черво`ний</td><td><i lang='ru'>красный</i></td><td>rosso</td></tr>" +
    "<tr><td>блаки`тний</td><td><i lang='ru'>голубой</i></td><td>azzurro</td></tr>" +
    "<tr><td>помара`нчевий</td><td><i lang='ru'>оранжевый</i></td><td>arancione</td></tr>" +
    "<tr><td>сумни`й</td><td><i lang='ru'>грустный</i></td><td>triste</td></tr>" +
    "<tr><td>розу`мний</td><td><i lang='ru'>умный</i></td><td>intelligente</td></tr>" +
    "<tr><td>насту`пний</td><td><i lang='ru'>следующий</i></td><td>prossimo, successivo</td></tr>" +
    "<tr><td>оста`нній</td><td><i lang='ru'>последний</i></td><td>ultimo</td></tr>" +
    "<tr><td>мину`лий</td><td><i lang='ru'>прошлый</i></td><td>scorso, passato</td></tr>" +
    "<tr><td>ба`чити</td><td><i lang='ru'>видеть</i></td><td>vedere</td></tr>" +
    "<tr><td>диви`тися</td><td><i lang='ru'>смотреть</i></td><td>guardare</td></tr>" +
    "<tr><td>роби`ти</td><td><i lang='ru'>делать</i></td><td>fare</td></tr>" +
    "<tr><td>розумі`ти</td><td><i lang='ru'>понимать</i></td><td>capire</td></tr>" +
    "<tr><td>шука`ти</td><td><i lang='ru'>искать</i></td><td>cercare</td></tr>" +
    "<tr><td>пита`ти</td><td><i lang='ru'>спрашивать</i></td><td>chiedere, domandare</td></tr>" +
    "<tr><td>каза`ти</td><td><i lang='ru'>говорить, сказать</i></td><td>dire</td></tr>" +
    "<tr><td>чека`ти</td><td><i lang='ru'>ждать</i></td><td>aspettare</td></tr>" +
    "<tr><td>коха`ти</td><td><i lang='ru'>любить</i></td><td>amare (d'amore)</td></tr>" +
    "<tr><td>подо`батися</td><td><i lang='ru'>нравиться</i></td><td>piacere</td></tr>" +
    "<tr><td>працюва`ти</td><td><i lang='ru'>работать</i></td><td>lavorare</td></tr>" +
    "<tr><td>відпочива`ти</td><td><i lang='ru'>отдыхать</i></td><td>riposarsi</td></tr>" +
    "<tr><td>відчиня`ти</td><td><i lang='ru'>открывать</i></td><td>aprire</td></tr>" +
    "<tr><td>зачиня`ти</td><td><i lang='ru'>закрывать</i></td><td>chiudere</td></tr>" +
    "<tr><td>сподіва`тися</td><td><i lang='ru'>надеяться</i></td><td>sperare</td></tr>" +
    "<tr><td>намага`тися</td><td><i lang='ru'>стараться</i></td><td>cercare di, sforzarsi</td></tr>" +
    "<tr><td>посміха`тися</td><td><i lang='ru'>улыбаться</i></td><td>sorridere</td></tr>" +
    "<tr><td>пам'ята`ти</td><td><i lang='ru'>помнить</i></td><td>ricordare</td></tr>" +
    "<tr><td>коштува`ти</td><td><i lang='ru'>стоить</i></td><td>costare</td></tr>" +
    "<tr><td>пра`ти</td><td><i lang='ru'>стирать</i></td><td>lavare (il bucato)</td></tr>" +
    "<tr><td>чу`ти</td><td><i lang='ru'>слышать</i></td><td>sentire (con l'udito)</td></tr>" +
    "<tr><td>мо`ва</td><td><i lang='ru'>язык</i></td><td>lingua (idioma)</td></tr>" +
    "<tr><td>пита`ння</td><td><i lang='ru'>вопрос</i></td><td>domanda, questione</td></tr>" +
    "<tr><td>ре`чення</td><td><i lang='ru'>предложение</i></td><td>frase</td></tr>" +
    "<tr><td>пере`клад</td><td><i lang='ru'>перевод</i></td><td>traduzione</td></tr>" +
    "<tr><td>і`спит</td><td><i lang='ru'>экзамен</i></td><td>esame</td></tr>" +
    "<tr><td>поми`лка</td><td><i lang='ru'>ошибка</i></td><td>errore</td></tr>" +
    "<tr><td>мета`</td><td><i lang='ru'>цель</i></td><td>scopo, obiettivo</td></tr>" +
    "<tr><td>ду`мка</td><td><i lang='ru'>мысль, мнение</i></td><td>pensiero, opinione</td></tr>" +
    "<tr><td>краї`на</td><td><i lang='ru'>страна</i></td><td>paese, nazione</td></tr>" +
    "<tr><td>уря`д</td><td><i lang='ru'>правительство</i></td><td>governo</td></tr>" +
    "<tr><td>пра`пор</td><td><i lang='ru'>флаг</i></td><td>bandiera</td></tr>" +
    "<tr><td>вірш</td><td><i lang='ru'>стихотворение</i></td><td>poesia</td></tr>" +
    "<tr><td>виста`ва</td><td><i lang='ru'>спектакль</i></td><td>spettacolo teatrale</td></tr>" +
    "<tr><td>весі`лля</td><td><i lang='ru'>свадьба</i></td><td>matrimonio (la festa)</td></tr>" +
    "<tr><td>свя`то</td><td><i lang='ru'>праздник</i></td><td>festa, festività</td></tr>" +
    "<tr><td>пові`тря</td><td><i lang='ru'>воздух</i></td><td>aria</td></tr>" +
    "<tr><td>хма`ра</td><td><i lang='ru'>туча, облако</i></td><td>nuvola</td></tr>" +
    "<tr><td>кві`тка</td><td><i lang='ru'>цветок</i></td><td>fiore</td></tr>" +
    "<tr><td>мете`лик</td><td><i lang='ru'>бабочка</i></td><td>farfalla</td></tr>" +
    "<tr><td>пі`вніч</td><td><i lang='ru'>север</i></td><td>nord</td></tr>" +
    "<tr><td>пі`вдень</td><td><i lang='ru'>юг</i></td><td>sud</td></tr>" +
    "<tr><td>повідо`млення</td><td><i lang='ru'>сообщение</i></td><td>messaggio</td></tr>" +
    "<tr><td>обли`ччя</td><td><i lang='ru'>лицо</i></td><td>viso, volto</td></tr>" +
    "<tr><td>взуття`</td><td><i lang='ru'>обувь</i></td><td>calzature, scarpe</td></tr>" +
    "</table>" +
    "<p>Nota sui mesi: i nomi ucraini vengono dalla natura (сі`чень dal taglio della legna, кві`тень dai fiori, ли`пень dal tiglio, листопа`д dalla caduta delle foglie), quelli russi dal latino, come in italiano.</p>"
},

/* ================= 6. FALSI AMICI ================= */
{
  id: "falsi-amici",
  title: "Falsi amici tra ucraino e russo",
  html:
    "<p>Parole uguali o quasi uguali che significano cose diverse. Sono la causa più comune di equivoci quando chi conosce il russo prova a capire l'ucraino, e viceversa.</p>" +
    "<table>" +
    "<tr><th>Ucraino</th><th>Significa</th><th>Russo</th><th>Significa</th></tr>" +
    "<tr><td>неді`ля</td><td>domenica</td><td><i lang='ru'>неделя</i></td><td>settimana (in ucraino ти`ждень)</td></tr>" +
    "<tr><td>час</td><td>tempo</td><td><i lang='ru'>час</i></td><td>ora (in ucraino годи`на); per «tempo» il russo dice <i lang='ru'>время</i></td></tr>" +
    "<tr><td>роди`на</td><td>famiglia</td><td><i lang='ru'>родина</i></td><td>patria (in ucraino батьківщи`на)</td></tr>" +
    "<tr><td>лист</td><td>lettera (la corrispondenza); anche foglia</td><td><i lang='ru'>лист</i></td><td>foglia, foglio (la lettera è <i lang='ru'>письмо</i>)</td></tr>" +
    "<tr><td>мі`сто</td><td>città</td><td><i lang='ru'>место</i></td><td>posto, luogo (in ucraino мі`сце)</td></tr>" +
    "<tr><td>горо`д</td><td>orto</td><td><i lang='ru'>город</i></td><td>città</td></tr>" +
    "<tr><td>чолові`к</td><td>uomo; marito</td><td><i lang='ru'>человек</i></td><td>persona (in ucraino люди`на)</td></tr>" +
    "<tr><td>дружи`на</td><td>moglie</td><td><i lang='ru'>дружина</i></td><td>drappello armato, milizia (storico)</td></tr>" +
    "<tr><td>дру`гий</td><td>secondo (numerale)</td><td><i lang='ru'>другой</i></td><td>altro (in ucraino і`нший)</td></tr>" +
    "<tr><td>запам'ята`ти</td><td>memorizzare, ricordarsi</td><td><i lang='ru'>запамятовать</i></td><td>dimenticare (libresco)</td></tr>" +
    "<tr><td>вро`дливий</td><td>bello, di bell'aspetto</td><td><i lang='ru'>уродливый</i></td><td>brutto, deforme</td></tr>" +
    "<tr><td>по`верх</td><td>piano (di un edificio)</td><td><i lang='ru'>поверх</i></td><td>sopra, al di sopra</td></tr>" +
    "<tr><td>пита`ти</td><td>chiedere, domandare</td><td><i lang='ru'>питать</i></td><td>nutrire</td></tr>" +
    "<tr><td>ме`шкати</td><td>abitare, risiedere</td><td><i lang='ru'>мешкать</i></td><td>indugiare, tardare</td></tr>" +
    "<tr><td>диви`тися</td><td>guardare</td><td><i lang='ru'>дивиться</i></td><td>meravigliarsi (antiquato)</td></tr>" +
    "<tr><td>ди`вний</td><td>strano</td><td><i lang='ru'>дивный</i></td><td>meraviglioso (poetico)</td></tr>" +
    "<tr><td>на`глий</td><td>improvviso</td><td><i lang='ru'>наглый</i></td><td>sfacciato, arrogante</td></tr>" +
    "<tr><td>шар</td><td>strato</td><td><i lang='ru'>шар</i></td><td>sfera, palla (in ucraino ку`ля)</td></tr>" +
    "<tr><td>стать</td><td>sesso (maschile o femminile)</td><td><i lang='ru'>стать</i></td><td>diventare; anche corporatura</td></tr>" +
    "<tr><td>сва`ритися</td><td>litigare</td><td><i lang='ru'>свариться</i></td><td>cuocersi, essere bollito</td></tr>" +
    "<tr><td>світ</td><td>mondo</td><td><i lang='ru'>свет</i></td><td>luce (anche «mondo»); la luce in ucraino è сві`тло</td></tr>" +
    "<tr><td>кра`сний</td><td>bello (letterario)</td><td><i lang='ru'>красный</i></td><td>rosso (in ucraino черво`ний)</td></tr>" +
    "<tr><td>гарбу`з</td><td>zucca</td><td><i lang='ru'>арбуз</i></td><td>anguria (in ucraino каву`н)</td></tr>" +
    "<tr><td>горі`лка</td><td>vodka</td><td><i lang='ru'>горелка</i></td><td>bruciatore, fornello</td></tr>" +
    "<tr><td>прі`звище</td><td>cognome</td><td><i lang='ru'>прозвище</i></td><td>soprannome (il cognome è <i lang='ru'>фамилия</i>)</td></tr>" +
    "<tr><td>по`тяг</td><td>treno; anche attrazione</td><td><i lang='ru'>потяг</i></td><td>solo attrazione, inclinazione</td></tr>" +
    "<tr><td>лю`тий</td><td>febbraio; anche feroce</td><td><i lang='ru'>лютый</i></td><td>solo feroce, rigido (inverno)</td></tr>" +
    "<tr><td>листопа`д</td><td>novembre</td><td><i lang='ru'>листопад</i></td><td>caduta delle foglie</td></tr>" +
    "<tr><td>ба`ня</td><td>cupola (di chiesa)</td><td><i lang='ru'>баня</i></td><td>bagno a vapore, sauna (in ucraino ла`зня)</td></tr>" +
    "<tr><td>пога`ний</td><td>cattivo, brutto (neutro, d'uso comune)</td><td><i lang='ru'>поганый</i></td><td>schifoso, immondo (molto più forte)</td></tr>" +
    "</table>" +
    "<p>Non tutte le somiglianze sono trappole: шука`ти e <i lang='ru'>искать</i> (cercare), ба`чити e <i lang='ru'>видеть</i> (vedere) sono semplicemente parole diverse, non falsi amici. E molte parole sono uguali per forma e significato: вода`, рука`, хліб, со`нце, che hanno solo una pronuncia diversa.</p>"
},

/* ================= 7. FRASI A CONFRONTO ================= */
{
  id: "frasi",
  title: "Frasi comuni a confronto",
  html:
    "<p>Le stesse frasi quotidiane nelle due lingue. Nota quante parole cambiano anche nelle frasi più semplici.</p>" +
    "<table>" +
    "<tr><th>Ucraino</th><th>Russo</th><th>Italiano</th></tr>" +
    "<tr><td>Дя`кую, ду`же до`бре.</td><td><i lang='ru'>Спасибо, очень хорошо.</i></td><td>Grazie, molto bene.</td></tr>" +
    "<tr><td>Як спра`ви?</td><td><i lang='ru'>Как дела?</i></td><td>Come va?</td></tr>" +
    "<tr><td>Як тебе` зва`ти?</td><td><i lang='ru'>Как тебя зовут?</i></td><td>Come ti chiami?</td></tr>" +
    "<tr><td>Мене` зва`ти Ма`рко.</td><td><i lang='ru'>Меня зовут Марко.</i></td><td>Mi chiamo Marco.</td></tr>" +
    "<tr><td>Я з Іта`лії.</td><td><i lang='ru'>Я из Италии.</i></td><td>Sono italiano (lett. vengo dall'Italia).</td></tr>" +
    "<tr><td>Я не розумі`ю.</td><td><i lang='ru'>Я не понимаю.</i></td><td>Non capisco.</td></tr>" +
    "<tr><td>Ви розмовля`єте італі`йською?</td><td><i lang='ru'>Вы говорите по-итальянски?</i></td><td>Parla italiano?</td></tr>" +
    "<tr><td>Я вивча`ю украї`нську мо`ву.</td><td><i lang='ru'>Я изучаю украинский язык.</i></td><td>Studio la lingua ucraina.</td></tr>" +
    "<tr><td>Пові`льніше, будь ла`ска.</td><td><i lang='ru'>Помедленнее, пожалуйста.</i></td><td>Più lentamente, per favore.</td></tr>" +
    "<tr><td>Що це означа`є?</td><td><i lang='ru'>Что это значит?</i></td><td>Che cosa significa?</td></tr>" +
    "<tr><td>Скі`льки це ко`штує?</td><td><i lang='ru'>Сколько это стоит?</i></td><td>Quanto costa?</td></tr>" +
    "<tr><td>Котра` годи`на?</td><td><i lang='ru'>Который час?</i></td><td>Che ore sono?</td></tr>" +
    "<tr><td>Де тут туале`т?</td><td><i lang='ru'>Где здесь туалет?</i></td><td>Dov'è il bagno?</td></tr>" +
    "<tr><td>Ви`бачте, де зупи`нка?</td><td><i lang='ru'>Извините, где остановка?</i></td><td>Mi scusi, dov'è la fermata?</td></tr>" +
    "<tr><td>Мені` подо`бається це мі`сто.</td><td><i lang='ru'>Мне нравится этот город.</i></td><td>Mi piace questa città.</td></tr>" +
    "<tr><td>У ме`не нема`є ча`су.</td><td><i lang='ru'>У меня нет времени.</i></td><td>Non ho tempo.</td></tr>" +
    "<tr><td>Що ти ро`биш?</td><td><i lang='ru'>Что ты делаешь?</i></td><td>Che cosa fai?</td></tr>" +
    "<tr><td>Що ста`лося?</td><td><i lang='ru'>Что случилось?</i></td><td>Che cosa è successo?</td></tr>" +
    "<tr><td>Мені` тре`ба йти.</td><td><i lang='ru'>Мне нужно идти.</i></td><td>Devo andare.</td></tr>" +
    "<tr><td>Я ще не зна`ю.</td><td><i lang='ru'>Я ещё не знаю.</i></td><td>Non lo so ancora.</td></tr>" +
    "<tr><td>Скі`льки тобі` ро`ків?</td><td><i lang='ru'>Сколько тебе лет?</i></td><td>Quanti anni hai?</td></tr>" +
    "<tr><td>Ду`же ра`дий тебе` ба`чити.</td><td><i lang='ru'>Очень рад тебя видеть.</i></td><td>Sono molto contento di vederti.</td></tr>" +
    "<tr><td>Ході`мо на ка`ву!</td><td><i lang='ru'>Пойдём выпьем кофе!</i></td><td>Andiamo a prendere un caffè!</td></tr>" +
    "<tr><td>Мені` здає`ться, що він ма`є ра`цію.</td><td><i lang='ru'>Мне кажется, что он прав.</i></td><td>Mi sembra che abbia ragione.</td></tr>" +
    "<tr><td>Зателефону`й мені` за`втра.</td><td><i lang='ru'>Позвони мне завтра.</i></td><td>Chiamami domani.</td></tr>" +
    "<tr><td>Ціка`во!</td><td><i lang='ru'>Интересно!</i></td><td>Interessante!</td></tr>" +
    "<tr><td>Смачно`го!</td><td><i lang='ru'>Приятного аппетита!</i></td><td>Buon appetito!</td></tr>" +
    "<tr><td>До поба`чення! До зу`стрічі!</td><td><i lang='ru'>До свидания! До встречи!</i></td><td>Arrivederci! A presto!</td></tr>" +
    "</table>"
},

/* ================= 8. SURŽYK ================= */
{
  id: "surzhyk",
  title: "Il suržyk",
  html:
    "<p><b>Che cos'è.</b> Су`ржик (suržyk) è il nome di una parlata mista ucraino-russa, molto diffusa soprattutto nell'Ucraina centrale, orientale e meridionale e nelle campagne. Il nome indica in origine una farina o un raccolto di cereali misti (frumento e segale): un miscuglio. In genere la pronuncia e buona parte della grammatica sono ucraine, mentre molte parole sono russe adattate; ma le proporzioni variano molto da persona a persona. Un fenomeno simile esiste in Bielorussia (la «trasjanka»).</p>" +

    "<p>Il suržyk è il risultato storico di secoli di bilinguismo imposto e dell'urbanizzazione sovietica: persone di lingua ucraina che si trasferivano in città russofone e adattavano il loro modo di parlare. Non è una lingua codificata e non ha norme. È spesso oggetto di ironia (molti personaggi comici lo usano), ma è la lingua quotidiana di milioni di persone: riconoscilo, non deriderlo e non imitarlo.</p>" +

    "<p><b>Come riconoscerlo.</b> Parole russe con pronuncia e desinenze ucraine, al posto della parola ucraina corretta:</p>" +
    "<table>" +
    "<tr><th>Suržyk</th><th>Ucraino corretto</th><th>Italiano</th></tr>" +
    "<tr><td><i>сього`дня</i></td><td>сього`дні</td><td>oggi</td></tr>" +
    "<tr><td><i>канє`шно</i></td><td>зві`сно, звича`йно</td><td>certo</td></tr>" +
    "<tr><td><i>щас</i></td><td>за`раз</td><td>adesso</td></tr>" +
    "<tr><td><i>на`да</i></td><td>тре`ба</td><td>bisogna</td></tr>" +
    "<tr><td><i>ла`дно</i></td><td>гара`зд, до`бре</td><td>va bene</td></tr>" +
    "<tr><td><i>во`бщем</i></td><td>взагалі`</td><td>insomma, in generale</td></tr>" +
    "<tr><td><i>ті`па</i></td><td>ні`би, на`че</td><td>tipo, come se</td></tr>" +
    "<tr><td><i>чуть-чуть</i></td><td>тро`хи</td><td>un pochino</td></tr>" +
    "<tr><td><i>всьо</i></td><td>все</td><td>tutto</td></tr>" +
    "<tr><td><i>то`же</i></td><td>теж, та`кож</td><td>anche</td></tr>" +
    "<tr><td><i>кста`ті</i></td><td>до ре`чі</td><td>a proposito</td></tr>" +
    "<tr><td><i>пасі`ба</i></td><td>дя`кую</td><td>grazie</td></tr>" +
    "<tr><td><i>ка`жеться</i></td><td>здає`ться</td><td>sembra</td></tr>" +
    "<tr><td><i>я щита`ю</i></td><td>я вважа`ю</td><td>ritengo</td></tr>" +
    "<tr><td><i>отвіча`ти</i></td><td>відповіда`ти</td><td>rispondere</td></tr>" +
    "<tr><td><i>получа`ти</i></td><td>отри`мувати</td><td>ricevere</td></tr>" +
    "<tr><td><i>слі`дуючий</i></td><td>насту`пний</td><td>successivo</td></tr>" +
    "<tr><td><i>вибача`юсь</i></td><td>перепро`шую, ви`бачте</td><td>chiedo scusa</td></tr>" +
    "</table>" +

    "<p><b>Calchi e costruzioni russe.</b> Oltre alle parole singole, il suržyk (e anche l'ucraino trascurato di chi non è suržykofono) contiene calchi dal russo: <i>прийма`ти у`часть</i> invece di бра`ти у`часть (partecipare), <i>на про`тязі</i> invece di про`тягом (durante), <i>Він явля`ється дире`ктором</i> invece di Він дире`ктор (è il direttore), e le forme russe dei pronomi (<i lang='ru'>он, она</i> invece di він, вона`).</p>" +

    "<p><b>Che cosa fare.</b> Impara solo le forme corrette; quando ne senti una del suržyk, cerca la corrispondente ucraina. I parlanti istruiti, i media e la scuola usano l'ucraino standard, ed è quello che ti permetterà di farti capire ovunque e di essere preso sul serio.</p>"
}

];
