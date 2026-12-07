const CACHE = 'metadatos-v2';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const guardada = await cache.match(e.request);
      if (guardada) return guardada;
      try {
        const respuesta = await fetch(e.request);
        cache.put(e.request, respuesta.clone());
        return respuesta;
      } catch (err) {
        return guardada || Response.error();
      }
    })
  );
});
