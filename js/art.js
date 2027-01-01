'use strict';
/* Todos os desenhos do jogo. Origem dos objetos: centro da base, y para cima é negativo. */
const P = { noite: '#0d2b4e', azul: '#1463a5', mar: '#0fa3a3', ocre: '#ffc533', coral: '#ef5b3f', cal: '#fffaf0', telha: '#c8553a', folha: '#3f9b46', pedra: '#8f8a86' };
let c; // contexto atual
const Art = {
  cache: {},
  use(ctx) { c = ctx; },
  /* guarda um desenho pesado em bitmap */
  spr(key, w, h, fn, x, y, s = 1) {
    let b = this.cache[key];
    if (!b) {
      b = this.cache[key] = document.createElement('canvas'); b.width = w * 2; b.height = h * 2;
      const old = c; c = b.getContext('2d'); c.scale(2, 2); c.translate(w / 2, h - 4); c.lineJoin = c.lineCap = 'round'; fn(); c = old;
    }
    c.drawImage(b, x - w / 2 * s, y - (h - 4) * s, w * s, h * s);
  }
};
const fill = (k) => { c.fillStyle = k; c.fill(); };
const line = (k, w) => { c.strokeStyle = k; c.lineWidth = w; c.stroke(); };
const R = (x, y, w, h, k, r = 0) => { c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); fill(k); };
const E = (x, y, rx, ry, k, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); fill(k); };
const Pg = (p, k) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); fill(k); };
const L = (p, k, w) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); line(k, w); };
const Q = (d, k, s, w) => { const p = new Path2D(d); if (k) { c.fillStyle = k; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w || 2; c.stroke(p); } };
const T = (t, x, y, s, k, al = 'center', o) => { c.font = `800 ${s}px Grandstander, "Trebuchet MS", sans-serif`; c.textAlign = al; if (o) { c.lineJoin = 'round'; c.strokeStyle = o; c.lineWidth = s / 4; c.strokeText(t, x, y); } c.fillStyle = k; c.fillText(t, x, y); };

/* ---------- os irmãos ---------- */
const LOOK = [
  { pele: '#f6cfae', somb: '#e5b08c', cab: '#c99a58', luz: '#e4bd7c', olho: '#6f93ab', camisa: '#a9adb5', manga: '#969aa3', berm: '#4fae74', berm2: '#dfe6dc', alt: 1 },
  { pele: '#f0bf97', somb: '#dca077', cab: '#4a2f22', luz: '#6b4733', olho: '#5b3620', camisa: '#3f5fa8', manga: '#34508f', berm: '#8fdcba', berm2: '#5cbf95', alt: .84 }
];
/* a: {t tempo, run 0..1, air, face 1/-1, feliz, tonto, hat, braco} */
function hero(i, x, y, s, a = {}) {
  const k = LOOK[i], t = a.t || 0, run = a.run || 0, sw = Math.sin(t * 15) * run, S = s * k.alt;
  c.save(); c.translate(x, y); c.scale(S * (a.face || 1), S); c.lineCap = c.lineJoin = 'round';
  const bob = run ? Math.abs(Math.sin(t * 15)) * -3 : Math.sin(t * 3) * .8; if (a.tonto) c.rotate(Math.sin(t * 25) * .12);
  // pernas
  const leg = (px, q) => {
    c.save(); c.translate(px, -21); c.rotate(a.air ? q * .55 : q * sw * .8);
    R(-4.5, 0, 9, 18, k.pele, 4);
    const t = i ? ['#e8402f', '#ffd23e', '#f7f7f2'] : ['#f7f7f2', '#2fae6b', '#2fae6b']; // tênis: cabedal, detalhe, biqueira
    R(-4.5, 10, 9, 5, '#fff', 2); Q('M-5.500 14h10q7 1 8 7h-18z', t[0], '#00000022', .8); Q('M8 16.500q4 1 4.500 4.500h-6z', t[2]); R(-6, 20, 19, 3, '#fff', 1.5); L([-1, 20, 1, 15.500], t[1], 1.6); L([2, 20, 4, 15.500], t[1], 1.6);
    c.restore();
  };
  leg(-6.5, -1); leg(6.5, 1);
  c.translate(0, bob);
  const arm = (px, q, col) => { // braço
    c.save(); c.translate(px, -44); c.rotate(a.feliz ? q * -2.5 : a.air ? q * -1.5 : a.braco && q > 0 ? -1.6 : -sw * q * .9 + q * -.15);
    R(-3.5, 2, 7, 21, k.pele, 3.5); E(0, 23, 4.3, 4.3, k.pele); R(-5, -3, 10, 12, col, 4); c.restore();
  };
  arm(-13, -1, k.manga);
  // bermuda
  R(-13, -29, 26, 11, k.berm, 4); if (!i) { Q('M-10-27q4 5 8 1M0-22q4-5 9-1M-11-20q3-3 6 0', null, k.berm2, 2); } else { R(-13, -29, 26, 3, k.berm2, 2); L([-1, -27, -2, -22], '#fff', 1.2); }
  // camiseta
  Q('M-12-50q12 5 24 0l3 24q-15 4-30 0z', k.camisa);
  if (!i) { // dinossauro arco-íris
    c.save(); c.beginPath(); c.clip(new Path2D('M-9-29l3-5 4-2 3-4 2-5 6 0 1 3-4 1 0 2 3 1-4 2-2 5 1 3-3 0-2-2-3 0 0 2z'));
    ['#e8434f', '#f58a35', '#ffcf3f', '#45c2b0', '#2f6fc4', '#8257c2'].forEach((q, n) => R(-10, -46 + n * 3, 20, 3.2, q)); c.restore();
  } else { // jipe branco e palmeiras
    Q('M-9-45q2-3 4 0M5-46q2-2 4 0', null, '#8ea8de', 1.3); L([-5, -50, 0, -45, 5, -50], '#fff', 1.6);
    Q('M-8-32v-5h3l2-4h6l2 4h4v5z', '#fff'); R(-1, -40, 4, 3, k.camisa); E(-4, -32, 2.3, 2.3, '#fff'); E(5, -32, 2.3, 2.3, '#fff'); E(-4, -32, 1, 1, k.camisa); E(5, -32, 1, 1, k.camisa);
  }
  arm(13, 1, k.camisa);
  // cabeça
  c.translate(0, -72);
  R(-5, 16, 10, 9, k.somb, 3);
  E(-20, 3, 4.5, 6, k.pele); E(20, 3, 4.5, 6, k.pele); E(20, 3, 2, 3, k.somb);
  c.beginPath(); c.moveTo(-20, -4); c.bezierCurveTo(-21, 26, 21, 26, 20, -4); c.bezierCurveTo(20, -28, -20, -28, -20, -4); fill(k.pele);
  // olhos
  const pis = (t % 3.4) < .12 && !a.feliz;
  for (const q of [-1, 1]) {
    const ex = q * 8 + 2;
    if (a.feliz) { c.beginPath(); c.arc(ex, 4, 4, Math.PI, TAU); line('#2b211d', 2.4); }
    else if (pis) L([ex - 4, 3, ex + 4, 3], '#2b211d', 2.2);
    else { E(ex, 2, 5, 5.8, '#fff'); E(ex + 1, 2.4, 3.7, 4.5, k.olho); E(ex + 1.2, 2.6, 2, 2.7, '#1d1715'); E(ex + 2.2, .8, 1.3, 1.3, '#fff'); }
    c.beginPath(); c.ellipse(ex, -6, 4.4, 2, 0, Math.PI * 1.1, TAU * .96); line(i ? k.cab : '#b08a55', 1.9);
    E(q * 13 + 1, 9, 3.6, 2.3, 'rgba(238,110,95,.28)');
  }
  E(3, 7.5, 2.3, 1.6, k.somb);
  if (i || a.feliz) { Q('M-5 11q7 3 14 0q-1 8-7 8t-7-8z', '#8d2f33'); Q('M-4 11.4q6 2.4 12 0l-.6 2.3q-5.4 1.6-10.8 0z', '#fff'); } else Q('M-2 13.5q4.500 3 9 0', null, '#a4544a', 2);
  // cabelo
  if (i) { // castanho, com topete para o lado
    Q('M-22 3q-4-28 14-32q10-5 20-1q13 4 10 33q-3-4-3-10q-6-3-8-9q-10 6-24 5q-5 5-6 14q-2 2-3 0z', k.cab);
    Q('M-13-22q10-8 22-3M-8-17q9 0 15-4', null, k.luz, 2);
  } else { // loiro curtinho, com franja leve
    Q('M-21 1q-4-25 9-29q12-5 23 0q13 5 10 29q-3-5-3-11q-3-2-4-5l-3 5-4-5-5 5-4-5-5 4-4-3q-5 5-6 10q-1 5-4 5z', k.cab);
    Q('M-12-22q5-4 10-3M2-25q6 0 10 4M-15-15q2-4 5-4', null, k.luz, 2);
  }
  chapeu(a.hat);
  c.restore();
}
function chapeu(h) {
  if (!h || h === 'nenhum') return;
  c.save(); c.translate(0, -18);
  ({
    pescador() { E(0, 2, 31, 7, '#d9a94e'); Q('M-17 1q0-20 17-20t17 20z', '#efc76f'); R(-17, -4, 34, 5, P.coral); },
    bone() { Q('M-21 3q0-20 21-20t21 20z', P.azul); Q('M8 1q20-3 25 5q-12 1-25-1z', P.coral); E(3, -7, 5, 5, P.ocre); },
    pirata() { Q('M-30 3q8-26 30-24q22-2 30 24q-30-9-60 0z', '#24262e'); E(0, -9, 5, 5, '#fff'); E(-2, -9, 1.3, 1.6, '#24262e'); E(2, -9, 1.3, 1.6, '#24262e'); L([-27, 1, 0, -4, 27, 1], P.ocre, 2); },
    faroleiro() { Q('M-22-4q-4-16 22-16t22 16z', '#fff'); R(-20, -6, 40, 7, P.noite); Q('M-4 1h26q-4 6-14 5z', '#16181f'); E(1, -8, 4.500, 4.500, P.ocre); },
    boto() { Q('M-22 6q-2-26 22-26t22 26q-22-9-44 0z', '#6f8ba3'); Q('M-5-18q3-16 14-15q-5 6-3 16z', '#587489'); E(-10, -7, 2, 2.4, '#16222e'); E(10, -7, 2, 2.4, '#16222e'); },
    carnaval() { R(-15, -27, 30, 28, '#7d3cae', 3); E(0, 2, 27, 5, '#7d3cae'); R(-15, -7, 30, 6, P.ocre); E(-7, -17, 3, 3, '#3ad0c0'); E(6, -20, 3, 3, P.coral); Q('M13-10q14-10 9-26q-12 8-9 26z', '#3ad0c0'); },
    coroa() { Pg([-19, 2, -22, -18, -10, -8, 0, -23, 10, -8, 22, -18, 19, 2], P.ocre); E(0, -5, 4, 4, '#fff'); E(-11, -3, 3, 3, '#ff9fb0'); E(11, -3, 3, 3, '#ff9fb0'); }
  }[h] || (() => {}))(); c.restore();
}

/* ---------- pontos turísticos ---------- */
const sino = (x, y, w, h, k, k2 = '#fff', arco = true) => { // janela ou porta colonial
  const a = arco ? w / 2.6 : 0; c.beginPath(); c.moveTo(x - w / 2 - 3, y); c.lineTo(x - w / 2 - 3, y - h + a); c.quadraticCurveTo(x, y - h - a - 3, x + w / 2 + 3, y - h + a); c.lineTo(x + w / 2 + 3, y); c.closePath(); fill(k2);
  c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h + a); c.quadraticCurveTo(x, y - h - a, x + w / 2, y - h + a); c.lineTo(x + w / 2, y); c.closePath(); fill(k); L([x, y, x, y - h + 2], k2, 1.5);
};
const telhado = (x, y, w, h) => { Pg([x - w / 2 - 9, y, x - w / 2 + h * .7, y - h, x + w / 2 - h * .7, y - h, x + w / 2 + 9, y], P.telha); for (let i = -w / 2; i < w / 2; i += 11) L([x + i, y - 2, x + i * .86, y - h + 2], '#a8432d', 1.5); R(x - w / 2 - 10, y - 2, w + 20, 6, '#e08a68', 2); };
const casa = (x, w, h, k, jan, n) => { R(x - w / 2, -h, w, h, k); R(x - w / 2, -h, 6, h, '#fff'); R(x + w / 2 - 6, -h, 6, h, '#fff'); R(x - w / 2, -9, w, 9, '#cfc6b8'); telhado(x, -h, w, 24); for (let i = 0; i < n; i++) { const px = x - w / 2 + w * (i + .5) / n; i === (n >> 1) ? sino(px, -2, 20, 54, jan) : sino(px, -22, 18, 34, jan); if (h > 105) sino(px, -h + 48, 18, 34, jan); } };
const palmeira = (x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); Q('M-4 0q6-40 0-78l6-1q9 40 4 79z', '#a5794e'); for (const a of [-2.7, -2.1, -1.4, -.7, -.2, .3, 2.9]) { c.save(); c.translate(1, -78); c.rotate(a); Q('M0 0q24-15 46 6q-24-4-46-1z', a % .3 ? '#3f9b46' : '#2f8240'); c.restore(); } c.restore(); };
const gente = (x, y, s, camisa, calca, pele, cab) => { c.save(); c.translate(x, y); c.scale(s, s); R(-8, -26, 7, 26, calca, 3); R(1, -26, 7, 26, calca, 3); R(-11, -56, 22, 33, camisa, 7); E(0, -68, 11, 12, pele); Q('M-12-68q0-15 12-15t12 15q-12-8-24 0z', cab); E(4, -67, 1.5, 2, '#222'); c.restore(); };
const placaMar = (x, y) => { R(x - 2, y - 40, 4, 40, '#7b5a3c'); };

const MARCO = { // largura, altura, desenho
  centro: [440, 300, () => { MARCO.igreja[2](); c.save(); c.translate(-150, 0); casa(0, 110, 120, '#ffd76a', '#2c6e9e', 3); c.restore(); c.save(); c.translate(164, 0); casa(0, 100, 92, '#ef8a72', '#2f7a53', 3); c.restore(); }],
  casario: [440, 190, () => { casa(-148, 112, 128, '#ffd76a', '#2c6e9e', 3); casa(-34, 110, 92, '#ef8a72', '#2f7a53', 3); casa(74, 100, 132, '#8cc9e6', '#8c3b2b', 3); casa(170, 86, 92, '#f4f0e4', P.azul, 2); }],
  museu: [330, 240, () => { // sobrado branco com escada externa
    R(-120, -150, 240, 150, '#fdf8ea'); R(-120, -10, 240, 10, '#c9bfae'); R(-120, -80, 240, 5, '#e0cf9c'); telhado(0, -150, 240, 36);
    for (const x of [-120, 112]) R(x, -150, 8, 150, '#e5b64a'); for (const x of [-88, -44, 0, 44, 88]) { sino(x, -88, 22, 42, '#2f6f4f', '#e5b64a'); R(x - 14, -89, 28, 4, '#9a8b72'); } for (const x of [-44, 0, 44]) sino(x, -10, 25, 52, '#2f6f4f', '#e5b64a');
    Pg([88, 0, 150, 0, 150, -12, 138, -12, 138, -26, 126, -26, 126, -40, 114, -40, 114, -54, 102, -54, 102, -70, 88, -70], '#d8cfbd'); L([150, -34, 100, -96], '#8a7d68', 4); T('MUSEU ANITA GARIBALDI', 0, -64, 11, '#6b4b1e'); R(-3, -214, 3, 30, '#7b5a3c'); R(0, -214, 34, 7, '#2d9a4b'); R(0, -207, 34, 7, '#fff'); R(0, -200, 34, 7, '#ffd23e'); }],
  anita: [130, 210, () => { R(-40, -14, 80, 14, '#b9b2a8', 3); R(-28, -74, 56, 62, '#d4cdc2', 3); R(-34, -82, 68, 10, '#b9b2a8', 2); T('ANITA', 0, -40, 14, '#6f675c');
    Q('M-17-82q4-34 10-42h14q8 12 11 42z', '#5c6f60'); R(-10, -142, 20, 26, '#6d8372', 6); E(0, -152, 9, 10, '#7f9784'); Q('M-10-152q-2-13 10-13t10 13q5 12 1 18q-4-4-4-16q-8-3-13-1z', '#4b5c50'); L([8, -138, 24, -162], '#7f9784', 7); L([25, -126, 25, -198], '#4b5c50', 3.500); R(27, -198, 30, 7, '#2d9a4b'); R(27, -191, 30, 7, '#fff'); R(27, -184, 30, 7, '#ffd23e'); L([-8, -136, -17, -116], '#7f9784', 7); }],
  igreja: [280, 290, () => { R(-62, -150, 124, 150, '#fffdf3'); Pg([-66, -150, 0, -200, 66, -150], '#fffdf3'); L([-66, -150, 0, -200, 66, -150], '#e2b04a', 6); L([0, -200, 0, -226], '#8a7d68', 4); L([-8, -217, 8, -217], '#8a7d68', 4);
    for (const q of [-1, 1]) { const x = q * 86; R(x - 26, -182, 52, 182, '#fff8e3'); R(x - 29, -184, 58, 7, '#e2b04a'); R(x - 29, -112, 58, 5, '#e2b04a'); sino(x, -128, 20, 38, '#6a4a2c', '#e2b04a'); E(x, -148, 6, 7, '#d3a33a'); Q(`M${x - 25}-184q4-34 25-46q21 12 25 46z`, '#dfe7ea'); L([x, -228, x, -246], '#8a7d68', 3); L([x - 6, -240, x + 6, -240], '#8a7d68', 3); sino(x, -50, 16, 34, P.azul, '#e2b04a'); }
    sino(0, 0, 40, 74, '#3d6f9c', '#e2b04a'); for (const x of [-38, 0, 38]) sino(x, -98, 17, 34, P.azul, '#e2b04a'); E(0, -165, 10, 10, '#e2b04a'); E(0, -165, 7, 7, '#9fd0ea'); R(-116, -8, 232, 8, '#c9bfae'); }],
  casaanita: [200, 150, () => { casa(0, 160, 88, '#fbf5e4', '#2c6e9e', 4); T('CASA DE ANITA', 0, -74, 11, '#2c6e9e'); }],
  carioca: [230, 170, () => { Q('M-100 0v-90q30-4 46-28q54-36 108 0q16 24 46 28v90z', '#f7f2e4'); Q('M-100-90q30-4 46-28q54-36 108 0q16 24 46 28', null, '#c9bfae', 7); for (let x = -80; x < 78; x += 16) for (let y = -74; y < -30; y += 16) { R(x, y, 15, 15, '#e6f0fa'); Q(`M${x + 7} ${y + 2}l5 5-5 5-5-5z`, P.azul); } T('1863', 0, -92, 20, P.azul); R(-60, -24, 120, 24, '#b7afa2', 5); R(-54, -22, 108, 8, '#62c6e8', 3); for (const x of [-26, 26]) { E(x, -44, 7, 7, '#c69a3e'); c.beginPath(); c.moveTo(x, -42); c.quadraticCurveTo(x + 4, -36, x + 4, -18); line('#a8e4f6', 5); } }],
  mussi: [230, 200, () => { R(-96, -120, 192, 120, '#f6dfb4'); R(-34, -160, 68, 160, '#fbeccb'); for (const x of [-22, -7, 8]) R(x + 2, -156, 9, 70, '#d9795a'); R(-102, -126, 66, 9, '#d9795a'); R(36, -126, 66, 9, '#d9795a'); R(-84, -72, 168, 15, '#1f5f86', 5); T('CINE TEATRO MUSSI', 0, -60, 13, '#fff3cf'); for (const x of [-66, 66]) { R(x - 20, -110, 40, 26, '#8fc9dc', 3); R(x - 18, -44, 36, 34, '#fff', 2); E(x, -27, 9, 9, P.coral); } R(-26, -52, 52, 52, '#7a3b2a', 3); L([0, -52, 0, 0], '#f6dfb4', 2); }],
  docas: [330, 170, () => { R(-140, -92, 280, 92, '#f2c04d'); telhado(0, -92, 280, 32); for (const x of [-106, -53, 0, 53, 106]) sino(x, 0, 34, 62, '#7b4b2c', '#fff8e3'); R(-76, -86, 152, 17, P.azul, 4); T('MERCADO PÚBLICO', 0, -73, 13, '#fff'); }],
  marco: [130, 200, () => { R(-44, -12, 88, 12, '#a9a39a', 2); R(-32, -26, 64, 15, '#c4beb4', 2); Pg([-17, -26, -12, -150, 12, -150, 17, -26], '#e6e0d5'); Pg([0, -26, 0, -150, 12, -150, 17, -26], '#cdc6ba'); E(0, -160, 14, 14, P.azul); Q('M-13-163q13 8 26 0M0-174v28', null, '#fff', 2); T('1494', 0, -92, 13, '#7b6f5f'); R(-22, -74, 44, 22, '#b48a4a', 2); T('TORDESILHAS', 0, -61, 6.500, '#fff'); }],
  ipe: [200, 210, () => { Q('M-9 0q8-50 0-96l10 20 12-26q-8 50 4 102z', '#7a5436'); for (const [x, y, r] of [[-46, -118, 36], [0, -148, 46], [46, -118, 38], [4, -106, 38]]) E(x, y, r, r * .8, '#f5b81e'); for (let i = 0; i < 34; i++) E(Math.sin(i * 7.1) * 72, -124 + Math.cos(i * 4.3) * 44, 6, 5, i % 2 ? '#ffd955' : '#e09c10'); }],
  mirante: [210, 120, () => { R(-90, -40, 180, 8, '#a5794e', 2); R(-90, -14, 180, 14, '#8a6039', 2); for (let x = -86; x <= 86; x += 34) R(x - 4, -46, 8, 46, '#8a6039', 2); R(28, -66, 8, 50, '#54616e'); c.save(); c.translate(32, -70); c.rotate(-.25); R(-22, -9, 46, 17, P.azul, 7); R(20, -11, 8, 21, P.ocre, 2); c.restore(); }],
  gloria: [190, 380, () => { R(-64, -18, 128, 18, '#a9a39a', 3); R(-46, -92, 92, 76, '#e9e3d6', 3); R(-52, -100, 104, 10, '#c9c1b1', 2); sino(0, -18, 24, 48, P.azul, '#fff');
    Q('M-34-100q2-112 14-160q20-22 40 0q12 48 14 160z', '#f4f6f4'); Q('M-34-100q2-112 14-160l6 4q-8 60-4 156z', '#cfdde6'); Q('M16-252q8 60 6 152h12q-2-112-14-160z', '#dde7ec'); Q('M-22-250q-6-50 22-52t22 52q-10 14-22 12t-22-12z', '#e2ebf0'); E(0, -272, 13, 16, '#fbfaf4'); Q('M-17-262q0-30 17-30t17 30q-6-14-17-15t-17 15z', '#d3e0e8'); L([-22, -238, -40, -198], '#f4f6f4', 13); L([22, -238, 40, -198], '#f4f6f4', 13); E(-42, -193, 7, 8, '#fbfaf4'); E(42, -193, 7, 8, '#fbfaf4'); Q('M-12-220q12 60 4 118M10-222q-4 60 2 120', null, '#cfdde6', 3); c.beginPath(); c.ellipse(0, -302, 24, 8, 0, 0, TAU); line(P.ocre, 4); }],
  salvavidas: [150, 180, () => { L([-44, 0, -30, -80], '#a5794e', 8); L([44, 0, 30, -80], '#a5794e', 8); L([-38, -30, 34, -66], '#a5794e', 5); R(-46, -88, 92, 10, '#8a6039', 2); R(-36, -134, 72, 48, '#ffd23e', 3); R(-22, -124, 44, 26, '#9fe0f0', 2); Pg([-48, -132, 0, -160, 48, -132], P.coral); R(38, -172, 3, 44, '#7b5a3c'); Pg([41, -172, 66, -163, 41, -154], '#2d9a4b'); }],
  surfista: [140, 150, () => { c.save(); c.translate(-26, 0); c.rotate(.1); E(0, -62, 14, 62, '#fff'); E(0, -62, 10, 57, P.mar); L([0, -116, 0, -8], P.ocre, 4); c.restore(); gente(20, 0, 1.2, '#1d2a3a', '#1d2a3a', '#b9784f', '#2b1c14'); }],
  orla: [460, 260, () => { const b = (x, w, h, k) => { R(x, -h, w, h, k, 3); for (let y = -h + 14; y < -26; y += 24) for (let i = x + 9; i < x + w - 14; i += 22) { R(i, y, 14, 13, '#74b6d6', 2); R(i - 2, y + 13, 18, 3, '#fff'); } R(x, -18, w, 18, '#6b7683'); }; b(-216, 84, 170, '#f3e9d8'); b(-122, 78, 232, '#e8c9a8'); b(-34, 92, 196, '#dfe8ee'); b(68, 74, 240, '#f5d9c0'); b(150, 66, 150, '#cfe3df'); palmeira(-126, 0, .9); palmeira(62, 0, 1); }],
  sorvete: [150, 160, () => { R(-44, -56, 88, 42, '#fff', 8); R(-44, -44, 88, 12, '#ff7fa3'); T('PICOLÉ', 0, -18, 14, '#e24a78'); E(-26, -8, 9, 9, '#333'); E(26, -8, 9, 9, '#333'); R(-2, -124, 4, 70, '#8a8f97'); Q('M-54-112q54-52 108 0z', '#ff7fa3'); Q('M-18-112q18-44 36 0z', '#fff'); gente(58, 0, .9, '#fff', P.azul, '#a8683f', '#222'); }],
  milho: [150, 150, () => { R(-46, -50, 92, 40, P.ocre, 5); T('MILHO', 0, -24, 16, '#8a4a12'); E(-26, -8, 9, 9, '#333'); E(26, -8, 9, 9, '#333'); R(-34, -70, 50, 22, '#aeb6be', 4); for (const x of [-24, -10, 4]) { Q(`M${x - 6}-66q0-26 6-28q6 2 6 28z`, '#ffd23e'); Q(`M${x - 7}-60q0 -10 6-14q8 4 8 14z`, '#5fb548'); } gente(58, 0, .9, P.coral, '#34506e', '#8a5636', '#1c1c1c'); }],
  coruja: [110, 90, () => { E(0, -3, 46, 12, '#d9a75a'); E(-14, -6, 17, 7, '#5b3d22'); E(14, -32, 18, 24, '#a67c52'); E(14, -24, 11, 14, '#f0e2c8'); for (const q of [-1, 1]) { E(14 + q * 8, -44, 8, 8, '#fff'); E(14 + q * 8, -44, 6, 6, '#ffd23e'); E(14 + q * 8, -44, 3, 3, '#1c1c1c'); } Pg([11, -39, 17, -39, 14, -32], '#7a5a2a'); L([8, -9, 8, 0], '#c69a3e', 3); L([20, -9, 20, 0], '#c69a3e', 3); }],
  pinguim: [90, 110, () => { E(0, -38, 24, 38, '#24303f'); E(3, -32, 16, 29, '#fff'); E(0, -76, 17, 16, '#24303f'); E(6, -74, 9, 9, '#fff'); E(7, -76, 2.6, 3, '#111'); Pg([14, -74, 28, -70, 14, -67], '#48505c'); c.beginPath(); c.arc(0, -46, 17, .2, 2.8); line('#24303f', 4); E(-8, -2, 10, 4, '#48505c'); E(10, -2, 10, 4, '#48505c'); E(-21, -42, 6, 20, '#1a2431', .25); }],
  siri: [110, 70, () => siri(0, 0, 1.6, 0)],
  frade: [300, 330, () => { Q('M-140 0q-6-50 40-62q30-32 90-22q70-14 104 30q40 14 38 54z', '#9b8d80'); Q('M-60-60q40-20 80-10q40-4 70 24q-80-8-150-14z', '#b5a798'); Q('M-42-78q-30-92 2-166q16-44 52-42q42 6 50 70q10 82-26 142q-36 16-78-4z', '#8a7b6e'); Q('M-28-110q-16-70 10-130q14-36 40-34q-34 60-26 172q-14 2-24-8z', '#a89a8b'); Q('M34-250q18 60 2 130M-10-160q20 10 40 2', null, '#6f6257', 3); E(-90, -50, 18, 6, '#7d9b62'); E(92, -40, 22, 6, '#7d9b62'); }],
  ponte1: [620, 430, () => mastro()], ponte2: [620, 430, () => mastro()],
  garca: [90, 130, () => { L([-4, 0, -4, -50], '#3a3f46', 3); L([8, 0, 6, -28, 10, -50], '#3a3f46', 3); E(0, -58, 26, 14, '#fff', -.15); E(-20, -52, 18, 7, '#e3ecf0', .3); Q('M14-64q20-10 8-26q-8-14 6-22l6 6q-8 6 0 16q10 22-10 34z', '#fff'); E(32, -110, 8, 7, '#fff'); Pg([38, -113, 60, -107, 38, -106], '#f0b323'); E(34, -111, 1.800, 1.800, '#111'); }],
  bateira: [220, 90, () => bateira(0, -4, 1, P.coral)],
  tarrafeiro: [220, 190, () => { gente(-20, 0, 1.25, '#e8a13c', '#41566e', '#9a623d', '#333'); E(-20, -101, 21, 5, '#e6c06a'); Q('M-32-101q0-17 12-17t12 17z', '#e6c06a'); tarrafa(62, -84, 46, .9); L([-4, -62, 30, -86], '#9a623d', 7); }],
  boto: [200, 130, () => { E(0, -4, 84, 9, '#bfeef0'); boto(0, -42, 1.5, -.3); }],
  tainha: [160, 110, () => { for (const [x, y, a] of [[-30, -60, -.5], [20, -78, .2], [34, -32, -.1]]) { c.save(); c.translate(x, y); c.rotate(a); tainha(0, 0, 1.5); c.restore(); } E(0, -4, 60, 7, '#bfeef0'); }],
  farolete: [110, 220, () => { R(-30, -18, 60, 18, '#77716b', 3); Pg([-20, -18, -13, -150, 13, -150, 20, -18], '#d8352f'); Pg([0, -18, 0, -150, 13, -150, 20, -18], '#b82621'); R(-20, -158, 40, 9, '#fff', 2); R(-10, -180, 20, 22, '#ff9a90', 3); Pg([-14, -180, 0, -196, 14, -180], '#8f1d19'); }],
  sambaqui: [360, 130, () => { Q('M-170 0q40-90 130-98q100-22 170 50q36 26 40 48z', '#e5d9c0'); const r = rng(5); for (let i = 0; i < 90; i++) { const x = r() * 280 - 140; E(x, -r() * 70 * (1 - Math.abs(x) / 190), 5, 3.500, ['#fff', '#cdbb98', '#f6ead4'][i % 3], r() * 3); } Q('M-90-64q30-34 70-32q60-10 90 16q-80-12-160 16z', '#7fa75a'); }],
  baleia: [280, 150, () => { E(0, -3, 120, 12, '#a8dde8'); Q('M-112-6q4-64 74-70q84-6 118 70z', '#2b3947'); Q('M80-6q24-20 14-48q-12-14-28-18q10-14 30 0q12-14 30-10q-6 20-24 24q8 30-4 52z', '#2b3947'); for (const [x, y] of [[-84, -50], [-70, -62], [-96, -34], [-54, -70]]) E(x, y, 9, 6, '#e8e4da'); E(-72, -28, 4, 4, '#fff'); E(-72, -28, 2, 2, '#000'); Q('M-30-78q-6-30-26-34M-30-78q4-32 22-38', null, '#bfe6f2', 6); }],
  farol: [330, 430, () => farol()]
};
function mastro() { // mastro central e leque de cabos
  for (let i = 1; i < 12; i++) { const y = -385 + i * 15; L([0, y, -26 * i, -8], '#f2f6f8', 2.4); L([0, y, 26 * i, -8], '#f2f6f8', 2.4); }
  Pg([-13, 0, -8, -400, 8, -400, 13, 0], '#fff'); Pg([1, 0, 1, -400, 8, -400, 13, 0], '#d5dfe6'); R(-3, -412, 6, 12, P.coral);
}
function farol(luz = false) { // torre quadrada branca sobre as casas do faroleiro
  Q('M-160 0q30-34 90-36h150q50 6 76 36z', '#86796c'); R(-112, -84, 100, 52, '#fbf7ec'); telhado(-62, -84, 100, 24); R(40, -80, 84, 48, '#fbf7ec'); telhado(82, -80, 84, 22); for (const x of [-88, -36, 66, 100]) sino(x, -44, 14, 24, '#2c6e9e');
  Pg([-34, -34, -25, -330, 25, -330, 34, -34], '#fffdf6'); Pg([6, -34, 5, -330, 25, -330, 34, -34], '#dfe3e0'); for (const y of [-90, -150, -210, -270]) sino(-8, y, 11, 24, '#47667e', '#cfc9bb'); R(-36, -338, 72, 10, '#c9c4b8', 2); for (let x = -34; x <= 34; x += 11) L([x, -338, x, -354], '#3b4450', 2); L([-35, -354, 35, -354], '#3b4450', 3);
  R(-19, -384, 38, 46, luz ? '#fff3a8' : '#a9cfdd', 3); for (const x of [-19, -6, 7, 19]) L([x, -384, x, -338], '#3b4450', 2.500); Q('M-25-384q3-26 25-28q22 2 25 28z', '#c33f2e'); R(-2, -424, 4, 14, '#3b4450'); E(0, -412, 4, 4, '#3b4450');
}

/* ---------- bichos e objetos ---------- */
function siri(x, y, s, t, tonto) { c.save(); c.translate(x, y); c.scale(s, tonto ? -s * .8 : s); if (tonto) c.translate(0, 20); const w = Math.sin(t * 14) * 3; for (const q of [-1, 1]) { for (let i = 0; i < 3; i++) L([q * 12, -8, q * (21 + i * 2), -8 + i * 2, q * (22 - i * 4) + w, 0], '#c94a2a', 3); L([q * 13, -13, q * 22, -23], '#e8603a', 4); E(q * 23, -27, 6.500, 7.500, '#e8603a'); Pg([q * 23, -28, q * 19, -36, q * 27, -36], '#ffb38c'); } E(0, -12, 18, 11, '#f0703f'); E(0, -15, 12, 5, '#ff9a68'); for (const q of [-1, 1]) { L([q * 5, -20, q * 6, -27], '#c94a2a', 2.500); E(q * 6, -29, 4, 4, '#fff'); E(q * 6 + 1, -29, 2, 2, '#111'); } c.beginPath(); c.arc(0, -12, 5, .3, 2.8); line('#8c2f15', 2); c.restore(); }
function gaivota(x, y, s, t, f = 1) { const a = Math.sin(t * 9) * 12; c.save(); c.translate(x, y); c.scale(s * f, s); Q(`M-4-2q-10-${14 + a} -24-${8 + a}q8 8 12 12z`, '#b6c3cc'); E(0, 0, 17, 8, '#fff'); Q('M-14 0l-12-3 3 7z', '#dfe7eb'); Q(`M4-2q-6-${18 + a} -20-${14 + a}q2 12 8 16z`, '#cfd9df'); E(15, -6, 7, 6.500, '#fff'); E(17, -8, 1.700, 1.700, '#111'); Pg([20, -7, 31, -4, 20, -2], '#f5a623'); c.restore(); }
function boto(x, y, s, a = 0, f = 1) { c.save(); c.translate(x, y); c.scale(s * f, s); c.rotate(a); Q('M-44 4q18-26 50-22q18 2 24 12q14 0 20 6q-6 6-20 5q-20 16-52 6q-10 0-18 6q-4-6 2-10q-10-4-10-10q8 0 10 6z', '#6f8ba3'); Q('M-20 11q22 9 50-6q8 0 20-5q-6 6-20 5q-20 16-50 6z', '#dbe7ee'); Q('M-4-17q-4-12-14-15q2 9 0 17z', '#587489'); Q('M6 6q-2 12-12 15q0-9 2-15z', '#587489'); E(24, -6, 2.400, 2.800, '#111'); E(24.800, -6.800, .9, .9, '#fff'); Q('M34 1q6 2 12 0', null, '#587489', 1.500); c.restore(); }
function tainha(x, y, s, k = '#a9bac6') { c.save(); c.translate(x, y); c.scale(s, s); Q('M-16 0l-11-8 3 8-3 8z', '#7d93a3'); E(0, 0, 19, 7, k); E(0, 2.500, 15, 4, '#eef4f7'); L([-10, -1, 9, -1], '#7d93a3', 1); E(13, -1.500, 1.700, 1.700, '#111'); Pg([-2, -6, 4, -11, 6, -6], '#7d93a3'); c.restore(); }
function tarrafa(x, y, r, q = 1) { c.save(); c.translate(x, y); c.scale(1, q); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; L([0, 0, Math.cos(a) * r, Math.sin(a) * r], 'rgba(255,255,255,.75)', 1.300); } for (let k = 1; k < 5; k++) { c.beginPath(); c.arc(0, 0, r * k / 4, 0, TAU); line('rgba(255,255,255,.8)', k > 3 ? 3 : 1.200); } for (let i = 0; i < 12; i++) { const a = i * TAU / 12; E(Math.cos(a) * r, Math.sin(a) * r, 3, 3, '#5d6772'); } c.restore(); }
function bateira(x, y, s, k) { c.save(); c.translate(x, y); c.scale(s, s); Q('M-88-34q88 18 176 0q-14 32-36 34h-104q-22-2-36-34z', k); Q('M-88-34q88 18 176 0l-3 9q-86 16-170 0z', '#fff'); R(-30, -30, 60, 6, '#8a6039', 2); c.restore(); }
function concha(x, y, s, t = 0, k = '#ffb3a1') { c.save(); c.translate(x, y); c.scale(s * (.55 + .45 * Math.abs(Math.cos(t * 2.400))), s); Q('M-12-2q0-13 12-13t12 13q-5 9-8 11h-8q-3-2-8-11z', k, '#fff', 2); Q('M0 8v-20M-3 8l-6-16M3 8l6-16', null, '#e8735f', 1.600); c.restore(); }
function estrela(x, y, r, k = P.ocre, a = 0) { c.beginPath(); for (let i = 0; i < 10; i++) { const q = a - Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * .5 : r; c.lineTo(x + Math.cos(q) * d, y + Math.sin(q) * d); } c.closePath(); c.lineJoin = 'round'; c.fillStyle = k; c.strokeStyle = k; c.lineWidth = r * .25; c.stroke(); c.fill(); }
function lixo(x, y, k, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(k % 2 ? .2 : -.15); [
  () => { R(-7, -14, 14, 27, '#8fe0c4', 4); R(-4, -22, 8, 9, '#8fe0c4', 1); R(-5, -25, 10, 5, '#e8434f', 1); R(-7, -5, 14, 9, '#fff'); },
  () => { R(-9, -13, 18, 26, '#d0d6dc', 4); R(-9, -7, 18, 13, P.coral); E(0, -13, 9, 3, '#f0f4f6'); },
  () => { Q('M-13 12q-5-20 4-24l-3-9 7 5 5-6 4 7 8-4-4 8q10 8 4 23z', '#e9eef2', '#aab6bf', 1.500); },
  () => { c.beginPath(); c.arc(0, 0, 12, 0, TAU); line('#3a3f46', 8); }][k % 4](); c.restore(); }
function cristal(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createRadialGradient(0, 0, 4, 0, 0, 44); g.addColorStop(0, 'rgba(255,243,168,.9)'); g.addColorStop(1, 'rgba(255,243,168,0)'); E(0, 0, 44, 44, g); c.rotate(Math.sin(t * 2) * .12); Pg([0, -24, 14, -8, 8, 22, -8, 22, -14, -8], '#ffe15a'); Pg([0, -24, 14, -8, 3, -6], '#fff8cf'); Pg([0, -24, -14, -8, 3, -6], '#fff0a0'); Pg([3, -6, 14, -8, 8, 22], '#f5b81e'); c.restore(); }
function nuvem(x, y, s, k = '#fff') { E(x - 30 * s, y, 26 * s, 17 * s, k); E(x, y - 12 * s, 32 * s, 25 * s, k); E(x + 32 * s, y, 26 * s, 17 * s, k); E(x, y + 5 * s, 48 * s, 13 * s, k); }
function neblina(x, y, s, t, feliz) { const k = feliz ? '#fff' : '#a99bc9', k2 = feliz ? '#cfe6f5' : '#8b7cb2'; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * .2; E(x + Math.cos(a) * 78 * s, y + Math.sin(a) * 46 * s, 46 * s, 36 * s, i % 2 ? k : k2); } E(x, y, 92 * s, 62 * s, k); for (const q of [-1, 1]) { E(x + q * 28 * s, y - 8 * s, 13 * s, 16 * s, '#fff'); E(x + q * 28 * s + Math.sin(t) * 3, y - 5 * s, 7 * s, 9 * s, '#3a2f5c'); if (!feliz) L([x + q * 14 * s, y - 24 * s, x + q * 42 * s, y - 32 * s], '#5c4c88', 5 * s); E(x + q * 48 * s, y + 14 * s, 10 * s, 6 * s, 'rgba(255,120,150,.45)'); } c.beginPath(); feliz ? c.arc(x, y + 14 * s, 18 * s, .2, 2.940) : c.arc(x, y + 34 * s, 14 * s, 3.600, 5.800); line('#3a2f5c', 5 * s); }
function bolha(x, y, r) { const g = c.createRadialGradient(x - r * .3, y - r * .3, r * .2, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(160,225,255,.55)'); E(x, y, r, r, g); c.beginPath(); c.arc(x, y, r, 0, TAU); line('rgba(255,255,255,.9)', 3); E(x - r * .45, y - r * .5, r * .16, r * .1, '#fff', -.7); }
function coracao(x, y, s, k) { c.save(); c.translate(x, y); c.scale(s, s); Q('M0 9q-13-9-10-17q5-7 10 0q5-7 10 0q3 8-10 17z', k); c.restore(); }

/* ---------- paisagens de fundo ---------- */
const SKY = { centro: ['#58b7e8', '#ffe9b8'], morro: ['#4fb0e6', '#d9f3e4'], margrosso: ['#2fa4e4', '#c9f1f6'], gi: ['#ff9d6e', '#ffe2a6'], ponte: ['#3c8fd0', '#fbe3c0'], molhes: ['#45b4d8', '#dff6ee'], farol: ['#1a2f66', '#f08a6a'], noite: ['#0b1c40', '#35528c'] };
const Fundo = {
  ceu(id, W, H) { const g = c.createLinearGradient(0, 0, 0, H * .8); g.addColorStop(0, SKY[id][0]); g.addColorStop(1, SKY[id][1]); R(0, 0, W, H, g); },
  morros(x0, W, y, amp, k, f = .004, ph = 0) { c.beginPath(); c.moveTo(0, 540); for (let x = 0; x <= W + 20; x += 20) { const q = (x + x0) * f + ph; c.lineTo(x, y - amp * (.5 + .32 * Math.sin(q) + .18 * Math.sin(q * 2.300 + 1))); } c.lineTo(W + 20, 540); fill(k); },
  mar(y, W, t, k1, k2, cx = 0) { const g = c.createLinearGradient(0, y, 0, 540); g.addColorStop(0, k1); g.addColorStop(1, k2); R(0, y, W, 540 - y, g); c.globalAlpha = .5; for (let j = 0; j < 5; j++) for (let i = -1; i < W / 170 + 1; i++) { const px = ((i * 170 + j * 67 - cx * (.2 + j * .05) + Math.sin(t + j) * 10) % (W + 170) + W + 170) % (W + 170) - 85; R(px, y + 12 + j * j * 7, 46 + j * 9, 3, '#fff', 2); } c.globalAlpha = 1; },
  rep(cx, f, step, W, fn) { const o = cx * f; for (let i = Math.floor(o / step) - 1; i * step - o < W + step; i++) fn(i * step - o, i); },
  cena(id, cx, cy, W, t) {
    this.ceu(id, W, 540); const dy = cy * -.25;
    if (id === 'farol') { c.globalAlpha = .8; for (let i = 0; i < 40; i++) E((i * 137) % W, (i * 71) % 200, 1.500, 1.500, '#fff'); c.globalAlpha = 1; }
    if (id === 'gi' || id === 'ponte' || id === 'farol') { E(W * .72, 250, 60, 60, 'rgba(255,240,190,.35)'); E(W * .72, 250, 42, 42, '#fff0bd'); } else { E(W * .84, 80, 52, 52, 'rgba(255,245,190,.4)'); E(W * .84, 80, 36, 36, '#fff3b0'); }
    this.rep(cx + t * 14, .12, 330, W, (x, i) => nuvem(x + 90, 70 + ((i * 53) % 90 + 90) % 90, .9, id === 'farol' ? '#7b6a9c' : '#ffffffd0'));
    c.save(); c.translate(0, dy);
    ({
      centro: () => { this.mar(290, W, t, '#5fc0d8', '#2d8fb4', cx); this.morros(cx * .15, W, 330, 110, '#7fb98a'); this.morros(cx * .25, W, 370, 90, '#5da36a', .006, 2); const s = W * .72 - cx * .03; Art.spr('m:gloria', 190, 380, MARCO.gloria[2], s, 266, .12);
        this.rep(cx, .45, 560, W, (x, i) => Art.spr('fd' + (i & 1), 560, 190, () => { const k = i & 1 ? ['#b9d5e2', '#f2cf9a', '#e7b0a0', '#dfe6d0'] : ['#f0dca0', '#bfd8cf', '#f0bfae', '#d5dbe8']; [[-210, 120, 104], [-82, 126, 78], [48, 124, 112], [178, 130, 82]].forEach(([p, w, h], j) => casa(p, w, h, k[j], '#7f97a5', 3)); }, x + 280, 432, 1)); },
      morro: () => { this.mar(250, W, t, '#4fb4dc', '#2a86b8', cx); this.morros(cx * .1, W, 300, 70, '#8cc6a0'); this.rep(cx, .2, 420, W, (x, i) => Art.spr('cid', 420, 130, () => { const r = rng(3); for (let j = 0; j < 22; j++) { const h = 20 + r() * 42, p = -200 + j * 18; R(p, -h, 17, h, ['#fff', '#f2dfc0', '#e9c8ae', '#d6e3ea'][j % 4]); Pg([p - 2, -h, p + 8, -h - 8, p + 19, -h], P.telha); } }, x + 210, 380, 1)); this.morros(cx * .35, W, 420, 110, '#4f9c56', .005); this.rep(cx, .55, 170, W, (x, i) => { E(x, 430, 62, 50 + (i & 3) * 9, '#3a8446'); E(x + 60, 446, 54, 44, '#327a3f'); }); },
      margrosso: () => { this.mar(270, W, t, '#39b3cf', '#8fe3dc', cx); Pg([W * .8 - cx * .03, 270, W * .8 + 90 - cx * .03, 236, W * .8 + 250 - cx * .03, 270], '#5f9a72'); for (let j = 0; j < 3; j++) { const y = 352 + j * 34 + Math.sin(t * 1.200 + j) * 6; c.beginPath(); c.moveTo(0, y + 20); for (let x = 0; x <= W + 30; x += 30) c.lineTo(x, y + Math.sin((x + cx * .4) * .02 + j * 2 + t) * 5); c.lineTo(W + 30, y + 20); fill(['#ffffffb0', '#ffffffc8', '#fff'][j]); } this.rep(cx, .6, 380, W, (x, i) => { const k = ['#ef5b3f', '#ffc533', '#2a86d0'][((i % 3) + 3) % 3]; R(x + 58, 350, 4, 86, '#fff'); Q(`M${x} 362q60-62 120 0z`, k); Q(`M${x + 40} 362q20-62 40 0z`, '#fff'); }); },
      gi: () => { this.mar(290, W, t, '#3a8fb0', '#63c0c4', cx); this.morros(cx * .2, W, 360, 90, '#b58a5c', .005); this.morros(cx * .4, W, 420, 120, '#f0c987', .004, 1); this.morros(cx * .6, W, 455, 70, '#e6b56c', .007, 3); },
      ponte: () => { this.morros(cx * .06, W, 310, 90, '#7b93b4'); this.morros(cx * .1, W, 320, 50, '#5f86a0', .007, 2); this.mar(310, W, t, '#f2c69b', '#2b7fa8', cx); this.rep(cx, .3, 700, W, (x) => bateira(x + 200, 396 + Math.sin(t) * 3, .5, '#2f6f9c')); },
      molhes: () => { this.morros(cx * .08, W, 300, 70, '#79b08a'); this.mar(290, W, t, '#3fb6c6', '#1a7f9a', cx); this.rep(cx, .35, 620, W, (x, i) => { const q = (t * .5 + i * .37) % 2; if (q < 1) boto(x + 200 + q * 120, 400 - Math.sin(q * Math.PI) * 80, .8, -1 + q * 2); bateira(x + 480, 384 + Math.sin(t + i) * 3, .55, P.coral); }); },
      farol: () => { this.mar(310, W, t, '#d9806e', '#24507c', cx); this.morros(cx * .2, W, 380, 90, '#57506f', .004); this.morros(cx * .45, W, 440, 90, '#8a7360', .006, 2); }
    }[id] || (() => {}))(); c.restore();
  }
};
const CHAO = { centro: ['#a9a29a', '#8b847c', '#c8c1b6'], morro: ['#8a6039', '#704c2b', '#5fb548'], margrosso: ['#f0d494', '#e0bd75', '#fbe7b4'], gi: ['#ecc683', '#d9ab5f', '#f9dea4'], ponte: ['#b9c2c9', '#98a3ac', '#4a545e'], molhes: ['#7e7973', '#625d58', '#98928a'], farol: ['#8a7563', '#6e5b4c', '#9db465'] };
function chao(id, x, y, w, h) {
  const [a, b, topo] = CHAO[id]; c.save();
  if (id === 'ponte') { R(x, y, w, 30, a); R(x, y, w, 9, topo); for (let i = x + 14; i < x + w - 20; i += 52) R(i, y + 3, 26, 3, '#ffe27a'); R(x, y + 30, w, 7, b); for (let i = x + 50; i < x + w; i += 190) R(i, y + 37, 34, h, b); for (let i = x + 6; i < x + w; i += 24) R(i, y - 15, 3, 15, '#e8eef2'); R(x, y - 17, w, 4, '#fff', 2); c.restore(); return; }
  R(x, y, w, h, a, 8); c.beginPath(); c.rect(x, y, w, h); c.clip();
  const r = rng(Math.round(x) + 7);
  if (id === 'centro' || id === 'molhes') { const s = id === 'centro' ? 26 : 54; for (let j = 0, q = y + 10; q < y + Math.min(h, 220); q += s * .75, j++) for (let i = x - (j % 2) * s / 2; i < x + w; i += s) { const v = r(); R(i + 1, q + 1, s - 3, s * .75 - 3, v < .33 ? b : v < .66 ? topo : '#979089', s * .28); } }
  else for (let i = 0; i < w * .06; i++) E(x + r() * w, y + 26 + r() * 170, 3 + r() * 6, 2 + r() * 3, b);
  R(x, y, w, id === 'molhes' ? 7 : 13, topo, 6);
  c.restore();
  if (id === 'morro' || id === 'farol') for (let i = x + 8; i < x + w - 8; i += 15) Pg([i - 4, y + 2, i, y - 7 - (i % 7), i + 4, y + 2], topo);
}
