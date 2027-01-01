/* Lagoa Santo Antônio dos Anjos. Qualidade alta: reflexo planar real.
   Média e baixa: reflexo do céu com ondas em movimento, muito mais leve. */
import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { ondas } from './textures.js';
import { SOL } from './sky.js';

export class Lagoa {
  constructor(cena, y, q) {
    this.cena = cena; this.y = y; this.tex = ondas(); this.planar = null; this.leve = null; this.modo(q.reflexo);
  }
  modo(tam) {
    if (this.planar) this.planar.visible = false; if (this.leve) this.leve.visible = false;
    if (tam) {
      if (!this.planar) {
        this.planar = new Water(new THREE.PlaneGeometry(420, 260), { textureWidth: tam, textureHeight: tam, waterNormals: this.tex, sunDirection: SOL, sunColor: 0xffc27a, waterColor: 0x1a7f8c, distortionScale: 1.6, fog: true });
        this.planar.rotation.x = -Math.PI / 2; this.planar.material.uniforms.size.value = 2.2; this.cena.add(this.planar);
      }
      this.planar.visible = true;
    } else {
      if (!this.leve) {
        const n = this.tex; n.repeat.set(60, 38);
        this.leve = new THREE.Mesh(new THREE.PlaneGeometry(420, 260), new THREE.MeshStandardMaterial({ color: '#2b8a94', roughness: .12, metalness: .35, normalMap: n, normalScale: new THREE.Vector2(.32, .32), envMapIntensity: 1.25 }));
        this.leve.rotation.x = -Math.PI / 2; this.cena.add(this.leve);
      }
      this.leve.visible = true;
    }
  }
  cor(c, brilho) { if (this.planar) this.planar.material.uniforms.waterColor.value.copy(c).multiplyScalar(.55); if (this.leve) { this.leve.material.color.copy(c); this.leve.material.envMapIntensity = brilho; } }
  update(t, x) {
    for (const m of [this.planar, this.leve]) if (m) m.position.set(x, this.y, -40);
    if (this.planar) this.planar.material.uniforms.time.value = t * .55;
    if (this.leve && this.leve.visible) this.tex.offset.set(x / 7 + t * .02, t * .014);
  }
}
