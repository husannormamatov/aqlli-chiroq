// Ilovaning fayllarini telefonda saqlab qo'yadi: internet sekin bo'lsa ham tez ochiladi.
// Ilovani yangilaganingizda VERSIYA raqamini oshiring.
const VERSIYA = 'aqlli-chiroq-v1';
const FAYLLAR = ['./', 'index.html', 'manifest.json', 'icon.svg', 'https://unpkg.com/mqtt@5/dist/mqtt.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIYA).then(c => c.addAll(FAYLLAR)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSIYA).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
// Avval internetdan, bo'lmasa saqlanganidan
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const nusxa = r.clone();
    caches.open(VERSIYA).then(c => c.put(e.request, nusxa)).catch(() => {});
    return r;
  }).catch(() => caches.match(e.request)));
});
