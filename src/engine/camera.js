/* Câmera lateral: enquadra os dois irmãos, abre e fecha o zoom com calma e treme de leve. */
import * as THREE from 'three';
export class Camera {
  constructor(cam) { this.c = cam; this.x = 0; this.y = 2; this.d = 15; this.olha = 0; this.tr = 0; this.t = 0; }
  tremer(v) { if (Save.d.opt.calmo) return; this.tr = Math.min(1, this.tr + v); }
  /* metade da largura visível no plano do jogo */
  meia(d = this.d) { return Math.tan(this.c.fov * Math.PI / 360) * d * this.c.aspect; }
  segue(js, dt, ja) {
    const xs = js.map(j => j.x), ys = js.map(j => j.yc), a = Math.min(...xs), b = Math.max(...xs), lo = Math.min(...ys), hi = Math.max(...ys), asp = this.c.aspect, tg = Math.tan(this.c.fov * Math.PI / 360);
    const lider = js.reduce((m, j) => m + j.vx, 0) / js.length; this.olha += (clamp(lider * .42, -2, 2.4) - this.olha) * (1 - Math.exp(-dt * 2));
    const dist = clamp(Math.max(13.5, (b - a + 7) / 2 / tg / asp, (hi - lo + 6) / 2 / tg, 5.6 / tg / asp), 13.5, 27), k = ja ? 1 : 1 - Math.exp(-dt * 4), kz = ja ? 1 : 1 - Math.exp(-dt * (dist > this.d ? 3 : 1.1));
    this.d += (dist - this.d) * kz; this.x += ((a + b) / 2 + this.olha - this.x) * k; this.y += ((lo + hi) / 2 + 2.35 + (this.d - 13.5) * .1 - this.y) * (ja ? 1 : 1 - Math.exp(-dt * 3)); this.aplica(dt);
  }
  aplica(dt) {
    this.t += dt; this.tr = Math.max(0, this.tr - dt * 2.2); const s = this.tr * this.tr * .22, t = this.t * 38;
    this.c.position.set(this.x + Math.sin(t) * s, this.y + 1.5 + Math.sin(t * 1.3 + 1) * s, this.d); this.c.lookAt(this.x + Math.sin(t) * s * .6, this.y - .1, 0);
  }
  plano(px, py, pz, ax, ay, az, dt, v = 1.5) { // enquadramento livre, para menu e cenas
    const k = 1 - Math.exp(-dt * v), c = this.c; this.p = this.p || c.position.clone(); this.a = this.a || new THREE.Vector3(ax, ay, az);
    this.p.lerp(new THREE.Vector3(px, py, pz), k); this.a.lerp(new THREE.Vector3(ax, ay, az), k); c.position.copy(this.p); c.lookAt(this.a);
  }
  solta() { this.p = this.a = null; }
}
