/* Lê a sequência de trechos de js/data.js e devolve a fase pronta: colisão, itens, bichos e cenário. */
import * as THREE from 'three';
import { Kit } from './kit.js';
import { PONTOS, CORES, casa, lampiao, palmeira, arvore, gradil, horizonte } from './landmarks.js';
import { Prop } from './props.js';
import { tela } from '../engine/textures.js';

const TAM = { F: 7, G: 2.4, u: 4.5, d: 4.5, P: 10, C: 8, B: 8, S: 6, M: 7.5, H: 6.5, K: 4.5, D: 7.5, X: 5.5, O: 11 };
export const AGUA = -1.35;

export function montar(def, mats, q, dif) {
  const r = rng(41), k = new Kit(mats), L = { segs: [], plats: [], itens: [], bichos: [], perigos: [], molas: [], portoes: [], bandeiras: [], caixas: [], pontos: [], vistas: [], grupo: new THREE.Group(), def };
  let x = -14, y = 0; const buraco = [2.3, 2.8, 3.2][dif], livres = [], it = (t, a, b, e = 0) => L.itens.push({ t, x: a, y: b, n: L.itens.length, e });
  const chao = (w, y1 = y) => { const u = L.segs[L.segs.length - 1]; if (u && u.x1 === x && u.y0 === u.y1 && y1 === y && u.y1 === y) u.x1 += w; else L.segs.push({ x0: x, x1: x + w, y0: y, y1 }); };
  const conchas = (a, b, h = .55, n = 4) => { for (let i = 0; i < n; i++) it('concha', lerp(a, b, n > 1 ? i / (n - 1) : .5), y + h); }, lixo = a => it('lixo', a, y + .32, Math.floor(r() * 4));
  const varanda = (a, w, h, telha) => { // plataforma presa ao sobrado
    L.plats.push({ x0: a, x1: a + w, y: y + h }); const c = a + w / 2;
    if (telha) { k.cx(c, y + h - .12, -.45, w, .12, 2.7, 'telha'); k.cx(c, y + h - .24, -.45, w + .06, .12, 2.76, 'madeira', '#c9a070'); } else { k.cx(c, y + h - .16, -.45, w, .16, 2.7, 'madeira', '#d9b080'); k.cx(c, y + h - .2, .88, w + .06, .2, .08, 'liso', '#fffaf0'); gradil(k, c, y + h, .84, w); for (const z of [-1.5]) gradil(k, c, y + h, z, w); }
    for (const s of [a + .3, a + w - .3]) k.barra(s, y + h - .2, .5, s, y + h - 1.1, -1.72, .05, 'ferro', '#778');
  };
  const sobrado = (w, h, n) => { const cr = CORES[Math.floor(r() * CORES.length)], c = x + w / 2 + 1; k.em(c, y, -1.78, 0, 1, () => { casa(k, w, h, 4, cr, { semAlto: true }); }); return [c, cr]; };
  chao(14); x += 14; // respiro antes do início
  for (const t of ('F ' + def.t + ' F').split(/\s+/)) {
    const a = x, l = t[0] === '*' ? (PONTOS[t.slice(1)][0] || 8) : t === 'G' ? buraco : TAM[t], m = a + l / 2;
    if (t !== 'G' && t !== 'M') { const y1 = y + (t === 'u' ? 1.15 : t === 'd' ? -1.15 : 0); chao(l, y1); if ('FCBHXDud'.includes(t)) livres.push([a, a + l, Math.min(y, y1)]); if (t === 'u' || t === 'd') { for (let i = 0; i < 3; i++) it('concha', a + 1 + i * 1.2, lerp(y, y1, (1 + i * 1.2) / l) + .55); y = y1; } } else L.vistas.push(m);
    if (t[0] === '*') { const id = t.slice(1); L.pontos.push({ id, x: m, y }); k.em(m, y, id === 'marco' || id === 'anita' ? -3.6 : -5.6, 0, 1, () => PONTOS[id][1](k)); if (id === 'casario') livres.push([a, a + l, y]); conchas(a + 1.5, a + l - 1.5, .55, 4); if (l > 9) lixo(m + 1.5); }
    ({
      F() { conchas(a + 1, a + 4, .55, 3); lixo(a + 5.5); },
      G() { for (let i = 0; i < 3; i++) it('concha', a + l * (i + .5) / 3, y + 1.5 + (i === 1 ? .45 : 0)); },
      P() { const [, c] = sobrado(8, 5.4); varanda(a + 1.6, 3, 1.9); varanda(a + 5.4, 3, 3.7); k.porta(a + 3.1, y + 1.9, -1.76, c[1], '#fff', .8); k.porta(a + 6.9, y + 3.7, -1.76, c[1], '#fff', .6); it('estrela', a + 3.1, y + 2.7); it('estrela', a + 6.3, y + 4.5); it('estrela', a + 7.5, y + 4.5); lixo(a + 5); conchas(a + 1, a + 3, .55, 2); },
      O() { const [, c] = sobrado(9, 6); varanda(a + 1, 2.8, 1.9); varanda(a + 4.5, 2.6, 3.7); varanda(a + 7.6, 2.8, 5.4, true); k.porta(a + 2.4, y + 1.9, -1.76, c[1], '#fff', .8); k.porta(a + 5.8, y + 3.7, -1.76, c[1], '#fff', .7); it('estrela', a + 2.4, y + 2.7); it('estrela', a + 5.8, y + 4.5); it('dourado', a + 9, y + 6.4); lixo(a + 6); },
      C() { L.bichos.push({ t: 'siri', x: m, y, a: a + 1, b: a + l - 1, d: 1 }); conchas(a + 2, a + l - 2, 1.5, 4); lixo(a + l - 1.2); },
      B() { L.bichos.push({ t: 'gaivota', x: m, y: y + 1.9, y0: y + 1.9, a: a + .5, b: a + l - .5, d: -1 }); conchas(a + 1.5, a + l - 1.5, .55, 4); if (r() < .6) lixo(m); },
      S() { const g = Prop.sombrinha(mats); g.position.set(m, y, 0); L.grupo.add(g); L.molas.push({ x: m, y: y + 1.62, g, q: 0 }); for (let i = 0; i < 3; i++) it('estrela', m - .9 + i * .9, y + 4.5 + (i === 1 ? .7 : 0)); conchas(a + .6, a + 1.2, .55, 1); },
      M() { if (!dif) { const p = { x0: a + 1.3, x1: a + l - 1.3, y: y - .05 }; L.plats.push(p); k.cx((p.x0 + p.x1) / 2, p.y - .3, 0, l - 2.6, .3, 2.2, 'madeira', '#d0a878'); for (const z of [-.9, .9]) for (const e of [p.x0 + .2, p.x1 - .2]) k.cil(e, AGUA - 1, z, .1, .1, y - AGUA + .8, 'madeira', '#8a6a48', 8); } else { const g = Prop.bateira('#1463a5'); g.scale.set(.72, .72, 1.5); L.grupo.add(g); L.plats.push({ x0: a + .6, x1: a + 3, w: 2.4, y: y - .1, mov: [a + .3, a + l - 2.7], g, f: r() * 3 }); } for (let i = 0; i < 4; i++) it('concha', a + 1.2 + i * 1.7, y + 1.3); },
      H() { L.perigos.push({ x: m, y, f: r() * 6 }); for (const e of [-1, 0, 1]) it('concha', m + e * .7, y + 1.9 - Math.abs(e) * .5); lixo(a + l - 1); },
      K() { L.bandeiras.push({ x: m, y }); },
      D() { L.portoes.push({ x: a + 5.6, y, placas: [a + 2, a + 4], aberto: false, h: 0 }); conchas(a + 6.2, a + 7, .55, 2); },
      X() { L.caixas.push({ x: m, y: y + 2.55, tipo: ['ima', 'escudo', 'asa'][L.caixas.length % 3] }); lixo(m + 1.6); },
      u() {}, d() {}
    }[t] || (() => {}))(); x += l;
  }
  chao(14); x += 14; L.ini = 0; L.fim = x - 15.5; L.larg = x;
  L.solo = (px, tol = 0) => { let o = null; for (const s of L.segs) { if (s.x0 - tol > px) break; if (px <= s.x1 + tol) { const v = lerp(s.y0, s.y1, clamp((px - s.x0) / (s.x1 - s.x0), 0, 1)); o = o === null ? v : Math.max(o, v); } } return o; };

  /* chão: laje com o topo inclinado nas rampas, cais de pedra e paralelepípedos soltos */
  for (const s of L.segs) {
    const w = s.x1 - s.x0, cm = (s.x0 + s.x1) / 2, incl = (g, h) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getY(i) > 0) P.setY(i, lerp(s.y0, s.y1, P.getX(i) / w + .5) - h); else P.setY(i, h ? -4 : lerp(s.y0, s.y1, P.getX(i) / w + .5) - .12); g.computeVertexNormals(); return g; };
    k.geo(incl(new THREE.BoxGeometry(w, 1, 15.5, 1, 1, 1).toNonIndexed(), .12), 'cantaria', '#fff', cm, 0, -5.35); k.geo(incl(new THREE.BoxGeometry(w, 1, 15.4, Math.max(1, Math.round(w / 8)), 1, 1).toNonIndexed(), 0), 'calcada', '#fff', cm, q.pedras ? -.045 : 0, -5.3);
    const a = Math.atan2(s.y1 - s.y0, w); k.geo(new THREE.BoxGeometry(Math.hypot(w, s.y1 - s.y0), .2, .36), 'cantaria', '#e6dfd2', cm, (s.y0 + s.y1) / 2 - .06, 2.34, { rz: a }); k.geo(new THREE.BoxGeometry(Math.hypot(w, s.y1 - s.y0), .22, .3), 'cantaria', '#d8d0c2', cm, (s.y0 + s.y1) / 2 - .04, -2.5, { rz: a });
    if (q.pedras) { let j = 0; for (let z = -2.2; z < 2.1; z += .285, j++) for (let px = s.x0 + .2 + (j % 2) * .2; px < s.x1 - .1; px += .4) { const v = .5 + r() * .26; k.inst('paralelo', new THREE.Color(v * 1.06, v, v * .92), px, lerp(s.y0, s.y1, (px - s.x0) / w) - .045 - r() * .012, z, { rz: a, ry: (r() - .5) * .09 }); } }
    for (let i = 0; i < w * 1.3 * q.mato; i++) { const px = s.x0 + r() * w, f = r() < .5; k.inst('mato', f ? '#a8cc60' : '#bdd468', px, lerp(s.y0, s.y1, (px - s.x0) / w) - .02, f ? 2.1 + r() * .1 : -2.75 - r() * .3, { s: .6 + r() * .6, ry: r() * 6 }); }
  }
  /* casario de fundo nas partes sem ponto turístico; canais e praças abrem a vista da lagoa */
  let n = 0; for (const [a, b, yy] of livres) { let px = a + .2; while (px < b - 3) { const w = Math.min(b - px - .1, 3.9 + r() * 2.6); if (w < 3) break; const h = r() < .45 ? 5.5 + r() * .5 : 3.7 + r() * .3; k.em(px + w / 2, yy, -6.4 - r() * .5, 0, 1, () => { k.cx(0, -.6, -2.5, w, .65, 5, 'cantaria', '#bbb'); casa(k, w, h, 5, CORES[(n * 3 + Math.floor(r() * 2)) % CORES.length]); }); n++; px += w + .12; } }
  let alt = 0; for (let px = 3; px < L.larg - 16; px += 8.5) { const s = L.solo(px); const placa = (v, m) => L.pontos.some(p => p.id !== 'casario' && Math.abs(p.x - v) < m); if (s === null || L.portoes.some(p => Math.abs(p.x - px) < 2) || placa(px, 3.6)) continue; lampiao(k, px, s, -2.95); if (r() < .6) { const e = px + 1.1; if (L.solo(e) !== null) { const g = L.solo(e); k.inst('vaso', '#e09a78', e, g, -2.95); for (let i = 0; i < 9; i++) k.inst(i < 4 ? 'mato' : 'flor', i < 4 ? '#6f9c48' : ['#ff5f8a', '#ffd23e', '#fff'][alt % 3], e + (r() - .5) * .35, g + .38 + r() * .28 * (i > 3), -2.95 + (r() - .5) * .3, { s: 1, ry: r() * 6 }); } }
    const e = px + 8.5, s2 = L.solo(e); if (s2 !== null && !placa(px + 2, 5) && !placa(px + 6.5, 5)) { const Y = z => lerp(s, s2, z) + 3.5 - Math.sin(z * Math.PI) * .6; for (let i = 0; i < 12; i++) { k.barra(lerp(px, e, i / 12), Y(i / 12), -2.95, lerp(px, e, (i + 1) / 12), Y((i + 1) / 12), -2.95, .012, 'liso', '#fff'); if (i) k.inst('bandeira', ['#ef5b3f', '#ffc533', '#1463a5', '#fff', '#3f9b46'][i % 5], lerp(px, e, i / 12), Y(i / 12) - .2, -2.95); } } alt++; }
  for (const s of L.segs) for (let px = s.x0 + 1.5; px < s.x1 - 1; px += 7 + r() * 5) { const z = -11.6, g = L.solo(px); if (livres.some(([a, b]) => px > a - 1 && px < b + 1)) continue; r() < .55 ? palmeira(k, px, g, z, 1 + r() * .35, r) : arvore(k, px, g, z, 1, r, r() < .5 ? ['#f5b81e', '#ffcc3d', '#e0a012'] : ['#6f9a3f', '#5f8a38', '#84ab4c']); }
  L.grupo.add(k.fecha(tela), horizonte(mats, L.larg));
  for (let i = 0, bx = 10; bx < L.larg; bx += 21, i++) { const b = Prop.bateira(['#ef5b3f', '#1463a5', '#ffc533', '#2f8f5a'][i % 4]); b.position.set(bx, AGUA - .15, -18 - (i * 7) % 16); b.rotation.y = .4 + i; b.scale.setScalar(1.3); b.flut = i; L.grupo.add(b); (L.barcos || (L.barcos = [])).push(b); }
  L.tri = k.tri; return L;
}
