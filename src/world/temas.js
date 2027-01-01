/* O que muda de uma fase para outra: chão, construções, plantas, horizonte, céu e luz. */
import * as THREE from 'three';
import { CORES, casa, lampiao, palmeira, arvore, gradil } from './landmarks.js';
import { pedras } from './lugares.js';

const VERDE = ['#6f9a3f', '#5f8a38', '#84ab4c', '#94b85a'], IPE = ['#f5b81e', '#ffcc3d', '#e0a012'];
/* estrutura atrás das plataformas: esteios, paredes e cobertura */
function galpao(k, c, y, w, h, { m = 'madeira', cor, teto = 'palha', tcor = '#e8c888', par = '#d9b184', vao }) {
  for (const q of [-.5, 0, .5]) for (const z of [-1.9, -4.6]) k.cil(c + q * (w - .4), y, z, .1, .12, h, 'madeira', '#b08a5c', 8); k.cx(c, y, -4.5, w, h, .16, m, cor || par); if (!vao) { k.cx(c, y, -3.2, w * .96, 1.1, 2.4, m, par); k.cx(c, y + 1.1, -3.2, w, .1, 2.6, 'madeira', '#f0d0a0'); }
  k.telhado(w + .4, 1.25, 3.6, c, y + h, -1.45, tcor, teto);
}
const andaime = (k, c, y, w, h) => { const A = '#ffb92e', n = Math.round(w / 2.6); for (let i = 0; i <= n; i++) for (const z of [-1.9, -3.6]) k.cil(c - w / 2 + w * i / n, y, z, .06, .06, h + .8, 'liso', A, 8); for (let j = 0; j * 1.85 < h; j++) for (let i = 0; i < n; i++) { const a = c - w / 2 + w * i / n, b = a + w / n, Y = y + j * 1.85; k.barra(a, Y + .1, -1.9, b, Y + 1.8, -1.9, .035, 'liso', A); k.barra(a, Y + 1.85, -1.9, b, Y + 1.85, -1.9, .045, 'liso', A); } k.cx(c, y, -3.7, w, 1.5, .06, 'liso', '#2f7fb8'); k.cx(c, y + .55, -3.66, w, .25, .06, 'liso', '#fff'); };
const granito = ['#b0a89e', '#9c948b', '#c2bab0', '#8d867e'];
const blocos = (k, r, a, b, y, z, n, s) => { for (let i = 0; i < (b - a) * n; i++) k.inst('bloco', granito[Math.floor(r() * 4)], a + r() * (b - a), y + r() * .25, z + (r() - .5) * 1.6, { s: s * (.7 + r() * .7), ry: r() * 6, rx: r() * .8, rz: r() * .5 }); };

/* plat: tábua das plataformas; torre: o que fica atrás; fundo: preenche trechos livres; poste: ao longo do caminho.
   luz e ceu: [com névoa, limpo] e cores do céu em linear */
export const TEMAS = {
  centro: {
    topo: 'calcada', topoC: '#fff', lado: 'cantaria', ladoC: '#fff', guia: ['cantaria', '#e6dfd2'], pedras: true, prof: 15.5, mato: ['#a8cc60', '#bdd468'], plat: ['madeira', '#d9b080', true], som: 'pedra',
    torre: null, fundo: null, poste: null, serras: undefined, barcos: 21,
    luz: { fog: ['#8f86a6', '#f2ab72'], dens: [.026, .006], sol: ['#b4bde6', '#ffc587'], forca: [1.9, 4], agua: ['#3c6478', '#2f8f94'] }
  },
  morro: {
    topo: 'grama', topoC: '#fff', lado: 'terra', ladoC: '#b08a68', guia: ['madeira', '#b98a5a'], prof: 15.5, mato: ['#8fb850', '#a8cc60'], tufo: 1, plat: ['madeira', '#d0a070', true], som: 'terra',
    torre: (k, c, y, w, h) => galpao(k, c, y, w, h, { par: '#c99a68', tcor: '#fff', teto: 'telha' }),
    fundo(k, r, a, b, y) { for (let px = a + 1; px < b - .5; px += 2.1) { const z = -6 - r() * 5.5, q = r(); if (y < 8 && q < .28) k.em(px, y, -6.8 - r(), 0, .82, () => casa(k, 3.4, 3.3, 3.6, CORES[Math.floor(r() * CORES.length)])); else if (q < .8) arvore(k, px, y, z, .85 + r() * .55, r, r() < .14 ? IPE : VERDE); else palmeira(k, px, y, z, .9 + r() * .4, r); if (r() < .4) pedras(k, r, px, y, -4.1 - r() * 1.4, 2, 1.6, .55); } },
    poste(k, r, x, y, n) { k.cil(x, y, -2.9, .06, .08, 2.3, 'madeira', '#a8804e', 8); k.cx(x + .28, y + 1.75, -2.85, 1, .3, .07, 'madeira', '#e0b47c'); if (n % 2) { k.cil(x, y + 2.3, -2.9, .13, .09, .32, 'luz', '#fff', 8); k.cil(x, y + 2.62, -2.9, .02, .2, .16, 'ferro', '#9aa', 8); } },
    serras: [[-92, 15, '#7f9f78', .03], [-64, 8, '#8fae72', .05]], barcos: 30, cidade: true,
    luz: { fog: ['#8a93a8', '#f4c48c'], dens: [.036, .009], sol: ['#b6c6e2', '#ffd59a'], forca: [2, 4], agua: ['#47707f', '#3c9aa8'] }, ceu: { alto: '#3f86c8', meio: '#f6c07a', hor: '#ffe2a6', faixa: '#c6b4b4', azul: '#73b2de' }
  },
  margrosso: {
    topo: 'areia', topoC: '#fff0d0', lado: 'areia', ladoC: '#e2c390', guia: null, prof: 13, mato: null, plat: ['madeira', '#e6c090', false], som: 'areia', praia: 'areia',
    torre: (k, c, y, w, h) => galpao(k, c, y, w, h, { par: '#4fb5c4', cor: '#f6e6c4', m: 'madeira' }),
    fundo(k, r, a, b, y) { const C = ['#ef5b3f', '#ffc533', '#2a86d0', '#3fb58a', '#ff8fb0']; for (let px = a + 1.4; px < b - .6; px += 2.7 + r()) { const q = r(), z = -4.3 - r() * 4.5; if (q < .66) { const c = C[Math.floor(r() * 5)]; k.inst('gsol', c, px, y, z, { rz: (r() - .5) * .16, s: 1.05 }); k.inst('cadeira', '#fff', px - .75, y, z + .3, { ry: .25 }); k.inst('cadeira', c, px + .7, y, z + .4, { ry: -.25 }); } else if (q < .86) palmeira(k, px, y, z - 2, 1.05 + r() * .35, r); else { k.cil(px, y, z, .5, .62, .5, 'areia', '#f2d6a0', 14); k.cil(px, y + .5, z, .2, .3, .5, 'areia', '#f2d6a0', 12); k.esf(px + 1, y + .25, z + .7, .25, 'liso', C[Math.floor(r() * 5)]); } } },
    poste(k, r, x, y, n) { k.cil(x, y, -2.95, .05, .06, 3, 'madeira', '#fff', 8); k.cx(x + .55, y + 2.3, -2.95, 1, .6, .03, 'pano', ['#ef5b3f', '#ffc533', '#1463a5', '#3fb58a'][n % 4]); },
    serras: [[-95, 9, '#7ea58a', .02]], barcos: 34,
    luz: { fog: ['#8fa0b2', '#ffd9a2'], dens: [.026, .006], sol: ['#bccbe6', '#ffdca6'], forca: [2.2, 4.1], agua: ['#4a7c8c', '#25a5b0'] }, ceu: { alto: '#2f86cc', meio: '#ffd08a', hor: '#fff0c4', faixa: '#bcd0d6', azul: '#63b8e2' }
  },
  gi: {
    topo: 'areia', topoC: '#ffe8bc', lado: 'areia', ladoC: '#d9b278', guia: null, prof: 14, mato: ['#b9bc62', '#a7b866'], tufo: 1, plat: ['madeira', '#cdb394', true], som: 'areia', praia: 'areia',
    torre: (k, c, y, w, h) => galpao(k, c, y, w, h, { par: '#c7b299', cor: '#b9a68e', tcor: '#d8b880', vao: true }),
    fundo(k, r, a, b, y) { for (let px = a + 2; px < b - 1; px += 4.2) { const z = -7.5 - r() * 3; k.esf(px, y - .5, z, 2.9 + r() * 1.7, 'areia', r() < .5 ? '#ffe3b0' : '#f8d9a0', { sy: .38 + r() * .2, sz: .62 }); for (let i = 0; i < 9; i++) k.inst('capim', ['#b9bc62', '#a7b866', '#cfc874'][i % 3], px + (r() - .5) * 3.6, y + .05, -4 - r() * 1.7, { s: .8 + r() * .7, ry: r() * 6 }); if (r() < .3) pedras(k, r, px + 1.5, y, -4.6, 3, 2, .7); } },
    poste(k, r, x, y, n) { for (let i = 0; i < 3; i++) k.inst('mourao', '#d8c0a0', x + i * 1.2, y - .15, -2.9, { rz: (r() - .5) * .1, s: .85 }); },
    serras: [[-90, 12, '#c79a68', .03], [-60, 6, '#e8c084', .045]], barcos: 44,
    luz: { fog: ['#9a8fa6', '#ffbe82'], dens: [.028, .0065], sol: ['#c2bfe0', '#ffbd78'], forca: [2, 4.2], agua: ['#4a6b82', '#3b93a4'] }, ceu: { alto: '#3a6fb4', meio: '#ff9a56', hor: '#ffd28a', faixa: '#d99a8c', azul: '#7fa6cc' }
  },
  ponte: {
    topo: 'asfalto', topoC: '#fff', lado: 'cantaria', ladoC: '#e8eef0', guia: ['liso', '#fff'], prof: 8.6, mato: null, plat: ['ferro', '#ffb92e', true], som: 'pedra', fino: true, subida: 4,
    torre: andaime,
    fundo(k, r, a, b, y) { for (let px = a + .5; px < b - .5; px += 2.4) { k.cx(px + 1.1, y + .004, -3.9, 1.3, .02, .16, 'liso', '#ffe27a'); } if (r() < .5) for (let i = 0; i < 3; i++) k.inst('cone', '#fff', a + 1.5 + i * .9, y, -3.1); },
    poste(k, r, x, y, n) { k.cil(x, y, -5.3, .08, .13, 6, 'ferro', '#dfe6ea', 8); k.barra(x, y + 6, -5.3, x, y + 6.35, -4, .05, 'ferro', '#dfe6ea'); k.cx(x, y + 6.3, -3.9, .28, .1, .6, 'luz', '#fff'); }, passo: 11,
    serras: [[-90, 18, '#7f92b4', .03], [-64, 8, '#8aa88a', .045]], barcos: 14,
    luz: { fog: ['#8893ac', '#ffc79c'], dens: [.026, .006], sol: ['#b9c6e8', '#ffcb9a'], forca: [2, 4], agua: ['#456a84', '#3a8fae'] }, ceu: { alto: '#3a78bc', meio: '#ffb080', hor: '#ffdcb0', faixa: '#dbb0b4', azul: '#7fb4dc' }
  },
  molhes: {
    topo: 'cantaria', topoC: '#fff', lado: 'rocha', ladoC: '#cfc6ba', guia: ['rocha', '#d8d0c6'], prof: 12, mato: null, plat: ['madeira', '#c9a884', false], som: 'pedra', praia: 'rocha',
    torre: (k, c, y, w, h) => galpao(k, c, y, w, h, { par: '#d9704f', cor: '#4f9fb4', teto: 'telha', tcor: '#fff' }),
    fundo(k, r, a, b, y) { blocos(k, r, a, b, y, -4.6, 1.1, 1.15); blocos(k, r, a, b, y - .2, -7.2, .9, 1.5); if (b - a > 6 && r() < .5) { const px = a + 2 + r() * (b - a - 4), c = ['#e8b23e', '#4f9fb4', '#d9704f', '#7fb58a'][Math.floor(r() * 4)]; k.cx(px, y, -6, 3, 2.3, 2.4, 'madeira', c); k.telhado(3, .8, 2.4, px, y + 2.3, -4.8); k.porta(px - .7, y, -4.78, '#fff', c, .68); k.janela(px + .75, y + .8, -4.78, '#fff', c, .6); } },
    poste(k, r, x, y, n) { k.cil(x, y, -2.95, .16, .2, .8, 'liso', n % 2 ? '#e23c2a' : '#2d9a4b', 10); k.cil(x, y + .8, -2.95, .1, .1, .24, 'luz', '#fff', 8); if (n % 3 === 0) { for (let i = 0; i < 6; i++) k.barra(x + 1 + i * .3, y + 1.35, -3.2, x + 1.1 + i * .3, y + .25, -3, .012, 'liso', '#fff'); k.barra(x + .9, y + 1.35, -3.2, x + 2.7, y + 1.35, -3.2, .035, 'madeira', '#c9a070'); k.barra(x + .9, y, -3.2, x + .9, y + 1.4, -3.2, .045, 'madeira', '#c9a070'); k.barra(x + 2.7, y, -3.2, x + 2.7, y + 1.4, -3.2, .045, 'madeira', '#c9a070'); } },
    serras: [[-88, 13, '#7fa88a', .03], [-62, 6, '#93b57c', .05]], barcos: 12,
    luz: { fog: ['#84989f', '#ffd29a'], dens: [.027, .006], sol: ['#b4cbe0', '#ffd29a'], forca: [2, 4], agua: ['#3f6c78', '#1f95a0'] }, ceu: { alto: '#3884bc', meio: '#ffc488', hor: '#ffe6b4', faixa: '#c2c0b8', azul: '#70b6d2' }
  },
  farol: {
    topo: 'grama', topoC: '#fff', lado: 'rocha', ladoC: '#b8a08c', guia: ['rocha', '#cdb8a4'], prof: 14, mato: ['#9db465', '#b2bc68'], tufo: 1, plat: ['madeira', '#c9a070', false], som: 'terra', praia: 'rocha',
    torre: (k, c, y, w, h) => { k.em(c, y, -1.78, 0, 1, () => casa(k, w, Math.min(h, 5.4), 3.4, ['#fbf7ec', '#2c6e9e'], { semAlto: true })); },
    fundo(k, r, a, b, y) { for (let px = a + 1; px < b - .8; px += 2.4) { const q = r(); if (q < .55) pedras(k, r, px, y, -5 - r() * 4, 3, 2.4, .7 + r() * .9, ['#a08d7c', '#8d7b6c', '#b5a390']); else if (q < .7 && b - a > 5) k.em(px, y, -7.4, 0, .9, () => casa(k, 3.8, 3.1, 3.2, ['#fbf7ec', CORES[Math.floor(r() * 6)][1]])); for (let i = 0; i < 6; i++) k.inst('capim', ['#9db465', '#b2bc68', '#c8b868'][i % 3], px + (r() - .5) * 2.4, y, -3.4 - r() * 2, { s: .7 + r() * .6, ry: r() * 6 }); } },
    poste(k, r, x, y, n) { for (let i = 0; i < 3; i++) k.inst('mourao', '#fff', x + i * 1.2, y, -2.95); if (n % 2) { k.cil(x, y + 1.1, -2.95, .12, .09, .32, 'luz', '#fff', 8); } },
    serras: [[-98, 11, '#5f5a78', .025], [-70, 7, '#8a7a68', .05]], barcos: 40,
    luz: { fog: ['#4f4c70', '#e88f6c'], dens: [.032, .0065], sol: ['#8f98d8', '#ffab74'], forca: [1.5, 3.7], agua: ['#2c4468', '#33719a'] }, ceu: { alto: '#1a2f66', meio: '#f0806a', hor: '#ffbe80', faixa: '#8d6a9c', azul: '#3f5f9c', estrelas: 1 }
  }
};
export { gradil, lampiao };
