/* Mapas PBR gerados por código: cor, relevo (normal) e um mapa único com
   oclusão (R), rugosidade (G) e metal (B). Tudo repete sem emenda. */
import * as THREE from 'three';

let N = 512, campos;
const cache = {};

function campo(seed, per, oct) { // ruído fractal que repete, N x N
  const out = new Float32Array(N * N); let amp = .5, soma = 0;
  for (let o = 0; o < oct; o++, per *= 2, amp *= .5) {
    const r = rng(seed + o * 97), g = new Float32Array(per * per).map(() => r()); soma += amp;
    for (let y = 0; y < N; y++) {
      const fy = y / N * per, y0 = fy | 0, y1 = (y0 + 1) % per; let ty = fy - y0; ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < N; x++) {
        const fx = x / N * per, x0 = fx | 0, x1 = (x0 + 1) % per; let tx = fx - x0; tx = tx * tx * (3 - 2 * tx);
        const a = g[y0 * per + x0], b = g[y0 * per + x1], c2 = g[y1 * per + x0], d = g[y1 * per + x1];
        out[y * N + x] += amp * (a + (b - a) * tx + (c2 - a) * ty + (a - b - c2 + d) * tx * ty);
      }
    }
  }
  for (let i = 0; i < out.length; i++) out[i] /= soma; return out;
}
export function preparar(tam) { N = tam; campos = [campo(3, 4, 5), campo(11, 16, 4), campo(29, 64, 2)]; for (const k in cache) delete cache[k]; }

const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.545; return s - Math.floor(s); };
function tijolo(u, v, nx, ny, junta) { // blocos desencontrados: [distância à borda, id]
  const ly = v * ny, j = Math.floor(ly), lx = u * nx + (j % 2) * .5, i = Math.floor(lx), fx = lx - i, fy = ly - j;
  return [ss(0, junta, Math.min(fx, 1 - fx) * ny / nx * 1.4) * ss(0, junta, Math.min(fy, 1 - fy)), hash((i + nx) % nx, j)];
}
/* cada receita devolve altura, cor (0 a 1), rugosidade e metal.
   a = manchas grandes, b = médias, d = grão fino */
const receitas = {
  calcada(u, v, a, b, d) { const [e, id] = tijolo(u, v, 6, 8, .16), g = .44 + id * .2 + (d - .5) * .16; const pedra = [g * 1.05, g * .99, g * .92]; return { h: e * .8 + b * .2 + d * .1, c: mix3([.25, .21, .16], pedra, e), r: mix(.95, .62 + d * .2 - a * .12, e), m: 0 }; },
  cantaria(u, v, a, b, d) { const [e, id] = tijolo(u, v, 3, 5, .07), g = .6 + id * .16 + (d - .5) * .18; const limo = ss(.52, .72, a); return { h: e * .7 + b * .35 + d * .12, c: mix3(mix3([.36, .33, .28], [g, g * .95, g * .85], e), [.38, .43, .27], limo * .4), r: .7 + d * .25, m: 0 }; },
  reboco(u, v, a, b, d) { const gasto = ss(.63, .72, a * .7 + b * .3), suj = ss(.45, .75, b) * .1; return { h: .6 + b * .25 + d * .1 - gasto * .35, c: mix3([1 - suj, .985 - suj, .96 - suj], [.72, .6, .48], gasto * .8), r: .78 + d * .18, m: 0 }; },
  telha(u, v, a, b, d) { const k = u * 8, f = k - Math.floor(k), canal = Math.sin(f * Math.PI), fi = v * 4, fv = fi - Math.floor(fi), id = hash(Math.floor(k), Math.floor(fi)), t = .72 + id * .35 + (d - .5) * .2, limo = ss(.55, .75, a); return { h: canal * .9 + fv * .35 + d * .05, c: mix3([.74 * t, .33 * t, .2 * t], [.3, .3, .22], limo * .55 + (1 - canal) * .35), r: .72 + d * .2, m: 0 }; },
  madeira(u, v, a, b, d) { const k = v * 5, i = Math.floor(k), f = k - i, e = ss(0, .07, Math.min(f, 1 - f)), veio = .5 + .5 * Math.sin((u * 2 + a * 2.2 + hash(i, 3)) * 24 + b * 5), t = .72 + hash(i, 1) * .3 + veio * .16; return { h: e * .7 + veio * .18 + d * .12, c: mix3([.14, .09, .05], [.6 * t, .4 * t, .24 * t], e), r: .62 + veio * .16 + d * .12, m: 0 }; },
  ferro(u, v, a, b, d) { const fer = ss(.5, .68, b * .6 + a * .4); return { h: .5 + fer * b * .6 + d * .1, c: mix3([.16, .18, .2], [.42, .2, .09], fer), r: mix(.38, .92, fer), m: 1 - fer * .9 }; },
  areia(u, v, a, b, d) { const o = .5 + .5 * Math.sin((v + a * .35) * TAU * 9), g = .86 + (d - .5) * .22 + o * .06; return { h: o * .4 + d * .3 + b * .3, c: [.9 * g, .76 * g, .54 * g], r: .9 + d * .1, m: 0 }; },
  terra(u, v, a, b, d) { const g = .7 + b * .5 + (d - .5) * .3; return { h: b * .8 + d * .3, c: mix3([.3 * g, .42 * g, .17 * g], [.44 * g, .33 * g, .2 * g], ss(.5, .66, a)), r: .92, m: 0 }; },
  grama(u, v, a, b, d) { const q = ss(.3, .75, b * .6 + d * .5), seco = ss(.62, .8, a); return { h: d * .7 + b * .3, c: mix3(mix3([.4, .56, .2], [.66, .78, .34], q), [.8, .74, .42], seco * .45), r: .9 + d * .08, m: 0 }; },
  asfalto(u, v, a, b, d) { const g = .46 + (d - .5) * .22 + (b - .5) * .1; return { h: d * .6 + b * .2, c: [g, g * 1.01, g * 1.04], r: .84 + d * .14, m: 0 }; },
  rocha(u, v, a, b, d) { const f = ss(.46, .5, Math.abs(a - .5) + b * .4) * .0 + ss(.03, .0, Math.abs(a - .52)) * .5, g = .62 + b * .5 + (d - .5) * .24 - f * .5, limo = ss(.6, .78, b); return { h: b * .8 + d * .25 - f * .5, c: mix3([g, g * .96, g * .9], [g * .72, g * .78, g * .5], limo * .5), r: .86 + d * .12, m: 0 }; },
  tecido(u, v, a, b, d) { const x = Math.sin(u * TAU * 64), y = Math.sin(v * TAU * 64), t = x * y; return { h: .5 + t * .3 + b * .25, c: [.93 + t * .05 + (b - .5) * .1, .93 + t * .05 + (b - .5) * .1, .93 + t * .05 + (b - .5) * .1], r: .86 + d * .1, m: 0 }; },
  palha(u, v, a, b, d) { const x = Math.sin(u * TAU * 32), y = Math.sin(v * TAU * 32), t = Math.max(x * y, 0); return { h: t, c: [.8 + t * .2, .8 + t * .2, .8 + t * .2], r: .8, m: 0 }; },
  folha(u, v, a, b, d) { const g = .55 + b * .7 + (d - .5) * .5; return { h: b * .6 + d * .9, c: [g, g, g * .9], r: .72 + d * .2, m: 0 }; },
  cabelo(u, v, a, b, d) { const f = .5 + .5 * Math.sin((u + (a - .5) * .05) * TAU * 46 + b * 4), g = .86 + f * .14; return { h: f, c: [g, g, g], r: .5 + d * .2, m: 0 }; },
  liso(u, v, a, b, d) { return { h: b * .15 + d * .08, c: [.98, .98, .98], r: .5 + d * .1 + b * .1, m: 0 }; }
};
const FORCA = { grama: 1.6, asfalto: 1.2, rocha: 3, calcada: 3, cantaria: 3, reboco: 1.2, telha: 4, madeira: 2, ferro: 1.2, areia: 1.5, terra: 2, tecido: .9, palha: 1.6, folha: 3, cabelo: 1.4, liso: .3 };

function dataTex(data, srgb, aniso) {
  const t = new THREE.DataTexture(data, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = aniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
export function pbr(nome, aniso = 4) {
  if (cache[nome]) return cache[nome];
  const f = receitas[nome], H = new Float32Array(N * N), cor = new Uint8Array(N * N * 4), orm = new Uint8Array(N * N * 4), nor = new Uint8Array(N * N * 4), [A, B, D] = campos;
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    const s = f(x / N, y / N, A[i], B[i], D[i]), k = i * 4; H[i] = s.h;
    for (let q = 0; q < 3; q++) cor[k + q] = clamp(s.c[q], 0, 1) * 255;
    orm[k] = 255; orm[k + 1] = clamp(s.r, .04, 1) * 255; orm[k + 2] = clamp(s.m, 0, 1) * 255; cor[k + 3] = orm[k + 3] = nor[k + 3] = 255;
  }
  const F = FORCA[nome] * N / 256;
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    const l = H[y * N + (x + N - 1) % N], r = H[y * N + (x + 1) % N], u = H[((y + N - 1) % N) * N + x], d = H[((y + 1) % N) * N + x];
    const nx = (l - r) * F, ny = (u - d) * F, q = 1 / Math.hypot(nx, ny, 1), k = i * 4;
    nor[k] = (nx * q * .5 + .5) * 255; nor[k + 1] = (ny * q * .5 + .5) * 255; nor[k + 2] = (q * .5 + .5) * 255;
    orm[k] = clamp(1 - Math.max(0, (l + r + u + d) / 4 - H[i]) * 3.5, .35, 1) * 255; // fundo das juntas mais escuro
  }
  return cache[nome] = { map: dataTex(cor, true, aniso), normalMap: dataTex(nor, false, aniso), orm: dataTex(orm, false, aniso) };
}
/* relevo das ondas, usado pela água */
export function ondas() {
  const H = new Float32Array(N * N), nor = new Uint8Array(N * N * 4), [A, B] = campos;
  for (let i = 0; i < H.length; i++) H[i] = A[i] * 1.2 + B[i] * .6;
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    const nx = (H[y * N + (x + N - 1) % N] - H[y * N + (x + 1) % N]) * 5 * N / 256, ny = (H[((y + N - 1) % N) * N + x] - H[((y + 1) % N) * N + x]) * 5 * N / 256, q = 1 / Math.hypot(nx, ny, 1), k = i * 4;
    nor[k] = (nx * q * .5 + .5) * 255; nor[k + 1] = (ny * q * .5 + .5) * 255; nor[k + 2] = (q * .5 + .5) * 255; nor[k + 3] = 255;
  }
  return dataTex(nor, false, 4);
}
/* textura desenhada em 2D (camisetas, rostos, placas) */
export function tela(w, h, fn) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.lineJoin = g.lineCap = 'round'; Art.use(g); fn(g, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
