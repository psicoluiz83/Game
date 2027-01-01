/* Retratos: fotografa o personagem 3D de cada criança para o placar, os cartões e os minijogos. */
import * as THREE from 'three';
const aces = x => { x *= 1.15; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1); }, LUT = new Uint8ClampedArray(256).map((_, i) => Math.pow(aces(i / 255 * 1.5), 1 / 2.2) * 255);
export class Retratos {
  constructor(app) {
    this.app = app; this.guarda = {}; const c = this.cena = new THREE.Scene(); c.environment = app.motor.cena.environment; c.environmentIntensity = .55; const s = new THREE.DirectionalLight('#ffe6c4', 1.5); s.position.set(-3, 5, 6); c.add(s, new THREE.HemisphereLight('#dfeaff', '#b89a80', .55));
    this.cam = new THREE.PerspectiveCamera(20, 1, .1, 30);
  }
  chave(i, t) { return JSON.stringify([this.app.herois[i].hatId, this.app.herois[i].pf, t]); }
  /* tipo: 'rosto' ou 'corpo'; humor: normal, feliz, uau, susto, voa */
  foto(i, tipo = 'rosto', humor = 'normal') {
    const id = this.chave(i, tipo + humor); if (this.guarda[id]) return this.guarda[id]; const ks = Object.keys(this.guarda); if (ks.length > 30) delete this.guarda[ks[0]];
    const { motor, herois } = this.app, r = motor.r, h = herois[i], pai = h.g.parent, vis = h.g.visible, W = tipo === 'rosto' ? 168 : 230, H = tipo === 'rosto' ? 168 : 330, rt = new THREE.WebGLRenderTarget(W, H, { samples: 4 }); this.cena.add(h.g); h.g.visible = true;
    const voa = humor === 'voa'; h.esq = h.vEsq = 0; h.t = 1; h.ult = 0; h.pla = 0; h.anima({ x: 0, y: 0, z: 0, vx: 0, vy: 0, chao: !voa, dir: 1, olhar: voa ? .9 : .3, feliz: humor === 'feliz', uau: humor === 'uau' ? 1 : 0, susto: humor === 'susto', plana: false }, 1); if (voa) for (const b of h.br) b.rotation.z = b.q * 2.75; h.g.scale.setScalar(1);
    const top = .5 + .78 + .36 * h.ck, c = this.cam; c.aspect = W / H; if (tipo === 'rosto') { c.position.set(0, 1.34, 3.3); c.lookAt(0, 1.3, 0); } else { c.position.set(0, .95, 6.3); c.lookAt(0, .95, 0); } c.updateProjectionMatrix();
    const cor = r.getClearColor(new THREE.Color()), al = r.getClearAlpha(), tm = r.toneMapping, sh = r.shadowMap.autoUpdate; r.toneMapping = THREE.NoToneMapping; r.setClearColor(0, 0); r.setRenderTarget(rt); r.clear(); r.render(this.cena, c); const px = new Uint8Array(W * H * 4); r.readRenderTargetPixels(rt, 0, 0, W, H, px); r.setRenderTarget(null); r.setClearColor(cor, al); r.toneMapping = tm; r.shadowMap.autoUpdate = sh; rt.dispose();
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), im = g.createImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = ((H - 1 - y) * W + x) * 4, b = (y * W + x) * 4, al = px[a + 3], f = al ? 255 / al : 0; for (let k = 0; k < 3; k++) im.data[b + k] = LUT[Math.min(255, px[a + k] * f) | 0]; im.data[b + 3] = al; } g.putImageData(im, 0, 0);
    h.g.scale.setScalar(h.alt); h.yaw = .5; pai ? pai.add(h.g) : this.cena.remove(h.g); h.g.visible = vis; cv.topo = top; return this.guarda[id] = cv;
  }
}
