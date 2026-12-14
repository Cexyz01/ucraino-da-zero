// Alfabeto ucraino: 33 lettere, divise in 5 lezioni pensate per un italiano.
// Il backtick ` dopo una vocale indica l'accento tonico (il motore lo trasforma in accento grafico).
window.ALPHABET = [
  // gruppo 1: amici veri
  {up:"А", lo:"а", name:"а", tr:"a", ipa:"ɑ", g:1, sound:"Come la «a» di «casa». Sempre aperta e piena.", ex:[["ма`ма","mamma"],["так","sì"]]},
  {up:"О", lo:"о", name:"о", tr:"o", ipa:"ɔ", g:1, sound:"Una «o» piena, come in «sole». Attenzione: in ucraino la «o» resta «o» anche quando non è accentata (in russo invece diventa «a»).", ex:[["о`ко","occhio"],["молоко`","latte"]]},
  {up:"К", lo:"к", name:"ка", tr:"k", ipa:"k", g:1, sound:"Come la «c» di «casa», senza soffio (non come l'inglese «k»).", ex:[["кіт","gatto"],["ка`ва","caffè"]]},
  {up:"М", lo:"м", name:"ем", tr:"m", ipa:"m", g:1, sound:"Come in italiano.", ex:[["мо`ре","mare"],["мі`сто","città"]]},
  {up:"Т", lo:"т", name:"те", tr:"t", ipa:"t", g:1, sound:"Come in italiano. Nel corsivo a mano si scrive come una «m»: non farti ingannare!", ex:[["та`то","papà"],["там","là"]]},
  {up:"Е", lo:"е", name:"е", tr:"e", ipa:"ɛ", g:1, sound:"Una «e» aperta, come in «bello». Non si pronuncia mai «je» (quella è la lettera Є).", ex:[["день","giorno"],["мета`","obiettivo"]]},
  {up:"І", lo:"і", name:"і", tr:"i", ipa:"i", g:1, sound:"La «i» italiana di «vino». È tipicamente ucraina: il russo non la usa.", ex:[["ніс","naso"],["ім'я`","nome"]]},
  // gruppo 2: falsi amici
  {up:"В", lo:"в", name:"ве", tr:"v", ipa:"ʋ", g:2, sound:"Sembra una B ma è una «v» (come in «vino»). A fine parola o prima di una consonante si ammorbidisce in una «u» breve: «був» suona quasi «buu», «вовк» quasi «vouk».", ex:[["вода`","acqua"],["Ки`їв","Kyiv"]]},
  {up:"Н", lo:"н", name:"ен", tr:"n", ipa:"n", g:2, sound:"Sembra una H ma è una «n».", ex:[["ніч","notte"],["ні","no"]]},
  {up:"Р", lo:"р", name:"ер", tr:"r", ipa:"r", g:2, sound:"Sembra una P ma è una «r» vibrata, proprio come la «r» italiana. Qui sei avvantaggiato!", ex:[["рука`","mano"],["ри`ба","pesce"]]},
  {up:"С", lo:"с", name:"ес", tr:"s", ipa:"s", g:2, sound:"Sembra una C ma è una «s» sorda, sempre come in «sole» (mai come in «rosa»).", ex:[["сир","formaggio"],["со`нце","sole"]]},
  {up:"Х", lo:"х", name:"ха", tr:"kh", ipa:"x", g:2, sound:"Sembra una X ma è la «ch» tedesca di «Bach» o la «j» spagnola di «jamón», un po' più morbida. Soffia aria in gola.", ex:[["хліб","pane"],["ха`та","casa (rustica)"]]},
  {up:"У", lo:"у", name:"у", tr:"u", ipa:"u", g:2, sound:"Sembra una Y ma è la «u» di «luna». Da sola significa anche «in».", ex:[["ву`лиця","strada"],["ву`хо","orecchio"]]},
  {up:"И", lo:"и", name:"и", tr:"y", ipa:"ɪ", g:2, sound:"Sembra una N al contrario. È una «i» più chiusa e rilassata, a metà strada tra «i» ed «e» (come la «i» inglese di «sit»). Distinguila bene da І: «ми» (noi) e «мі» non sono la stessa cosa.", ex:[["син","figlio"],["ми","noi"]]},
  // gruppo 3: nuove lettere (1)
  {up:"Б", lo:"б", name:"бе", tr:"b", ipa:"b", g:3, sound:"La «b» di «bene».", ex:[["брат","fratello"],["бана`н","banana"]]},
  {up:"Г", lo:"г", name:"ге", tr:"h", ipa:"ɦ", g:3, sound:"NON è la «g» italiana! È una «h» aspirata e sonora, come «hello» detto con la voce che vibra in gola. È il suono più caratteristico dell'ucraino.", ex:[["гора`","montagna"],["голова`","testa"]]},
  {up:"Ґ", lo:"ґ", name:"ґе", tr:"g", ipa:"ɡ", g:3, sound:"La «g» dura di «gatto». È rara: compare in poche parole native e in prestiti. Nota il «baffetto» in alto.", ex:[["ґа`нок","veranda, portico"],["ґу`дзик","bottone"]]},
  {up:"Д", lo:"д", name:"де", tr:"d", ipa:"d", g:3, sound:"La «d» italiana.", ex:[["дім","casa"],["до`бре","bene"]]},
  {up:"Л", lo:"л", name:"ел", tr:"l", ipa:"l", g:3, sound:"Una «l». Davanti ad а, о, у, и è un po' più scura (come la «l» inglese di «milk»); davanti a і, я, ю, є, ь è morbida, quasi come la «gl» di «gli».", ex:[["ла`мпа","lampada"],["лі`то","estate"]]},
  {up:"П", lo:"п", name:"пе", tr:"p", ipa:"p", g:3, sound:"La «p» italiana, senza soffio. Sembra la lettera greca pi.", ex:[["парк","parco"],["пи`во","birra"]]},
  {up:"Ф", lo:"ф", name:"еф", tr:"f", ipa:"f", g:3, sound:"La «f». Compare soprattutto in parole straniere.", ex:[["фо`то","foto"],["футбо`л","calcio"]]},
  {up:"З", lo:"з", name:"зе", tr:"z", ipa:"z", g:3, sound:"Sembra un 3. È una «s» sonora, come in «rosa» pronunciato al nord, o la «z» inglese di «zoo». NON è la «z» di «pizza» (quella è Ц).", ex:[["зима`","inverno"],["за`втра","domani"]]},
  // gruppo 4: nuove lettere (2)
  {up:"Ж", lo:"ж", name:"же", tr:"ž", ipa:"ʒ", g:4, sound:"La «j» francese di «jour», o la «s» di «garage» e «visione». Immagina uno «sc» di «scena» con la voce.", ex:[["жа`ба","rana"],["лі`жко","letto"]]},
  {up:"Ш", lo:"ш", name:"ша", tr:"š", ipa:"ʃ", g:4, sound:"Lo «sc» di «scena», un po' più duro.", ex:[["шко`ла","scuola"],["шокола`д","cioccolato"]]},
  {up:"Щ", lo:"щ", name:"ща", tr:"šč", ipa:"ʃt͡ʃ", g:4, sound:"Due suoni in uno: «sc» di «scena» + «c» di «ciao», come «fresh cheese» detto veloce. In ucraino si pronunciano davvero entrambi.", ex:[["борщ","boršč, zuppa di barbabietola"],["що","che cosa"]]},
  {up:"Ч", lo:"ч", name:"че", tr:"č", ipa:"t͡ʃ", g:4, sound:"La «c» dolce di «ciao», leggermente più dura che in italiano.", ex:[["чай","tè"],["час","tempo"]]},
  {up:"Ц", lo:"ц", name:"це", tr:"ts", ipa:"t͡s", g:4, sound:"La «z» sorda di «pizza» e «zio».", ex:[["цу`кор","zucchero"],["ціна`","prezzo"]]},
  {up:"Й", lo:"й", name:"йот", tr:"j", ipa:"j", g:4, sound:"Una «i» brevissima, come quella di «noi» o «ieri». Forma dittonghi: «мій» ≈ «mii», «чай» ≈ «ciai».", ex:[["мій","mio"],["край","terra, regione"]]},
  // gruppo 5: vocali «iotate» e segni
  {up:"Я", lo:"я", name:"я", tr:"ja", ipa:"jɑ", g:5, sound:"«ja» come in «iato». Dopo una consonante la ammorbidisce invece di aggiungere la «j». Da sola significa «io».", ex:[["я","io"],["я`блуко","mela"]]},
  {up:"Ю", lo:"ю", name:"ю", tr:"ju", ipa:"ju", g:5, sound:"«ju» come in «iuta» o nell'inglese «you». Dopo una consonante la ammorbidisce.", ex:[["Ю`лія","Giulia"],["люблю`","amo"]]},
  {up:"Є", lo:"є", name:"є", tr:"je", ipa:"jɛ", g:5, sound:"«je» come in «ieri». Da sola significa «c'è / è / ha».", ex:[["Євро`па","Europa"],["є","c'è"]]},
  {up:"Ї", lo:"ї", name:"ї", tr:"ji", ipa:"ji", g:5, sound:"«ji» come in «iena». Esiste solo in ucraino: è la lettera simbolo della lingua!", ex:[["Украї`на","Ucraina"],["ї`жа","cibo"]]},
  {up:"Ь", lo:"ь", name:"м'яки`й знак", tr:"ʼ", ipa:"ʲ", g:5, sound:"Segno molle: non ha suono. Rende «morbida» la consonante prima, un po' come la differenza tra «n» e «gn» o tra «l» e «gl».", ex:[["сіль","sale"],["Львів","Leopoli"]]}
];

// L'ordine ufficiale dell'alfabeto (33 lettere)
window.ALPHABET_ORDER = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ";

window.ALPHA_LESSONS = [
  {g:1, title:"Amici veri", sub:"7 lettere che sembrano e suonano come le nostre",
   intro:"Partiamo dal facile: queste lettere hanno la stessa forma e lo stesso suono del nostro alfabeto. Con sole 7 lettere puoi già leggere «мама», «тато» e «так».",
   words:[["ма`ма","mamma"],["та`то","papà"],["кіт","gatto"],["так","sì"],["там","là"],["ко`ма","virgola"],["мак","papavero"],["а`том","atomo"],["мета`","obiettivo"]]},
  {g:2, title:"Falsi amici", sub:"7 lettere che sembrano latine ma ingannano",
   intro:"Il trucco più importante: В è una «v», Н è una «n», Р è una «r», С è una «s», Х è una «kh», У è una «u». И è una «i» chiusa. Ripeti ad alta voce: «вино» si legge «vyno», non «buho»!",
   words:[["ка`ва","caffè"],["вино`","vino"],["сон","sonno, sogno"],["рука`","mano"],["сир","formaggio"],["ха`та","casa (rustica)"],["вікно`","finestra"],["теа`тр","teatro"],["метро`","metropolitana"],["рестора`н","ristorante"],["сестра`","sorella"],["мі`сто","città"]]},
  {g:3, title:"Lettere nuove I", sub:"Б Г Ґ Д Л П Ф З",
   intro:"Forme nuove, ma suoni quasi tutti familiari. L'unica vera sfida è Г, che è una «h» sonora: allenala dicendo «голова» (testa) con la gola rilassata.",
   words:[["бана`н","banana"],["голова`","testa"],["вода`","acqua"],["до`бре","bene"],["ла`мпа","lampada"],["парк","parco"],["фо`то","foto"],["зима`","inverno"],["лі`то","estate"],["лимо`н","limone"],["хліб","pane"],["пи`во","birra"],["ґа`нок","veranda"]]},
  {g:4, title:"Lettere nuove II", sub:"Ж Ш Щ Ч Ц Й",
   intro:"Le sibilanti e le affricate. Buona notizia: Ч (c di ciao), Ц (z di pizza) e Ш (sc di scena) esistono già in italiano. Щ è solo Ш+Ч insieme.",
   words:[["чай","tè"],["борщ","boršč"],["шко`ла","scuola"],["цу`кор","zucchero"],["шокола`д","cioccolato"],["що","che cosa"],["ще","ancora"],["чолові`к","uomo, marito"],["кі`шка","gatta"],["лі`жко","letto"],["мій","mio"],["дру`жба","amicizia"]]},
  {g:5, title:"Vocali iotate e segni", sub:"Я Ю Є Ї Ь e l'apostrofo",
   intro:"Я, Ю, Є, Ї sono vocali con una «j» incorporata. Il segno molle Ь non si pronuncia ma ammorbidisce la consonante prima. L'apostrofo (м'ясо) invece impedisce l'ammorbidimento: si legge «m-jaso», con una piccola pausa.",
   words:[["я`блуко","mela"],["Украї`на","Ucraina"],["Євро`па","Europa"],["ї`жа","cibo"],["Ю`лія","Giulia"],["сіль","sale"],["день","giorno"],["м'я`со","carne"],["сім'я`","famiglia"],["Ки`їв","Kyiv"],["Львів","Leopoli"],["дя`кую","grazie"]]}
];
