/* Service worker: salva tutta l'app sul dispositivo, così funziona in modalità aereo.
   Cambia VERSION a ogni aggiornamento dei file. */
const VERSION = 'ucraino-68c66227a6';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/style.css',
  './js/alphabet.js',
  './js/units-1.js',
  './js/units-2.js',
  './js/units-3.js',
  './content/units-25-28.js',
  './content/units-29-32.js',
  './content/units-33-36.js',
  './content/units-37-40.js',
  './js/reference.js',
  './content/phrasebook.js',
  './content/frequent.js',
  './content/verbs.js',
  './content/russian.js',
  './js/stories-1.js',
  './js/stories-2.js',
  './js/examples.js',
  './js/vocab-plus.js',
  './content/freq-words.js',
  './js/pencil.js',
  './js/extra.js',
  './content/listening-1.js',
  './content/listening-2.js',
  './content/listening-3.js',
  './content/kyiv.js',
  './content/scenes-1.js',
  './content/scenes-2.js',
  './content/scenes-3.js',
  './content/scenes-4.js',
  './content/scenes-5.js',
  './js/scenes.js',
  './js/listen.js',
  './js/path.js',
  './js/consult.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// prima la copia salvata (funziona offline); in background prova ad aggiornarla se c'è rete
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(req, {ignoreSearch: true});
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || c.match('./index.html');
  }));
});
