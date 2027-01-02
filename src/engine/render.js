/* Renderizador, níveis de qualidade, luz do sol com sombra estável e pós-processamento. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { SOL } from './sky.js';

export const NIVEIS = {
  baixa: { dpr: 1, tex: 256, aniso: 1, sombra: 1024, reflexo: 0, post: false, pedras: 0, mato: .4, clima: false, ao: false, aa: false },
  media: { dpr: 1.4, tex: 512, aniso: 2, sombra: 1024, reflexo: 0, post: false, pedras: 1, mato: .7, clima: true, ao: true, aa: true },
  alta: { dpr: 1.75, tex: 512, aniso: 8, sombra: 2048, reflexo: 512, post: true, pedras: 1, mato: 1, clima: true, ao: true, aa: true }
};
export function nivelInicial() {
  if (window.LEVE) return 'baixa'; const o = Save.d.opt.qual; if (NIVEIS[o]) return o;
  const toque = matchMedia('(pointer:coarse)').matches, fraco = (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 4;
  return toque ? (fraco ? 'baixa' : 'media') : fraco ? 'media' : 'alta';
}

/* passe final: exposição automática (na GPU, sem ler de volta), tons ACES, cor quente, vinheta e grão */
class Final extends Pass {
  constructor() {
    super(); const V = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', rt = () => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
    this.a = rt(); this.b = rt(); this.novo = true;
    this.med = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null }, ant: { value: null }, k: { value: 1 } }, vertexShader: V,
      fragmentShader: 'uniform sampler2D t,ant; uniform float k; void main(){ float s=0.; for(int i=0;i<8;i++)for(int j=0;j<8;j++){ vec3 c=texture2D(t,(vec2(i,j)+.5)/8.).rgb; s+=log(max(dot(min(c,vec3(4.)),vec3(.21,.72,.07)),.01)); } gl_FragColor=vec4(mix(texture2D(ant,vec2(.5)).r,exp(s/64.),k)); }' }));
    this.q = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null }, e: { value: null }, h: { value: 0 }, lim: { value: 0 } }, vertexShader: V,
      fragmentShader: `uniform sampler2D t,e; uniform float h,lim; varying vec2 vUv;
        vec3 aces(vec3 x){ mat3 i=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=i*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(o*x,0.,1.); }
        void main(){ vec3 c=texture2D(t,vUv).rgb; float ex=clamp(.36/max(texture2D(e,vec2(.5)).r,.05),.85,1.3);
          c=aces(c*ex*1.25); float l=dot(c,vec3(.21,.72,.07));
          c=mix(vec3(l),c,mix(.98,1.16,lim)); c*=mix(vec3(.94,.98,1.07),vec3(1.05,1.,.93),smoothstep(0.,.65,l)); 
          vec2 q=vUv-.5; c*=1.-dot(q,q)*.5; c=pow(max(c,0.),vec3(1./2.2));
          c+=(fract(sin(dot(gl_FragCoord.xy+h,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }` }));
  }
  render(r, wb, rb, dt) {
    const m = this.med.material.uniforms; m.t.value = rb.texture; m.ant.value = this.a.texture; m.k.value = this.novo ? 1 : 1 - Math.exp(-(dt || .016) * 1.4); this.novo = false;
    r.setRenderTarget(this.b); this.med.render(r); [this.a, this.b] = [this.b, this.a];
    const u = this.q.material.uniforms; u.t.value = rb.texture; u.e.value = this.a.texture; u.h.value = Math.random() * 100; r.setRenderTarget(this.renderToScreen ? null : wb); this.q.render(r);
  }
}

/* No app recém-aberto o Android às vezes ainda não liberou o vídeo: tenta de novo com calma, e cada vez pedindo menos */
async function ligaVideo(aa) {
  let erro; for (const ms of [0, 150, 300, 600, 1000, 1500, 2500]) {
    if (ms) await new Promise(r => setTimeout(r, ms)); const velho = document.querySelector('#tela'), canvas = ms ? velho.cloneNode() : velho; if (ms) velho.replaceWith(canvas);
    try { return new THREE.WebGLRenderer(ms < 600 ? { canvas, antialias: aa, powerPreference: 'high-performance' } : { canvas, antialias: false }); } catch (e) { erro = e; }
  } throw erro;
}
export class Motor {
  static async cria() { const q = NIVEIS[nivelInicial()]; return new Motor(await ligaVideo(q.aa && !q.post)); }
  constructor(r) {
    this.nome = nivelInicial(); this.q = NIVEIS[this.nome]; this.esc = 1; this.amostras = []; this.espera = 3;
    this.r = r;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = this.q.post ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25; r.info.autoReset = false;
    this.cena = new THREE.Scene(); this.cena.fog = new THREE.FogExp2('#cdb0b0', .02);
    this.cam = new THREE.PerspectiveCamera(32, 1, .5, 400);
    const s = this.sol = new THREE.DirectionalLight('#ffcf9a', 3.6); s.castShadow = true; s.shadow.mapSize.set(this.q.sombra, this.q.sombra); s.shadow.radius = 2.5; s.shadow.bias = -.0004; s.shadow.normalBias = .035;
    Object.assign(s.shadow.camera, { left: -19, right: 19, top: 14, bottom: -14, near: 1, far: 75 }); this.cena.add(s, s.target);
    this.hemi = new THREE.HemisphereLight('#a9c4ea', '#a87d58', .5); this.cena.add(this.hemi);
    addEventListener('resize', () => this.tamanho()); this.tamanho();
  }
  tamanho() {
    const w = this.w = innerWidth || document.documentElement.clientWidth || 640, h = this.h = innerHeight || document.documentElement.clientHeight || 360, d = Math.min(devicePixelRatio || 1, this.q.dpr) * this.esc;
    this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    if (this.q.post) {
      if (!this.comp) {
        this.comp = new EffectComposer(this.r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
        this.comp.addPass(new RenderPass(this.cena, this.cam)); this.bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .38, .55, 1.7); this.comp.addPass(this.bloom); this.final = new Final(); this.comp.addPass(this.final);
      }
      this.comp.setPixelRatio(d); this.comp.setSize(w, h); this.bloom.setSize(w * d / 2, h * d / 2);
    }
  }
  /* a sombra anda em passos do tamanho de um pixel dela, para não tremer */
  foco(x, y) {
    const s = this.sol, t = s.target.position, px = 38 / this.q.sombra; t.set(x, y + 2, -2);
    const d = new THREE.Vector3(1, 0, 0), up = new THREE.Vector3(0, 1, 0), dir = SOL; d.crossVectors(up, dir).normalize(); up.crossVectors(dir, d);
    const a = t.dot(d), b = t.dot(up); t.addScaledVector(d, Math.round(a / px) * px - a).addScaledVector(up, Math.round(b / px) * px - b); s.position.copy(t).addScaledVector(dir, 38);
  }
  /* mede o ritmo e reduz custo aos poucos se o aparelho não acompanhar */
  ritmo(dt) {
    if (Save.d.opt.qual || (this.espera -= dt) > 0 || dt > .25) return; this.amostras.push(dt); if (this.amostras.length < 90) return;
    const m = this.amostras.sort((a, b) => a - b)[45]; this.amostras = []; this.espera = 1;
    if (m > 1 / 50) { if (this.esc > .62) { this.esc -= .12; this.tamanho(); } else if (this.lagoa && this.lagoa.planar && this.lagoa.planar.visible) this.lagoa.modo(0); else if (this.sol.shadow.autoUpdate) { this.sol.shadow.autoUpdate = false; this.meia = true; } }
    else if (m < 1 / 58 && this.esc < .8 && !this.subiu) { this.esc += .1; this.subiu = true; this.tamanho(); }
  }
  desenha(dt) {
    if (innerWidth && innerHeight && (innerWidth !== this.w || innerHeight !== this.h)) this.tamanho(); // nem todo aparelho avisa quando a janela muda
    if (this.meia) { this.qd = !this.qd; if (this.qd) this.sol.shadow.needsUpdate = true; }
    this.r.info.reset(); this.q.post ? this.comp.render(dt) : this.r.render(this.cena, this.cam);
  }
}
