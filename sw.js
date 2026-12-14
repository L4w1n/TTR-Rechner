// Version erhöhen, wenn du Dateien änderst -> Handys holen sich dann die neue Fassung
const CACHE = 'ttr-v3';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

// Katzenbilder: cats/gut1.gif ... cats/schlecht10.webp – vorhandene werden für offline gespeichert
const CATS = [];
for (const m of ['gut', 'schlecht']) for (let n = 1; n <= 10; n++)
  for (const x of ['gif', 'webp', 'png', 'jpg']) CATS.push(`cats/${m}${n}.${x}`);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES);
    await Promise.all(CATS.map(f => c.add(f).catch(() => {})));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Erst Netz (damit Updates ankommen), sonst Offline-Kopie
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
