/* Percorso guidato: tutto il corso come un'unica sequenza di passi, uno alla volta.
   L'ordine segue i principi dell'apprendimento efficace:
   - presentazione in contesto (parola + frase d'esempio + audio), poi richiamo immediato;
   - ripasso dilazionato che si inserisce da solo quando ci sono voci in scadenza (pratica distribuita);
   - grammatica esplicita, subito seguita da esercizi;
   - lettura e ascolto di testi comprensibili, shadowing, scrittura a mano. */
window.PATH = (() => {
'use strict';
let A = null, X = null, STEPS = null;
const REVIEW_AT = 12;          // voci in scadenza che fanno partire un ripasso prima del passo nuovo
const P = () => A.S.path || (A.S.path = {done: {}});
const chunk = (a, n) => { const o = []; for (let i = 0; i < a.length; i += n) o.push(a.slice(i, i + n)); return o; };

/* ---------- costruzione della sequenza ---------- */
function lexGroups() {
  const f = window.FREQ_WORDS || [], t = window.VOCAB_PLUS || [], out = [];
  for (let i = 0; i < Math.max(f.length, t.length); i++) { if (f[i]) out.push(f[i]); if (t[i]) out.push(t[i]); }
  return out.filter(p => p && p.words && p.words.length);
}
function build() {
  const S = [], add = s => { s.n = S.length; S.push(s); };
  const SCN = window.SC ? SC.all() : [], useScenes = SCN.length >= 40;
  if (useScenes) SCN.forEach(sc => {
    const sec = `Parte 1 · ${sc.chapter} · scena ${sc.n} di ${SCN.length}`;
    add({id: `sc-${sc.id}`, kind: 'scene', sc, sec, title: sc.title});
    if ((sc.build || []).length || sc.focus) add({id: `sc-${sc.id}-b`, kind: 'sbuild', sc, sec, title: 'La frase che cresce'});
    if ((sc.practice || []).length) add({id: `sc-${sc.id}-p`, kind: 'spractice', sc, sec, title: 'Nella situazione'});
  });
  if (!useScenes) A.AL.forEach(l => {
    const sec = `Alfabeto · lezione ${l.g} di ${A.AL.length}: ${l.title}`;
    add({id: `a${l.g}`, kind: 'alphaIntro', g: l.g, sec, title: l.title});
    A.AB.filter(x => x.g === l.g).forEach(L => add({id: `a${l.g}-${L.up}`, kind: 'letter', L, g: l.g, sec, title: `La lettera ${L.up} ${L.lo}`}));
    add({id: `a${l.g}-read`, kind: 'alphaRead', g: l.g, sec, title: 'Leggi parole intere'});
    add({id: `a${l.g}-quiz`, kind: 'alphaQuiz', g: l.g, sec, title: 'Verifica della lezione'});
  });
  const lex = [], units = useScenes ? A.UNITS.filter(u => u.id > 16) : A.UNITS, first = Math.min(3, units.length - 1), slots = Math.max(1, units.length - first);
  const lexAt = {}; lex.forEach((p, k) => { const ui = first + Math.floor(k * slots / lex.length); (lexAt[ui] = lexAt[ui] || []).push(p); });
  units.forEach((u, i) => {
    const sec = `Unità ${u.id} di ${A.UNITS.length} · ${u.titleIt}`, b = 'u' + u.id;
    add({id: b, kind: 'unitIntro', u, sec, title: u.title});
    if (u.dialogue && (u.dialogue.lines || []).length) add({id: `${b}-d`, kind: 'dialogue', u, sec, title: 'La scena: ' + (u.dialogue.title || '')});
    const ws = chunk(u.words || [], 5); ws.forEach((w, k) => add({id: `${b}-w${k}`, kind: 'learn', items: w, u, sec, title: `Parole nuove, dentro le frasi · ${k + 1} di ${ws.length}`, src: 'u' + u.id}));
    const ph = chunk(u.phrases || [], 5); ph.forEach((w, k) => add({id: `${b}-p${k}`, kind: 'learn', items: w, u, sec, phrases: true, title: `Frasi fatte · gruppo ${k + 1} di ${ph.length}`, src: 'u' + u.id}));
    (u.grammar || []).forEach((g, k) => add({id: `${b}-g${k}`, kind: 'grammar', g, u, sec, title: g.title, sub: `Grammatica ${k + 1} di ${u.grammar.length}`}));
    add({id: `${b}-x`, kind: 'exercises', u, sec, title: 'Esercizi dell\'unità'});
    const story = X.stories().find(s => s.unit === u.id);
    if (story) add({id: `${b}-s`, kind: 'story', story, u, sec, title: 'Lettura: ' + story.title});
    add({id: `${b}-h`, kind: 'hand', u, sec, title: 'Dettato a mano'});
    if (u.culture) add({id: `${b}-c`, kind: 'culture', u, sec, title: 'Cultura'});
    if (window.LISTEN) LISTEN.all().filter(c => c.after === u.id).forEach(c => add({id: `${b}-l-${c.id}`, kind: 'listen', c, u, sec, title: 'Ascolto: ' + c.title}));
    (lexAt[i] || []).forEach(p => { const ch = chunk(p.words, 5); ch.forEach((w, k) => add({id: `L-${p.id}-${k}`, kind: 'learn', items: w, pack: p, sec: `Lessico · ${p.title}`, title: `${p.title} · gruppo ${k + 1} di ${ch.length}`, src: 'pk-' + p.id})); });
  });
  return S;
}
const steps = () => STEPS || (STEPS = build());
const isDone = s => !!P().done[s.id];
const current = () => steps().find(s => !isDone(s)) || null;
function markDone(s) { P().done[s.id] = 1; A.save(); }

/* ---------- stato usato dalle altre pagine ---------- */
function unitProg(id) { const ss = steps().filter(s => s.u && s.u.id === id); return ss.length ? ss.filter(isDone).length / ss.length : 0; }
function sceneProg(id) { const ss = steps().filter(s => s.sc && s.sc.id === id); return ss.length ? ss.filter(isDone).length / ss.length : 0; }
function alphaProg() { const ss = steps().filter(s => s.g); return ss.length ? ss.filter(isDone).length / ss.length : 0; }
function curUnit() { const c = current(); return c ? (c.u ? c.u.id : c.g ? 0 : (steps().slice(0, c.n).reverse().find(s => s.u) || {u: {id: 0}}).u.id) : 99; }
function nextInfo() { const c = current(); return c ? {label: `${c.sec} · ${A.plain(c.title)}`, href: '#studio', unit: c.u || null} : null; }
function stats() { const ss = steps(); return {done: ss.filter(isDone).length, total: ss.length}; }

/* ---------- vista ---------- */
let ready = false, view = null;
function frame(s, title, opt = {}) {
  const st = stats(), due = A.dueIds().length;
  A.app.innerHTML = `<div class="study">
    <div class="shead"><span class="ssec">${A.escT(A.st(opt.sec || (s ? s.sec : 'Ripasso')))}</span><span class="sp"></span><a href="#corso" class="small">Mappa del corso</a></div>
    <div class="sprog" title="${st.done} passi su ${st.total}"><i style="width:${st.total ? st.done / st.total * 100 : 0}%"></i></div>
    <div class="small muted">${s ? `Passo ${s.n + 1} di ${st.total}` : `${st.done} ${st.done === 1 ? "passo fatto" : "passi fatti"} su ${st.total}`}${due ? ` · ${due} ${due === 1 ? 'voce' : 'voci'} da ripassare` : ''}${s && isDone(s) ? ' · già fatto' : ''}</div>
    ${opt.sub ? `<div class="ssub">${A.esc(opt.sub)}</div>` : ''}
    <h1 class="stitle">${title}</h1>
    <div id="sbox"></div>
    <div class="sfoot"><button class="btn ghost sm" id="sback" ${s && s.n ? '' : 'hidden'}>← Passo precedente</button><span class="sp"></span><button class="btn ghost sm" id="sskip" ${s ? '' : 'hidden'}>Salta questo passo</button><button class="btn y" id="snext">Continua →</button></div>
  </div>`;
  if (s) {
    A.$('#sback').onclick = () => { location.hash = '#passo-' + steps()[s.n - 1].id; };
    A.$('#sskip').onclick = () => advance(s);
  }
  A.$('#snext').onclick = () => { if (ready) advance(s); };
  return A.$('#sbox');
}
function setReady(on, label) {
  ready = on;
  const b = A.$('#snext'); if (!b) return;
  b.hidden = !on; if (label) b.textContent = label;
  if (on) { A.setKey(e => { if (e.key === 'Enter' && !(e.target.closest && e.target.closest('input,textarea,button'))) { e.preventDefault(); b.click(); } }); }
}
function advance(s) {
  A.TTS.stop(); A.setKey(null);
  if (s) markDone(s);
  if (location.hash !== '#studio') location.hash = '#studio'; else show();
  window.scrollTo(0, 0);
}
function show(id) {
  A.TTS.stop(); A.setKey(null);
  let s = id ? steps().find(x => x.id === id) : null;
  if (!s) {
    const due = A.dueIds().length, p = P();
    if (due >= REVIEW_AT && !(p.revLater > Date.now())) return review(due);
    s = current();
    if (s && due && s.kind === 'unitIntro' && !(p.revLater > Date.now())) return review(due); // a inizio unità si svuota il ripasso
  }
  if (!s) return finished();
  const box = frame(s, title(s), {sub: s.sub});
  setReady(true);
  (R[s.kind] || R.fallback)(s, box);
}
function title(s) {
  if (s.kind === 'unitIntro') return `Unità ${s.u.id}: ${A.say(s.u.title)}`;
  if (s.kind === 'grammar') return A.rich(A.escT(A.st(s.title)));
  if (s.kind === 'story') return 'Lettura: ' + A.say(s.story.title);
  return A.escT(A.st(s.title));
}
function review(due) {
  const box = frame(null, 'Ripasso', {sec: 'Ripasso dilazionato'});
  setReady(false);
  const ids = A.dueIds().sort((a, b) => A.S.cards[a].due - A.S.cards[b].due).slice(0, 40);
  box.innerHTML = `<p class="small muted" style="margin-top:0">${due} ${due === 1 ? 'voce è' : 'voci sono'} in scadenza: si ripassano prima di aggiungere materiale nuovo. Richiamare dalla memoria al momento giusto è ciò che fissa le parole a lungo termine.</p><div id="rv"></div>`;
  A.srs(ids, true, A.$('#rv', box), {onEnd: () => show(), onStop: () => { P().revLater = Date.now() + 15 * 60000; A.save(); show(); }});
}
function finished() {
  const box = frame(null, 'Percorso completato', {sec: 'Fine del corso'});
  A.$('#snext').hidden = true;
  box.innerHTML = `<div class="rich"><p>Hai fatto tutti i passi del corso. Da qui in avanti:</p><ul><li><b>Ripasso</b>: continua a farlo, le voci tornano a intervalli sempre più lunghi.</li><li><b>Letture</b>: rileggi le storie in modalità lenta e fai shadowing.</li><li><b>Frasario</b> e <b>Frasi frequenti</b>: aggiungi al ripasso le situazioni che ti servono nel viaggio.</li><li><b>Scrittura</b>: dettati di parole per mantenere la mano.</li></ul></div>`;
}

/* ---------- i tipi di passo ---------- */
const poolFor = s => {
  const base = s.pack ? s.pack.words : s.phrases ? (s.u.phrases || []) : (s.u ? s.u.words || [] : []);
  if (base.length >= 8) return base;
  return s.phrases ? A.UNITS.flatMap(u => u.phrases || []) : base.concat(A.UNITS.flatMap(u => u.words || []).slice(0, 200));
};
const R = {
  scene(s, box) { SC.scene(s.sc, box, setReady); },
  sbuild(s, box) { SC.build(s.sc, box, setReady); },
  spractice(s, box) { SC.practice(s.sc, box, setReady); },

  fallback(s, box) { box.innerHTML = '<p class="muted">Passo non disponibile.</p>'; },

  alphaIntro(s, box) {
    const l = A.AL.find(x => x.g === s.g), letters = A.AB.filter(x => x.g === s.g);
    box.innerHTML = `<p class="lead">${A.rich(A.escT(l.intro))}</p>
      <div class="glyphrow">${letters.map(L => `<span class="say" data-say="${A.esc(L.name)}">${L.up}${L.lo}</span>`).join('')}</div>
      <div class="howto"><b>Come si svolge.</b><ol><li>Una lettera alla volta: la vedi, la ascolti, leggi due parole d'esempio.</li><li>Puoi ricalcarla una volta con la Pencil (o con il dito), oppure saltare il ricalco; poi la scrivi a memoria, minuscola e maiuscola. Scrivere a mano fissa la forma delle lettere meglio che guardarle.</li><li>Alla fine leggi parole intere e fai una breve verifica. Le parole entrano nel ripasso.</li></ol></div>`;
  },

  letter(s, box) {
    const L = s.L, W = X.W(), now = Date.now();
    const prev = Object.keys(W.L).filter(c => c.toLowerCase() !== L.lo && W.L[c].due <= now).sort((a, b) => W.L[a].box - W.L[b].box).slice(0, 2);
    const q = [{t: 'new', ch: L.lo}, {t: 'new', ch: L.up}, {t: 'mem', ch: L.lo}];
    prev.forEach(c => q.splice(2, 0, {t: 'mem', ch: c}));
    q.push({t: 'mem', ch: L.up});
    setReady(false);
    box.innerHTML = `<p class="small muted" style="margin-top:0">Ascolta il nome e il suono, leggi gli esempi ad alta voce, poi scrivi la minuscola e la maiuscola a memoria (il ricalco prima è facoltativo). Si scrive anche con il dito.</p><div id="wr"></div>`;
    X.runWrite(A.$('#wr', box), q, {title: `Scrittura · ${L.up} ${L.lo}`, onQuit: () => show(s.id), onDone: rb => { rb.innerHTML = ''; setReady(true); }});
    const quit = A.$('#quit', box); if (quit) quit.textContent = 'Ricomincia';
  },

  alphaRead(s, box) {
    const l = A.AL.find(x => x.g === s.g);
    box.innerHTML = `<p>Queste parole usano solo lettere che conosci. Leggile ad alta voce <b>prima</b> di ascoltarle, poi tocca la riga per controllare pronuncia e significato.</p>
      <div class="words">${l.words.map(([uk, it]) => `<div class="w reveal">${A.spk(uk)}<div><span class="uk">${A.escT(A.st(uk))}</span><span class="hid"><span class="tr">${A.escT(A.tr(uk))}</span> <span class="it">${A.escT(it)}</span></span></div></div>`).join('')}</div>`;
  },

  alphaQuiz(s, box) {
    const l = A.AL.find(x => x.g === s.g), letters = A.AB.filter(x => x.g === s.g);
    const seen = A.AL.filter(x => x.g <= s.g).flatMap(x => x.words);
    setReady(false);
    A.runner(box, A.alphaQuiz(letters, seen.filter(w => l.words.includes(w) || Math.random() < .3), letters.length, 6), {title: `Verifica · lezione ${s.g}`, onQuit: () => show(s.id),
      onDone: (sc, rb) => {
        const a = A.S.alpha[s.g] || (A.S.alpha[s.g] = {best: 0, done: false}); a.best = Math.max(a.best, sc);
        if (sc >= 0.8) a.done = true;
        A.addCards(l.words.map(([uk, it]) => ({uk, it})), 'abc', 10); A.save(); A.header();
        rb.innerHTML = sc >= 0.8 ? '<p class="small muted">Lezione superata. Le parole sono entrate nel ripasso.</p>' : `<p class="small muted">Sotto l'80%: conviene rifarla prima di andare avanti.</p><button class="btn ghost" id="rq">Rifai la verifica</button>`;
        const rq = A.$('#rq'); if (rq) rq.onclick = () => show(s.id);
        setReady(true);
      }});
  },

  unitIntro(s, box) {
    const u = s.u, ss = steps().filter(x => x.u === u && x !== s);
    box.innerHTML = `<p class="lead"><b>${A.esc(u.titleIt)}.</b> ${A.esc(u.goal || '')}</p>
      <div class="howto"><b>In questa unità, in quest'ordine:</b><ol>${ss.map(x => `<li>${A.escT(A.st(x.title))}</li>`).join('')}</ol></div>
      <p class="small muted">Leggi e ripeti tutto ad alta voce. Il ripasso delle voci in scadenza si inserisce da solo tra un passo e l'altro.</p>`;
  },

  learn(s, box) {
    const items = s.items; let i = 0;
    setReady(false);
    const present = () => {
      const w = items[i], e = X.example(w);
      if (e) { // la frase prima della parola
        const lemma = A.norm(w.uk), stem = lemma.slice(0, Math.max(3, Math.min(lemma.length - 2, 5)));
        const html = A.escT(A.st(e.uk)).split(/(\s+)/).map(t => !lemma.includes(' ') && A.norm(t).startsWith(stem) ? `<mark>${t}</mark>` : t).join('');
        box.innerHTML = `<div class="learn"><div class="small muted">${i + 1} di ${items.length} · ascolta la frase, poi ripetila</div>
          <div class="lsent"><span class="say" data-say="${A.esc(A.plain(e.uk))}">${html}</span></div>${A.trl(e.uk)}
          <div class="lit">${A.escT(e.it)}</div>
          <div class="lex"><div><span class="small muted">La parola nuova:</span> <b class="uk">${A.say(w.uk)}</b> <span class="muted">· ${A.escT(w.it)}</span></div></div>
          <div class="row" style="margin-top:22px"><button class="btn ghost sm" id="rep">${A.SPK} Riascolta</button><button class="btn ghost sm" id="wbw">Parola per parola</button><span class="sp"></span><button class="btn" id="nx">${i < items.length - 1 ? 'Avanti' : 'Verifica'} ↵</button></div></div>`;
        A.$('#wbw', box).onclick = () => A.TTS.words(e.uk);
        const play = () => A.TTS.seq([e.uk, w.uk], null, 700);
        play();
        A.$('#rep', box).onclick = play;
        const go = () => { if (i < items.length - 1) { i++; present(); } else check(); };
        A.$('#nx', box).onclick = go;
        A.setKey(ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
        return;
      }
      box.innerHTML = `<div class="learn"><div class="small muted">${i + 1} di ${items.length} · ascolta, poi ripeti ad alta voce</div>
        <div class="lw">${A.say(w.uk)}</div>${A.trl(w.uk)}
        <div class="lit">${A.escT(w.it)}</div>
        ${e ? `<div class="lex">${A.spk(e.uk)}<div><div class="uk">${A.say(e.uk)}</div><div class="small muted">${A.escT(e.it)}</div></div></div>` : ''}
        <div class="row" style="margin-top:22px"><button class="btn ghost sm" id="rep">${A.SPK} Riascolta</button><span class="sp"></span><button class="btn" id="nx">${i < items.length - 1 ? 'Avanti' : 'Verifica'} ↵</button></div></div>`;
      const play = () => A.TTS.seq([w.uk, e && e.uk].filter(Boolean), null, 700);
      play();
      A.$('#rep', box).onclick = play;
      const go = () => { if (i < items.length - 1) { i++; present(); } else check(); };
      A.$('#nx', box).onclick = go;
      A.setKey(ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
    };
    const check = () => {
      A.setKey(null);
      const pool = poolFor(s), ex = [];
      // 1° giro: completa la frase; 2° giro: ascolta la frase e scegli cosa significa
      items.forEach(w => ex.push(X.cloze(w, items.length >= 4 ? items : pool) || A.vocabEx(w, pool, 0)));
      A.shuffle(items).forEach(w => {
        const e = X.example(w), others = A.shuffle(pool.filter(x => x !== w).map(x => X.example(x)).filter(x => x && e && x.it !== e.it)).slice(0, 2);
        ex.push(e && others.length === 2 ? {kind: 'choice', label: 'Ascolta: che cosa vuol dire?', prompt: `<button class="btn y" data-say="${A.esc(A.plain(e.uk))}">${A.SPK} Ascolta di nuovo</button>`, auto: e.uk, options: A.shuffle([{html: A.escT(e.it), ok: true}, ...others.map(o => ({html: A.escT(o.it), ok: false}))]), after: `<p>${A.say(e.uk)}</p>`} : A.vocabEx(w, pool, 1));
      });
      A.runner(box, ex, {title: 'Richiamo immediato', onQuit: () => show(s.id), onDone: (sc, rb) => {
        A.addCards(items, s.src, 10); A.header();
        rb.innerHTML = `<p class="small muted" style="max-width:520px;margin:0 auto">Queste ${items.length} voci sono nel ripasso: tornano tra 10 minuti, poi tra un'ora, poi domani.</p>`;
        setReady(true);
      }});
    };
    present();
  },

  grammar(s, box) {
    box.innerHTML = `<div class="rich">${A.rich(A.st(s.g.html))}</div>${A.table(s.g.table)}<p class="small muted" style="margin-top:18px">Leggi gli esempi ad alta voce (toccali per ascoltarli). La regola si fissa negli esercizi alla fine dell'unità.</p>`;
  },

  dialogue(s, box) {
    const d = s.u.dialogue;
    box.innerHTML = `<div class="howto"><b>Come lavorarci.</b><ol><li>Prima ascoltalo <b>senza leggere</b>, anche due volte: quanto capisci?</li><li>Poi mostra il testo e riascolta seguendolo; nascondi la traduzione e verifica di capire tutto.</li><li>Shadowing: l'app lascia una pausa dopo ogni battuta e tu la ripeti ad alta voce, imitando ritmo e intonazione.</li></ol></div>
      <div class="row" style="margin:14px 0"><button class="btn y sm" id="pd">${A.SPK} Ascolta</button><button class="btn ghost sm" id="sw">Mostra il testo</button><button class="btn ghost sm" id="sh">Shadowing</button><button class="btn ghost sm" id="ht">Nascondi la traduzione</button></div>
      <div class="blind" id="dw"><div class="lines" id="dl">${d.lines.map(l => `<div class="line"><div class="who">${A.escT(A.st(l.who || ''))}</div><div><div class="uk">${A.say(l.uk)}</div>${A.S.settings.translit ? `<div class="tr">${A.escT(A.tr(l.uk))}</div>` : ''}<div class="it">${A.escT(l.it)}</div></div>${A.spk(l.uk)}</div>`).join('')}</div></div>`;
    A.$('#sw', box).onclick = e => { const on = A.$('#dw', box).classList.toggle('blind'); e.target.textContent = on ? 'Mostra il testo' : 'Nascondi il testo'; };
    const lines = A.$('#dl .line', box);
    const hl = i => { lines.forEach(x => x.classList.remove('now')); if (i >= 0) { lines[i].classList.add('now'); lines[i].scrollIntoView({block: 'nearest', behavior: 'smooth'}); } };
    A.$('#pd', box).onclick = () => A.TTS.seq(d.lines.map(l => l.uk), hl, 500);
    A.$('#sh', box).onclick = () => A.TTS.seq(d.lines.map(l => l.uk), hl, t => 1400 + A.plain(t).length * 95 / A.S.settings.rate);
    A.$('#ht', box).onclick = e => { const on = A.$('#dl', box).classList.toggle('hideit'); e.target.textContent = on ? 'Mostra la traduzione' : 'Nascondi la traduzione'; };
  },

  exercises(s, box) {
    const u = s.u, ex = A.unitExercises(u);
    setReady(false);
    A.runner(box, ex, {title: `Unità ${u.id} · ${ex.length} esercizi`, onQuit: () => show(s.id), onDone: (sc, rb) => {
      const us = A.US(u.id); us.best = Math.max(us.best || 0, sc);
      if (sc >= 0.8) us.done = true;
      A.addCards(u.words, 'u' + u.id); A.addCards(u.phrases, 'u' + u.id);
      A.save();
      rb.innerHTML = sc >= 0.8 ? '' : `<p class="small muted">Obiettivo: 80% al primo tentativo. Puoi rifarli ora o andare avanti: gli errori tornano comunque nel ripasso.</p><button class="btn ghost" id="rq">Rifai gli esercizi</button>`;
      const rq = A.$('#rq'); if (rq) rq.onclick = () => show(s.id);
      setReady(true);
    }});
  },

  listen(s, box) {
    setReady(false);
    LISTEN.player(s.c, box, {onDone: () => setReady(true)});
  },

  story(s, box) {
    X.storyView(s.story.id, box, {onDone: () => setReady(true)});
  },

  hand(s, box) {
    const ok = w => { const p = A.plain(w.uk).toLowerCase(); return p.length >= 2 && p.length <= 8 && /^[а-щьюяєіїґ']+$/.test(p); };
    const pool = A.shuffle((s.u.words || []).filter(ok)).slice(0, 4);
    if (!pool.length) { box.innerHTML = '<p class="muted">Nessuna parola adatta al dettato in questa unità.</p>'; return; }
    pool.forEach(w => [...A.plain(w.uk).toLowerCase()].forEach(c => X.introduce(c)));
    setReady(false);
    box.innerHTML = `<p>Ascolti una parola dell'unità e la scrivi a mano, una lettera per casella. Se non hai la Pencil puoi usare il dito, oppure saltare il passo.</p><div id="wr"></div>`;
    X.runWrite(A.$('#wr', box), pool.map(w => ({t: 'word', w})), {title: 'Dettato', onQuit: () => show(s.id), onDone: rb => { rb.innerHTML = ''; setReady(true); }});
  },

  culture(s, box) {
    box.innerHTML = `<div class="rich">${A.rich(A.st(s.u.culture || ''))}</div>${s.u.mission ? `<div class="mission"><h3>Esercizio di produzione</h3><p>${A.rich(A.escT(s.u.mission))}</p></div>` : ''}`;
  }
};

/* ---------- integrazione ---------- */
function migrate() { // progressi della versione precedente
  const p = P(); if (p.mig) return; p.mig = 1;
  steps().forEach(s => {
    if (s.g && A.S.alpha[s.g] && A.S.alpha[s.g].done) p.done[s.id] = 1;
    if (s.u && A.S.units[s.u.id] && A.S.units[s.u.id].done) p.done[s.id] = 1;
  });
  A.save();
}
function route(h) {
  let m;
  if (h === 'studio' || h === 'oggi') { show(); return true; }
  if ((m = h.match(/^passo-(.+)$/))) { show(decodeURIComponent(m[1])); return true; }
  return false;
}
function init(api) { A = api; X = window.EXTRA; migrate(); }
return {init, route, steps, current, unitProg, sceneProg, alphaProg, curUnit, nextInfo, stats};
})();
