/* Compendio di grammatica + frasario. Accento: ` dopo la vocale tonica (il motore lo converte). */
window.REF = window.REF || [];

/* ================= 1. PRONUNCIA ================= */
window.REF.push({
  id: "pronuncia",
  title: "Pronuncia e accento",
  html:
    "<p>L'ucraino si legge quasi come si scrive: una lettera, un suono. Le vere difficoltà per un italiano sono tre: l'<b>accento</b>, la coppia <b>И / І</b> e le <b>consonanti molli</b>. La buona notizia: le doppie consonanti, che a molti stranieri costano fatica, per te sono naturali.</p>" +

    "<h3>L'accento è libero e mobile</h3>" +
    "<p><b>Libero</b>: può cadere su qualsiasi sillaba (ма`ма, вода`, пра`цюю). <b>Mobile</b>: può spostarsi tra le forme della stessa parola: рука` (mano) → ру`ку (accusativo) → ру`ки (mani). Non esiste una regola sicura: impara ogni parola insieme al suo accento. Nell'app è segnato con l'accento acuto; nei testi ucraini normali non è scritto.</p>" +
    "<p>L'accento può cambiare il significato:</p>" +
    "<div class='tw'><table><thead><tr><th>Parola</th><th>Significato</th><th>Parola</th><th>Significato</th></tr></thead><tbody>" +
    "<tr><td>за`мок</td><td>castello</td><td>замо`к</td><td>serratura</td></tr>" +
    "<tr><td>му`ка</td><td>tormento</td><td>мука`</td><td>farina</td></tr>" +
    "<tr><td>до`рога</td><td>cara (agg. f.)</td><td>доро`га</td><td>strada</td></tr>" +
    "<tr><td>о`рган</td><td>organo (del corpo, ente)</td><td>орга`н</td><td>organo (strumento)</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Le vocali: sei suoni, quasi nessuna riduzione</h3>" +
    "<div class='tw'><table><thead><tr><th>Lettera</th><th>Suono</th><th>Come in italiano</th><th>Esempio</th></tr></thead><tbody>" +
    "<tr><td>а</td><td>[a]</td><td>casa</td><td>ма`ма (mamma)</td></tr>" +
    "<tr><td>о</td><td>[o]</td><td>sempre o, anche atona</td><td>молоко` (latte): mo-lo-kó</td></tr>" +
    "<tr><td>у</td><td>[u]</td><td>luna</td><td>рука` (mano)</td></tr>" +
    "<tr><td>е</td><td>[ɛ]</td><td>e aperta di «bello»</td><td>день (giorno)</td></tr>" +
    "<tr><td>и</td><td>[ɪ]</td><td>tra i ed e, come l'inglese «sit»</td><td>ми (noi)</td></tr>" +
    "<tr><td>і</td><td>[i]</td><td>vino</td><td>ніс (naso)</td></tr>" +
    "</tbody></table></div>" +
    "<p>A differenza del russo, la <b>о</b> atona resta una o piena: молоко` si legge «mo-lo-kó», non «ma-la-kó». In sillaba atona е e и si avvicinano un po' (село` suona quasi «se(y)ló»), ma senza le forti riduzioni del russo.</p>" +

    "<h3>И oppure І?</h3>" +
    "<p>І è la i italiana. И è più aperta e arretrata, a metà tra i ed e. La differenza distingue parole:</p>" +
    "<div class='tw'><table><thead><tr><th>Con И</th><th>Significato</th><th>Con І</th><th>Significato</th></tr></thead><tbody>" +
    "<tr><td>кит</td><td>balena</td><td>кіт</td><td>gatto</td></tr>" +
    "<tr><td>бик</td><td>toro</td><td>бік</td><td>fianco, lato</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Г, Ґ e Х</h3>" +
    "<p><b>Г</b> è una «h» sonora, aspirata e con la voce, prodotta in gola: голова` (testa), гора` (montagna), га`рно (bene, bello). Non è mai la g di «gatto»! Quel suono si scrive <b>Ґ</b>, una lettera rara: ґа`нок (veranda d'ingresso), ґу`дзик (bottone), ґрунт (terreno). <b>Х</b> è la «ch» tedesca di «Bach», più forte e sorda: хліб (pane), ха`та (casa di campagna).</p>" +

    "<h3>В a fine sillaba suona come una u breve</h3>" +
    "<p>Prima di vocale В è una v normale (вода`). A fine parola e prima di consonante diventa una u breve, come la u di «uomo»: вовк (lupo) ≈ «vouk», був (era) ≈ «buu», пра`вда (verità) ≈ «práuda», Ки`їв ≈ «Kýjiu». Lo stesso vale per la preposizione в davanti a consonante: в мі`сті ≈ «u místi».</p>" +

    "<h3>Assimilazioni da conoscere</h3>" +
    "<ul>" +
    "<li><b>Niente desonorizzazione finale</b> (al contrario di russo e tedesco): дуб = «dub», хліб = «khlib», ніж (coltello) = «niž».</li>" +
    "<li><b>Г prima di consonante sorda</b> diventa х: ле`гко (facilmente) ≈ «lékhko», ні`гті (unghie) ≈ «níkhti».</li>" +
    "<li><b>Sorda prima di sonora</b> diventa sonora: боротьба` (lotta) ≈ «borod'bá», вокза`л (stazione) ≈ «vogzál».</li>" +
    "<li><b>-ться</b> si pronuncia come una «ts» molle e lunga + a: вчи`ться (studia) ≈ «učýc'c'a». <b>-шся</b> diventa «s's'a»: вчи`шся (studi) ≈ «učýs's'a».</li>" +
    "<li><b>Щ</b> vale sempre due suoni, «š» + «č»: що (che cosa) ≈ «ščo», борщ ≈ «boršč».</li>" +
    "<li><b>ДЖ</b> e <b>ДЗ</b> sono un solo suono: ходжу` (vado) ≈ «khodžú», dove dž è la g di «giorno», дзво`ник (campanello) ≈ «dzvónyk».</li>" +
    "</ul>" +

    "<h3>Consonanti molli e segno molle Ь</h3>" +
    "<p>Le consonanti д, т, з, с, ц, л, н (e дз) possono essere <b>molli</b>: la lingua si appoggia al palato, come in «gn» e «gli». Diventano molli davanti a і, я, ю, є e quando sono seguite da <b>ь</b>, che non ha suono proprio ma «ammorbidisce» la consonante prima.</p>" +
    "<div class='tw'><table><thead><tr><th>Dura</th><th>Molle</th><th>Aiuto per italiani</th></tr></thead><tbody>" +
    "<tr><td>лук (arco)</td><td>люк (botola)</td><td>ль somiglia a «gli», ma più leggero</td></tr>" +
    "<tr><td>сад (giardino)</td><td>сядь (siediti)</td><td>дь ≈ una d «schiacciata» sul palato</td></tr>" +
    "<tr><td>—</td><td>кінь (cavallo)</td><td>нь ≈ «gn» di «gnomo»: quasi «kign»</td></tr>" +
    "<tr><td>—</td><td>сіль (sale), день (giorno)</td><td>la consonante finale resta morbida</td></tr>" +
    "</tbody></table></div>" +
    "<p>Restano sempre <b>dure</b>: ж, ш, щ, ч (in ucraino ч è dura, non come in russo), le labiali б, п, в, м, ф e la р a fine parola (лі`кар, medico).</p>" +

    "<h3>L'apostrofo</h3>" +
    "<p>Dopo б, п, в, м, ф, р (e talvolta altre consonanti) l'apostrofo davanti a я, ю, є, ї dice: la consonante resta dura e si sente una «j» separata. м'я`со (carne) = «m-já-so», сім'я` (famiglia) = «sim-já», п'ять (cinque) = «p-jat'», комп'ю`тер = «komp-jú-ter».</p>" +

    "<h3>Consonanti lunghe: il tuo superpotere</h3>" +
    "<p>Nelle parole in -ння, -ття, -сся la consonante è doppia e molle, proprio come le doppie italiane: знання` (conoscenza), життя` (vita), пита`ння (domanda), завда`ння (compito).</p>" +

    "<h3>Intonazione delle domande</h3>" +
    "<p>Come in italiano: la domanda sì/no ha lo stesso ordine delle parole dell'affermazione, ma la voce sale sulla parola chiave. Ти студе`нт. (Sei studente.) → Ти студе`нт? (Sei studente?). Si può aggiungere all'inizio la particella <b>чи</b>: Чи ти студе`нт? Con una parola interrogativa (хто, що, де…) la voce invece scende: Де ти живе`ш?</p>" +

    "<h3>Eufonia: у/в, і/й, з/із/зі</h3>" +
    "<p>L'ucraino evita gli incontri duri di suoni alternando alcune parole brevi. Regola semplificata: <b>dopo vocale</b> si usa в, й; <b>dopo consonante o a inizio frase</b> si usa у, і.</p>" +
    "<div class='tw'><table><thead><tr><th>Coppia</th><th>Dopo vocale</th><th>Dopo consonante</th></tr></thead><tbody>" +
    "<tr><td>у / в (in)</td><td>Вона` в Ки`єві.</td><td>Він у Ки`єві.</td></tr>" +
    "<tr><td>і / й (e)</td><td>ма`ма й та`то</td><td>брат і сестра`</td></tr>" +
    "<tr><td>з / із / зі (con, da)</td><td>ка`ва з молоко`м</td><td>брат із сестро`ю; зі мно`ю, зі шко`ли</td></tr>" +
    "</tbody></table></div>" +
    "<p>Davanti a в, ф, львів e gruppi difficili si preferisce у anche dopo vocale: Вона` у Льво`ві. Non è un errore grave sbagliare: chi ti ascolta capirà benissimo.</p>" +

    "<div class='warn'><b>Errori tipici degli italiani</b><ul>" +
    "<li>Leggere И come la i italiana: кит (balena) diventa кіт (gatto).</li>" +
    "<li>Leggere Г come g: «gorá» invece di «horá». Suona russo, non ucraino.</li>" +
    "<li>Ridurre la о atona ad «a» imitando il russo.</li>" +
    "<li>Desonorizzare le finali: хліб non è «khlip».</li>" +
    "<li>Х troppo debole, come una h italiana muta: deve grattare un po'.</li>" +
    "<li>Mettere l'accento «all'italiana» sulla penultima: controlla sempre l'accento segnato.</li>" +
    "</ul></div>"
});

/* ================= 2. CASI ================= */
window.REF.push({
  id: "casi",
  title: "I sette casi",
  html:
    "<p>In italiano il ruolo di una parola si capisce da preposizioni e ordine (<i>di</i> Marco, <i>a</i> Marco, <i>con</i> Marco). In ucraino cambia la <b>desinenza</b>: questo si chiama caso (відмі`нок). I casi sono sette. Le desinenze sono regolari per gruppi: impara una parola modello per gruppo e una costruzione tipica per caso.</p>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>Domanda</th><th>A cosa serve</th><th>Esempio</th></tr></thead><tbody>" +
    "<tr><td><b>Називни`й</b><br>nominativo</td><td>хто? що?</td><td>soggetto; forma del dizionario</td><td>Це ма`ма. — Questa è la mamma.</td></tr>" +
    "<tr><td><b>Родови`й</b><br>genitivo</td><td>кого`? чого`?</td><td>«di», possesso, assenza (нема`є), quantità; dopo без, до, від, з (da), для, бі`ля, пі`сля</td><td>ча`шка ка`ви — una tazza di caffè; У мене` нема`є ча`су. — Non ho tempo.</td></tr>" +
    "<tr><td><b>Дава`льний</b><br>dativo</td><td>кому`? чому`?</td><td>«a» qualcuno; con подо`батися, тре`ба, допомага`ти</td><td>Я даю` кни`жку ма`мі. — Do il libro alla mamma.</td></tr>" +
    "<tr><td><b>Знахі`дний</b><br>accusativo</td><td>кого`? що?</td><td>complemento oggetto; moto a luogo con в/на; giorni della settimana</td><td>Я ба`чу ма`му. — Vedo la mamma. Я ї`ду в Ки`їв. — Vado a Kyiv.</td></tr>" +
    "<tr><td><b>Ору`дний</b><br>strumentale</td><td>ким? чим?</td><td>«con» (з), mezzo, strumento; бу`ти / ста`ти ким</td><td>Я пишу` ру`чкою. — Scrivo con la penna. Я йду з дру`гом. — Vado con un amico.</td></tr>" +
    "<tr><td><b>Місце`вий</b><br>locativo</td><td>де? на ко`му? на чо`му?</td><td>luogo di stato; sempre con preposizione (у/в, на, по, при)</td><td>Я в Ки`єві. — Sono a Kyiv. Кни`жка на столі`. — Il libro è sul tavolo.</td></tr>" +
    "<tr><td><b>Кли`чний</b><br>vocativo</td><td>—</td><td>chiamare qualcuno, rivolgersi a qualcuno</td><td>Ма`мо! Оле`но! Дру`же!</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Maschile, singolare</h3>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>брат (animato)</th><th>магази`н (inanimato)</th><th>вчи`тель (molle)</th><th>музе`й (in -й)</th></tr></thead><tbody>" +
    "<tr><td>N</td><td>брат</td><td>магази`н</td><td>вчи`тель</td><td>музе`й</td></tr>" +
    "<tr><td>G</td><td>бра`та</td><td>магази`ну</td><td>вчи`теля</td><td>музе`ю</td></tr>" +
    "<tr><td>D</td><td>бра`тові / бра`ту</td><td>магази`ну</td><td>вчи`телеві / вчи`телю</td><td>музе`ю</td></tr>" +
    "<tr><td>A</td><td>бра`та (= G)</td><td>магази`н (= N)</td><td>вчи`теля (= G)</td><td>музе`й (= N)</td></tr>" +
    "<tr><td>I</td><td>бра`том</td><td>магази`ном</td><td>вчи`телем</td><td>музе`єм</td></tr>" +
    "<tr><td>L</td><td>(на) бра`тові / бра`ті</td><td>(у) магази`ні</td><td>(на) вчи`телеві / вчи`телі</td><td>(у) музе`ї</td></tr>" +
    "<tr><td>V</td><td>бра`те!</td><td>магази`не!</td><td>вчи`телю!</td><td>музе`ю!</td></tr>" +
    "</tbody></table></div>" +
    "<ul>" +
    "<li><b>Accusativo animato = genitivo</b> (Я ба`чу бра`та), inanimato = nominativo (Я ба`чу магази`н).</li>" +
    "<li><b>Genitivo -а o -у?</b> Tendenza: persone, animali, oggetti concreti e contabili, misure → -а (бра`та, олівця`); sostanze, astratti, edifici, istituzioni, molti prestiti → -у (цу`кру, ча`су, магази`ну, теа`тру). Impara il genitivo con la parola.</li>" +
    "<li><b>Locativo</b>: -і di norma; dopo к, г, х spesso -у (у па`рку, на ри`нку); per le persone -ові (на бра`тові).</li>" +
    "</ul>" +

    "<h3>Femminile, singolare</h3>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>ма`ма</th><th>кни`жка</th><th>пі`сня (molle)</th><th>любо`в (consonante)</th></tr></thead><tbody>" +
    "<tr><td>N</td><td>ма`ма</td><td>кни`жка</td><td>пі`сня</td><td>любо`в</td></tr>" +
    "<tr><td>G</td><td>ма`ми</td><td>кни`жки</td><td>пі`сні</td><td>любо`ві</td></tr>" +
    "<tr><td>D</td><td>ма`мі</td><td>кни`жці</td><td>пі`сні</td><td>любо`ві</td></tr>" +
    "<tr><td>A</td><td>ма`му</td><td>кни`жку</td><td>пі`сню</td><td>любо`в</td></tr>" +
    "<tr><td>I</td><td>ма`мою</td><td>кни`жкою</td><td>пі`снею</td><td>любо`в'ю</td></tr>" +
    "<tr><td>L</td><td>(на) ма`мі</td><td>(у) кни`жці</td><td>(у) пі`сні</td><td>(у) любо`ві</td></tr>" +
    "<tr><td>V</td><td>ма`мо!</td><td>кни`жко!</td><td>пі`сне!</td><td>любо`ве!</td></tr>" +
    "</tbody></table></div>" +
    "<ul>" +
    "<li>Al dativo e locativo к → ц, г → з, х → с: кни`жка → кни`жці, по`друга → по`друзі, му`ха → му`сі.</li>" +
    "<li>Femminili in consonante allo strumentale: la consonante si raddoppia (ніч → ні`ччю, сіль → сі`ллю); dopo labiale compare l'apostrofo (любо`в → любо`в'ю).</li>" +
    "</ul>" +

    "<h3>Neutro, singolare</h3>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>вікно`</th><th>мо`ре</th><th>завда`ння</th></tr></thead><tbody>" +
    "<tr><td>N</td><td>вікно`</td><td>мо`ре</td><td>завда`ння</td></tr>" +
    "<tr><td>G</td><td>вікна`</td><td>мо`ря</td><td>завда`ння</td></tr>" +
    "<tr><td>D</td><td>вікну`</td><td>мо`рю</td><td>завда`нню</td></tr>" +
    "<tr><td>A</td><td>вікно`</td><td>мо`ре</td><td>завда`ння</td></tr>" +
    "<tr><td>I</td><td>вікно`м</td><td>мо`рем</td><td>завда`нням</td></tr>" +
    "<tr><td>L</td><td>(у) вікні`</td><td>(у) мо`рі</td><td>(у) завда`нні</td></tr>" +
    "<tr><td>V</td><td>вікно`!</td><td>мо`ре!</td><td>завда`ння!</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Plurale</h3>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>магази`ни</th><th>бра`ти</th><th>кни`жки</th><th>ві`кна</th><th>моря`</th></tr></thead><tbody>" +
    "<tr><td>N</td><td>магази`ни</td><td>бра`ти</td><td>кни`жки</td><td>ві`кна</td><td>моря`</td></tr>" +
    "<tr><td>G</td><td>магази`нів</td><td>бра`тів</td><td>кни`жок</td><td>ві`кон</td><td>морі`в</td></tr>" +
    "<tr><td>D</td><td>магази`нам</td><td>бра`там</td><td>кни`жкам</td><td>ві`кнам</td><td>моря`м</td></tr>" +
    "<tr><td>A</td><td>магази`ни</td><td>бра`тів</td><td>кни`жки</td><td>ві`кна</td><td>моря`</td></tr>" +
    "<tr><td>I</td><td>магази`нами</td><td>бра`тами</td><td>кни`жками</td><td>ві`кнами</td><td>моря`ми</td></tr>" +
    "<tr><td>L</td><td>(у) магази`нах</td><td>(на) бра`тах</td><td>(у) кни`жках</td><td>(у) ві`кнах</td><td>(у) моря`х</td></tr>" +
    "</tbody></table></div>" +
    "<p>Buona notizia: al plurale dativo (-ам/-ям), strumentale (-ами/-ями) e locativo (-ах/-ях) sono uguali per tutti i generi. Il caso difficile è il <b>genitivo plurale</b>: -ів per molti maschili (бра`тів), desinenza zero per molti femminili e neutri, spesso con una vocale inserita (кни`жок, ві`кон), -ей per pochi nomi (люде`й, діте`й). Plurali irregolari frequenti: люди`на → лю`ди, дити`на → ді`ти, друг → дру`зі.</p>" +

    "<div class='tip'><b>Come studiarli</b>: non imparare le tabelle a memoria in astratto. Fissa una costruzione per caso: <b>без</b> + genitivo (ка`ва без цу`кру), <b>з</b> + strumentale (ка`ва з молоко`м), <b>в</b> + locativo (у мі`сті), <b>мені` подо`бається</b> + nominativo, <b>я ба`чу</b> + accusativo. Le tabelle servono per controllare.</div>" +
    "<div class='warn'><b>Errori tipici</b>: usare il nominativo dopo una preposizione (✗ без цу`кор → ✓ без цу`кру); dimenticare che l'accusativo animato maschile è uguale al genitivo (✗ Я ба`чу брат → ✓ Я ба`чу бра`та); usare il locativo senza preposizione.</div>"
});

/* ================= 3. PRONOMI ================= */
window.REF.push({
  id: "pronomi",
  title: "Pronomi",
  html:
    "<h3>Pronomi personali in tutti i casi</h3>" +
    "<p>Tra parentesi le forme con <b>н-</b> che si usano dopo una preposizione: його` → у ньо`го (da lui, lui ha), її` → для не`ї (per lei), їх → з ни`ми (con loro).</p>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>я</th><th>ти</th><th>він / воно`</th><th>вона`</th><th>ми</th><th>ви</th><th>вони`</th></tr></thead><tbody>" +
    "<tr><td>N</td><td>я</td><td>ти</td><td>він / воно`</td><td>вона`</td><td>ми</td><td>ви</td><td>вони`</td></tr>" +
    "<tr><td>G</td><td>мене`</td><td>тебе`</td><td>його` (ньо`го)</td><td>її` (не`ї)</td><td>нас</td><td>вас</td><td>їх (них)</td></tr>" +
    "<tr><td>D</td><td>мені`</td><td>тобі`</td><td>йому`</td><td>їй</td><td>нам</td><td>вам</td><td>їм</td></tr>" +
    "<tr><td>A</td><td>мене`</td><td>тебе`</td><td>його` (ньо`го)</td><td>її` (не`ї)</td><td>нас</td><td>вас</td><td>їх (них)</td></tr>" +
    "<tr><td>I</td><td>мно`ю</td><td>тобо`ю</td><td>ним</td><td>не`ю</td><td>на`ми</td><td>ва`ми</td><td>ни`ми</td></tr>" +
    "<tr><td>L</td><td>(на) мені`</td><td>(на) тобі`</td><td>(на) ньо`му / ні`м</td><td>(на) ній</td><td>(на) нас</td><td>(на) вас</td><td>(на) них</td></tr>" +
    "</tbody></table></div>" +
    "<p>Esempi: У мене` є брат. (Ho un fratello.) Я ду`маю про не`ї. (Penso a lei.) Іди` з на`ми! (Vieni con noi!) Мені` подо`бається Ки`їв. (Mi piace Kyiv.)</p>" +
    "<div class='tip'><b>Ви</b> si usa per il «Lei» di cortesia e per il «voi». Nei messaggi formali si scrive spesso con la maiuscola: Дя`кую Вам!</div>" +

    "<h3>Riflessivo себе`</h3>" +
    "<p>Non ha nominativo e vale per tutte le persone («me stesso, te stesso, sé»): G/A себе`, D собі`, I собо`ю, L (на) собі`. Я купи`в собі` ка`ву. (Mi sono comprato un caffè.) Візьми` з собо`ю парасо`льку. (Prendi con te l'ombrello.)</p>" +

    "<h3>Possessivi</h3>" +
    "<div class='tw'><table><thead><tr><th>Italiano</th><th>Maschile</th><th>Femminile</th><th>Neutro</th><th>Plurale</th></tr></thead><tbody>" +
    "<tr><td>mio</td><td>мій</td><td>моя`</td><td>моє`</td><td>мої`</td></tr>" +
    "<tr><td>tuo</td><td>твій</td><td>твоя`</td><td>твоє`</td><td>твої`</td></tr>" +
    "<tr><td>proprio (suo del soggetto)</td><td>свій</td><td>своя`</td><td>своє`</td><td>свої`</td></tr>" +
    "<tr><td>nostro</td><td>наш</td><td>на`ша</td><td>на`ше</td><td>на`ші</td></tr>" +
    "<tr><td>vostro / Suo</td><td>ваш</td><td>ва`ша</td><td>ва`ше</td><td>ва`ші</td></tr>" +
    "<tr><td>loro (declinabile)</td><td>ї`хній</td><td>ї`хня</td><td>ї`хнє</td><td>ї`хні</td></tr>" +
    "<tr><td>suo (di lui), invariabile</td><td colspan='4'>його`</td></tr>" +
    "<tr><td>suo (di lei), invariabile</td><td colspan='4'>її`</td></tr>" +
    "</tbody></table></div>" +
    "<p><b>Його`</b> e <b>її`</b> non cambiano mai: його` ма`ма, його` брат, його` ді`ти. Domanda: чий? чия`? чиє`? чиї`? (di chi?).</p>" +
    "<div class='warn'><b>Свій</b>: quando il possessore è il soggetto della frase si usa свій. Він лю`бить свою` дружи`ну. = Ama sua moglie (la propria). Він лю`бить його` дружи`ну. = Ama la moglie di un altro! In italiano «suo» non fa questa distinzione.</div>" +

    "<h3>Dimostrativi</h3>" +
    "<div class='tw'><table><thead><tr><th></th><th>Maschile</th><th>Femminile</th><th>Neutro</th><th>Plurale</th></tr></thead><tbody>" +
    "<tr><td>questo</td><td>цей</td><td>ця</td><td>це</td><td>ці</td></tr>" +
    "<tr><td>quello</td><td>той</td><td>та</td><td>те</td><td>ті</td></tr>" +
    "</tbody></table></div>" +
    "<p>Attenzione: <b>це</b> è anche il «questo è / questi sono» invariabile: Це мій брат. Це мої` дру`зі. Invece цей брат = «questo fratello».</p>" +

    "<h3>Interrogativi</h3>" +
    "<div class='tw'><table><thead><tr><th>Ucraino</th><th>Italiano</th><th>Esempio</th></tr></thead><tbody>" +
    "<tr><td>хто? (кого`, кому`, ким)</td><td>chi?</td><td>Хто це?</td></tr>" +
    "<tr><td>що? (чого`, чому`, чим)</td><td>che cosa?</td><td>Що це?</td></tr>" +
    "<tr><td>яки`й? яка`? яке`? які`?</td><td>quale? che tipo di?</td><td>Яка` сього`дні пого`да?</td></tr>" +
    "<tr><td>чий? чия`? чиє`? чиї`?</td><td>di chi?</td><td>Чия` це су`мка?</td></tr>" +
    "<tr><td>котри`й? котра`?</td><td>quale (in una serie)?</td><td>Котра` годи`на?</td></tr>" +
    "<tr><td>скі`льки?</td><td>quanto?</td><td>Скі`льки це ко`штує?</td></tr>" +
    "<tr><td>де? куди`? зві`дки?</td><td>dove? verso dove? da dove?</td><td>Зві`дки ви?</td></tr>" +
    "<tr><td>коли`? чому`? як?</td><td>quando? perché? come?</td><td>Чому` ти тут?</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Negativi e doppia negazione</h3>" +
    "<p>ніхто` (nessuno), ніщо` / нічо`го (niente), нія`кий (nessun), ніде` (da nessuna parte), ніку`ди (verso nessun luogo), ніко`ли (mai). Come in italiano si usa la <b>doppia negazione</b> con не: Я нічо`го не ба`чу. (Non vedo niente.) Ніхто` не зна`є. (Nessuno lo sa.) Я ніко`ли не був у Ки`єві. (Non sono mai stato a Kyiv.)</p>" +
    "<div class='tip'>Qui l'italiano ti aiuta: «non vedo niente» si costruisce esattamente come Я нічо`го не ба`чу.</div>"
});

/* ================= 4. AGGETTIVI ================= */
window.REF.push({
  id: "aggettivi",
  title: "Aggettivi",
  html:
    "<p>L'aggettivo concorda con il nome in genere, numero e caso, e di solito sta <b>prima</b> del nome: нови`й телефо`н, нова` кни`жка, нове` вікно`, нові` дру`зі. Esistono due tipi: <b>duro</b> (-ий, la maggioranza) e <b>molle</b> (-ій, pochi ma frequenti: си`ній, ве`рхній, сього`днішній).</p>" +

    "<h3>Tipo duro: нови`й (nuovo)</h3>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>Maschile</th><th>Femminile</th><th>Neutro</th><th>Plurale</th></tr></thead><tbody>" +
    "<tr><td>N</td><td>нови`й</td><td>нова`</td><td>нове`</td><td>нові`</td></tr>" +
    "<tr><td>G</td><td>ново`го</td><td>ново`ї</td><td>ново`го</td><td>нови`х</td></tr>" +
    "<tr><td>D</td><td>ново`му</td><td>нові`й</td><td>ново`му</td><td>нови`м</td></tr>" +
    "<tr><td>A</td><td>нови`й / ново`го (anim.)</td><td>нову`</td><td>нове`</td><td>нові` / нови`х (anim.)</td></tr>" +
    "<tr><td>I</td><td>нови`м</td><td>ново`ю</td><td>нови`м</td><td>нови`ми</td></tr>" +
    "<tr><td>L</td><td>(у) ново`му / нові`м</td><td>(у) нові`й</td><td>(у) ново`му / нові`м</td><td>(у) нови`х</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Tipo molle: си`ній (blu)</h3>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>Maschile</th><th>Femminile</th><th>Neutro</th><th>Plurale</th></tr></thead><tbody>" +
    "<tr><td>N</td><td>си`ній</td><td>си`ня</td><td>си`нє</td><td>си`ні</td></tr>" +
    "<tr><td>G</td><td>си`нього</td><td>си`ньої</td><td>си`нього</td><td>си`ніх</td></tr>" +
    "<tr><td>D</td><td>си`ньому</td><td>си`ній</td><td>си`ньому</td><td>си`нім</td></tr>" +
    "<tr><td>A</td><td>си`ній / си`нього (anim.)</td><td>си`ню</td><td>си`нє</td><td>си`ні / си`ніх (anim.)</td></tr>" +
    "<tr><td>I</td><td>си`нім</td><td>си`ньою</td><td>си`нім</td><td>си`німи</td></tr>" +
    "<tr><td>L</td><td>(у) си`ньому / си`нім</td><td>(у) си`ній</td><td>(у) си`ньому / си`нім</td><td>(у) си`ніх</td></tr>" +
    "</tbody></table></div>" +
    "<p>Esempi: Я живу` в нові`й кварти`рі. (Vivo in un appartamento nuovo.) Я ба`чу ново`го вчи`теля. (Vedo il nuovo insegnante.) Да`йте си`ню ру`чку. (Mi dia la penna blu.)</p>" +
    "<div class='tip'>Gli aggettivi possessivi e i dimostrativi seguono schemi simili: мій → мого`, моє`му; наш → на`шого, на`шому.</div>" +

    "<h3>Comparativo e superlativo</h3>" +
    "<p>Il comparativo si forma con <b>-іш-</b> o <b>-ш-</b> (+ desinenza): ціка`вий → ціка`віший (più interessante). Il superlativo aggiunge <b>най-</b>: найціка`віший (il più interessante). Si può anche usare la forma analitica: більш ціка`вий, найбі`льш ціка`вий.</p>" +
    "<div class='tw'><table><thead><tr><th>Positivo</th><th>Comparativo</th><th>Superlativo</th><th>Italiano</th></tr></thead><tbody>" +
    "<tr><td>до`брий</td><td>кра`щий (лі`пший)</td><td>найкра`щий</td><td>buono → migliore</td></tr>" +
    "<tr><td>пога`ний</td><td>гі`рший</td><td>найгі`рший</td><td>cattivo → peggiore</td></tr>" +
    "<tr><td>вели`кий</td><td>бі`льший</td><td>найбі`льший</td><td>grande → più grande</td></tr>" +
    "<tr><td>мали`й</td><td>ме`нший</td><td>найме`нший</td><td>piccolo → più piccolo</td></tr>" +
    "<tr><td>висо`кий</td><td>ви`щий</td><td>найви`щий</td><td>alto → più alto</td></tr>" +
    "<tr><td>молоди`й</td><td>моло`дший</td><td>наймоло`дший</td><td>giovane → più giovane</td></tr>" +
    "<tr><td>стари`й</td><td>ста`рший (persone) / старі`ший (cose)</td><td>найста`рший</td><td>vecchio → più vecchio</td></tr>" +
    "<tr><td>нови`й</td><td>нові`ший</td><td>найнові`ший</td><td>nuovo → più nuovo</td></tr>" +
    "<tr><td>дороги`й</td><td>доро`жчий</td><td>найдоро`жчий</td><td>caro → più caro</td></tr>" +
    "</tbody></table></div>" +
    "<p>«Di/che» nel confronto: <b>ніж</b> + nominativo oppure <b>за</b> + accusativo. Мій брат ста`рший за мене`. = Мій брат ста`рший, ніж я. (Mio fratello è più grande di me.)</p>" +

    "<h3>Avverbi dagli aggettivi</h3>" +
    "<p>Si forma con <b>-о</b> (quasi sempre) o <b>-е</b>: га`рний → га`рно (bene, bello), ціка`вий → ціка`во, пові`льний → пові`льно (lentamente), пога`ний → пога`но (male), до`брий → до`бре (bene), гаря`чий → гаря`че (caldo, bollente). Occhio all'accento che può spostarsi: холо`дний → хо`лодно (fa freddo), тепли`й → те`пло (fa caldo). Comparativi degli avverbi: кра`ще, гі`рше, бі`льше, ме`нше.</p>" +
    "<div class='warn'><b>Errore tipico</b>: mettere l'aggettivo dopo il nome all'italiana (✗ ка`ва смачна` come attributo). In ucraino «un caffè buono» è смачна` ка`ва; ка`ва смачна` significa «il caffè è buono» (frase completa).</div>"
});

/* ================= 5. VERBI ================= */
window.REF.push({
  id: "verbi",
  title: "Verbi: presente, passato, futuro, imperativo",
  html:
    "<p>Buone notizie per un italiano: i tempi verbali sono solo <b>tre</b> (presente, passato, futuro), più imperativo e condizionale. La complessità sta altrove: nell'<b>aspetto</b> (vedi la sezione dedicata) e nelle alternanze di consonanti.</p>" +

    "<h3>Presente: due coniugazioni</h3>" +
    "<p>Si riconoscono dalla 2ª persona singolare: <b>-єш / -еш</b> = I coniugazione, <b>-иш / -їш</b> = II coniugazione.</p>" +
    "<div class='tw'><table><thead><tr><th>Persona</th><th>I: чита`ти (leggere)</th><th>I: писа`ти (scrivere)</th><th>I: купува`ти (comprare)</th><th>II: говори`ти (parlare)</th><th>II: ба`чити (vedere)</th></tr></thead><tbody>" +
    "<tr><td>я</td><td>чита`ю</td><td>пишу`</td><td>купу`ю</td><td>говорю`</td><td>ба`чу</td></tr>" +
    "<tr><td>ти</td><td>чита`єш</td><td>пи`шеш</td><td>купу`єш</td><td>гово`риш</td><td>ба`чиш</td></tr>" +
    "<tr><td>він, вона`, воно`</td><td>чита`є</td><td>пи`ше</td><td>купу`є</td><td>гово`рить</td><td>ба`чить</td></tr>" +
    "<tr><td>ми</td><td>чита`ємо</td><td>пи`шемо</td><td>купу`ємо</td><td>гово`римо</td><td>ба`чимо</td></tr>" +
    "<tr><td>ви</td><td>чита`єте</td><td>пи`шете</td><td>купу`єте</td><td>гово`рите</td><td>ба`чите</td></tr>" +
    "<tr><td>вони`</td><td>чита`ють</td><td>пи`шуть</td><td>купу`ють</td><td>гово`рять</td><td>ба`чать</td></tr>" +
    "</tbody></table></div>" +
    "<p>I verbi in <b>-ува`ти / -юва`ти</b> perdono -ва- al presente: купува`ти → купу`ю, працюва`ти → пра`цюю, малюва`ти → малю`ю.</p>" +

    "<h3>Alternanze nella II coniugazione</h3>" +
    "<p>Solo alla <b>1ª persona singolare</b> la consonante finale della radice cambia; con le labiali (б, п, в, м, ф) compare una л anche alla 3ª plurale:</p>" +
    "<div class='tw'><table><thead><tr><th>Cambio</th><th>Infinito</th><th>я</th><th>ти</th><th>вони`</th></tr></thead><tbody>" +
    "<tr><td>labiale + л</td><td>люби`ти (amare)</td><td>люблю`</td><td>лю`биш</td><td>лю`блять</td></tr>" +
    "<tr><td>labiale + л</td><td>роби`ти (fare)</td><td>роблю`</td><td>ро`биш</td><td>ро`блять</td></tr>" +
    "<tr><td>д → дж</td><td>ходи`ти (andare a piedi)</td><td>ходжу`</td><td>хо`диш</td><td>хо`дять</td></tr>" +
    "<tr><td>т → ч</td><td>плати`ти (pagare)</td><td>плачу`</td><td>пла`тиш</td><td>пла`тять</td></tr>" +
    "<tr><td>с → ш</td><td>проси`ти (chiedere)</td><td>прошу`</td><td>про`сиш</td><td>про`сять</td></tr>" +
    "<tr><td>з → ж</td><td>вози`ти (trasportare)</td><td>вожу`</td><td>во`зиш</td><td>во`зять</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Verbi irregolari essenziali</h3>" +
    "<div class='tw'><table><thead><tr><th>Infinito</th><th>я</th><th>ти</th><th>він</th><th>ми</th><th>ви</th><th>вони`</th><th>Passato (m / f)</th></tr></thead><tbody>" +
    "<tr><td>бу`ти (essere)</td><td colspan='6'>al presente: є per tutte le persone, di solito sottinteso (Я студе`нт.)</td><td>був / була`</td></tr>" +
    "<tr><td>ї`сти (mangiare)</td><td>їм</td><td>їси`</td><td>їсть</td><td>їмо`</td><td>їсте`</td><td>їдя`ть</td><td>їв / ї`ла</td></tr>" +
    "<tr><td>да`ти (dare, perf.)</td><td>дам</td><td>даси`</td><td>дасть</td><td>дамо`</td><td>дасте`</td><td>даду`ть</td><td>дав / дала`</td></tr>" +
    "<tr><td>хоті`ти (volere)</td><td>хо`чу</td><td>хо`чеш</td><td>хо`че</td><td>хо`чемо</td><td>хо`чете</td><td>хо`чуть</td><td>хоті`в / хоті`ла</td></tr>" +
    "<tr><td>могти` (potere)</td><td>мо`жу</td><td>мо`жеш</td><td>мо`же</td><td>мо`жемо</td><td>мо`жете</td><td>мо`жуть</td><td>міг / могла`</td></tr>" +
    "<tr><td>іти` / йти (andare a piedi)</td><td>іду`</td><td>іде`ш</td><td>іде`</td><td>ідемо`</td><td>ідете`</td><td>іду`ть</td><td>ішо`в / ішла`</td></tr>" +
    "<tr><td>ї`хати (andare con un mezzo)</td><td>ї`ду</td><td>ї`деш</td><td>ї`де</td><td>ї`демо</td><td>ї`дете</td><td>ї`дуть</td><td>ї`хав / ї`хала</td></tr>" +
    "<tr><td>жи`ти (vivere)</td><td>живу`</td><td>живе`ш</td><td>живе`</td><td>живемо`</td><td>живете`</td><td>живу`ть</td><td>жив / жила`</td></tr>" +
    "<tr><td>пи`ти (bere)</td><td>п'ю</td><td>п'єш</td><td>п'є</td><td>п'ємо`</td><td>п'єте`</td><td>п'ють</td><td>пив / пила`</td></tr>" +
    "</tbody></table></div>" +
    "<p>Il futuro di бу`ти: бу`ду, бу`деш, бу`де, бу`демо, бу`дете, бу`дуть. Le forme di да`ти (perfettivo) nella tabella sono già un futuro: «darò, darai…». Le forme con й (йду, йде) si usano dopo vocale: Я йду додо`му.</p>" +

    "<h3>Passato: si accorda col genere, non con la persona</h3>" +
    "<p>Radice dell'infinito + <b>-в</b> (maschile), <b>-ла</b> (femminile), <b>-ло</b> (neutro), <b>-ли</b> (plurale). Come il participio del passato prossimo italiano («sono andato / andata»), cambia col genere di chi parla.</p>" +
    "<div class='tw'><table><thead><tr><th>Soggetto</th><th>чита`ти</th><th>бу`ти</th><th>могти`</th></tr></thead><tbody>" +
    "<tr><td>я, ти, він (m)</td><td>чита`в</td><td>був</td><td>міг</td></tr>" +
    "<tr><td>я, ти, вона` (f)</td><td>чита`ла</td><td>була`</td><td>могла`</td></tr>" +
    "<tr><td>воно` (n)</td><td>чита`ло</td><td>було`</td><td>могло`</td></tr>" +
    "<tr><td>ми, ви, вони`</td><td>чита`ли</td><td>були`</td><td>могли`</td></tr>" +
    "</tbody></table></div>" +
    "<p>Marco dice Я чита`в, Giulia dice Я чита`ла. Con ви di cortesia si usa il plurale: Ви були` в Ки`єві?</p>" +

    "<h3>Futuro: tre forme</h3>" +
    "<div class='tw'><table><thead><tr><th>Forma</th><th>Come si fa</th><th>Esempio</th></tr></thead><tbody>" +
    "<tr><td>imperfettivo composto</td><td>бу`ду + infinito imperfettivo</td><td>Я бу`ду чита`ти. (Leggerò / starò leggendo.)</td></tr>" +
    "<tr><td>imperfettivo sintetico</td><td>infinito + -му, -меш, -ме, -мемо, -мете, -муть</td><td>чита`тиму, чита`тимеш, чита`тиме, чита`тимемо, чита`тимете, чита`тимуть</td></tr>" +
    "<tr><td>perfettivo</td><td>verbo perfettivo con le desinenze del presente</td><td>Я прочита`ю. (Lo leggerò tutto, finirò di leggerlo.)</td></tr>" +
    "</tbody></table></div>" +
    "<p>Le prime due forme hanno lo stesso significato; quella sintetica è tipicamente ucraina ed elegante.</p>" +

    "<h3>Imperativo</h3>" +
    "<div class='tw'><table><thead><tr><th>Tipo</th><th>Infinito</th><th>ти</th><th>ви</th><th>noi (facciamo!)</th></tr></thead><tbody>" +
    "<tr><td>radice in vocale: -й</td><td>чита`ти</td><td>чита`й</td><td>чита`йте</td><td>чита`ймо</td></tr>" +
    "<tr><td>accento sulla desinenza: -и</td><td>писа`ти</td><td>пиши`</td><td>пиші`ть</td><td>пиші`мо</td></tr>" +
    "<tr><td>accento sulla desinenza: -и</td><td>говори`ти</td><td>говори`</td><td>говорі`ть</td><td>говорі`мо</td></tr>" +
    "<tr><td>irregolari</td><td>бу`ти / да`ти / ї`сти</td><td>будь / дай / їж</td><td>бу`дьте / да`йте / ї`жте</td><td>бу`дьмо / да`ймо / —</td></tr>" +
    "<tr><td>irregolari</td><td>сі`сти / іти`</td><td>сядь / іди`</td><td>ся`дьте / іді`ть</td><td>— / ході`мо</td></tr>" +
    "</tbody></table></div>" +
    "<p>Per proporre «facciamo…» si usa anche <b>дава`й / дава`йте</b>: Дава`йте познайо`мимося! (Facciamo conoscenza!) Per gentilezza aggiungi sempre будь ла`ска: Повторі`ть, будь ла`ска.</p>" +

    "<h3>Condizionale: би / б</h3>" +
    "<p>Passato + <b>би</b> (dopo consonante) o <b>б</b> (dopo vocale). Я б хоті`в ка`ву. (Vorrei un caffè.) Я хоті`ла б чай. Якби` я мав час, я б пої`хав до Льво`ва. (Se avessi tempo, andrei a Leopoli.) Un solo modo copre condizionale e congiuntivo italiani: molto più semplice!</p>" +

    "<h3>Verbi riflessivi in -ся</h3>" +
    "<p>Si coniugano normalmente e aggiungono -ся (dopo vocale anche -сь): вчи`тися (studiare, imparare): вчу`ся, вчи`шся, вчи`ться, вчи`мося, вчи`теся, вча`ться. Passato: вчи`вся, вчи`лася, вчи`лися. Pronuncia: -ться ≈ «c'c'a», -шся ≈ «s's'a».</p>" +
    "<div class='warn'><b>Attenzione</b>: -ся non coincide sempre con il «si» italiano. смія`тися (ridere), подо`батися (piacere), диви`тися (guardare) sono riflessivi in ucraino ma non in italiano; прокида`тися (svegliarsi) invece lo è in entrambe le lingue.</div>"
});

/* ================= 6. ASPETTO ================= */
window.REF.push({
  id: "aspetto",
  title: "Aspetto verbale: imperfettivo e perfettivo",
  html:
    "<p>Quasi ogni verbo ucraino ha <b>due versioni</b>. L'<b>imperfettivo</b> (недоко`наний вид) guarda all'azione come processo: durata, ripetizione, abitudine, o semplicemente il fatto di fare quell'attività. Il <b>perfettivo</b> (доко`наний вид) guarda al risultato: azione unica e conclusa.</p>" +
    "<p>Il tuo aiuto dall'italiano: imperfetto contro passato prossimo. Я писа`в листа` ≈ «scrivevo una lettera / ho passato del tempo a scriverla». Я написа`в листа` ≈ «ho scritto (finito) la lettera». Ma non è identico: «Ho letto per due ore» in ucraino è <b>imperfettivo</b> (Я чита`в дві годи`ни), perché conta la durata, non il risultato.</p>" +

    "<h3>Come si formano le coppie</h3>" +
    "<ul>" +
    "<li><b>Con un prefisso</b> (il perfettivo è più lungo): писа`ти → написа`ти, роби`ти → зроби`ти, чита`ти → прочита`ти.</li>" +
    "<li><b>Con un suffisso</b> (l'imperfettivo è più lungo, spesso con -ва-, -ува-, -а-): купува`ти ↔ купи`ти, дава`ти ↔ да`ти, відповіда`ти ↔ відпові`сти.</li>" +
    "<li><b>Con radici diverse</b>: говори`ти ↔ сказа`ти, бра`ти ↔ взя`ти.</li>" +
    "</ul>" +

    "<h3>Coppie frequenti da sapere</h3>" +
    "<div class='tw'><table><thead><tr><th>Italiano</th><th>Imperfettivo</th><th>Perfettivo</th><th>Futuro perfettivo (я)</th></tr></thead><tbody>" +
    "<tr><td>scrivere</td><td>писа`ти</td><td>написа`ти</td><td>напишу`</td></tr>" +
    "<tr><td>leggere</td><td>чита`ти</td><td>прочита`ти</td><td>прочита`ю</td></tr>" +
    "<tr><td>fare</td><td>роби`ти</td><td>зроби`ти</td><td>зроблю`</td></tr>" +
    "<tr><td>mangiare</td><td>ї`сти</td><td>з'ї`сти</td><td>з'їм</td></tr>" +
    "<tr><td>bere</td><td>пи`ти</td><td>ви`пити</td><td>ви`п'ю</td></tr>" +
    "<tr><td>vedere</td><td>ба`чити</td><td>поба`чити</td><td>поба`чу</td></tr>" +
    "<tr><td>studiare / imparare</td><td>вчи`ти</td><td>ви`вчити</td><td>ви`вчу</td></tr>" +
    "<tr><td>telefonare</td><td>дзвони`ти</td><td>подзвони`ти</td><td>подзвоню`</td></tr>" +
    "<tr><td>cucinare</td><td>готува`ти</td><td>приготува`ти</td><td>приготу`ю</td></tr>" +
    "<tr><td>comprare</td><td>купува`ти</td><td>купи`ти</td><td>куплю`</td></tr>" +
    "<tr><td>dare</td><td>дава`ти</td><td>да`ти</td><td>дам</td></tr>" +
    "<tr><td>alzarsi</td><td>встава`ти</td><td>вста`ти</td><td>вста`ну</td></tr>" +
    "<tr><td>rispondere</td><td>відповіда`ти</td><td>відпові`сти</td><td>відпові`м</td></tr>" +
    "<tr><td>dimenticare</td><td>забува`ти</td><td>забу`ти</td><td>забу`ду</td></tr>" +
    "<tr><td>cominciare</td><td>почина`ти</td><td>поча`ти</td><td>почну`</td></tr>" +
    "<tr><td>finire</td><td>закі`нчувати</td><td>закі`нчити</td><td>закі`нчу</td></tr>" +
    "<tr><td>aprire</td><td>відкрива`ти</td><td>відкри`ти</td><td>відкри`ю</td></tr>" +
    "<tr><td>mostrare</td><td>пока`зувати</td><td>показа`ти</td><td>покажу`</td></tr>" +
    "<tr><td>aiutare</td><td>допомага`ти</td><td>допомогти`</td><td>допоможу`</td></tr>" +
    "<tr><td>dire</td><td>говори`ти</td><td>сказа`ти</td><td>скажу`</td></tr>" +
    "<tr><td>prendere</td><td>бра`ти</td><td>взя`ти</td><td>візьму`</td></tr>" +
    "<tr><td>sedersi</td><td>сіда`ти</td><td>сі`сти</td><td>ся`ду</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Quali tempi esistono</h3>" +
    "<div class='tw'><table><thead><tr><th></th><th>Presente</th><th>Passato</th><th>Futuro</th></tr></thead><tbody>" +
    "<tr><td>Imperfettivo</td><td>✓ пишу` (scrivo)</td><td>✓ писа`в (scrivevo, ho scritto per un po')</td><td>✓ бу`ду писа`ти / писа`тиму (scriverò, starò scrivendo)</td></tr>" +
    "<tr><td>Perfettivo</td><td>✗ non esiste</td><td>✓ написа`в (ho scritto, ho finito)</td><td>✓ напишу` (scriverò e finirò)</td></tr>" +
    "</tbody></table></div>" +
    "<div class='warn'><b>Errore tipico</b>: usare un perfettivo per parlare del presente. Напишу` non significa «scrivo» ma «scriverò». Ed è sbagliato ✗ бу`ду написа`ти: бу`ду si unisce solo agli imperfettivi.</div>" +

    "<h3>Schema per decidere</h3>" +
    "<ol>" +
    "<li>L'azione è vista come <b>conclusa, con un risultato, una volta</b>? → perfettivo. Я купи`в хліб. (Ho comprato il pane.)</li>" +
    "<li>Conta il <b>processo</b>, la <b>durata</b>, la <b>ripetizione</b> o l'<b>abitudine</b>? → imperfettivo. Я купу`ю хліб щодня`. (Compro il pane ogni giorno.)</li>" +
    "<li>Vuoi solo dire <b>se un'attività è avvenuta</b>, senza interesse per il risultato? → imperfettivo. Ти чита`в цю кни`жку? (Hai letto questo libro? L'hai mai letto?)</li>" +
    "<li>Dopo почина`ти, закі`нчувати, люби`ти, не тре`ба → infinito <b>imperfettivo</b>: Я люблю` готува`ти.</li>" +
    "<li>Imperativo negativo → di solito <b>imperfettivo</b>: Не пиши`! Не забува`й!</li>" +
    "</ol>"
});

/* ================= 7. MOTO ================= */
window.REF.push({
  id: "moto",
  title: "Verbi di moto",
  html:
    "<p>L'italiano ha «andare» per tutto. L'ucraino distingue <b>a piedi</b> o <b>con un mezzo</b>, e anche <b>una direzione precisa</b> o un <b>movimento in generale</b> (andata e ritorno, abitudine, capacità).</p>" +
    "<div class='tw'><table><thead><tr><th>Significato</th><th>Una direzione (ora, in corso)</th><th>Movimento generico / abitudine</th></tr></thead><tbody>" +
    "<tr><td>andare a piedi</td><td>іти` / йти</td><td>ходи`ти</td></tr>" +
    "<tr><td>andare con un mezzo</td><td>ї`хати</td><td>ї`здити</td></tr>" +
    "<tr><td>correre</td><td>бі`гти</td><td>бі`гати</td></tr>" +
    "<tr><td>volare</td><td>леті`ти</td><td>літа`ти</td></tr>" +
    "<tr><td>nuotare, navigare</td><td>пливти`</td><td>пла`вати</td></tr>" +
    "<tr><td>portare (a piedi)</td><td>нести`</td><td>носи`ти</td></tr>" +
    "<tr><td>portare (con un mezzo)</td><td>везти`</td><td>вози`ти</td></tr>" +
    "<tr><td>condurre, guidare</td><td>вести`</td><td>води`ти</td></tr>" +
    "</tbody></table></div>" +
    "<ul>" +
    "<li>Я іду` додо`му. — Sto andando a casa (adesso, in una direzione).</li>" +
    "<li>Я ходжу` на робо`ту щодня`. — Vado al lavoro ogni giorno (abitudine).</li>" +
    "<li>Учо`ра я ходи`в у кіно`. — Ieri sono andato al cinema (e sono tornato).</li>" +
    "<li>Ми ї`демо до Ки`єва. — Stiamo andando a Kyiv (in treno, in auto…).</li>" +
    "<li>Ми ча`сто ї`здимо в Карпа`ти. — Andiamo spesso nei Carpazi.</li>" +
    "<li>Ді`ти лю`блять бі`гати. — I bambini amano correre (in generale).</li>" +
    "<li>Я вмі`ю води`ти маши`ну. — So guidare la macchina.</li>" +
    "</ul>" +
    "<div class='warn'><b>Errore tipico</b>: dire Я іду` до Льво`ва quando vai in treno. Se usi un mezzo serve ї`хати: Я ї`ду до Льво`ва. Per una città lontana un ucraino userà quasi sempre ї`хати.</div>" +

    "<h3>I prefissi danno la direzione</h3>" +
    "<p>Con un prefisso il verbo diventa una coppia aspettuale: quello formato da іти` (-йти) è <b>perfettivo</b>, quello da ходи`ти (-ходити) è <b>imperfettivo</b>. Lo stesso vale per -ї`хати (perfettivo) e -їжджа`ти (imperfettivo).</p>" +
    "<div class='tw'><table><thead><tr><th>Prefisso</th><th>Idea</th><th>A piedi (perf. / imperf.)</th><th>Con mezzo (perf. / imperf.)</th><th>Esempio</th></tr></thead><tbody>" +
    "<tr><td>при-</td><td>arrivare</td><td>прийти` / прихо`дити</td><td>приї`хати / приїжджа`ти</td><td>Він прийшо`в додо`му. — È arrivato a casa.</td></tr>" +
    "<tr><td>ви-</td><td>uscire, partire da</td><td>ви`йти / вихо`дити</td><td>ви`їхати / виїжджа`ти</td><td>Я ви`йшов з до`му о сьо`мій. — Sono uscito di casa alle sette.</td></tr>" +
    "<tr><td>в- / у-</td><td>entrare</td><td>увійти` / вхо`дити</td><td>в'ї`хати / в'їжджа`ти</td><td>Мо`жна увійти`? — Posso entrare?</td></tr>" +
    "<tr><td>від-</td><td>allontanarsi, partire</td><td>відійти` / відхо`дити</td><td>від'ї`хати / від'їжджа`ти</td><td>По`тяг відхо`дить о деся`тій. — Il treno parte alle dieci.</td></tr>" +
    "<tr><td>пере-</td><td>attraversare; traslocare</td><td>перейти` / перехо`дити</td><td>переї`хати / переїжджа`ти</td><td>Ми переї`хали до Ки`єва. — Ci siamo trasferiti a Kyiv.</td></tr>" +
    "<tr><td>до-</td><td>raggiungere, arrivare fino a</td><td>дійти` / дохо`дити</td><td>дої`хати / доїжджа`ти</td><td>Як дійти` до вокза`лу? — Come arrivo alla stazione?</td></tr>" +
    "<tr><td>за-</td><td>passare da qualcuno, fare un salto</td><td>зайти` / захо`дити</td><td>заї`хати / заїжджа`ти</td><td>Зайди` до мене` за`втра. — Passa da me domani.</td></tr>" +
    "<tr><td>під-</td><td>avvicinarsi</td><td>підійти` / підхо`дити</td><td>під'ї`хати / під'їжджа`ти</td><td>Підійді`ть, будь ла`ска. — Si avvicini, per favore.</td></tr>" +
    "<tr><td>про-</td><td>passare oltre, attraverso</td><td>пройти` / прохо`дити</td><td>прої`хати / проїжджа`ти</td><td>Ми прої`хали на`шу зупи`нку! — Abbiamo superato la nostra fermata!</td></tr>" +
    "<tr><td>по-</td><td>mettersi in cammino, partire</td><td>піти` (perf.)</td><td>пої`хати (perf.)</td><td>Він пішо`в додо`му. — È andato a casa. За`втра пої`демо на мо`ре. — Domani andiamo al mare.</td></tr>" +
    "</tbody></table></div>" +
    "<p>Passato di -йти: ішо`в, ішла`; прийшо`в, прийшла`; пішо`в, пішла`. Futuro: прийду`, при`йдеш; піду`, пі`деш.</p>" +
    "<div class='tip'>Nota la <b>й</b> dopo un prefisso che finisce in vocale (прийти`, пройти`) e l'apostrofo davanti a ї dopo un prefisso in consonante (в'ї`хати, від'ї`хати, під'ї`хати).</div>"
});

/* ================= 8. NUMERI ================= */
window.REF.push({
  id: "numeri",
  title: "Numeri, età, date e ore",
  html:
    "<h3>Cardinali</h3>" +
    "<div class='tw'><table><thead><tr><th>N.</th><th>Ucraino</th><th>N.</th><th>Ucraino</th><th>N.</th><th>Ucraino</th></tr></thead><tbody>" +
    "<tr><td>0</td><td>нуль</td><td>11</td><td>одина`дцять</td><td>30</td><td>три`дцять</td></tr>" +
    "<tr><td>1</td><td>оди`н, одна`, одне`</td><td>12</td><td>двана`дцять</td><td>40</td><td>со`рок</td></tr>" +
    "<tr><td>2</td><td>два (m, n), дві (f)</td><td>13</td><td>трина`дцять</td><td>50</td><td>п'ятдеся`т</td></tr>" +
    "<tr><td>3</td><td>три</td><td>14</td><td>чотирна`дцять</td><td>60</td><td>шістдеся`т</td></tr>" +
    "<tr><td>4</td><td>чоти`ри</td><td>15</td><td>п'ятна`дцять</td><td>70</td><td>сімдеся`т</td></tr>" +
    "<tr><td>5</td><td>п'ять</td><td>16</td><td>шістна`дцять</td><td>80</td><td>ві`сімдесят</td></tr>" +
    "<tr><td>6</td><td>шість</td><td>17</td><td>сімна`дцять</td><td>90</td><td>дев'яно`сто</td></tr>" +
    "<tr><td>7</td><td>сім</td><td>18</td><td>вісімна`дцять</td><td>100</td><td>сто</td></tr>" +
    "<tr><td>8</td><td>ві`сім</td><td>19</td><td>дев'ятна`дцять</td><td>1000</td><td>ти`сяча</td></tr>" +
    "<tr><td>9</td><td>де`в'ять</td><td>20</td><td>два`дцять</td><td>1 000 000</td><td>мільйо`н</td></tr>" +
    "<tr><td>10</td><td>де`сять</td><td>21</td><td>два`дцять оди`н</td><td></td><td></td></tr>" +
    "</tbody></table></div>" +
    "<p>Centinaia: 200 дві`сті, 300 три`ста, 400 чоти`риста, 500 п'ятсо`т, 600 шістсо`т, 700 сімсо`т, 800 вісімсо`т, 900 дев'ятсо`т. Migliaia: ти`сяча, дві ти`сячі, п'ять ти`сяч. Esempio: 2026 = дві ти`сячі два`дцять шість.</p>" +

    "<h3>Ordinali (si declinano come aggettivi)</h3>" +
    "<div class='tw'><table><thead><tr><th>1º</th><th>2º</th><th>3º</th><th>4º</th><th>5º</th><th>6º</th><th>7º</th><th>8º</th><th>9º</th><th>10º</th></tr></thead><tbody>" +
    "<tr><td>пе`рший</td><td>дру`гий</td><td>тре`тій</td><td>четве`ртий</td><td>п'я`тий</td><td>шо`стий</td><td>сьо`мий</td><td>во`сьмий</td><td>дев'я`тий</td><td>деся`тий</td></tr>" +
    "</tbody></table></div>" +
    "<p>Poi: одина`дцятий, двадця`тий, тридця`тий, сороко`вий, со`тий, ти`сячний. Тре`тій è di tipo molle: тре`тя, тре`тє.</p>" +

    "<h3>Numero + nome: la regola 1 / 2–4 / 5+</h3>" +
    "<div class='tw'><table><thead><tr><th>Numero</th><th>Forma del nome</th><th>рік (anno)</th><th>гри`вня</th><th>годи`на (ora)</th><th>день (giorno)</th></tr></thead><tbody>" +
    "<tr><td>1, 21, 31…</td><td>nominativo singolare</td><td>оди`н рік</td><td>одна` гри`вня</td><td>одна` годи`на</td><td>оди`н день</td></tr>" +
    "<tr><td>2–4, 22–24…</td><td>nominativo plurale</td><td>два ро`ки</td><td>дві гри`вні</td><td>дві годи`ни</td><td>два дні</td></tr>" +
    "<tr><td>5–20, 25–30…</td><td>genitivo plurale</td><td>п'ять ро`ків</td><td>п'ять гри`вень</td><td>п'ять годи`н</td><td>п'ять днів</td></tr>" +
    "</tbody></table></div>" +
    "<p>Nei numeri composti decide l'<b>ultima parola</b>: два`дцять оди`н рік, два`дцять два ро`ки, два`дцять п'ять ро`ків. Da 11 a 14 sempre genitivo plurale: одина`дцять ро`ків. Attenzione al genere: два бра`ти, ma дві сестри`.</p>" +

    "<h3>Declinazione di оди`н (forme utili)</h3>" +
    "<div class='tw'><table><thead><tr><th>Caso</th><th>Maschile / neutro</th><th>Femminile</th></tr></thead><tbody>" +
    "<tr><td>N</td><td>оди`н / одне`</td><td>одна`</td></tr>" +
    "<tr><td>G</td><td>одного`</td><td>одніє`ї (одно`ї)</td></tr>" +
    "<tr><td>D</td><td>одному`</td><td>одні`й</td></tr>" +
    "<tr><td>I</td><td>одни`м</td><td>одніє`ю (одно`ю)</td></tr>" +
    "</tbody></table></div>" +

    "<h3>L'età: dativo + numero</h3>" +
    "<p>Скі`льки тобі` ро`ків? (Quanti anni hai?) — Мені` два`дцять п'ять ро`ків. Йому` два`дцять оди`н рік. Їй со`рок два ро`ки. Letteralmente: «a me (sono) 25 anni».</p>" +

    "<h3>Le date: ordinale neutro + genitivo del mese</h3>" +
    "<p>Яке` сього`дні число`? (Che giorno è oggi?) — Сього`дні два`дцять четве`рте се`рпня. (Oggi è il 24 agosto, Giorno dell'Indipendenza dell'Ucraina.) «Il giorno in cui» va al genitivo: Я народи`вся п'я`того тра`вня. (Sono nato il 5 maggio.) L'anno: у дві ти`сячі два`дцять шо`стому ро`ці (nel 2026); Вона` народи`лася дві ти`сячі пе`ршого ро`ку. (È nata nel 2001.)</p>" +

    "<h3>Le ore: si usano gli ordinali femminili (годи`на è femminile)</h3>" +
    "<div class='tw'><table><thead><tr><th>Domanda</th><th>Risposta</th><th>Italiano</th></tr></thead><tbody>" +
    "<tr><td>Котра` годи`на?</td><td>Пе`рша. / Дру`га годи`на.</td><td>È l'una. / Sono le due.</td></tr>" +
    "<tr><td></td><td>Дру`га годи`на п'ятна`дцять хвили`н.</td><td>Le due e quindici.</td></tr>" +
    "<tr><td></td><td>Чверть на тре`тю.</td><td>Le due e un quarto (un quarto verso la terza).</td></tr>" +
    "<tr><td></td><td>Пів на тре`тю.</td><td>Le due e mezza (mezza verso la terza).</td></tr>" +
    "<tr><td></td><td>За чверть тре`тя.</td><td>Le tre meno un quarto.</td></tr>" +
    "<tr><td>О котрі`й годи`ні?</td><td>О пе`ршій. О сьо`мій. О пів на дев'я`ту.</td><td>All'una. Alle sette. Alle otto e mezza.</td></tr>" +
    "</tbody></table></div>" +
    "<div class='warn'><b>Trappola</b>: пів на тре`тю è 2:30, non 3:30! Si conta verso l'ora successiva, come il tedesco «halb drei». Negli orari ufficiali si usa anche il formato 24 ore: трина`дцята три`дцять (13:30).</div>" +

    "<h3>Frazioni utili</h3>" +
    "<p>полови`на (metà), пів (mezzo: пів годи`ни, mezz'ora), чверть (un quarto), трети`на (un terzo), півтора` (uno e mezzo, m/n: півтора` ро`ку), півтори` (f: півтори` годи`ни).</p>"
});

/* ================= 9. PREPOSIZIONI ================= */
window.REF.push({
  id: "preposizioni",
  title: "Preposizioni e casi",
  html:
    "<p>Ogni preposizione richiede un caso preciso. Alcune ne reggono due, con significati diversi (stato o moto). Impara la preposizione <b>insieme</b> al suo caso e a un esempio.</p>" +
    "<div class='tw'><table><thead><tr><th>Preposizione</th><th>Caso</th><th>Significato</th><th>Esempio</th></tr></thead><tbody>" +
    "<tr><td>в / у</td><td>locativo</td><td>in, a (stato)</td><td>у мі`сті, в Ки`єві — in città, a Kyiv</td></tr>" +
    "<tr><td>в / у</td><td>accusativo</td><td>in, a (moto); giorni</td><td>в Іта`лію, у понеді`лок — in Italia (andare), lunedì</td></tr>" +
    "<tr><td>на</td><td>locativo</td><td>su; a (eventi, luoghi aperti)</td><td>на столі`, на робо`ті, на конце`рті</td></tr>" +
    "<tr><td>на</td><td>accusativo</td><td>su, a (moto); per (durata prevista)</td><td>на робо`ту, на конце`рт, на ти`ждень</td></tr>" +
    "<tr><td>з / із / зі</td><td>genitivo</td><td>da (provenienza), da dentro</td><td>з Іта`лії, з робо`ти</td></tr>" +
    "<tr><td>з / із / зі</td><td>strumentale</td><td>con</td><td>з дру`гом, ка`ва з молоко`м</td></tr>" +
    "<tr><td>до</td><td>genitivo</td><td>a, verso, fino a</td><td>до Ки`єва, до лі`каря, до п'я`тої</td></tr>" +
    "<tr><td>від</td><td>genitivo</td><td>da (persona, punto di partenza)</td><td>лист від ма`ми, недале`ко від це`нтру</td></tr>" +
    "<tr><td>без</td><td>genitivo</td><td>senza</td><td>ка`ва без цу`кру</td></tr>" +
    "<tr><td>для</td><td>genitivo</td><td>per (destinatario, scopo)</td><td>подару`нок для ма`ми</td></tr>" +
    "<tr><td>бі`ля</td><td>genitivo</td><td>vicino a</td><td>бі`ля до`му</td></tr>" +
    "<tr><td>навпро`ти</td><td>genitivo</td><td>di fronte a</td><td>навпро`ти ба`нку</td></tr>" +
    "<tr><td>пі`сля</td><td>genitivo</td><td>dopo</td><td>пі`сля робо`ти</td></tr>" +
    "<tr><td>се`ред</td><td>genitivo</td><td>in mezzo a, tra</td><td>се`ред дру`зів</td></tr>" +
    "<tr><td>пе`ред</td><td>strumentale</td><td>davanti a; prima di</td><td>пе`ред буди`нком, пе`ред обі`дом</td></tr>" +
    "<tr><td>за</td><td>strumentale</td><td>dietro; (andare) a prendere</td><td>за буди`нком; піти` за хлі`бом</td></tr>" +
    "<tr><td>за</td><td>accusativo</td><td>per (grazie per, pagare per); entro, in (tempo)</td><td>дя`кую за допомо`гу; за годи`ну</td></tr>" +
    "<tr><td>над</td><td>strumentale</td><td>sopra</td><td>над мо`рем</td></tr>" +
    "<tr><td>під</td><td>strumentale / accusativo</td><td>sotto (stato / moto)</td><td>під столо`м / під стіл</td></tr>" +
    "<tr><td>між</td><td>strumentale</td><td>tra (due cose)</td><td>між на`ми</td></tr>" +
    "<tr><td>про</td><td>accusativo</td><td>di, su (argomento)</td><td>фільм про Украї`ну</td></tr>" +
    "<tr><td>че`рез</td><td>accusativo</td><td>attraverso; fra (tempo); a causa di</td><td>че`рез міст; че`рез годи`ну; че`рез дощ</td></tr>" +
    "<tr><td>по</td><td>locativo</td><td>per, lungo, in giro per</td><td>гуля`ти по мі`сту, іти` по ву`лиці</td></tr>" +
    "<tr><td>при</td><td>locativo</td><td>presso, in presenza di</td><td>при вхо`ді</td></tr>" +
    "</tbody></table></div>" +
    "<div class='tip'><b>Stato o moto?</b> де? (dove sei) → в/на + locativo: Я на робо`ті. куди`? (dove vai) → в/на + accusativo: Я йду на робо`ту. зві`дки? (da dove) → з + genitivo: Я йду з робо`ти. Persone: до + genitivo (Я йду до лі`каря), від + genitivo (Я йду від лі`каря).</div>" +
    "<div class='tip'><b>В o на?</b> На si usa con eventi (на конце`рті), luoghi aperti (на ву`лиці, на пло`щі), alcuni edifici e istituzioni per tradizione (на по`шті, на вокза`лі, на робо`ті) e con l'Ucraina nell'espressione tradizionale на Украї`ні, oggi sostituita da <b>в Украї`ні</b>, che è la forma corretta e raccomandata.</div>" +
    "<div class='warn'><b>Errore tipico</b>: cercare l'equivalente del russo «к» (verso). In ucraino non esiste: si usa до. Я йду до дру`га.</div>"
});

/* ================= 10. TEMPO ================= */
window.REF.push({
  id: "tempo",
  title: "Giorni, mesi, stagioni ed espressioni di tempo",
  html:
    "<h3>I giorni della settimana</h3>" +
    "<div class='tw'><table><thead><tr><th>Giorno</th><th>Ucraino</th><th>«Di/il …» (у + accusativo)</th><th>Origine</th></tr></thead><tbody>" +
    "<tr><td>lunedì</td><td>понеді`лок</td><td>у понеді`лок</td><td>«dopo la domenica» (по + неді`ля)</td></tr>" +
    "<tr><td>martedì</td><td>вівто`рок</td><td>у вівто`рок</td><td>«il secondo» (giorno)</td></tr>" +
    "<tr><td>mercoledì</td><td>середа`</td><td>у сере`ду</td><td>«il mezzo» della settimana</td></tr>" +
    "<tr><td>giovedì</td><td>четве`р</td><td>у четве`р</td><td>«il quarto»</td></tr>" +
    "<tr><td>venerdì</td><td>п'я`тниця</td><td>у п'я`тницю</td><td>«il quinto»</td></tr>" +
    "<tr><td>sabato</td><td>субо`та</td><td>у субо`ту</td><td>dall'ebraico shabbat, come «sabato»</td></tr>" +
    "<tr><td>domenica</td><td>неді`ля</td><td>у неді`лю</td><td>«non fare»: il giorno in cui non si lavora</td></tr>" +
    "</tbody></table></div>" +

    "<h3>I mesi: nomi slavi presi dalla natura</h3>" +
    "<p>A differenza di italiano e russo, l'ucraino non usa i nomi latini dei mesi ma nomi antichi legati alla natura e al lavoro dei campi. Si scrivono con la minuscola.</p>" +
    "<div class='tw'><table><thead><tr><th>Mese</th><th>Ucraino</th><th>«a/in …» (у + locativo)</th><th>Data (genitivo)</th><th>Origine</th></tr></thead><tbody>" +
    "<tr><td>gennaio</td><td>сі`чень</td><td>у сі`чні</td><td>сі`чня</td><td>da «tagliare» (si tagliava il bosco)</td></tr>" +
    "<tr><td>febbraio</td><td>лю`тий</td><td>у лю`тому</td><td>лю`того</td><td>«feroce», per il freddo; si declina come aggettivo</td></tr>" +
    "<tr><td>marzo</td><td>бе`резень</td><td>у бе`резні</td><td>бе`резня</td><td>da бере`за, betulla</td></tr>" +
    "<tr><td>aprile</td><td>кві`тень</td><td>у кві`тні</td><td>кві`тня</td><td>da «fiorire» (кві`ти, fiori)</td></tr>" +
    "<tr><td>maggio</td><td>тра`вень</td><td>у тра`вні</td><td>тра`вня</td><td>da трава`, erba</td></tr>" +
    "<tr><td>giugno</td><td>че`рвень</td><td>у че`рвні</td><td>че`рвня</td><td>da черве`ць, insetto da cui si ricavava il colorante rosso</td></tr>" +
    "<tr><td>luglio</td><td>ли`пень</td><td>у ли`пні</td><td>ли`пня</td><td>da ли`па, tiglio in fiore</td></tr>" +
    "<tr><td>agosto</td><td>се`рпень</td><td>у се`рпні</td><td>се`рпня</td><td>da серп, falce: la mietitura</td></tr>" +
    "<tr><td>settembre</td><td>ве`ресень</td><td>у ве`ресні</td><td>ве`ресня</td><td>da ве`рес, erica</td></tr>" +
    "<tr><td>ottobre</td><td>жо`втень</td><td>у жо`втні</td><td>жо`втня</td><td>da жо`втий, giallo: le foglie</td></tr>" +
    "<tr><td>novembre</td><td>листопа`д</td><td>у листопа`ді</td><td>листопа`да</td><td>«caduta delle foglie»</td></tr>" +
    "<tr><td>dicembre</td><td>гру`день</td><td>у гру`дні</td><td>гру`дня</td><td>da гру`да, zolla di terra gelata</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Stagioni e parti del giorno</h3>" +
    "<div class='tw'><table><thead><tr><th>Nome</th><th>Avverbio («in …»)</th><th>Nome</th><th>Avverbio</th></tr></thead><tbody>" +
    "<tr><td>зима` (inverno)</td><td>взи`мку</td><td>ра`нок (mattina)</td><td>вра`нці</td></tr>" +
    "<tr><td>весна` (primavera)</td><td>навесні`</td><td>день (giorno)</td><td>вдень</td></tr>" +
    "<tr><td>лі`то (estate)</td><td>влі`тку</td><td>ве`чір (sera)</td><td>уве`чері</td></tr>" +
    "<tr><td>о`сінь (autunno)</td><td>восени`</td><td>ніч (notte)</td><td>вночі`</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Espressioni di tempo</h3>" +
    "<div class='tw'><table><thead><tr><th>Ucraino</th><th>Italiano</th><th>Ucraino</th><th>Italiano</th></tr></thead><tbody>" +
    "<tr><td>сього`дні</td><td>oggi</td><td>за`раз</td><td>adesso</td></tr>" +
    "<tr><td>за`втра</td><td>domani</td><td>по`тім</td><td>poi, dopo</td></tr>" +
    "<tr><td>учо`ра / вчо`ра</td><td>ieri</td><td>ра`но / пі`зно</td><td>presto / tardi</td></tr>" +
    "<tr><td>позавчо`ра</td><td>l'altro ieri</td><td>уже` / вже</td><td>già</td></tr>" +
    "<tr><td>післяза`втра</td><td>dopodomani</td><td>ще</td><td>ancora</td></tr>" +
    "<tr><td>мину`лого ти`жня</td><td>la settimana scorsa</td><td>незаба`ром</td><td>presto, a breve</td></tr>" +
    "<tr><td>насту`пного ти`жня</td><td>la settimana prossima</td><td>на`решті</td><td>finalmente</td></tr>" +
    "<tr><td>цьо`го ро`ку</td><td>quest'anno</td><td>торі`к</td><td>l'anno scorso</td></tr>" +
    "<tr><td>три дні тому`</td><td>tre giorni fa</td><td>че`рез три дні</td><td>fra tre giorni</td></tr>" +
    "<tr><td>щодня`</td><td>ogni giorno</td><td>щоти`жня</td><td>ogni settimana</td></tr>" +
    "<tr><td>щомі`сяця</td><td>ogni mese</td><td>щоро`ку</td><td>ogni anno</td></tr>" +
    "</tbody></table></div>" +

    "<h3>Frequenza</h3>" +
    "<p>за`вжди (sempre) → зазвича`й (di solito) → ча`сто (spesso) → і`ноді (a volte) → рі`дко (raramente) → ніко`ли не (mai). Я ніко`ли не п'ю ка`ву вве`чері. (Non bevo mai caffè la sera.)</p>" +
    "<div class='tip'>Le date si dicono con ordinale neutro + mese al genitivo: Сього`дні пе`рше гру`дня. (Oggi è il primo dicembre.) Vedi anche la sezione Numeri.</div>"
});

/* ================= 11. FALSI AMICI ================= */
window.REF.push({
  id: "falsi-amici",
  title: "Falsi amici e trappole",
  html:
    "<p>Molte parole ucraine sono arrivate dall'italiano, dal francese o dal tedesco e ti sembreranno familiari. Alcune però significano altro. Ecco le trappole più comuni.</p>" +
    "<div class='tw'><table><thead><tr><th>Ucraino</th><th>Sembra…</th><th>Invece significa</th><th>«…» si dice</th></tr></thead><tbody>" +
    "<tr><td>магази`н</td><td>magazzino</td><td>negozio</td><td>magazzino = склад</td></tr>" +
    "<tr><td>фамі`лія</td><td>famiglia</td><td>cognome</td><td>famiglia = сім'я`, роди`на</td></tr>" +
    "<tr><td>кабіне`т</td><td>gabinetto</td><td>studio, ufficio personale, ambulatorio</td><td>bagno = туале`т, ва`нна</td></tr>" +
    "<tr><td>рекла`ма</td><td>reclamo</td><td>pubblicità</td><td>reclamo = ска`рга</td></tr>" +
    "<tr><td>дека`да</td><td>decade (10 anni)</td><td>periodo di dieci giorni</td><td>decennio = десятирі`ччя</td></tr>" +
    "<tr><td>ба`нка</td><td>banca</td><td>barattolo, vasetto</td><td>banca = банк</td></tr>" +
    "<tr><td>арти`ст</td><td>artista in generale</td><td>artista dello spettacolo (attore, cantante)</td><td>pittore = худо`жник</td></tr>" +
    "<tr><td>аудито`рія</td><td>auditorium</td><td>aula universitaria; pubblico</td><td>—</td></tr>" +
    "<tr><td>ма`ло</td><td>«malo» (male)</td><td>poco</td><td>male = пога`но</td></tr>" +
    "<tr><td>сто</td><td>«sto» (io sto)</td><td>cento</td><td>—</td></tr>" +
    "<tr><td>мармела`д</td><td>marmellata</td><td>gelatina di frutta (caramella gommosa)</td><td>marmellata = варе`ння, джем</td></tr>" +
    "<tr><td>час</td><td>—</td><td>tempo (che passa)</td><td>ora = годи`на; tempo atmosferico = пого`да</td></tr>" +
    "<tr><td>неді`ля</td><td>—</td><td>domenica</td><td>settimana = ти`ждень</td></tr>" +
    "<tr><td>лист</td><td>lista</td><td>lettera; foglia</td><td>lista = спи`сок</td></tr>" +
    "<tr><td>ма`ти</td><td>—</td><td>madre; e anche «avere»</td><td>—</td></tr>" +
    "</tbody></table></div>" +
    "<div class='tip'><b>Amici veri</b> (e storie curiose): помідо`р (pomodoro, dall'italiano «pomo d'oro»), па`льто (cappotto, dall'italiano «paltò»), дива`н (divano), ваго`н (vagone), макаро`ни (pasta in generale), вокза`л (stazione: secondo la tradizione il nome viene dalla stazione londinese di Vauxhall).</div>" +

    "<h3>Ucraino e russo: due lingue diverse</h3>" +
    "<p>Ucraino, russo e bielorusso sono lingue slave orientali, ma l'ucraino ha un lessico, una fonetica e una grammatica propri, e su molti punti è più vicino al polacco o allo slovacco. In Ucraina potresti sentire anche parole russe o miste (il cosiddetto су`ржик): è utile riconoscerle, ma impara la forma ucraina standard. Alcune differenze frequenti:</p>" +
    "<div class='tw'><table><thead><tr><th>Italiano</th><th>Ucraino</th><th>Russo</th><th>Nota</th></tr></thead><tbody>" +
    "<tr><td>grazie</td><td>дя`кую</td><td><i>спасибо</i></td><td>cfr. polacco «dziękuję»</td></tr>" +
    "<tr><td>sì</td><td>так</td><td><i>да</i></td><td>cfr. polacco «tak»</td></tr>" +
    "<tr><td>per favore</td><td>будь ла`ска</td><td><i>пожалуйста</i></td><td></td></tr>" +
    "<tr><td>settimana</td><td>ти`ждень</td><td><i>неделя</i></td><td>cfr. polacco «tydzień»; in ucraino неді`ля = domenica</td></tr>" +
    "<tr><td>ora (60 minuti)</td><td>годи`на</td><td><i>час</i></td><td>in ucraino час = tempo</td></tr>" +
    "<tr><td>cipolla</td><td>цибу`ля</td><td><i>лук</i></td><td>cfr. polacco «cebula»; in ucraino лук = arco</td></tr>" +
    "<tr><td>che cosa</td><td>що</td><td><i>что</i></td><td></td></tr>" +
    "<tr><td>Come ti chiami?</td><td>Як тебе` зва`ти?</td><td><i>Как тебя зовут?</i></td><td></td></tr>" +
    "<tr><td>bello</td><td>га`рний</td><td><i>красивый</i></td><td>in ucraino esiste anche краси`вий</td></tr>" +
    "</tbody></table></div>" +
    "<p><b>Riconoscere un testo ucraino</b>: solo l'ucraino ha le lettere <b>і, ї, є, ґ</b> e l'apostrofo nelle parole (м'я`со); solo il russo ha <i>ы, э, ъ, ё</i>. Anche la lettera г si pronuncia diversamente: [h] in ucraino, [g] in russo.</p>"
});

/* ================= 12. TASTIERA ================= */
window.REF.push({
  id: "tastiera",
  title: "Scrivere in ucraino: la tastiera",
  html:
    "<p>Scrivere a mano e al computer è il modo più rapido per fissare l'alfabeto. Nell'app trovi una <b>tastiera virtuale</b> e una modalità di <b>traslitterazione</b> (scrivi in caratteri latini, l'app converte), ma ti conviene installare la tastiera ucraina: in una settimana la userai senza guardare.</p>" +

    "<h3>Windows 11</h3>" +
    "<ol>" +
    "<li>Apri <b>Impostazioni → Ora e lingua → Lingua e area geografica</b>.</li>" +
    "<li>Premi <b>Aggiungi una lingua</b>, cerca <b>Украї`нська (ucraino)</b> e installala. In alternativa: Opzioni dell'italiano → Aggiungi una tastiera → Ucraino.</li>" +
    "<li>Scegli il layout <b>Ucraino (avanzato)</b> (Ukrainian Enhanced): ha un tasto dedicato per ґ.</li>" +
    "<li>Cambia lingua con <b>Win + Barra spaziatrice</b> (o Alt + Maiusc).</li>" +
    "<li>Per vedere la disposizione dei tasti apri la tastiera a schermo con <b>Win + Ctrl + O</b>.</li>" +
    "</ol>" +

    "<h3>Telefono</h3>" +
    "<ul>" +
    "<li><b>Android (Gboard)</b>: Impostazioni di Gboard → Lingue → Aggiungi tastiera → Українська. Cambi lingua con il tasto del mappamondo.</li>" +
    "<li><b>iPhone</b>: Impostazioni → Generali → Tastiera → Tastiere → Aggiungi nuova tastiera → Ucraino.</li>" +
    "<li>Sul telefono ґ di solito si ottiene tenendo premuto г.</li>" +
    "</ul>" +

    "<h3>Il layout ЙЦУКЕН</h3>" +
    "<p>Sotto ogni lettera ucraina c'è il tasto corrispondente su una tastiera <b>italiana</b>.</p>" +
    "<div class='tw'><table><tbody>" +
    "<tr><td>й<br>Q</td><td>ц<br>W</td><td>у<br>E</td><td>к<br>R</td><td>е<br>T</td><td>н<br>Y</td><td>г<br>U</td><td>ш<br>I</td><td>щ<br>O</td><td>з<br>P</td><td>х<br>è</td><td>ї<br>+</td></tr>" +
    "<tr><td>ф<br>A</td><td>і<br>S</td><td>в<br>D</td><td>а<br>F</td><td>п<br>G</td><td>р<br>H</td><td>о<br>J</td><td>л<br>K</td><td>д<br>L</td><td>ж<br>ò</td><td>є<br>à</td><td></td></tr>" +
    "<tr><td>я<br>Z</td><td>ч<br>X</td><td>с<br>C</td><td>м<br>V</td><td>и<br>B</td><td>т<br>N</td><td>ь<br>M</td><td>б<br>,</td><td>ю<br>.</td><td></td><td></td><td></td></tr>" +
    "</tbody></table></div>" +
    "<ul>" +
    "<li><b>ґ</b>: nel layout «Ucraino (avanzato)» ha un tasto proprio (di solito quello accanto a Invio o a sinistra della Z); in alcuni layout si ottiene con AltGr + г. Se non lo trovi, controlla la tastiera a schermo.</li>" +
    "<li><b>Apostrofo</b> ('): di solito sul tasto a sinistra dell'1. Se manca, va bene anche l'apostrofo normale.</li>" +
    "<li>Punto e virgola si spostano: nel layout ucraino il punto è sul tasto «-» e la virgola su Maiusc + «-». Verifica con la tastiera a schermo.</li>" +
    "</ul>" +
    "<div class='tip'><b>Trucco per memorizzare</b>: impara la riga centrale ф і в а п р о л д ж є come una parola senza senso, poi la riga sopra й ц у к е н («jcuken»: da qui il nome del layout). La riga sotto я ч с м и т ь б ю viene da sé.</div>" +
    "<div class='tip'><b>Scrivere a mano</b>: gli ucraini scrivono in corsivo, dove alcune lettere cambiano molto (т corsiva somiglia a una m, д a una g, и a una u). Quando sarai sicuro dello stampatello, cerca una tabella del corsivo ucraino (рукопи`сні лі`тери) e allenati: ti servirà per leggere biglietti e appunti.</div>"
});

/* ================= FRASARIO ================= */
window.PHRASEBOOK = [
  { cat: "Saluti e cortesia", items: [
    { uk: "Приві`т!", it: "Ciao! (arrivando, informale)" },
    { uk: "До`брий ра`нок!", it: "Buongiorno! (di mattina)" },
    { uk: "До`брий день!", it: "Buongiorno! / Buon pomeriggio!" },
    { uk: "До`брий ве`чір!", it: "Buonasera!" },
    { uk: "На добра`ніч!", it: "Buonanotte!" },
    { uk: "До поба`чення!", it: "Arrivederci!" },
    { uk: "Бува`й!", it: "Ciao! (congedandosi, informale)" },
    { uk: "Дя`кую!", it: "Grazie!" },
    { uk: "Ду`же дя`кую!", it: "Grazie mille!" },
    { uk: "Будь ла`ска.", it: "Per favore. / Prego." },
    { uk: "Нема` за що.", it: "Non c'è di che." },
    { uk: "Ви`бачте.", it: "Mi scusi." },
    { uk: "Перепро`шую.", it: "Chiedo scusa. / Permesso." }
  ]},
  { cat: "Conoscersi", items: [
    { uk: "Як вас зва`ти?", it: "Come si chiama? (formale)" },
    { uk: "Як тебе` зва`ти?", it: "Come ti chiami?" },
    { uk: "Мене` зва`ти Ма`рко.", it: "Mi chiamo Marco." },
    { uk: "Ду`же приє`мно!", it: "Molto piacere!" },
    { uk: "Як спра`ви?", it: "Come va?" },
    { uk: "До`бре, дя`кую. А у вас?", it: "Bene, grazie. E lei?" },
    { uk: "Зві`дки ви?", it: "Di dov'è?" },
    { uk: "Я з Іта`лії.", it: "Vengo dall'Italia." },
    { uk: "Я італі`єць. / Я італі`йка.", it: "Sono italiano. / Sono italiana." },
    { uk: "Я живу` в Міла`ні.", it: "Vivo a Milano." },
    { uk: "Ким ви пра`цюєте?", it: "Che lavoro fa?" },
    { uk: "Скі`льки вам ро`ків?", it: "Quanti anni ha?" }
  ]},
  { cat: "Capire e farsi capire", items: [
    { uk: "Я не розумі`ю.", it: "Non capisco." },
    { uk: "Я розумі`ю.", it: "Capisco." },
    { uk: "Повторі`ть, будь ла`ска.", it: "Ripeta, per favore." },
    { uk: "Говорі`ть пові`льніше, будь ла`ска.", it: "Parli più lentamente, per favore." },
    { uk: "Як сказа`ти украї`нською…?", it: "Come si dice … in ucraino?" },
    { uk: "Що це означа`є?", it: "Che cosa significa?" },
    { uk: "Як це пи`шеться?", it: "Come si scrive?" },
    { uk: "Напиші`ть, будь ла`ска.", it: "Lo scriva, per favore." },
    { uk: "Ви розмовля`єте англі`йською?", it: "Parla inglese?" },
    { uk: "Ви розмовля`єте італі`йською?", it: "Parla italiano?" },
    { uk: "Я тро`хи розмовля`ю украї`нською.", it: "Parlo un po' di ucraino." },
    { uk: "Я не зна`ю.", it: "Non lo so." }
  ]},
  { cat: "Al bar e al ristorante", items: [
    { uk: "Мо`жна меню`, будь ла`ска?", it: "Posso avere il menù, per favore?" },
    { uk: "Мені` ка`ву, будь ла`ска.", it: "Per me un caffè, per favore." },
    { uk: "Я б хоті`в / хоті`ла чай.", it: "Vorrei un tè. (uomo / donna)" },
    { uk: "Чай без цу`кру.", it: "Tè senza zucchero." },
    { uk: "Ка`ву з молоко`м.", it: "Un caffè con latte." },
    { uk: "Во`ду без га`зу, будь ла`ска.", it: "Acqua naturale, per favore." },
    { uk: "Що ви пора`дите?", it: "Che cosa mi consiglia?" },
    { uk: "Я не їм м'я`са.", it: "Non mangio carne." },
    { uk: "Смачно`го!", it: "Buon appetito!" },
    { uk: "Ду`же сма`чно!", it: "Buonissimo!" },
    { uk: "Раху`нок, будь ла`ска.", it: "Il conto, per favore." },
    { uk: "Бу`дьмо!", it: "Salute! (brindisi)" }
  ]},
  { cat: "Fare acquisti", items: [
    { uk: "Скі`льки це ко`штує?", it: "Quanto costa?" },
    { uk: "Це до`рого.", it: "È caro." },
    { uk: "Це деше`во.", it: "È economico." },
    { uk: "Я ті`льки диви`люся.", it: "Sto solo guardando." },
    { uk: "Да`йте, будь ла`ска, ось це.", it: "Mi dia questo, per favore." },
    { uk: "Мо`жна приміря`ти?", it: "Posso provarlo?" },
    { uk: "Ма`єте бі`льший ро`змір?", it: "Ha una taglia più grande?" },
    { uk: "Я візьму` це.", it: "Prendo questo." },
    { uk: "Де ка`са?", it: "Dov'è la cassa?" },
    { uk: "Мо`жна оплати`ти ка`рткою?", it: "Posso pagare con la carta?" },
    { uk: "Гото`вкою.", it: "In contanti." },
    { uk: "Мені` потрі`бен паке`т.", it: "Mi serve una busta." }
  ]},
  { cat: "Trasporti e orientamento", items: [
    { uk: "Де зупи`нка?", it: "Dov'è la fermata?" },
    { uk: "Як дійти` до це`нтру?", it: "Come arrivo (a piedi) al centro?" },
    { uk: "Це дале`ко?", it: "È lontano?" },
    { uk: "Це бли`зько.", it: "È vicino." },
    { uk: "Іді`ть пря`мо.", it: "Vada dritto." },
    { uk: "Поверні`ть ліво`руч.", it: "Giri a sinistra." },
    { uk: "Поверні`ть право`руч.", it: "Giri a destra." },
    { uk: "Оди`н квито`к до Льво`ва, будь ла`ска.", it: "Un biglietto per Leopoli, per favore." },
    { uk: "Коли` відхо`дить по`тяг?", it: "Quando parte il treno?" },
    { uk: "Ви вихо`дите на насту`пній?", it: "Scende alla prossima? (sui mezzi affollati)" },
    { uk: "Де вокза`л?", it: "Dov'è la stazione ferroviaria?" },
    { uk: "Мені` до аеропо`рту, будь ла`ска.", it: "All'aeroporto, per favore. (in taxi)" }
  ]},
  { cat: "Hotel", items: [
    { uk: "У мене` заброньо`ваний но`мер.", it: "Ho una camera prenotata." },
    { uk: "Ма`єте ві`льний но`мер?", it: "Avete una camera libera?" },
    { uk: "Но`мер на дві осо`би.", it: "Una camera per due persone." },
    { uk: "На три но`чі.", it: "Per tre notti." },
    { uk: "Сні`данок вхо`дить у ва`ртість?", it: "La colazione è inclusa?" },
    { uk: "О котрі`й сні`данок?", it: "A che ora è la colazione?" },
    { uk: "Яки`й паро`ль від Wi-Fi?", it: "Qual è la password del Wi-Fi?" },
    { uk: "У но`мері не пра`цює душ.", it: "In camera non funziona la doccia." },
    { uk: "Мо`жна залиши`ти бага`ж?", it: "Posso lasciare il bagaglio?" },
    { uk: "Ключ від но`мера, будь ла`ска.", it: "La chiave della camera, per favore." }
  ]},
  { cat: "Tempo e appuntamenti", items: [
    { uk: "Котра` годи`на?", it: "Che ore sono?" },
    { uk: "За`раз пів на тре`тю.", it: "Sono le due e mezza." },
    { uk: "О котрі`й зустрі`немося?", it: "A che ora ci vediamo?" },
    { uk: "Зустрі`немося за`втра о сьо`мій.", it: "Ci vediamo domani alle sette." },
    { uk: "Мені` зру`чно о п'я`тій.", it: "Per me va bene alle cinque." },
    { uk: "Ти ві`льний сього`дні вве`чері?", it: "Sei libero stasera?" },
    { uk: "Я запізню`ся на де`сять хвили`н.", it: "Arrivo con dieci minuti di ritardo." },
    { uk: "Я вже тут.", it: "Sono già qui." },
    { uk: "Яке` сього`дні число`?", it: "Che giorno è oggi? (data)" },
    { uk: "Сього`дні понеді`лок.", it: "Oggi è lunedì." },
    { uk: "До зу`стрічі!", it: "A presto! (alla prossima volta)" }
  ]},
  { cat: "Emergenze e salute", items: [
    { uk: "Допоможі`ть!", it: "Aiuto!" },
    { uk: "Ви`кличте шви`дку!", it: "Chiami un'ambulanza!" },
    { uk: "Ви`кличте полі`цію!", it: "Chiami la polizia!" },
    { uk: "Обере`жно!", it: "Attenzione!" },
    { uk: "Мені` пога`но.", it: "Mi sento male." },
    { uk: "У мене` боли`ть голова`.", it: "Ho mal di testa." },
    { uk: "Мені` потрі`бен лі`кар.", it: "Ho bisogno di un medico." },
    { uk: "Де найбли`жча апте`ка?", it: "Dov'è la farmacia più vicina?" },
    { uk: "У мене` алергі`я.", it: "Sono allergico / allergica." },
    { uk: "Я загуби`в / загуби`ла па`спорт.", it: "Ho perso il passaporto. (uomo / donna)" },
    { uk: "Шви`дка допомо`га — сто три.", it: "Ambulanza: 103. (Polizia 102, vigili del fuoco 101, numero unico 112.)" }
  ]},
  { cat: "Sentimenti e reazioni", items: [
    { uk: "Чудо`во!", it: "Fantastico!" },
    { uk: "Кла`сно!", it: "Forte! (colloquiale)" },
    { uk: "Не мо`же бу`ти!", it: "Non ci credo! / Non può essere!" },
    { uk: "Шко`да!", it: "Peccato!" },
    { uk: "Гара`зд.", it: "Va bene. / D'accordo." },
    { uk: "Звича`йно!", it: "Certo!" },
    { uk: "Я ра`дий. / Я ра`да.", it: "Sono contento. / Sono contenta." },
    { uk: "Мені` су`мно.", it: "Sono triste." },
    { uk: "Я вто`мився. / Я вто`милася.", it: "Sono stanco. / Sono stanca." },
    { uk: "Не хвилю`йся!", it: "Non preoccuparti!" },
    { uk: "Нічо`го стра`шного.", it: "Non fa niente." },
    { uk: "Ура`!", it: "Evviva!" }
  ]},
  { cat: "Social e messaggi", items: [
    { uk: "Як ти?", it: "Come stai?" },
    { uk: "Дя`кую за все!", it: "Grazie di tutto!" },
    { uk: "Напиши` мені`!", it: "Scrivimi!" },
    { uk: "На зв'язку`!", it: "Ci sentiamo! / Resto reperibile." },
    { uk: "Суму`ю за тобо`ю.", it: "Mi manchi." },
    { uk: "Обійма`ю!", it: "Un abbraccio!" },
    { uk: "Цілу`ю!", it: "Baci!" },
    { uk: "З днем наро`дження!", it: "Buon compleanno!" },
    { uk: "Ві`таю!", it: "Congratulazioni! / Salve!" },
    { uk: "З Нови`м ро`ком!", it: "Buon anno!" },
    { uk: "Весе`лих свят!", it: "Buone feste!" },
    { uk: "Соло`дких снів!", it: "Sogni d'oro!" }
  ]},
  { cat: "Frasi da studente", items: [
    { uk: "Я вивча`ю украї`нську мо`ву.", it: "Sto studiando la lingua ucraina." },
    { uk: "Я ті`льки почина`ю.", it: "Sono solo all'inizio." },
    { uk: "Ви`бачте за поми`лки.", it: "Scusi gli errori." },
    { uk: "Ви`правте мене`, будь ла`ска.", it: "Mi corregga, per favore." },
    { uk: "Що означа`є це сло`во?", it: "Che cosa significa questa parola?" },
    { uk: "Мо`жна запита`ння?", it: "Posso fare una domanda?" },
    { uk: "Як сказа`ти це по-і`ншому?", it: "Come si dice in un altro modo?" },
    { uk: "Мені` подо`бається украї`нська мо`ва.", it: "Mi piace la lingua ucraina." },
    { uk: "Украї`нська — га`рна мо`ва.", it: "L'ucraino è una bella lingua." },
    { uk: "Я вчу украї`нську щодня`.", it: "Studio ucraino ogni giorno." },
    { uk: "Я хо`чу говори`ти ві`льно.", it: "Voglio parlare fluentemente." }
  ]}
];
