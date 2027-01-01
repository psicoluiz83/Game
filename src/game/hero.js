/* Personagens em 3D montados a partir do perfil que cada criança escolhe (js/data.js).
   Animação procedural: pernas com IK de dois ossos, que assentam o pé na rampa. */
import * as THREE from 'three';
import { tela, pbr } from '../engine/textures.js';
import { junta } from '../world/kit.js';

const HC = .36; // raio da cabeça
const esf = (r, a = 20, b = 16) => new THREE.SphereGeometry(r, a, b), cil = (a, b, h, s = 18) => new THREE.CylinderGeometry(a, b, h, s), cx = (a, b, c) => new THREE.BoxGeometry(a, b, c), tor = (r, t, a = 8, b = 22) => new THREE.TorusGeometry(r, t, a, b);
const S = (x, y, z) => new THREE.Vector3(x, y, z), escuro = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

function rosto(pf, tipo) { // desenhado em textura transparente
  const cor = pf.cabelo === 'careca' ? '#5a4030' : CABCOR[pf.corCab][0], olho = OLHOS[pf.olho], menina = pf.g === 'menina', boca = pf.pele > 5 ? '#6e2428' : '#a4544a';
  return tela(512, 390, (g, w, h) => {
    g.translate(w / 2, h / 2 - 8); g.scale(12.2, 12.2); const uau = tipo === 'uau', susto = tipo === 'susto';
    for (const q of [-1, 1]) {
      const ex = q * 8.3, r = g.createRadialGradient(q * 13, 9, 0, q * 13, 9, 4.5), a = pf.pele > 4 ? '190,60,50' : '238,100,85'; r.addColorStop(0, `rgba(${a},${uau ? .55 : .4})`); r.addColorStop(1, `rgba(${a},0)`); g.fillStyle = r; g.fillRect(q * 13 - 5, 4, 10, 10);
      if (tipo === 'feliz') { g.beginPath(); g.arc(ex, 4, 4, Math.PI * 1.05, TAU * .975); line('#1d1512', 1.7); }
      else if (tipo === 'pisca') L([ex - 4, 3.2, ex, 4, ex + 4, 3.2], '#1d1512', 1.5);
      else if (tipo === 'tonto') { L([ex - 3, -1, ex + 3, 5], '#1d1512', 1.6); L([ex + 3, -1, ex - 3, 5], '#1d1512', 1.6); }
      else { const k = uau ? 1.16 : susto ? 1.1 : 1, pi = susto ? .66 : 1; E(ex, 2, 5 * k, 5.9 * k, '#fff'); E(ex, 2.5, 3.9 * k * pi, 4.7 * k * pi, olho); E(ex, 3.4, 3 * pi, 3 * pi, 'rgba(255,255,255,.22)'); E(ex, 2.6, 2.1 * pi, 2.8 * pi, '#120c0a'); if (uau) estrela(ex + 1, .8, 1.9, '#fff'); else { E(ex + 1.4, .6, 1.3, 1.4, '#fff'); E(ex - 1.3, 4.3, .6, .6, '#fff'); } g.beginPath(); g.ellipse(ex, 1.6, 5.2 * k, 5.9 * k, 0, Math.PI * 1.1, TAU * .95); line('#2a1c16', 1.1); }
      if (menina && tipo !== 'tonto') for (const d of [0, 1]) L([ex + q * (4 + d * .5), -1 + d * 2.4, ex + q * (6.4 + d * .5), -2.6 + d * 2.2], '#1d1512', 1);
      g.beginPath(); g.ellipse(ex, uau ? -7.6 : tipo === 'feliz' ? -6.5 : -5.5, 4.8, 2, susto ? q * .28 : 0, Math.PI * 1.1, TAU * .95); line(escuro(cor, .95), 1.5);
    }
    if (tipo === 'tonto' || susto) E(0, 13.4, susto ? 2 : 2.6, susto ? 1.7 : 2.4, '#8d2f33');
    else if (uau) { E(0, 13.6, 3.6, 4.2, '#8d2f33'); E(0, 16, 2.4, 1.5, '#e2747a'); }
    else if (tipo === 'feliz') { Q('M-7 10.500q7 2.800 14 0q-1 7.800-7 7.800t-7-7.800z', '#8d2f33'); Q('M-6.200 11q6.200 2.300 12.400 0l-.7 2.400q-5.500 1.500-11 0z', '#fff'); E(0, 16.6, 3, 1.300, '#e2747a'); }
    else { Q('M-5 12q5 4.400 10 0', null, boca, 1.4); }
  });
}
const DINO = 'M-120 92l34-54 44-22 30-44 22-58 20-22h72l14 30-12 16-44 8-4 20 36 4 0 16-38 8-20 52 12 40 30 18-40 10-34-30-44-2-16 34-46 2 10-36-22 4z';
function camiseta(pf) {
  const c1 = PANOS[pf.camisa], claro = new THREE.Color(c1).getHSL({}).l > .62, tinta = claro ? '#1463a5' : '#fff', W = 1024, H = 420;
  return tela(W, H, g => {
    R(0, 0, W, H, c1); const r = rng(4); for (let n = 0; n < 900; n++) R(r() * W, r() * H, 7, 1.5, n % 2 ? 'rgba(255,255,255,.07)' : 'rgba(20,25,40,.06)');
    if (pf.estampa === 'listras') for (let y = 40; y < H; y += 78) R(0, y, W, 34, tinta);
    g.save(); g.translate(W / 2, H * .5); ({
      boto() { E(0, 84, 128, 17, claro ? '#8fd6e8' : 'rgba(255,255,255,.5)'); boto(0, -4, 2.9, -.3); },
      farol() { for (const q of [-1, 1]) Pg([0, -96, q * 190, -140, q * 190, -50], claro ? 'rgba(255,190,40,.55)' : 'rgba(255,230,120,.55)'); Pg([-34, 112, -22, -70, 22, -70, 34, 112], '#fffdf6'); for (const y of [-36, 22, 80]) Pg([-28 - (y + 36) * .05, y + 26, -25 - (y + 36) * .05, y, 25 + (y + 36) * .05, y, 28 + (y + 36) * .05, y + 26], '#e24d30'); R(-19, -110, 38, 40, '#ffe27a', 3); Q('M-28-108q4-30 28-32q24 2 28 32z', '#c33f2e'); },
      dino() { const d = new Path2D(DINO); g.save(); g.clip(d); ['#e8434f', '#f58a35', '#ffcf3f', '#45c2b0', '#2f6fc4', '#8257c2'].forEach((q, n) => R(-140, -112 + n * 37, 300, 38, q)); g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(d); },
      estrela() { estrela(0, 6, 104, claro ? '#f08a1c' : '#ffd23e', 0); estrela(-176, -60, 30, tinta); estrela(176, 60, 30, tinta); },
      coracao() { coracao(0, 20, 8.6, claro ? '#e24d30' : '#fff'); coracao(-170, -40, 2.4, tinta); coracao(170, 60, 2.4, tinta); },
      flor() { for (let i = 0; i < 6; i++) { const a = i * TAU / 6; E(Math.cos(a) * 58, Math.sin(a) * 58, 44, 44, i % 2 ? '#ff8fb8' : '#ffb3cf'); } E(0, 0, 38, 38, '#ffc533'); E(-10, -8, 8, 8, '#fff3c4'); },
      bola() { E(0, 0, 104, 104, '#fff'); g.strokeStyle = '#22303c'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 104, 0, TAU); g.stroke(); const v = [...Array(5)].map((_, i) => [Math.sin(i * TAU / 5) * 40, -Math.cos(i * TAU / 5) * 40]); Pg(v.flat(), '#22303c'); v.forEach(([x, y]) => L([x, y, x * 2.5, y * 2.5], '#22303c', 7)); }
    }[pf.estampa] || (() => {}))(); g.restore(); R(0, 0, W, 16, escuro(c1, .8));
  });
}
function cabelo(tipo) { // casca sobre a cabeça, com linha do cabelo, mechas e volume
  const g = new THREE.SphereGeometry(1, 48, 30), P = g.attributes.position, v = S(), top = tipo === 'topete', afro = tipo === 'crespo' ? 1 : tipo === 'cachos' ? .32 : 0, comp = !['curto', 'topete', 'crespo'].includes(tipo);
  for (let n = 0; n < P.count; n++) {
    v.fromBufferAttribute(P, n).normalize(); const a = Math.atan2(v.x, v.z), b = Math.abs(a), sm = (x, y, t) => { t = clamp((t - x) / (y - x), 0, 1); return t * t * (3 - 2 * t); };
    let lim = lerp(top ? .6 : comp ? .5 + .1 * Math.cos(a * 2 + .6) : .56, 0, sm(.78, 1.15, b)); lim = lerp(lim, comp ? -.72 : -.5, sm(1.5, 2.1, b)); if (!comp && b > 1.18 && b < 1.42) lim -= .14;
    lim += b < 1 ? .035 * Math.sin(a * (top ? 9 : comp ? 7 : 17) + 1) : .02 * Math.sin(a * 13);
    const d = sm(lim - .02, lim + .1, v.y), topo = sm(.3, 1, v.y); let r = lerp(.93, 1.035 + topo * (top ? .1 : .05), d); r += d * (.005 * Math.sin(a * 21 + v.y * 9) + .009 * Math.sin(v.x * 11 + v.z * 8 + v.y * 5));
    if (afro) r += d * afro * (.3 * sm(-.5, .25, v.y) + .035 * Math.sin(v.x * 17) * Math.sin(v.y * 15 + 1) * Math.sin(v.z * 16));
    if (top) { const q = Math.exp(-((v.x - .22) ** 2) * 5 - (v.y - .72) ** 2 * 9) * sm(.1, .6, v.z) * d; r += q * .2 + d * .018 * Math.sin(v.x * 13 - v.z * 9); }
    P.setXYZ(n, v.x * r, v.y * r, v.z * r * .97);
  }
  g.computeVertexNormals(); return g;
}
/* mechas fora da casca: [geometria, é elástico?, é volume no topo?] */
function mechas(t) {
  const m = []; if (t === 'longo') { m.push([esf(1, 26, 20).scale(.345, .46, .2).translate(0, -.2, -.2)]); for (const q of [-1, 1]) m.push([esf(1, 14, 12).scale(.1, .33, .13).translate(q * .32, -.16, -.03)]); }
  if (t === 'cachos') for (let i = 0; i < 26; i++) { const a = Math.PI + (i % 13 - 6) * .34, n = i < 13 ? 0 : 1; m.push([esf(.105, 10, 8).translate(Math.sin(a) * (.36 + n * .03), -.02 - n * .17 + Math.sin(i * 5) * .025, Math.cos(a) * (.34 + n * .02))]); }
  if (t === 'rabo') { for (let i = 0; i < 6; i++) m.push([esf([.11, .15, .16, .145, .11, .065][i], 14, 10).translate(0, .2 - i * .095 - i * i * .006, -.4 - Math.sin(i * .6) * .12)]); m.push([tor(.095, .035).rotateX(.5).translate(0, .22, -.37), 1]); }
  if (t === 'trancas') for (const q of [-1, 1]) { for (let i = 0; i < 6; i++) m.push([esf(.083 - i * .005, 12, 9).scale(1, .9, .9).translate(q * (.355 + Math.sin(i * .5) * .03 + (i % 2) * .018), -.1 - i * .098, .03 - i * .004)]); m.push([tor(.05, .026).rotateX(1.57).translate(q * .385, -.63, .01), 1]); m.push([esf(.05, 10, 8).scale(1, 1.3, 1).translate(q * .385, -.71, .01)]); }
  if (t === 'coques') for (const q of [-1, 1]) { m.push([esf(.165, 18, 14).translate(q * .25, .36, -.04), 0, 1]); m.push([tor(.12, .03).rotateX(1.57).rotateZ(-q * .6).translate(q * .19, .27, -.04), 1, 1]); } return m;
}
function tenis(cor, det, add, p) { // meia, cano, cabedal, biqueira, sola, cadarço e faixa lateral
  const m = simpl; add(p, cil(.064, .064, .1, 16), m('#fff'), 0, .085, 0); add(p, cil(.082, .092, .075, 18).scale(1, 1, 1.12), m(cor), 0, .035, -.005);
  add(p, esf(.1, 20, 14).scale(.9, .66, 1.55), m(cor), 0, .002, .055); add(p, esf(.088, 18, 12).scale(.98, .55, .8), m(det), 0, -.012, .15);
  add(p, new THREE.CapsuleGeometry(.088, .13, 6, 18).rotateX(Math.PI / 2).scale(1.06, .36, 1), m('#fff'), 0, -.038, .06); add(p, new THREE.CapsuleGeometry(.09, .13, 4, 18).rotateX(Math.PI / 2).scale(1.05, .1, 1), m(det), 0, -.034, .06);
  for (let n = 0; n < 3; n++) add(p, new THREE.CapsuleGeometry(.009, .07, 3, 6).rotateZ(Math.PI / 2 + (n % 2 ? .25 : -.25)), m(det), 0, .068 - n * .012, .065 + n * .033);
  for (const q of [-1, 1]) for (const z of [.02, .055]) add(p, new THREE.BoxGeometry(.012, .06, .016).rotateX(.45), m(det), q * .09, .01, z);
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
  constructor(i, mats) { this.i = i; this.mats = mats; this.g = new THREE.Group(); this.fase = 0; this.yaw = .5; this.esq = 0; this.vEsq = 0; this.t = i * 1.7; this.ar = 0; this.fel = 0; this.incl = 0; this.pitch = 0; this.ult = 0; this.curva = 0; this.pla = 0; this.veste(perfil(i)); }
  /* monta ou remonta o personagem com o perfil escolhido */
  veste(pf) {
    if (this.corpo) { this.g.remove(this.corpo); for (const t of this.texs) t.dispose(); this.corpo.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    this.pf = pf; this.hat = null; const { i, g } = this, tec = pbr('tecido'), cab = pbr('cabelo'), C = this.corpo = new THREE.Group(); g.add(C); this.texs = [];
    const tx = t => { this.texs.push(t); return t; }, cp = PELES[pf.pele][0], pele = new THREE.MeshPhysicalMaterial({ color: cp, roughness: .58, sheen: pf.pele > 4 ? .25 : .5, sheenColor: '#ff9a78', sheenRoughness: .5 }), pano = (map, cor = '#fff') => new THREE.MeshStandardMaterial({ map, color: cor, normalMap: tec.normalMap, normalScale: new THREE.Vector2(.7, .7), roughness: .88 });
    const add = (p, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
    const cam = PANOS[pf.camisa], bx = PANOS[pf.corB], cad = pf.cadeira, calca = pf.baixo === 'calca';
    const tr = this.tronco = new THREE.Group(); tr.position.y = .5; C.add(tr);
    const lat = new THREE.LatheGeometry([[.245, -.03], [.25, .06], [.235, .22], [.215, .34], [.15, .415], [.1, .43]].map(p => new THREE.Vector2(...p)), 30, Math.PI); lat.scale(1, 1, .8); { const u = lat.attributes.uv, P = lat.attributes.position; for (let n = 0; n < u.count; n++) u.setY(n, (P.getY(n) + .03) / .46); } add(tr, lat, pano(tx(camiseta(pf))));
    if (pf.baixo === 'saia') { add(tr, cil(.245, .36, .25, 26).scale(1, 1, .86), simpl(bx), 0, -.1, 0); add(tr, cil(.362, .368, .03, 26).scale(1, 1, .86), simpl('#fff'), 0, -.215, 0); } else add(tr, cil(.235, .24, .14, 26).scale(1, 1, .8), simpl(bx), 0, -.05, 0); add(tr, cil(.085, .1, .14, 14), pele, 0, .45, 0);
    const mang = simpl(escuro(cam, .9)); this.br = [-1, 1].map(q => { const b = new THREE.Group(); b.position.set(q * .215, .35, 0); tr.add(b); add(b, new THREE.CapsuleGeometry(.082, .1, 6, 14), mang, 0, -.05, 0); const c = new THREE.Group(); c.position.y = -.14; b.add(c); add(c, new THREE.CapsuleGeometry(.05, .17, 6, 12), pele, 0, -.07, 0); add(c, esf(.07, 14, 10), pele, 0, -.2, 0); b.q = q; b.ante = c; return b; });
    const perna = calca ? simpl(bx) : pele, coxa = pf.baixo === 'saia' ? pele : simpl(bx), ct = PANOS[pf.tenis], dt = ['#ffffff', '#ffc533', '#2fae6b'][pf.tenis % 3];
    this.pe = [-1, 1].map(q => { const a = new THREE.Group(); a.position.set(q * .115, .5, 0); C.add(a); add(a, cil(.115, .125, .2, 16).scale(pf.baixo === 'saia' ? .62 : 1, 1, pf.baixo === 'saia' ? .62 : 1), coxa, 0, -.07, 0); add(a, new THREE.CapsuleGeometry(calca ? .078 : .06, .16, 6, 12), perna, 0, -.14, 0); const j = new THREE.Group(); j.position.y = -.235; a.add(j); add(j, new THREE.CapsuleGeometry(calca ? .074 : .056, .15, 6, 12), perna, 0, -.1, 0); const p = new THREE.Group(); p.position.y = -.225; j.add(p); tenis(ct, ct === dt ? '#1463a5' : dt, add, p); return { a, j, p, q }; });
    const H = this.cab = new THREE.Group(); H.position.y = .78; tr.add(H); add(H, esf(HC, 30, 22).scale(1, 1, .95), pele);
    for (const q of [-1, 1]) { add(H, esf(.085, 14, 10).scale(.5, 1, .8), pele, q * HC, -.03, -.01); add(H, esf(.045, 10, 8).scale(.4, 1, .8), simpl(PELES[pf.pele][1]), q * HC * 1.085, -.03, .01); } add(H, esf(.045, 14, 10).scale(1.05, .8, .8), pele, 0, -.075, HC * .97);
    this.face = {}; for (const t of ['normal', 'pisca', 'feliz', 'tonto', 'uau', 'susto']) this.face[t] = tx(rosto(pf, t));
    this.fm = new THREE.MeshStandardMaterial({ map: this.face.normal, transparent: true, roughness: .35, polygonOffset: true, polygonOffsetFactor: -2 }); const fa = add(H, new THREE.SphereGeometry(HC * 1.006, 32, 24, Math.PI / 2 - 1.05, 2.1, .75, 1.6).scale(1, 1, .955), this.fm); fa.castShadow = false;
    const [c1, c2] = CABCOR[pf.corCab], hm = new THREE.MeshStandardMaterial({ map: cab.map, normalMap: cab.normalMap, normalScale: new THREE.Vector2(.3, .3), roughness: .6, color: new THREE.Color(c1).lerp(new THREE.Color(c2), .35) }); this.cabelo = null; this.volume = null;
    if (pf.cabelo !== 'careca') { this.cabelo = add(H, cabelo(pf.cabelo).scale(HC, HC, HC), hm); for (const topo of [0, 1]) { const l = mechas(pf.cabelo).filter(x => !!x[2] === !!topo); if (!l.length) continue; const gr = new THREE.Group(); H.add(gr); const fio = l.filter(x => !x[1]), ela = l.filter(x => x[1]); if (fio.length) { const o = add(gr, junta(fio.map(x => [x[0], '#fff'])), hm); o.geometry.deleteAttribute('color'); } for (const x of ela) add(gr, x[0], simpl(bx === '#ffffff' ? '#ef5b3f' : bx)); if (topo) this.volume = gr; } }
    if (pf.oculos) { const a = simpl('#2b3140'), o = []; for (const q of [-1, 1]) { o.push([tor(.088, .012, 8, 24).translate(q * .112, .0, .375), '#fff']); o.push([cx(.012, .012, .36).translate(q * .215, .012, .2), '#fff']); } o.push([cx(.05, .014, .014).translate(0, .012, .385), '#fff']); const m = add(H, junta(o), a); m.geometry.deleteAttribute('color'); }
    if (pf.audio) for (const q of [-1, 1]) { add(H, new THREE.CapsuleGeometry(.032, .07, 4, 10).rotateX(.3).translate(q * .375, .045, -.055), simpl('#33b5b0')); add(H, tor(.05, .009, 6, 14).rotateY(1.57).translate(q * .4, -.01, -.01), simpl('#fff')); }
    if (pf.girassol) { add(tr, tor(.15, .016, 6, 24).scale(1, 1.55, 1).rotateX(-.16).translate(0, .24, .185), simpl('#2f8f4a')); for (let n = 0; n < 7; n++) { const a = n * TAU / 7; add(tr, esf(.026, 8, 6).translate(Math.cos(a) * .046, Math.cos(0) * .02 + Math.sin(a) * .046, .235), simpl('#ffc533')); } add(tr, esf(.03, 8, 6).translate(0, .02, .25), simpl('#5b3820')); }
    this.rodas = null; if (cad) { const k = this.cadeira = new THREE.Group(), fr = simpl(cam === '#2b3140' ? '#e24d30' : '#2b3140'), me = simpl('#c4ccd4'); C.add(k); add(k, cx(.5, .06, .44).translate(0, .37, -.02), fr); add(k, cx(.5, .42, .05).translate(0, .6, -.27), fr); for (const q of [-1, 1]) { add(k, cil(.018, .018, .5, 8).translate(q * .24, .66, -.28), me); add(k, cil(.018, .018, .22, 8).rotateX(1.2).translate(q * .24, .89, -.36), me); add(k, cil(.018, .018, .34, 8).rotateX(-.5).translate(q * .2, .26, .22), me); add(k, tor(.065, .025, 8, 14).rotateY(1.57).translate(q * .2, .08, .2), fr); } add(k, cx(.36, .025, .16).translate(0, .13, .36), me);
      this.rodas = [-1, 1].map(q => { const r = new THREE.Group(); r.position.set(q * .32, .3, -.06); k.add(r); const raios = []; for (let n = 0; n < 6; n++) raios.push([cil(.008, .008, .54, 5).rotateX(n * Math.PI / 6), '#dfe5ea']); add(r, junta([[tor(.285, .03, 10, 30).rotateY(1.57), '#23272e'], [tor(.25, .012, 6, 26).rotateY(1.57).translate(q * .035, 0, 0), PANOS[pf.corB]], [cil(.05, .05, .07, 14).rotateZ(1.57), PANOS[pf.corB]], ...raios]), corVert); return r; }); } else this.cadeira = null;
    // pandorga para planar
    const pa = this.pand = new THREE.Group(); { const q = [['#ef5b3f', 1, 1], ['#ffc533', -1, 1], ['#1463a5', -1, -1], ['#3fb58a', 1, -1]].map(([c, a, b]) => { const t = new THREE.BufferGeometry(); const o = [0, b * .5, 0, a * .62, 0, -.1, 0, 0, .07]; t.setAttribute('position', new THREE.Float32BufferAttribute(a * b > 0 ? o.slice(3, 6).concat(o.slice(0, 3), o.slice(6)) : o, 3)); t.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1], 2)); t.computeVertexNormals(); return [t, c]; }); const m = add(pa, junta(q), corDupla); m.castShadow = false; for (const x of [-1, 1]) add(pa, cil(.007, .007, .5, 4).rotateZ(x * .5).translate(x * .13, -.28, .05), simpl('#fff')); } pa.position.y = 1.78; pa.rotation.x = -.9; pa.visible = false; C.add(pa);
    // funde as peças de cada osso que usam a mesma superfície: menos desenhos por quadro
    const ossos = []; C.traverse(o => { if (o.isGroup) ossos.push(o); });
    for (const o of ossos) { const lotes = {}; for (const m of [...o.children]) if (m.isMesh && !m.material.map && m.material.color && !m.material.vertexColors) (lotes[m.material === pele ? 'pele' : 'cor'] ||= []).push(m); for (const t in lotes) { const l = lotes[t]; if (l.length < 2 && t === 'pele') continue; const f = new THREE.Mesh(junta(l.map(m => [m.geometry, t === 'pele' ? '#fff' : m.material.color, m.position.x, m.position.y, m.position.z])), t === 'pele' ? pele : corVert); f.castShadow = f.receiveShadow = true; l.forEach(m => { o.remove(m); m.geometry.dispose(); }); o.add(f); } }
    this.alt = alturaDe(pf.idade); g.scale.setScalar(this.alt); this.ck = clamp(1.1 - (pf.idade - 3) * .024, .84, 1.1); H.scale.setScalar(this.ck); this.chapeu(Save.d.hat[i]);
  }
  chapeu(id) {
    this.hatId = id; if (this.hat) { this.cab.remove(this.hat); this.hat = null; } const f = CH[id], tem = !!f; if (this.volume) this.volume.visible = !tem; if (this.cabelo) this.cabelo.scale.setScalar(tem && this.pf.cabelo === 'crespo' ? .86 : 1); if (!tem) return; const h = this.hat = new THREE.Group(), por = {};
    for (const [g, c, m] of f()) (por[m] || (por[m] = [])).push([g, c]); for (const m in por) { const o = new THREE.Mesh(junta(por[m]), this.mats[m]); o.castShadow = true; h.add(o); } h.position.set(0, .15, -.015); h.rotation.x = -.1; this.cab.add(h);
  }
  /* e: {x,y,vx,vy,chao,dir,feliz,tonto,solo(x),olhar,giro,desl,pisao,plana,toca,uau,susto} */
  anima(e, dt) {
    const L1 = .235, k = v => 1 - Math.exp(-dt * v), sp = Math.abs(e.vx), desl = e.desl > 0 ? 1 : 0, cor = desl ? 0 : clamp(sp / 5, 0, 1.15); this.t += dt; const antes = this.fase; this.fase += sp * dt * 2.9 / this.alt;
    this.passo = e.chao && !desl && sp > .6 && Math.floor(antes / Math.PI) !== Math.floor(this.fase / Math.PI);
    const alvo = e.olhar !== undefined ? e.olhar : e.dir * lerp(.55, 1.12, clamp(sp / 2, 0, 1)), vira = alvo - this.yaw; this.yaw += vira * k(12); this.curva += (clamp(vira * .22, -.3, .3) - this.curva) * k(10);
    this.ar += ((e.chao ? 0 : 1) - this.ar) * k(e.chao ? 18 : 12); this.fel += ((e.feliz || e.toca > 0 ? 1 : 0) - this.fel) * k(e.toca > 0 ? 18 : 9); this.pla += ((e.plana ? 1 : 0) - this.pla) * k(12);
    const acel = (e.vx - this.ult) / Math.max(dt, .001); this.ult = e.vx; this.incl += (clamp(acel * .014, -.36, .36) - this.incl) * k(8);
    const ramp = e.chao && e.solo ? Math.atan2(e.solo(e.x + .25) - e.solo(e.x - .25), .5) : 0; this.pitch += (ramp - this.pitch) * k(10);
    this.vEsq += (-this.esq * 260 - this.vEsq * 15) * dt; this.esq = clamp(this.esq + this.vEsq * dt, -.34, .3); const est = this.esq + (e.chao ? 0 : clamp(Math.abs(e.vy) * .008, 0, .11)) * (1 - this.pla); // estica com a velocidade no ar
    const gi = e.giro > 0 ? (1 - e.giro / .46) : 0, roda = gi * (2 - gi) * TAU * 2; this.g.position.set(e.x, e.y, e.z || 0); this.g.rotation.y = this.yaw + roda * e.dir; const C = this.corpo; C.scale.set(1 - est * .55, 1 + est, 1 - est * .55); const f = Math.sign(this.yaw) || 1;
    C.rotation.z = -this.curva * .8; C.rotation.x = this.rodas ? -this.pitch * f * .8 * Math.abs(Math.sin(this.yaw)) : desl * -.55; if (this.rodas) for (const r of this.rodas) r.rotation.x += e.vx * f * dt / .3 / this.alt;
    const sent = !!this.rodas, bob = sent ? 0 : Math.abs(Math.sin(this.fase)) * .05 * cor * (1 - this.ar), resp = Math.sin(this.t * 2.4) * .006 * (1 - cor), pulo = this.fel * (e.chao ? Math.abs(Math.sin(this.t * 7)) * (sent ? .05 : .12) : 0);
    C.position.y = -.03 * cor * (sent ? 0 : 1) + pulo - desl * .1; const tr = this.tronco; tr.position.y = .5 + bob + resp; tr.rotation.x = cor * .16 * (sent ? .7 : 1) + this.incl * f - (sent ? 0 : this.pitch * f * .35) - this.ar * clamp(e.vy * .012, -.16, .16) + (e.pisao ? .5 : 0); tr.rotation.z = sent ? 0 : Math.sin(this.fase) * .05 * cor; tr.rotation.y = sent ? 0 : Math.sin(this.fase) * .14 * cor;
    this.cab.rotation.x = -tr.rotation.x * .7 + Math.sin(this.t * 1.3) * .025; this.cab.rotation.y = -this.yaw * .28 + Math.sin(this.t * .7) * .07 * (1 - cor); this.cab.rotation.z = -tr.rotation.z + Math.sin(this.t * .9) * .025 + (e.tonto ? Math.sin(this.t * 22) * .15 : 0);
    for (const b of this.br) { const s = Math.sin(sent ? this.fase * .7 : this.fase + (b.q > 0 ? 0 : Math.PI)) * cor; b.rotation.x = lerp(s * (sent ? .6 : .95) - (sent ? .2 : 0), -.5, this.ar) * (1 - this.fel) * (1 - this.pla); b.rotation.z = b.q * lerp(lerp(lerp(.13, sent ? .7 : 1.5, this.ar * .8), 2.6 + Math.sin(this.t * 14) * .2, this.fel), 2.85, this.pla); if (gi) b.rotation.z = b.q * 1.55; b.ante.rotation.x = -lerp(.25 + cor * .9, .2, Math.max(this.ar, this.fel, this.pla)); }
    this.pand.visible = this.pla > .2; if (this.pand.visible) { this.pand.scale.setScalar(this.pla); this.pand.rotation.z = Math.sin(this.t * 3) * .12; }
    for (const p of this.pe) {
      if (sent) { p.a.position.y = .46; p.a.rotation.x = -1.32; p.j.rotation.x = 1.2; p.p.rotation.x = .12; continue; }
      const ph = this.fase + (p.q > 0 ? Math.PI : 0); let fz = Math.cos(ph) * .3 * cor, fy = Math.max(0, -Math.sin(ph)) * .17 * cor; if (desl) { fz = p.q > 0 ? .42 : .3; fy = p.q > 0 ? .16 : .02; }
      if (e.chao && e.solo && !desl) fy += clamp((e.solo(e.x + f * fz * .9) - e.y) / this.alt, -.16, .2); // pé acompanha o terreno
      fz = lerp(fz, p.q * .16, this.ar); fy = lerp(fy, e.pisao ? .26 : p.q > 0 ? .2 : .1, this.ar); fy -= pulo;
      const dy = .5 + bob - fy - .05, d = clamp(Math.hypot(fz, dy), .1, L1 * 2 - .004), a = Math.atan2(fz, dy), i = Math.acos(d / 2 / L1); p.a.position.y = .5 + bob; p.a.rotation.x = -(a + i); p.j.rotation.x = 2 * i; p.p.rotation.x = -(a + i) * -1 - 2 * i - this.pitch * f * (1 - this.ar) + Math.max(0, -Math.sin(ph)) * .5 * cor;
    }
    const q = e.tonto ? 'tonto' : e.uau > 0 ? 'uau' : e.feliz || e.toca > 0 ? 'feliz' : e.susto ? 'susto' : this.t % 3.6 < .13 ? 'pisca' : 'normal'; if (this.fm.map !== this.face[q]) this.fm.map = this.face[q];
  }
  pancada(v) { this.vEsq -= v; }
}
const corVert = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 }), corDupla = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .7, side: THREE.DoubleSide, emissive: '#fff', emissiveIntensity: .04 });
const sc = {}; const simpl = c => sc[c] || (sc[c] = new THREE.MeshStandardMaterial({ color: c, roughness: .6 }));
