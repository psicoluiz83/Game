// Gerado por tools/build.mjs: guarda o jogo no aparelho para abrir sem internet.
const V = 'guardioes-82f837eefb', A = ["./","index.html","css/style.css","js/core.js","js/data.js","js/falas.js","js/art.js","dist/jogo.js","fonts/grandstander.woff2","manifest.webmanifest","icons/icone-192.png","icons/icone-512.png","icons/mascara-192.png","icons/mascara-512.png","icons/apple-180.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('guardioes-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && e.request.url.startsWith(self.registration.scope)) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
