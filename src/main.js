/* Ponto de entrada: carrega, liga as partes e roda o laço do jogo. */
import * as THREE from 'three';
import { Motor } from './engine/render.js';
import { preparar } from './engine/textures.js';
import { criarMateriais } from './engine/materials.js';
import { criarCeu, ambiente } from './engine/sky.js';
import { Lagoa } from './engine/water.js';
import { Particulas } from './engine/particles.js';
import { Camera } from './engine/camera.js';
import { Heroi } from './game/hero.js';
import { Fase } from './game/stage.js';
import { memoria } from './game/memory.js';
import { Interface } from './ui/ui.js';
import { Toque } from './ui/touch.js';

const PASSO = 1 / 60, espera = (ms = 30) => new Promise(r => setTimeout(r, ms));
const carga = p => { $('#carga i').style.width = p * 100 + '%'; };

/* entrada de menu: guarda o quadro anterior em separado e diz se veio do controle */
let menuAntes = [{}, {}], menuAgora = [{}, {}];
Inp.hitMenu = (i, k) => !!menuAgora[i][k] && !menuAntes[i][k];
function leMenu() { menuAntes = menuAgora; menuAgora = [0, 1].map(i => { const o = {}; for (const k of 'lruda') o[k] = !!Inp.pad[i][k] || Inp.map[i][k].some(c => Inp.keys[c]); return o; }); Inp.porPad = [0, 1].some(i => Object.values(Inp.pad[i]).some(Boolean)); }

class App {
  async inicia() {
    try { await Promise.race([document.fonts.load('800 20px Grandstander'), espera(2500)]); } catch (e) { /* usa a fonte reserva */ }
    const m = this.motor = new Motor($('#tela')); carga(.1); await espera(); preparar(m.q.tex); carga(.25); await espera(); const mats = this.mats = criarMateriais(m.q); carga(.6); await espera();
    this.ceu = criarCeu(); m.cena.add(this.ceu); m.cena.environment = ambiente(m.r); m.cena.environmentIntensity = .62; this.lagoa = m.lagoa = new Lagoa(m.cena, -1.35, m.q); this.part = new Particulas(m.cena); this.camera = new Camera(m.cam);
    this.herois = [0, 1].map(i => new Heroi(i, mats)); this.herois.forEach(h => m.cena.add(h.g)); carga(.75); await espera(); this.ui = window.UI = new Interface(this); this.toque = new Toque(); this.t = 0; this.jogado = 0; this.cena = null;
    await this.menu(); carga(1); m.r.compile(m.cena, m.cam); await espera(60); this.ult = performance.now(); m.r.setAnimationLoop(t => this.quadro(t)); $('#carga').classList.add('fim'); setTimeout(() => $('#carga').remove(), 700);
  }
  quem() { const c = this.ui ? this.ui.cfg : { modo: 'coop' }; return c.modo === 'solo' ? [c.um] : [0, 1]; }
  pausado() { return this.estado === 'pausa'; }
  vestir() { this.herois.forEach((h, i) => h.chapeu(Save.d.hat[i])); }
  async nova(cfg) { if (this.fase) { this.fase.desmonta(); this.fase = null; } this.camera.solta(); this.fase = new Fase(LEVELS[0], this, cfg); this.motor.sol.shadow.needsUpdate = true; }
  async menu() {
    if (this.recarrega) { location.reload(); return; } Voz.stop(); this.ui.semHud(); if (this.saiMem) { this.saiMem(); this.saiMem = null; } this.ui.el.innerHTML = '<section class="tela espera"></section>'; await espera();
    await this.nova({ modo: 'coop', quem: [0, 1], dif: [1, 1] }); this.estado = 'menu'; this.fase.estado = 'menu'; const [a, b] = this.fase.js; a.x = 9.3; b.x = 10.7; a.z = b.z = 1.1; Inp.solo = -1; Snd.play('menu'); this.cansou() ? this.ui.descanso() : this.ui.inicio();
  }
  cansou() { const l = +Save.d.opt.limit; return l > 0 && this.jogado > l * 60; }
  async comecar() {
    if (this.cansou()) { this.ui.descanso(); return; }
    Voz.stop(); if (this.saiMem) { this.saiMem(); this.saiMem = null; } this.ui.semHud(); this.ui.el.innerHTML = '<section class="tela espera"><p>Preparando a fase...</p></section>'; await espera(40); const q = this.quem(), modo = this.ui.cfg.modo; await this.nova({ modo, quem: q, dif: [...Save.d.diff] }); Inp.solo = q.length > 1 ? -1 : q[0]; this.toque.monta(q, Save.d.diff); this.pausaPor = null;
    if (!Save.d.intro) { this.estado = 'historia'; this.cena = 0; this.camera.solta(); this.ui.historia(0); } else this.vai();
  }
  proxCena(pula) { if (pula || ++this.cena > 2) { Save.d.intro = true; Save.put(); Voz.stop(); this.vai(); } else this.ui.historia(this.cena); }
  vai() { this.estado = 'jogo'; this.ui.fecha(); this.camera.solta(); this.camera.segue(this.fase.js, 1, true); this.ui.hud(this.fase); this.ui.aviso(LEVELS[0].nome); Voz.say(LEVELS[0].nome + '. ' + LEVELS[0].frase); Snd.play(LEVELS[0].som); Snd.ambiente(); }
  pausar(v) { if (v && this.estado === 'jogo') { this.antes = this.estado; this.estado = 'pausa'; this.mem = $('.mem'); if (this.mem) this.mem.remove(); this.ui.pausa(); } else if (!v && this.estado === 'pausa') { this.estado = 'jogo'; this.ui.fecha(); if (this.mem) { this.ui.el.append(this.mem); this.ui.open = true; this.mem = null; } } }
  async chegou(f) { Snd.play('menu'); const r = await memoria(this, f.cfg); this.saiMem = null; if (f !== this.fase) return; f.js.forEach(j => { const n = f.cfg.quem.indexOf(j.i); j.pontos += r.pares[n] * 5; }); this.camera.solta(); f.premio(); this.ui.semHud(); this.premiar(f); }
  premiar(f) {
    const d = Save.d, figs = []; if (Save.sticker('centro')) figs.push('centro'); if (Save.sticker('casario')) figs.push('casario'); figs.push(...f.figs); const est = 1 + ((f.feitos || 0) >= f.total * .7 ? 1 : 0) + (f.js.reduce((s, j) => s + j.ouro, 0) >= f.dourados ? 1 : 0); d.stars.centro = Math.max(d.stars.centro || 0, est); d.shells += f.js.reduce((s, j) => s + j.conchas, 0); if (f.cfg.modo === 'coop') d.coop++; if (f.cfg.modo === 'comp') { const [a, b] = f.js; if (a.pontos !== b.pontos) d.wins[a.pontos > b.pontos ? 0 : 1]++; } Save.put(); Voz.say(f.js.length > 1 ? 'Vocês conseguiram o primeiro cristal de luz!' : 'Você conseguiu o primeiro cristal de luz!'); setTimeout(() => { if (f === this.fase && f.estado === 'premio') this.ui.resultado({ fase: f, est, figs }); }, 4200);
  }
  quadro(agora) {
    const bruto = (agora - this.ult) / 1000, dt = Math.min(.1, Math.max(0, bruto)); this.ult = agora; if (!this.fase) return; this.t += dt; const jogo = this.estado === 'jogo', f = this.fase; this.acum = (this.acum || 0) + dt; let n = 0;
    if (Inp.pause) { Inp.pause = false; this.pausar(this.estado === 'jogo'); }
    while (this.acum >= PASSO) { this.acum -= PASSO; Inp.read(); leMenu(); if (Inp.start) this.pausar(this.estado === 'jogo'); this.ui.navega(); if (this.estado !== 'pausa' && this.estado !== 'historia') f.passo(PASSO); if (++n > 6) { this.acum = 0; break; } }
    if (jogo) this.jogado += dt;
    this.desenha(this.estado === 'pausa' ? 0 : dt); this.motor.ritmo(bruto); this.toque.mostra(this.estado === 'jogo' && f.estado === 'jogo');
  }
  desenha(dt) {
    const f = this.fase, c = this.camera, asp = this.motor.cam.aspect; f.atualiza3D(dt); if (this.estado === 'menu') { const q = asp < 1 ? 1.5 : 1, lado = asp < 1 ? 0 : this.ui.qual === 'inicio' ? -1.9 : 0; c.x = 10; c.plano(10 + lado + Math.sin(this.t * .2) * .5, 2.1, 7.6 * q, 10 + lado, asp < 1 ? .6 : 1.25, 0, dt || .016, 2.5); } else if (this.estado === 'historia') { const P = f.L.pontos, p = [P[3], P[7], P[1]][this.cena || 0] || P[0]; c.x = p.x; c.plano(p.x + Math.sin(this.t * .25) * 3, p.y + 4, 15, p.x, p.y + 3.4, -5, dt || .016, 1.3); } else if (dt) f.camera3D(dt);
    this.part.update(dt); this.ceu.material.uniforms.uT.value = this.t; this.ceu.position.copy(this.motor.cam.position); this.lagoa.update(this.t, c.x); this.part.m.material.uniforms.uE.value = this.motor.r.domElement.height / 2 / Math.tan(this.motor.cam.fov * Math.PI / 360); this.motor.foco(c.x, this.estado === 'jogo' ? c.y - 2 : 0); this.motor.desenha(dt || .016);
  }
}
const app = window.JOGO = new App(); window.THREE_REV = THREE.REVISION;
app.inicia().catch(e => { console.error(e); const p = $('#carga p'); if (p) p.textContent = 'Não foi possível iniciar o 3D neste aparelho. Atualize o navegador e confira se a aceleração de vídeo está ligada.'; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { app.pausar(true); Voz.stop(); if (Snd.ac) Snd.ac.suspend(); } else if (Snd.ac) Snd.ac.resume(); });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && window.PWA) navigator.serviceWorker.register('sw.js').catch(() => {});
