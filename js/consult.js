/* Sezioni da consultare: verbi, frasi frequenti, dizionario, ucraino e russo, metodo. */
window.CONSULT = (() => {
'use strict';
let A = null;
const V = () => window.VERBS || [];
const FQ = () => window.FREQUENT || [];
const RU = () => window.RUSSIAN || [];

/* ---------- dizionario ---------- */
let IDX = null;
// forma latina «tollerante»: dyakuyu, djakuju, diakuiu → stessa chiave
const latin = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['ʼ’]/g, '')
  .replace(/kh/g, 'h').replace(/zh/g, 'z').replace(/sh/g, 's').replace(/ch/g, 'c').replace(/ts/g, 'c').replace(/g/g, 'h')
  .replace(/[yi](?=[aeiou])/g, 'j').replace(/j/g, '').replace(/y/g, 'i').replace(/[^a-z ]/g, '');
function index() {
  if (IDX) return IDX;
  const out = [], seen = new Set();
  const add = (uk, it, src) => { if (!uk || !it) return; const k = A.norm(uk) + '|' + String(it).toLowerCase(); if (seen.has(k)) return; seen.add(k); out.push({uk, it, src, n: A.norm(uk), t: latin(A.tr(A.plain(uk))), i: String(it).toLowerCase()}); };
  A.UNITS.forEach(u => { (u.words || []).forEach(w => add(w.uk, w.it, `Unità ${u.id}`)); (u.phrases || []).forEach(w => add(w.uk, w.it, `Unità ${u.id} · frase`)); });
  (window.EXTRA ? EXTRA.packs() : []).forEach(p => (p.words || []).forEach(w => add(w.uk, w.it, p.title)));
  V().forEach(v => { add(v.ipf, v.it + (v.pf ? ' (imperf.)' : ''), 'Verbi'); if (v.pf) add(v.pf, v.it + ' (perf.)', 'Verbi'); });
  A.PB.forEach(c => (c.items || []).forEach(w => add(w.uk, w.it, 'Frasario · ' + c.cat)));
  FQ().forEach(c => (c.items || []).forEach(w => add(w.uk, w.it, 'Frasi frequenti · ' + c.cat)));
  (window.EXTRA ? EXTRA.stories() : []).forEach(s => (s.gloss || []).forEach(g => add(g.uk, A.plain(g.it), 'Lettura ' + s.id)));
  A.AL.forEach(l => l.words.forEach(([uk, it]) => add(uk, it, 'Alfabeto')));
  return (IDX = out);
}
function vDizionario() {
  const n = index().length;
  A.app.innerHTML = `<h1>Dizionario</h1><p class="lead">Tutte le ${n} parole ed espressioni dell'app in un posto solo. Cerca in italiano, in ucraino o in caratteri latini (per esempio «dyakuyu» o «djakuju»).</p>
  <input class="inp" id="dq" placeholder="Cerca…" aria-label="Cerca nel dizionario" style="max-width:520px" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="small muted" id="dn" style="margin:8px 0 14px"></div><div class="lines" id="dl"></div>`;
  const inp = A.$('#dq');
  const draw = () => {
    const raw = inp.value.trim().toLowerCase(), q = A.norm(raw), qt = latin(raw);
    if (!raw) { A.$('#dn').textContent = 'Scrivi almeno due lettere.'; A.$('#dl').innerHTML = ''; return; }
    if (raw.length < 2) return;
    const cyr = /[а-яієїґ]/i.test(raw);
    const score = e => {
      if (cyr) return e.n === q ? 0 : e.n.startsWith(q) ? 1 : e.n.includes(q) ? 2 : 9;
      const t = e.t, it = e.i;
      if (new RegExp('(^|[^a-zà-ù])' + raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-zà-ù]|$)').test(it)) return 0;
      if (it.includes(raw)) return 2;
      return t === qt ? 1 : t.startsWith(qt) ? 1.5 : t.includes(qt) ? 3 : 9;
    };
    const res = index().map(e => [score(e), e]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].uk.length - b[1].uk.length).slice(0, 120).map(x => x[1]);
    A.$('#dn').textContent = res.length ? `${res.length === 120 ? 'Primi 120 risultati' : res.length + ' risultati'}` : 'Nessun risultato.';
    A.$('#dl').innerHTML = res.map((e, k) => `<div class="line" style="grid-template-columns:minmax(0,1fr) auto auto"><div><div class="uk">${A.say(e.uk)}</div>${A.S.settings.translit ? `<div class="tr">${A.escT(A.tr(e.uk))}</div>` : ''}<div class="it">${A.escT(A.st(e.it))} <span class="small muted">· ${A.esc(e.src)}</span></div></div>${A.spk(e.uk)}<button class="btn ghost sm" data-addw="${k}" title="Aggiungi al ripasso">+ ripasso</button></div>`).join('');
    A.$$('[data-addw]').forEach(b => b.onclick = () => { const e = res[+b.dataset.addw]; const n = A.addCards([{uk: e.uk, it: A.plain(e.it)}], 'diz'); A.toast(n ? 'Aggiunta al ripasso' : 'È già nel ripasso'); A.header(); });
  };
  inp.oninput = draw;
  setTimeout(() => inp.focus(), 50);
}

/* ---------- verbi ---------- */
function verbTable(v) {
  const P = ['я', 'ти', 'він/вона', 'ми', 'ви', 'вони'];
  const col = a => (a || []).map(x => A.say(x)).join('');
  const rows = P.map((p, i) => `<tr><td class="muted">${p}</td><td>${v.pres && v.pres[i] ? A.say(v.pres[i]) : ''}</td><td>${v.fut && v.fut[i] ? A.say(v.fut[i]) : ''}</td></tr>`).join('');
  return `<div class="vdet"><div class="tw"><table><thead><tr><th></th><th>Presente (${A.escT(A.st(v.ipf))})</th><th>${v.pf ? `Futuro perfettivo (${A.escT(A.st(v.pf))})` : 'Futuro'}</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="tw"><table><thead><tr><th>Passato</th><th>Imperativo${v.impAsp ? ` (${v.impAsp === 'pf' ? 'perfettivo' : 'imperfettivo'})` : ''}</th></tr></thead><tbody><tr><td>${(v.past || []).map((x, i) => `<div><span class="muted small">${['lui', 'lei', 'neutro', 'plurale'][i]}</span> ${A.say(x)}</div>`).join('')}</td><td>${(v.imp || []).map((x, i) => `<div><span class="muted small">${['ти', 'ви'][i]}</span> ${A.say(x)}</div>`).join('')}</td></tr></tbody></table></div>
    ${v.ex ? `<div class="exb">${A.spk(v.ex.uk)}<div><div class="uk">${A.say(v.ex.uk)}</div><div class="small muted">${A.escT(v.ex.it)}</div></div></div>` : ''}
    ${v.note ? `<p class="small">${A.rich(A.escT(v.note))}</p>` : ''}</div>`;
}
function vVerbi() {
  const L = V();
  A.app.innerHTML = `<h1>Verbi</h1><p class="lead">${L.length} verbi tra i più frequenti, in ordine di frequenza, con la coppia aspettuale (imperfettivo / perfettivo), le forme principali e la reggenza. Tocca un verbo per aprire la tabella.</p>
  <p class="small muted">L'imperfettivo indica l'azione in corso, abituale o ripetuta; il perfettivo l'azione compiuta, con un risultato. Il perfettivo non ha presente: la sua forma «presente» è un futuro. Vedi anche Grammatica › Aspetto verbale.</p>
  <input class="inp" id="vq" placeholder="Cerca un verbo in italiano o in ucraino…" aria-label="Cerca un verbo" style="max-width:480px;margin:6px 0 16px" autocomplete="off">
  <div id="vl"></div>`;
  if (!L.length) { A.$('#vl').innerHTML = '<p class="muted">La tabella dei verbi non è stata caricata.</p>'; return; }
  const draw = () => {
    const raw = A.$('#vq').value.trim().toLowerCase(), q = A.norm(raw);
    const list = L.filter(v => !raw || A.norm(v.ipf).includes(q) || A.norm(v.pf || '').includes(q) || v.it.toLowerCase().includes(raw));
    A.$('#vl').innerHTML = list.map(v => `<details class="verb"><summary><span class="uk">${A.escT(A.st(v.ipf))}${v.pf ? ` <span class="muted">/</span> ${A.escT(A.st(v.pf))}` : ''}</span> <span class="it">${A.escT(v.it)}</span> <span class="small muted">${A.escT(A.st(v.gov || ''))}</span></summary>${verbTable(v)}</details>`).join('') || '<p class="muted">Nessun verbo trovato.</p>';
    A.$$('#vl details').forEach(d => d.addEventListener('toggle', () => { if (d.open) { const v = list[A.$$('#vl details').indexOf(d)]; A.TTS.say(v.ipf); } }));
  };
  A.$('#vq').oninput = draw;
  draw();
}

/* ---------- frasi frequenti ---------- */
function vFrequenti() {
  const C = FQ();
  A.app.innerHTML = `<h1>Frasi frequenti</h1><p class="lead">Le espressioni che ricorrono di continuo nella lingua parlata, da imparare come blocchi interi: reagire, collegare il discorso, chiedere, rispondere. Una buona parte della lingua quotidiana è fatta di questi pezzi pronti.</p><nav class="gidx" id="fqn"></nav><div id="fql"></div>`;
  if (!C.length) { A.$('#fql').innerHTML = '<p class="muted">Le frasi frequenti non sono state caricate.</p>'; return; }
  A.$('#fqn').innerHTML = C.map((c, i) => `<a href="#" data-j="${i}">${A.esc(c.cat)}</a>`).join('');
  A.$$('#fqn [data-j]').forEach(a => a.onclick = e => { e.preventDefault(); A.$('#fq-' + a.dataset.j).scrollIntoView({behavior: 'smooth'}); });
  A.$('#fql').innerHTML = C.map((c, ci) => `<section id="fq-${ci}" style="margin-bottom:30px"><div class="row" style="margin-bottom:10px"><h2 style="margin:0">${A.esc(c.cat)}</h2><span class="sp"></span><button class="btn ghost sm" data-add="${ci}">Aggiungi al ripasso</button></div><div class="lines">${c.items.map(p => `<div class="line" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="uk">${A.say(p.uk)}</div>${A.S.settings.translit ? `<div class="tr">${A.escT(A.tr(p.uk))}</div>` : ''}<div class="it">${A.escT(p.it)}</div>${p.note ? `<div class="small muted">${A.rich(A.escT(p.note))}</div>` : ''}</div>${A.spk(p.uk)}</div>`).join('')}</div></section>`).join('');
  A.$$('[data-add]').forEach(b => b.onclick = () => { const n = A.addCards(C[+b.dataset.add].items, 'frequenti'); A.toast(n ? `${n} frasi aggiunte al ripasso` : 'Sono già tutte nel ripasso'); A.header(); });
}

/* ---------- ucraino e russo ---------- */
// pagine a sezioni (Ucraino e russo, Kyiv): il russo è in <i lang='ru'> e si ascolta con la voce russa
function vDoc(L, base, h1, lead, id) {
  if (!L.length) { A.app.innerHTML = `<h1>${h1}</h1><p class="muted">Questa sezione non è stata caricata.</p>`; return; }
  const s = L.find(x => x.id === id) || L[0], i = L.indexOf(s);
  const ru = A.TTS.ok && (A.TTS.ru || []).length;
  A.app.innerHTML = `<h1>${h1}</h1><p class="lead">${lead}</p>${ru ? '' : `<p class="small muted">Per ascoltare le frasi russe scarica anche una voce russa: Impostazioni › Accessibilità › Contenuti letti › Voci › Russo (Milena o Yuri).</p>`}<nav class="gidx">${L.map(x => `<a href="#${base}-${A.esc(x.id)}" class="${x === s ? 'on' : ''}">${A.esc(x.title)}</a>`).join('')}</nav><article class="rich" style="max-width:none"><h2>${A.esc(s.title)}</h2>${A.rich(A.st(s.html), true)}</article>
  <div class="row" style="margin-top:22px">${i > 0 ? `<a class="btn ghost sm" href="#${base}-${A.esc(L[i - 1].id)}">← ${A.esc(L[i - 1].title)}</a>` : ''}<span class="sp"></span>${L[i + 1] ? `<a class="btn ghost sm" href="#${base}-${A.esc(L[i + 1].id)}">${A.esc(L[i + 1].title)} →</a>` : ''}</div>`;
}
const vRusso = id => vDoc(RU(), 'russo', 'Ucraino e russo', 'Le differenze principali tra le due lingue, per chi vuole capirle. Le parole russe sono in corsivo: toccale per sentirle con la voce russa.', id);
const vKyiv = id => vDoc(window.KYIV || [], 'kyiv', 'Kyiv: la lingua vera', 'Come si parla davvero a Kyiv: ucraino colloquiale, russo, suržyk, slang, e le frasi che ti diranno in giro. Serve a capire; per parlare usa l\'ucraino standard del corso. Le parole russe sono in corsivo: toccale per sentirle con la voce russa.', id);

/* ---------- metodo ---------- */
function vMetodo() {
  A.app.innerHTML = `<h1>Il metodo</h1><p class="lead">Questa app applica le tecniche che la ricerca sull'apprendimento ha trovato più efficaci, e lascia fuori quelle che fanno sentire produttivi senza esserlo (rileggere, sottolineare, fare punti e serie).</p>
  <div class="rich" style="max-width:820px">
  <h2>Cosa dice la ricerca, e cosa ne fa l'app</h2>
  <h3>Il principio di base: scene e frasi che crescono</h3>
  <p>La prima parte del corso non è fatta di elenchi, tabelle o lettere isolate. È una serie di scene concrete (arrivi a Kyiv, il taxi, il bar, l'hotel, la metro…). In ogni scena una frase che conosci già si allunga di <b>un solo pezzo</b> nuovo, e vedi ogni volta che cosa significa e come si scrive. Tutto il resto della scena è materiale già visto, che torna di continuo. Le lettere arrivano poche alla volta dentro le parole della scena; la grammatica compare solo come breve «Hai notato?», dopo che hai già usato la forma in più frasi. È il modo in cui funziona la memoria: le cose nuove si attaccano a quelle che sai già (apprendimento elaborativo), e un contesto concreto dà più appigli di una regola astratta.</p>
  <h3>1. Richiamare dalla memoria, non rileggere</h3>
  <p>Nella rassegna più citata sulle tecniche di studio (Dunlosky e colleghi, 2013) solo due tecniche ottengono il giudizio di «alta utilità»: <b>mettersi alla prova</b> (practice testing) e <b>distribuire lo studio nel tempo</b> (distributed practice). Rileggere e sottolineare risultano di bassa utilità. Per questo ogni parola nuova, subito dopo essere stata presentata, viene richiamata con domande; e gli esercizi chiedono di produrre la risposta, non di riconoscerla soltanto.</p>
  <h3>2. Ripassare a intervalli crescenti</h3>
  <p>Gli studi sulle lingue straniere confermano il vantaggio della pratica distanziata (meta-analisi di Kim e Webb, 2022). Ogni voce torna dopo 10 minuti, dopo un'ora, il giorno dopo e poi a intervalli sempre più lunghi, calcolati sulla tua valutazione. Il ripasso si inserisce da solo nel percorso quando ci sono voci in scadenza: richiamare una parola quando sta per sfuggire costa fatica, ed è proprio quella fatica che la fissa.</p>
  <h3>3. Prima le parole più frequenti</h3>
  <p>Poche migliaia di famiglie di parole coprono la grande maggioranza di ciò che si ascolta: per capire bene un testo serve conoscere il 95–98% delle parole (Hu e Nation, 2000; Nation, 2006). Per questo le scene partono dalle parole e dalle frasi che servono di più a chi arriva in Ucraina. Gli elenchi di lessico per frequenza restano nella sezione Lessico, facoltativi.</p>
  <h3>4. Parole dentro le frasi</h3>
  <p>Ogni parola arriva con una frase d'esempio e con l'audio. Il contesto mostra come la parola si usa davvero (caso, preposizione, collocazioni) e offre più appigli alla memoria.</p>
  <h3>5. Dall'ucraino all'italiano, poi dall'italiano all'ucraino</h3>
  <p>Riconoscere una parola è più facile che produrla, e allenarsi solo a riconoscere non insegna a parlare (Webb, 2009). Le voci nuove si richiamano prima in direzione ucraino → italiano; man mano che si consolidano, il ripasso chiede sempre più spesso di dirle in ucraino partendo dall'italiano.</p>
  <h3>6. Grammatica spiegata in modo esplicito</h3>
  <p>Per gli adulti, l'insegnamento esplicito delle regole funziona meglio dell'esposizione implicita (meta-analisi di Norris e Ortega, 2000, confermata da studi successivi). Ogni unità spiega le regole in italiano con tabelle ed esempi, e le fa subito applicare negli esercizi.</p>
  <h3>7. Ascoltare leggendo testi comprensibili</h3>
  <p>Leggere e ascoltare insieme testi quasi del tutto comprensibili fa imparare parole nuove e le fa ricordare a distanza di mesi (Webb e Chang, 2015). Ogni unità ha un dialogo e una storia con audio, parole toccabili e domande di comprensione.</p>
  <h3>8. Shadowing</h3>
  <p>Ripetere ad alta voce subito dopo l'audio migliora soprattutto ritmo, intonazione e fluidità. Dialoghi e storie hanno la modalità shadowing, con una pausa dopo ogni battuta.</p>
  <h3>9. Scrivere a mano</h3>
  <p>Gli adulti che imparano caratteri nuovi scrivendoli a mano li riconoscono meglio di chi li digita (Longcamp e colleghi, 2008; Wiley e Rapp, 2021). Per questo l'alfabeto si impara ricalcando e scrivendo a memoria con la Pencil, e ogni unità ha un dettato a mano.</p>
  <h3>10. Alternare le attività</h3>
  <p>Mescolare tipi di esercizio diversi (interleaving) aiuta a distinguere e a ricordare. Il percorso alterna presentazione, richiamo, grammatica, ascolto, lettura, scrittura e ripasso.</p>
  <h3>11. Allenare l'orecchio a parte</h3>
  <p>Capire una conversazione al bar non è come leggere: le parole si fondono, le frasi restano a metà, c'è rumore. Riconoscere le parole nel flusso è un'abilità che si allena da sola, ascoltando molto e prima di leggere. Per questo le conversazioni della sezione Ascolto si fanno in quest'ordine: senza testo con domande sul senso, poi sui dettagli, poi con il testo, infine di nuovo senza testo e più veloci, con il rumore di un bar. Velocità e rumore crescono con il livello. Le voci sono sintetiche: appena puoi, affianca registrazioni di persone vere.</p>

  <h2>Come usare le tue ore</h2>
  <ul>
    <li><b>Apri Studia e premi Continua.</b> L'ordine è già quello giusto: non devi decidere niente. Puoi fare un passo o cento di fila.</li>
    <li><b>Parla ad alta voce</b> (anche sottovoce, in aereo): ogni parola, ogni frase, ogni battuta del dialogo.</li>
    <li><b>Valutati con onestà</b> nel ripasso: gli intervalli dipendono da questo.</li>
    <li><b>Fai pause e dormi.</b> Dopo 45–60 minuti una pausa breve aiuta la concentrazione, e il sonno consolida ciò che hai studiato: dopo una notte ricorderai meglio.</li>
    <li><b>Usa le sezioni di consultazione</b> quando ti serve qualcosa subito: frasario per situazioni, frasi frequenti, verbi, grammatica, dizionario.</li>
  </ul>

  <h2>Prima di partire</h2>
  <ul>
    <li>Apri l'app con la rete, aggiungila alla schermata Home (Condividi › Aggiungi alla schermata Home) e aprila una volta dall'icona: da lì funziona anche in modalità aereo.</li>
    <li>Scarica la voce ucraina: Impostazioni › Accessibilità › Contenuti letti › Voci › Ucraino › Lesya (meglio la versione «Migliorata»).</li>
    <li>Prova in modalità aereo prima del volo.</li>
    <li>Il progresso resta sull'iPad. Ogni tanto salva una copia in File da Progressi (pulsante «Salva una copia»).</li>
  </ul>

  <h2>Fonti</h2>
  <ul class="small">
    <li>Dunlosky, J. et al. (2013). Improving students' learning with effective learning techniques. <i>Psychological Science in the Public Interest</i>, 14(1), 4–58.</li>
    <li>Kim, S. K. e Webb, S. (2022). The effects of spaced practice on second language learning: A meta-analysis. <i>Language Learning</i>.</li>
    <li>Hu, M. e Nation, P. (2000). Unknown vocabulary density and reading comprehension. <i>Reading in a Foreign Language</i>, 13(1). Nation, P. (2006). How large a vocabulary is needed for reading and listening? <i>Canadian Modern Language Review</i>, 63(1).</li>
    <li>Webb, S. (2009). The effects of receptive and productive learning of word pairs on vocabulary knowledge. <i>RELC Journal</i>, 40(3).</li>
    <li>Norris, J. e Ortega, L. (2000). Effectiveness of L2 instruction: A research synthesis and quantitative meta-analysis. <i>Language Learning</i>, 50(3).</li>
    <li>Webb, S. e Chang, A. (2015). Second language vocabulary learning through extensive reading with audio support. <i>Language Teaching Research</i>, 19(6).</li>
    <li>Longcamp, M. et al. (2008). Learning through hand- or typewriting influences visual recognition of new graphic shapes. <i>Journal of Cognitive Neuroscience</i>, 20(5). Wiley, R. e Rapp, B. (2021). The effects of handwriting experience on literacy learning. <i>Psychological Science</i>, 32(7).</li>
  </ul></div>`;
}

function route(h) {
  let m;
  if (h === 'dizionario') vDizionario();
  else if (h === 'verbi') vVerbi();
  else if (h === 'frequenti') vFrequenti();
  else if (h === 'russo') vRusso();
  else if ((m = h.match(/^russo-([\w-]+)$/))) vRusso(m[1]);
  else if (h === 'kyiv') vKyiv();
  else if ((m = h.match(/^kyiv-([\w-]+)$/))) vKyiv(m[1]);
  else if (h === 'metodo') vMetodo();
  else return false;
  return true;
}
function init(api) { A = api; }
return {init, route};
})();
