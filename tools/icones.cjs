// Gera os ícones do app a partir do desenho abaixo: o Farol de Santa Marta aceso e o boto saltando.
// Uso: node tools/icones.cjs && npm run build
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const onda = (y, a, cor) => `<path fill="${cor}" d="M-300 ${y}${' q64 -' + a + ' 128 0 t128 0'.repeat(1)}${' t128 0'.repeat(12)}V1500H-300z"/>`;
const cena = `<defs><linearGradient id="c" x2="0" y2="1"><stop stop-color="#0f3a86"/><stop offset=".42" stop-color="#e0607f"/><stop offset=".68" stop-color="#ffb35c"/></linearGradient><linearGradient id="l"><stop stop-color="#fff2b8" stop-opacity=".15"/><stop offset=".5" stop-color="#fff2b8"/><stop offset="1" stop-color="#fff2b8" stop-opacity=".15"/></linearGradient></defs>
<path fill="url(#c)" d="M-300-300h1624v1700H-300z"/><path fill="url(#l)" d="M512 262 1400 40v470zM512 262-376 40v470z"/><circle cx="512" cy="610" r="285" fill="#ffe07a"/>
<g stroke="#0d2b4e" stroke-width="22" stroke-linejoin="round"><path fill="#fffaf0" d="M388 860 432 350h160l44 510z"/><path fill="#ffe89a" d="M448 210h128v120H448z"/><path fill="#fffaf0" d="M392 322h240v46H392z"/><path fill="#e8452c" d="M424 212a88 92 0 0 1 176 0z"/></g>
<path fill="#e4d3c4" d="M522 379h62l40 470H522z"/><path fill="#1463a5" d="M478 440h48v74h-48zM474 575h52v80h-52z"/>
${onda(800, 46, '#1f9ab0')}
<g transform="translate(560 745) rotate(-14)"><path fill="#3d6fa8" stroke="#0d2b4e" stroke-width="22" stroke-linejoin="round" d="M-330 190C-300 20-150-120 50-120c40-70 90-95 135-92-22 38-30 72-26 108 62 22 112 56 146 98 40 2 78 14 92 34 8 18-20 32-62 30-30 34-82 44-132 34-20 46-62 76-112 80 12-34 14-62 6-92C10 76-110 110-190 200c6 50-18 96-62 124-8-40-30-66-66-78-44 14-90 6-120-26 30-28 68-38 108-30z"/><path fill="#e9f4fa" d="M318 62c-40 22-86 22-126 10C80 50-50 70-150 150c110-60 220-66 330-44 50 8 104-6 138-44z"/><circle cx="222" cy="-8" r="17" fill="#0d2b4e"/><circle cx="228" cy="-14" r="6" fill="#fff"/></g>
${onda(905, 44, '#0f6f92')}`;
(async () => {
  const b = await pw.chromium.launch();
  try {
    for (const [n, t, z, r] of [['farol-192', 192, 1, .22], ['farol-512', 512, 1, .22], ['farol-mascara-192', 192, .78, 0], ['farol-mascara-512', 512, .78, 0], ['farol-apple-180', 180, .94, 0]]) {
      const p = await b.newPage({ viewport: { width: t, height: t } }); await p.setContent(`<style>*{margin:0}svg{display:block;border-radius:${r * 100}%}</style><svg width="${t}" height="${t}" viewBox="0 0 1024 1024"><g transform="translate(512 512) scale(${z}) translate(-512 -512)">${cena}</g></svg>`);
      await p.screenshot({ path: `icons/${n}.png`, omitBackground: true }); await p.close();
    }
  } finally { await b.close(); }
})();
