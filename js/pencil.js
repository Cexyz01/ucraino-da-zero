/* Scrittura a mano (Apple Pencil, dito o mouse): tavoletta con righe da quaderno
   e riconoscimento delle lettere ucraine, tutto offline.
   Il riconoscimento confronta il tratto con modelli generati dai font del sistema:
   entrambi vengono normalizzati in una griglia 48×48 e ridotti a uno scheletro,
   poi si misura la distanza media tra i punti (chamfer simmetrica). */
window.Pencil = (() => {
'use strict';
const N = 48, MG = 5;
const LOWER = 'абвгґдеєжзиіїйклмнопрстуфхцчшщьюя', UPPER = LOWER.toUpperCase();
const FONTS = {
  print: ['300 100px system-ui, -apple-system, "Helvetica Neue", "Segoe UI", sans-serif', '400 100px Arial, Helvetica, sans-serif', '400 100px Georgia, "Times New Roman", serif'],
  cursive: ['italic 400 100px Georgia, "Times New Roman", serif', 'italic 400 100px "Times New Roman", Times, serif']
};
const MODEL_FONT = {print: '300 {s}px system-ui, -apple-system, "Helvetica Neue", "Segoe UI", sans-serif', cursive: 'italic 400 {s}px Georgia, "Times New Roman", serif'};
const modelFont = (style, size) => MODEL_FONT[style === 'cursive' ? 'cursive' : 'print'].replace('{s}', Math.round(size));

/* ---------- utilità geometriche ---------- */
function thin(g, w, h) { // Zhang-Suen
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? 0 : g[y * w + x];
  let changed = true;
  while (changed) {
    changed = false;
    for (let pass = 0; pass < 2; pass++) {
      const del = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (!g[y * w + x]) continue;
        const p = [at(x, y - 1), at(x + 1, y - 1), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1), at(x - 1, y + 1), at(x - 1, y), at(x - 1, y - 1)];
        const B = p.reduce((a, b) => a + b, 0);
        if (B < 2 || B > 6) continue;
        let A = 0; for (let i = 0; i < 8; i++) if (!p[i] && p[(i + 1) % 8]) A++;
        if (A !== 1) continue;
        if (pass === 0 ? (p[0] * p[2] * p[4] || p[2] * p[4] * p[6]) : (p[0] * p[2] * p[6] || p[0] * p[4] * p[6])) continue;
        del.push(y * w + x);
      }
      if (del.length) { changed = true; del.forEach(i => g[i] = 0); }
    }
  }
  return g;
}
const gridPts = (g, w, h) => { const out = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y * w + x]) out.push(x, y); return out; };
function directed(A, B) { // rms della distanza da ogni punto di A al più vicino di B
  if (!A.length || !B.length) return 99;
  let sum = 0;
  for (let i = 0; i < A.length; i += 2) {
    let m = 1e9; const ax = A[i], ay = A[i + 1];
    for (let j = 0; j < B.length; j += 2) { const dx = ax - B[j], dy = ay - B[j + 1], d = dx * dx + dy * dy; if (d < m) { m = d; if (!m) break; } }
    sum += m;
  }
  return Math.sqrt(sum / (A.length / 2));
}
const dist = (U, T) => (directed(U, T) + directed(T, U)) / 2;

/* ---------- modelli dai font ---------- */
const cache = new Map();
let scratch = null;
function glyphInk(ch, font) { // bbox dell'inchiostro di un carattere disegnato a 100px
  if (!scratch) { scratch = document.createElement('canvas'); scratch.width = scratch.height = 220; }
  const c = scratch.getContext('2d', {willReadFrequently: true});
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 220, 220);
  c.font = font; c.textBaseline = 'alphabetic'; c.fillStyle = '#000'; c.fillText(ch, 50, 150);
  const d = c.getImageData(0, 0, 220, 220).data;
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < 220; y++) for (let x = 0; x < 220; x++) if (d[(y * 220 + x) * 4 + 3] > 110) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return x1 < 0 ? null : {x0, y0, x1, y1, ctx: c};
}
function fit(x0, y0, w, h) {
  const s = Math.max(w, h, 1e-6), sc = (N - 2 * MG) / s;
  return {sc, tx: MG + ((N - 2 * MG) - w * sc) / 2 - x0 * sc, ty: MG + ((N - 2 * MG) - h * sc) / 2 - y0 * sc};
}
function template(ch, font) {
  const key = ch + '|' + font;
  if (cache.has(key)) return cache.get(key);
  const ink = glyphInk(ch, font); let pts = [];
  if (ink) {
    const w = ink.x1 - ink.x0 + 1, h = ink.y1 - ink.y0 + 1, f = fit(ink.x0, ink.y0, w, h);
    const c = document.createElement('canvas'); c.width = c.height = N;
    const x = c.getContext('2d', {willReadFrequently: true});
    x.setTransform(f.sc, 0, 0, f.sc, f.tx, f.ty); x.font = font; x.textBaseline = 'alphabetic'; x.fillStyle = '#000'; x.fillText(ch, 50, 150);
    const d = x.getImageData(0, 0, N, N).data, g = new Uint8Array(N * N);
    for (let i = 0; i < N * N; i++) g[i] = d[i * 4 + 3] > 90 ? 1 : 0;
    pts = gridPts(thin(g, N, N), N, N);
  }
  cache.set(key, pts);
  return pts;
}

/* ---------- tratti dell'utente ---------- */
function bbox(strokes) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const s of strokes) for (const p of s) { if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.y < y0) y0 = p.y; if (p.y > y1) y1 = p.y; }
  return {x0, y0, x1, y1, w: x1 - x0, h: y1 - y0};
}
function userPts(strokes) {
  const b = bbox(strokes), f = fit(b.x0, b.y0, b.w, b.h), g = new Uint8Array(N * N);
  const put = (x, y) => { const X = Math.round(x), Y = Math.round(y); if (X >= 0 && Y >= 0 && X < N && Y < N) g[Y * N + X] = 1; };
  for (const s of strokes) {
    for (let i = 0; i < s.length; i++) {
      const a = s[i], b2 = s[i + 1] || a;
      const ax = a.x * f.sc + f.tx, ay = a.y * f.sc + f.ty, bx = b2.x * f.sc + f.tx, by = b2.y * f.sc + f.ty;
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 2));
      for (let k = 0; k <= n; k++) put(ax + (bx - ax) * k / n, ay + (by - ay) * k / n);
    }
  }
  // un tratto spesso 1px può avere buchi diagonali: lo chiudiamo e lo riassottigliamo
  const g2 = new Uint8Array(g);
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) if (g[y * N + x]) { g2[y * N + x + 1] = 1; g2[(y + 1) * N + x] = 1; }
  return gridPts(thin(g2, N, N), N, N);
}

/* riconoscimento: restituisce le lettere ordinate dalla più simile */
function rank(U, set, style) {
  const fonts = style === 'cursive' ? FONTS.cursive.concat(FONTS.print.slice(0, 1)) : style === 'print' ? FONTS.print : FONTS.print.concat(FONTS.cursive);
  const out = [];
  for (const ch of set) {
    let best = 1e9;
    for (const f of fonts) { const d = dist(U, template(ch, f)); if (d < best) best = d; }
    out.push({ch, d: best});
  }
  return out.sort((a, b) => a.d - b.d);
}
function recognize(strokes, opt = {}) {
  if (!strokes || !strokes.length) return [];
  const set = opt.set || (opt.upper ? UPPER : opt.both ? LOWER + UPPER : LOWER);
  return rank(userPts(strokes), set, opt.style || 'both');
}
/* giudizio: la lettera è accettata se è la prima, o seconda per un soffio (stessa lettera in altro caso inclusa) */
function judge(strokes, target, opt = {}) {
  const r = recognize(strokes, Object.assign({both: true}, opt));
  if (!r.length) return {ok: false, empty: true, guess: '', ranked: r};
  const low = c => c.toLowerCase(), t = low(target);
  const pos = r.findIndex(x => low(x.ch) === t);
  const top = r[0];
  const ok = pos === 0 || (pos > 0 && r[pos].d <= top.d * 1.07 + 0.08);
  return {ok, guess: top.ch, pos, ranked: r, conf: Math.max(0, Math.min(1, 1.6 - r[Math.max(0, pos)].d / 2.2))};
}
/* ricalco: quanto il tratto copre il modello disegnato nella tavoletta.
   (x, y) = punto di base sinistro del testo, padW/padH = misure della tavoletta */
function traceScore(strokes, ch, font, x, y, padW, padH) {
  const k = 0.25, W = Math.ceil(padW * k), H = Math.ceil(padH * k);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d', {willReadFrequently: true});
  ctx.setTransform(k, 0, 0, k, 0, 0); ctx.font = font; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.fillText(ch, x, y);
  const d = ctx.getImageData(0, 0, W, H).data, g = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) g[i] = d[i * 4 + 3] > 90 ? 1 : 0;
  const full = gridPts(g, W, H), skel = gridPts(thin(g.slice(), W, H), W, H);
  const U = [];
  for (const s of strokes) for (let i = 0; i < s.length; i++) {
    const a = s[i], b = s[i + 1] || a, n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) * k));
    for (let j = 0; j <= n; j++) U.push((a.x + (b.x - a.x) * j / n) * k, (a.y + (b.y - a.y) * j / n) * k);
  }
  if (!U.length || !skel.length) return 0;
  const fs = parseFloat((font.match(/(\d+(?:\.\d+)?)px/) || [0, 100])[1]);
  const tol = Math.max(2.5, fs * k * 0.1), t2 = tol * tol;
  const near = (A, B) => { let n = 0; for (let i = 0; i < A.length; i += 2) { for (let j = 0; j < B.length; j += 2) { const dx = A[i] - B[j], dy = A[i + 1] - B[j + 1]; if (dx * dx + dy * dy <= t2) { n++; break; } } } return n / (A.length / 2); };
  return Math.min(near(skel, U), near(U, full));
}

/* ---------- la tavoletta ---------- */
function Pad(host, opt = {}) {
  const o = Object.assign({height: 260, cells: 1, style: 'print', lines: true}, opt);
  host.innerHTML = '';
  const wrap = document.createElement('div'); wrap.className = 'pad';
  const bg = document.createElement('canvas'), fg = document.createElement('canvas');
  bg.className = 'pad-bg'; fg.className = 'pad-fg'; fg.setAttribute('aria-label', 'Area di scrittura: scrivi con la Pencil o con il dito'); fg.setAttribute('role', 'img');
  wrap.append(bg, fg); host.appendChild(wrap);
  const P = {strokes: [], cells: o.cells, style: o.style, models: [], marks: [], onChange: null, onStroke: null};
  let W = 0, H = o.height, dpr = 1, cur = null, penSeen = false, pid = null;
  const bx = () => bg.getContext('2d'), fx = () => fg.getContext('2d');
  const cellW = () => W / P.cells;
  const metrics = () => { const top = H * 0.2, base = H * 0.72; return {top, base, mid: base - (base - top) * 0.62, desc: H * 0.9, size: (base - top) / 0.72}; };
  P.metrics = metrics;
  function size() {
    W = Math.max(120, wrap.clientWidth); dpr = Math.min(3, window.devicePixelRatio || 1);
    for (const c of [bg, fg]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); c.style.width = W + 'px'; c.style.height = H + 'px'; }
    wrap.style.height = H + 'px';
    drawBg(); redraw();
  }
  const probe = document.createElement('i'); probe.style.display = 'none'; wrap.appendChild(probe);
  function cs(name, fb) { // risolve var() e light-dark() in un colore che il canvas capisce
    probe.style.color = fb; probe.style.color = `var(${name})`;
    return getComputedStyle(probe).color || fb;
  }
  function drawBg() {
    const c = bx(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const m = metrics(), line = cs('--pad-line', '#c9d6ea'), red = cs('--pad-margin', '#f2a3ad');
    if (o.lines) {
      c.lineWidth = 1; c.strokeStyle = line;
      for (const y of [m.top, m.base]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
      c.setLineDash([6, 6]); c.beginPath(); c.moveTo(0, m.mid); c.lineTo(W, m.mid); c.stroke();
      c.globalAlpha = .5; c.beginPath(); c.moveTo(0, m.desc); c.lineTo(W, m.desc); c.stroke(); c.globalAlpha = 1; c.setLineDash([]);
    }
    if (P.cells > 1) { c.strokeStyle = red; c.lineWidth = 1; for (let i = 1; i < P.cells; i++) { const x = Math.round(i * cellW()) + .5; c.beginPath(); c.moveTo(x, 8); c.lineTo(x, H - 8); c.stroke(); } }
    for (const md of P.models) drawModel(c, md);
    for (const mk of P.marks) drawMark(c, mk);
  }
  function drawModel(c, md) {
    const m = metrics(), cw = cellW(), font = modelFont(md.style || P.style, m.size * (md.scale || 1));
    c.save(); c.font = font; c.textBaseline = 'alphabetic'; c.textAlign = 'center';
    c.fillStyle = md.color || cs('--pad-model', 'rgba(0,87,183,.16)');
    if (md.fitTo) { // modello sovrapposto al riquadro del tratto dell'utente
      const ink = glyphInk(md.ch, font.replace(/\d+px/, '100px'));
      if (ink) {
        const b = md.fitTo, gw = ink.x1 - ink.x0 + 1, gh = ink.y1 - ink.y0 + 1, sc = Math.min(b.w > 4 ? b.w / gw : 9, b.h > 4 ? b.h / gh : 9);
        c.setTransform(dpr * sc, 0, 0, dpr * sc, dpr * (b.x0 + b.w / 2 - (ink.x0 + gw / 2) * sc), dpr * (b.y0 + b.h / 2 - (ink.y0 + gh / 2) * sc));
        c.font = font.replace(/\d+px/, '100px'); c.textAlign = 'left'; c.fillText(md.ch, 50, 150);
      }
    } else c.fillText(md.ch, md.cell * cw + cw / 2 + (md.dx || 0), m.base);
    c.restore();
  }
  function drawMark(c, mk) {
    const cw = cellW(); c.save();
    c.fillStyle = mk.ok ? cs('--ok', '#18794e') : cs('--bad', '#c8102e');
    c.globalAlpha = .1; c.fillRect(mk.cell * cw + 2, 4, cw - 4, H - 8); c.globalAlpha = 1;
    if (mk.label) { c.font = '600 24px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText('→ ' + mk.label, mk.cell * cw + cw / 2, 30); }
    c.restore();
  }
  function seg(c, a, b) {
    const pr = b.p || .5;
    c.lineWidth = (b.t === 'pen' ? 1.4 + pr * 4.2 : 4.2) * (o.ink || 1);
    c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
  }
  function redraw() {
    const c = fx(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    c.lineCap = c.lineJoin = 'round'; c.strokeStyle = cs('--pad-ink', '#151922');
    for (const s of P.strokes) { if (s.length === 1) { c.beginPath(); c.arc(s[0].x, s[0].y, 2.6, 0, 7); c.fillStyle = c.strokeStyle; c.fill(); } for (let i = 1; i < s.length; i++) seg(c, s[i - 1], s[i]); }
  }
  const pos = e => { const r = fg.getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top, p: e.pressure || .5, t: e.pointerType}; };
  fg.addEventListener('pointerdown', e => {
    if (e.pointerType === 'pen') penSeen = true;
    if (e.pointerType === 'touch' && penSeen) return; // il palmo appoggiato sullo schermo non scrive
    if (cur) return;
    e.preventDefault(); pid = e.pointerId; try { fg.setPointerCapture(pid); } catch (er) {}
    cur = [pos(e)]; P.strokes.push(cur); redraw();
  });
  fg.addEventListener('pointermove', e => {
    if (!cur || e.pointerId !== pid) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    const c = fx(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = cs('--pad-ink', '#151922');
    for (const ev of (evs.length ? evs : [e])) { const p = pos(ev), l = cur[cur.length - 1]; if (Math.hypot(p.x - l.x, p.y - l.y) < 0.8) continue; cur.push(p); seg(c, l, p); }
  });
  const end = e => {
    if (!cur || e.pointerId !== pid) return;
    const s = cur; cur = null; pid = null;
    if (s.length === 1) redraw();
    P.onStroke && P.onStroke(s); P.onChange && P.onChange();
  };
  fg.addEventListener('pointerup', end); fg.addEventListener('pointercancel', end); fg.addEventListener('lostpointercapture', end);
  ['touchstart', 'touchmove', 'gesturestart'].forEach(t => fg.addEventListener(t, e => e.preventDefault(), {passive: false}));
  const ro = new ResizeObserver(() => { if (Math.abs(wrap.clientWidth - W) > 1) size(); }); ro.observe(wrap);
  P.clear = () => { P.strokes = []; P.marks = []; P.models = P.models.filter(m => m.keep); drawBg(); redraw(); P.onChange && P.onChange(); };
  P.clearCell = i => { P.strokes = P.strokes.filter(s => cellOf(s) !== i); P.marks = P.marks.filter(m => m.cell !== i); drawBg(); redraw(); P.onChange && P.onChange(); };
  P.undo = () => { P.strokes.pop(); P.marks = []; P.models = P.models.filter(m => m.keep); drawBg(); redraw(); P.onChange && P.onChange(); };
  P.setModels = list => { P.models = list || []; drawBg(); };
  P.addModel = md => { P.models.push(md); drawBg(); };
  P.setMarks = list => { P.marks = list || []; drawBg(); };
  P.setCells = n => { P.cells = n; drawBg(); };
  P.empty = () => !P.strokes.length;
  const cellOf = s => { const b = bbox([s]); return Math.max(0, Math.min(P.cells - 1, Math.floor((b.x0 + b.w / 2) / cellW()))); };
  P.byCell = () => { const out = Array.from({length: P.cells}, () => []); for (const s of P.strokes) out[cellOf(s)].push(s); return out; };
  P.bbox = strokes => bbox(strokes || P.strokes);
  P.modelPos = (cell = 0, style) => { const m = metrics(), cw = cellW(), font = modelFont(style || P.style, m.size); return {font, x: cell * cw + cw / 2, y: m.base}; };
  P.trace = (ch, cell = 0, style) => {
    // il modello è centrato: ricaviamo la x di partenza come fa fillText con textAlign center
    const p = P.modelPos(cell, style), c = bx(); c.save(); c.font = p.font; const w = c.measureText(ch).width; c.restore();
    return traceScore(P.byCell()[cell], ch, p.font, p.x - w / 2, p.y, W, H);
  };
  P.destroy = () => ro.disconnect();
  P.el = wrap;
  requestAnimationFrame(size); size();
  return P;
}

return {Pad, recognize, judge, LOWER, UPPER, modelFont, _template: template, _dist: dist, _userPts: userPts};
})();
