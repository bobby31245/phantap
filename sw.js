// Eerst het net, zodat een nieuwe versie meteen zichtbaar is. Zonder internet de laatst bewaarde.
const CACHE = 'phantap-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        const copy = r.clone();
        if (r.ok) e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
