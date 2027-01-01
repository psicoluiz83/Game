// Gera dist/jogo.js (app instalável) e dist/guardioes-de-laguna.html (arquivo único, abre com dois cliques).
import { build } from 'esbuild';
import { readFileSync as le, writeFileSync as grava, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
mkdirSync('dist', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['chrome99', 'safari16', 'firefox112'], outfile: 'dist/jogo.js', legalComments: 'eof' });
const t = f => le(f, 'utf8'), js = f => t(f).replace(/<\/script/gi, '<\\/script'), b64 = f => le(f).toString('base64');
let h = t('index.html').replace(/<link rel="manifest".*\n/, '').replace('href="icons/icone-192.png"', `href="data:image/png;base64,${b64('icons/icone-192.png')}"`).replace('href="icons/apple-180.png"', `href="data:image/png;base64,${b64('icons/apple-180.png')}"`)
  .replace('<link rel="stylesheet" href="css/style.css">', () => `<style>${t('css/style.css').replace('../fonts/grandstander.woff2', `data:font/woff2;base64,${b64('fonts/grandstander.woff2')}`)}</style>`)
  .replace('<script>window.PWA = true;</script>\n', '').replace(/<script(?: async)? src="([^"]+)"><\/script>/g, (_, f) => `<script>${js(f)}</script>`);
grava('dist/guardioes-de-laguna.html', h);
// a versão do cache muda sozinha quando algum arquivo muda
const arq = ['index.html', 'css/style.css', 'js/core.js', 'js/data.js', 'js/falas.js', 'js/art.js', 'dist/jogo.js', 'fonts/grandstander.woff2', 'manifest.webmanifest', 'icons/icone-192.png', 'icons/icone-512.png', 'icons/mascara-192.png', 'icons/mascara-512.png', 'icons/apple-180.png'], v = createHash('md5'); arq.forEach(f => v.update(le(f)));
grava('sw.js', `// Gerado por tools/build.mjs: guarda o jogo no aparelho para abrir sem internet.
const V = 'guardioes-${v.digest('hex').slice(0, 10)}', A = ${JSON.stringify(['./', ...arq])};
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('guardioes-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && e.request.url.startsWith(self.registration.scope)) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
`);
console.log('pronto:', (le('dist/jogo.js').length / 1024).toFixed(0) + ' KB,', 'arquivo único', (h.length / 1024).toFixed(0) + ' KB');
