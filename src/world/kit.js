/* Kit de construção: junta peças por material em blocos de 24 m e repete janelas,
   portas, pedras e plantas com instancing. Poucos desenhos por quadro, descarte fora da tela. */
import * as THREE from 'three';

const BLOCO = 24, v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3(), cor = new THREE.Color();
const caixa = new THREE.BoxGeometry(1, 1, 1);
const geoCache = {};
const G = (k, f) => geoCache[k] || (geoCache[k] = f());

export function arco(w, h, prof, f = .22) { // forma de porta ou janela com verga curva
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w * f); s.quadraticCurveTo(0, h + w * f * .55, -w / 2, h - w * f); s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: false, curveSegments: 5 });
}
function junta(partes) { // [geometria, cor, x, y, z, sx, sy, sz]
  const p = [], no = [], u = [], c = [];
  for (const [g0, k, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1] of partes) {
    const g = g0.index ? g0.toNonIndexed() : g0, P = g.attributes.position, N = g.attributes.normal; cor.set(k);
    for (let i = 0; i < P.count; i++) { const a = P.getX(i) * sx + x, b = P.getY(i) * sy + y, d = P.getZ(i) * sz + z; p.push(a, b, d); n.set(N.getX(i) / sx, N.getY(i) / sy, N.getZ(i) / sz).normalize(); no.push(n.x, n.y, n.z); u.push((a + d) * .6, b * .6); c.push(cor.r, cor.g, cor.b); }
  }
  const o = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', p, 3], ['normal', no, 3], ['uv', u, 2], ['color', c, 3]]) o.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); return o;
}
export { junta };

/* peças repetidas: [material, geometria] */
export const PECAS = {
  mold: ['liso', () => junta([[arco(1.2, 1.74, .09), '#fff']])], // moldura de janela
  folhas: ['liso', () => junta([[arco(.94, 1.5, .05), '#fff', 0, 0, .07], [caixa, '#b9b9b9', 0, .72, .13, .07, 1.36, .04], [caixa, '#d8d8d8', 0, .08, .13, .94, .09, .05], [caixa, '#d8d8d8', 0, .72, .13, .94, .07, .05], ...[-.24, .24].flatMap(x => [[caixa, '#8d8d8d', x, .4, .125, .3, .46, .02], [caixa, '#3c4a55', x, 1.04, .125, .3, .42, .02]])])],
  moldP: ['liso', () => junta([[arco(1.46, 2.8, .1), '#fff']])],
  porta: ['liso', () => junta([[arco(1.16, 2.58, .05), '#fff', 0, 0, .08], [caixa, '#a9a9a9', 0, 1.1, .14, .06, 2.2, .04], ...[-.29, .29].flatMap(x => [[caixa, '#cfcfcf', x, .5, .14, .36, .62, .04], [caixa, '#cfcfcf', x, 1.45, .14, .36, .86, .04]])])],
  peitoril: ['cantaria', () => junta([[caixa, '#fff', 0, 0, .12, 1.34, .12, .26]])],
  baluste: ['ferro', () => junta([[new THREE.CylinderGeometry(.018, .018, .82, 5), '#fff', 0, .41, 0], [new THREE.TorusGeometry(.055, .012, 4, 8), '#fff', 0, .55, 0]])],
  paralelo: ['pedra', () => { const g = new THREE.BoxGeometry(.385, .12, .275).toNonIndexed(), P = g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getY(i) > 0) { P.setX(i, P.getX(i) * .93); P.setZ(i, P.getZ(i) * .9); } g.computeVertexNormals(); return junta([[g, '#fff']]); }],
  mato: ['folha', () => junta([0, 1, 2, 3, 4].map(i => [new THREE.ConeGeometry(.035, .3 + i % 3 * .08, 3).rotateZ((i - 2) * .22).rotateY(i * 1.3), i % 2 ? '#fff' : '#b8c890', (i - 2) * .05, .13, Math.sin(i * 2) * .05]))],
  copa: ['folha', () => { const g = new THREE.IcosahedronGeometry(1, 2), P = g.attributes.position; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = 1 + .13 * Math.sin(v.x * 7 + v.y * 5) * Math.cos(v.z * 6 + v.y * 3); P.setXYZ(i, v.x * k, v.y * k * .8, v.z * k); const N = g.attributes.normal, q = Math.sin(v.x * 9) * .25; v.set(v.x + q, v.y + .25, v.z - q).normalize(); N.setXYZ(i, v.x, v.y, v.z); } return junta([[g, '#fff']]); }],
  fronde: ['folha', () => { const g = new THREE.PlaneGeometry(2.2, .5, 7, 2), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i) + 1.1, y = P.getY(i), w = Math.sin(Math.min(1, x / 2.2 + .12) * Math.PI) + .08; P.setXYZ(i, x, .5 * Math.sin(x * 1.5) - x * x * .28 - Math.abs(y) * .35, y * w); } g.computeVertexNormals(); const a = junta([[g, '#fff']]), b = g.clone(); b.scale(1, 1, -1); b.translate(0, -.01, 0); b.computeVertexNormals(); return junta([[a, '#fff'], [b, '#c8d8a8']]); }],
  flor: ['folha', () => junta([[new THREE.IcosahedronGeometry(.09, 0), '#fff']])],
  rocha: ['rocha', () => { const g = new THREE.IcosahedronGeometry(1, 3), P = g.attributes.position; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = 1 + .1 * Math.sin(v.x * 4 + v.y * 3) + .07 * Math.sin(v.y * 9 + v.z * 7) + .05 * Math.sin(v.z * 13 - v.x * 11); P.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return junta([[g, '#fff']]); }],
  bloco: ['rocha', () => { const g = new THREE.BoxGeometry(1, .8, .9, 3, 3, 3).toNonIndexed(), P = g.attributes.position; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const q = .9 + .16 * Math.sin(v.x * 9 + v.y * 7) * Math.cos(v.z * 8 - v.y * 5), a = 1 - .22 * Math.max(0, Math.abs(v.x) + Math.abs(v.y) + Math.abs(v.z) - 1); P.setXYZ(i, v.x * q * a, v.y * q * a, v.z * q * a); } g.computeVertexNormals(); return junta([[g, '#fff']]); }],
  capim: ['folha', () => junta([...Array(9)].map((_, i) => [new THREE.ConeGeometry(.03, .7 + i % 3 * .2, 3).translate(0, .38, 0).rotateZ((i - 4) * .13).rotateY(i * 1.1), i % 2 ? '#fff' : '#c0c890', Math.sin(i * 2) * .12, 0, Math.cos(i * 3) * .12]))],
  gsol: ['pano', () => junta([...[...Array(8)].map((_, i) => [new THREE.ConeGeometry(1.25, .5, 2, 1, true, i * TAU / 8, TAU / 8), i % 2 ? '#fff' : '#c9c0b4', 0, 2.25]), [new THREE.CylinderGeometry(.035, .035, 2.4, 6), '#f0e6d4', 0, 1.15]])],
  cadeira: ['tecido', () => junta([[caixa, '#fff', 0, .32, 0, .6, .06, .62], [new THREE.BoxGeometry(.6, .72, .06).rotateX(-.4), '#fff', 0, .66, -.4], ...[-.27, .27].map(x => [caixa, '#e9e2d4', x, .17, 0, .05, .34, .6])])],
  cone: ['liso', () => junta([[new THREE.ConeGeometry(.17, .62, 12), '#ff6a2d', 0, .33], [new THREE.CylinderGeometry(.095, .125, .14, 12), '#fff', 0, .32], [caixa, '#e0551c', 0, .03, 0, .42, .06, .42]])],
  mourao: ['madeira', () => junta([[caixa, '#fff', 0, .55, 0, .13, 1.1, .13], ...[.5, .88].map(y => [caixa, '#e8dcc8', .6, y, .03, 1.2, .1, .05])])],
  bandeira: ['pano', () => junta([[new THREE.ConeGeometry(.2, .42, 3, 1).scale(1, -1, .12).rotateY(.5), '#fff']])],
  vaso: ['telha', () => junta([[new THREE.CylinderGeometry(.24, .16, .36, 10), '#fff', 0, .18, 0], [new THREE.CylinderGeometry(.27, .27, .07, 10), '#fff', 0, .36, 0]])]
};

export class Kit {
  constructor(mats) { this.mats = mats; this.b = {}; this.ins = {}; this.m = new THREE.Matrix4(); this.pilha = []; this.extra = []; }
  em(x, y, z, ry, s, fn) { this.pilha.push(this.m.clone()); this.m.multiply(new THREE.Matrix4().compose(v.set(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s))); fn(); this.m = this.pilha.pop(); }
  mat(x, y, z, sx, sy, sz, rx, ry, rz) { return this.m.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz))); }
  geo(g, mat, k, x = 0, y = 0, z = 0, o = {}) {
    const { sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0 } = o, M = this.mat(x, y, z, sx, sy, sz, rx, ry, rz), id = mat + '|' + Math.floor(M.elements[12] / BLOCO);
    const b = this.b[id] || (this.b[id] = { p: [], n: [], u: [], c: [], mat }), P = g.attributes.position, N = g.attributes.normal, C = g.attributes.color, I = g.index, e = this.mats[mat].userData.esc || 1, neg = M.determinant() < 0; nm.getNormalMatrix(M); cor.set(k);
    const q = I ? I.count : P.count;
    for (let j = 0; j < q; j++) {
      const jj = neg ? j - j % 3 + (2 - j % 3) : j, i = I ? I.getX(jj) : jj; v.fromBufferAttribute(P, i).applyMatrix4(M); n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
      b.p.push(v.x, v.y, v.z); b.n.push(n.x, n.y, n.z); const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
      ay > .55 && ay >= Math.max(ax, az) * .8 ? b.u.push(v.x * e, v.z * e) : ax > az ? b.u.push(v.z * e, v.y * e) : b.u.push(v.x * e, v.y * e);
      b.c.push(cor.r * (C ? C.getX(i) : 1), cor.g * (C ? C.getY(i) : 1), cor.b * (C ? C.getZ(i) : 1));
    }
    return this;
  }
  cx(x, y, z, w, h, d, mat, k = '#fff', o) { return this.geo(caixa, mat, k, x, y + h / 2, z, { ...o, sx: w, sy: h, sz: d }); } // base em y
  cil(x, y, z, r1, r2, h, mat, k = '#fff', seg = 12, o) { return this.geo(G(`c${(r1 / r2).toFixed(2)},${seg}`, () => new THREE.CylinderGeometry(r1 / r2, 1, 1, seg)), mat, k, x, y + h / 2, z, { ...o, sx: r2, sy: h, sz: r2 }); } // r1 topo, r2 base
  esf(x, y, z, r, mat, k = '#fff', o = {}) { return this.geo(G('e', () => new THREE.SphereGeometry(1, 16, 12)), mat, k, x, y, z, { ...o, sx: r * (o.sx || 1), sy: r * (o.sy || 1), sz: r * (o.sz || 1) }); }
  barra(x0, y0, z0, x1, y1, z1, r, mat, k = '#fff') { const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1), d = b.clone().sub(a), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())), m = a.add(b).multiplyScalar(.5); return this.geo(G('b', () => new THREE.CylinderGeometry(1, 1, 1, 7)), mat, k, m.x, m.y, m.z, { sx: r, sy: d.length(), sz: r, rx: e.x, ry: e.y, rz: e.z }); }
  prisma(pts, prof, mat, k, x, y, z, o) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); return this.geo(new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: false, curveSegments: 6 }), mat, k, x, y, z, o); }
  /* telhado de duas águas com a cumeeira paralela à rua */
  telhado(w, h, d, x, y, z, k = '#fff', mt = 'telha') { const b = .35; this.prisma([[-b, 0], [d / 2, h], [d + b, 0], [d + b, -.12], [d / 2, h - .14], [-b, -.12]], w + .5, mt, k, x + w / 2 + .25, y, z, { ry: -Math.PI / 2, sx: -1 }); this.barra(x - w / 2 - .25, y + h, z - d / 2, x + w / 2 + .25, y + h, z - d / 2, .13, mt, mt === 'telha' ? '#e8b49a' : k); }
  inst(t, k, x, y, z, o = {}) { const { sx = o.s || 1, sy = o.s || 1, sz = o.s || 1, rx = 0, ry = 0, rz = 0 } = o, M = this.mat(x, y, z, sx, sy, sz, rx, ry, rz), id = t + '|' + Math.floor(M.elements[12] / BLOCO); (this.ins[id] || (this.ins[id] = { t, l: [] })).l.push([M, k]); return this; }
  janela(x, y, z, folha, mold = '#fff', s = 1) { this.inst('mold', mold, x, y, z, { s }); this.inst('folhas', folha, x, y + .06 * s, z, { s }); this.inst('peitoril', '#fff', x, y, z, { s }); }
  porta(x, y, z, folha, mold = '#fff', s = 1) { this.inst('moldP', mold, x, y, z, { s }); this.inst('porta', folha, x, y, z, { s }); }
  placa(txt, w, h, x, y, z, fundo = '#1463a5', letra = '#fff', ry = 0) { this.extra.push({ txt, w, h, fundo, letra, M: this.mat(x, y, z, 1, 1, 1, 0, ry, 0) }); }
  fecha(tela) {
    const g = new THREE.Group(); let tri = 0;
    const solto = o => { o.userData.solto = true; return o; }; // geometria só desta fase: é descartada ao sair
    for (const b of Object.values(this.b)) {
      const o = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', b.p, 3], ['normal', b.n, 3], ['uv', b.u, 2], ['color', b.c, 3]]) o.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), s));
      o.computeBoundingSphere(); const m = new THREE.Mesh(solto(o), this.mats[b.mat]); m.castShadow = b.mat !== 'luz'; m.receiveShadow = true; m.matrixAutoUpdate = false; g.add(m); tri += b.p.length / 9;
    }
    for (const { t, l } of Object.values(this.ins)) {
      const [mat, f] = PECAS[t], m = new THREE.InstancedMesh(G('p' + t, f), this.mats[mat], l.length); l.forEach(([M, k], i) => { m.setMatrixAt(i, M); m.setColorAt(i, cor.set(k)); });
      m.castShadow = !['paralelo', 'mato', 'peitoril', 'mold', 'moldP', 'flor', 'bandeira', 'capim'].includes(t); m.receiveShadow = true; m.matrixAutoUpdate = false; m.computeBoundingSphere(); g.add(m);
    }
    for (const e of this.extra) {
      const t = tela(512, Math.round(512 * e.h / e.w), (c, w, h) => { c.fillStyle = e.fundo; c.fillRect(0, 0, w, h); c.strokeStyle = e.letra; c.lineWidth = h * .05; c.strokeRect(h * .07, h * .07, w - h * .14, h - h * .14); let s = h * .6; c.textAlign = 'center'; c.textBaseline = 'middle'; do { c.font = `800 ${s}px Grandstander, sans-serif`; s *= .94; } while (c.measureText(e.txt).width > w * .88); c.fillStyle = e.letra; c.fillText(e.txt, w / 2, h * .54); });
      const m = new THREE.Mesh(solto(new THREE.PlaneGeometry(e.w, e.h)), new THREE.MeshStandardMaterial({ map: t, roughness: .55 })); m.applyMatrix4(e.M); m.receiveShadow = true; g.add(m);
    }
    this.tri = tri; return g;
  }
}
