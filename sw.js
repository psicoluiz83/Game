// Gerado por tools/build.mjs: guarda o jogo no aparelho para abrir sem internet.
const V = 'guardioes-cd7f668d31', A = ["./","index.html","css/style.css","js/core.js","js/data.js","js/art.js","dist/jogo.js","fonts/grandstander.woff2","manifest.webmanifest","icons/farol-192.png","icons/farol-512.png","icons/farol-mascara-192.png","icons/farol-mascara-512.png","icons/farol-apple-180.png"], X = ["js/voz-brian.js","js/voz-thalita.js","js/voz-dora.js"];
self.addEventListener('install', e => e.waitUntil((async () => { // as vozes não impedem a instalação: entram a principal e as que já estavam guardadas
  const novo = u => new Request(u, { cache: 'reload' }), c = await caches.open(V); await c.addAll(A.map(novo));
  for (const x of X) if (x === X[0] || await caches.match(x)) await c.add(novo(x)).catch(() => {});
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('guardioes-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(V).catch(() => null), nav = e.request.mode === 'navigate', r = c && (await c.match(e.request, { ignoreSearch: true }) || nav && await c.match('./')); if (r) return r;
    const n = await fetch(e.request); if (c && n.ok && X.some(x => e.request.url.endsWith(x))) c.put(e.request, n.clone()).catch(() => {}); return n;
  })());
});
