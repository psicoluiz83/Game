// Gera os ícones do app: fotografa os heróis e o boto em 3D dentro do próprio jogo e monta a cena.
// Uso: npm run build && node tools/icones.cjs && npm run build
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const fs = require('fs'), { spawn } = require('child_process'), PORTA = 8900 + Math.floor(Math.random() * 90);
(async () => {
  const srv = spawn(process.execPath, ['tools/serve.mjs', PORTA]); await new Promise(r => srv.stdout.once('data', r));
  const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const p = await b.newPage({ viewport: { width: 1200, height: 1200 } }); p.on('pageerror', e => console.log('ERRO', e.message));
    await p.addInitScript(() => localStorage.setItem('guardioes-laguna-v1', JSON.stringify({ opt: { qual: 'media' }, intro: true })));
    await p.goto(`http://localhost:${PORTA}/`); await p.waitForFunction(() => !document.querySelector('#carga'), null, { timeout: 60000 });
    const saida = await p.evaluate(async () => {
      const m = JOGO.motor, r = m.r, cena = m.cena, cam = m.cam; r.setAnimationLoop(null); cena.fog = null; cena.background = null; cena.environmentIntensity = .5; m.sol.castShadow = false; r.setClearColor(0, 0); r.toneMappingExposure = 1.02;
      const boto = JOGO.fase.botos[0].clone(true); cena.add(boto); const luz = (c, i, x, y, z) => { const l = new m.sol.constructor(c, i); l.position.set(x, y, z); cena.add(l); }; m.sol.intensity = 0; luz('#ffe2c0', 2.1, -3, 4, 6); luz('#ffb066', 3.2, 4, 3, -4); luz('#8fc4ff', 1.6, -5, 2, -3);
      const foto = async (o, pos, alvo, fov) => { cena.children.forEach(x => { x.visible = x === o || !!x.isLight; }); o.visible = true; cam.fov = fov; cam.position.set(...pos); cam.lookAt(...alvo); cam.updateProjectionMatrix(); r.setRenderTarget(null); r.clear(); r.render(cena, cam); const i = new Image(); i.src = r.domElement.toDataURL(); await i.decode(); return i; };
      const fotos = []; for (const i of [0, 1]) { const h = JOGO.herois[i], q = i ? -1 : 1; h.chapeu('nenhum'); h.t = 1; for (let n = 0; n < 60; n++) h.anima({ x: 0, y: 0, vx: 0, vy: 0, chao: true, dir: 1, olhar: q * .3 }, .01); h.g.position.set(0, 0, 0); h.cab.rotation.z = -q * .1; h.cab.rotation.x = -.04; const s = h.alt; fotos.push(await foto(h.g, [0, 1.02 * s, 6 * s], [0, .9 * s, 0], 15)); }
      boto.position.set(0, 0, 0); boto.scale.setScalar(1); boto.rotation.set(0, 0, 0); boto.updateMatrixWorld(true); boto.rotation.y = -.35; fotos.push(await foto(boto, [0, 0, 12], [0, 0, 0], 22));
      const novo = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
      const corta = im => { const [c, g] = novo(im.width, im.height); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let a = c.width, e = 0, t = c.height, f = 0; for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 20) { a = Math.min(a, x); e = Math.max(e, x); t = Math.min(t, y); f = Math.max(f, y); } const [s, k] = novo(e - a, f - t); k.drawImage(c, a, t, e - a, f - t, 0, 0, e - a, f - t); return s; };
      const P = fotos.map(corta), T = 1024;
      const fundo = g => {
        let q = g.createLinearGradient(0, 0, 0, T * .78); q.addColorStop(0, '#0f4f9e'); q.addColorStop(.38, '#3f8fd0'); q.addColorStop(.72, '#ffc27a'); q.addColorStop(1, '#ff8f5a'); g.fillStyle = q; g.fillRect(0, 0, T, T);
        g.save(); g.translate(512, 560); g.fillStyle = 'rgba(255,240,190,.17)'; for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); g.beginPath(); g.moveTo(0, 0); g.lineTo(-105, -1000); g.lineTo(105, -1000); g.fill(); } g.restore();
        q = g.createRadialGradient(512, 540, 200, 512, 540, 560); q.addColorStop(0, 'rgba(255,236,160,.95)'); q.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = q; g.fillRect(0, 0, T, T); g.fillStyle = '#ffe07a'; g.beginPath(); g.arc(512, 530, 335, 0, 7); g.fill(); g.fillStyle = '#fff0ae'; g.beginPath(); g.arc(512, 530, 290, 0, 7); g.fill();
      };
      const onda = (g, y, a, fase, cor) => { g.fillStyle = cor; g.beginPath(); g.moveTo(0, T); g.lineTo(0, y); for (let x = 0; x <= T; x += 8) g.lineTo(x, y + Math.sin(x / T * Math.PI * 4 + fase) * a); g.lineTo(T, T); g.fill(); };
      // figurinha: o recorte ganha um contorno claro e uma sombra, como no álbum do jogo
      const figura = (im, w, giro, borda) => { const e = w / im.width, h = im.height * e, f = borda * 3, [c, g] = novo(w + f * 2, h + f * 2), [s, k] = novo(c.width, c.height); g.drawImage(im, f, f, w, h); for (let a = 0; a < 48; a++) k.drawImage(c, Math.cos(a / 24 * Math.PI) * borda, Math.sin(a / 24 * Math.PI) * borda); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#fffaf0'; k.fillRect(0, 0, s.width, s.height); k.globalCompositeOperation = 'source-over'; k.drawImage(c, 0, 0); return s; };
      const poe = (g, s, x, y, giro = 0) => { g.save(); g.translate(x, y); g.rotate(giro); g.shadowColor = 'rgba(20,30,70,.38)'; g.shadowBlur = 34; g.shadowOffsetY = 14; g.drawImage(s, -s.width / 2, -s.height / 2); g.restore(); };
      const cenaToda = (g, z) => { fundo(g); g.save(); g.translate(512, z < .9 ? 536 : 512); g.scale(z, z); g.translate(-512, -512); onda2(g, 0); poe(g, figura(P[2], 520, 0, 12), 545, 165, -.3); const B = figura(P[0], 500, 0, 15), J = figura(P[1], 455, 0, 15); poe(g, B, 300, 235 + B.height / 2, -.05); poe(g, J, 722, 345 + J.height / 2, .05); onda2(g, 1); g.restore(); };
      const onda2 = (g, frente) => { g.save(); g.translate(-512, 0); g.scale(2, 1); if (!frente) onda(g, 735, 9, 0, '#2a9fb0'); else { onda(g, 905, 14, 1, '#1b8aa3'); onda(g, 950, 13, 2.6, '#0f6f8f'); g.fillStyle = '#0f6f8f'; g.fillRect(0, 1000, T, 400); } g.restore(); };
      const sai = (n, forma, z) => { const [c, g] = novo(T); if (forma) { g.beginPath(); g.roundRect(0, 0, T, T, 220); g.clip(); } cenaToda(g, z); let a = c, w = T; while (w / 2 >= n) { const [d, k] = novo(w / 2); k.imageSmoothingQuality = 'high'; k.drawImage(a, 0, 0, w / 2, w / 2); a = d; w /= 2; } const [f, k] = novo(n); k.imageSmoothingQuality = 'high'; k.drawImage(a, 0, 0, n, n); return f.toDataURL('image/png').split(',')[1]; };
      return { 'icone-192': sai(192, 1, 1), 'icone-512': sai(512, 1, 1), 'mascara-192': sai(192, 0, .84), 'mascara-512': sai(512, 0, .84), 'apple-180': sai(180, 0, .95) };
    });
    for (const n in saida) fs.writeFileSync(`icons/${n}.png`, Buffer.from(saida[n], 'base64')); console.log('ícones:', Object.keys(saida).join(', '));
  } finally { await b.close(); srv.kill(); }
})();
