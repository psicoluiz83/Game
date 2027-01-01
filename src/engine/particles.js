/* Partículas contextuais num único desenho: poeira, respingo, folha, brilho e névoa. */
import * as THREE from 'three';
const MAX = 420;
export class Particulas {
  constructor(cena) {
    const g = this.g = new THREE.BufferGeometry(); this.p = []; this.i = 0;
    for (const [n, k] of [['position', 3], ['cor', 4], ['tam', 1]]) { const a = new THREE.BufferAttribute(new Float32Array(MAX * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); }
    for (let i = 0; i < MAX; i++) this.p.push({ v: 0 });
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uE: { value: 600 } },
      vertexShader: 'attribute vec4 cor; attribute float tam; varying vec4 vC; uniform float uE; void main(){ vC=cor; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=tam*uE/-p.z; }',
      fragmentShader: `varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.12,d)*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.m = new THREE.Points(g, m); this.m.frustumCulled = false; this.m.renderOrder = 5; cena.add(this.m);
  }
  um(x, y, z, vx, vy, vz, c, tam, vida, grav, alfa = 1, cresce = 0) { const o = this.p[this.i = (this.i + 1) % MAX]; Object.assign(o, { x, y, z, vx, vy, vz, r: c[0], g: c[1], b: c[2], tam, v: vida, V: vida, grav, alfa, cresce }); }
  solta(tipo, x, y, n = 8, z = .2) {
    const r = Math.random, q = () => r() * 2 - 1;
    for (let i = 0; i < n; i++) ({
      poeira: () => this.um(x + q() * .2, y + .06, z + q() * .3, q() * 1.1, .3 + r() * .7, q() * .5, [.72, .6, .44], .14 + r() * .14, .45 + r() * .3, -.4, .5, .5),
      agua: () => this.um(x + q() * .3, y, z + q() * .4, q() * 2, 3 + r() * 3.5, q() * 1.2, [.8, .95, 1], .08 + r() * .1, .8, 11, .9),
      folha: () => this.um(x + q() * .5, y + r() * .5, z + q() * .6, q() * 1.3, .8 + r() * 1.4, q(), r() < .5 ? [.45, .6, .18] : [.95, .7, .1], .09 + r() * .05, 1.3, 1.6, .95),
      brilho: () => this.um(x + q() * .2, y + q() * .2, z + q() * .2, q() * 2.2, q() * 2.2 + .6, q(), [3, 2.1, .7], .07 + r() * .07, .5 + r() * .25, 1, 1),
      limpa: () => this.um(x + q() * .3, y + q() * .3, z + q() * .3, q() * 1.8, r() * 2.2, q(), [.5, 1.3, 1], .1 + r() * .1, .6, -.5, .9),
      nevoa: () => this.um(x + q() * .5, y + q() * .3, z + q() * .4, q() * 1.6, .5 + r(), q() * .8, [.6, .52, .78], .45 + r() * .4, .9, -.6, .4, 1)
    })[tipo]();
  }
  update(dt) {
    const { position: P, cor: C, tam: S } = this.g.attributes;
    for (let i = 0; i < MAX; i++) {
      const o = this.p[i]; if (o.v <= 0) { if (o.on) { S.array[i] = 0; o.on = false; } continue; }
      o.on = true; o.v -= dt; o.vy -= o.grav * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.vx *= 1 - dt * 1.5; const k = Math.max(0, o.v / o.V);
      P.array.set([o.x, o.y, o.z], i * 3); C.array.set([o.r, o.g, o.b, o.alfa * Math.min(1, k * 2)], i * 4); S.array[i] = Math.max(0, o.tam + o.cresce * (1 - k));
    }
    P.needsUpdate = C.needsUpdate = S.needsUpdate = true;
  }
}
