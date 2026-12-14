/* Ascolto: conversazioni a velocità naturale, con più voci e rumore di bar in sottofondo.
   Sequenza per ogni conversazione (ascolto prima del testo, come nella vita reale):
   1) ascolto senza testo + domande sul senso generale
   2) altri ascolti + domande sui dettagli
   3) testo con traduzione nascosta, battuta per battuta, note sul parlato
   4) ultimo ascolto più veloce, senza testo
   Le espressioni utili entrano nel ripasso. */
window.LISTEN = (() => {
'use strict';
let A = null;
const ALL = () => (window.LISTENING || []).slice().sort((a, b) => (a.after - b.after) || String(a.id).localeCompare(String(b.id)));
const ST = () => A.S.listen || (A.S.listen = {});
const SPEEDS = [['Lenta', 0.8], ['Normale', 1], ['Veloce', 1.15], ['Come al bar', 1.3]];
const NOISE = [['Silenzio', 0], ['Bar tranquillo', 0.05], ['Bar pieno', 0.12]];
const LV = {A1: 'A1 · primi passi', A2: 'A2 · conversazioni quotidiane', B1: 'B1 · tra amici, a velocità naturale', Kyiv: 'Kyiv reale · ucraino, russo e suržyk'};

/* ---------- rumore di bar (sintetizzato, funziona offline) ---------- */
const BAR = {
  ctx: null, g: null, timer: null,
  start(level) {
    this.stop();
    if (!level) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.ctx || (this.ctx = new AC()); if (c.state === 'suspended') c.resume();
    const len = c.sampleRate * 4, buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; } }
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.6;   // brusio di voci lontane
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.23; lg.gain.value = level * 0.35;
    const g = c.createGain(); g.gain.value = level;
    lfo.connect(lg); lg.connect(g.gain); src.connect(bp); bp.connect(g); g.connect(c.destination);
    src.start(); lfo.start();
    this.g = g; this.nodes = [src, lfo];
    const clink = () => { // tazzine e bicchieri
      const o = c.createOscillator(), e = c.createGain(), t = c.currentTime;
      o.type = 'sine'; o.frequency.value = 2200 + Math.random() * 2600;
      e.gain.setValueAtTime(level * (0.15 + Math.random() * 0.25), t); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.25 + Math.random() * 0.3);
      o.connect(e); e.connect(c.destination); o.start(t); o.stop(t + 0.7);
      this.timer = setTimeout(clink, 900 + Math.random() * 3800);
    };
    this.timer = setTimeout(clink, 600);
  },
  stop() {
    clearTimeout(this.timer); this.timer = null;
    (this.nodes || []).forEach(n => { try { n.stop(); } catch (e) {} }); this.nodes = null;
    if (this.g) { try { this.g.disconnect(); } catch (e) {} this.g = null; }
  }
};

/* ---------- voci dei parlanti ---------- */
function voices(c) {
  const sp = c.speakers || {}, keys = Object.keys(sp), out = {};
  let f = 0, m = 0;
  keys.forEach(k => {
    const s = sp[k] || {}, male = s.sex === 'm';
    // con una sola voce ucraina (Lesya) i parlanti si distinguono dall'altezza
    const pitch = male ? [0.72, 0.86, 0.64][m++ % 3] : [1.12, 0.98, 1.24][f++ % 3];
    out[k] = {name: s.name || k, sex: male ? 'm' : 'f', pitch};
  });
  return out;
}
function play(c, opt) {
  const V = voices(c), lines = c.lines || [], id = ++A.TTS.seqId, rate = opt.rate;
  let i = opt.from || 0;
  const go = () => {
    if (id !== A.TTS.seqId) return;
    if (i >= lines.length || (opt.only != null && i > opt.only)) { BAR.stop(); opt.onEnd && opt.onEnd(); return; }
    const l = lines[i], v = V[l.s] || {pitch: 1};
    opt.onLine && opt.onLine(i);
    A.TTS.say(l.uk, null, () => {
      if (id !== A.TTS.seqId) return;
      i++; setTimeout(go, opt.shadow ? 1200 + A.plain(l.uk).length * 90 / rate : rate >= 1.15 ? 90 : rate >= 1 ? 220 : 420);
    }, true, {lang: l.lang === 'ru' ? 'ru' : 'uk', sex: v.sex, pitch: v.pitch, rate});
  };
  if (opt.noise) BAR.start(opt.noise);
  go();
}
function stop() { A.TTS.stop(); BAR.stop(); }

/* ---------- player ---------- */
function qBlock(qs, key, onAll) {
  return {
    html: qs.map((q, i) => `<div class="lq" data-k="${key}" data-i="${i}"><p class="lqq"><b>${i + 1}.</b> ${A.escT(q.q)}</p><div class="lqo">${q.opts.map((o, j) => `<button class="opt" data-j="${j}">${A.escT(o)}</button>`).join('')}</div></div>`).join(''),
    bind(root, res) {
      A.$$(`.lq[data-k="${key}"]`, root).forEach(el => {
        const q = qs[+el.dataset.i];
        A.$$('.opt', el).forEach(b => b.onclick = () => {
          if (el.dataset.ans) return;
          const j = +b.dataset.j, ok = j === q.a; el.dataset.ans = '1';
          res.push(ok);
          A.$$('.opt', el).forEach(x => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add('ok'); });
          if (!ok) b.classList.add('bad');
          if (A.$$(`.lq[data-k="${key}"]`, root).every(x => x.dataset.ans)) onAll();
        });
      });
    }
  };
}
function player(c, root, opt = {}) {
  const V = voices(c), res = [], s = ST();
  let rate = opt.rate || (c.level === 'A1' ? 0.9 : 1), noise = c.level === 'A1' ? 0 : c.level === 'A2' ? 0.05 : 0.08, plays = 0;
  const gist = qBlock(c.gist || [], 'g', () => unlock(2)), det = qBlock(c.detail || [], 'd', () => unlock(3));
  const who = l => (V[l.s] || {name: l.s}).name;
  root.innerHTML = `<p class="lead" style="margin-top:0">${A.escT(c.intro || '')}</p>
  <div class="lctl" id="lctl">
    <button class="btn y" id="lplay">${A.SPK} Ascolta</button><button class="btn ghost sm" id="lstop">Stop</button>
    <div class="lseg"><span class="small muted">Velocità</span>${SPEEDS.map(([n, r]) => `<button class="chip" data-r="${r}">${n}</button>`).join('')}</div>
    <div class="lseg"><span class="small muted">Sottofondo</span>${NOISE.map(([n, r]) => `<button class="chip" data-n="${r}">${n}</button>`).join('')}</div>
    <span class="small muted" id="lcnt"></span>
  </div>
  <section class="lph" id="ph1"><h2>1. Ascolta senza leggere</h2><p class="small muted">Non cercare di capire ogni parola: cogli chi parla, dove sono e di cosa parlano. Ascolta anche due o tre volte, poi rispondi.</p>${gist.html}</section>
  <section class="lph" id="ph2" hidden><h2>2. Riascolta e cerca i dettagli</h2><p class="small muted">Numeri, orari, nomi, chi fa cosa. Riascolta quante volte vuoi, anche più lenta.</p>${det.html}</section>
  <section class="lph" id="ph3" hidden><h2>3. Leggi mentre ascolti</h2><p class="small muted">Tocca una battuta per riascoltarla; tocca «IT» per la traduzione. Poi prova lo shadowing: l'app lascia una pausa dopo ogni battuta per ripeterla.</p>
    <div class="row" style="margin:10px 0"><button class="btn ghost sm" id="lsh">Shadowing</button><button class="btn ghost sm" id="lit">Mostra tutte le traduzioni</button></div>
    <div class="lines ltx" id="ltx">${(c.lines || []).map((l, i) => `<div class="line" data-i="${i}"><div class="who">${A.escT(A.st(who(l)))}${l.lang === 'ru' ? ' <span class="lru">russo</span>' : ''}</div><div><div class="uk">${l.lang === 'ru' ? A.say(l.uk, 'ru', 'ru') : A.say(l.uk)}</div><div class="it">${A.escT(l.it)}</div></div><button class="chip lti" data-i="${i}">IT</button></div>`).join('')}</div>
    ${c.notes ? `<div class="card rich lnotes"><h3>Come si parla qui</h3>${A.rich(A.st(c.notes), false)}</div>` : ''}
    ${(c.vocab || []).length ? `<h3>Espressioni da tenere</h3><div class="lines">${c.vocab.map(w => `<div class="line" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="uk">${A.say(w.uk)}</div><div class="it">${A.escT(w.it)}</div></div>${A.spk(w.uk)}</div>`).join('')}</div><p class="small muted">Entrano nel ripasso quando concludi la conversazione.</p>` : ''}
    <button class="btn y" id="lgo4" style="margin-top:14px">Ultimo ascolto →</button></section>
  <section class="lph" id="ph4" hidden><h2>4. Ultimo ascolto, senza testo</h2><p class="small muted">Ora a velocità naturale, con il rumore del bar. Poi di' quanto hai capito: serve a te, per decidere se ripeterla più avanti.</p>
    <div class="row"><button class="btn y" id="lfin">${A.SPK} Ascolta a velocità naturale</button></div>
    <div class="row" style="margin-top:14px" id="lself"><span class="small muted">Quanto hai capito senza testo?</span><button class="btn ghost sm" data-u="3">Quasi tutto</button><button class="btn ghost sm" data-u="2">Il senso, non i dettagli</button><button class="btn ghost sm" data-u="1">Poco</button></div>
    <div id="lend"></div></section>`;
  const $ = q => A.$(q, root), $$ = q => A.$$(q, root);
  const top = document.querySelector('.top'); if (top) $('#lctl').style.top = top.offsetHeight + 6 + 'px';
  const mark = () => {
    $$('[data-r]').forEach(b => b.classList.toggle('on', +b.dataset.r === rate));
    $$('[data-n]').forEach(b => b.classList.toggle('on', +b.dataset.n === noise));
    $('#lcnt').textContent = plays ? `Ascolti: ${plays}` : '';
  };
  const lines = () => $$('#ltx .line');
  const hl = i => { lines().forEach(x => x.classList.remove('now')); const el = lines()[i]; if (el && !$('#ph3').hidden) { el.classList.add('now'); el.scrollIntoView({block: 'nearest', behavior: 'smooth'}); } };
  const listen = (o = {}) => { stop(); plays++; mark(); play(c, {rate: o.rate || rate, noise: o.noise != null ? o.noise : noise, onLine: hl, onEnd: () => hl(-1), shadow: o.shadow}); };
  $('#lplay').onclick = () => listen();
  $('#lstop').onclick = stop;
  $$('[data-r]').forEach(b => b.onclick = () => { rate = +b.dataset.r; mark(); });
  $$('[data-n]').forEach(b => b.onclick = () => { noise = +b.dataset.n; mark(); });
  gist.bind(root, res); det.bind(root, res);
  function unlock(n) {
    const el = $('#ph' + n); if (!el.hidden) return;
    el.hidden = false; setTimeout(() => el.scrollIntoView({block: 'start', behavior: 'smooth'}), 250);
  }
  if (!(c.gist || []).length) unlock(2);
  if (!(c.detail || []).length && !(c.gist || []).length) unlock(3);
  $$('#ltx .line').forEach(el => el.onclick = e => {
    if (e.target.closest('.lti')) { el.classList.toggle('showit'); return; }
    if (e.target.closest('.say')) return;
    const i = +el.dataset.i; stop(); play(c, {rate, from: i, only: i, onLine: hl, onEnd: () => hl(-1)});
  });
  $('#lsh').onclick = () => listen({shadow: true, noise: 0});
  $('#lit').onclick = e => { const on = $('#ltx').classList.toggle('allit'); e.target.textContent = on ? 'Nascondi le traduzioni' : 'Mostra tutte le traduzioni'; };
  $('#lgo4').onclick = () => unlock(4);
  $('#lfin').onclick = () => listen({rate: Math.max(rate, c.level === 'A1' ? 1 : 1.15), noise: c.level === 'A1' ? 0.05 : 0.1});
  $$('#lself [data-u]').forEach(b => b.onclick = () => {
    stop();
    $$('#lself [data-u]').forEach(x => x.classList.toggle('on', x === b));
    const u = +b.dataset.u, ok = res.filter(Boolean).length, tot = (c.gist || []).length + (c.detail || []).length;
    s[c.id] = {done: Date.now(), self: u, q: tot ? ok / tot : 1, plays};
    const n = A.addCards((c.vocab || []).map(w => ({uk: w.uk, it: w.it})), 'ls-' + c.id, 10);
    A.save();
    $('#lend').innerHTML = `<p style="margin-top:14px">Domande giuste al primo tentativo: <b>${ok} su ${tot}</b>.${n ? ` ${n} ${n === 1 ? 'espressione aggiunta' : 'espressioni aggiunte'} al ripasso.` : ''} ${u === 1 ? 'Riascoltala tra qualche giorno: la seconda volta si capisce molto di più.' : ''}</p>`;
    opt.onDone && opt.onDone(u);
  });
  mark();
}

/* ---------- pagine ---------- */
function vList() {
  const L = ALL(), s = ST();
  if (!L.length) { A.app.innerHTML = '<h1>Ascolto</h1><p class="muted">Le conversazioni non sono state caricate.</p>'; return; }
  const by = {}; L.forEach(c => (by[c.level] = by[c.level] || []).push(c));
  A.app.innerHTML = `<h1>Ascolto</h1>
  <p class="lead">Conversazioni come quelle che sentirai al bar, in metro e tra amici: battute brevi, intercalari, frasi a metà, velocità naturale. Prima le ascolti senza testo e rispondi, poi leggi, poi riascolti più veloce.</p>
  <div class="tip"><b>Come allenare l'orecchio.</b> Capire il parlato veloce è un'abilità a parte: non basta conoscere le parole, bisogna riconoscerle quando si fondono. Funziona ascoltare <b>prima</b> di leggere, riascoltare la stessa conversazione più volte e aumentare gradualmente velocità e rumore. Le conversazioni compaiono anche nel Percorso, alla fine delle unità giuste.<br><br><b>Limite onesto:</b> qui le voci sono sintetiche. Per le voci vere, una volta arrivato, affianca video di interviste per strada con sottotitoli ucraini (per esempio la serie «Easy Ukrainian») e podcast per chi impara.</div>
  ${Object.keys(LV).filter(k => by[k]).map(k => `<h2>${A.esc(LV[k])}</h2><div class="lines">${by[k].map(c => `<a class="line lrow" href="#ascolto-${A.esc(c.id)}" style="grid-template-columns:minmax(0,1fr) auto;text-decoration:none;color:inherit"><div><b>${A.escT(c.title)}</b><div class="small muted">${A.escT(c.place || '')} · dopo l'unità ${c.after}${c.lines ? ` · ${c.lines.length} battute` : ''}${c.lines && c.lines.some(l => l.lang === 'ru') ? ' · con russo' : ''}</div></div><span class="small">${s[c.id] ? '✓ fatta' : ''}</span></a>`).join('')}</div>`).join('')}`;
}
function vOne(id) {
  const L = ALL(), i = L.findIndex(c => c.id === id), c = L[i];
  if (!c) { location.replace('#ascolto'); return; }
  A.app.innerHTML = `<p class="small muted"><a href="#ascolto">Ascolto</a> › ${A.esc(LV[c.level] || c.level)}</p><h1>${A.escT(c.title)}</h1><p class="small muted">${A.escT(c.place || '')} · dopo l'unità ${c.after}</p><div id="lbox"></div>
  <div class="row" style="margin-top:22px">${i > 0 ? `<a class="btn ghost sm" href="#ascolto-${A.esc(L[i - 1].id)}">← ${A.escT(L[i - 1].title)}</a>` : ''}<span class="sp"></span>${L[i + 1] ? `<a class="btn ghost sm" href="#ascolto-${A.esc(L[i + 1].id)}">${A.escT(L[i + 1].title)} →</a>` : ''}</div>`;
  player(c, A.$('#lbox'));
}
function route(h) {
  let m;
  if (h === 'ascolto') vList();
  else if ((m = h.match(/^ascolto-([\w-]+)$/))) vOne(m[1]);
  else return false;
  return true;
}
function init(api) { A = api; window.addEventListener('hashchange', () => BAR.stop()); }
return {init, route, player, all: ALL, stop};
})();
