/* Bernardo e Joaquim em 3D, a partir de LOOK e hero() de js/art.js.
   Animação procedural: pernas com IK de dois ossos, que assentam o pé na rampa. */
import * as THREE from 'three';
import { tela, pbr } from '../engine/textures.js';
import { junta } from '../world/kit.js';

const HC = .36, U = HC / 20; // raio da cabeça; 1 unidade do desenho 2D em metros
const esf = (r, a = 20, b = 16) => new THREE.SphereGeometry(r, a, b), cil = (a, b, h, s = 18) => new THREE.CylinderGeometry(a, b, h, s), cx = (a, b, c) => new THREE.BoxGeometry(a, b, c);
const S = (x, y, z) => new THREE.Vector3(x, y, z);

function rosto(i, tipo) { // mesmo desenho do 2D, em textura transparente
  const k = LOOK[i];
  return tela(512, 390, (g, w, h) => {
    g.translate(w / 2, h / 2 - 8); g.scale(12.2, 12.2);
    for (const q of [-1, 1]) {
      const ex = q * 8.3, r = g.createRadialGradient(q * 13, 9, 0, q * 13, 9, 4.5); r.addColorStop(0, 'rgba(238,100,85,.42)'); r.addColorStop(1, 'rgba(238,100,85,0)'); g.fillStyle = r; g.fillRect(q * 13 - 5, 4, 10, 10);
      if (tipo === 'feliz') { g.beginPath(); g.arc(ex, 4, 4, Math.PI * 1.05, TAU * .975); line('#2b211d', 1.7); }
      else if (tipo === 'pisca') L([ex - 4, 3.2, ex, 4, ex + 4, 3.2], '#2b211d', 1.5);
      else if (tipo === 'tonto') { L([ex - 3, -1, ex + 3, 5], '#2b211d', 1.6); L([ex + 3, -1, ex - 3, 5], '#2b211d', 1.6); }
      else { E(ex, 2, 5, 5.9, '#fff'); E(ex, 2.5, 3.9, 4.7, k.olho); E(ex, 3.4, 3, 3, 'rgba(255,255,255,.22)'); E(ex, 2.6, 2.1, 2.8, '#1a1412'); E(ex + 1.4, .6, 1.3, 1.4, '#fff'); E(ex - 1.3, 4.3, .6, .6, '#fff'); g.beginPath(); g.ellipse(ex, 1.6, 5.2, 5.9, 0, Math.PI * 1.1, TAU * .95); line('#3a2a22', 1.1); }
      g.beginPath(); g.ellipse(ex, tipo === 'feliz' ? -6.5 : -5.5, 4.8, 2, 0, Math.PI * 1.1, TAU * .95); line(i ? k.cab : '#a98250', 1.5);
    }
    if (tipo === 'tonto') E(0, 13, 2.6, 2.4, '#8d2f33');
    else if (i || tipo === 'feliz') { Q('M-7 10.500q7 2.800 14 0q-1 7.800-7 7.800t-7-7.800z', '#8d2f33'); Q('M-6.200 11q6.200 2.300 12.400 0l-.7 2.400q-5.500 1.500-11 0z', '#fff'); E(0, 16.6, 3, 1.300, '#e2747a'); }
    else Q('M-4.500 12.800q4.500 3.200 9 0', null, '#a4544a', 1.300);
  });
}
function camiseta(i) {
  const k = LOOK[i], W = 1024, H = 420;
  return tela(W, H, (g) => {
    R(0, 0, W, H, k.camisa); const r = rng(4);
    if (!i) { for (let n = 0; n < 2600; n++) R(r() * W, r() * H, 7, 1.500, n % 2 ? 'rgba(255,255,255,.13)' : 'rgba(50,55,70,.13)'); }
    else for (let n = 0; n < 46; n++) { const x = (n * 173) % W, y = (n * 97) % H; g.save(); g.translate(x, y); g.rotate(r() * 1 - .5); g.scale(1.5, 1.5); g.strokeStyle = '#7f9ad6'; g.lineWidth = 2.200; for (let a = 0; a < 6; a++) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Math.cos(a) * 12, Math.sin(a) * 12 - 6, Math.cos(a) * 18, Math.sin(a) * 18 + 3); g.stroke(); } g.beginPath(); g.moveTo(0, 0); g.lineTo(3, 24); g.stroke(); g.restore(); }
    g.save(); g.translate(W / 2, H * .5);
    if (!i) { // dinossauro arco-íris de bolinhas
      const d = new Path2D('M-120 92l34-54 44-22 30-44 22-58 20-22h72l14 30-12 16-44 8-4 20 36 4 0 16-38 8-20 52 12 40 30 18-40 10-34-30-44-2-16 34-46 2 10-36-22 4z'); g.save(); g.clip(d); ['#e8434f', '#f58a35', '#ffcf3f', '#45c2b0', '#2f6fc4', '#8257c2'].forEach((q, n) => R(-140, -112 + n * 37, 300, 38, q)); g.fillStyle = 'rgba(255,255,255,.38)'; for (let y = -104; y < 120; y += 18) for (let x = -130; x < 150; x += 20) { g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); } g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke(d);
    } else { // jipe branco
      R(-120, -4, 236, 62, '#fff', 12); Q('M-104-2l14-66h96l30 66z', '#fff'); R(-78, -54, 42, 40, k.camisa, 5); Q('M-24-54h24l20 40h-44z', k.camisa); for (const x of [-68, 70]) { E(x, 62, 33, 33, k.camisa); E(x, 62, 27, 27, '#fff'); E(x, 62, 12, 12, k.camisa); } R(-128, 28, 12, 20, '#fff', 3); R(-96, -82, 108, 8, '#fff', 3); T('AVENTURA', 0, -98, 40, '#fff');
    }
    g.restore(); if (i) { R(0, 0, W, 20, '#2c4480'); R(0, 20, W, 7, '#fff'); } else R(0, 0, W, 16, k.manga);
  });
}
function bermuda(i) { const k = LOOK[i]; return tela(256, 256, g => { R(0, 0, 256, 256, k.berm); if (!i) for (let n = 0; n < 11; n++) { const y = n * 25; Q(`M-10 ${y}q40 30 80 4t80 4 80-6 50 6`, null, n % 2 ? k.berm2 : '#2f7f55', 9); } else { R(0, 0, 256, 34, k.berm2); } }); }

function cabelo(i) { // casca sobre a cabeça, com linha do cabelo, mechas e topete
  const g = new THREE.SphereGeometry(1, 48, 30), P = g.attributes.position, v = S();
  for (let n = 0; n < P.count; n++) {
    v.fromBufferAttribute(P, n).normalize(); const a = Math.atan2(v.x, v.z), b = Math.abs(a), sm = (x, y, t) => { t = clamp((t - x) / (y - x), 0, 1); return t * t * (3 - 2 * t); };
    let lim = lerp(i ? .6 : .56, 0, sm(.78, 1.15, b)); lim = lerp(lim, -.5, sm(1.5, 2.1, b)); if (b > 1.18 && b < 1.42) lim -= .14;
    lim += b < 1 ? .035 * Math.sin(a * (i ? 9 : 17) + 1) : .02 * Math.sin(a * 13);
    const d = sm(lim - .02, lim + .1, v.y), topo = sm(.3, 1, v.y); let r = lerp(.93, 1.035 + topo * (i ? .1 : .05), d);
    r += d * (.005 * Math.sin(a * 21 + v.y * 9) + .009 * Math.sin(v.x * 11 + v.z * 8 + v.y * 5));
    if (i) { const q = Math.exp(-((v.x - .22) ** 2) * 5 - (v.y - .72) ** 2 * 9) * sm(.1, .6, v.z) * d; r += q * .2 + d * .018 * Math.sin(v.x * 13 - v.z * 9); }
    P.setXYZ(n, v.x * r, v.y * r, v.z * r * .97);
  }
  g.computeVertexNormals(); return g;
}

const TENIS = [{ cor: '#f7f7f2', det: '#2fae6b', sola: '#ffffff', bico: '#2fae6b' }, { cor: '#e8402f', det: '#ffd23e', sola: '#ffffff', bico: '#f7f7f2' }];
function tenis(i, p, add) { // meia, cano, cabedal, biqueira, sola, cadarço e faixa lateral
  const t = TENIS[i], m = simpl; add(p, cil(.064, .064, .1, 16), m('#fff'), 0, .085, 0); add(p, cil(.082, .092, .075, 18).scale(1, 1, 1.12), m(t.cor), 0, .035, -.005);
  add(p, esf(.1, 20, 14).scale(.9, .66, 1.55), m(t.cor), 0, .002, .055); add(p, esf(.088, 18, 12).scale(.98, .55, .8), m(t.bico), 0, -.012, .15);
  add(p, new THREE.CapsuleGeometry(.088, .13, 6, 18).rotateX(Math.PI / 2).scale(1.06, .36, 1), m(t.sola), 0, -.038, .06); add(p, new THREE.CapsuleGeometry(.09, .13, 4, 18).rotateX(Math.PI / 2).scale(1.05, .1, 1), m(t.det), 0, -.034, .06);
  for (let n = 0; n < 3; n++) add(p, new THREE.CapsuleGeometry(.009, .07, 3, 6).rotateZ(Math.PI / 2 + (n % 2 ? .25 : -.25)), m(i ? '#fff' : t.det), 0, .068 - n * .012, .065 + n * .033);
  for (const q of [-1, 1]) for (const z of [.02, .055]) add(p, new THREE.BoxGeometry(.012, .06, .016).rotateX(.45), m(t.det), q * .09, .01, z);
}

const CH = { // chapéus equipáveis, no espaço da cabeça
  pescador: M => [[new THREE.LatheGeometry([[0, .36], [.16, .35], [.3, .27], [.36, .1], [.38, .03], [.66, -.05], [.67, -.03], [.4, .07]].map(p => new THREE.Vector2(...p)), 30), '#efc76f', 'palha'], [cil(.385, .395, .08, 30).translate(0, .08, 0), '#ef5b3f', 'tecido']],
  bone: () => [[new THREE.SphereGeometry(.43, 28, 12, 0, TAU, 0, Math.PI / 2).scale(1, .86, 1), '#1463a5', 'tecido'], [cil(.3, .3, .035, 26).scale(1, 1, 1.15).translate(0, .03, .36), '#ef5b3f', 'tecido'], [esf(.035).translate(0, .37, 0), '#ef5b3f', 'tecido'], [cil(.1, .1, .03, 20).rotateX(1.25).translate(0, .2, .405), '#ffc533', 'liso']],
  pirata: () => { const s = new THREE.Shape(); s.moveTo(-.58, .1); s.quadraticCurveTo(-.36, .5, 0, .5); s.quadraticCurveTo(.36, .5, .58, .1); s.quadraticCurveTo(0, .2, -.58, .1); const f = new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, curveSegments: 14 }); return [[new THREE.SphereGeometry(.43, 24, 10, 0, TAU, 0, Math.PI / 2).scale(1, .8, 1), '#24262e', 'tecido'], [f.clone().rotateX(-.12).translate(0, -.02, .36), '#2a2d36', 'tecido'], [f.clone().rotateX(.12).translate(0, -.02, -.42), '#24262e', 'tecido'], [esf(.085).scale(1, 1, .5).translate(0, .27, .42), '#fff', 'liso'], [cx(.09, .05, .05).translate(0, .18, .435), '#fff', 'liso'], ...[-1, 1].map(q => [esf(.022).translate(q * .032, .27, .465), '#111', 'liso'])]; },
  faroleiro: () => [[cil(.5, .42, .2, 30).translate(0, .27, 0), '#fff', 'tecido'], [cil(.425, .425, .17, 30).translate(0, .1, 0), '#0d2b4e', 'tecido'], [cil(.33, .33, .03, 26).scale(1, 1, .8).rotateX(.25).translate(0, .01, .3), '#15171d', 'liso'], [esf(.07).scale(1, 1, .5).translate(0, .2, .44), '#ffc533', 'ouro']],
  boto: () => [[new THREE.SphereGeometry(.45, 28, 14, 0, TAU, 0, Math.PI * .56), '#6f8ba3', 'tecido'], [new THREE.ConeGeometry(.15, .34, 10).scale(.35, 1, 1).rotateX(-.5).translate(0, .52, -.08), '#587489', 'tecido'], [esf(.15).scale(1, .6, 1.3).translate(0, .1, .46), '#dbe7ee', 'tecido'], ...[-1, 1].map(q => [esf(.04).translate(q * .19, .2, .38), '#16222e', 'liso'])],
  carnaval: () => [[cil(.36, .33, .52, 30).translate(0, .32, 0), '#7d3cae', 'tecido'], [cil(.58, .58, .035, 34).translate(0, .06, 0), '#7d3cae', 'tecido'], [cil(.345, .345, .1, 30).translate(0, .13, 0), '#ffc533', 'ouro'], ...[0, 1, 2, 3, 4].map(n => [esf(.05).translate(Math.sin(n * 1.2) * .35, .3 + n % 2 * .14, Math.cos(n * 1.2) * .35), ['#3ad0c0', '#ef5b3f', '#ffc533'][n % 3], 'liso']), ...[0, 1, 2].map(n => [new THREE.ConeGeometry(.09, .6, 8).scale(1, 1, .3).rotateZ(-.5 + n * .22).translate(.38, .5 + n * .05, -.06), ['#3ad0c0', '#ffc533', '#ef5b3f'][n], 'tecido'])],
  coroa: () => [[cil(.42, .4, .13, 30, 1).translate(0, .12, 0), '#ffc533', 'ouro'], ...[...Array(9)].flatMap((_, n) => { const a = n * TAU / 9, x = Math.sin(a) * .41, z = Math.cos(a) * .41; return [[new THREE.ConeGeometry(.09, .26, 8).translate(x, .29, z), '#ffc533', 'ouro'], [esf(.05, 10, 8).translate(x, .43, z), n % 2 ? '#ff9fb0' : '#fff', 'liso']]; })]
};

export class Heroi {
  constructor(i, mats) {
    this.i = i; this.mats = mats; const k = LOOK[i], g = this.g = new THREE.Group(), tec = pbr('tecido'), cab = pbr('cabelo'), C = this.corpo = new THREE.Group(); g.add(C);
    const pele = new THREE.MeshPhysicalMaterial({ color: k.pele, roughness: .58, sheen: .5, sheenColor: '#ff9a78', sheenRoughness: .5 }), pano = (map, cor = '#fff') => new THREE.MeshStandardMaterial({ map, color: cor, normalMap: tec.normalMap, normalScale: new THREE.Vector2(.7, .7), roughness: .88 });
    const add = (p, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
    // tronco: camiseta com a estampa virada para a frente (z positivo)
    const tr = this.tronco = new THREE.Group(); tr.position.y = .5; C.add(tr);
    const lat = new THREE.LatheGeometry([[.245, -.03], [.25, .06], [.235, .22], [.215, .34], [.15, .415], [.1, .43]].map(p => new THREE.Vector2(...p)), 30, Math.PI); lat.scale(1, 1, .8); { const u = lat.attributes.uv, P = lat.attributes.position; for (let n = 0; n < u.count; n++) u.setY(n, (P.getY(n) + .03) / .46); } add(tr, lat, pano(camiseta(i)));
    const ber = pano(bermuda(i)); add(tr, cil(.235, .24, .14, 26).scale(1, 1, .8), ber, 0, -.05, 0); add(tr, cil(.085, .1, .14, 14), pele, 0, .45, 0);
    // braços
    const mang = pano(null, k.manga); this.br = [-1, 1].map(q => { const b = new THREE.Group(); b.position.set(q * .215, .35, 0); tr.add(b); add(b, new THREE.CapsuleGeometry(.082, .1, 6, 14), mang, 0, -.05, 0); const c = new THREE.Group(); c.position.y = -.14; b.add(c); add(c, new THREE.CapsuleGeometry(.05, .17, 6, 12), pele, 0, -.07, 0); add(c, esf(.07, 14, 10), pele, 0, -.2, 0); b.q = q; b.ante = c; return b; });
    // pernas
    this.pe = [-1, 1].map(q => { const a = new THREE.Group(); a.position.set(q * .115, .5, 0); C.add(a); add(a, cil(.115, .125, .2, 16), ber, 0, -.07, 0); add(a, new THREE.CapsuleGeometry(.06, .16, 6, 12), pele, 0, -.14, 0); const j = new THREE.Group(); j.position.y = -.235; a.add(j); add(j, new THREE.CapsuleGeometry(.056, .15, 6, 12), pele, 0, -.1, 0); const p = new THREE.Group(); p.position.y = -.225; j.add(p);
      tenis(i, p, add);
      return { a, j, p, q }; });
    // cabeça
    const H = this.cab = new THREE.Group(); H.position.y = .78; tr.add(H); add(H, esf(HC, 30, 22).scale(1, 1, .95), pele);
    for (const q of [-1, 1]) { add(H, esf(.085, 14, 10).scale(.5, 1, .8), pele, q * HC * 1.0, -.03, -.01); add(H, esf(.045, 10, 8).scale(.4, 1, .8), simpl(k.somb), q * HC * 1.085, -.03, .01); }
    add(H, esf(.045, 14, 10).scale(1.05, .8, .8), pele, 0, -.075, HC * .97);
    this.face = {}; for (const t of ['normal', 'pisca', 'feliz', 'tonto']) this.face[t] = rosto(i, t);
    this.fm = new THREE.MeshStandardMaterial({ map: this.face.normal, transparent: true, roughness: .35, polygonOffset: true, polygonOffsetFactor: -2 }); const fa = add(H, new THREE.SphereGeometry(HC * 1.006, 32, 24, Math.PI / 2 - 1.05, 2.1, .75, 1.6).scale(1, 1, .955), this.fm); fa.castShadow = false;
    const hm = new THREE.MeshStandardMaterial({ map: cab.map, normalMap: cab.normalMap, normalScale: new THREE.Vector2(.3, .3), roughness: .6, color: new THREE.Color(k.cab).lerp(new THREE.Color(k.luz), i ? .25 : .55) }); this.cabelo = add(H, cabelo(i).scale(HC, HC, HC), hm);
    // funde as peças de cada osso que usam a mesma superfície: menos desenhos por quadro
    const ossos = []; C.traverse(o => { if (o.isGroup) ossos.push(o); });
    for (const o of ossos) { const lotes = {}; for (const m of [...o.children]) if (m.isMesh && !m.material.map && m.material.color) (lotes[m.material === pele ? 'pele' : 'cor'] ||= []).push(m); for (const t in lotes) { const l = lotes[t]; if (l.length < 2 && t === 'pele') continue; const f = new THREE.Mesh(junta(l.map(m => [m.geometry, t === 'pele' ? '#fff' : m.material.color, m.position.x, m.position.y, m.position.z])), t === 'pele' ? pele : corVert); f.castShadow = f.receiveShadow = true; l.forEach(m => o.remove(m)); o.add(f); } }
    this.hat = null; this.alt = k.alt; g.scale.setScalar(k.alt);
    this.fase = 0; this.yaw = .5; this.esq = 0; this.vEsq = 0; this.t = i * 1.7; this.ar = 0; this.fel = 0; this.incl = 0; this.pitch = 0; this.ult = 0;
  }
  chapeu(id) {
    if (this.hat) { this.cab.remove(this.hat); this.hat = null; } const f = CH[id]; if (!f) return; const h = this.hat = new THREE.Group(), por = {};
    for (const [g, c, m] of f()) (por[m] || (por[m] = [])).push([g, c]); for (const m in por) { const o = new THREE.Mesh(junta(por[m]), this.mats[m]); o.castShadow = true; h.add(o); } h.position.set(0, .15, -.015); h.rotation.x = -.1; this.cab.add(h);
  }
  /* e: {x,y,vx,vy,chao,dir,feliz,tonto,solo(x),olhar} */
  anima(e, dt) {
    const L1 = .235, k = (v) => 1 - Math.exp(-dt * v), sp = Math.abs(e.vx), cor = clamp(sp / 5, 0, 1.15); this.t += dt; const antes = this.fase; this.fase += sp * dt * 2.9 / this.alt;
    this.passo = e.chao && sp > .6 && Math.floor(antes / Math.PI) !== Math.floor(this.fase / Math.PI);
    const alvo = e.olhar !== undefined ? e.olhar : e.dir * lerp(.55, 1.12, clamp(sp / 2, 0, 1)); this.yaw += (alvo - this.yaw) * k(12);
    this.ar += ((e.chao ? 0 : 1) - this.ar) * k(e.chao ? 18 : 12); this.fel += ((e.feliz ? 1 : 0) - this.fel) * k(9);
    const acel = (e.vx - this.ult) / Math.max(dt, .001); this.ult = e.vx; this.incl += (clamp(acel * .012, -.28, .28) - this.incl) * k(7);
    const ramp = e.chao && e.solo ? Math.atan2(e.solo(e.x + .25) - e.solo(e.x - .25), .5) : 0; this.pitch += (ramp - this.pitch) * k(10);
    this.vEsq += (-this.esq * 260 - this.vEsq * 17) * dt; this.esq = clamp(this.esq + this.vEsq * dt, -.3, .25);
    this.g.position.set(e.x, e.y, e.z || 0); this.g.rotation.y = this.yaw; const C = this.corpo; C.scale.set(1 - this.esq * .5, 1 + this.esq, 1 - this.esq * .5);
    const f = Math.sign(this.yaw) || 1, bob = Math.abs(Math.sin(this.fase)) * .05 * cor * (1 - this.ar), resp = Math.sin(this.t * 2.4) * .006 * (1 - cor), pulo = this.fel * (e.chao ? Math.abs(Math.sin(this.t * 7)) * .12 : 0);
    C.position.y = -.03 * cor + pulo; const tr = this.tronco; tr.position.y = .5 + bob + resp; tr.rotation.x = cor * .16 + this.incl * f - this.pitch * f * .35 - this.ar * clamp(e.vy * .012, -.16, .16); tr.rotation.z = Math.sin(this.fase) * .05 * cor; tr.rotation.y = Math.sin(this.fase) * .14 * cor;
    this.cab.rotation.x = -tr.rotation.x * .7 + Math.sin(this.t * 1.3) * .025; this.cab.rotation.y = -this.yaw * .28 + Math.sin(this.t * .7) * .07 * (1 - cor); this.cab.rotation.z = -tr.rotation.z + Math.sin(this.t * .9) * .025 + (e.tonto ? Math.sin(this.t * 22) * .15 : 0);
    for (const b of this.br) { const s = Math.sin(this.fase + (b.q > 0 ? 0 : Math.PI)) * cor; b.rotation.x = lerp(s * .95, -.5, this.ar) * (1 - this.fel); b.rotation.z = b.q * lerp(lerp(.13, 1.5, this.ar * .8), 2.6 + Math.sin(this.t * 14) * .2, this.fel); b.ante.rotation.x = -lerp(.25 + cor * .9, .2, Math.max(this.ar, this.fel)); }
    for (const p of this.pe) {
      const ph = this.fase + (p.q > 0 ? Math.PI : 0); let fz = Math.cos(ph) * .3 * cor, fy = Math.max(0, -Math.sin(ph)) * .17 * cor;
      if (e.chao && e.solo) fy += clamp((e.solo(e.x + f * fz * .9) - e.y) / this.alt, -.16, .2); // pé acompanha o terreno
      fz = lerp(fz, p.q * .16, this.ar); fy = lerp(fy, p.q > 0 ? .2 : .1, this.ar); fy -= pulo;
      const dy = .5 + bob - fy - .05, d = clamp(Math.hypot(fz, dy), .1, L1 * 2 - .004), a = Math.atan2(fz, dy), i = Math.acos(d / 2 / L1); p.a.position.y = .5 + bob; p.a.rotation.x = -(a + i); p.j.rotation.x = 2 * i; p.p.rotation.x = -(a + i) * -1 - 2 * i - this.pitch * f * (1 - this.ar) + Math.max(0, -Math.sin(ph)) * .5 * cor;
    }
    const pis = this.t % 3.6 < .13, q = e.tonto ? 'tonto' : e.feliz ? 'feliz' : pis ? 'pisca' : 'normal'; if (this.fm.map !== this.face[q]) this.fm.map = this.face[q];
  }
  pancada(v) { this.vEsq -= v; }
}
const corVert = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 });
const sc = {}; const simpl = c => sc[c] || (sc[c] = new THREE.MeshStandardMaterial({ color: c, roughness: .6 }));
