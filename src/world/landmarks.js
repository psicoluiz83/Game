/* Pontos turísticos do Centro Histórico em 3D, a partir dos desenhos de js/art.js.
   Fachada em z = 0, olhando para a câmera. Cada um informa a largura que ocupa. */
import * as THREE from 'three';

export const CORES = [['#f6c95c', '#2c6e9e'], ['#e88468', '#2f7a53'], ['#86c2dd', '#8c3b2b'], ['#f3ecdc', '#1463a5'], ['#e9a6a0', '#35506e'], ['#a9cf9f', '#7b4b2c'], ['#f0b27a', '#2f6f4f'], ['#c5b4dc', '#5b3f78']];
export function casa(k, w, h, d, [cor, jan], o = {}) {
  k.cx(0, 0, -d / 2, w, h, d, 'reboco', cor); k.cx(0, 0, -d / 2 + .04, w + .06, .55, d, 'cantaria', '#cfc6b8');
  for (const q of [-1, 1]) k.cx(q * (w / 2 - .14), 0, -d / 2 + .06, .32, h, d, 'liso', '#fffaf0');
  k.cx(0, h - .28, -d / 2 + .1, w + .14, .3, d + .1, 'liso', '#fffaf0'); k.telhado(w, 1.35, d, 0, h, 0);
  const n = Math.max(2, Math.round(w / 1.95)), dois = h > 5;
  if (dois) k.cx(0, 3.15, .03, w, .16, .1, 'liso', '#fffaf0');
  for (let i = 0; i < n; i++) { const x = -w / 2 + w * (i + .5) / n; i === (n >> 1) && !o.semPorta ? k.porta(x, 0, 0, jan) : k.janela(x, 1.05, 0, jan); if (dois && !o.semAlto) k.janela(x, 3.75, 0, jan); }
}
export function lampiao(k, x, y, z) {
  k.cil(x, y, z, .12, .2, .4, 'ferro', '#9aa', 8); k.cil(x, y + .4, z, .05, .07, 2.7, 'ferro', '#9aa', 8); k.cil(x, y + 3.1, z, .17, .1, .42, 'luz', '#fff', 6); k.cil(x, y + 3.52, z, .03, .24, .22, 'ferro', '#9aa', 6); k.barra(x - .3, y + 2.95, z, x + .3, y + 2.95, z, .025, 'ferro', '#9aa');
}
export function palmeira(k, x, y, z, s, r) {
  let px = x, py = y; for (let i = 0; i < 7; i++) { const nx = x + Math.sin(i * .25 + r()) * .1 * i * s, ny = y + (i + 1) * .68 * s; k.barra(px, py, z, nx, ny + .04, z, (.17 - i * .012) * s, 'madeira', i % 2 ? '#c9b090' : '#b59c7c'); px = nx; py = ny; }
  for (let i = 0; i < 11; i++) k.inst('fronde', i % 2 ? '#6fa04a' : '#86b455', px, py, z, { s: s * (.9 + r() * .25), ry: i * TAU / 11 + r() * .3, rz: (i % 3) * .2 - .05 });
}
export function arvore(k, x, y, z, s, r, cores) {
  k.barra(x, y, z, x + .1, y + 2.2 * s, z, .17 * s, 'madeira', '#a08668'); k.barra(x, y + 1.6 * s, z, x + .8 * s, y + 2.7 * s, z, .08 * s, 'madeira', '#a08668');
  for (const [a, b, d, q] of [[0, 3.1, 0, 1.15], [-.95, 2.75, .2, .85], [.95, 2.8, -.1, .9], [.25, 2.6, .7, .8], [0, 3.8, -.2, .75]]) k.inst('copa', cores[Math.floor(r() * cores.length)], x + a * s, y + b * s, z + d * s, { s: q * s, ry: r() * 6 });
}
const bronze = '#7fa58a';
function gradil(k, x, y, z, w) { k.barra(x - w / 2, y + .86, z, x + w / 2, y + .86, z, .035, 'ferro', '#889'); for (let i = 0; i <= w / .2; i++) k.inst('baluste', '#889', x - w / 2 + i * .2, y, z); }
export { gradil };

export const PONTOS = {
  casario: [0, () => {}],
  museu: [14, k => {
    const A = '#e2ad3e', J = '#2f6f4f'; k.cx(0, 0, -4, 12, 6.9, 8, 'reboco', '#fdf8ea'); k.cx(0, 0, -3.95, 12.1, .6, 8, 'cantaria', '#cfc6b8'); k.cx(0, 3.35, -3.94, 12.05, .2, 8, 'liso', A);
    for (const q of [-5.85, -1.95, 1.95, 5.85]) k.cx(q, 0, .03, .32, 6.9, .14, 'liso', A); k.cx(0, 6.6, -3.9, 12.3, .34, 8.1, 'liso', A); k.telhado(12, 1.9, 8, 0, 6.9, 0);
    for (let i = 0; i < 5; i++) { const x = -4.7 + i * 2.35; k.porta(x, 3.55, .02, J, A, .95); k.cx(x, 3.45, .35, 1.5, .1, .7, 'cantaria', '#ddd'); gradil(k, x, 3.52, .66, 1.4); i % 2 ? k.porta(x, 0, .02, J, A) : k.janela(x, 1.1, .02, J, A); }
    for (let i = 0; i < 9; i++) k.cx(7.5 - i * .22, 0, -1 - i * 0, .24, .38 * (i + 1), 1.5, 'cantaria', '#d8cfbd'); // escadaria externa
    k.cil(0, 8.2, -.6, .04, .05, 2.2, 'madeira', '#fff', 6); k.cx(.62, 9.9, -.6, 1.2, .25, .03, 'tecido', '#2d9a4b'); k.cx(.62, 9.65, -.6, 1.2, .25, .03, 'tecido', '#fff'); k.cx(.62, 9.4, -.6, 1.2, .25, .03, 'tecido', '#ffd23e');
    k.placa('MUSEU ANITA GARIBALDI', 4.6, .52, 0, 3.03, .16, '#fff6dd', '#6b4b1e');
  }],
  anita: [6, k => {
    k.cx(0, 0, 0, 3.4, .3, 3, 'cantaria', '#ddd'); k.cx(0, .3, 0, 2.6, .28, 2.2, 'cantaria', '#eee'); k.cx(0, .58, 0, 1.6, 2, 1.3, 'cantaria', '#f2ebdf'); k.cx(0, 2.5, 0, 1.9, .2, 1.6, 'cantaria', '#ddd'); k.placa('ANITA GARIBALDI', 1.35, .34, 0, 1.7, .67, '#5c4a2c', '#ffe7ae');
    k.cil(0, 2.7, 0, .24, .62, 1.15, 'bronze', bronze, 14); k.cil(0, 3.75, 0, .3, .24, .62, 'bronze', bronze, 12); k.esf(0, 4.68, 0, .22, 'bronze', bronze); k.esf(0, 4.75, -.11, .25, 'bronze', '#4f6b58'); k.esf(0, 4.5, -.25, .17, 'bronze', '#4f6b58', { sy: 1.6 });
    k.barra(.28, 4.25, 0, .85, 4.75, .1, .085, 'bronze', bronze); k.barra(-.28, 4.25, 0, -.55, 3.7, .2, .085, 'bronze', bronze); k.barra(.85, 3.1, .1, .85, 6.3, .1, .035, 'ferro', '#997');
    for (const [i, q] of ['#2d9a4b', '#fff', '#ffd23e'].entries()) k.cx(1.45, 6 - i * .24, .1, 1.15, .24, .04, 'tecido', q);
  }],
  igreja: [14, k => {
    const A = '#e2b04a', J = '#1463a5'; k.cx(0, 0, -5, 7, 7.2, 10, 'reboco', '#fffdf3'); k.prisma([[-3.7, 0], [3.7, 0], [0, 2.4]], 10, 'reboco', '#fffdf3', 0, 7.2, -10); for (const q of [-1, 1]) k.barra(q * 3.75, 7.2, .08, 0, 9.65, .08, .13, 'liso', A);
    k.cx(0, 9.6, 0, .13, 1.3, .13, 'liso', '#fff'); k.cx(0, 10.25, 0, .7, .13, .13, 'liso', '#fff');
    for (const q of [-1, 1]) {
      const x = q * 4.9; k.cx(x, 0, -1.4, 2.8, 9, 2.9, 'reboco', '#fff8e3'); for (const y of [3.4, 6, 8.9]) k.cx(x, y, -1.4, 3.05, .24, 3.1, 'liso', A); for (const s of [-1, 1]) k.cx(x + s * 1.3, 0, .04, .24, 9, .14, 'liso', A);
      k.cx(x, 6.5, .03, 1.1, 1.9, .08, 'liso', '#4a3a2a'); k.cil(x, 7, .12, .18, .38, .6, 'ouro', '#fff', 12); k.janela(x, 3.9, 0, J, A); k.janela(x, 1.1, 0, J, A);
      k.geo(new THREE.SphereGeometry(1.35, 14, 8, 0, TAU, 0, Math.PI / 2), 'liso', '#e6ecec', x, 9.15, -1.4, { sy: 1.25 }); k.cil(x, 10.8, -1.4, .06, .22, .6, 'liso', A, 8); k.cx(x, 11.3, -1.4, .09, .9, .09, 'liso', '#fff'); k.cx(x, 11.8, -1.4, .5, .09, .09, 'liso', '#fff');
    }
    k.porta(0, 0, .02, '#3d6f9c', A, 1.5); for (const x of [-2, 0, 2]) k.janela(x, 4.75, .02, J, A); k.geo(new THREE.TorusGeometry(.5, .12, 8, 20), 'liso', A, 0, 8.1, .05); k.barra(0, 8.1, -.02, 0, 8.1, .06, .46, 'vidro');
    for (let i = 0; i < 3; i++) k.cx(0, 0, .9 - i * .3, 5 - i * .7, .16 * (i + 1), .4, 'cantaria', '#ddd');
  }],
  casaanita: [9, k => { casa(k, 8, 3.9, 6, ['#fbf5e4', '#2c6e9e']); k.placa('CASA DE ANITA', 2.6, .42, 0, 3.22, .12, '#2c6e9e', '#fff'); }],
  carioca: [11, k => {
    k.prisma([[-4.6, 0], [4.6, 0], [4.6, 3.3], [3, 3.6], [1.9, 4.6], [0, 5.1], [-1.9, 4.6], [-3, 3.6], [-4.6, 3.3]], .7, 'reboco', '#f7f2e4', 0, 0, -.7); for (const [a, b, e, f] of [[-4.6, 3.3, -3, 3.6], [-3, 3.6, -1.9, 4.6], [-1.9, 4.6, 0, 5.1], [0, 5.1, 1.9, 4.6], [1.9, 4.6, 3, 3.6], [3, 3.6, 4.6, 3.3]]) k.barra(a, b, -.3, e, f, -.3, .2, 'cantaria', '#d8cfbd');
    for (let i = 0; i < 11; i++) for (let j = 0; j < 4; j++) { const x = -3 + i * .6, y = 1.35 + j * .55; k.cx(x, y, .03, .56, .51, .05, 'liso', '#eaf2fb'); k.cx(x, y + .13, .05, .24, .24, .04, 'liso', (i + j) % 2 ? '#1463a5' : '#5f9fd4', { rz: Math.PI / 4 }); }
    k.placa('1863', 1.5, .6, 0, 4.1, .05, '#fffaf0', '#1463a5'); k.cx(0, 0, .8, 5, .85, 1.5, 'cantaria', '#cfc6b8'); k.cx(0, .8, .8, 4.6, .06, 1.1, 'vidro', '#8fe3ff'); for (const x of [-1.1, 1.1]) { k.esf(x, 1.9, .12, .24, 'ouro'); k.barra(x, 1.82, .2, x, 1.75, .6, .05, 'ouro'); k.barra(x, 1.75, .6, x, .85, .75, .045, 'vidro', '#d8f6ff'); }
  }],
  mussi: [11, k => {
    k.cx(0, 0, -4, 10, 5.6, 8, 'reboco', '#f6dfb4'); k.cx(0, 0, -3.8, 3.4, 7.6, 8, 'reboco', '#fbeccb'); for (const x of [-1, 0, 1]) k.cx(x, 4, .24, .36, 3.4, .1, 'liso', '#d9795a'); for (const q of [-1, 1]) { k.cx(q * 3.4, 5.5, -3.95, 3.5, .3, 8.1, 'liso', '#d9795a'); k.cx(q * 3.4, 3.9, .04, 2.2, 1.1, .08, 'vidro'); k.cx(q * 3.4, 4.4, .09, 2.2, .06, .06, 'liso', '#fff'); k.cx(q * 3.4, .9, .05, 1.5, 1.7, .12, 'madeira', '#a06040'); k.placa(q < 0 ? 'HOJE' : 'AMIGOS', 1.2, 1.4, q * 3.4, 1.75, .13, '#fff3cf', '#ef5b3f'); }
    k.cx(0, 2.85, .7, 7.4, .5, 1.5, 'liso', '#1f5f86'); k.placa('CINE TEATRO MUSSI', 5, .46, 0, 3.1, 1.47, '#1f5f86', '#fff3cf'); for (let i = 0; i < 12; i++) k.esf(-3.5 + i * .636, 2.82, 1.4, .075, 'luz'); k.porta(-.7, 0, .22, '#8a4632', '#fbeccb', .95); k.porta(.7, 0, .22, '#8a4632', '#fbeccb', .95);
  }],
  docas: [15, k => { k.cx(0, 0, -3.5, 13.4, 4.2, 7, 'reboco', '#f2c04d'); k.cx(0, 0, -3.45, 13.5, .6, 7, 'cantaria', '#cfc6b8'); k.telhado(13.4, 1.7, 7, 0, 4.2, 0); k.cx(0, 3.9, -3.4, 13.7, .3, 7.1, 'liso', '#fffaf0'); for (let i = 0; i < 5; i++) { const x = -5.2 + i * 2.6; k.porta(x, 0, .02, '#7b4b2c', '#fff8e3', 1.06); } k.placa('MERCADO PÚBLICO', 5.4, .62, 0, 3.42, .14); for (const x of [-4, -2.9, 3.1]) { k.cx(x, 0, 1.5, .9, .5, .7, 'madeira', '#d8b080'); for (let i = 0; i < 7; i++) k.esf(x - .3 + (i % 4) * .2, .55, 1.35 + (i >> 2) * .25, .13, 'liso', x > 0 ? '#ff9a3a' : x < -3.5 ? '#e8503a' : '#8fb54a'); } }],
  marco: [7, k => {
    k.cx(0, 0, 0, 4, .35, 3.4, 'cantaria', '#ddd'); k.cx(0, .35, 0, 2.6, .4, 2.2, 'cantaria', '#eee'); k.geo(new THREE.CylinderGeometry(.5, .75, 5, 4, 1).rotateY(Math.PI / 4), 'cantaria', '#f2ece0', 0, 3.2, 0);
    k.esf(0, 6.1, 0, .55, 'liso', '#1463a5'); k.geo(new THREE.TorusGeometry(.56, .035, 6, 28), 'ouro', '#fff', 0, 6.1, 0); k.geo(new THREE.TorusGeometry(.56, .035, 6, 28), 'ouro', '#fff', 0, 6.1, 0, { rx: 1.5708 }); k.placa('TORDESILHAS 1494', 2, .42, 0, .56, 1.12, '#7a5a2c', '#fff3cf');
  }]
};

/* morro com Nossa Senhora da Glória e colinas do outro lado da lagoa */
export function horizonte(mats, xf, serras = [[-88, 17, '#86a36a', .03], [-66, 9, '#8fae62', .05, 18]], mt = 'terra') {
  const g = new THREE.Group(), r = rng(8);
  const serra = (z, h, base, k, f, pico) => { const w = xf + 260, nx = 90, geo = new THREE.PlaneGeometry(w, 30, nx, 5), P = geo.attributes.position, C = new Float32Array(P.count * 3), cc = new THREE.Color(); geo.rotateX(-Math.PI / 2); for (let i = 0; i < P.count; i++) { const x = P.getX(i), d = (P.getZ(i) + 15) / 30, e = Math.sin(d * Math.PI), y = e * h * (.45 + .3 * Math.sin(x * f) + .2 * Math.sin(x * f * 2.7 + 2) + .07 * r()); P.setY(i, base + y + (pico ? e * 15 * Math.exp(-((x - pico) ** 2) / 700) : 0)); cc.set(k).multiplyScalar(.85 + r() * .3); C.set([cc.r, cc.g, cc.b], i * 3); } geo.setAttribute('color', new THREE.BufferAttribute(C, 3)); geo.computeVertexNormals(); const U = geo.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) * w * .1, U.getY(i) * 3); geo.userData.solto = true; const m = new THREE.Mesh(geo, mats[mt]); m.position.set(xf / 2, 0, z); g.add(m); return m; };
  for (const [z, h, c, f, p] of serras) serra(z, h, -2.2, c, f, p);
  return g;
}
