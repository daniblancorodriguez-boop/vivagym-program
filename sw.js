// Primero la red (siempre la última versión); sin cobertura, la copia guardada.
const CACHE = 'vivagym-v4';
const FILES = ['./', 'chart.umd.js', 'manifest.webmanifest', 'logo-192.png', 'logo-96.webp', 'fonts/barlow-500.woff2', 'fonts/barlow-600.woff2', 'fonts/barlow-700.woff2', 'fonts/barlow-condensed-700.woff2', 'fotos/final.webp', 'fotos/fuerza.webp', 'fotos/hyrox.webp', 'fotos/power.webp', 'fotos/resistencia.webp', 'fotos/vacio.webp', 'texturas/canto-cyan.webp', 'texturas/canto-lime.webp', 'texturas/canto-orange.webp', 'texturas/canto-purple.webp', 'texturas/disco-cyan.webp', 'texturas/disco-lime.webp', 'texturas/disco-orange.webp', 'texturas/disco-purple.webp', 'texturas/eje.webp', 'texturas/manga.webp', 'texturas/tope.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vivagym-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
