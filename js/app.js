/* Ucraino da zero: motore dell'app (viste, esercizi, ripetizione dilazionata, audio). */
{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ESC = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
const escT = s => { s = String(s ?? ''); if (s.includes('`')) s = st(s); return s.replace(/[&<>]/g, c => ESC[c]); };
const ACC = '́';
const UNITS = (() => { const seen = new Set(); return [...(window.UNITS || []), ...(window.UNITS_NEW || [])].filter(u => u && u.id && !seen.has(u.id) && seen.add(u.id)).sort((a, b) => a.id - b.id); })();
const REF = window.REF || [];
const PB = (window.PHRASEBOOK2 && window.PHRASEBOOK2.length) ? window.PHRASEBOOK2 : (window.PHRASEBOOK || []);
const AB = window.ALPHABET || [];
const AL = window.ALPHA_LESSONS || [];
const ORDER = window.ALPHABET_ORDER || '';
const app = $('#app');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
let onKey = null;
document.addEventListener('keydown', e => { if (onKey) onKey(e); });

/* ---------- stato salvato ---------- */
const KEY = 'ucraino-da-zero-v1';
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
const defState = () => ({v: 2, cards: {}, units: {}, alpha: {}, path: {done: {}}, created: Date.now(),
  settings: {rate: 0.85, voice: '', stress: true, translit: true, tin: true, kb: false, hideVoiceNote: false}});
function load() {
  try {
    const j = JSON.parse(localStorage.getItem(KEY));
    if (j && (j.v === 1 || j.v === 2)) { const d = defState(); const s = Object.assign(d, j, {settings: Object.assign(d.settings, j.settings || {})}); if (j.v === 1) migrate(s); return s; }
  } catch (e) {}
  return defState();
}
function migrate(s) { // v1 contava le scadenze in giorni: ora sono istanti (ms)
  const off = new Date().getTimezoneOffset() * 60000;
  for (const c of Object.values(s.cards || {})) { c.due = c.due * 864e5 + off; c.lrn = !c.reps; c.step = 0; }
  delete s.xp; delete s.volo; s.v = 2; s.path = s.path || {done: {}};
}
let S = load();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function addXP() {} // niente punti: resta solo per compatibilità con i moduli

/* ---------- testo ucraino ---------- */
const plain = s => String(s ?? '').replace(/[`́]/g, '');
const st = s => S.settings.stress ? String(s ?? '').replace(/`/g, ACC) : plain(s);
const norm = s => plain(s).toLowerCase().replace(/[’ʼ‘´]/g, "'").replace(/[.,!?;:«»"“”„()…–—-]/g, ' ').replace(/\s+/g, ' ').trim();
const TRM = {а:'a',б:'b',в:'v',г:'h',ґ:'g',д:'d',е:'e',є:'je',ж:'ž',з:'z',и:'y',і:'i',ї:'ji',й:'j',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'č',ш:'š',щ:'šč',ь:'ʼ',ю:'ju',я:'ja',"'":"'",'’':"'",'ʼ':"'"};
const ACV = {a:'á',e:'é',i:'í',o:'ó',u:'ú',y:'ý',A:'Á',E:'É',I:'Í',O:'Ó',U:'Ú',Y:'Ý'};
function tr(s) {
  s = String(s ?? '').replace(/́/g, '`');
  let out = '';
  for (const ch of s) {
    if (ch === '`') { for (let k = out.length - 1; k >= 0; k--) { if (ACV[out[k]]) { out = out.slice(0, k) + ACV[out[k]] + out.slice(k + 1); break; } } continue; }
    const lo = ch.toLowerCase(), m = TRM[lo];
    if (m === undefined) { out += ch; continue; }
    out += (ch !== lo && m) ? m[0].toUpperCase() + m.slice(1) : m;
  }
  return out;
}
const CYR = 'А-ЩЬЮЯЄІЇҐа-щьюяєіїґ';
const reCyr = new RegExp('[' + CYR + '][' + CYR + "'’ʼ`\\u0301-]*(?:[ \\u00a0]+[" + CYR + '][' + CYR + "'’ʼ`\\u0301-]*)*", 'g');
const say = (uk, cls = '', lang = '') => `<span class="say ${cls}"${lang ? ` data-lang="${lang}"` : ''} data-say="${esc(plain(uk))}">${escT(st(uk))}</span>`;
function rich(html, skipI) { // testo HTML dei nostri file dati: rende cliccabile ogni frase in cirillico
  // <i lang='ru'>: russo, letto con la voce russa; <i lang='sz'>: suržyk, voce ucraina; altri <i> nel compendio: non si leggono
  const stack = [];
  return String(html ?? '').replace(/(<[^>]*>)|([^<]+)/g, (m, tag, text) => {
    if (tag) {
      if (/^<i[\s>]/i.test(tag)) stack.push(/lang=['"]?ru/i.test(tag) ? 'ru' : /lang=['"]?sz/i.test(tag) ? 'uk' : skipI ? 'skip' : 'uk');
      else if (/^<\/i>/i.test(tag)) stack.pop();
      return tag;
    }
    const mode = stack.length ? stack[stack.length - 1] : 'uk';
    return mode === 'skip' ? text : text.replace(reCyr, w => say(w, mode === 'ru' ? 'ru' : '', mode === 'ru' ? 'ru' : ''));
  });
}
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const spk = uk => `<button class="spk" data-say="${esc(plain(uk))}" aria-label="Ascolta">${SPK}</button>`;
const trl = uk => S.settings.translit ? ` <span class="tr">${escT(tr(uk))}</span>` : '';
function table(t) {
  if (!t || !t.head) return '';
  const cell = x => rich(escT(x));
  return `<div class="tw"><table><thead><tr>${t.head.map(h => `<th>${cell(h)}</th>`).join('')}</tr></thead><tbody>${(t.rows || []).map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function lev(a, b) {
  const d = Array.from({length: a.length + 1}, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 3200);
}

/* ---------- audio (sintesi vocale del browser) ---------- */
const TTS = {
  ok: 'speechSynthesis' in window, vs: [], v: null, seqId: 0,
  load() {
    if (!this.ok) return;
    const all = speechSynthesis.getVoices() || [];
    this.vs = all.filter(v => /^uk/i.test(v.lang));
    this.ru = all.filter(v => /^ru/i.test(v.lang));
    const rank = v => { const id = (v.voiceURI || '') + ' ' + v.name; return /premium/i.test(id) ? 4 : /enhanced|migliorat|natural|neural|online/i.test(id) ? 3 : /compact/i.test(id) ? 1 : 2; };
    this.vs.sort((a, b) => rank(b) - rank(a)); this.ru.sort((a, b) => rank(b) - rank(a));
    this.rank = rank;
    const saved = S.settings.voice;
    this.v = saved === '__auto' ? null : this.vs.find(v => v.voiceURI === saved) || (this.vs[0] && rank(this.vs[0]) >= 3 ? this.vs[0] : null);
  },
  // voce per lingua e sesso: le voci non dichiarano il sesso, si riconosce dal nome (Yuri, Milena, Lesya…)
  voice(lang, sex) {
    const list = lang === 'ru' ? (this.ru || []) : this.vs;
    if (!list.length) return lang === 'ru' ? null : this.v;
    if (lang !== 'ru') { const m = sex === 'm' && list.find(v => /ostap|oleh|male|чолов/i.test(v.name)); return m || this.v; }
    const male = /yuri|юрий|dmitr|pavel|maxim|ostap|oleh|male|чолов/i, fem = /milena|katya|lesya|polina|svetlana|daria|irina|female|жін/i;
    if (lang !== 'ru' && !sex) return this.v || list[0];
    return list.find(v => sex === 'm' ? male.test(v.name) : fem.test(v.name)) || (lang === 'ru' ? list[0] : this.v || list[0]);
  },
  // o: {lang:'uk'|'ru', sex:'m'|'f', rate, pitch}
  say(t, el, onend, fromSeq, o = {}) {
    if (!this.ok) { toast('Questo browser non supporta l\'audio.'); return; }
    if (!fromSeq) this.seqId++;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(plain(t));
    const ru = o.lang === 'ru', v = this.voice(ru ? 'ru' : 'uk', o.sex);
    u.lang = ru ? 'ru-RU' : 'uk-UA'; if (v) u.voice = v; u.rate = o.rate || S.settings.rate; if (o.pitch) u.pitch = o.pitch;
    $$('.playing').forEach(x => x.classList.remove('playing'));
    if (el) el.classList.add('playing');
    u.onend = u.onerror = () => { if (el) el.classList.remove('playing'); if (onend) onend(); };
    speechSynthesis.speak(u);
  },
  seq(list, onStep, gap = 400) {
    const id = ++this.seqId; let i = 0;
    const go = () => {
      if (id !== this.seqId) return;
      if (i >= list.length) { onStep && onStep(-1); return; }
      onStep && onStep(i);
      this.say(list[i], null, () => { if (id !== this.seqId) return; const g = (typeof gap === 'function' ? gap(list[i]) : gap) * (S.settings.gap || 1); i++; setTimeout(go, g); }, true);
    };
    go();
  },
  // una frase parola per parola, con una pausa tra le parole (per sentire dove finisce ciascuna)
  words(t, onStep) { const ws = plain(t).split(/\s+/).map(w => w.replace(/^[«("„]+|[.,!?;:»)"…]+$/g, '')).filter(Boolean); this.seq(ws, onStep, 650); },
  stop() { this.seqId++; if (this.ok) speechSynthesis.cancel(); }
};
if (TTS.ok) { TTS.load(); speechSynthesis.onvoiceschanged = () => { TTS.load(); voiceNote(); }; }
function voiceNote() {
  const n = $('#notice');
  if (!TTS.ok || TTS.vs.length || S.settings.hideVoiceNote) { n.innerHTML = ''; return; }
  n.innerHTML = `<div class="note"><div class="note-in"><span><b>Nessuna voce ucraina trovata.</b> Su iPad: <b>Impostazioni › Accessibilità › Contenuti letti › Voci › Ucraino › Lesya</b> e scarica la voce (meglio la versione «Migliorata»), poi riapri l'app. Scaricala prima di partire: in volo non c'è rete. Sul computer usa Microsoft Edge (voci Polina e Ostap).</span><span class="sp"></span><button id="hidevn">Ho capito</button></div></div>`;
  $('#hidevn').onclick = () => { S.settings.hideVoiceNote = true; save(); n.innerHTML = ''; };
}
setTimeout(voiceNote, 1500);

/* ---------- digitazione: traslitterazione e tastiera ---------- */
const LAT = {a:'а',b:'б',v:'в',h:'г',g:'ґ',d:'д',e:'е',z:'з',y:'и',i:'і',j:'й',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',r:'р',s:'с',t:'т',u:'у',f:'ф',x:'х',c:'ц',w:'щ',q:'ь'};
const COMBO = {'сh':'ш','зh':'ж','кh':'х','цh':'ч','йа':'я','йу':'ю','йе':'є','йі':'ї','иа':'я','иу':'ю','ие':'є','иі':'ї',
  'аи':'ай','еи':'ей','ои':'ой','уи':'уй','іи':'ій','яи':'яй','юи':'юй','єи':'єй','їи':'їй'};
function applyKey(pre, ch) {
  const lo = ch.toLowerCase(), up = ch !== lo;
  if (!(lo in LAT)) return pre + ch;
  const prev = pre.slice(-1), pl = prev.toLowerCase(), pu = prev !== pl;
  const nc = lo === 'h' ? 'h' : LAT[lo];
  const c = COMBO[pl + nc];
  if (c) {
    const r = pu ? c[0].toUpperCase() + c.slice(1) : c;
    let out = pre.slice(0, -1) + r;
    const p2 = out.slice(-2, -1);
    if (r.slice(-1).toLowerCase() === 'ч' && p2.toLowerCase() === 'ш') out = out.slice(0, -2) + (p2 !== p2.toLowerCase() ? 'Щ' : 'щ');
    return out;
  }
  const base = nc === 'h' ? 'г' : nc;
  return pre + (up ? base.toUpperCase() : base);
}
const fullConvert = s => [...String(s)].reduce(applyKey, '');
function attachTranslit(inp, pv) {
  inp.addEventListener('beforeinput', ev => {
    if (!S.settings.tin || ev.inputType !== 'insertText' || !ev.data || ev.data.length !== 1) return;
    if (!(ev.data.toLowerCase() in LAT)) return;
    ev.preventDefault();
    const s = inp.selectionStart, e = inp.selectionEnd, v = inp.value;
    const pre = applyKey(v.slice(0, s), ev.data);
    inp.value = pre + v.slice(e); inp.setSelectionRange(pre.length, pre.length);
    inp.dispatchEvent(new Event('input'));
  });
  inp.addEventListener('input', () => {
    if (!pv) return;
    pv.textContent = (S.settings.tin && /[a-z]/i.test(inp.value)) ? '→ ' + fullConvert(inp.value) : '';
  });
}
const readInput = inp => S.settings.tin ? fullConvert(inp.value) : inp.value;
const KB = ['йцукенгшщзхї', 'фівапролджє', "ґячсмитьбю'"];
const kbTools = () => `<div class="tools"><button type="button" class="btn ghost sm" data-kbt>Tastiera ucraina</button><label class="ck small"><input type="checkbox" data-tin ${S.settings.tin ? 'checked' : ''}> Traslitterazione automatica (pryvit → привіт)</label></div><div class="kb" ${S.settings.kb ? '' : 'hidden'}>${KB.map(r => `<div class="r">${[...r].map(c => `<button type="button" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div>`).join('')}<div class="r"><button type="button" class="w2" data-k=" ">spazio</button><button type="button" class="w2" data-k="BS">⌫ cancella</button></div></div>`;
function attachKb(box, inp) {
  const kb = $('.kb', box);
  $('[data-kbt]', box).onclick = () => { kb.hidden = !kb.hidden; S.settings.kb = !kb.hidden; save(); };
  $('[data-tin]', box).onchange = e => { S.settings.tin = e.target.checked; save(); inp.dispatchEvent(new Event('input')); };
  kb.addEventListener('mousedown', e => e.preventDefault());
  kb.addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = b.dataset.k, s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? s, v = inp.value;
    if (k === 'BS') { const a = s === en ? Math.max(0, s - 1) : s; inp.value = v.slice(0, a) + v.slice(en); inp.setSelectionRange(a, a); }
    else { inp.value = v.slice(0, s) + k + v.slice(en); inp.setSelectionRange(s + k.length, s + k.length); }
    inp.dispatchEvent(new Event('input')); inp.focus();
  });
}

/* ---------- ripetizione dilazionata ----------
   Una voce nuova torna dopo 10 minuti, poi dopo 1 ora (passi di apprendimento), poi dopo 1 giorno;
   da lì gli intervalli crescono con il fattore di facilità (SM-2). Le scadenze sono in millisecondi,
   così il ripasso funziona anche dentro una sessione lunga di molte ore. */
const MIN = 60000, STEPS = [10, 60];
const cid = uk => norm(uk);
function addCards(list, src, delayMin = 0) {
  let n = 0; const t = Date.now();
  for (const w of list || []) {
    if (!w || !w.uk) continue;
    const id = cid(w.uk);
    if (!id || S.cards[id]) continue;
    S.cards[id] = {uk: w.uk, it: w.it, src, ivl: 0, ef: 2.5, reps: 0, lapses: 0, lrn: true, step: 0, due: t + delayMin * MIN, added: t};
    n++;
  }
  if (n) save();
  return n;
}
const dueIds = () => { const t = Date.now(); return Object.keys(S.cards).filter(id => S.cards[id].due <= t); };
function nextIvl(c, q) { // in minuti
  if (q === 0) return 1;
  if (c.lrn) {
    if (q === 3) return Math.max(4, c.ivl || 0) * 1440;
    if (q === 1) return STEPS[c.step || 0] || STEPS[0];
    const s = (c.step || 0) + 1;
    return s < STEPS.length ? STEPS[s] : Math.max(1, c.ivl || 1) * 1440;
  }
  if (q === 1) return Math.max(1, Math.round(c.ivl * 1.2)) * 1440;
  if (q === 2) return Math.max(c.ivl + 1, Math.round(c.ivl * c.ef)) * 1440;
  return Math.max(c.ivl + 2, Math.round(c.ivl * c.ef * 1.3)) * 1440;
}
function grade(id, q) {
  const c = S.cards[id]; if (!c) return;
  const m = nextIvl(c, q);
  if (q === 0) { if (!c.lrn) { c.lapses++; c.ef = Math.max(1.3, c.ef - 0.2); c.ivl = Math.max(1, Math.round(c.ivl * 0.5)); } c.lrn = true; c.step = 0; }
  else if (c.lrn) { if (q === 2) c.step = (c.step || 0) + 1; if (q === 3 || c.step >= STEPS.length) { c.lrn = false; c.step = 0; c.ivl = Math.round(m / 1440); c.reps++; } }
  else { c.reps++; c.ivl = Math.round(m / 1440); if (q === 1) c.ef = Math.max(1.3, c.ef - 0.15); if (q === 3) c.ef += 0.15; }
  c.due = Date.now() + m * MIN; c.last = Date.now();
  S.revs = (S.revs || 0) + 1; if (q) S.revOk = (S.revOk || 0) + 1;
  save();
}
const fmtIvl = m => { if (m < 60) return m + ' min'; if (m < 1440) return Math.round(m / 60) + ' h'; const d = Math.round(m / 1440); return d < 30 ? d + ' g' : d < 365 ? Math.round(d / 30) + ' mesi' : (d / 365).toFixed(1) + ' anni'; };

/* frase d'esempio (apprendimento in contesto): dai file examples.js e vocab-plus.js */
function exHtml(w, inline) {
  const e = window.EXTRA && EXTRA.example ? EXTRA.example(w) : null;
  if (!e) return '';
  return inline ? `<span class="exs">${say(e.uk)} <span class="muted">${escT(e.it)}</span></span>` : `<div class="exb">${spk(e.uk)}<div><div class="uk">${say(e.uk)}</div><div class="small muted">${escT(e.it)}</div></div></div>`;
}

/* ---------- progresso ---------- */
const SECS = [['parole', 'Parole'], ['frasi', 'Frasi'], ['dialogo', 'Dialogo'], ['grammatica', 'Grammatica'], ['esercizi', 'Esercizi'], ['cultura', 'Cultura']];
const US = id => S.units[id] || (S.units[id] = {seen: {}, best: 0, done: false});
function unitProg(id) { return window.PATH ? PATH.unitProg(id) : (S.units[id] && S.units[id].done ? 1 : 0); }
const alphaDone = g => !!(S.alpha[g] && S.alpha[g].done);
const alphaProg = () => AL.length ? AL.filter(l => alphaDone(l.g)).length / AL.length : 0;
function nextStep() { return window.PATH ? PATH.nextInfo() : null; }
const allWords = () => UNITS.flatMap(u => u.words || []);

/* ---------- motore degli esercizi ---------- */
const RENDER = {
  choice(box, e, done) {
    box.innerHTML = `<div class="qk">${esc(e.label || '')}</div><div class="q">${e.prompt}</div><div class="opts">${e.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span><span>${o.html}</span></button>`).join('')}</div>`;
    if (e.auto) setTimeout(() => TTS.say(e.auto), 250);
    let answered = false; const btns = $$('.opt', box);
    const choose = i => {
      if (answered) return; answered = true;
      const ok = e.options[i].ok;
      btns.forEach((b, j) => { b.disabled = true; if (e.options[j].ok) b.classList.add('ok'); else if (j === i) b.classList.add('bad'); });
      if (e.sayAfter) TTS.say(e.sayAfter);
      done(ok, {html: e.after || ''});
    };
    btns.forEach(b => b.onclick = () => choose(+b.dataset.i));
    onKey = ev => { const n = +ev.key; if (!answered && n >= 1 && n <= btns.length) { ev.preventDefault(); choose(n - 1); } };
  },
  type(box, e, done) {
    box.innerHTML = `<div class="qk">${esc(e.label || '')}</div><div class="q">${e.prompt}</div>${e.hint ? `<p class="small muted">Suggerimento: ${rich(escT(e.hint))}</p>` : ''}<input class="inp" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="uk" placeholder="Scrivi in ucraino…" aria-label="Risposta"><div class="preview" id="pv"></div>${kbTools()}<div class="row" style="margin-top:12px"><span class="sp"></span><button class="btn ghost sm" id="idk">Non lo so</button><button class="btn" id="chk">Controlla</button></div>`;
    const inp = $('#ans', box); attachTranslit(inp, $('#pv', box)); attachKb(box, inp);
    setTimeout(() => inp.focus(), 60);
    let answered = false;
    const check = skip => {
      if (answered) return;
      const v = norm(readInput(inp));
      if (!v && !skip) { inp.focus(); return; }
      answered = true; inp.disabled = true; $('#chk', box).disabled = true; $('#idk', box).disabled = true;
      const ans = [].concat(e.answers); let ok = false, near = false;
      if (!skip) for (const a of ans) { const na = norm(a); if (na === v) { ok = true; break; } if (na.length >= 5 && lev(na, v) <= 1) near = true; }
      const good = ok || near, right = e.full || ans[0];
      TTS.say(right);
      done(good, {near: near && !ok, html: `<p>${good && !near ? 'Risposta:' : 'Risposta corretta:'} <b class="uk" style="font-size:19px">${say(right)}</b>${trl(right)}</p>${near && !ok ? '<p class="small">Hai fatto un piccolo errore di battitura: controlla la differenza.</p>' : ''}`});
    };
    $('#chk', box).onclick = () => check(false);
    $('#idk', box).onclick = () => check(true);
    onKey = ev => { if (ev.key === 'Enter' && !answered) { ev.preventDefault(); check(false); } };
  },
  order(box, e, done) {
    const raw = String(e.answer).replace(/[.,!?;:«»]/g, '').split(/\s+/).filter(Boolean);
    let pool = shuffle(raw.map((w, i) => ({w, i})));
    if (raw.length > 1 && pool.every((p, k) => p.i === k)) pool.reverse();
    let sel = [], answered = false;
    box.innerHTML = `<div class="qk">Metti le parole nell'ordine giusto</div><div class="q">${e.prompt}</div><div class="chips target" id="tg" aria-label="La tua frase"></div><div class="chips" id="pl"></div><div class="row"><button class="btn ghost sm" id="rs">Ricomincia</button><span class="sp"></span><button class="btn" id="chk">Controlla</button></div>`;
    const draw = () => {
      $('#tg', box).innerHTML = sel.map((p, k) => `<button class="chip" data-t="${k}">${escT(st(p.w))}</button>`).join('');
      $('#pl', box).innerHTML = pool.map((p, k) => sel.includes(p) ? '' : `<button class="chip" data-p="${k}">${escT(st(p.w))}</button>`).join('');
    };
    box.addEventListener('click', ev => {
      if (answered) return;
      const a = ev.target.closest('[data-p]'), b = ev.target.closest('[data-t]');
      if (a) { const p = pool[+a.dataset.p]; sel.push(p); TTS.say(p.w); draw(); }
      if (b) { sel.splice(+b.dataset.t, 1); draw(); }
    });
    $('#rs', box).onclick = () => { if (!answered) { sel = []; draw(); } };
    const check = () => {
      if (answered || !sel.length) return; answered = true;
      const ok = norm(sel.map(p => p.w).join(' ')) === norm(e.answer);
      TTS.say(e.answer);
      done(ok, {html: `<p>${ok ? 'Frase:' : 'Ordine corretto:'} <b class="uk" style="font-size:19px">${say(e.answer)}</b>${trl(e.answer)}</p>`});
    };
    $('#chk', box).onclick = check;
    onKey = ev => { if (ev.key === 'Enter' && !answered) { ev.preventDefault(); check(); } };
    draw();
  },
  match(box, e, done) {
    const L = shuffle(e.pairs.map((p, i) => ({t: p[0], i}))), R = shuffle(e.pairs.map((p, i) => ({t: p[1], i})));
    let sl = null, sr = null, left = e.pairs.length, miss = 0;
    box.innerHTML = `<div class="qk">Abbina ogni parola alla sua traduzione</div><div class="match"><div class="col">${L.map(x => `<button class="opt" data-s="L" data-i="${x.i}">${escT(st(x.t))}</button>`).join('')}</div><div class="col">${R.map(x => `<button class="opt" data-s="R" data-i="${x.i}">${escT(x.t)}</button>`).join('')}</div></div>`;
    const test = () => {
      if (!sl || !sr) return;
      if (sl.dataset.i === sr.dataset.i) { sl.classList.add('gone'); sr.classList.add('gone'); left--; }
      else { miss++; const a = sl, b = sr; a.classList.add('bad'); b.classList.add('bad'); setTimeout(() => { a.classList.remove('bad'); b.classList.remove('bad'); }, 550); }
      sl.classList.remove('sel'); sr.classList.remove('sel'); sl = sr = null;
      if (!left) done(miss <= 1, {html: `<p>${miss ? miss + (miss === 1 ? ' errore' : ' errori') : 'Nessun errore'}.</p>`});
    };
    $$('.opt', box).forEach(b => b.onclick = () => {
      if (b.dataset.s === 'L') { if (sl) sl.classList.remove('sel'); sl = b; TTS.say(e.pairs[+b.dataset.i][0]); }
      else { if (sr) sr.classList.remove('sel'); sr = b; }
      b.classList.add('sel'); test();
    });
    onKey = null;
  }
};
function runner(box, items, opt = {}) {
  const q = items.map(x => ({...x})), total = q.length; let first = 0, done = 0;
  box.innerHTML = `<div class="ex"><div class="row"><span class="small muted">${esc(opt.title || '')}</span><span class="sp"></span><span class="small muted" id="cnt"></span><button class="btn ghost sm" id="quit">Esci</button></div><div class="prog"><i id="pbar"></i></div><div id="exb"></div></div>`;
  const exb = $('#exb', box);
  $('#quit', box).onclick = () => { onKey = null; TTS.stop(); opt.onQuit && opt.onQuit(); };
  const upd = () => { $('#pbar', box).style.width = (done / total * 100) + '%'; $('#cnt', box).textContent = `${done}/${total}`; };
  const next = () => {
    upd(); onKey = null;
    if (!q.length) return finish();
    const e = q.shift(); exb.innerHTML = '';
    const area = document.createElement('div'); exb.appendChild(area);
    RENDER[e.kind](area, e, (ok, info = {}) => feedback(e, ok, info));
  };
  const feedback = (e, ok, info) => {
    if (ok && !e._r) first++;
    if (ok || e._r) done++;
    else q.splice(Math.min(3, q.length), 0, {...e, _r: 1});
    upd();
    const fb = document.createElement('div');
    fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<h4>${ok ? (info.near ? 'Giusto, con un errore di battitura.' : 'Giusto.') : 'Sbagliato. <span class="small muted">La domanda torna tra poco.</span>'}</h4>${info.html || ''}${e.explain ? `<p class="small">${rich(escT(e.explain))}</p>` : ''}<div class="row" style="margin-top:10px"><span class="sp"></span><button class="btn" id="cont">Continua ↵</button></div>`;
    exb.appendChild(fb);
    let gone = false; const go = () => { if (gone) return; gone = true; next(); };
    $('#cont', fb).onclick = go;
    if (ok && !e.explain && !opt.manual) { const t0 = Date.now(); const wait = () => { if (gone || !fb.isConnected) return; if (Date.now() - t0 > 7000 || (Date.now() - t0 > 1300 && !(TTS.ok && speechSynthesis.speaking))) go(); else setTimeout(wait, 250); }; setTimeout(wait, 1300); }
    setTimeout(() => { if (!gone) { $('#cont', fb).focus({preventScroll: true}); onKey = ev => { if (ev.key === 'Enter') { ev.preventDefault(); go(); } }; } }, 80);
    fb.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  };
  const finish = () => {
    onKey = null;
    const sc = total ? first / total : 1, pct = Math.round(sc * 100);
    const msg = pct >= 80 ? 'Obiettivo raggiunto (80% al primo tentativo).' : 'Sotto l\'80% al primo tentativo: le voci sbagliate torneranno presto nel ripasso.';
    box.innerHTML = `<div class="ex"><div class="result"><div class="score">${pct}%</div><p class="lead" style="margin:12px auto">${msg}</p><p class="small muted">Giuste al primo tentativo: ${first} su ${total}</p><div class="row" style="justify-content:center" id="resbtn"></div></div></div>`;
    opt.onDone && opt.onDone(sc, $('#resbtn', box));
  };
  next();
}
function vocabEx(w, pool, m) {
  const others = pick(pool.filter(x => norm(x.uk) !== norm(w.uk) && x.it !== w.it), 3);
  const opts = (right, wrong) => shuffle([{html: right, ok: true}, ...wrong.map(h => ({html: h, ok: false}))]);
  const canListen = TTS.ok && TTS.vs.length;
  if (m === 2 && !canListen) m = 0;
  if (m === 3 && (plain(w.uk).length > 16 || others.length < 3)) m = 1;
  if (m === 0) return {kind: 'choice', label: 'Che cosa significa?', prompt: `<span class="uk" style="font-size:1.3em">${say(w.uk)}</span>${trl(w.uk)}`, auto: w.uk, options: opts(escT(w.it), others.map(o => escT(o.it)))};
  if (m === 1) return {kind: 'choice', label: 'Come si dice in ucraino?', prompt: escT(w.it), sayAfter: w.uk, options: opts(escT(st(w.uk)), others.map(o => escT(st(o.uk))))};
  if (m === 2) return {kind: 'choice', label: 'Ascolta e scegli la parola', prompt: `<button class="btn y" data-say="${esc(plain(w.uk))}">${SPK} Ascolta di nuovo</button>`, auto: w.uk, options: opts(escT(st(w.uk)), others.map(o => escT(st(o.uk)))), after: `<p>${say(w.uk)}: ${escT(w.it)}</p>`};
  return {kind: 'type', label: 'Scrivi in ucraino', prompt: escT(w.it), answers: [w.uk]};
}
function qHtml(q) { return rich(escT(q)).replace(/_{2,}/g, '<span class="gap">?</span>'); }
function drillEx(d) {
  if (!d || !d.type) return null;
  if (d.type === 'choice' && Array.isArray(d.options)) {
    const full = /_{2,}/.test(d.q || '') ? String(d.q).replace(/_{2,}/, d.options[d.answer]) : '';
    return {kind: 'choice', label: 'Scegli la risposta giusta', prompt: qHtml(d.q), options: d.options.map((o, i) => ({html: escT(st(o)), ok: i === d.answer})), explain: d.explain, after: full ? `<p>${say(full)}</p>` : '', sayAfter: full || ''};
  }
  if (d.type === 'fill') return {kind: 'type', label: 'Completa', prompt: qHtml(d.q), hint: d.hint, answers: [d.answer, ...(d.accept || [])], full: String(d.q).replace(/_{2,}/, d.answer), explain: d.explain};
  if (d.type === 'order') return {kind: 'order', prompt: escT(d.it), answer: d.answer, explain: d.explain};
  if (d.type === 'translate') return {kind: 'type', label: 'Traduci in ucraino', prompt: escT(d.it), hint: d.hint, answers: [].concat(d.answer), explain: d.explain};
  return null;
}
function unitExercises(u) {
  const words = u.words || [], pool = words.length >= 4 ? words : allWords(), ex = [];
  if (words.length >= 4) ex.push({kind: 'match', pairs: pick(words, 5).map(w => [w.uk, w.it])});
  pick(words, Math.min(8, words.length)).forEach((w, i) => ex.push(vocabEx(w, pool, i % 4)));
  (u.drills || []).forEach(d => { const e = drillEx(d); if (e) ex.push(e); });
  return ex;
}

/* ---------- viste ---------- */
function header() {
  const n = dueIds().length;
  const r = $('#nav a[href="#ripasso"]'); if (r) r.innerHTML = 'Ripasso' + (n ? `<span class="badge">${n}</span>` : '');
}
function setNav() {
  const h = (location.hash.slice(1) || 'studio').replace(/^(oggi|passo-.*)$/, 'studio').replace(/^unit-.*/, 'corso').replace(/^alfabeto-.*/, 'alfabeto').replace(/^gram-.*/, 'grammatica').replace(/^lettura-.*/, 'letture').replace(/^pacco-.*/, 'parole').replace(/^russo-.*/, 'russo').replace(/^ascolto-.*/, 'ascolto').replace(/^kyiv-.*/, 'kyiv');
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h));
  const on = $('#nav a.on'); if (on) on.scrollIntoView({block: 'nearest', inline: 'nearest'});
}
function vCorso() {
  const lv = [['A1.1', 'Le basi', 1, 8], ['A1.2', 'La vita quotidiana', 9, 16], ['A2', 'Verso l\'indipendenza', 17, 24], ['A2+', 'I casi al plurale e il movimento', 25, 28], ['B1', 'Parlare davvero', 29, 40]];
  const ap = window.PATH ? PATH.alphaProg() : alphaProg(), nx = nextStep();
  const row = u => { const p = unitProg(u.id), d = p >= 1; return `<a class="unit ${d ? 'done' : ''}" href="#unit-${u.id}"><div class="num">${u.id}</div><div><div class="t">${escT(st(u.title))} <span class="muted" style="font-weight:400">· ${esc(u.titleIt)}</span></div><div class="s">${esc(u.goal)}</div></div><div class="bar" title="${Math.round(p * 100)}%"><i style="width:${p * 100}%"></i></div></a>`; };
  const SCN = window.SC ? SC.all() : [];
  if (SCN.length >= 40 && window.PATH) {
    const chs = [...new Set(SCN.map(s => s.chapter))];
    const srow = s => { const p = PATH.sceneProg(s.id); return `<a class="unit ${p >= 1 ? 'done' : ''}" href="#passo-sc-${s.id}"><div class="num">${s.n}</div><div><div class="t">${escT(s.title)}</div><div class="s">${escT(s.situation.length > 120 ? s.situation.slice(0, 117) + '…' : s.situation)}</div></div><div class="bar"><i style="width:${Math.round(p * 100)}%"></i></div></a>`; };
    app.innerHTML = `<h1>Mappa del corso</h1><p class="lead"><b>Parte 1</b>: ${SCN.length} scene a Kyiv, in cui le frasi crescono un pezzo per volta e arrivano le lettere e la grammatica di base. <b>Parte 2</b>: le unità ${UNITS.filter(u => u.id > 16).map(u => u.id)[0]}–${UNITS.length}, fino al livello B1. <b>Percorso</b> ti porta sempre al passo successivo; da qui puoi riaprire qualsiasi scena o unità.</p>
    ${nx ? `<div class="row" style="margin:14px 0 4px"><a class="btn y" href="#studio">Riprendi: ${esc(nx.label)}</a></div>` : ''}
    ${chs.map((c, k) => `<div class="lvl"><h2 style="margin:0">${k + 1}</h2><span>${esc(c)}</span></div><div class="units">${SCN.filter(s => s.chapter === c).map(srow).join('')}</div>`).join('')}
    <h2 style="margin-top:34px">Parte 2</h2>
    ${lv.map(([c, n, a, b]) => { const us = UNITS.filter(u => u.id >= a && u.id <= b && u.id > 16); return us.length ? `<div class="lvl"><h2 style="margin:0">${c}</h2><span>${n} · unità ${us[0].id}–${us[us.length - 1].id}</span></div><div class="units">${us.map(row).join('')}</div>` : ''; }).join('')}
    <details style="margin-top:30px"><summary><b>Da consultare</b>: l'alfabeto completo e le unità 1–16 del corso base (la Parte 1 le copre già dentro le scene)</summary>
    <div class="units" style="margin-top:12px"><a class="unit" href="#alfabeto"><div class="num">А</div><div><div class="t">Alfabeto</div><div class="s">Tutte le 33 lettere, con suono, esempi e scrittura a mano.</div></div></a>${UNITS.filter(u => u.id <= 16).map(row).join('')}</div></details>`;
    return;
  }
  app.innerHTML = `<h1>Mappa del corso</h1><p class="lead">L'ordine del percorso: alfabeto, poi ${UNITS.length} unità dal livello zero al B1, con il lessico più frequente inserito tra un'unità e l'altra. <b>Studia</b> ti porta sempre al passo successivo. Da qui puoi aprire qualsiasi unità per consultarla.</p>
  ${nx ? `<div class="row" style="margin:14px 0 4px"><a class="btn y" href="#studio">Riprendi: ${esc(nx.label)}</a></div>` : ''}
  <div class="units" style="margin-top:20px"><a class="unit ${ap >= 1 ? 'done' : ''}" href="#alfabeto"><div class="num">А</div><div><div class="t">Alfabeto <span class="muted" style="font-weight:400">· ${AL.length} lezioni</span></div><div class="s">Leggere, pronunciare e scrivere a mano le 33 lettere.</div></div><div class="bar"><i style="width:${ap * 100}%"></i></div></a></div>
  ${lv.map(([c, n, a, b]) => { const us = UNITS.filter(u => u.id >= a && u.id <= b); return us.length ? `<div class="lvl"><h2 style="margin:0">${c}</h2><span>${n} · unità ${a}–${b}</span></div><div class="units">${us.map(row).join('')}</div>` : ''; }).join('')}`;
}

function vUnit(id) {
  const u = UNITS.find(x => x.id === id);
  if (!u) { app.innerHTML = `<h1>Unità non trovata</h1><p><a href="#corso">Torna al corso</a></p>`; return; }
  const s = US(id);
  const first = SECS.find(([k]) => !s.seen[k]);
  const sec = s.cur || (first ? first[0] : 'parole');
  const prev = UNITS.find(x => x.id === id - 1), nxt = UNITS.find(x => x.id === id + 1);
  app.innerHTML = `<p class="small muted"><a href="#corso">Corso</a> › Unità ${id}${s.done ? ' · completata' : ''}</p><h1>${say(u.title)}</h1><p class="lead"><b>${esc(u.titleIt)}.</b> ${esc(u.goal)}</p><div class="tabs" id="tabs" role="tablist"></div><div id="sec"></div>
  <div class="row" style="margin-top:40px;border-top:1px solid var(--line);padding-top:16px">${prev ? `<a href="#unit-${prev.id}">← Unità ${prev.id}</a>` : ''}<span class="sp"></span>${nxt ? `<a href="#unit-${nxt.id}">Unità ${nxt.id} →</a>` : ''}</div>`;
  showSec(u, sec);
}
function tabs(u, k) {
  const s = US(u.id);
  $('#tabs').innerHTML = SECS.map(([key, lab]) => `<button role="tab" aria-selected="${key === k}" class="${key === k ? 'on' : ''}" data-k="${key}">${lab}${(key === 'esercizi' ? s.done : s.seen[key]) ? '<span class="tick">✓</span>' : ''}</button>`).join('');
  $$('#tabs button').forEach(b => b.onclick = () => showSec(u, b.dataset.k));
}
function finishBar(u, k) {
  const i = SECS.findIndex(x => x[0] === k), nx = SECS[i + 1];
  return `<div class="row" style="margin-top:26px"><span class="sp"></span><button class="btn" id="fin">${nx ? `Fatto, avanti: ${nx[1]} →` : 'Fatto'}</button></div>`;
}
function bindFinish(u, k, extra) {
  const b = $('#fin'); if (!b) return;
  b.onclick = () => {
    const s = US(u.id);
    if (!s.seen[k]) { s.seen[k] = 1; addXP(5); }
    if (extra) extra();
    save();
    const i = SECS.findIndex(x => x[0] === k), nx = SECS[i + 1];
    if (nx) showSec(u, nx[0]); else { tabs(u, k); toast('Sezione completata'); }
    window.scrollTo({top: 0});
  };
}
function showSec(u, k) {
  TTS.stop(); onKey = null;
  const s = US(u.id); s.cur = k; save();
  tabs(u, k);
  const box = $('#sec');
  if (k === 'parole') {
    box.innerHTML = `<div class="row" style="margin-bottom:14px"><button class="btn ghost sm" id="pa">${SPK} Ascolta tutte</button><button class="btn ghost sm" id="fl">Mettiti alla prova con le schede</button><span class="small muted">Leggi, ascolta, ripeti ad alta voce ogni parola.</span></div><div class="words" id="wl">${(u.words || []).map(w => `<div class="w">${spk(w.uk)}<div><span class="uk">${say(w.uk)}</span>${trl(w.uk)}<span class="it">${escT(w.it)}</span>${exHtml(w, true)}</div></div>`).join('')}</div>${finishBar(u, k)}<p class="small muted" style="text-align:right">Premendo «Fatto» le parole entrano nel tuo mazzo di ripasso.</p>`;
    $('#pa').onclick = () => { const ws = $$('#wl .w'); TTS.seq((u.words || []).map(w => w.uk), i => { ws.forEach(x => x.classList.remove('now')); ws.forEach(x => x.style.outline = ''); if (i >= 0) { ws[i].style.outline = '3px solid #ffd500'; } }, 700); };
    $('#fl').onclick = () => flash(box, u.words || [], () => showSec(u, 'parole'));
    bindFinish(u, k, () => { const n = addCards(u.words, 'u' + u.id); if (n) toast(`${n} parole aggiunte al ripasso`); });
  } else if (k === 'frasi') {
    box.innerHTML = `<p class="small muted">Frasi pronte da usare: imparale come blocchi interi, senza analizzarle troppo.</p><div class="lines">${(u.phrases || []).map(p => `<div class="line" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="uk">${say(p.uk)}</div>${S.settings.translit ? `<div class="tr">${escT(tr(p.uk))}</div>` : ''}<div class="it">${escT(p.it)}</div></div>${spk(p.uk)}</div>`).join('')}</div>${finishBar(u, k)}`;
    bindFinish(u, k, () => { const n = addCards(u.phrases, 'u' + u.id); if (n) toast(`${n} frasi aggiunte al ripasso`); });
  } else if (k === 'dialogo') {
    const d = u.dialogue || {lines: []};
    box.innerHTML = `<h2>${escT(d.title || 'Dialogo')}</h2><div class="row" style="margin-bottom:14px"><button class="btn ghost sm" id="pd">${SPK} Ascolta il dialogo</button><button class="btn ghost sm" id="sh">Shadowing: ripeti dopo ogni battuta</button><button class="btn ghost sm" id="ht">Nascondi traduzione</button></div><div class="lines" id="dl">${d.lines.map(l => `<div class="line"><div class="who">${escT(st(l.who || ''))}</div><div><div class="uk">${say(l.uk)}</div>${S.settings.translit ? `<div class="tr">${escT(tr(l.uk))}</div>` : ''}<div class="it">${escT(l.it)}</div></div>${spk(l.uk)}</div>`).join('')}</div>
    <div class="tip"><b>Come usare il dialogo.</b> 1) Ascoltalo leggendo la traduzione. 2) Nascondi la traduzione e capisci solo dall'ucraino. 3) Shadowing: l'app lascia una pausa dopo ogni battuta per ripeterla ad alta voce, imitando ritmo e accento. 4) Leggi da solo la parte dello studente italiano.</div>${finishBar(u, k)}`;
    rebindDialog(u, d);
    bindFinish(u, k);
  } else if (k === 'grammatica') {
    box.innerHTML = (u.grammar || []).map(g => `<div class="gsec"><h2>${rich(escT(g.title))}</h2><div class="rich">${rich(st(g.html))}</div>${table(g.table)}</div>`).join('') + finishBar(u, k);
    bindFinish(u, k);
  } else if (k === 'esercizi') {
    const n = unitExercises(u).length;
    box.innerHTML = `<div class="card" style="max-width:760px"><h2>Esercizi dell'unità ${u.id}</h2><p>${n} esercizi: vocabolario (abbinamenti, scelta, ascolto, scrittura) e grammatica. Le risposte sbagliate tornano alla fine finché non le indovini. Obiettivo: <b>80% al primo tentativo</b> per completare l'unità.</p><p class="small muted">${s.best ? `Miglior risultato: ${Math.round(s.best * 100)}%.` : 'Non ancora svolti.'} Scorciatoie: tasti 1–4 per scegliere, Invio per confermare e continuare.</p><button class="btn y" id="go">Inizia gli esercizi</button></div>`;
    $('#go').onclick = () => runner(box, unitExercises(u), {title: `Unità ${u.id} · esercizi`, xp: 2, onQuit: () => showSec(u, 'esercizi'),
      onDone: (sc, rb) => {
        const st_ = US(u.id); st_.best = Math.max(st_.best || 0, sc);
        if (sc >= 0.8 && !st_.done) { st_.done = true; addXP(30); addCards(u.words, 'u' + u.id); addCards(u.phrases, 'u' + u.id); toast(`Unità ${u.id}: esercizi superati.`); }
        save();
        rb.innerHTML = `<button class="btn ghost" id="again">Rifai gli esercizi</button><button class="btn" id="tocul">Cultura →</button>`;
        $('#again').onclick = () => showSec(u, 'esercizi');
        $('#tocul').onclick = () => showSec(u, 'cultura');
        tabs(u, 'esercizi');
      }});
  } else {
    box.innerHTML = `<div class="rich">${rich(st(u.culture || ''))}</div>${u.mission ? `<div class="mission"><h3>Esercizio di produzione</h3><p>${rich(escT(u.mission))}</p></div>` : ''}${finishBar(u, k)}`;
    bindFinish(u, k);
  }
}
function rebindDialog(u, d) {
  const lines = $$('#dl .line');
  const hl = i => { lines.forEach(x => x.classList.remove('now')); if (i >= 0) { lines[i].classList.add('now'); lines[i].scrollIntoView({block: 'nearest', behavior: 'smooth'}); } };
  $('#pd').onclick = () => TTS.seq(d.lines.map(l => l.uk), hl, 500);
  $('#sh').onclick = () => TTS.seq(d.lines.map(l => l.uk), hl, t => 1400 + plain(t).length * 95 / S.settings.rate);
  $('#ht').onclick = e => { const on = $('#dl').classList.toggle('hideit'); e.target.textContent = on ? 'Mostra traduzione' : 'Nascondi traduzione'; };
}
function flash(box, list, back) {
  let i = 0, open = false, dir = 'uk'; const L = shuffle(list);
  const draw = () => {
    const w = L[i];
    box.innerHTML = `<div class="ex"><div class="row"><span class="small muted">Scheda ${i + 1} di ${L.length}</span><span class="sp"></span><button class="btn ghost sm" id="dir">${dir === 'uk' ? 'Ucraino → italiano' : 'Italiano → ucraino'}</button><button class="btn ghost sm" id="bk">Chiudi</button></div>
    <div class="fc" style="margin-top:12px">${dir === 'uk' ? `<div class="front">${say(w.uk)}</div>` : `<div class="front" style="font-size:28px">${escT(w.it)}</div>`}${open ? `<div class="back">${dir === 'uk' ? escT(w.it) : `<b class="uk" style="font-size:30px">${say(w.uk)}</b>`}</div>${trl(w.uk)}${exHtml(w)}` : ''}</div>
    <div class="row" style="margin-top:14px;justify-content:center"><button class="btn ghost" id="pv" ${i ? '' : 'disabled'}>← Indietro</button>${open ? '' : '<button class="btn" id="op">Mostra (spazio)</button>'}<button class="btn ghost" id="nx">${i < L.length - 1 ? 'Avanti →' : 'Fine'}</button></div></div>`;
    if (dir === 'uk' && !open) TTS.say(w.uk);
    if (dir === 'it' && open) TTS.say(w.uk);
    $('#dir').onclick = () => { dir = dir === 'uk' ? 'it' : 'uk'; open = false; draw(); };
    $('#bk').onclick = back;
    $('#pv').onclick = () => { i--; open = false; draw(); };
    $('#nx').onclick = () => { if (i < L.length - 1) { i++; open = false; draw(); } else back(); };
    if ($('#op')) $('#op').onclick = () => { open = true; draw(); };
  };
  onKey = e => {
    if (e.target.closest && e.target.closest('input,textarea')) return;
    if (e.key === ' ') { e.preventDefault(); if (!open) { open = true; draw(); } }
    else if (e.key === 'ArrowRight') { if (i < L.length - 1) { i++; open = false; draw(); } }
    else if (e.key === 'ArrowLeft') { if (i) { i--; open = false; draw(); } }
  };
  draw();
}

/* ---------- alfabeto ---------- */
function letterCard(L) {
  return `<div class="card plain"><div class="lcard"><div class="big-letter say" data-say="${esc(L.name)}">${L.up}${L.lo}</div><div><div class="row"><b style="font-size:20px">«${escT(tr(L.lo))}»</b><span class="muted small">si chiama ${say(L.name)} · IPA [${esc(L.ipa)}]</span></div><p style="margin-top:6px">${escT(L.sound)}</p><div>${L.ex.map(([uk, it]) => `<div class="row small" style="margin-top:4px">${spk(uk)}<b class="uk" style="font-size:18px">${say(uk)}</b>${trl(uk)}<span class="muted">${escT(it)}</span></div>`).join('')}</div></div></div></div>`;
}
function vAlfabeto() {
  const byUp = Object.fromEntries(AB.map(l => [l.up, l]));
  app.innerHTML = `<h1>L'alfabeto ucraino</h1><p class="lead">33 lettere: 7 le conosci già, 7 sono «falsi amici», le altre sono nuove. Questa pagina è il riferimento. Lo studio vero si fa nel percorso: una lettera alla volta, ascoltata, ricalcata e scritta a memoria con la Pencil.</p>
  <div class="lessons" style="margin-top:18px">${AL.map(l => `<a class="lesson ${alphaDone(l.g) ? 'done' : ''}" href="#passo-a${l.g}"><div class="small muted">Lezione ${l.g}${alphaDone(l.g) ? ' · completata ✓' : ''}</div><div class="glyphs">${AB.filter(x => x.g === l.g).map(x => x.up).join(' ')}</div><b>${esc(l.title)}</b><div class="small muted">${esc(l.sub)}</div></a>`).join('')}</div>
  <h2 style="margin-top:36px">Tutte le lettere, in ordine</h2><p class="small muted">Tocca una lettera per vederne i dettagli e sentirla. Il puntino rosso segna i falsi amici.</p>
  <div class="grid2"><div class="abc">${[...ORDER].map(c => { const L = byUp[c]; return L ? `<button class="lt ${L.g === 2 ? 'g2' : ''}" data-l="${c}"><b>${L.up}${L.lo}</b><span>${escT(L.tr)}</span></button>` : ''; }).join('')}</div><div id="ld">${letterCard(byUp['Ї'] || AB[0])}</div></div>
  <h2 style="margin-top:36px">Chiave di lettura</h2><p>Sotto ogni parola dell'app trovi una trascrizione pensata per chi parla italiano. L'accento grafico (á, é…) indica la sillaba accentata: in ucraino l'accento è libero e va imparato con ogni parola, per questo lo segniamo sempre.</p>
  <div class="tw"><table><thead><tr><th>Trascrizione</th><th>Lettera</th><th>Come si legge</th></tr></thead><tbody>
  ${[['y', 'и', 'i chiusa, tra «i» ed «e»'], ['h', 'г', 'h sonora, mai «g»'], ['g', 'ґ', 'g di «gatto»'], ['kh', 'х', 'ch tedesca di «Bach»'], ['ts', 'ц', 'z di «pizza»'], ['č', 'ч', 'c di «ciao»'], ['š', 'ш', 'sc di «scena»'], ['šč', 'щ', 'sc + c: «šč»'], ['ž', 'ж', 'j francese di «jour»'], ['z', 'з', 's di «rosa»'], ['j', 'й', 'i di «ieri», «noi»'], ['ja / ju / je / ji', 'я / ю / є / ї', 'ia / iu / ie / ii'], ['ʼ', 'ь', 'ammorbidisce la consonante'], ["'", "' (apostrofo)", 'piccola separazione: m\'jáso']].map(r => `<tr><td><b>${escT(r[0])}</b></td><td>${rich(escT(r[1]))}</td><td>${escT(r[2])}</td></tr>`).join('')}
  </tbody></table></div>
  <div class="card" style="margin-top:20px"><h2>Test finale sull'alfabeto</h2><p>20 domande su tutte le lettere e sulla lettura di parole intere.</p><div id="fq"><button class="btn y" id="ft">Inizia il test</button></div></div>`;
  $$('.lt').forEach(b => b.onclick = () => { $$('.lt').forEach(x => x.classList.remove('on')); b.classList.add('on'); const L = byUp[b.dataset.l]; $('#ld').innerHTML = letterCard(L); TTS.say(L.ex[0][0]); });
  $('#ft').onclick = () => runner($('#fq'), alphaQuiz(AB, AL.flatMap(l => l.words), 12, 8), {title: 'Test sull\'alfabeto', xp: 1, onQuit: vAlfabeto, onDone: (sc, rb) => { rb.innerHTML = `<button class="btn" id="re">Rifai il test</button>`; $('#re').onclick = vAlfabeto; }});
}
const TRAP = {В: 'b', Н: 'h', Р: 'p', С: 'k', Х: 'x', У: 'y', И: 'n', Е: 'je', І: 'y', Г: 'g', З: 'c', Ц: 'z', Ч: 'ts', Ш: 'šč', Щ: 'š', Ж: 'z', Я: 'r', Ї: 'i', Є: 'e', Й: 'i'};
function alphaQuiz(letters, words, nL, nW) {
  const ex = [];
  const allTr = [...new Set(AB.map(l => l.tr))];
  pick(letters, nL).forEach(L => {
    const wrong = shuffle(allTr.filter(t => t !== L.tr));
    const ds = [...new Set([TRAP[L.up], ...wrong].filter(t => t && t !== L.tr))].slice(0, 3);
    ex.push({kind: 'choice', label: 'Come si legge questa lettera?', prompt: `<span style="font-size:64px">${L.up} ${L.lo}</span>`, options: shuffle([{html: escT(L.tr), ok: true}, ...ds.map(d => ({html: escT(d), ok: false}))]), explain: L.sound, sayAfter: L.ex[0][0], after: `<p>Esempio: ${say(L.ex[0][0])}${trl(L.ex[0][0])}: ${escT(L.ex[0][1])}</p>`});
  });
  const W = words.map(([uk, it]) => ({uk, it}));
  pick(W, nW).forEach((w, i) => {
    const others = pick(W.filter(x => x.uk !== w.uk), 3);
    if (i % 3 === 2 && TTS.ok && TTS.vs.length) ex.push({kind: 'choice', label: 'Ascolta: quale parola senti?', prompt: `<button class="btn y" data-say="${esc(plain(w.uk))}">${SPK} Ascolta di nuovo</button>`, auto: w.uk, options: shuffle([{html: escT(st(w.uk)), ok: true}, ...others.map(o => ({html: escT(st(o.uk)), ok: false}))]), after: `<p>${say(w.uk)}: ${escT(w.it)}</p>`});
    else ex.push({kind: 'choice', label: 'Leggi la parola: come si pronuncia?', prompt: `<span class="uk" style="font-size:1.5em">${escT(st(w.uk))}</span>`, options: shuffle([{html: escT(tr(w.uk)), ok: true}, ...others.map(o => ({html: escT(tr(o.uk)), ok: false}))]), sayAfter: w.uk, after: `<p>${say(w.uk)} significa «${escT(w.it)}».</p>`});
  });
  return ex;
}
function vAlphaLesson(g) {
  const l = AL.find(x => x.g === g);
  if (!l) { vAlfabeto(); return; }
  const letters = AB.filter(x => x.g === g);
  const seen = AL.filter(x => x.g <= g).flatMap(x => x.words);
  app.innerHTML = `<p class="small muted"><a href="#alfabeto">Alfabeto</a> › Lezione ${g} di ${AL.length}</p><h1>${esc(l.title)}</h1><p class="lead">${rich(escT(l.intro))}</p>
  <div class="cols" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr));margin-top:16px">${letters.map(letterCard).join('')}</div>
  <h2 style="margin-top:34px">Leggi queste parole</h2><p class="small muted">Leggile ad alta voce, poi tocca la parola per vedere la trascrizione e il significato. Usano solo lettere che conosci già.</p>
  <div class="words">${l.words.map(([uk, it]) => `<div class="w reveal">${spk(uk)}<div><span class="uk">${escT(st(uk))}</span><span class="hid"><span class="tr">${escT(tr(uk))}</span> <span class="it">${escT(it)}</span></span></div></div>`).join('')}</div>
  <div class="card" style="margin-top:28px"><h2>Quiz della lezione</h2><p>Riconosci le lettere e leggi parole intere. Con l'80% la lezione è completata e le parole entrano nel tuo ripasso.</p><div id="quiz"><button class="btn y" id="sq">Inizia il quiz</button></div></div>
  <div class="row" style="margin-top:30px">${g > 1 ? `<a href="#alfabeto-${g - 1}">← Lezione ${g - 1}</a>` : ''}<span class="sp"></span>${g < AL.length ? `<a href="#alfabeto-${g + 1}">Lezione ${g + 1} →</a>` : '<a href="#unit-1">Inizia l\'unità 1 →</a>'}</div>`;
  $('#sq').onclick = () => runner($('#quiz'), alphaQuiz(letters, seen.length > 4 ? seen.filter(w => l.words.includes(w) || Math.random() < .3) : seen, letters.length, 6), {title: `Alfabeto · lezione ${g}`, xp: 1, onQuit: () => vAlphaLesson(g),
    onDone: (sc, rb) => {
      const a = S.alpha[g] || (S.alpha[g] = {best: 0, done: false}); a.best = Math.max(a.best, sc);
      if (sc >= 0.8 && !a.done) { a.done = true; addXP(20); const n = addCards(l.words.map(([uk, it]) => ({uk, it})), 'abc'); toast(`Lezione completata! ${n} parole nel ripasso.`); }
      save();
      rb.innerHTML = `<button class="btn ghost" id="re">Rifai il quiz</button>${sc >= 0.8 ? (g < AL.length ? `<a class="btn" href="#alfabeto-${g + 1}">Lezione ${g + 1} →</a>` : '<a class="btn" href="#unit-1">Inizia il corso →</a>') : ''}`;
      $('#re').onclick = () => vAlphaLesson(g);
    }});
}

/* ---------- ripasso ---------- */
function vRipasso() {
  const ids = dueIds(), all = Object.values(S.cards), now = Date.now(), H = 3600e3;
  const learned = all.filter(c => !c.lrn && c.ivl >= 21).length, lrn = all.filter(c => c.lrn).length;
  const fc = [['adesso', c => c.due <= now], ['entro 1 ora', c => c.due > now && c.due <= now + H], ['entro 24 ore', c => c.due > now + H && c.due <= now + 24 * H], ['tra 1–2 giorni', c => c.due > now + 24 * H && c.due <= now + 48 * H], ['tra 3–7 giorni', c => c.due > now + 48 * H && c.due <= now + 168 * H], ['più avanti', c => c.due > now + 168 * H]].map(([l, f]) => [l, all.filter(f).length]);
  const mx = Math.max(1, ...fc.map(x => x[1]));
  app.innerHTML = `<h1>Ripasso</h1><p class="lead">Ogni voce torna poco prima che tu la dimentichi: dopo 10 minuti, dopo un'ora, il giorno dopo, poi a intervalli sempre più lunghi. Nel percorso guidato il ripasso compare da solo quando serve; qui puoi farlo quando vuoi.</p>
  <div class="tiles"><div class="tile"><b>${ids.length}</b><span>da ripassare adesso</span></div><div class="tile"><b>${all.length}</b><span>voci nel mazzo</span></div><div class="tile"><b>${lrn}</b><span>in apprendimento (minuti e ore)</span></div><div class="tile"><b>${learned}</b><span>consolidate (intervallo ≥ 3 settimane)</span></div></div>
  <div class="row"><button class="btn y" id="go" ${ids.length ? '' : 'disabled'}>Ripassa ${ids.length ? ids.length + ' voci' : ''}</button><button class="btn ghost" id="ex" ${all.length ? '' : 'disabled'}>Allenamento libero (20 voci a caso)</button></div>
  ${all.length ? '' : '<p class="muted" style="margin-top:14px">Il mazzo è vuoto: le voci entrano qui man mano che avanzi nel percorso.</p>'}
  <div id="srs" style="margin-top:22px"></div>
  <div class="grid2" style="margin-top:30px"><div class="card plain"><h3>Scadenze</h3>${fc.map(([l, n]) => `<div class="row small" style="margin:6px 0"><span style="width:8em">${l}</span><div class="goal" style="flex:1"><i style="width:${n / mx * 100}%"></i></div><span style="width:3em;text-align:right">${n}</span></div>`).join('')}</div>
  <div class="card plain"><h3>Come valutarti</h3><p class="small"><b>Di nuovo</b>: non la ricordavi, torna tra un minuto. <b>Difficile</b>: ricordata con fatica. <b>Bene</b>: ricordata. <b>Facile</b>: immediata. Valutati con onestà: gli intervalli dipendono da questo. Tasti: spazio per girare, 1–4 per valutare.</p><p class="small muted">Le carte alternano tre direzioni: dall'ucraino all'italiano, dall'italiano all'ucraino (la più faticosa, e quella che ti fa parlare) e solo ascolto.</p></div></div>`;
  $('#go').onclick = () => srs(ids, true, $('#srs'));
  $('#ex').onclick = () => srs(pick(Object.keys(S.cards), 20), false, $('#srs'));
}
function srs(ids, real, box, opt = {}) {
  const q = shuffle(ids).sort((a, b) => S.cards[a].due - S.cards[b].due);
  let n = 0;
  if (!opt.onEnd) box.scrollIntoView({behavior: 'smooth'});
  const canAudio = TTS.ok && TTS.vs.length;
  const end = () => { onKey = null; header(); if (opt.onEnd) return opt.onEnd(n); box.innerHTML = `<div class="ex"><div class="result"><div class="score">${n}</div><p class="lead" style="margin:10px auto">${real ? 'voci ripassate. Non c\'è altro in scadenza adesso.' : 'voci di allenamento.'}</p><a class="btn" href="#studio">Torna al percorso</a></div></div>`; };
  const show = () => {
    onKey = null;
    if (!q.length) return end();
    const id = q[0], c = S.cards[id]; if (!c) { q.shift(); return show(); }
    const r = Math.random();
    let mode = c.lrn && !c.step ? (r < .75 ? 'r' : 'a') : !c.lrn ? (r < .6 ? 'p' : r < .8 ? 'a' : 'r') : (r < .5 ? 'p' : 'r');
    if (mode === 'a' && !canAudio) mode = 'r';
    let open = false;
    const front = () => {
      if (mode === 'r') return `<div class="small muted">Che cosa significa?</div><div class="front">${say(c.uk)}</div>${open ? `${trl(c.uk)}<div class="back">${escT(c.it)}</div>${exHtml(c)}` : ''}`;
      if (mode === 'a') return `<div class="small muted">Ascolta: che cosa significa?</div><div><button class="btn y" data-say="${esc(plain(c.uk))}">${SPK} Ascolta di nuovo</button></div>${open ? `<div class="front" style="margin-top:10px">${say(c.uk)}</div>${trl(c.uk)}<div class="back">${escT(c.it)}</div>${exHtml(c)}` : ''}`;
      return `<div class="small muted">Come si dice in ucraino? Dillo ad alta voce, poi controlla.</div><div class="front" style="font-size:28px">${escT(c.it)}</div>${open ? `<div class="back"><b class="uk" style="font-size:32px">${say(c.uk)}</b>${trl(c.uk)}</div><div id="cmp"></div>${exHtml(c)}` : `<div style="max-width:420px;margin:0 auto;width:100%"><input class="inp" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" lang="uk" placeholder="Scrivi qui (facoltativo)" aria-label="Risposta"><div class="preview" id="pv"></div>${kbTools()}</div>`}`;
    };
    const draw = () => {
      box.innerHTML = `<div class="ex"><div class="row"><span class="small muted">${real ? 'Ripasso' : 'Allenamento'} · restano ${q.length}</span><span class="sp"></span><button class="btn ghost sm" id="stop">${opt.onStop ? 'Rimanda il ripasso' : 'Interrompi'}</button></div>
      <div class="fc" style="margin-top:10px">${front()}</div>
      ${open ? `<div class="grades">${[['Di nuovo', 0], ['Difficile', 1], ['Bene', 2], ['Facile', 3]].map(([l, g]) => `<button class="g${g}" data-g="${g}">${g + 1} · ${l}<small>${real ? fmtIvl(nextIvl(c, g)) : '—'}</small></button>`).join('')}</div>` : `<div class="row" style="justify-content:center;margin-top:16px"><button class="btn" id="op">Mostra la risposta (spazio)</button></div>`}</div>`;
      $('#stop', box).onclick = () => { onKey = null; TTS.stop(); header(); if (opt.onStop) opt.onStop(n); else vRipasso(); };
      if (!open) {
        if (mode !== 'p') TTS.say(c.uk);
        const inp = $('#ans', box);
        if (inp) { attachTranslit(inp, $('#pv', box)); attachKb(box, inp); }
        const reveal = () => {
          const typed = inp ? norm(readInput(inp)) : '';
          open = true; draw(); TTS.say(c.uk);
          if (inp && typed) { const ok = typed === norm(c.uk), near = !ok && lev(typed, norm(c.uk)) <= 1; $('#cmp', box).innerHTML = `<p class="small" style="color:var(--${ok ? 'ok' : near ? 'mut' : 'bad'})">${ok ? 'Scritta perfettamente.' : near ? 'Quasi: un carattere di differenza.' : 'Hai scritto: ' + escT(typed)}</p>`; const sg = $(`.grades [data-g="${ok ? 2 : near ? 1 : 0}"]`, box); if (sg) sg.classList.add('sugg'); }
        };
        $('#op', box).onclick = reveal;
        onKey = e => { if ((e.key === ' ' && !(e.target.closest && e.target.closest('input'))) || (e.key === 'Enter')) { e.preventDefault(); reveal(); } };
      } else {
        const rate = g => {
          q.shift(); n++;
          if (real) grade(id, g);
          if (g === 0) q.splice(Math.min(4, q.length), 0, id);
          header(); show();
        };
        $$('.grades button', box).forEach(b => b.onclick = () => rate(+b.dataset.g));
        onKey = e => { const k = +e.key; if (k >= 1 && k <= 4) { e.preventDefault(); rate(k - 1); } };
      }
    };
    draw();
  };
  show();
}

/* ---------- grammatica, frasario ---------- */
function vGram(id) {
  if (!REF.length) { app.innerHTML = '<h1>Grammatica</h1><p class="muted">Il compendio non è stato caricato.</p>'; return; }
  const s = REF.find(x => x.id === id) || REF[0];
  const unitNotes = UNITS.map(u => `<a href="#unit-${u.id}" data-gu="${u.id}">${u.id}. ${(u.grammar || []).map(g => escT(st(g.title))).join(' · ')}</a>`).join('');
  app.innerHTML = `<h1>Grammatica</h1><p class="lead">Il compendio da consultare: tutte le tabelle in un posto, spiegate in italiano. Sotto, l'indice delle spiegazioni di ogni unità.</p><nav class="gidx" aria-label="Argomenti">${REF.map(x => `<a href="#gram-${esc(x.id)}" class="${x === s ? 'on' : ''}">${esc(x.title)}</a>`).join('')}</nav><article class="rich" style="max-width:none"><h2>${esc(s.title)}</h2>${rich(st(s.html), true)}</article>
  <h2 style="margin-top:40px">Le spiegazioni delle unità</h2><div class="uidx">${unitNotes}</div>`;
  $$('[data-gu]').forEach(a => a.addEventListener('click', () => { US(+a.dataset.gu).cur = 'grammatica'; save(); }));
}
function vFrasario() {
  app.innerHTML = `<h1>Frasario</h1><p class="lead">Le frasi che servono davvero, per situazione: quello che dici tu e quello che ti diranno (segnato con <span class="hear">ti diranno</span>). Tocca una frase per ascoltarla; puoi aggiungere al ripasso le situazioni che ti servono.</p><input class="inp" id="fs" placeholder="Cerca in italiano o in ucraino…" aria-label="Cerca nel frasario" style="max-width:480px;margin:6px 0 14px"><nav class="gidx" id="pbn"></nav><div id="pbl"></div>`;
  $('#pbn').innerHTML = PB.map((c, ci) => `<a href="#" data-j="${ci}">${esc(c.cat)}</a>`).join('');
  $$('#pbn [data-j]').forEach(a => a.onclick = e => { e.preventDefault(); const t = $('#pb-' + a.dataset.j); if (t) t.scrollIntoView({behavior: 'smooth'}); });
  const draw = f => {
    const nf = norm(f || ''), fi = (f || '').toLowerCase();
    $('#pbl').innerHTML = PB.map((c, ci) => {
      const items = c.items.filter(p => !nf || norm(p.uk).includes(nf) || p.it.toLowerCase().includes(fi));
      if (!items.length) return '';
      return `<section id="pb-${ci}" style="margin-bottom:30px"><div class="row" style="margin-bottom:6px"><h2 style="margin:0">${esc(c.cat)}</h2><span class="sp"></span><button class="btn ghost sm" data-add="${ci}">Aggiungi al ripasso</button></div>${c.intro ? `<p class="small muted" style="margin-top:0">${rich(escT(c.intro))}</p>` : ''}<div class="lines">${items.map(p => `<div class="line" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="uk">${p.hear ? '<span class="hear">ti diranno</span> ' : ''}${say(p.uk)}</div>${S.settings.translit ? `<div class="tr">${escT(tr(p.uk))}</div>` : ''}<div class="it">${escT(p.it)}</div>${p.note ? `<div class="small muted">${rich(escT(p.note))}</div>` : ''}</div>${spk(p.uk)}</div>`).join('')}</div></section>`;
    }).join('') || '<p class="muted">Nessuna frase trovata.</p>';
    $$('[data-add]').forEach(b => b.onclick = () => { const n = addCards(PB[+b.dataset.add].items, 'frasario'); toast(n ? `${n} frasi aggiunte al ripasso` : 'Sono già tutte nel ripasso'); header(); });
  };
  $('#fs').oninput = e => draw(e.target.value);
  draw('');
  if (!PB.length) $('#pbl').innerHTML = '<p class="muted">Il frasario non è stato caricato.</p>';
}

/* ---------- progressi e impostazioni ---------- */
function vProgressi() {
  const all = Object.values(S.cards), secs = Object.values(S.time || {}).reduce((a, b) => a + b, 0);
  const fmtH = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`; };
  const pp = window.PATH ? PATH.stats() : {done: 0, total: 0};
  const SCN = window.SC && window.PATH ? SC.all() : [], useSc = SCN.length >= 40;
  const doneU = UNITS.filter(u => (!useSc || u.id > 16) && unitProg(u.id) >= 1).length, totU = UNITS.filter(u => !useSc || u.id > 16).length, doneS = SCN.filter(x => PATH.sceneProg(x.id) >= 1).length;
  const acc = S.revs ? Math.round((S.revOk || 0) / S.revs * 100) + '%' : '–';
  app.innerHTML = `<h1>Progressi e impostazioni</h1>
  <div class="tiles"><div class="tile"><b>${fmtH(secs)}</b><span>di studio attivo</span></div><div class="tile"><b>${pp.total ? Math.round(pp.done / pp.total * 100) : 0}%</b><span>del percorso (${pp.done} ${pp.done === 1 ? 'passo' : 'passi'} su ${pp.total})</span></div>${useSc ? `<div class="tile"><b>${doneS}/${SCN.length}</b><span>scene completate</span></div>` : ''}<div class="tile"><b>${doneU}/${totU}</b><span>unità completate${useSc ? ' (parte 2)' : ''}</span></div><div class="tile"><b>${all.length}</b><span>voci nel mazzo</span></div><div class="tile"><b>${all.filter(c => !c.lrn && c.ivl >= 21).length}</b><span>consolidate</span></div><div class="tile"><b>${acc}</b><span>risposte ricordate nel ripasso (${S.revs || 0})</span></div></div>

  <h2 style="margin-top:34px">Impostazioni</h2>
  <div class="card plain" style="display:grid;gap:14px;max-width:720px">
    <label class="f">Voce ucraina <select id="vo">${TTS.vs.length ? `<option value="__auto" ${!TTS.v ? 'selected' : ''}>Automatica: la voce scelta nelle Impostazioni dell'iPad</option>` + TTS.vs.map(v => `<option value="${esc(v.voiceURI)}" ${TTS.v && TTS.v.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)}${({4: ' · Premium', 3: ' · Migliorata', 1: ' · Compatta (di serie)'})[TTS.rank(v)] || ''}</option>`).join('') : '<option>Nessuna voce ucraina: su iPad scarica Lesya in Impostazioni › Accessibilità › Contenuti letti › Voci</option>'}</select></label>
    <label class="f">Velocità dell'audio: <span id="rv">${S.settings.rate.toFixed(2)}</span><input type="range" id="ra" min="0.5" max="1.2" step="0.05" value="${S.settings.rate}"></label>
    <label class="f">Pausa tra una frase e l'altra (e tra le parole, in «Parola per parola»): <span id="gv">×${(S.settings.gap || 1).toFixed(1)}</span><input type="range" id="ga" min="0.5" max="3" step="0.25" value="${S.settings.gap || 1}"></label>
    <div class="row"><button class="btn ghost sm" id="gt">${SPK} Prova la pausa</button></div>
    <div class="row"><button class="btn ghost sm" data-say="Привіт! Мене звати Олена. Я з Києва.">${SPK} Prova la voce</button></div>
    <label class="ck"><input type="checkbox" id="o1" ${S.settings.stress ? 'checked' : ''}> Mostra l'accento tonico (молоко́)</label>
    <label class="ck"><input type="checkbox" id="o2" ${S.settings.translit ? 'checked' : ''}> Mostra la trascrizione per italiani (molokó)</label>
    <label class="ck"><input type="checkbox" id="o3" ${S.settings.tin ? 'checked' : ''}> Traslitterazione automatica quando scrivi in caratteri latini</label>
  </div>

  <h2 style="margin-top:34px">Copia di sicurezza</h2>
  <div class="card plain" style="max-width:720px"><p class="small">Il progresso è salvato in questa app, sull'iPad, e resta anche quando l'app si aggiorna. Si perde solo se elimini l'icona dalla schermata Home o cancelli i dati dei siti di Safari. Per stare tranquillo, ogni tanto salva una copia in File o su iCloud Drive: è un piccolo file che puoi ricaricare qui.</p>
  <p class="small muted" id="bkl">${S.lastBackup ? 'Ultima copia salvata: ' + new Date(S.lastBackup).toLocaleString('it-IT', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'}) : 'Nessuna copia salvata finora.'}</p>
  <div class="row"><button class="btn y" id="bks">Salva una copia</button><label class="btn ghost" style="cursor:pointer">Ripristina da file<input type="file" id="bkf" accept=".json,application/json,text/plain" hidden></label><span class="sp"></span><button class="btn red sm" id="rs">Azzera tutto</button></div><div id="rc"></div></div>`;
  $('#vo').onchange = e => { S.settings.voice = e.target.value; save(); TTS.load(); TTS.say('Приві`т! Як спра`ви? Я ду`же ра`да тебе` ба`чити.'); };
  $('#ga').oninput = e => { S.settings.gap = +e.target.value; $('#gv').textContent = '×' + S.settings.gap.toFixed(1); save(); };
  $('#gt').onclick = () => TTS.words('Мо`жна ка`ву, будь ла`ска?');
  $('#ra').oninput = e => { S.settings.rate = +e.target.value; $('#rv').textContent = S.settings.rate.toFixed(2); save(); };
  $('#o1').onchange = e => { S.settings.stress = e.target.checked; save(); };
  $('#o2').onchange = e => { S.settings.translit = e.target.checked; save(); };
  $('#o3').onchange = e => { S.settings.tin = e.target.checked; save(); };
  $('#bks').onclick = async () => {
    S.lastBackup = Date.now(); save();
    const d = new Date(), name = `ucraino-copia-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
    const file = new File([JSON.stringify(S)], name, {type: 'application/json'});
    try {
      if (navigator.canShare && navigator.canShare({files: [file]})) { await navigator.share({files: [file], title: 'Ucraino da zero: copia del progresso'}); }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
      toast('Copia pronta: scegli «Salva su File»');
    } catch (e) { if (e && e.name === 'AbortError') { toast('Copia non salvata'); } else toast('Non è stato possibile salvare la copia'); }
    $('#bkl').textContent = 'Ultima copia salvata: ' + new Date(S.lastBackup).toLocaleString('it-IT', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'});
  };
  $('#bkf').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text()); if (!j || !(j.v === 1 || j.v === 2) || !j.cards) throw 0;
      $('#rc').innerHTML = `<div class="warn small">Ripristinare la copia «${esc(f.name)}»? Sostituisce il progresso attuale. <div class="row" style="margin-top:8px"><button class="btn sm" id="iy">Sì, ripristina</button><button class="btn ghost sm" id="in">Annulla</button></div></div>`;
      $('#iy').onclick = () => { localStorage.setItem(KEY, JSON.stringify(j)); S = load(); save(); header(); toast('Copia ripristinata'); vProgressi(); };
      $('#in').onclick = () => { $('#rc').innerHTML = ''; e.target.value = ''; };
    } catch (err) { toast('Questo file non è una copia valida'); e.target.value = ''; }
  };
  $('#rs').onclick = () => { $('#rc').innerHTML = `<div class="warn small">Cancellare tutto il progresso? Non si può annullare. <div class="row" style="margin-top:8px"><button class="btn red sm" id="ry">Sì, azzera</button><button class="btn ghost sm" id="rn">Annulla</button></div></div>`; $('#ry').onclick = () => { S = defState(); save(); header(); toast('Progresso azzerato'); location.hash = '#studio'; }; $('#rn').onclick = () => { $('#rc').innerHTML = ''; }; };
}

/* ---------- moduli: scrittura e letture (extra.js), percorso guidato (path.js), consultazione (consult.js) ---------- */
const API = {get S() { return S; }, save, addXP, header, toast, TTS, say, spk, trl, tr, st, plain, norm, esc, escT, rich, $, $$, shuffle, pick, lev, table,
  runner, vocabEx, drillEx, unitExercises, alphaQuiz, addCards, grade, nextIvl, fmtIvl, dueIds, srs, flash, AB, AL, UNITS, PB, REF, allWords, today, app, SPK, kbTools, attachKb, attachTranslit, readInput,
  setKey: f => { onKey = f; }, alphaDone, nextStep, US, exHtml};
if (window.EXTRA) EXTRA.init(API);
if (window.SC) SC.init(API);
if (window.LISTEN) LISTEN.init(API);
if (window.PATH) PATH.init(API);
if (window.CONSULT) CONSULT.init(API);

/* ---------- router ---------- */
function route() {
  TTS.stop(); onKey = null;
  $$('.wpop').forEach(p => p.remove());
  const h = location.hash.slice(1) || 'studio'; let m;
  if ((m = h.match(/^unit-(\d+)$/))) vUnit(+m[1]);
  else if ((m = h.match(/^alfabeto-(\d+)$/))) { location.replace('#passo-a' + m[1]); return; }
  else if ((m = h.match(/^gram-([\w-]+)$/))) vGram(m[1]);
  else if (window.PATH && PATH.route(h)) {}
  else if (window.EXTRA && EXTRA.route(h)) {}
  else if (window.LISTEN && LISTEN.route(h)) {}
  else if (window.CONSULT && CONSULT.route(h)) {}
  else if ({alfabeto: 1, corso: 1, ripasso: 1, grammatica: 1, frasario: 1, progressi: 1}[h]) ({alfabeto: vAlfabeto, corso: vCorso, ripasso: vRipasso, grammatica: () => vGram(), frasario: vFrasario, progressi: vProgressi})[h]();
  else { location.replace('#studio'); return; }
  setNav(); header(); window.scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]');
  if (s) TTS.say(s.dataset.say, s.classList.contains('say') ? s : null, null, false, {lang: s.dataset.lang});
  const r = e.target.closest('.reveal');
  if (r && !e.target.closest('.spk')) r.classList.toggle('open');
});
window.addEventListener('hashchange', route);
route();
}
