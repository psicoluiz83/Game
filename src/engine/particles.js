/* Partículas contextuais num único desenho: poeira, respingo, folha, brilho e névoa. */
import * as THREE from 'three';
const MAX = 420;
export class Particulas {
  constructor(cena) {
    const g = this.g = new THREE.BufferGeometry(); this.p = []; this.i = 0;
    for (const [n, k] of [['position', 3], ['cor', 4], ['tam', 1]]) { const a = new THREE.BufferAttribute(new Float32Array(MAX * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); }
    for (let i = 0; i < MAX; i++) this.p.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 0, g: 0, b: 0, tam: 0, v: 0, V: 1, grav: 0, alfa: 0, cresce: 0, on: false });
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uE: { value: 600 } },
      vertexShader: 'attribute vec4 cor; attribute float tam; varying vec4 vC; uniform float uE; void main(){ vC=cor; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=tam*uE/-p.z; }',
      fragmentShader: `varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.12,d)*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.m = new THREE.Points(g, m); this.m.frustumCulled = false; this.m.renderOrder = 5; cena.add(this.m);
  }
  um(x, y, z, vx, vy, vz, r, g, b, tam, vida, grav, alfa, cresce) { const o = this.p[this.i = (this.i + 1) % MAX]; o.x = x; o.y = y; o.z = z; o.vx = vx; o.vy = vy; o.vz = vz; o.r = r; o.g = g; o.b = b; o.tam = tam; o.v = o.V = vida; o.grav = grav; o.alfa = alfa; o.cresce = cresce; }
  /* nada é criado aqui: cada tipo só reescreve vagas do reservatório */
  solta(tipo, x, y, n = 8, z = .2) {
    const r = Math.random; if (this.calmo) n = Math.ceil(n * .6);
    for (let i = 0; i < n; i++) {
      const a = r() * 2 - 1, b = r() * 2 - 1, c = r() * 2 - 1, d = r() * 2 - 1, e = r();
      switch (tipo) {
        case 'poeira': this.um(x + a * .2, y + .06, z + b * .3, c * 1.1, .3 + e * .7, d * .5, .72, .6, .44, .14 + e * .14, .45 + e * .3, -.4, .5, .5); break;
        case 'anel': { const q = i / n * TAU; this.um(x + Math.cos(q) * .3, y + .08, z + Math.sin(q) * .2, Math.cos(q) * 5.5, .5 + e, Math.sin(q) * 2.4, .8, .68, .5, .2 + e * .14, .5, -.2, .6, .5); break; }
        case 'agua': this.um(x + a * .3, y, z + b * .4, c * 2, 3 + e * 3.5, d * 1.2, .8, .95, 1, .08 + e * .1, .8, 11, .9, 0); break;
        case 'folha': this.um(x + a * .5, y + e * .5, z + b * .6, c * 1.3, .8 + e * 1.4, d, e < .5 ? .45 : .95, e < .5 ? .6 : .7, e < .5 ? .18 : .1, .09 + e * .05, 1.3, 1.6, .95, 0); break;
        case 'vento': this.um(x + a * 2.6, y - 3 + e, z + b * 1.2, c * .4, 5 + e * 3, 0, .9, 1, .96, .07 + e * .07, .95, -1, .7, 0); break;
        case 'brilho': this.um(x + a * .2, y + b * .2, z + c * .2, a * 2.2, d * 2.2 + .6, c, 3, 2.1, .7, .07 + e * .07, .5 + e * .25, 1, 1, 0); break;
        case 'giro': { const q = i / n * TAU; this.um(x + Math.cos(q) * .7, y + e * 1.3, z + Math.sin(q) * .5, -Math.sin(q) * 4, 1, Math.cos(q) * 3, .8, 1.5, 1.6, .08 + e * .07, .36, 0, .9, 0); break; }
        case 'coracao': this.um(x + a * .3, y + b * .3, z, a * 2.4, 1.6 + e * 2, c * .6, 3, .7, .8, .13 + e * .07, .8, 2, 1, 0); break;
        case 'limpa': this.um(x + a * .3, y + b * .3, z + c * .3, a * 1.8, e * 2.2, c, .5, 1.3, 1, .1 + e * .1, .6, -.5, .9, 0); break;
        case 'nevoa': this.um(x + a * .5, y + b * .3, z + c * .4, d * 1.6, .5 + e, c * .8, .6, .52, .78, .45 + e * .4, .9, -.6, .4, 1); break;
        case 'lasca': this.um(x + a * .3, y + b * .3, z + c * .2, a * 4, 2 + e * 3.5, c * 2, .62, .4, .22, .1 + e * .09, .8, 13, 1, 0); break;
      }
    }
  }
  update(dt) {
    const { position, cor, tam } = this.g.attributes, P = position.array, C = cor.array, S = tam.array; let viva = false;
    for (let i = 0; i < MAX; i++) {
      const o = this.p[i]; if (!(o.v > 0)) { if (o.on) { S[i] = 0; o.on = false; viva = true; } continue; }
      viva = o.on = true; o.v -= dt; o.vy -= o.grav * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.vx *= 1 - dt * 1.5; const k = Math.max(0, o.v / o.V), j = i * 3, q = i * 4;
      P[j] = o.x; P[j + 1] = o.y; P[j + 2] = o.z; C[q] = o.r; C[q + 1] = o.g; C[q + 2] = o.b; C[q + 3] = o.alfa * Math.min(1, k * 2); S[i] = Math.max(0, o.tam + o.cresce * (1 - k));
    }
    if (viva) position.needsUpdate = cor.needsUpdate = tam.needsUpdate = true; // parado, nada sobe para a placa de vídeo
  }
}
