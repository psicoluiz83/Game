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
import { Retratos } from './game/retrato.js';
import { brinca, saber } from './game/minis.js';
import { Ar } from './engine/ar.js';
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
    const m = this.motor = await Motor.cria(); carga(.1); await espera(); preparar(m.q.tex); carga(.25); await espera(); const mats = this.mats = criarMateriais(m.q); carga(.6); await espera();
    this.ceu = criarCeu(); m.cena.add(this.ceu); m.cena.environment = ambiente(m.r); m.cena.environmentIntensity = .62; this.lagoa = m.lagoa = new Lagoa(m.cena, -1.35, m.q); this.part = new Particulas(m.cena); this.ar = new Ar(m.cena, { baixa: 90, media: 180, alta: 300 }[m.nome] || 150); this.camera = new Camera(m.cam); this.v = new THREE.Vector3();
    this.herois = [0, 1].map(i => new Heroi(i, mats)); this.herois.forEach(h => m.cena.add(h.g)); this.retratos = new Retratos(this); carga(.75); await espera(); this.ui = window.UI = new Interface(this); this.toque = new Toque(); this.t = this.gelo = this.jogado = 0; this.atual = 0; this.cena = null; this.opcoes();
    await this.menu(); carga(1); await espera(60); this.ult = performance.now(); m.r.setAnimationLoop(t => this.quadro(t)); $('#carga').classList.add('fim'); setTimeout(() => $('#carga').remove(), 700); window.ABERTURA.pronto();
    m.r.domElement.addEventListener('webglcontextlost', () => { Save.put(); setTimeout(() => { if (m.r.getContext().isContextLost()) location.reload(); }, 4000); }); // o vídeo costuma voltar sozinho
  }
  /* opções que mexem em mais de um sistema */
  opcoes() { const o = Save.d.opt; document.body.classList.toggle('contraste', !!o.contraste); document.body.classList.toggle('calmo', !!o.calmo); this.part.calmo = !!o.calmo; }
  quem() { const c = this.ui ? this.ui.cfg : { modo: 'coop' }; return c.modo === 'solo' ? [c.um] : [0, 1]; }
  cfg() { return { modo: this.ui.cfg.modo, quem: this.quem(), dif: [...Save.d.diff] }; }
  pausado() { return this.estado === 'pausa'; }
  congela(s) { if (!Save.d.opt.calmo) this.gelo = Math.max(this.gelo, s); }
  vestir(i) { this.herois.forEach((h, n) => { if (i === undefined || i === n) h.veste(perfil(n)); }); leNomes(); }
  naTela(x, y) { const v = this.v.set(x, y, 0).project(this.motor.cam); return [(v.x * .5 + .5) * innerWidth, (.5 - v.y * .5) * innerHeight]; }
  async nova(cfg, n = 0) {
    if (this.fase) { this.fase.desmonta(); this.fase = null; } this.camera.solta(); this.fase = new Fase(LEVELS[n], this, cfg); this.motor.sol.shadow.needsUpdate = true;
    this.camera.segue(this.fase.js, 1, true); this.fase.atualiza3D(.016); this.motor.r.compile(this.motor.cena, this.motor.cam); // materiais prontos antes do primeiro quadro: sem engasgo ao entrar
  }
  limpaTela() { Voz.stop(); if (this.saiMem) { this.saiMem(); this.saiMem = null; } this.mini = null; this.ui.semHud(); }
  async menu(depois) {
    if (this.recarrega) { location.reload(); return; } this.limpaTela(); Inp.solo = -1;
    if (this.estado !== 'livre' || !this.fase) { this.ui.el.innerHTML = '<section class="tela espera"></section>'; await espera(); await this.nova({ modo: 'coop', quem: [0, 1], dif: [1, 1] }, LEVELS.length - 1); this.fase.estado = 'menu'; }
    this.estado = 'menu'; this.palco(); Snd.play('menu'); Snd.clima(1); this.cansou() ? this.ui.descanso() : this.ui[depois || 'inicio']();
  }
  /* quem aparece ao pé do Farol no menu: a dupla, quem joga sozinho ou quem está sendo editado */
  palco(i) {
    const f = this.fase, L = f.L, x = this.px = f.marco.x + 3.4, so = this.ui.cfg.modo === 'solo' ? this.ui.cfg.um : -1; for (const l of [L.barris, L.bichos, L.perigos, L.caixas, L.bandeiras]) for (const b of l) { b.fora = b.ok = true; b.m.visible = false; } L.itens.forEach(o => { o.ok = true; if (o.m) o.m.visible = false; if (o.nev) o.nev.visible = false; });
    f.js.forEach((j, n) => { j.x = i === undefined ? so < 0 ? x - .7 + n * 1.4 : n === so ? x : x - 90 : n === i ? x : x - 90; j.z = 1.9; j.y = f.solo(j.x) ?? 0; }); this.edita = i;
  }
  cansou() { const l = +Save.d.opt.limit; return l > 0 && this.jogado > l * 60; }
  async comecar(n = this.atual) {
    if (this.cansou()) { this.ui.descanso(); return; }
    const refaz = this.estado === 'pausa' || this.ui.qual === 'resultado' && n === this.atual; this.atual = n; this.limpaTela(); this.ui.el.innerHTML = `<section class="tela espera"><p>${LEVELS[n].nome}</p></section>`; await espera(40); const c = this.cfg(), q = c.quem; await this.nova(c, n); Inp.solo = q.length > 1 ? -1 : q[0]; this.toque.monta(q, Save.d.diff); this.pausaPor = null;
    if (!Save.d.intro) this.conta(q.length > 1 ? HISTORIA : HISTORIA_SO, () => { Save.d.intro = true; Save.put(); this.vai(true); }); else this.vai(!refaz);
  }
  /* cenas com texto: a abertura e o final */
  conta(lista, fim) { this.roteiro = { lista, fim }; this.cena = 0; this.estado = 'historia'; this.camera.solta(); this.ui.historia(lista, 0); }
  proxCena(pula) { const r = this.roteiro; if (pula || ++this.cena >= r.lista.length) { Voz.stop(); r.fim(); } else this.ui.historia(r.lista, this.cena); }
  vai(abertura) {
    const f = this.fase, d = f.def; this.estado = 'jogo'; this.ui.fecha(); this.ui.hud(f); Snd.play(d.som); Snd.clima(0); Snd.ambiente(); Voz.say(d.nome + '. ' + d.frase); this.camera.solta();
    if (abertura && !Save.d.opt.calmo) { f.comecaIntro(); this.ui.pulaIntro(true); } else { this.camera.segue(f.js, 1, true); this.ui.aviso(d.nome); }
  }
  fimIntro() { this.fase.fimIntro(); this.ui.pulaIntro(false); this.ui.aviso(this.fase.def.nome); Inp.clear(); }
  pausar(v) {
    if (v && (this.estado === 'jogo' || this.estado === 'livre')) { this.antes = this.estado; this.estado = 'pausa'; Voz.stop(); this.mem = $('#ui > .mem, #ui > .mini, #ui > .saber'); if (this.mem) this.mem.remove(); this.ui.pausa(this.antes === 'livre'); }
    else if (!v && this.estado === 'pausa') { this.estado = this.antes; this.ui.fecha(); if (this.mem) { this.ui.el.append(this.mem); this.ui.open = !this.mini; const b = this.mem.querySelector('button'); if (b && !this.mini) b.focus(); this.mem = null; } }
  }
  /* brincadeira no meio do caminho, onde a paisagem muda */
  async meio(f) { const r = await brinca(this, f.def.minis[0], f.cfg); if (f !== this.fase) return; this.soma(f, r); this.volta(f); }
  volta(f) { this.toque.monta(f.cfg.quem, Save.d.diff); this.ui.open = false; Inp.clear(); this.ui.hud(f); }
  soma(f, r) { f.js.forEach(j => { j.pontos += r.pts[f.cfg.quem.indexOf(j.i)]; }); }
  async chegou(f) {
    Snd.play('menu'); const m = f.def.minis, r = await brinca(this, m[m.length - 1], f.cfg); if (f !== this.fase) return; this.soma(f, r);
    if (Save.d.opt.saber !== false) { const s = await saber(this, f.def.id, f.cfg); if (f !== this.fase) return; this.soma(f, s); f.saber = s; const d = Save.d.saber, v = s.certas; d[f.def.id] = Math.max(d[f.def.id] || 0, v); f.js.forEach(j => { j.conchas += v * 2; }); }
    this.toque.monta(f.cfg.quem, Save.d.diff); this.camera.solta(); f.premio(); this.ui.semHud(); this.premiar(f);
  }
  premiar(f) {
    const d = Save.d, id = f.def.id, n = LEVELS.indexOf(f.def), figs = []; if (id === 'centro') for (const k of ['centro', 'casario']) if (Save.sticker(k)) figs.push(k); figs.push(...f.figs);
    const est = 1 + ((f.feitos || 0) >= f.total * .7 ? 1 : 0) + (f.js.reduce((s, j) => s + j.ouro, 0) >= f.dourados ? 1 : 0); d.stars[id] = Math.max(d.stars[id] || 0, est); d.vezes[id] = (d.vezes[id] || 0) + 1; d.shells += f.js.reduce((s, j) => s + j.conchas, 0);
    if (f.cfg.modo === 'coop') d.coop++; if (f.cfg.modo === 'comp') { const [a, b] = f.js; if (a.pontos !== b.pontos) d.wins[a.pontos > b.pontos ? 0 : 1]++; } Save.put(); Voz.say(`${f.js.length > 1 ? 'Vocês conseguiram' : 'Você conseguiu'} o ${ORDEM[n]} cristal de luz!`);
    const mostra = () => { if (f !== this.fase) return; this.estado = 'jogo'; this.ui.resultado({ fase: f, est, figs, n }); };
    setTimeout(() => { if (f !== this.fase || f.estado !== 'premio') return; if (id === 'farol') { f.dona.visible = true; f.dona.humor(true); f.dona.position.set(f.marco.x - 3.7, f.marco.y + 3.9, -1); f.dona.scale.setScalar(.42); d.end = true; Save.put(); this.conta(FINAL, mostra); } else mostra(); }, 4600);
  }
  /* brincadeiras avulsas, pelo menu */
  async brincar(id) {
    const c = this.cfg(); Voz.stop(); this.estado = 'livre'; this.ui.fecha(); Inp.solo = c.quem.length > 1 ? -1 : c.quem[0]; const q = id.startsWith('q-'), r = q ? await saber(this, id.slice(2), c) : await brinca(this, id, c); if (this.estado !== 'livre') return;
    if (q) { const k = id.slice(2); Save.d.saber[k] = Math.max(Save.d.saber[k] || 0, r.certas); } Save.d.shells += q ? r.certas * 2 : Math.round(r.pts.reduce((a, b) => a + b, 0) / r.pts.length / 3); Save.put(); Inp.solo = -1; this.estado = 'menu'; Snd.play('menu'); this.ui.brincadeiras();
  }
  quadro(agora) {
    const bruto = (agora - this.ult) / 1000, dt = Math.min(.1, Math.max(0, bruto)); this.ult = agora; if (!this.fase) return; this.t += dt; const jogo = this.estado === 'jogo', ativo = jogo || this.estado === 'livre', f = this.fase;
    if (this.gelo > 0) this.gelo -= dt; const gela = this.gelo > 0 && f.estado === 'jogo' && !this.mini; this.acum = gela ? 0 : (this.acum || 0) + dt; let n = 0;
    if (Inp.pause) { Inp.pause = false; this.pausar(ativo); }
    while (this.acum >= PASSO) {
      this.acum -= PASSO; Inp.read(); leMenu(); if (Inp.start) this.pausar(this.estado === 'jogo' || this.estado === 'livre'); this.ui.navega();
      if (this.mini) { if (this.estado === 'jogo' || this.estado === 'livre') this.mini.passo(PASSO); } else if (f.estado === 'intro') { if (jogo && Inp.now.some((x, i) => Inp.act(i) || Inp.hit(i, 'b'))) this.fimIntro(); } else if (this.estado !== 'pausa' && this.estado !== 'historia' && this.fase) f.passo(PASSO);
      if (++n > 6 || f !== this.fase) { this.acum = 0; break; }
    }
    if (ativo) this.jogado += dt; if (f !== this.fase || !this.fase) return;
    if (this.mini) { if (this.estado !== 'pausa') this.mini.desenha(); } else { this.desenha(this.estado === 'pausa' ? 0 : gela ? .0001 : dt); this.motor.ritmo(bruto); }
    this.toque.mostra(ativo && this.estado !== 'pausa' && (this.mini ? true : f.estado === 'jogo' && !this.ui.open));
  }
  desenha(dt) {
    const f = this.fase, c = this.camera, asp = this.motor.cam.aspect, em = this.estado === 'pausa' ? this.antes : this.estado; f.atualiza3D(dt);
    if (em === 'menu' || em === 'livre') {
      if (this.edita !== undefined) { const j = f.js[this.edita], al = alturaDe(perfil(this.edita).idade), r = asp < 1; c.x = j.x; c.plano(j.x + (r ? .1 : 1.3 * asp / 1.9), j.y + (r ? al * 2 - 2.3 : .95), r ? 11.1 : 5.9, j.x + (r ? 0 : 1.3 * asp / 1.9), j.y + (r ? al * 2 - 2.6 : .84), 1.9, dt || .016, 5); }
      else { const r = asp < 1, ini = this.ui.qual === 'inicio', y = f.marco.y, X = this.px, s = Math.sin(this.t * .2) * .35; c.x = X; ini && !r ? c.plano(X - 5.2 + s, y + 1.3, 12.2, X - 5.2, y + 4.35, 0, dt || .016, 2.5) : ini ? c.plano(X - 1.9 + s, y + 1.4, 18.5, X - 1.9, y + 3.3, 0, dt || .016, 2.5) : c.plano(X + s, y + 2.1, r ? 11.4 : 7.6, X, y + (r ? .6 : 1.25), 0, dt || .016, 2.5); }
    } else if (em === 'historia' && f.estado !== 'premio') { const P = f.L.pontos, p = [P[3], P[7], P[1]][this.cena || 0] || P[0]; c.x = p.x; c.plano(p.x + Math.sin(this.t * .25) * 3, p.y + 4, 15, p.x, p.y + 3.4, -5, dt || .016, 1.3); }
    else if (f.estado === 'intro') { if (f.intro3D(dt)) this.fimIntro(); } else if (dt) f.camera3D(dt);
    const aberta = em === 'menu' && this.edita === undefined && this.ui.qual === 'inicio' ? 48 : 32, lente = this.motor.cam; if (lente.fov !== aberta) { lente.fov = Math.abs(lente.fov - aberta) < .1 ? aberta : lente.fov + (aberta - lente.fov) * Math.min(1, (dt || .016) * 4); lente.updateProjectionMatrix(); } // lente aberta na entrada, para caber o Farol inteiro
    const u = this.motor.r.domElement.height / 2 / Math.tan(this.motor.cam.fov * Math.PI / 360); this.part.update(dt); this.ar.ga.visible = f.estado !== 'intro'; this.ar.update(this.t, c.x, c.y || 0, f.estado === 'menu' ? 1 : f.limpo, u); this.ceu.material.uniforms.uT.value = this.t; this.ceu.position.copy(this.motor.cam.position); this.lagoa.update(this.t, c.x); this.part.m.material.uniforms.uE.value = u; this.motor.foco(c.x, this.estado === 'jogo' ? c.y - 2 : 0); this.motor.desenha(dt || .016);
  }
}
const app = window.JOGO = new App(); window.THREE_REV = THREE.REVISION;
app.inicia().catch(e => { console.error(e); window.ABERTURA.falhou(e); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (app.ui) app.pausar(true); Voz.stop(); if (Snd.ac) Snd.ac.suspend(); } else if (Snd.ac) Snd.ac.resume(); });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && window.PWA) navigator.serviceWorker.register('sw.js').catch(() => {});
