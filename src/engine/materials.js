/* Biblioteca de materiais. Um único ajuste de shader acrescenta variação em
   grande escala, umidade perto da água, poças e poeira nas faces de cima. */
import * as THREE from 'three';
import { pbr } from './textures.js';

export const clima = { uAgua: { value: -1.5 }, uLimpo: { value: 0 }, uVento: { value: 0 } };

/* névoa com altura: mais densa junto ao chão, some conforme o lixo é recolhido */
THREE.ShaderChunk.fog_pars_vertex = `#ifdef USE_FOG
varying float vFogDepth; varying vec3 vFogW;
#endif`;
THREE.ShaderChunk.fog_vertex = `#ifdef USE_FOG
vFogDepth = -mvPosition.z; vFogW = (inverse(viewMatrix) * mvPosition).xyz;
#endif`;
THREE.ShaderChunk.fog_pars_fragment = THREE.ShaderChunk.fog_pars_fragment.replace('varying float vFogDepth;', 'varying float vFogDepth; varying vec3 vFogW;');
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
float fAlt = mix(1.0, .35, smoothstep(-1.0, 14.0, vFogW.y));
float fD = vFogDepth * fAlt * fogDensity;
gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 1.0 - exp(-fD * fD));
#endif`;

/* balanço do vento: quanto mais longe da base da peça, mais ela se move */
const sopra = (s, v) => { s.uniforms.uVento = clima.uVento; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uVento;').replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec4 wq=vec4(0.,0.,0.,1.);
      #ifdef USE_INSTANCING
        wq=instanceMatrix*wq;
      #else
        wq=vec4(position,1.);
      #endif
      float am=${v.toFixed(3)}*min(length(position),2.5), fa=wq.x*.55+wq.z*.8; transformed.x+=am*(sin(uVento*1.7+fa)+.45*sin(uVento*4.1+fa*2.3)); transformed.z+=am*.5*sin(uVento*2.3+fa*1.4); }`); };
function tempo(mat, { molha = 0, poeira = 0, poca = 0, varia = 0, base = 0, vento = 0 }) {
  mat.onBeforeCompile = s => {
    if (vento) sopra(s, vento);
    Object.assign(s.uniforms, { uAgua: clima.uAgua, uT: { value: new THREE.Vector3(molha, poeira, poca) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWP=(inverse(viewMatrix)*mvPosition).xyz; vWN=inverseTransformDirection(transformedNormal,viewMatrix);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWP; varying vec3 vWN; uniform float uAgua; uniform vec3 uT; float tMolha; float tPoca;
      float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float mac=ru(vWP*.55), cima=clamp(vWN.y,0.,1.);
      diffuseColor.rgb*=mix(.84,1.1,mac);${varia ? `
      { float tl=h31(floor(vWP*vec3(3.6,2.2,3.6))+2.); diffuseColor.rgb*=mix(vec3(.74,.7,.68),vec3(1.24,1.06,.92),tl); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.34,.2),smoothstep(.62,.85,ru(vWP*.9+4.))*.4); }` : ''}${base ? `
      { float su=ru(vWP*vec3(1.1,.5,1.1)+9.), esc=ru(vWP*vec3(5.,.7,5.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.66,.58),smoothstep(.55,.9,su)*.5+smoothstep(.7,.95,esc)*.22); }` : ''}
      float po=uT.y*cima*smoothstep(.45,.8,ru(vWP*1.3+7.));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.44,.3),po*.5);
      tMolha=uT.x*(1.-smoothstep(uAgua+.1,uAgua+1.1+mac*.5,vWP.y));
      tPoca=uT.z*smoothstep(.93,.99,cima)*smoothstep(.62,.7,ru(vWP*vec3(.5,.0,.9)+3.));
      tMolha=max(tMolha,tPoca); diffuseColor.rgb*=mix(1.,.5,tMolha);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,mix(.28,.05,tPoca),tMolha);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,tPoca*.94));');
  };
  mat.customProgramCacheKey = () => `t${molha}|${poeira}|${poca}|${varia}|${base}|${vento}`;
}

const DEF = { // textura, repetições por metro, clima, extras
  calcada: ['calcada', .36, { poca: 1, poeira: .5 }], pedra: ['liso', 1.2, { poca: .8, poeira: .6, molha: 1 }, { roughness: 1.3 }], cantaria: ['cantaria', .4, { molha: 1 }],
  reboco: ['reboco', .22, { poeira: .5, base: 1 }], telha: ['telha', .45, { poeira: .5, varia: 1 }], madeira: ['madeira', .5, { molha: 1, poeira: .5 }], ferro: ['ferro', .9, {}],
  bronze: ['liso', .8, {}, { roughness: .8 }], areia: ['areia', .3, { molha: 1 }], terra: ['terra', .25, { molha: 1 }], grama: ['grama', .3, { poeira: .2 }], rocha: ['rocha', .3, { molha: 1, poeira: .4 }], asfalto: ['asfalto', .4, { poca: .7 }], folha: ['folha', .7, { vento: .035 }], pano: ['tecido', .9, { vento: .03 }], tecido: ['tecido', .9, {}], liso: ['liso', .8, {}], palha: ['palha', 1, {}]
};
export function criarMateriais(q) {
  const M = {};
  for (const k in DEF) {
    const [t, esc, cl, ex] = DEF[k], m = pbr(t, q.aniso);
    M[k] = new THREE.MeshStandardMaterial({ map: m.map, normalMap: m.normalMap, roughnessMap: m.orm, metalnessMap: m.orm, aoMap: q.ao ? m.orm : null, roughness: 1, metalness: k === 'ferro' ? 1 : 0, vertexColors: true, ...ex });
    M[k].userData.esc = esc; if (q.clima) tempo(M[k], cl); else if (cl.vento) { M[k].onBeforeCompile = s => sopra(s, cl.vento); M[k].customProgramCacheKey = () => 'v' + cl.vento; }
  }
  M.vidro = new THREE.MeshStandardMaterial({ color: '#33475a', roughness: .08, metalness: .55, vertexColors: true }); M.vidro.userData.esc = 1;
  M.luz = new THREE.MeshStandardMaterial({ color: '#ffcf87', emissive: '#ffb04a', emissiveIntensity: 3.2, vertexColors: true }); M.luz.userData.esc = 1;
  M.ouro = new THREE.MeshStandardMaterial({ color: '#ffc02e', roughness: .24, metalness: 1, vertexColors: true }); M.ouro.userData.esc = 1;
  return M;
}
export const simples = (cor, r = .6, ex = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: r, ...ex });
