/* Itens, bichos e objetos soltos da fase. */
import * as THREE from 'three';
import { simples } from '../engine/materials.js';
import { junta } from './kit.js';
import { tela } from '../engine/textures.js';

const M = {}, Ge = {}; const esf = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b), cx = (w, h, d) => new THREE.BoxGeometry(w, h, d), cil = (a, b, h, s = 12) => new THREE.CylinderGeometry(a, b, h, s);
const mat = () => M.v || (M.v = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 }));
const malha = (k, f, m) => { const o = new THREE.Mesh(Ge[k] || (Ge[k] = f()), m || mat()); o.castShadow = true; return o; };
const rot = (g, x, y = 0, z = 0) => g.rotateX(x).rotateY(y).rotateZ(z);

function geoEstrela(r, p, bisel = .06) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * .52 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * d, Math.sin(a) * d); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: p, bevelEnabled: true, bevelSize: bisel, bevelThickness: bisel, bevelSegments: 2 }).translate(0, 0, -p / 2); }
const CONCHA = () => { // leque com gomos, como no desenho 2D
  const nx = 24, ny = 4, p = [], col = [], ix = [];
  for (let f = 0; f < 2; f++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const a = (i / nx - .5) * 2.5, g = Math.cos(a * 11.3), r = j / ny, R = r * (.43 + .025 * g) * (1 - Math.abs(a) * .1), e = .5 + .5 * g; p.push(Math.sin(a) * R, Math.cos(a) * R - .2, (f ? -1 : 1) * (Math.sin(Math.min(1, r * 1.08) * Math.PI) * .1 * (1 - (a / 1.5) ** 2 * .6) + .022 * g * r * (1 - r * .6) + .012)); const q = .55 + r * .45; col.push(1, (.34 + e * .3) * q + .1, (.27 + e * .25) * q + .12); }
  const n = (nx + 1) * (ny + 1); for (let f = 0; f < 2; f++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = f * n + j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; f ? ix.push(a, c, b, b, c, d) : ix.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
};

export const Prop = {
  concha() { const o = malha('concha', CONCHA, M.co || (M.co = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .25, clearcoat: .6, iridescence: .5, side: THREE.DoubleSide }))); return o; },
  estrela() { return malha('estr', () => geoEstrela(.27, .08), M.es || (M.es = new THREE.MeshStandardMaterial({ color: '#ffc21f', emissive: '#ff9a10', emissiveIntensity: .55, roughness: .25, metalness: .45 }))); },
  dourado() { const g = new THREE.Group(), m = M.ou || (M.ou = new THREE.MeshStandardMaterial({ color: '#ffb81e', roughness: .2, metalness: 1, emissive: '#a85c00', emissiveIntensity: .35 })); g.add(corpoBoto(m, m)); g.children[0].scale.setScalar(.42); return g; },
  lixo(t) { return malha('lixo' + t, [
    () => junta([[cil(.13, .13, .42), '#6fd6b0'], [cil(.05, .11, .14), '#6fd6b0', 0, .28], [cil(.065, .065, .08), '#e8434f', 0, .38], [cil(.135, .135, .15), '#fff', 0, -.02]]),
    () => junta([[cil(.16, .16, .38), '#d2d8de'], [cil(.163, .163, .2), '#ef5b3f'], [cil(.14, .14, .4), '#eef2f5']]),
    () => junta([[esf(.28, 10, 8), '#e6ebef', 0, 0, 0, 1, 1.05, .8], [new THREE.ConeGeometry(.12, .24, 7), '#dfe5ea', 0, .36], [cil(.05, .05, .05, 8), '#ef5b3f', 0, .27]]),
    () => junta([[new THREE.TorusGeometry(.24, .1, 8, 18), '#33383f']])][t], M.lx || (M.lx = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .35 }))); },
  siri() {
    const g = new THREE.Group(), L = '#f0703f', E = '#c94a2a'; g.add(malha('siri', () => junta([[esf(.34, 16, 10), L, 0, .27, 0, 1, .62, .72], [esf(.24), '#ff9a68', 0, .36, .02, 1, .5, .7], ...[-1, 1].flatMap(q => [[cil(.025, .03, .2, 6), E, q * .11, .52, .12], [esf(.085), '#fff', q * .11, .64, .13], [esf(.045), '#151515', q * .11, .645, .195]]), [cx(.16, .025, .03), '#7c2812', 0, .22, .25]])));
    g.pin = [-1, 1].map(q => { const p = malha('pinca' + q, () => junta([[esf(.14, 10, 8), '#e8603a', 0, .1, 0, 1, 1.25, .6], [new THREE.ConeGeometry(.055, .2, 6), '#ffb38c', -.06, .29], [new THREE.ConeGeometry(.055, .2, 6), '#ffb38c', .07, .28], [cil(.045, .045, .22, 6), E, 0, -.05]])); p.position.set(q * .42, .36, .08); g.add(p); return p; });
    g.pern = [-1, 1].flatMap(q => [0, 1, 2].map(i => { const p = malha('perna', () => junta([[cil(.03, .018, .32, 5).translate(0, -.16, 0), E]])); p.position.set(q * .28, .24, .12 - i * .13); p.q = q; p.rotation.z = q * .9; g.add(p); return p; })); g.scale.setScalar(1.25); return g;
  },
  gaivota() {
    const g = new THREE.Group(); g.add(malha('gaiv', () => junta([[esf(.26, 14, 10), '#fff', 0, 0, 0, 1.55, .8, .85], [esf(.16), '#fff', .42, .16, 0], [rot(new THREE.ConeGeometry(.06, .26, 7), 0, 0, -Math.PI / 2), '#f5a623', .64, .13], ...[-1, 1].map(q => [esf(.03, 8, 6), '#111', .5, .2, q * .12]), [rot(new THREE.ConeGeometry(.16, .34, 4), 0, 0, Math.PI / 2), '#e4eaee', -.5, .02, 0, 1, .3, 1]])));
    g.asas = [-1, 1].map(q => { const p = new THREE.Group(); p.add(malha('asa' + q, () => junta([[esf(.2, 10, 6), '#b6c3cc', 0, 0, q * .4, 1, .16, 2.3], [esf(.14, 10, 6), '#3d4853', -.04, 0, q * .86, 1, .14, 1.3]]))); p.position.set(0, .1, q * .12); g.add(p); return p; }); return g;
  },
  nevoinha() { const g = new THREE.Group(), m = M.nv || (M.nv = new THREE.MeshStandardMaterial({ roughness: .9, emissive: '#40306a', emissiveIntensity: .3, vertexColors: true })); g.add(malha('nev', () => junta([[esf(.34), '#8b7cb2', 0, .36], [esf(.26), '#7c6da6', -.3, .24, .05], [esf(.26), '#7c6da6', .3, .24, .05], [esf(.22), '#9486bd', 0, .2, .2], ...[-1, 1].flatMap(q => [[new THREE.ConeGeometry(.08, .22, 6), '#5c4c88', q * .2, .72, 0], [esf(.085, 10, 8), '#ffffff', q * .13, .44, .3, 1, 1.2, .6], [esf(.045, 8, 6), '#1c1230', q * .12, .42, .36]])]), m)); return g; },
  bolha() { return new THREE.Mesh(Ge.bo || (Ge.bo = esf(1, 24, 18)), M.bo || (M.bo = new THREE.MeshPhysicalMaterial({ color: '#bfeaff', transparent: true, opacity: .32, roughness: .03, metalness: 0, clearcoat: 1, iridescence: 1, depthWrite: false }))); },
  bandeira() { const g = new THREE.Group(); g.add(malha('mastro', () => junta([[cil(.05, .06, 2.6, 8), '#e8dcc8', 0, 1.3], [esf(.1), '#ffc533', 0, 2.65], [cil(.28, .34, .16, 12), '#9a938a', 0, .08]]))); const p = malha('pano', () => new THREE.PlaneGeometry(.95, .6, 8, 1).translate(.5, 0, 0), new THREE.MeshStandardMaterial({ color: '#7d8794', side: THREE.DoubleSide, roughness: .8 })); p.material = p.material.clone(); p.geometry = p.geometry.clone(); p.position.y = 2.2; g.add(p); g.pano = p; return g; },
  caixa() { return malha('caixa', () => junta([[cx(.9, .9, .9), '#1b74b8'], ...[-1, 1].flatMap(q => [[cx(.98, .14, .98), '#ffc533', 0, q * .4, 0], [cx(.14, .98, .98), '#ffc533', q * .42, 0, 0]]), [geoEstrela(.24, .05, .02), '#fff3cf', 0, 0, .47]])); },
  sombrinha(mats) { // guarda-sol de feira, vira trampolim
    const g = new THREE.Group(); g.add(malha('gsol', () => { const c = ['#ef5b3f', '#fff6e0'], l = []; for (let i = 0; i < 10; i++) l.push([new THREE.ConeGeometry(1.15, .55, 2, 1, false, i * TAU / 10, TAU / 10), c[i % 2], 0, 0, 0]); return junta([...l, [esf(.1), '#ffc533', 0, .3]]); }, mats.tecido)); g.children[0].position.y = 1.5; const h = malha('hast', () => junta([[cil(.05, .05, 1.5, 8), '#e9e2d4', 0, .75], [cil(.3, .36, .18, 12), '#8f8a86', 0, .09]])); g.add(h); g.topo = g.children[0]; return g;
  },
  cristal() { const g = new THREE.Group(), o = new THREE.Mesh(junta([[new THREE.CylinderGeometry(.34, .2, .8, 6), '#ffe15a'], [new THREE.ConeGeometry(.34, .5, 6), '#fff3a8', 0, .65]]), new THREE.MeshPhysicalMaterial({ vertexColors: true, emissive: '#ffb01e', emissiveIntensity: 2.2, roughness: .08, clearcoat: 1, flatShading: true })); g.add(o); const l = new THREE.PointLight('#ffc860', 14, 9); g.add(l); return g; },
  boto() { return corpoBoto(M.b1 || (M.b1 = simples('#6f8ba3', .22)), M.b2 || (M.b2 = simples('#dbe7ee', .3))); },
  bateira(cor) { const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-2, .7); s.quadraticCurveTo(0, .28, 2, .7); s.quadraticCurveTo(1.5, 0, 1.1, 0); s.lineTo(-1.1, 0); s.quadraticCurveTo(-1.5, 0, -2, .7); const geo = new THREE.ExtrudeGeometry(s, { depth: .9, bevelEnabled: true, bevelSize: .1, bevelThickness: .25, bevelSegments: 3 }); geo.translate(0, 0, -.45); g.add(new THREE.Mesh(junta([[geo, cor], [cx(1.6, .08, 1.1), '#a07848', 0, .5], [cil(.05, .06, 2.6, 7), '#a07848', .4, 1.6]]), mat())); g.children[0].castShadow = true; return g; },
  tenda() { return malha('asa-sym', () => geoEstrela(.2, .05)); }
};
function corpoBoto(a, b) {
  const g = new THREE.Group(), pts = [[0, -1.5], [.1, -1.3], [.27, -.8], [.38, -.1], [.36, .4], [.26, .8], [.12, 1.02], [.08, 1.25], [0, 1.32]].map(p => new THREE.Vector2(...p)), c = new THREE.LatheGeometry(pts, 18); c.rotateZ(-Math.PI / 2); g.add(new THREE.Mesh(c, a));
  const ba = new THREE.Mesh(new THREE.SphereGeometry(.34, 14, 10), b); ba.scale.set(2.4, .7, .8); ba.position.set(.05, -.13, 0); g.add(ba);
  const fin = (x, y, z, rx, rz, s, q) => { const f = new THREE.Mesh(new THREE.ConeGeometry(.2, .55, 8), a); f.scale.set(1, 1, .25); f.position.set(x, y, z); f.rotation.set(rx, 0, rz); f.scale.multiplyScalar(s); g.add(f); }; fin(-.1, .48, 0, 0, .55, 1); fin(.3, -.25, .36, 2.1, .4, .8); fin(.3, -.25, -.36, -2.1, .4, .8); fin(-1.55, .02, .25, 1.45, .8, .9); fin(-1.55, .02, -.25, -1.45, .8, .9);
  for (const q of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), M.ol || (M.ol = simples('#101418', .1))); o.position.set(.86, .03, q * .215); g.add(o); } g.traverse(o => { o.castShadow = true; }); return g;
}
/* mancha de névoa que acompanha cada lixo e some quando ele é recolhido */
let nt; export function manchaNevoa(s, op) {
  nt = nt || tela(128, 128, (c, w) => { for (let i = 0; i < 26; i++) { const a = i * 2.4, d = Math.sqrt(i / 26) * 30, x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d * .7, r = 30 - d * .35, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.17)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); } });
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: nt, color: '#a596c0', transparent: true, opacity: op, depthWrite: false })); m.scale.set(s * 1.7, s, 1); m.renderOrder = 4; return m;
}
