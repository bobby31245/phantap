// Eerst het net, zodat een nieuwe versie meteen zichtbaar is. Zonder internet de laatst bewaarde.
const CACHE = 'phantap-test-1';
// De testpagina ligt in een map onder deze pagina en heeft een eigen werker en een eigen bewaarplek.
const TEST = new URL('test/', self.registration.scope).href;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.startsWith(TEST)) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        const copy = r.clone();
        if (r.ok) e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
        return r;
      })
      .catch(() => caches.open(CACHE).then(c => c.match(e.request)))
  );
});
