// Gera dist/jogo.js (app instalável) e dist/guardioes-de-laguna.html (arquivo único, abre com dois cliques).
import { build } from 'esbuild';
import { readFileSync as le, writeFileSync as grava, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
mkdirSync('dist', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['chrome99', 'safari16', 'firefox112'], outfile: 'dist/jogo.js', legalComments: 'eof' });
const t = f => le(f, 'utf8'), js = f => t(f).replace(/<\/script/gi, '<\\/script'), b64 = f => le(f).toString('base64');
const VOZES = ['brian', 'thalita', 'dora'];
let h = t('index.html').replace(/<link rel="manifest".*\n/, '').replace('<script src="js/data.js">', VOZES.map(v => `<script src="js/voz-${v}.js"></script>\n`).join('') + '<script src="js/data.js">').replace('href="icons/farol-192.png"', `href="data:image/png;base64,${b64('icons/farol-192.png')}"`).replace('href="icons/farol-apple-180.png"', `href="data:image/png;base64,${b64('icons/farol-apple-180.png')}"`)
  .replace('<link rel="stylesheet" href="css/style.css">', () => `<style>${t('css/style.css').replace('../fonts/grandstander.woff2', `data:font/woff2;base64,${b64('fonts/grandstander.woff2')}`)}</style>`)
  .replace('<script>window.PWA = true;</script>\n', '').replace(/<script(?: async)? src="([^"]+)"><\/script>/g, (_, f) => `<script>${js(f)}</script>`);
grava('dist/guardioes-de-laguna.html', h);
// a versão do cache muda sozinha quando algum arquivo muda
const arq = ['index.html', 'css/style.css', 'js/core.js', 'js/data.js', 'js/art.js', 'dist/jogo.js', 'fonts/grandstander.woff2', 'manifest.webmanifest', 'icons/farol-192.png', 'icons/farol-512.png', 'icons/farol-mascara-192.png', 'icons/farol-mascara-512.png', 'icons/farol-apple-180.png'], vz = VOZES.map(n => `js/voz-${n}.js`), v = createHash('md5'); [...arq, ...vz].forEach(f => v.update(le(f)));
grava('sw.js', `// Gerado por tools/build.mjs: guarda o jogo no aparelho para abrir sem internet.
const V = 'guardioes-${v.digest('hex').slice(0, 10)}', A = ${JSON.stringify(['./', ...arq])}, X = ${JSON.stringify(vz)};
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
`);
console.log('pronto:', (le('dist/jogo.js').length / 1024).toFixed(0) + ' KB,', 'arquivo único', (h.length / 1024).toFixed(0) + ' KB');
