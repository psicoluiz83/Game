/* Céu de fim de tarde e luz ambiente coerente: o próprio céu ilumina a cena. */
import * as THREE from 'three';

export const SOL = new THREE.Vector3(-.62, .5, .6).normalize();
export function criarCeu() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uT: { value: 0 }, uLimpo: { value: 0 }, uAlto: { value: new THREE.Color() }, uMeio: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uFaixa: { value: new THREE.Color() }, uAzul: { value: new THREE.Color() }, uEst: { value: 0 } },
    vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 d; uniform float uT,uLimpo,uEst; uniform vec3 uAlto,uMeio,uHor,uFaixa,uAzul;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
      void main(){ vec3 v=normalize(d); float y=v.y;
        vec3 alto=uAlto, meio=uMeio, hor=uHor, chao=vec3(.34,.27,.22);
        vec3 c=mix(hor,meio,smoothstep(0.,.08,y)); c=mix(c,uFaixa,smoothstep(.06,.17,y)); c=mix(c,uAzul,smoothstep(.13,.34,y)); c=mix(c,alto,smoothstep(.3,.8,y));
        if(uEst>0.&&y>.1){ vec2 g=v.xy*46.; float e=h(floor(g)); vec2 f=fract(g)-.5; c+=uEst*step(.955,e)*smoothstep(.16,.0,length(f))*(.6+.4*sin(uT*2.+e*90.))*smoothstep(.12,.4,y); }
        if(y>0.){ vec2 p=v.xz/(y+.18)*1.1+vec2(uT*.008,0.); float q=smoothstep(.48,.78,fb(p)); float l=smoothstep(.45,.9,fb(p+vec2(.12,-.1))); c=mix(c,mix(vec3(1.3,.86,.62),vec3(.66,.5,.58),l),q*.75*smoothstep(0.,.12,y)); }
        else c=mix(hor,chao,smoothstep(0.,-.25,y));
        vec3 cin=mix(vec3(.55,.5,.66),vec3(.36,.36,.52),smoothstep(0.,.6,y)); c=mix(mix(c,cin,.62),c,uLimpo);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), mat); m.frustumCulled = false; m.renderOrder = -10; return m;
}
const PADRAO = { alto: [.16, .36, .68], meio: [.98, .62, .36], hor: [1.25, .82, .5], faixa: [.66, .58, .68], azul: [.3, .52, .82] };
export function pintaCeu(ceu, t = {}) { const u = ceu.material.uniforms; for (const [k, n] of [['alto', 'uAlto'], ['meio', 'uMeio'], ['hor', 'uHor'], ['faixa', 'uFaixa'], ['azul', 'uAzul']]) { if (t[k]) { u[n].value.set(t[k]); if (k === 'hor') u[n].value.multiplyScalar(1.2); } else u[n].value.fromArray(PADRAO[k]); } u.uEst.value = t.estrelas || 0; }
/* luz indireta: o céu (com o sol quente) vira mapa de ambiente para todos os materiais */
export function ambiente(renderer) {
  const cena = new THREE.Scene(), ceu = criarCeu(); ceu.material.uniforms.uLimpo.value = 1; pintaCeu(ceu); cena.add(ceu);
  const sol = new THREE.Mesh(new THREE.SphereGeometry(.7, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(14, 9, 5) })); sol.position.copy(SOL).multiplyScalar(8); cena.add(sol);
  const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(cena, .03, .1, 30); pm.dispose(); return rt.texture;
}
