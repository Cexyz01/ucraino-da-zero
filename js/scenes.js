/* Scene: la prima parte del corso. Si impara dentro situazioni concrete a Kyiv.
   Ogni scena: la situazione → la scena ascoltata e letta → una frase già nota che cresce di un pezzo
   → una sola novità → esercizi nella situazione → una o due parole scritte a mano.
   Le lettere arrivano 1–3 per volta dentro le parole della scena; le parole con lettere non ancora
   viste mostrano la trascrizione. */
window.SC = (() => {
'use strict';
let A = null, X = null;
const ALL = () => (window.SCENES || []).slice().sort((a, b) => a.n - b.n);
const LET = /[а-щьюяєіїґ]/i;
const low = s => String(s).toLowerCase();

// lettere conosciute fino alla scena n compresa
function known(n) { const k = new Set(); ALL().filter(s => s.n <= n).forEach(s => (s.letters || []).forEach(l => k.add(low(l)))); return k; }
const lettersOf = uk => [...low(A.plain(uk))].filter(c => LET.test(c));
const allKnown = (uk, K) => lettersOf(uk).every(c => K.has(c));

// testo ucraino con le lettere nuove evidenziate (l'accento combinante resta attaccato alla vocale)
function hl(uk, NEW) {
  const t = A.st(uk);
  return A.escT(t).replace(/([А-ЩЬЮЯЄІЇҐа-щьюяєіїґ])(́?)/g, (m, c, acc) => NEW.has(low(c)) ? `<span class="nl">${c}${acc}</span>` : m);
}
// riga ucraina: tocca per ascoltare; trascrizione se ci sono lettere non ancora viste
function ukLine(uk, K, NEW, big) {
  const tr = !allKnown(uk, K);
  return `<div class="uk${big ? ' big' : ''}"><span class="say" data-say="${A.esc(A.plain(uk))}">${hl(uk, NEW)}</span></div>${tr || A.S.settings.translit ? `<div class="tr${tr ? '' : ' soft'}">${A.escT(A.tr(uk))}</div>` : ''}`;
}
function ctx(sc) { return {K: known(sc.n), NEW: new Set((sc.letters || []).map(low))}; }

/* ---------- 1. la scena ---------- */
function scene(sc, box, ready) {
  const {K, NEW} = ctx(sc), me = l => l.who === 'me';
  const name = l => me(l) ? 'Tu' : A.st(l.who || '');
  box.innerHTML = `<div class="situ"><b>La situazione.</b> ${A.escT(sc.situation)}</div>
    <div class="row" style="margin:14px 0"><button class="btn y" id="sp">${A.SPK} Ascolta la scena</button><button class="btn ghost sm" id="ss">Ripeti dopo ogni battuta</button><button class="btn ghost sm" id="sit">Nascondi l'italiano</button></div>
    <div class="lines scl" id="scl">${(sc.lines || []).map(l => `<div class="line${me(l) ? ' me' : ''}"><div class="who">${A.escT(name(l))}</div><div>${ukLine(l.uk, K, NEW)}<div class="it">${A.escT(l.it)}</div></div>${A.spk(l.uk)}</div>`).join('')}</div>
    ${(sc.letters || []).length ? `<div class="card nlc"><h3>${sc.letters.length === 1 ? 'La lettera nuova' : 'Le lettere nuove'} di questa scena</h3><p class="small muted">Sono evidenziate nelle parole qui sopra. Non c'è niente da imparare a memoria: le rivedrai in ogni scena.</p><div class="nlrow">${sc.letters.map(l => { const L = X.info(low(l)); const w = (sc.lines || []).map(x => x.uk).concat((sc.words || []).map(x => x.uk)).map(u => A.plain(u).split(/[\s,.!?«»]+/).find(t => low(t).includes(low(l)))).find(Boolean); return L ? `<div class="nl1"><span class="say g" data-say="${A.esc(L.name)}">${L.up}${L.lo}</span><div><b>«${A.escT(L.tr)}»</b>${w ? ` come in <span class="say" data-say="${A.esc(w)}">${hl(w, NEW)}</span>` : ''}<div class="small muted">${A.escT(L.sound)}</div></div></div>` : ''; }).join('')}</div></div>` : ''}`;
  const lines = A.$$('#scl .line', box);
  const mark = i => { lines.forEach(x => x.classList.remove('now')); if (i >= 0) lines[i].classList.add('now'); };
  const seq = (gap) => A.TTS.seq((sc.lines || []).map(l => l.uk), mark, gap);
  A.$('#sp', box).onclick = () => seq(450);
  A.$('#ss', box).onclick = () => seq(t => 1300 + A.plain(t).length * 100 / A.S.settings.rate);
  A.$('#sit', box).onclick = e => { const on = A.$('#scl', box).classList.toggle('hideit'); e.target.textContent = on ? "Mostra l'italiano" : "Nascondi l'italiano"; };
  setTimeout(() => seq(450), 300);
  ready(true);
}

/* ---------- 2. la frase che cresce + la novità ---------- */
function build(sc, box, ready) {
  const {K, NEW} = ctx(sc), B = sc.build || [];
  let i = 0;
  ready(false);
  const draw = () => {
    const b = B[i];
    // il pezzo nuovo evidenziato: si cerca nel testo con gli accenti nella stessa forma (backtick)
    let html = hl(b.uk, NEW);
    const at = b.add ? String(b.uk).lastIndexOf(b.add) : -1;
    if (at >= 0) html = hl(b.uk.slice(0, at), NEW) + `<mark>${hl(b.add, NEW)}</mark>` + hl(b.uk.slice(at + b.add.length), NEW);
    box.innerHTML = `<div class="grow">
      <div class="small muted">La frase cresce · ${i + 1} di ${B.length}</div>
      ${B.slice(0, i).map(p => `<div class="gprev">${A.escT(A.st(p.uk))}</div>`).join('')}
      <div class="gnow"><span class="say" data-say="${A.esc(A.plain(b.uk))}">${html}</span></div>
      ${!allKnown(b.uk, K) || A.S.settings.translit ? `<div class="tr">${A.escT(A.tr(b.uk))}</div>` : ''}
      <div class="lit">${A.escT(b.it)}</div>
      ${b.add ? `<div class="gnote"><b>${A.escT(A.st(b.add))}</b>${b.note ? ` · ${A.escT(b.note)}` : ''}</div>` : ''}
      <p class="small muted">Ascoltala e ripetila ad alta voce, intera.</p>
      <div class="row" style="margin-top:14px"><button class="btn ghost sm" id="rep">${A.SPK} Riascolta</button><button class="btn ghost sm" id="wbw">Parola per parola</button><span class="sp"></span><button class="btn" id="nx">${i < B.length - 1 ? 'Aggiungi un pezzo' : 'Avanti'} ↵</button></div></div>`;
    A.TTS.say(b.uk);
    A.$('#rep', box).onclick = () => A.TTS.say(b.uk);
    A.$('#wbw', box).onclick = () => A.TTS.words(b.uk);
    const go = () => { if (i < B.length - 1) { i++; draw(); } else focus(); };
    A.$('#nx', box).onclick = go;
    A.setKey(ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
  };
  const focus = () => {
    A.setKey(null);
    const f = sc.focus || {};
    box.innerHTML = `${f.title ? `<div class="card fcs"><h3>La novità: ${A.rich(A.escT(A.st(f.title)))}</h3><div class="rich">${A.rich(A.st(f.html || ''))}</div>
      ${(f.examples || []).length ? `<div class="lines" style="margin-top:10px">${f.examples.map(e => `<div class="line" style="grid-template-columns:minmax(0,1fr) auto"><div>${ukLine(e.uk, K, NEW)}<div class="it">${A.escT(e.it)}</div></div>${A.spk(e.uk)}</div>`).join('')}</div>` : ''}</div>` : ''}
      ${sc.notice ? `<div class="card ntc"><h3>Hai notato?</h3><div class="rich">${A.rich(A.st(sc.notice))}</div></div>` : ''}
      <p class="small muted">Tocca una frase per riascoltarla. Poi prova a usarle nella situazione.</p>`;
    if ((f.examples || []).length) A.TTS.seq(f.examples.map(e => e.uk), null, 700);
    ready(true);
  };
  if (B.length) draw(); else focus();
}

/* ---------- 3. esercizi nella situazione + scrittura ---------- */
function exercises(sc) {
  const {K} = ctx(sc), out = [];
  const opt = (o, ok, uk) => ({html: uk ? A.escT(A.st(o)) + (allKnown(o, K) ? '' : ` <span class="tr">${A.escT(A.tr(o))}</span>`) : A.escT(o), ok});
  (sc.practice || []).forEach(p => {
    if (p.type === 'say') out.push({kind: 'choice', label: 'Cosa dici?', prompt: A.escT(p.situation), options: p.options.map((o, j) => opt(o, j === p.a, true)), sayAfter: p.options[p.a]});
    else if (p.type === 'gap') { const full = String(p.uk).replace(/_{2,}/, p.options[p.a]); out.push({kind: 'choice', label: 'Completa la frase', prompt: `<span class="uk">${A.escT(A.st(p.uk)).replace(/_{2,}/, '<span class="gap">?</span>')}</span><div class="small muted" style="margin-top:6px">${A.escT(p.it || '')}</div>`, options: p.options.map((o, j) => opt(o, j === p.a, true)), sayAfter: full, after: `<p>${A.say(full)}</p>`}); }
    else if (p.type === 'listen') out.push({kind: 'choice', label: 'Ascolta', prompt: `<button class="btn y" data-say="${A.esc(A.plain(p.uk))}">${A.SPK} Ascolta di nuovo</button><p style="margin:10px 0 0">${A.escT(p.q || 'Che cosa ha detto?')}</p>`, auto: p.uk, options: p.options.map((o, j) => opt(o, j === p.a, false)), after: `<p>${A.say(p.uk)}</p>`});
    else if (p.type === 'build') out.push({kind: 'order', prompt: A.escT(p.it), answer: (p.tokens || []).join(' ')});
  });
  return out;
}
function practice(sc, box, ready) {
  ready(false);
  const ex = exercises(sc);
  const finish = rb => {
    // nel ripasso vanno frasi intere della scena, non parole isolate
    const B = sc.build || [], last = B[B.length - 1];
    const items = [...(sc.words || []), ...(last ? [{uk: last.uk, it: last.it}] : []), ...((sc.focus || {}).examples || []).slice(0, 2), ...(sc.lines || []).filter(l => l.who === 'me').slice(0, 2).map(l => ({uk: l.uk, it: l.it}))];
    const n = A.addCards(items, 'sc-' + sc.id, 10); A.header();
    rb.innerHTML = `<p class="small muted" style="max-width:560px;margin:0 auto">${n ? `${n} frasi e parole di questa scena sono nel ripasso: tornano tra 10 minuti, tra un'ora, domani.` : ''}</p>`;
    ready(true);
  };
  const write = rb => {
    const K = known(sc.n), ws = (sc.write || []).filter(w => allKnown(w, K)).slice(0, 2);
    if (!ws.length) { finish(rb); return; }
    rb.innerHTML = `<div class="card" style="max-width:640px;margin:14px auto 0;text-align:left"><h3>Scrivila a mano</h3><p class="small muted">Una o due parole della scena, con la Pencil o con il dito: scrivere fissa la forma delle lettere. Puoi anche saltare.</p><div class="row"><button class="btn y" id="wgo">Scrivi</button><button class="btn ghost sm" id="wsk">Salta</button></div><div id="wbx"></div></div>`;
    A.$('#wsk').onclick = () => finish(rb);
    A.$('#wgo').onclick = () => {
      ws.forEach(w => lettersOf(w).forEach(c => X.introduce(c)));
      const all = [...(sc.words || []), ...(sc.lines || [])];
      X.runWrite(A.$('#wbx'), ws.map(w => ({t: 'word', w: {uk: w, it: (all.find(x => A.norm(x.uk) === A.norm(w)) || {}).it || ''}})), {title: 'Scrittura', onQuit: () => finish(rb), onDone: r2 => { r2.innerHTML = ''; finish(rb); }});
    };
  };
  if (!ex.length) { write(box); return; }
  A.runner(box, ex, {title: `Nella situazione · ${ex.length} esercizi`, onQuit: () => practice(sc, box, ready), onDone: (sc_, rb) => write(rb)});
}

function init(api) { A = api; X = window.EXTRA; }
return {init, all: ALL, known, scene, build, practice};
})();
