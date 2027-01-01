/* Vida no ar, calculada inteira na placa de vídeo: poeira que vai do frio ao dourado e bandos de gaivotas.
   Um desenho para cada, sem trabalho por quadro no processador. */
import * as THREE from 'three';
export class Ar {
  constructor(cena, n) {
    const r = rng(77), p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p.set([r() * 40, r() * 13, r() * 16], i * 3); s[i] = r(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1)); this.u = { uT: { value: 0 }, uC: { value: new THREE.Vector2() }, uQ: { value: 0 }, uE: { value: 600 } };
    this.po = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.u,
      vertexShader: `attribute float s; uniform float uT,uQ,uE; uniform vec2 uC; varying float a; void main(){ vec3 p=position; p.x+=uT*(.25+s*.5); p.y+=sin(uT*(.3+s*.5)+s*40.)*.8-uT*.1*(1.-uQ); p.x=uC.x-20.+mod(p.x-uC.x,40.); p.y=uC.y-4.+mod(p.y-uC.y,13.); p.z-=11.;
        a=(.35+.65*sin(uT*(1.+s*2.)+s*60.))*smoothstep(0.,2.,20.-abs(p.x-uC.x))*mix(.28,1.,uQ); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=(.05+s*.07)*uE/-m.z; }`,
      fragmentShader: `varying float a; uniform float uQ; void main(){ float d=smoothstep(.5,.0,length(gl_PointCoord-.5)); gl_FragColor=vec4(mix(vec3(.5,.56,.8),vec3(1.,.7,.28),uQ)*d*max(a,0.)*.85,1.); }` })); this.po.frustumCulled = false; this.po.renderOrder = 6; cena.add(this.po);
    // gaivotas: cada uma é um V de quatro triângulos que bate asa
    const q = [], w = [], f = []; for (let i = 0; i < 14; i++) { const o = [r() * 70, 4 + r() * 9, -14 - r() * 26], k = .55 + r() * .5; for (const [x, z, b] of [[.28, 0, 0], [-.18, .5, .6], [-.05, 1.35, 1], [.28, 0, 0], [-.16, 0, 0], [-.18, .5, .6], [.28, 0, 0], [-.18, -.5, .6], [-.05, -1.35, 1], [.28, 0, 0], [-.16, 0, 0], [-.18, -.5, .6]]) { q.push(...o); w.push(x * k, z * k, b * k); f.push(i * 1.7); } }
    const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); h.setAttribute('w', new THREE.Float32BufferAttribute(w, 3)); h.setAttribute('f', new THREE.Float32BufferAttribute(f, 1));
    this.ga = new THREE.Mesh(h, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: this.u, vertexShader: `attribute vec3 w; attribute float f; uniform float uT,uQ; uniform vec2 uC; varying float v; void main(){ vec3 p=position; p.x=uC.x-35.+mod(p.x+uT*(1.6+fract(f)*1.4)-uC.x*.7,70.); p.y+=uC.y*.8+sin(uT*.5+f)*1.1; float plana=smoothstep(-.2,.5,sin(uT*.6+f)); v=w.z; p+=vec3(w.x,w.z*(.18+plana*sin(uT*9.+f)*.55),w.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: `varying float v; uniform float uQ; void main(){ gl_FragColor=vec4(mix(mix(vec3(.74,.76,.86),vec3(1.,.95,.86),uQ),vec3(.32,.35,.42),smoothstep(.75,1.,v)),1.); }` })); this.ga.frustumCulled = false; cena.add(this.ga);
  }
  update(t, x, y, limpo, uE) { const u = this.u; u.uT.value = t; u.uC.value.set(x, y); u.uQ.value = limpo; u.uE.value = uE; }
}
