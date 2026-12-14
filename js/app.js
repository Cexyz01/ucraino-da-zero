/* Ucraino da zero: motore dell'app (viste, esercizi, ripetizione dilazionata, audio). */
{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ESC = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
const escT = s => { s = String(s ?? ''); if (s.includes('`')) s = st(s); return s.replace(/[&<>]/g, c => ESC[c]); };
const ACC = '́';
const UNITS = (window.UNITS || []).filter(u => u && u.id).sort((a, b) => a.id - b.id);
const REF = window.REF || [];
const PB = window.PHRASEBOOK || [];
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
const defState = () => ({v: 1, xp: {}, cards: {}, units: {}, alpha: {}, created: today(),
  settings: {rate: 0.85, voice: '', stress: true, translit: true, goal: 40, tin: true, kb: false, hideVoiceNote: false}});
function load() {
  try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.v === 1) { const d = defState(); return Object.assign(d, j, {settings: Object.assign(d.settings, j.settings || {})}); } } catch (e) {}
  return defState();
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function addXP(n) { const t = today(); S.xp[t] = (S.xp[t] || 0) + n; save(); header(); }
function streak() { let t = today(), n = 0; if (!S.xp[t]) t--; while (S.xp[t] > 0) { n++; t--; } return n; }
const totalXP = () => Object.values(S.xp).reduce((a, b) => a + b, 0);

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
const say = (uk, cls = '') => `<span class="say ${cls}" data-say="${esc(plain(uk))}">${escT(st(uk))}</span>`;
function rich(html, skipI) { // testo HTML dei nostri file dati: rende cliccabile ogni frase in cirillico
  let inI = 0; // nel compendio <i>…</i> contiene parole russe: non vanno lette con la voce ucraina
  return String(html ?? '').replace(/(<[^>]*>)|([^<]+)/g, (m, tag, text) => {
    if (tag) { if (skipI && /^<i[\s>]/i.test(tag)) inI++; else if (skipI && /^<\/i>/i.test(tag)) inI = Math.max(0, inI - 1); return tag; }
    return inI ? text : text.replace(reCyr, w => say(w));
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
    this.v = this.vs.find(v => v.voiceURI === S.settings.voice) || this.vs.find(v => /natural|online|neural/i.test(v.name)) || this.vs[0] || null;
  },
  say(t, el, onend, fromSeq) {
    if (!this.ok) { toast('Questo browser non supporta l\'audio.'); return; }
    if (!fromSeq) this.seqId++;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(plain(t));
    u.lang = 'uk-UA'; if (this.v) u.voice = this.v; u.rate = S.settings.rate;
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
      this.say(list[i], null, () => { if (id !== this.seqId) return; const g = typeof gap === 'function' ? gap(list[i]) : gap; i++; setTimeout(go, g); }, true);
    };
    go();
  },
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

/* ---------- ripetizione dilazionata (SM-2 semplificato) ---------- */
const cid = uk => norm(uk);
function addCards(list, src) {
  let n = 0; const t = today();
  for (const w of list || []) {
    if (!w || !w.uk) continue;
    const id = cid(w.uk);
    if (!id || S.cards[id]) continue;
    S.cards[id] = {uk: w.uk, it: w.it, src, ivl: 0, ef: 2.5, reps: 0, lapses: 0, due: t, added: t};
    n++;
  }
  if (n) save();
  return n;
}
const dueIds = () => { const t = today(); return Object.keys(S.cards).filter(id => S.cards[id].due <= t); };
function nextIvl(c, q) {
  if (q === 0) return 0;
  if (q === 1) return Math.max(1, Math.round((c.ivl || 1) * 1.2));
  if (q === 2) return c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.max(c.ivl + 1, Math.round(c.ivl * c.ef));
  return c.reps === 0 ? 4 : Math.max(c.ivl + 2, Math.round(c.ivl * c.ef * 1.3));
}
function grade(id, q) {
  const c = S.cards[id]; if (!c) return;
  const t = today(), iv = nextIvl(c, q);
  if (q === 0) { c.reps = 0; c.lapses++; c.ef = Math.max(1.3, c.ef - 0.2); }
  else { c.reps++; if (q === 1) c.ef = Math.max(1.3, c.ef - 0.15); if (q === 3) c.ef += 0.15; }
  c.ivl = iv; c.due = t + iv; c.last = t;
  save();
}
const fmtIvl = d => d === 0 ? 'oggi' : d === 1 ? '1 g' : d < 30 ? d + ' g' : d < 365 ? Math.round(d / 30) + ' mesi' : (d / 365).toFixed(1) + ' anni';

/* frase d'esempio (apprendimento in contesto): dai file examples.js e vocab-plus.js */
function exHtml(w, inline) {
  const e = window.EXTRA && EXTRA.example ? EXTRA.example(w) : null;
  if (!e) return '';
  return inline ? `<span class="exs">${say(e.uk)} <span class="muted">${escT(e.it)}</span></span>` : `<div class="exb">${spk(e.uk)}<div><div class="uk">${say(e.uk)}</div><div class="small muted">${escT(e.it)}</div></div></div>`;
}

/* ---------- progresso ---------- */
const SECS = [['parole', 'Parole'], ['frasi', 'Frasi'], ['dialogo', 'Dialogo'], ['grammatica', 'Grammatica'], ['esercizi', 'Esercizi'], ['cultura', 'Cultura e missione']];
const US = id => S.units[id] || (S.units[id] = {seen: {}, best: 0, done: false, mission: false});
function unitProg(id) {
  const u = S.units[id]; if (!u) return 0; if (u.done) return 1;
  const seen = SECS.filter(([k]) => k !== 'esercizi' && u.seen[k]).length;
  return Math.min(1, seen / 5 * 0.5 + Math.min(1, (u.best || 0) / 0.8) * 0.5);
}
const alphaDone = g => !!(S.alpha[g] && S.alpha[g].done);
const alphaProg = () => AL.length ? AL.filter(l => alphaDone(l.g)).length / AL.length : 0;
function nextStep() {
  for (const l of AL) if (!alphaDone(l.g)) return {href: '#alfabeto-' + l.g, label: `Alfabeto, lezione ${l.g}: ${l.title}`, idx: 0};
  for (let i = 0; i < UNITS.length; i++) {
    const u = UNITS[i], s = S.units[u.id];
    if (!(s && s.done)) {
      const sec = SECS.find(([k]) => !(s && s.seen[k])) || SECS[4];
      return {href: '#unit-' + u.id, label: `Unità ${u.id}: ${plain(u.title)} · ${sec[1]}`, sec: sec[0], unit: u, idx: i + 1};
    }
  }
  return null;
}
const allWords = () => UNITS.flatMap(u => u.words || []);

/* ---------- ricamo dei progressi ---------- */
function motif(k) {
  const out = [], R = 6, t = k % 4;
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
    const ax = Math.abs(x), ay = Math.abs(y), d = ax + ay; let c = 0;
    if (t === 0) { if (d === 6 || d === 2) c = 1; else if (d === 4 && (ax === 0 || ay === 0 || ax === ay)) c = 2; else if (d === 0) c = 2; }
    else if (t === 1) { if ((ax === ay && ax >= 1 && ax <= 4) || ((ax === 0 || ay === 0) && d >= 2 && d <= 6)) c = 1; else if (d === 0) c = 2; else if (d === 5 && Math.min(ax, ay) === 1) c = 2; }
    else if (t === 2) { if ((ax === 0 && ay <= 5) || (ay === 0 && ax <= 5)) c = 1; else if ((ax === 3 && ay >= 3 && ay <= 5) || (ay === 3 && ax >= 3 && ax <= 5)) c = 2; else if (ax === 1 && ay === 1) c = 1; else if (ax === 6 && ay === 6) c = 2; }
    else { if (d <= 4 && (ax === ay || ax === 0 || ay === 0)) c = d % 2 ? 2 : 1; else if (d === 6 && ax !== ay) c = 2; else if (ax === 5 && ay === 5) c = 1; }
    if (c) out.push({x: x + R, y: y + R, c, o: d + (Math.atan2(y, x) + Math.PI) / 7});
  }
  return out.sort((a, b) => a.o - b.o);
}
function embroidery() {
  const cols = 5, cell = 10, pitch = 15, size = 77 * cell, nx = nextStep();
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Ricamo dei progressi: ogni motivo è una tappa del corso">`;
  for (let k = 0; k < 25; k++) {
    const gx = (k % cols) * pitch + 2, gy = Math.floor(k / cols) * pitch + 2;
    const u = k ? UNITS[k - 1] : null;
    const p = k === 0 ? alphaProg() : (u ? unitProg(u.id) : 0);
    const name = k === 0 ? 'Alfabeto' : (u ? `Unità ${u.id}: ${plain(u.title)}` : `Unità ${k}`);
    const href = k === 0 ? '#alfabeto' : (u ? '#unit-' + u.id : '');
    const cells = motif(k), n = Math.round(p * cells.length);
    let g = '', r = '', b = '';
    cells.forEach((c, i) => {
      const X = (gx + c.x) * cell, Y = (gy + c.y) * cell;
      if (i < n) { const d = `M${X + 2} ${Y + 2}l6 6M${X + 8} ${Y + 2}l-6 6`; if (c.c === 1) r += d; else b += d; }
      else g += `M${X + 5} ${Y + 5}h.01`;
    });
    const cur = nx && nx.idx === k;
    s += `<g data-go="${href}"><title>${esc(name)}: ${Math.round(p * 100)}%</title><rect class="hl" x="${(gx - 1) * cell}" y="${(gy - 1) * cell}" width="${15 * cell}" height="${15 * cell}" rx="12" fill="#ffd500" stroke="#ffd500" stroke-width="4" fill-opacity=".18" opacity="${cur ? 1 : 0}"/><path class="s0" d="${g}"/><path class="s1" d="${r}"/><path class="s2" d="${b}"/></g>`;
  }
  return s + '</svg>';
}
function heatmap(weeks = 20) {
  const t = today(), goal = S.settings.goal, cell = 14, W = weeks * cell + 4, H = 7 * cell + 4;
  const start = t - (weeks * 7 - 1) - ((t + 3) % 7); // allinea a lunedì
  let a = '', b = '', g = '';
  for (let i = 0; i < weeks * 7; i++) {
    const d = start + i; if (d > t) break;
    const x = Math.floor(i / 7) * cell + 2, y = (i % 7) * cell + 2, v = S.xp[d] || 0;
    if (!v) g += `M${x + 7} ${y + 7}h.01`;
    else { const k = v >= goal ? 5 : 3; const p = `M${x + 7 - k} ${y + 7 - k}l${2 * k} ${2 * k}M${x + 7 + k} ${y + 7 - k}l${-2 * k} ${2 * k}`; if (v >= goal) a += p; else b += p; }
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Attività delle ultime ${weeks} settimane"><path class="s0" d="${g}"/><path class="s2" d="${b}" style="stroke-width:1.6"/><path class="s1" d="${a}" style="stroke-width:2.2"/></svg>`;
}

/* ---------- motore degli esercizi ---------- */
const PRAISE = [['Пра`вильно!', 'giusto!'], ['Чудо`во!', 'meraviglioso!'], ['Моло`дець!', 'bravo!'], ['Так трима`ти!', 'continua così!'], ['Чудо`во!', 'ottimo!']];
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
    if (ok && !e._r) { first++; addXP(opt.xp || 1); }
    if (ok || e._r) done++;
    else q.splice(Math.min(3, q.length), 0, {...e, _r: 1});
    upd();
    const pr = PRAISE[Math.floor(Math.random() * PRAISE.length)];
    const fb = document.createElement('div');
    fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<h4>${ok ? (info.near ? 'Quasi perfetto!' : `${say(pr[0])} <span class="small muted">${pr[1]}</span>`) : `${say('Не зо`всім…')} <span class="small muted">non proprio, la ritroverai tra poco</span>`}</h4>${info.html || ''}${e.explain ? `<p class="small">${rich(escT(e.explain))}</p>` : ''}<div class="row" style="margin-top:10px"><span class="sp"></span><button class="btn" id="cont">Continua ↵</button></div>`;
    exb.appendChild(fb);
    let gone = false; const go = () => { if (gone) return; gone = true; next(); };
    $('#cont', fb).onclick = go;
    setTimeout(() => { if (!gone) { $('#cont', fb).focus({preventScroll: true}); onKey = ev => { if (ev.key === 'Enter') { ev.preventDefault(); go(); } }; } }, 80);
    fb.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  };
  const finish = () => {
    onKey = null;
    const sc = total ? first / total : 1, pct = Math.round(sc * 100);
    const msg = pct >= 90 ? 'Eccellente. Sei pronto per andare avanti.' : pct >= 80 ? 'Ottimo lavoro: obiettivo raggiunto.' : pct >= 60 ? 'Buon inizio. Ripassa la parte difficile e riprova: l\'obiettivo è l\'80%.' : 'Niente panico: rileggi la lezione e riprova. Ogni ripetizione conta.';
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
  const t = today(), xp = S.xp[t] || 0, n = dueIds().length;
  $('#stat').innerHTML = `<span class="pill">Serie <b>${streak()}</b> ${streak() === 1 ? 'giorno' : 'giorni'}</span><span class="pill">Oggi <b>${xp}</b>/${S.settings.goal} XP</span>`;
  const r = $('#nav a[href="#ripasso"]'); r.innerHTML = 'Ripasso' + (n ? `<span class="badge">${n}</span>` : '');
}
function setNav() {
  const h = (location.hash.slice(1) || 'oggi').replace(/^unit-.*/, 'corso').replace(/^alfabeto-.*/, 'alfabeto').replace(/^gram-.*/, 'grammatica').replace(/^lettura-.*/, 'letture').replace(/^pacco-.*/, 'parole');
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h));
  const on = $('#nav a.on'); if (on) on.scrollIntoView({block: 'nearest', inline: 'nearest'});
}
function wordOfDay() {
  const pool = Object.values(S.cards).length >= 10 ? Object.values(S.cards) : (allWords().length ? allWords().slice(0, 40) : []);
  return pool.length ? pool[today() % pool.length] : null;
}

function vOggi() {
  const h = new Date().getHours();
  const greet = h < 11 ? 'До`брий ра`нок!' : h < 18 ? 'До`брий день!' : 'До`брий ве`чір!';
  const due = dueIds().length, nx = nextStep(), xp = S.xp[today()] || 0, goal = S.settings.goal;
  const fresh = !Object.keys(S.cards).length && !AL.some(l => alphaDone(l.g));
  const last = [...UNITS].reverse().find(u => S.units[u.id] && S.units[u.id].seen.dialogo) || null;
  const w = wordOfDay();
  const doneUnits = UNITS.filter(u => S.units[u.id] && S.units[u.id].done).length;
  app.innerHTML = `<div class="grid2">
  <div>
    <h1>${say(greet)}</h1>
    <p class="lead">${fresh ? 'Benvenuto. Si parte dall\'alfabeto: in cinque lezioni brevi leggerai il cirillico. Poi 24 unità ti portano dal primo «привіт» al livello A2.' : 'La tua sessione di oggi: circa 30–40 minuti, in quest\'ordine.'}</p>
    <div class="card plain">
      <div class="step ${due ? '' : 'done'}"><div class="n">1</div><div><h3>Ripasso</h3><div class="small muted">${due ? `${due} ${due === 1 ? 'carta' : 'carte'} da ripassare, circa ${Math.max(1, Math.ceil(due * 9 / 60))} min` : (Object.keys(S.cards).length ? 'Nessuna carta in scadenza oggi.' : 'Il mazzo si riempie man mano che studi.')}</div></div>${due ? '<a class="btn" href="#ripasso">Ripassa</a>' : ''}</div>
      <div class="step"><div class="n">2</div><div><h3>Nuova lezione</h3><div class="small muted">${nx ? esc(nx.label) : 'Hai completato tutto il corso. Пишаю`ся тобо`ю!'}</div></div>${nx ? `<a class="btn y" href="${nx.href}">${fresh ? 'Inizia' : 'Continua'}</a>` : ''}</div>
      <div class="step"><div class="n">3</div><div><h3>Ascolta e ripeti</h3><div class="small muted">${last ? `5 minuti di shadowing sul dialogo dell'unità ${last.id}: ascolta una battuta, mettila in pausa, ripetila ad alta voce.` : 'Quando arrivi ai dialoghi, ripetili ad alta voce subito dopo l\'audio (shadowing).'}</div></div>${last ? `<a class="btn ghost" href="#unit-${last.id}" data-sec="dialogo">Dialogo</a>` : ''}</div>
      <div style="margin-top:6px"><div class="row small"><b>Obiettivo di oggi</b><span class="sp"></span><span>${xp} / ${goal} XP · serie di ${streak()} ${streak() === 1 ? 'giorno' : 'giorni'}</span></div><div class="goal" style="margin-top:6px"><i style="width:${Math.min(100, xp / goal * 100)}%"></i></div></div>
    </div>
    <div class="card now-act" style="margin-top:14px"><div class="row"><div><h3 style="margin:0">Hai molte ore davanti?</h3><div class="small muted">La modalità In volo alterna ripasso, lezioni, scrittura con la Pencil e letture, a blocchi di 25 minuti.</div></div><span class="sp"></span><a class="btn y" href="#volo">In volo</a></div></div>
    ${w ? `<div class="card" style="margin-top:14px"><div class="small muted">Parola del giorno</div><div class="row" style="margin-top:4px">${spk(w.uk)}<span class="uk" style="font-size:28px">${say(w.uk)}</span>${trl(w.uk)}</div><div>${escT(w.it)}</div></div>` : ''}
  </div>
  <div>
    <div class="emb">${embroidery()}</div>
    <p class="small muted" style="margin-top:10px">Il tuo ricamo: ogni unità completata ricama un motivo, come su una ${say('вишива`нка')}. ${doneUnits ? `Motivi finiti: ${doneUnits + (alphaProg() === 1 ? 1 : 0)} su 25.` : 'Il riquadro giallo è la tua prossima tappa.'} Tocca un motivo per aprirlo.</p>
  </div></div>`;
  app.querySelectorAll('[data-sec]').forEach(a => a.addEventListener('click', () => { const id = +a.getAttribute('href').split('-')[1]; US(id).cur = a.dataset.sec; save(); }));
}

function vCorso() {
  const lv = [['A1.1', 'Le basi', 1, 8], ['A1.2', 'La vita quotidiana', 9, 16], ['A2', 'Verso l\'indipendenza', 17, 24]];
  const ap = alphaProg();
  const row = u => { const p = unitProg(u.id), d = S.units[u.id] && S.units[u.id].done; return `<a class="unit ${d ? 'done' : ''}" href="#unit-${u.id}"><div class="num">${u.id}</div><div><div class="t">${escT(st(u.title))} <span class="muted" style="font-weight:400">· ${esc(u.titleIt)}</span></div><div class="s">${esc(u.goal)}</div></div><div class="bar" title="${Math.round(p * 100)}%"><i style="width:${p * 100}%"></i></div></a>`; };
  app.innerHTML = `<h1>Il corso</h1><p class="lead">24 unità dal livello zero all'A2. Ognuna: parole, frasi, dialogo, grammatica spiegata in italiano, esercizi, cultura e una missione. Consiglio: un'unità ogni 3–4 giorni, ripasso tutti i giorni.</p>
  <div class="units" style="margin-top:20px"><a class="unit ${ap === 1 ? 'done' : ''}" href="#alfabeto"><div class="num">А</div><div><div class="t">Alfabeto <span class="muted" style="font-weight:400">· 5 lezioni</span></div><div class="s">Leggere il cirillico e pronunciarlo bene.</div></div><div class="bar"><i style="width:${ap * 100}%"></i></div></a></div>
  ${lv.map(([c, n, a, b]) => { const us = UNITS.filter(u => u.id >= a && u.id <= b); return `<div class="lvl"><h2 style="margin:0">${c}</h2><span>${n} · unità ${a}–${b}</span></div><div class="units">${us.length ? us.map(row).join('') : '<p class="muted">Queste unità non sono ancora state caricate.</p>'}</div>`; }).join('')}`;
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
        if (sc >= 0.8 && !st_.done) { st_.done = true; addXP(30); addCards(u.words, 'u' + u.id); addCards(u.phrases, 'u' + u.id); toast(`Unità ${u.id} completata: un nuovo motivo nel tuo ricamo!`); }
        save();
        rb.innerHTML = `<button class="btn ghost" id="again">Rifai gli esercizi</button><button class="btn" id="tocul">Cultura e missione →</button>`;
        $('#again').onclick = () => showSec(u, 'esercizi');
        $('#tocul').onclick = () => showSec(u, 'cultura');
        tabs(u, 'esercizi');
      }});
  } else {
    box.innerHTML = `<div class="rich">${rich(st(u.culture || ''))}</div><div class="mission"><h3>La tua missione</h3><p>${rich(escT(u.mission || ''))}</p><label class="ck"><input type="checkbox" id="mis" ${s.mission ? 'checked' : ''}> Missione compiuta</label></div>${finishBar(u, k)}`;
    $('#mis').onchange = e => { const st_ = US(u.id); if (e.target.checked && !st_.mission) { addXP(10); toast('Bravo! +10 XP'); } st_.mission = e.target.checked; save(); };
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
  app.innerHTML = `<h1>L'alfabeto ucraino</h1><p class="lead">33 lettere. Sembra tanto, ma 7 le conosci già, 7 sono «falsi amici» e le altre si imparano in pochi giorni. Segui le 5 lezioni in ordine: alla fine leggerai qualsiasi parola.</p>
  <div class="lessons" style="margin-top:18px">${AL.map(l => `<a class="lesson ${alphaDone(l.g) ? 'done' : ''}" href="#alfabeto-${l.g}"><div class="small muted">Lezione ${l.g}${alphaDone(l.g) ? ' · completata ✓' : ''}</div><div class="glyphs">${AB.filter(x => x.g === l.g).map(x => x.up).join(' ')}</div><b>${esc(l.title)}</b><div class="small muted">${esc(l.sub)}</div></a>`).join('')}</div>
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
  const ids = dueIds(), all = Object.values(S.cards), t = today();
  const learned = all.filter(c => c.ivl >= 21).length, young = all.filter(c => c.reps > 0 && c.ivl < 21).length;
  const fc = Array.from({length: 7}, (_, i) => all.filter(c => (i === 0 ? c.due <= t : c.due === t + i)).length);
  const mx = Math.max(1, ...fc);
  const days = ['oggi', 'domani', '+2', '+3', '+4', '+5', '+6'];
  app.innerHTML = `<h1>Ripasso</h1><p class="lead">La ripetizione dilazionata ti mostra ogni parola poco prima che tu la dimentichi. Pochi minuti al giorno, tutti i giorni: è il segreto per ricordare migliaia di parole.</p>
  <div class="tiles"><div class="tile"><b>${ids.length}</b><span>da ripassare ora</span></div><div class="tile"><b>${all.length}</b><span>carte nel mazzo</span></div><div class="tile"><b>${young}</b><span>in apprendimento</span></div><div class="tile"><b>${learned}</b><span>consolidate (intervallo ≥ 3 settimane)</span></div></div>
  <div class="row"><button class="btn y" id="go" ${ids.length ? '' : 'disabled'}>Ripassa ${ids.length ? ids.length + ' carte' : ''}</button><button class="btn ghost" id="ex" ${all.length ? '' : 'disabled'}>Allenamento extra (20 carte a caso)</button></div>
  ${all.length ? '' : '<p class="muted" style="margin-top:14px">Il mazzo è vuoto: completa la prima lezione dell\'alfabeto o la sezione Parole di un\'unità.</p>'}
  <div id="srs" style="margin-top:22px"></div>
  <div class="grid2" style="margin-top:30px"><div class="card plain"><h3>Carte in arrivo</h3>${fc.map((n, i) => `<div class="row small" style="margin:6px 0"><span style="width:4.5em">${days[i]}</span><div class="goal" style="flex:1"><i style="width:${n / mx * 100}%;background:var(--blue)"></i></div><span style="width:2.5em;text-align:right">${n}</span></div>`).join('')}</div>
  <div class="card plain"><h3>Come valutarti</h3><p class="small"><b>Di nuovo</b>: non la ricordavi, la rivedi tra poco. <b>Difficile</b>: ricordata con fatica. <b>Bene</b>: ricordata. <b>Facile</b>: immediata. Sii onesto: l'algoritmo funziona solo se lo sei. Tasti: spazio per girare, 1–4 per valutare.</p><p class="small muted">Dalla seconda ripetizione alcune carte ti chiedono di scrivere la parola in ucraino: è più faticoso ma fissa la memoria molto meglio.</p></div></div>`;
  $('#go').onclick = () => srs(ids, true);
  $('#ex').onclick = () => srs(pick(Object.keys(S.cards), 20), false);
}
function srs(ids, real) {
  const box = $('#srs'), q = shuffle(ids).sort((a, b) => S.cards[a].due - S.cards[b].due);
  let n = 0, again = 0;
  box.scrollIntoView({behavior: 'smooth'});
  const show = () => {
    onKey = null;
    if (!q.length) { box.innerHTML = `<div class="ex"><div class="result"><div class="score">${n}</div><p class="lead" style="margin:10px auto">${real ? 'carte ripassate. Il mazzo di oggi è finito: ' + say('Чудо`во!') : 'carte di allenamento.'}</p><a class="btn" href="#oggi">Torna a Oggi</a></div></div>`; header(); return; }
    const id = q[0], c = S.cards[id]; if (!c) { q.shift(); return show(); }
    const mode = c.reps >= 2 && Math.random() < 0.5 ? 'p' : 'r';
    let open = false;
    const draw = () => {
      box.innerHTML = `<div class="ex"><div class="row"><span class="small muted">${real ? 'Ripasso' : 'Allenamento'} · restano ${q.length}</span><span class="sp"></span><button class="btn ghost sm" id="stop">Interrompi</button></div>
      <div class="fc" style="margin-top:10px">${mode === 'r' ? `<div class="front">${say(c.uk)}</div>${open ? `${trl(c.uk)}<div class="back">${escT(c.it)}</div>${exHtml(c)}` : ''}` : `<div class="small muted">Come si dice in ucraino?</div><div class="front" style="font-size:28px">${escT(c.it)}</div>${open ? `<div class="back"><b class="uk" style="font-size:32px">${say(c.uk)}</b>${trl(c.uk)}</div><div id="cmp"></div>${exHtml(c)}` : `<div style="max-width:420px;margin:0 auto;width:100%"><input class="inp" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" lang="uk" placeholder="Scrivi qui (facoltativo)" aria-label="Risposta"><div class="preview" id="pv"></div>${kbTools()}</div>`}`}</div>
      ${open ? `<div class="grades">${[['Di nuovo', 0], ['Difficile', 1], ['Bene', 2], ['Facile', 3]].map(([l, g]) => `<button class="g${g}" data-g="${g}">${g + 1} · ${l}<small>${real ? fmtIvl(nextIvl(c, g)) : '—'}</small></button>`).join('')}</div>` : `<div class="row" style="justify-content:center;margin-top:16px"><button class="btn" id="op">Mostra la risposta (spazio)</button></div>`}</div>`;
      $('#stop').onclick = () => { onKey = null; vRipasso(); };
      if (!open) {
        if (mode === 'r') TTS.say(c.uk);
        const inp = $('#ans', box);
        if (inp) { attachTranslit(inp, $('#pv', box)); attachKb(box, inp); setTimeout(() => inp.focus(), 60); }
        const reveal = () => {
          const typed = inp ? norm(readInput(inp)) : '';
          open = true; draw(); TTS.say(c.uk);
          if (inp && typed) { const ok = typed === norm(c.uk), near = !ok && lev(typed, norm(c.uk)) <= 1; $('#cmp', box).innerHTML = `<p class="small" style="color:var(--${ok ? 'ok' : near ? 'mut' : 'bad'})">${ok ? 'Scritta perfettamente.' : near ? 'Quasi: un carattere di differenza.' : 'Hai scritto: ' + escT(typed)}</p>`; const sg = $(`.grades [data-g="${ok ? 2 : near ? 1 : 0}"]`, box); if (sg) sg.classList.add('sugg'); }
        };
        $('#op').onclick = reveal;
        onKey = e => { if ((e.key === ' ' && !(e.target.closest && e.target.closest('input'))) || (e.key === 'Enter')) { e.preventDefault(); reveal(); } };
      } else {
        const rate = g => {
          q.shift(); n++;
          if (real) { grade(id, g); addXP(1); } else addXP(1);
          if (g === 0) { again++; q.splice(Math.min(4, q.length), 0, id); }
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
  app.innerHTML = `<h1>Grammatica</h1><p class="lead">Il compendio da consultare quando vuoi: tutte le tabelle in un posto, spiegate in italiano.</p><nav class="gidx" aria-label="Argomenti">${REF.map(x => `<a href="#gram-${esc(x.id)}" class="${x === s ? 'on' : ''}">${esc(x.title)}</a>`).join('')}</nav><article class="rich" style="max-width:none"><h2>${esc(s.title)}</h2>${rich(st(s.html), true)}</article>`;
}
function vFrasario() {
  app.innerHTML = `<h1>Frasario di sopravvivenza</h1><p class="lead">Le frasi che servono davvero, per situazione. Ascoltale, ripetile e aggiungi al ripasso quelle che ti servono.</p><input class="inp" id="fs" placeholder="Cerca in italiano o in ucraino…" aria-label="Cerca nel frasario" style="max-width:480px;margin:6px 0 22px"><div id="pbl"></div>`;
  const draw = f => {
    const nf = norm(f || '');
    $('#pbl').innerHTML = PB.map((c, ci) => {
      const items = c.items.filter(p => !nf || norm(p.uk).includes(nf) || p.it.toLowerCase().includes(nf));
      if (!items.length) return '';
      return `<section style="margin-bottom:30px"><div class="row" style="margin-bottom:10px"><h2 style="margin:0">${esc(c.cat)}</h2><span class="sp"></span><button class="btn ghost sm" data-add="${ci}">Aggiungi al ripasso</button></div><div class="lines">${items.map(p => `<div class="line" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="uk">${say(p.uk)}</div>${S.settings.translit ? `<div class="tr">${escT(tr(p.uk))}</div>` : ''}<div class="it">${escT(p.it)}</div></div>${spk(p.uk)}</div>`).join('')}</div></section>`;
    }).join('') || '<p class="muted">Nessuna frase trovata.</p>';
    $$('[data-add]').forEach(b => b.onclick = () => { const n = addCards(PB[+b.dataset.add].items, 'frasario'); toast(n ? `${n} frasi aggiunte al ripasso` : 'Sono già tutte nel ripasso'); header(); });
  };
  $('#fs').oninput = e => draw(e.target.value);
  draw('');
  if (!PB.length) $('#pbl').innerHTML = '<p class="muted">Il frasario non è stato caricato.</p>';
}

/* ---------- piano di studio ---------- */
function vPiano() {
  app.innerHTML = `<h1>Il tuo piano di studio</h1><p class="lead">L'ucraino è una lingua impegnativa per un italiano: alfabeto nuovo, sette casi, accento mobile. Ma è regolare, si scrive come si pronuncia e ha moltissime parole in comune con le lingue europee. Con 30–45 minuti al giorno il percorso realistico è questo.</p>
  <div class="tiles" style="margin-top:18px"><div class="tile"><b>1 sett.</b><span>per leggere il cirillico</span></div><div class="tile"><b>3 mesi</b><span>per l'A1: presentarti, ordinare, chiedere</span></div><div class="tile"><b>6–7 mesi</b><span>per l'A2: conversazioni quotidiane</span></div><div class="tile"><b>12–18 mesi</b><span>per il B1: cavartela da solo in Ucraina</span></div></div>
  <p class="small muted">Stime indicative per 30–45 minuti al giorno, tutti i giorni. Il Foreign Service Institute americano colloca l'ucraino tra le lingue che richiedono circa 1100 ore di lezione per una competenza professionale.</p>

  <div class="grid2" style="margin-top:30px"><div>
  <h2>La sessione quotidiana</h2>
  <div class="sched">
    <div class="it"><div class="h">0–10′</div><div><b>Ripasso</b> nella sezione Ripasso. Mai saltarlo: è la parte che ti fa ricordare. Se hai solo 10 minuti, fai solo questo.</div></div>
    <div class="it"><div class="h">10–25′</div><div><b>Nuova lezione</b>: una o due sezioni dell'unità in corso. Leggi ad alta voce ogni parola.</div></div>
    <div class="it"><div class="h">25–35′</div><div><b>Ascolto e shadowing</b> sul dialogo: ascolta, ripeti subito imitando l'intonazione. Poi una canzone o un video in ucraino.</div></div>
    <div class="it"><div class="h">35–45′</div><div><b>Produzione</b>: scrivi 3–5 frasi tue con le parole nuove, o registrati mentre parli. La missione dell'unità va qui.</div></div>
  </div>
  <h2 style="margin-top:28px">La settimana tipo</h2>
  <div class="sched">
    <div class="it"><div class="h">Lun–Ven</div><div>Sessione completa. Ritmo consigliato: un'unità ogni 3–4 giorni.</div></div>
    <div class="it"><div class="h">Sabato</div><div>Ripasso + contenuto autentico: una canzone con testo, un episodio di un cartone, un video breve.</div></div>
    <div class="it"><div class="h">Domenica</div><div>Ripasso + missione + rileggi la grammatica della settimana nel compendio.</div></div>
  </div></div>
  <div>
  <h2>Le 7 regole del metodo</h2>
  <ol class="rich" style="padding-left:1.2em">
    <li><b>Tutti i giorni batte tanto una volta.</b> 30 minuti ogni giorno valgono più di 4 ore la domenica. La serie in alto ti tiene onesto.</li>
    <li><b>Ad alta voce, sempre.</b> Leggere in silenzio non allena la bocca. Pronuncia ogni parola, ogni frase, ogni battuta.</li>
    <li><b>L'accento fa parte della parola.</b> Impara «молоко́», non «молоко». Per questo lo segniamo ovunque.</li>
    <li><b>Frasi intere, non parole isolate.</b> «Мене звати…» si impara come blocco; la grammatica la capisci dopo.</li>
    <li><b>Grammatica a piccole dosi.</b> Un caso alla volta, sempre con esempi. Non serve memorizzare tabelle intere il primo giorno.</li>
    <li><b>Sbaglia presto e spesso.</b> Le risposte sbagliate tornano finché non le sai: è così che si impara.</li>
    <li><b>Usa la lingua da subito.</b> Le missioni ti spingono fuori dall'app: etichette in casa, messaggi, registrazioni, un tandem con un madrelingua.</li>
  </ol></div></div>

  <h2 style="margin-top:34px">La mappa dei 12 mesi</h2>
  <div class="phase"><h3>Settimana 1 · Alfabeto</h3><p>Le 5 lezioni dell'alfabeto, una al giorno, più il test finale. Obiettivo: leggere qualsiasi parola, anche lentamente. Installa la tastiera ucraina sul telefono.</p></div>
  <div class="phase"><h3>Settimane 2–9 · A1.1, unità 1–8</h3><p>Saluti, presentazioni, famiglia, numeri, i due gruppi di verbi, aggettivi. Alla fine sai presentarti, parlare della tua famiglia e della tua giornata con frasi semplici. Inizia ad ascoltare musica ucraina.</p></div>
  <div class="phase p2"><h3>Settimane 10–17 · A1.2, unità 9–16</h3><p>Cibo, acquisti, luoghi, spostamenti, orari, passato, possesso, genitivo. Alla fine ordini al bar, compri al mercato, chiedi dove si trova qualcosa e racconti cosa hai fatto ieri. Momento giusto per un primo tandem o una lezione con un tutor.</p></div>
  <div class="phase p3"><h3>Settimane 18–26 · A2, unità 17–24</h3><p>Futuro, aspetto verbale, strumentale, dativo, salute, città, imperativo, vocativo. Alla fine sostieni conversazioni quotidiane e hai visto tutti e sette i casi. Ripassa il compendio di grammatica sezione per sezione.</p></div>
  <div class="phase p4"><h3>Mesi 7–12 · Verso il B1</h3><p>Il ripasso quotidiano continua (aggiungi nuove parole dal frasario e dai tuoi contenuti). Aggiungi: una conversazione a settimana con un madrelingua, un podcast per studenti, video con sottotitoli ucraini, i primi testi semplici. Scrivi un breve diario in ucraino.</p></div>

  <h2 style="margin-top:34px">Risorse oltre l'app</h2>
  <div class="res">
    <div class="card plain"><h3>Ascoltare</h3><p class="small">Il podcast e il sito <b>Ukrainian Lessons</b> (ukrainianlessons.com, in inglese) sono tra le risorse più complete per studenti. Musica in ucraino: Океан Ельзи, ДахаБраха, Go_A, KALUSH, Jamala. Il servizio pubblico <b>Суспільне</b> (suspilne.media) per notizie e video.</p></div>
    <div class="card plain"><h3>Pronuncia e dizionari</h3><p class="small"><b>Forvo</b> per sentire parole pronunciate da madrelingua. <b>Goroh</b> (goroh.pp.ua) per accento, declinazioni e coniugazioni di qualsiasi parola. <b>Wiktionary</b> in inglese ha tabelle complete per le parole ucraine.</p></div>
    <div class="card plain"><h3>Parlare</h3><p class="small">Tutor e insegnanti madrelingua su piattaforme come <b>italki</b> o <b>Preply</b>. Scambio linguistico gratuito con app come <b>Tandem</b> o <b>HelloTalk</b>: molti ucraini studiano l'italiano.</p></div>
    <div class="card plain"><h3>Guardare</h3><p class="small">Il film d'animazione <b>Мавка. Лісова пісня</b> (2023) in lingua originale ucraina, con sottotitoli. Su YouTube cerca video per studenti di ucraino e vlog di ucraini con sottotitoli.</p></div>
  </div>

  <div class="grid2" style="margin-top:34px"><div class="card plain"><h2>Come usare questa app</h2><ul class="small" style="padding-left:1.1em">
    <li>Ogni giorno apri <b>Oggi</b> e segui i tre passi.</li>
    <li>Ogni parola ucraina è cliccabile: la senti pronunciata. L'audio è migliore in <b>Microsoft Edge</b> (voci naturali) o sul telefono.</li>
    <li>Negli esercizi puoi scrivere con la tastiera ucraina, con quella sullo schermo o in caratteri latini con la traslitterazione automatica (sh → ш, ch → ч, zh → ж, kh → х, ja → я, ju → ю, je → є, ji → ї, w → щ, c → ц, q → ь).</li>
    <li>Il progresso resta in questo browser: ogni tanto copia un backup dalla pagina Progressi.</li>
  </ul></div><div class="card plain"><h2>Scrivere in ucraino</h2><p class="small">Su Windows 11: Impostazioni › Ora e lingua › Lingua e area geografica › Aggiungi una lingua › Українська. Passi da una tastiera all'altra con Win + Spazio. Sul telefono aggiungi l'ucraino nelle impostazioni della tastiera. Trovi la mappa dei tasti nel <a href="#gram-tastiera">compendio</a>.</p></div></div>`;
  app.innerHTML = rich(app.innerHTML);
}

/* ---------- progressi e impostazioni ---------- */
function vProgressi() {
  const all = Object.values(S.cards), doneU = UNITS.filter(u => S.units[u.id] && S.units[u.id].done).length;
  const days = Object.values(S.xp).filter(v => v > 0).length;
  app.innerHTML = `<h1>Progressi</h1>
  <div class="tiles"><div class="tile"><b>${streak()}</b><span>giorni di fila</span></div><div class="tile"><b>${days}</b><span>giorni di studio</span></div><div class="tile"><b>${totalXP()}</b><span>XP totali</span></div><div class="tile"><b>${all.length}</b><span>parole e frasi nel mazzo</span></div><div class="tile"><b>${all.filter(c => c.ivl >= 21).length}</b><span>consolidate</span></div><div class="tile"><b>${doneU}/${UNITS.length || 24}</b><span>unità completate</span></div></div>
  <div class="grid2"><div><h2>Ultime 20 settimane</h2><div class="emb heat">${heatmap(20)}</div><p class="small muted" style="margin-top:8px">Ogni punto è un giorno: crocetta piccola = hai studiato, crocetta rossa = obiettivo raggiunto.</p></div>
  <div><h2>Il ricamo</h2><div class="emb">${embroidery()}</div></div></div>

  <h2 style="margin-top:34px">Impostazioni</h2>
  <div class="card plain" style="display:grid;gap:14px;max-width:720px">
    <label class="f">Voce ucraina <select id="vo">${TTS.vs.length ? TTS.vs.map(v => `<option value="${esc(v.voiceURI)}" ${TTS.v && TTS.v.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)}</option>`).join('') : '<option>Nessuna voce ucraina: su iPad scarica Lesya in Impostazioni › Accessibilità › Contenuti letti › Voci</option>'}</select></label>
    <label class="f">Velocità dell'audio: <span id="rv">${S.settings.rate.toFixed(2)}</span><input type="range" id="ra" min="0.5" max="1.2" step="0.05" value="${S.settings.rate}"></label>
    <div class="row"><button class="btn ghost sm" data-say="Привіт! Мене звати Олена. Я з Києва.">${SPK} Prova la voce</button></div>
    <label class="ck"><input type="checkbox" id="o1" ${S.settings.stress ? 'checked' : ''}> Mostra l'accento tonico (молоко́)</label>
    <label class="ck"><input type="checkbox" id="o2" ${S.settings.translit ? 'checked' : ''}> Mostra la trascrizione per italiani (molokó)</label>
    <label class="ck"><input type="checkbox" id="o3" ${S.settings.tin ? 'checked' : ''}> Traslitterazione automatica quando scrivi in caratteri latini</label>
    <label class="f">Obiettivo giornaliero <select id="gl">${[[20, 'Leggero · 20 XP (circa 15 min)'], [40, 'Regolare · 40 XP (circa 30 min)'], [60, 'Serio · 60 XP (circa 45 min)'], [100, 'Intenso · 100 XP (oltre un\'ora)']].map(([v, l]) => `<option value="${v}" ${S.settings.goal === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
  </div>

  <h2 style="margin-top:34px">Backup</h2>
  <div class="grid2"><div class="card plain"><h3>Esporta</h3><p class="small">Il progresso è salvato solo in questo browser. Copia il testo e conservalo (per esempio in una nota) per spostarlo su un altro dispositivo.</p><textarea id="bk" readonly aria-label="Backup">${esc(JSON.stringify(S))}</textarea><div class="row" style="margin-top:8px"><button class="btn sm" id="cp">Copia il backup</button></div></div>
  <div class="card plain"><h3>Importa</h3><p class="small">Incolla qui un backup per ripristinarlo. Sostituisce il progresso attuale.</p><textarea id="im" aria-label="Incolla il backup"></textarea><div class="row" style="margin-top:8px"><button class="btn sm" id="ib">Importa</button><span class="sp"></span><button class="btn red sm" id="rs">Azzera tutto</button></div><div id="rc"></div></div></div>`;
  $('#vo').onchange = e => { S.settings.voice = e.target.value; save(); TTS.load(); };
  $('#ra').oninput = e => { S.settings.rate = +e.target.value; $('#rv').textContent = S.settings.rate.toFixed(2); save(); };
  $('#o1').onchange = e => { S.settings.stress = e.target.checked; save(); };
  $('#o2').onchange = e => { S.settings.translit = e.target.checked; save(); };
  $('#o3').onchange = e => { S.settings.tin = e.target.checked; save(); };
  $('#gl').onchange = e => { S.settings.goal = +e.target.value; save(); header(); };
  $('#cp').onclick = async () => { try { await navigator.clipboard.writeText($('#bk').value); toast('Backup copiato'); } catch (e) { $('#bk').select(); toast('Seleziona il testo e copialo con Ctrl+C'); } };
  $('#ib').onclick = () => { try { const j = JSON.parse($('#im').value); if (!j || j.v !== 1 || !j.cards) throw 0; localStorage.setItem(KEY, JSON.stringify(j)); S = load(); save(); header(); toast('Backup importato'); vProgressi(); } catch (e) { toast('Questo testo non è un backup valido'); } };
  $('#rs').onclick = () => { $('#rc').innerHTML = `<div class="warn small">Cancellare tutto il progresso? Non si può annullare. <div class="row" style="margin-top:8px"><button class="btn red sm" id="ry">Sì, azzera</button><button class="btn ghost sm" id="rn">Annulla</button></div></div>`; $('#ry').onclick = () => { S = defState(); save(); header(); toast('Progresso azzerato'); location.hash = '#oggi'; }; $('#rn').onclick = () => { $('#rc').innerHTML = ''; }; };
}

/* ---------- moduli aggiuntivi (scrittura, letture, parole extra, modalità volo) ---------- */
const API = {get S() { return S; }, save, addXP, header, toast, TTS, say, spk, trl, tr, st, plain, norm, esc, escT, rich, $, $$, shuffle, pick, lev,
  runner, vocabEx, addCards, grade, nextIvl, fmtIvl, dueIds, srs, flash, AB, AL, UNITS, allWords, today, app, SPK, kbTools, attachKb, attachTranslit, readInput,
  setKey: f => { onKey = f; }, alphaDone, nextStep, US, unitProg, exHtml, streak};
if (window.EXTRA) EXTRA.init(API);

/* ---------- router ---------- */
function route() {
  TTS.stop(); onKey = null;
  const h = location.hash.slice(1) || 'oggi'; let m;
  if ((m = h.match(/^unit-(\d+)$/))) vUnit(+m[1]);
  else if ((m = h.match(/^alfabeto-(\d+)$/))) vAlphaLesson(+m[1]);
  else if ((m = h.match(/^gram-([\w-]+)$/))) vGram(m[1]);
  else if (window.EXTRA && EXTRA.route(h)) {}
  else ({oggi: vOggi, alfabeto: vAlfabeto, corso: vCorso, ripasso: vRipasso, grammatica: () => vGram(), frasario: vFrasario, piano: vPiano, progressi: vProgressi}[h] || vOggi)();
  setNav(); header(); window.scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]');
  if (s) TTS.say(s.dataset.say, s.classList.contains('say') ? s : null);
  const g = e.target.closest('g[data-go]');
  if (g && g.dataset.go) location.hash = g.dataset.go;
  const r = e.target.closest('.reveal');
  if (r && !e.target.closest('.spk')) r.classList.toggle('open');
});
window.addEventListener('hashchange', route);
route();
}
