/* Moduli aggiuntivi: scrittura a mano con la Pencil, letture graduate, parole extra con esempi,
   modalità volo e conteggio del tempo di studio. Usa il motore di app.js tramite EXTRA.init(API). */
window.EXTRA = (() => {
'use strict';
let A = null;
const LTR = 'абвгґдеєжзиіїйклмнопрстуфхцчшщьюя';
const IV = [0, 4, 20, 120, 600, 2880, 8640]; // minuti per scatola (Leitner) delle lettere
const stories = () => (window.STORIES || []).filter(s => s && s.id).sort((a, b) => a.id - b.id);
const packs = () => window.VOCAB_PLUS || [];

/* ---------- stato ---------- */
const W = () => { const S = A.S; if (!S.write) S.write = {L: {}, style: 'print', n: 0, ok: 0, words: 0}; return S.write; };
const RD = () => A.S.stories || (A.S.stories = {});
const PK = () => A.S.packs || (A.S.packs = {});
const VO = () => A.S.volo || (A.S.volo = {i: 0, blocks: 0});

/* ---------- frasi d'esempio ---------- */
let exIdx = null;
function example(w) {
  if (!w || !w.uk) return null;
  if (w.ex && w.ex.uk) return w.ex;
  if (!exIdx) {
    exIdx = new Map();
    for (const [k, v] of Object.entries(window.EXAMPLES || {})) exIdx.set(A.norm(k), v);
    for (const p of packs()) for (const x of p.words || []) if (x.ex) exIdx.set(A.norm(x.uk), x.ex);
  }
  return exIdx.get(A.norm(w.uk)) || null;
}
let dict = null; // piccolo dizionario per toccare le parole nelle letture
function lookup(word, gloss) {
  const k = A.norm(word); if (!k) return null;
  for (const g of gloss || []) { const toks = A.norm(g.uk).split(' '); if (A.norm(g.uk) === k || (toks.length > 1 && toks.includes(k) && k.length > 2)) return g; }
  if (!dict) { dict = new Map(); const add = w => { if (w && w.uk) { const n = A.norm(w.uk); if (!dict.has(n)) dict.set(n, w); } }; A.UNITS.forEach(u => (u.words || []).forEach(add)); packs().forEach(p => (p.words || []).forEach(add)); }
  return dict.get(k) || null;
}

/* ---------- tempo di studio e pause ---------- */
let lastAct = Date.now(), cont = 0, tick = 0;
function startClock() {
  ['pointerdown', 'keydown'].forEach(t => document.addEventListener(t, () => { lastAct = Date.now(); }, {passive: true, capture: true}));
  setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const now = Date.now(), speaking = 'speechSynthesis' in window && speechSynthesis.speaking;
    if (now - lastAct < 120000 || speaking) {
      const S = A.S; S.time = S.time || {}; const d = A.today(); S.time[d] = (S.time[d] || 0) + 15; cont += 15;
      if (++tick % 4 === 0) A.save();
      if (cont >= 25 * 60) { cont = 0; VO().blocks++; A.toast('25 minuti di studio: fai 5 minuti di pausa. Alzati, cammina nel corridoio, bevi un po\' d\'acqua.'); }
      const el = document.getElementById('vclock'); if (el) el.textContent = fmtT(S.time[d]);
    } else if (now - lastAct > 300000) cont = 0;
  }, 15000);
}
const totalT = () => Object.values(A.S.time || {}).reduce((a, b) => a + b, 0);
const fmtT = s => { s = s || 0; const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h} h ${String(m).padStart(2, '0')} min` : `${m} min`; };

/* =====================================================================
   SCRITTURA
   ===================================================================== */
const lettersInOrder = () => { const out = []; [...A.AB].sort((a, b) => a.g - b.g).forEach(l => out.push(l.lo, l.up)); return out; };
const info = ch => A.AB.find(l => l.lo === ch || l.up === ch);
const isUp = ch => ch !== ch.toLowerCase();
const known = ch => !!W().L[ch];
function mark(ch, ok) {
  const w = W(), s = w.L[ch] || (w.L[ch] = {box: 0, n: 0, ok: 0, due: 0});
  s.n++; w.n++;
  if (ok) { s.ok++; w.ok++; s.box = Math.min(IV.length - 1, s.box + 1); } else s.box = Math.max(0, s.box - 2);
  s.due = Date.now() + IV[s.box] * 60000;
  A.save();
}
const introduce = ch => { const w = W(); if (!w.L[ch]) { w.L[ch] = {box: 0, n: 0, ok: 0, due: Date.now()}; A.save(); } };
const dots = ch => { const s = W().L[ch], b = s ? s.box : -1; return `<span class="dots" aria-label="livello ${Math.max(0, b)} su 6">${Array.from({length: 6}, (_, i) => `<i class="${i < b ? 'on' : ''}"></i>`).join('')}</span>`; };
function writableWords() {
  const ok = w => { const p = A.plain(w).toLowerCase(); return p.length >= 2 && p.length <= 9 && /^[а-щьюяєіїґ]+$/.test(p) && [...p].every(c => known(c)); };
  const src = [];
  A.AL.forEach(l => l.words.forEach(([uk, it]) => src.push({uk, it})));
  A.UNITS.forEach(u => (u.words || []).forEach(w => src.push(w)));
  Object.values(A.S.cards).forEach(c => src.push(c));
  const seen = new Set();
  return src.filter(w => { const k = A.plain(w.uk).toLowerCase(); if (seen.has(k) || !ok(w.uk)) return false; seen.add(k); return true; });
}
function letterQueue(n, focus) {
  const now = Date.now(), L = W().L, all = lettersInOrder();
  if (focus) return [{t: 'new', ch: focus}, {t: 'mem', ch: focus}];
  const due = all.filter(c => L[c] && L[c].due <= now).sort((a, b) => L[a].box - L[b].box || L[a].due - L[b].due);
  const fresh = all.filter(c => !L[c]);
  const q = [];
  fresh.slice(0, due.length > 8 ? 1 : due.length > 3 ? 2 : 4).forEach(c => q.push({t: 'new', ch: c}));
  due.slice(0, Math.max(0, n - q.length)).forEach(c => q.push({t: 'mem', ch: c}));
  if (q.length < n) all.filter(c => L[c] && !q.some(x => x.ch === c)).sort((a, b) => L[a].box - L[b].box || L[a].due - L[b].due).slice(0, n - q.length).forEach(c => q.push({t: 'mem', ch: c}));
  // ogni lettera nuova viene richiesta a memoria qualche esercizio dopo (pratica distanziata)
  const out = [];
  q.forEach((x, i) => { out.push(x); });
  q.filter(x => x.t === 'new').forEach((x, k) => out.splice(Math.min(out.length, out.indexOf(x) + 3 + k), 0, {t: 'mem', ch: x.ch}));
  // dettati di parole intervallati
  const ww = A.shuffle(writableWords());
  const res = [];
  out.forEach((x, i) => { res.push(x); if ((i + 1) % 4 === 0 && ww.length) res.push({t: 'word', w: ww.pop()}); });
  return res;
}

function padTools(extra = '') {
  return `<div class="row padbar"><button class="btn ghost sm" data-pt="undo">↶ Annulla tratto</button><button class="btn ghost sm" data-pt="clear">Cancella tutto</button><span class="sp"></span>${extra}</div>`;
}
function bindPadTools(box, pad) {
  A.$$('[data-pt]', box).forEach(b => b.onclick = () => { if (b.dataset.pt === 'undo') pad.undo(); else pad.clear(); });
}
const styleName = () => W().style === 'cursive' ? 'corsivo' : 'stampatello';

/* un esercizio di scrittura: chiama done(ok) alla fine */
const WR = {
  new(box, x, done) { // presentazione + ricalco ×3
    const L = info(x.ch), up = isUp(x.ch), need = 3; let got = 0, timer = null;
    introduce(x.ch);
    box.innerHTML = `<div class="qk">Lettera nuova · ${up ? 'maiuscola' : 'minuscola'} · ${styleName()}</div>
      <div class="wintro"><div class="glyph ${W().style}" data-say="${A.esc(L.name)}">${x.ch}</div><div><div class="row"><b style="font-size:20px">«${A.escT(L.tr)}»</b><span class="small muted">si chiama ${A.say(L.name)}</span></div><p class="small" style="margin:6px 0">${A.escT(L.sound)}</p>${L.ex.slice(0, 2).map(([uk, it]) => `<div class="row small">${A.spk(uk)}<b class="uk">${A.say(uk)}</b>${A.trl(uk)}<span class="muted">${A.escT(it)}</span></div>`).join('')}</div></div>
      <p style="margin:14px 0 6px"><b>Ricalca la lettera ${need} volte</b> seguendo il modello azzurro. Quando stacchi la penna e ti fermi un attimo, l'app controlla da sola. <span id="tc" class="pill">0/${need}</span></p>
      <div id="pad"></div>${padTools('<button class="btn sm" id="tchk">Fatto ✓</button>')}<div id="tmsg" class="small" style="min-height:1.6em"></div>`;
    A.TTS.say(L.name);
    const pad = Pencil.Pad(A.$('#pad', box), {height: 300, style: W().style});
    pad.setModels([{ch: x.ch, cell: 0, keep: true, style: W().style}]);
    bindPadTools(box, pad);
    const check = manual => {
      clearTimeout(timer); if (pad.empty()) return;
      const sc = pad.trace(x.ch, 0, W().style);
      const msg = A.$('#tmsg', box);
      if (sc >= 0.62) {
        got++; A.$('#tc', box).textContent = `${got}/${need}`;
        msg.innerHTML = `<span style="color:var(--ok)">Ricalco ${got}: ${Math.round(sc * 100)}% ✓</span>`;
        A.addXP(1);
        if (got >= need) { pad.setModels([]); setTimeout(() => done(true, {html: `<p>Hai ricalcato ${A.say(x.ch)} tre volte. Tra poco la scriverai a memoria.</p>`}), 350); return; }
        setTimeout(() => pad.clear(), 450);
      } else if (manual) msg.innerHTML = `<span style="color:var(--bad)">Copertura ${Math.round(sc * 100)}%: segui il modello più da vicino e completa tutti i tratti.</span>`;
    };
    pad.onStroke = () => { clearTimeout(timer); timer = setTimeout(() => check(false), 1100); };
    A.$('#tchk', box).onclick = () => check(true);
  },
  mem(box, x, done) { // scrivi a memoria dopo aver sentito la lettera
    const L = info(x.ch), up = isUp(x.ch);
    const ex = L.ex[0];
    box.innerHTML = `<div class="qk">Scrivi a memoria · ${up ? 'MAIUSCOLA' : 'minuscola'}</div>
      <div class="q">Scrivi la lettera che si legge <b>«${A.escT(L.tr)}»</b> <button class="btn ghost sm" data-say="${A.esc(L.name)}">${A.SPK} Ascolta</button></div>
      <p class="small muted">Come in <b>${A.escT(A.tr(ex[0]))}</b> (${A.escT(ex[1])}). ${up ? 'Scrivila maiuscola.' : 'Scrivila minuscola.'}</p>
      <div id="pad"></div>${padTools('<button class="btn ghost sm" id="hint">Aiutino</button><button class="btn" id="chk">Controlla</button>')}`;
    setTimeout(() => A.TTS.say(L.name), 200);
    const pad = Pencil.Pad(A.$('#pad', box), {height: 300, style: W().style});
    bindPadTools(box, pad);
    let hinted = false, answered = false;
    A.$('#hint', box).onclick = () => { hinted = true; pad.setModels([{ch: x.ch, cell: 0, keep: true, style: W().style, color: 'rgba(0,87,183,.07)'}]); };
    const check = () => {
      if (answered) return; if (pad.empty()) { A.toast('Scrivi la lettera nel riquadro'); return; }
      answered = true;
      const j = Pencil.judge(pad.strokes, x.ch);
      pad.setModels([{ch: x.ch, fitTo: pad.bbox(), style: W().style, color: 'rgba(0,87,183,.28)'}]);
      const ok = j.ok && !hinted;
      mark(x.ch, ok);
      A.TTS.say(ex[0]);
      A.$$('.padbar button', box).forEach(b => b.disabled = true);
      done(ok, {html: `<p>${j.ok ? `Riconosciuta: <b class="uk" style="font-size:26px">${x.ch}</b>${hinted ? ' (con aiutino: la rivedrai presto)' : ''}` : `Ho letto <b class="uk" style="font-size:22px">${A.escT(j.guess || '?')}</b>: la lettera giusta era <b class="uk" style="font-size:26px">${x.ch}</b>.`} In azzurro il modello sovrapposto al tuo tratto.</p><p class="small">${A.say(ex[0])}${A.trl(ex[0])} · ${A.escT(ex[1])}</p>`,
        override: !j.ok ? () => { mark(x.ch, true); } : null});
    };
    A.$('#chk', box).onclick = check;
    A.setKey(ev => { if (ev.key === 'Enter' && !answered) { ev.preventDefault(); check(); } });
  },
  word(box, x, done) { // dettato: una lettera per casella
    const word = A.plain(x.w.uk).toLowerCase(), n = [...word].length;
    box.innerHTML = `<div class="qk">Dettato · una lettera per casella</div>
      <div class="q">Ascolta e scrivi la parola <button class="btn y sm" data-say="${A.esc(word)}">${A.SPK} Ascolta</button> <button class="btn ghost sm" id="slow">Lento</button></div>
      <p class="small muted">${n} lettere. Significa: ${A.escT(x.w.it)}</p><div id="pad"></div>${padTools('<button class="btn" id="chk">Controlla</button>')}<div id="wres"></div>`;
    setTimeout(() => A.TTS.say(word), 250);
    A.$('#slow', box).onclick = () => { const r = A.S.settings.rate; A.S.settings.rate = Math.max(0.5, r - 0.3); A.TTS.say(word); A.S.settings.rate = r; };
    const host = A.$('#pad', box), cw = Math.max(60, (host.clientWidth || 700) / n);
    const pad = Pencil.Pad(host, {height: Math.round(Math.max(170, Math.min(280, cw * 2.3))), cells: n, style: W().style});
    bindPadTools(box, pad);
    let answered = false;
    const check = () => {
      if (answered) return; if (pad.empty()) { A.toast('Scrivi una lettera per casella'); return; }
      answered = true;
      const cells = pad.byCell(), chars = [...word];
      const res = chars.map((c, i) => cells[i].length ? Pencil.judge(cells[i], c) : {ok: false, guess: '·'});
      pad.setMarks(res.map((r, i) => ({cell: i, ok: r.ok, label: r.ok ? '' : chars[i]})));
      res.forEach((r, i) => mark(chars[i], r.ok));
      const ok = res.every(r => r.ok); W().words++; A.save();
      A.TTS.say(word);
      A.$$('.padbar button', box).forEach(b => b.disabled = true);
      done(ok, {html: `<p class="uk" style="font-size:26px;letter-spacing:.06em">${chars.map((c, i) => `<span style="color:var(--${res[i].ok ? 'ok' : 'bad'})">${c}</span>`).join('')}</p><p class="small">${A.say(x.w.uk)}${A.trl(x.w.uk)} · ${A.escT(x.w.it)}${ok ? '' : ` · in rosso le lettere da rivedere (sotto ogni casella la lettera giusta)`}</p>`,
        override: ok ? null : () => res.forEach((r, i) => { if (!r.ok) mark(chars[i], true); })});
    };
    A.$('#chk', box).onclick = check;
  },
  copy(box, x, done) { // copia una parola o frase breve, poi confronta
    const txt = A.plain(x.w.uk);
    box.innerHTML = `<div class="qk">Copia in ${styleName()}</div><div class="q"><span class="copym ${W().style}" data-say="${A.esc(txt)}">${A.escT(txt)}</span></div><p class="small muted">${A.escT(x.w.it)} · scrivi la parola sulla riga, poi confronta con il modello.</p><div id="pad"></div>${padTools('<button class="btn" id="chk">Confronta</button>')}`;
    A.TTS.say(txt);
    const pad = Pencil.Pad(A.$('#pad', box), {height: 220, style: W().style});
    bindPadTools(box, pad);
    A.$('#chk', box).onclick = () => {
      if (pad.empty()) return;
      const m = pad.metrics(), b = pad.bbox();
      pad.setModels([{ch: txt, cell: 0, style: W().style, color: 'rgba(0,87,183,.22)', scale: Math.min(1, (b.w + 40) / (txt.length * m.size * 0.55))}]);
      A.$$('.padbar button', box).forEach(bt => bt.disabled = true);
      box.insertAdjacentHTML('beforeend', `<div class="row" style="margin-top:10px"><span class="small">Com'è venuta?</span><span class="sp"></span><button class="btn ghost sm" id="bad">Da rifare</button><button class="btn sm" id="good">Bene</button></div>`);
      A.$('#good', box).onclick = () => { [...txt.toLowerCase()].forEach(c => { if (LTR.includes(c) && W().L[c]) W().L[c].ok++; }); A.save(); done(true, {html: `<p>${A.say(x.w.uk)}${A.trl(x.w.uk)}</p>`}); };
      A.$('#bad', box).onclick = () => done(false, {html: `<p>Riprova tra poco: ${A.say(x.w.uk)}</p>`});
    };
  }
};

function runWrite(box, queue, opt = {}) {
  const total = queue.length; let doneN = 0, first = 0;
  box.innerHTML = `<div class="ex wex"><div class="row"><span class="small muted">${A.esc(opt.title || 'Scrittura')}</span><span class="sp"></span><span class="small muted" id="cnt"></span><button class="btn ghost sm" id="quit">Esci</button></div><div class="prog"><i id="pbar"></i></div><div id="exb"></div></div>`;
  const exb = A.$('#exb', box);
  A.$('#quit', box).onclick = () => { A.setKey(null); A.TTS.stop(); opt.onQuit && opt.onQuit(); };
  const upd = () => { A.$('#pbar', box).style.width = (doneN / total * 100) + '%'; A.$('#cnt', box).textContent = `${doneN}/${total}`; };
  const next = () => {
    upd(); A.setKey(null);
    if (!queue.length) return finish();
    const x = queue.shift(); exb.innerHTML = '';
    const area = document.createElement('div'); exb.appendChild(area);
    WR[x.t](area, x, (ok, info = {}) => feedback(x, ok, info));
  };
  const feedback = (x, ok, info) => {
    doneN++; if (ok) { first++; A.addXP(x.t === 'word' ? 3 : 1); }
    else if (!x._r && x.t !== 'new') { queue.splice(Math.min(3, queue.length), 0, {...x, _r: 1}); }
    upd();
    const fb = document.createElement('div'); fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<h4>${ok ? A.say('Моло`дець!') + ' <span class="small muted">bravo!</span>' : A.say('Ще раз!') + ' <span class="small muted">ancora una volta: la ritroverai tra poco</span>'}</h4>${info.html || ''}<div class="row" style="margin-top:10px">${info.override ? '<button class="btn ghost sm" id="ovr">Era giusta: il riconoscimento ha sbagliato</button>' : ''}<span class="sp"></span><button class="btn" id="cont">Continua ↵</button></div>`;
    exb.appendChild(fb);
    if (info.override) A.$('#ovr', fb).onclick = () => { info.override(); first++; const i = queue.findIndex(q => q._r && q.ch === x.ch && q.t === x.t); if (i >= 0) queue.splice(i, 1); fb.className = 'fb show ok'; A.$('#ovr', fb).remove(); A.toast('Segnata come giusta'); };
    let gone = false; const go = () => { if (!gone) { gone = true; next(); } };
    A.$('#cont', fb).onclick = go;
    setTimeout(() => A.setKey(ev => { if (ev.key === 'Enter') { ev.preventDefault(); go(); } }), 80);
    fb.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  };
  const finish = () => {
    A.setKey(null);
    const pct = total ? Math.round(first / total * 100) : 100;
    box.innerHTML = `<div class="ex"><div class="result"><div class="score">${pct}%</div><p class="lead" style="margin:12px auto">Allenamento finito: ${first} su ${total} al primo colpo.</p><div class="row" style="justify-content:center" id="resbtn"></div></div></div>`;
    opt.onDone && opt.onDone(A.$('#resbtn', box));
  };
  next();
}

let autostart = null;
function vScrittura() {
  const w = W(), all = lettersInOrder(), L = w.L;
  const master = all.filter(c => L[c] && L[c].box >= 4).length, intro = all.filter(c => L[c]).length;
  const due = all.filter(c => L[c] && L[c].due <= Date.now()).length;
  const acc = w.n ? Math.round(w.ok / w.n * 100) : 0;
  A.app.innerHTML = `<h1>Scrittura a mano</h1>
  <p class="lead">Scrivi le lettere con la Pencil (o con il dito): l'app riconosce quello che scrivi e ti corregge. Scrivere a mano aiuta a riconoscere le lettere meglio che digitarle (Longcamp e colleghi, 2005 e 2008): è il modo più rapido per fissare l'alfabeto.</p>
  <div class="tiles"><div class="tile"><b>${intro}/66</b><span>lettere introdotte (minuscole e maiuscole)</span></div><div class="tile"><b>${master}</b><span>padroneggiate</span></div><div class="tile"><b>${due}</b><span>da ripassare ora</span></div><div class="tile"><b>${w.n ? acc + '%' : '–'}</b><span>precisione · ${w.words} dettati</span></div></div>
  <div class="row wstyle" style="margin:4px 0 18px"><span class="small"><b>Stile:</b></span><div class="seg" role="radiogroup" aria-label="Stile di scrittura"><button role="radio" aria-checked="${w.style !== 'cursive'}" data-sty="print">Stampatello</button><button role="radio" aria-checked="${w.style === 'cursive'}" data-sty="cursive">Corsivo</button></div><span class="small muted">${w.style === 'cursive' ? 'Il corsivo ucraino scritto a mano: т si scrive come una «m», д come una «g», и come una «u», п come una «n». Il riconoscimento è meno sicuro: se sbaglia, segnala tu che era giusta.' : 'Lo stampatello si riconosce meglio. Passa al corsivo quando le lettere ti vengono automatiche.'}</span></div>
  <div class="cols wmodes">
    <div class="card"><h3>Allenamento guidato</h3><p class="small">Lettere nuove da ricalcare, lettere da scrivere a memoria quando stanno per sfuggirti (ripetizione dilazionata) e dettati di parole. Circa 10 minuti.</p><button class="btn y" id="wgo">${intro ? 'Continua' : 'Inizia'} l'allenamento</button></div>
    <div class="card"><h3>Dettato di parole</h3><p class="small">Ascolti una parola e la scrivi, una lettera per casella. Usa solo lettere che hai già introdotto.</p><button class="btn" id="wdict" ${writableWords().length ? '' : 'disabled'}>Dettato (8 parole)</button>${writableWords().length ? '' : '<p class="small muted">Si sblocca dopo le prime lettere.</p>'}</div>
    <div class="card"><h3>Copia</h3><p class="small">Copia parole e frasi brevi del corso nello stile scelto, poi confronta con il modello. Ottimo per la fluidità della mano.</p><button class="btn" id="wcopy">Copia (8 parole)</button></div>
  </div>
  <div id="wbox" style="margin-top:18px"></div>
  <section class="wsec"><h2 style="margin-top:30px">Le lettere</h2><p class="small muted">Tocca una lettera per esercitarti solo su quella. I puntini indicano quanto la conosci.</p>
  <div class="wgrid">${[...(window.ALPHABET_ORDER || '')].map(info).filter(Boolean).map(l => `<div class="wl"><button data-wl="${l.up}" class="${W().style}">${l.up}</button>${dots(l.up)}<button data-wl="${l.lo}" class="${W().style}">${l.lo}</button>${dots(l.lo)}</div>`).join('')}</div></section>`;
  const box = A.$('#wbox');
  const back = () => vScrittura();
  const start = (qf, title) => {
    A.$$('.wmodes, .wsec, .tiles, .wstyle').forEach(e => e.hidden = true);
    runWrite(box, qf(), {title, onQuit: back, onDone: rb => { rb.innerHTML = `<button class="btn ghost" id="wb">Torna alla scrittura</button><button class="btn" id="wa">Ancora</button>`; A.$('#wb').onclick = back; A.$('#wa').onclick = () => start(qf, title); A.header(); }});
    box.scrollIntoView({block: 'start'});
  };
  A.$$('[data-sty]').forEach(b => b.onclick = () => { W().style = b.dataset.sty; A.save(); vScrittura(); });
  A.$('#wgo').onclick = () => start(() => letterQueue(10), 'Allenamento guidato');
  A.$('#wdict').onclick = () => start(() => A.pick(writableWords(), 8).map(x => ({t: 'word', w: x})), 'Dettato di parole');
  A.$('#wcopy').onclick = () => {
    const pool = []; A.UNITS.forEach(u => (u.words || []).forEach(x => { if (A.plain(x.uk).length <= 14) pool.push(x); }));
    A.AL.forEach(l => l.words.forEach(([uk, it]) => pool.push({uk, it})));
    start(() => A.pick(pool, 8).map(x => ({t: 'copy', w: x})), 'Copia');
  };
  A.$$('[data-wl]').forEach(b => b.onclick = () => start(() => letterQueue(0, b.dataset.wl), 'Lettera ' + b.dataset.wl));
  if (autostart === 'letters') { autostart = null; A.$('#wgo').click(); }
}

/* =====================================================================
   LETTURE GRADUATE
   ===================================================================== */
const tokens = (uk, gi) => A.escT(A.st(uk)).replace(/[А-ЩЬЮЯЄІЇҐа-щьюяєіїґ][А-ЩЬЮЯЄІЇҐа-щьюяєіїґ'’ʼ́-]*/g, m => `<span class="tw" data-w="${A.esc(A.plain(m))}" data-g="${gi}">${m}</span>`);
function curUnit() { const nx = A.nextStep(); return nx && nx.unit ? nx.unit.id : (nx ? 0 : 99); }
function vLetture() {
  const L = stories(), r = RD(), cu = curUnit();
  A.app.innerHTML = `<h1>Letture</h1><p class="lead">Brevi storie con gli stessi personaggi, una per unità. Leggere e ascoltare testi che capisci quasi del tutto (input comprensibile) è il modo più naturale per fissare parole e grammatica nel loro contesto.</p>
  <div class="tip"><b>Come leggere.</b> 1) Ascolta la storia guardando il testo. 2) Rileggila ad alta voce: tocca una parola per sentirla e vederne il significato, tocca il pulsante a fianco di una riga per la traduzione. 3) Rispondi alle domande. 4) Fai il dettato. Ogni storia si sblocca idealmente dopo la sua unità, ma puoi leggerle quando vuoi.</div>
  ${L.length ? `<div class="units" style="margin-top:18px">${L.map(s => { const d = r[s.id]; const rec = s.unit <= cu; return `<a class="unit ${d && d.done ? 'done' : ''}" href="#lettura-${s.id}"><div class="num">${s.id}</div><div><div class="t">${A.escT(A.st(s.title))} <span class="muted" style="font-weight:400">· ${A.esc(s.titleIt)}</span></div><div class="s">${A.esc(s.intro || '')} <span class="muted">· dopo l'unità ${s.unit}${rec ? '' : ' (più avanti)'}${d && d.best != null ? ` · domande ${Math.round(d.best * 100)}%` : ''}</span></div></div><div class="bar"><i style="width:${d && d.done ? 100 : d ? 50 : 0}%"></i></div></a>`; }).join('')}</div>` : '<p class="muted">Le letture non sono state caricate.</p>'}`;
}
function vLettura(id) {
  const s = stories().find(x => x.id === id); if (!s) { vLetture(); return; }
  const r = RD(); r[s.id] = r[s.id] || {done: false}; A.save();
  const all = stories(), i = all.indexOf(s), prev = all[i - 1], nxt = all[i + 1];
  A.app.innerHTML = `<p class="small muted"><a href="#letture">Letture</a> › Storia ${s.id} · dopo l'unità ${s.unit}</p><h1>${A.say(s.title)}</h1><p class="lead">${A.esc(s.titleIt)}. ${A.esc(s.intro || '')}</p>
  <div class="row" style="margin-bottom:14px"><button class="btn y sm" id="pa">${A.SPK} Ascolta la storia</button><button class="btn ghost sm" id="ps">Lento con pause (shadowing)</button><button class="btn ghost sm" id="ht">Mostra tutte le traduzioni</button></div>
  <div class="lines story" id="sl">${s.lines.map((l, k) => `<div class="line" data-i="${k}"><div class="who">${A.escT(A.st(l.who || ''))}</div><div><div class="uk">${tokens(l.uk, s.id)}</div>${A.S.settings.translit ? `<div class="tr">${A.escT(A.tr(l.uk))}</div>` : ''}<div class="it">${A.escT(l.it)}</div></div><div class="lbtn">${A.spk(l.uk)}<button class="spk tt" data-tt="${k}" aria-label="Traduzione">IT</button></div></div>`).join('')}</div>
  <div class="grid2" style="margin-top:24px"><div class="card plain"><h3>Parole chiave</h3><div class="words" style="grid-template-columns:1fr">${(s.gloss || []).map(g => `<div class="w">${A.spk(g.uk)}<div><span class="uk">${A.say(g.uk)}</span>${A.trl(g.uk)}<span class="it">${A.escT(A.st(g.it))}</span></div></div>`).join('')}</div><button class="btn ghost sm" id="ga" style="margin-top:10px">Aggiungi al ripasso</button></div>
  <div class="card"><h3>Mettiti alla prova</h3><p class="small">${(s.questions || []).length} domande di comprensione, poi un dettato: ascolti tre frasi della storia e le ricostruisci.</p><div id="sq"><button class="btn y" id="qgo">Domande e dettato</button></div></div></div>
  <div class="row" style="margin-top:34px">${prev ? `<a href="#lettura-${prev.id}">← Storia ${prev.id}</a>` : ''}<span class="sp"></span>${nxt ? `<a href="#lettura-${nxt.id}">Storia ${nxt.id} →</a>` : ''}</div>`;
  const lines = A.$$('#sl .line');
  const hl = k => { lines.forEach(x => x.classList.remove('now')); if (k >= 0) { lines[k].classList.add('now'); lines[k].scrollIntoView({block: 'nearest', behavior: 'smooth'}); } };
  A.$('#pa').onclick = () => A.TTS.seq(s.lines.map(l => l.uk), hl, 450);
  A.$('#ps').onclick = () => { const r0 = A.S.settings.rate; A.S.settings.rate = Math.max(0.55, r0 - 0.15); A.TTS.seq(s.lines.map(l => l.uk), k => { hl(k); if (k < 0) A.S.settings.rate = r0; }, t => 1500 + A.plain(t).length * 110); };
  A.$('#ht').onclick = e => { const on = A.$('#sl').classList.toggle('showit'); e.target.textContent = on ? 'Nascondi le traduzioni' : 'Mostra tutte le traduzioni'; };
  A.$$('[data-tt]').forEach(b => b.onclick = () => lines[+b.dataset.tt].classList.toggle('open'));
  A.$('#ga').onclick = () => { const n = A.addCards(s.gloss || [], 'st' + s.id); A.toast(n ? `${n} parole aggiunte al ripasso` : 'Sono già nel ripasso'); A.header(); };
  A.$('#qgo').onclick = () => {
    const qs = (s.questions || []).map(q => ({kind: 'choice', label: 'Comprensione', prompt: A.rich(A.escT(A.st(q.q))), options: q.options.map((o, k) => ({html: A.escT(A.st(o)), ok: k === q.answer}))}));
    const cand = s.lines.filter(l => { const n = A.plain(l.uk).split(/\s+/).length; return n >= 3 && n <= 9; });
    const dict = A.pick(cand.length ? cand : s.lines, 3).map(l => ({kind: 'order', prompt: `<button class="btn y sm" data-say="${A.esc(A.plain(l.uk))}">${A.SPK} Ascolta</button> <span class="small muted">${A.escT(l.it)}</span>`, answer: A.plain(l.uk)}));
    A.runner(A.$('#sq'), qs.concat(dict), {title: 'Storia ' + s.id, xp: 2, onQuit: () => vLettura(id),
      onDone: (sc, rb) => {
        const st = RD()[s.id]; st.best = Math.max(st.best || 0, sc);
        if (!st.done && sc >= 0.6) { st.done = true; A.addXP(15); A.addCards(s.gloss || [], 'st' + s.id); A.toast('Storia completata: le parole chiave sono nel ripasso'); }
        A.save();
        rb.innerHTML = `<button class="btn ghost" id="rq">Rifai</button>${nxt ? `<a class="btn" href="#lettura-${nxt.id}">Storia ${nxt.id} →</a>` : ''}`;
        A.$('#rq').onclick = () => vLettura(id);
      }});
  };
}

/* popup delle parole toccate nelle letture */
function wordPop(el) {
  A.$$('.wpop').forEach(p => p.remove());
  const s = stories().find(x => x.id === +el.dataset.g), g = lookup(el.dataset.w, s && s.gloss);
  A.TTS.say(el.dataset.w);
  const p = document.createElement('div'); p.className = 'wpop';
  p.innerHTML = g ? `<b class="uk">${A.escT(A.st(g.uk))}</b> <span>${A.escT(A.st(g.it))}</span>` : `<b class="uk">${A.escT(el.dataset.w)}</b> <span class="muted">${A.escT(A.tr(el.dataset.w))}</span>`;
  document.body.appendChild(p);
  const r = el.getBoundingClientRect(), pw = p.offsetWidth;
  p.style.left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + r.width / 2 - pw / 2)) + 'px';
  p.style.top = (window.scrollY + r.bottom + 6) + 'px';
  setTimeout(() => document.addEventListener('pointerdown', () => p.remove(), {once: true}), 0);
}

/* =====================================================================
   PAROLE EXTRA (mazzi tematici con frase d'esempio)
   ===================================================================== */
function vParole() {
  const P = packs(), st = PK();
  const inDeck = p => (p.words || []).filter(w => A.S.cards[A.norm(w.uk)]).length;
  A.app.innerHTML = `<h1>Parole in contesto</h1><p class="lead">${P.reduce((a, p) => a + (p.words || []).length, 0)} parole frequenti in più rispetto al corso, divise per tema. Ognuna ha una frase d'esempio: le parole si ricordano meglio dentro una frase che da sole.</p>
  ${P.length ? `<div class="lessons" style="margin-top:18px">${P.map(p => { const n = inDeck(p), t = (p.words || []).length; return `<a class="lesson ${n >= t && t ? 'done' : ''}" href="#pacco-${A.esc(p.id)}"><div class="small muted">${t} parole${n ? ` · ${n} nel ripasso` : ''}${st[p.id] && st[p.id].best != null ? ` · esercizi ${Math.round(st[p.id].best * 100)}%` : ''}</div><div class="glyphs" style="font-size:22px">${(p.words || []).slice(0, 4).map(w => w.pic || '').join(' ')}</div><b>${A.esc(p.title)}</b><div class="small muted">${A.escT((p.words || []).slice(0, 4).map(w => A.plain(w.uk)).join(', '))}…</div></a>`; }).join('')}</div>` : '<p class="muted">Le parole extra non sono state caricate.</p>'}`;
}
function cloze(w, pool) {
  const e = example(w); if (!e) return null;
  const lemma = A.norm(w.uk); if (lemma.includes(' ')) return null;
  const stem = lemma.slice(0, Math.max(3, Math.min(lemma.length - 2, 5)));
  const toks = String(e.uk).split(/\s+/); const idx = toks.findIndex(t => A.norm(t).startsWith(stem));
  if (idx < 0) return null;
  const others = A.pick(pool.filter(x => A.norm(x.uk) !== lemma && !A.norm(x.uk).includes(' ')), 3);
  if (others.length < 3) return null;
  const gapped = toks.map((t, i) => i === idx ? t.replace(/^[«„"]?[^.,!?;:»"]+/, '___') : t).join(' ');
  return {kind: 'choice', label: 'Quale parola completa la frase?', prompt: `<span class="uk">${A.escT(gapped).replace('___', '<span class="gap">?</span>')}</span><div class="small muted" style="margin-top:6px">${A.escT(e.it)}</div>`,
    options: A.shuffle([{html: A.escT(A.st(w.uk)), ok: true}, ...others.map(o => ({html: A.escT(A.st(o.uk)), ok: false}))]), sayAfter: e.uk, after: `<p>${A.say(e.uk)}</p><p class="small muted">Nella frase la parola può avere una forma diversa (caso, persona): qui è «${A.escT(toks[idx])}».</p>`};
}
function vPacco(id) {
  const p = packs().find(x => String(x.id) === String(id)); if (!p) { vParole(); return; }
  const words = p.words || [], all = packs().flatMap(x => x.words || []);
  const ps = packs(), i = ps.indexOf(p), nxt = ps[i + 1];
  A.app.innerHTML = `<p class="small muted"><a href="#parole">Parole in contesto</a> › ${A.esc(p.title)}</p><h1>${A.esc(p.title)}</h1>
  <div class="row" style="margin-bottom:14px"><button class="btn ghost sm" id="pa">${A.SPK} Ascolta parole e frasi</button><button class="btn ghost sm" id="fl">Schede</button><button class="btn y sm" id="ex">Esercizi</button><button class="btn ghost sm" id="ad">Aggiungi al ripasso</button></div>
  <div id="pbox"></div>
  <div class="words wide" id="wl">${words.map(w => `<div class="w">${A.spk(w.uk)}<div>${w.pic ? `<span class="pic" aria-hidden="true">${w.pic}</span>` : ''}<span class="uk">${A.say(w.uk)}</span>${A.trl(w.uk)}<span class="it">${A.escT(w.it)}</span>${w.ex ? `<span class="exs">${A.say(w.ex.uk)} <span class="muted">${A.escT(w.ex.it)}</span></span>` : ''}</div></div>`).join('')}</div>
  <div class="row" style="margin-top:30px"><span class="sp"></span>${nxt ? `<a href="#pacco-${A.esc(nxt.id)}">${A.esc(nxt.title)} →</a>` : ''}</div>`;
  const ws = A.$$('#wl .w');
  A.$('#pa').onclick = () => { const seq = []; words.forEach(w => { seq.push(w.uk); if (w.ex) seq.push(w.ex.uk); }); A.TTS.seq(seq, k => { ws.forEach(x => x.style.outline = ''); if (k >= 0) { const wi = words.findIndex((w, j) => { let c = 0; for (let q = 0; q < j; q++) c += words[q].ex ? 2 : 1; return k >= c && k < c + (w.ex ? 2 : 1); }); if (ws[wi]) { ws[wi].style.outline = '3px solid #ffd500'; ws[wi].scrollIntoView({block: 'nearest', behavior: 'smooth'}); } } }, 600); };
  A.$('#fl').onclick = () => A.flash(A.$('#pbox'), words, () => vPacco(id));
  A.$('#ad').onclick = () => { const n = A.addCards(words, 'pk-' + p.id); A.toast(n ? `${n} parole aggiunte al ripasso` : 'Sono già nel ripasso'); A.header(); };
  A.$('#ex').onclick = () => {
    const ex = [{kind: 'match', pairs: A.pick(words, 5).map(w => [w.uk, w.it])}];
    A.pick(words, 12).forEach((w, k) => { const c = k % 3 === 2 ? cloze(w, all) : null; ex.push(c || A.vocabEx(w, words.length >= 4 ? words : all, k % 4)); });
    A.$('#wl').hidden = true;
    A.runner(A.$('#pbox'), ex, {title: p.title, xp: 2, onQuit: () => vPacco(id), onDone: (sc, rb) => {
      const st = PK(); st[p.id] = st[p.id] || {}; st[p.id].best = Math.max(st[p.id].best || 0, sc);
      if (sc >= 0.8) { const n = A.addCards(words, 'pk-' + p.id); if (n) A.toast(`${n} parole nel ripasso`); }
      A.save();
      rb.innerHTML = `<button class="btn ghost" id="rq">Rifai</button>${nxt ? `<a class="btn" href="#pacco-${A.esc(nxt.id)}">${A.esc(nxt.title)} →</a>` : ''}`;
      A.$('#rq').onclick = () => vPacco(id);
    }});
  };
}

/* =====================================================================
   MODALITÀ VOLO: blocchi di 25 minuti che alternano le attività
   ===================================================================== */
function activities() {
  const due = A.dueIds().length, nx = A.nextStep(), cu = curUnit(), r = RD();
  const story = stories().find(s => !(r[s.id] && r[s.id].done) && s.unit <= Math.max(1, cu)) || stories().find(s => !(r[s.id] && r[s.id].done));
  const pk = packs().find(p => (p.words || []).some(w => !A.S.cards[A.norm(w.uk)]));
  const wl = W(), wdue = lettersInOrder().filter(c => wl.L[c] && wl.L[c].due <= Date.now()).length, wnew = lettersInOrder().filter(c => !wl.L[c]).length;
  return [
    {k: 'ripasso', t: 'Ripasso dilazionato', d: due ? `${due} carte in scadenza: è la priorità, ricordare costa meno che reimparare.` : 'Nessuna carta in scadenza adesso: salta pure.', href: '#ripasso', ok: due > 0},
    {k: 'lezione', t: 'Nuova lezione', d: nx ? nx.label : 'Corso completato!', href: nx ? nx.href : '#corso', ok: !!nx},
    {k: 'scrittura', t: 'Scrittura con la Pencil', d: wnew ? `${wnew} forme di lettere ancora da imparare, ${wdue} da ripassare.` : `${wdue} lettere da ripassare e dettati di parole.`, href: '#scrittura', ok: true, auto: 'letters'},
    {k: 'lettura', t: 'Lettura e ascolto', d: story ? `Storia ${story.id}: ${A.plain(story.title)} · ${story.titleIt}` : 'Tutte le storie lette: riascoltale in modalità lenta.', href: story ? '#lettura-' + story.id : '#letture', ok: !!stories().length},
    {k: 'parole', t: 'Parole in contesto', d: pk ? `${pk.title}: ${(pk.words || []).length} parole con frasi d'esempio.` : 'Tutti i mazzi aggiunti al ripasso.', href: pk ? '#pacco-' + pk.id : '#parole', ok: !!pk}
  ];
}
function vVolo() {
  const v = VO(), acts = activities(), S = A.S;
  let i = v.i % acts.length, guard = 0;
  while (!acts[i].ok && guard++ < acts.length) i = (i + 1) % acts.length;
  const cur = acts[i], tot = totalT(), today = (S.time || {})[A.today()] || 0, goalH = 60;
  A.app.innerHTML = `<h1>In volo</h1><p class="lead">Studio a blocchi di circa 25 minuti, alternando ripasso, lezioni, scrittura, lettura e vocabolario. Alternare le attività (interleaving) e distanziare i ripassi fa ricordare di più che ripetere la stessa cosa per ore.</p>
  <div class="tiles"><div class="tile"><b id="vclock">${fmtT(today)}</b><span>di studio oggi</span></div><div class="tile"><b>${fmtT(tot)}</b><span>in totale</span></div><div class="tile"><b>${Object.keys(S.cards).length}</b><span>parole e frasi nel mazzo</span></div><div class="tile"><b>${v.blocks}</b><span>blocchi da 25 minuti</span></div></div>
  <div class="row small"><b>Verso le ${goalH} ore</b><span class="sp"></span><span>${(tot / 3600).toFixed(1)} h</span></div><div class="goal" style="margin:6px 0 22px"><i style="width:${Math.min(100, tot / 36 / goalH)}%"></i></div>
  <div class="card now-act"><div class="small muted">Prossimo blocco · ${A.esc(String(i + 1))} di ${acts.length}</div><h2 style="margin:4px 0">${A.esc(cur.t)}</h2><p>${A.esc(cur.d)}</p><div class="row"><a class="btn y" href="${cur.href}" id="vgo">Inizia</a><button class="btn ghost" id="vskip">Salta, il prossimo</button></div></div>
  <h2 style="margin-top:28px">Il giro completo</h2>
  <div class="sched vsched">${acts.map((a, k) => `<div class="it ${k === i ? 'on' : ''}"><div class="h">${k + 1}</div><div><b>${A.esc(a.t)}</b> <span class="small muted">· ${A.esc(a.d)}</span></div><a class="btn ghost sm" href="${a.href}" data-act="${k}">Vai</a></div>`).join('')}</div>
  <div class="grid2" style="margin-top:28px"><div class="card plain"><h3>Prima di partire</h3><ul class="small" style="padding-left:1.1em;margin:0"><li>Apri l'app una volta con la rete e aggiungila alla schermata Home: poi funziona anche in modalità aereo.</li><li>Scarica la voce ucraina <b>Lesya</b> (Impostazioni › Accessibilità › Contenuti letti › Voci › Ucraino).</li><li>Porta le cuffie: ascolta e ripeti sottovoce (shadowing).</li><li>Il progresso resta sull'iPad: ogni tanto copia il backup da Progressi.</li></ul></div>
  <div class="card plain"><h3>Ogni 25 minuti</h3><p class="small">L'app ti avvisa: alzati, cammina, bevi. Dopo la pausa ricordi meglio e in un volo lungo muoverti fa bene alla circolazione. Dormi quando puoi: il sonno consolida quello che hai studiato.</p></div></div>`;
  const go = k => { VO().i = k + 1; A.save(); if (acts[k].auto) autostart = acts[k].auto; };
  A.$('#vgo').onclick = () => go(i);
  A.$('#vskip').onclick = () => { VO().i = i + 1; A.save(); vVolo(); };
  A.$$('[data-act]').forEach(a => a.onclick = () => go(+a.dataset.act));
}

/* ---------- integrazione ---------- */
function route(h) {
  let m;
  if (h === 'scrittura') vScrittura();
  else if (h === 'letture') vLetture();
  else if ((m = h.match(/^lettura-(\d+)$/))) vLettura(+m[1]);
  else if (h === 'parole') vParole();
  else if ((m = h.match(/^pacco-([\w-]+)$/))) vPacco(m[1]);
  else if (h === 'volo') vVolo();
  else return false;
  return true;
}
function init(api) {
  A = api;
  document.addEventListener('click', e => { const t = e.target.closest('.tw'); if (t) { e.stopPropagation(); wordPop(t); } }, true);
  startClock();
}
return {init, route, example};
})();
