/* Regras da fase: itens, bichos, poderes, modos de jogo, névoa e chegada. */
import * as THREE from 'three';
import { Jogador } from './player.js';
import { montar, AGUA } from '../world/level.js';
import { Prop, manchaNevoa } from '../world/props.js';
import { clima } from '../engine/materials.js';
import { pintaCeu } from '../engine/sky.js';

const ESCALA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24], C0 = new THREE.Color(), C1 = new THREE.Color(), CV = new THREE.Vector3(), suave = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const VAL = { concha: 1, lixo: 2, estrela: 5, dourado: 10 };
const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), EU = new THREE.Euler(), V = new THREE.Vector3(), SC = new THREE.Vector3();

export class Fase {
  constructor(def, ctx, cfg) { // cfg: {modo:'solo'|'coop'|'comp', quem:[0]|[1]|[0,1], dif:[a,b]}
    Object.assign(this, { def, ctx, cfg, t: 0, agua: AGUA, estado: 'jogo', tempo: 0, figs: [], limpo: 0, ordem: [] }); const { motor, mats, herois } = ctx;
    this.difMundo = Math.min(...cfg.quem.map(i => cfg.dif[i])); const L = this.L = montar(def, mats, motor.q, this.difMundo); motor.cena.add(L.grupo); Object.assign(this, { solo: L.solo, plats: L.plats, portoes: L.portoes, ini: L.ini, fim: L.fim });
    this.js = cfg.quem.map((i, n) => new Jogador(i, cfg.dif[i], 2.4 + (cfg.quem.length - n) * 1.1, 0)); this.bot = cfg.quem.length < 2 ? Object.assign(new Jogador(1 - cfg.quem[0], 0, 2.2, 0), { bot: true }) : null; this.todos = this.bot ? [...this.js, this.bot] : this.js; this.amizade = 5; this.toques = 0; this.cortinas = L.cortinas; this.ventos = L.ventos; this.queda = L.queda; this.dicas = {}; this.check = [3, 0]; herois.forEach((h, i) => { h.g.visible = true; h.chapeu(Save.d.hat[i]); });
    this.marco = L.pontos[L.pontos.length - 1]; const tr = L.segs.find(s => s.T !== L.tema); this.troca = tr && def.minis.length > 1 ? tr.x0 : 0; this.total = L.itens.filter(i => i.t === 'lixo').length; this.dourados = L.itens.filter(i => i.t === 'dourado').length;
    // itens repetidos desenhados por instancing
    this.lotes = {}; const g = this.g = new THREE.Group(); motor.cena.add(g);
    for (const i of L.itens) { const k = i.t === 'lixo' ? 'lixo' + i.e : i.t; if (i.t === 'dourado') { i.m = Prop.dourado(); i.m.position.set(i.x, i.y, 0); g.add(i.m); continue; } const l = this.lotes[k] || (this.lotes[k] = []); i.k = l.length; l.push(i); if (i.t === 'lixo') { i.nev = manchaNevoa(2.5, .5); i.nev.position.set(i.x, i.y + .3, .5); g.add(i.nev); } }
    for (const k in this.lotes) { const l = this.lotes[k], ref = k.startsWith('lixo') ? Prop.lixo(+k[4]) : Prop[k](), m = new THREE.InstancedMesh(ref.geometry, ref.material, l.length); m.castShadow = true; m.frustumCulled = false; m.instanceMatrix.array.fill(0); l.m = m; g.add(m); }
    for (const b of L.bichos) { b.m = Prop[b.t === 'siri' && def.tema === 'morro' ? 'tatu' : b.t](); b.m.position.set(b.x, b.y, 0); g.add(b.m); b.t0 = b.x; b.fuga = 0; }
    for (const p of L.perigos) { p.m = Prop.nevoinha(); p.m.position.set(p.x, p.y, 0); g.add(p.m); }
    for (const c of L.caixas) { c.m = Prop.caixa(); c.m.position.set(c.x, c.y, 0); g.add(c.m); }
    for (const b of L.bandeiras) { b.m = Prop.bandeira(); b.m.position.set(b.x, b.y, -1.5); g.add(b.m); }
    for (const b of L.barris) { b.m = Prop.barril(); b.m.position.set(b.x, b.y, .1); g.add(b.m); }
    for (const c of L.cortinas) { c.m = new THREE.Group(); c.m.position.set(c.x, c.y, .3); for (let i = 0; i < 7; i++) { const n = manchaNevoa(2.5, .85); n.material.color.set(i % 2 ? '#8b7cb2' : '#a99bc9'); n.position.set(Math.sin(i * 2.1) * .25, .3 + i * .52, (i % 3) * .2); c.m.add(n); } g.add(c.m); }
    for (const p of L.portoes) this.fazPortao(p); this.farl = Prop.farolLonge(); this.farl.position.set(34, AGUA + 1, -62); this.farl.rotation.y = .2; g.add(this.farl); this.dona = Prop.neblina(); this.dona.visible = false; g.add(this.dona);
    if (def.id === 'farol') { const m = L.pontos[L.pontos.length - 1]; this.feixe = Prop.feixe(46); this.feixe.position.set(m.x, m.y + 12.6, -5.6); g.add(this.feixe); } pintaCeu(ctx.ceu, L.tema.ceu); clima.uVento.value = 0;
    for (const p of L.plats) if (p.mov) p.x0i = p.mov[0];
    this.bolhas = this.todos.map(() => { const b = Prop.bolha(); b.visible = false; g.add(b); return b; }); this.botos = [0, 1, 2].map(i => { const b = Prop.boto(); b.scale.setScalar(1.25); b.f = i * 2.3; g.add(b); return b; });
    this.nuv = []; for (let i = 0; i < 26; i++) { const n = manchaNevoa(9 + i % 4 * 3, .34); n.position.set(0, 1 + i % 3, -4 - (i * 5) % 22); n.off = i * 5.3; g.add(n); this.nuv.push(n); }
    this.cam().segue(this.js, 1, true); this.atualiza3D(0);
  }
  cam() { return this.ctx.camera; }
  fazPortao(p) {
    const g = new THREE.Group(), m = this.ctx.mats, cx = (w, h, d, x, y, z, mt) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mt); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }, mad = this.mad || (this.mad = new THREE.MeshStandardMaterial({ map: m.liso.map, normalMap: m.madeira.normalMap, color: '#2f86cf', roughness: .6 })), ped = this.ped || (this.ped = new THREE.MeshStandardMaterial({ map: m.cantaria.map, normalMap: m.cantaria.normalMap, color: '#eee4d2' }));
    for (const z of [-2.1, 1.9]) cx(.7, 3.4, .5, 0, 1.7, z, ped); cx(.8, .4, 4.9, 0, 3.55, -.1, ped); p.folha = cx(.18, 3.1, 3.6, 0, 1.58, -.1, mad);
    const so = this.js.length < 2 || this.cfg.modo === 'comp'; p.usa = so ? [p.placas[1]] : p.placas; p.pl = p.usa.map((x, i) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(.6, .68, .16, 24), new THREE.MeshStandardMaterial({ color: so ? '#ffc533' : i ? '#3f5fa8' : '#4fae74', emissive: '#000', roughness: .4 })); o.position.set(x - p.x, .07, 0); o.receiveShadow = true; g.add(o); return o; }); g.position.set(p.x, p.y, 0); this.g.add(g);
  }
  perto(j) { return this.L.perigos.some(p => Math.abs(p.x - j.x) < 1.4) || this.L.bichos.some(b => !b.fuga && Math.abs(b.x - j.x) < 1.6); }
  perigo(j, d) { const v = (x, y) => { const q = (x - j.x) * d; return q > 0 && q < 1.55 && Math.abs(y - j.y) < .9; }; return this.L.perigos.some(p => v(p.x, p.y)) || this.L.bichos.some(b => b.t === 'siri' && !b.fuga && v(b.x, b.y)); }
  ev = (t, j, v) => {
    const { part, camera } = this.ctx, som = (n, o) => Snd.fx(n, o);
    ({
      giro: () => { som('giro', { tom: 1.25 - j.alt * .2 }); part.solta('giro', j.x, j.y, 14, j.z); this.ctx.herois[j.i].pancada(-1.4); },
      desliza: () => { som('freia'); part.solta('poeira', j.x, j.y, 10, j.z); }, mergulha: () => som('giro', { tom: .7 }), plana: () => { som('papel'); this.ensina('plana'); },
      estrondo: () => { som('stomp', { tom: .7 }); som('pouso', { v: 1 }); part.solta('anel', j.x, j.y, 22, j.z); camera.tremer(.55); this.ctx.congela(.05); Tato.bate(30, .7, j.i); this.ctx.herois[j.i].pancada(5); this.varre(j, 2.1, true); },
      pulo: () => { som('jump', { tom: 1.45 - j.alt * .42 }); part.solta('poeira', j.x, j.y, 5, j.z); this.ctx.herois[j.i].pancada(-3.1); },
      pouso: () => { if (v > 3) { part.solta('poeira', j.x, j.y, v > 13 ? 12 : 5, j.z); this.ctx.herois[j.i].pancada(Math.min(4.8, v * .36)); som('pouso', { v: v / 18 }); } if (v > 15) camera.tremer(.35); },
      agua: () => { if (this.queda(j.x) > AGUA + .01) { part.solta('folha', j.x, j.y, 10, j.z); som('pop'); return; } part.solta('agua', j.x, AGUA, 22, j.z); som('splash'); camera.tremer(.25); },
      dano: () => { som('hit'); camera.tremer(.6); this.ctx.congela(.05); Tato.bate(40, .8, j.i); part.solta('nevoa', j.x, j.y + .8, 6, j.z); this.ctx.ui.hud(this); },
      estoura: () => { som('pop'); part.solta('agua', j.x, j.y + .8, 8, j.z); }, volta: () => this.ctx.ui.aviso('Vamos de novo! Você consegue.', true)
    }[t] || (() => {}))();
  };
  pega(i, j) {
    i.ok = true; const { part, ui } = this.ctx; ui.voa(i.t, i.x, i.y, j.i); j.uau = i.t === 'estrela' ? .7 : i.t === 'dourado' ? 1.4 : j.uau; if (i.nev) i.nev.some = 1; if (i.m) i.m.visible = false; j.pontos += VAL[i.t];
    if (i.t === 'concha') { j.conchas++; j.seq = this.t - (j.ts || 0) < .7 ? Math.min(j.seq + 1, 10) : 0; j.ts = this.t; Snd.fx('shell', { semi: ESCALA[j.seq] }); if (j.seq === 10) { j.seq = 3; part.solta('brilho', j.x, j.y + 1, 14, j.z); j.pontos += 3; } part.solta('brilho', i.x, i.y, 3, 0); }
    if (i.t === 'estrela') { j.estrelas++; Snd.fx('estrela'); this.cam().tremer(.1); part.solta('brilho', i.x, i.y, 10, 0); } if (i.t === 'dourado') { j.ouro++; Snd.fx('gold'); Snd.fx('boto'); part.solta('brilho', i.x, i.y, 18, 0); j.feliz = 1; this.ctx.congela(.06); Tato.bate(25, .5, j.i); ui.aviso('Boto dourado!', true); }
    if (i.t === 'lixo') { j.lixo++; Snd.fx('trash'); part.solta('limpa', i.x, i.y, 9, 0); part.solta('nevoa', i.x, i.y, 4, 0); const f = this.feitos = (this.feitos || 0) + 1; if (f % 3 === 0 || f === this.total) this.festa = this.t; if (f === Math.ceil(this.total / 2)) ui.aviso('Metade do lixo já foi! A névoa está sumindo.', true); if (f === this.total) { ui.aviso('Tudo limpo! Os botos agradecem.', true); Snd.fx('win'); } }
    ui.hud(this);
  }
  /* dica de uma ação nova: aparece uma vez por fase, com voz */
  ensina(k) { if (this.dicas[k] || this.estado !== 'jogo') return; this.dicas[k] = 1; this.ctx.ui.aviso({ plana: 'Segure o pulo para planar com a pandorga!', cortina: 'Rodopie para espantar a névoa!', boto: 'Chame o boto com o botão de ação!', vento: 'O vento leva você para o alto!' }[k], true); }
  dicaCortina() { this.ensina('cortina'); }
  abre(c, j) { if (c.fora) return; c.fora = true; c.some = 1; const { part } = this.ctx; for (let i = 0; i < 4; i++) part.solta('nevoa', c.x, c.y + .5 + i * .8, 5, .3); part.solta('brilho', c.x, c.y + 1.4, 12, .3); Snd.fx('luz'); Snd.fx('pop'); this.cam().tremer(.25); this.ctx.congela(.04); j.pontos += 2; j.feliz = .5; }
  quebra(b, j) { b.fora = true; b.m.visible = false; const { part } = this.ctx; part.solta('lasca', b.x, b.y + .5, 14, .1); part.solta('poeira', b.x, b.y, 6, .1); Snd.fx('stomp', { tom: .8 }); this.ctx.congela(.035); this.cam().tremer(.2); Tato.bate(16, .4, j.i); for (let i = 0; i < 3; i++) { j.conchas++; j.pontos++; Snd.fx('shell', { semi: ESCALA[i * 2] }); this.ctx.ui.voa('concha', b.x + (i - 1) * .4, b.y + .8, j.i); } this.ctx.ui.hud(this); }
  /* o que o rodopio, o deslize e o pisão alcançam */
  varre(j, r, forte) {
    const L = this.L, { part } = this.ctx; for (const b of L.bichos) if (!b.fuga && !b.fora && Math.abs(b.x - j.x) < r && Math.abs(b.y - j.y - .3) < 1.5) this.espanta(b, j, true); for (const p of L.perigos) if (!p.fora && Math.abs(p.x - j.x) < r && Math.abs(p.y - j.y) < 1.6) { p.fora = true; part.solta('nevoa', p.x, p.y + .4, 10, 0); part.solta('brilho', p.x, p.y + .4, 6, 0); Snd.fx('pop'); j.pontos += 2; }
    for (const b of L.barris) if (!b.fora && Math.abs(b.x - j.x) < r * .85 && Math.abs(b.y - j.y) < 1.4) this.quebra(b, j); if (forte) for (const i of L.itens) if (!i.ok && i.t === 'lixo' && Math.abs(i.x - j.x) < r && Math.abs(i.y - j.y) < 1.2) this.pega(i, j);
  }
  /* toca aqui: os dois por perto batem as mãos e ganham velocidade */
  toca(dt, acao) {
    this.amizade -= dt; const a = this.js[0], b = this.js[1] || this.bot; if (!b || this.estado !== 'jogo' || a.bolha || b.bolha || !a.chao || !b.chao || Math.abs(a.x - b.x) > (this.bot ? 1.9 : 1.25) || Math.abs(a.y - b.y) > .5 || a.toca > 0) return;
    const auto = this.js.some(j => j.filhote) && this.amizade < -7; if (!(auto || (acao && this.amizade < 0))) return; this.amizade = 5; this.toques++; const { part, ui } = this.ctx, mx = (a.x + b.x) / 2; for (const j of [a, b]) { j.toca = .75; j.turbo = 4; j.giro = 0; if (Math.abs(j.vx) < 1) j.dir = j.x < mx ? 1 : -1; if (!j.bot) j.pontos += 2; }
    Snd.fx('toca'); part.solta('coracao', mx, a.y + 1.5, 10, .3); part.solta('brilho', mx, a.y + 1.4, 14, .3); this.ctx.congela(.06); this.cam().tremer(.22); Tato.bate(25, .5); if (this.toques < 3) ui.aviso('Toca aqui!', true);
  }
  guia(dt) { // companhia automática de quem joga sozinho
    const b = this.bot, j = this.js[0]; if (!b) return; const o = {}; if (this.estado === 'jogo' && !b.bolha) { const alvo = j.x - 1.35 * (j.dir || 1), dx = (j.chegou ? j.x - 1.5 : alvo) - b.x; if (Math.abs(dx) > (Math.abs(b.vx) > 1 ? .3 : .8)) o[dx > 0 ? 'r' : 'l'] = true; const novo = (j.y > b.y + .9 && Math.abs(j.x - b.x) < 3.4 && j.chao) || (!j.chao && j.vy > 6 && Math.abs(j.x - b.x) < 2); if (novo && b.chao && (b.esp = (b.esp || 0) + dt) > .16) { o.ja = o.a = true; b.esp = 0; } if (j.y > b.y + .5) o.a = true; b.longe = Math.abs(j.x - b.x) > 7.5 || (j.y - b.y > 3.2 && !b.sopro) ? (b.longe || 0) + dt : 0; if (b.longe > .8 && !j.bolha) { b.longe = 0; b.embolha(); } } b.passo(dt, o, this);
  }
  passo(dt) {
    this.t += dt; if (this.estado === 'jogo') this.tempo += dt; const L = this.L, js = this.js, { part, ui } = this.ctx, vel = [.55, 1, 1.45][this.difMundo];
    for (const p of L.plats) if (p.mov) { const k = .5 - .5 * Math.cos(p.boto ? (this.t - p.t0) * .75 + p.f : (this.t + p.f) * (.55 + this.difMundo * .12)), nx = lerp(p.mov[0], p.mov[1], k); p.dx = nx - p.x0; p.x0 = nx; p.x1 = nx + p.w; if (!p.boto) p.g.position.set(nx + p.w / 2, p.y - .42 + Math.sin(this.t * 2) * .03, 0); else p.g.rotation.y = Math.sin((this.t - p.t0) * .75 + p.f) < 0 ? Math.PI : 0; }
    for (const b of L.botes) { const p = b.p; if (p.off) { let perto = null; for (const j of js) if (!j.bolha && j.chao && ((j.x > b.x - 2.6 && j.x < b.x + 1.6) || (j.x < b.x1 + 2.6 && j.x > b.x1 - 1.6))) perto = j; if (perto) { b.esp = (b.esp || 0) + dt; if (!perto.filhote) this.ensina('boto'); if (perto.filhote || perto.pedeB || b.esp > 4) { p.off = false; p.t0 = this.t; p.f = perto.x > b.x + 2 ? Math.PI : 0; if (p.faixa) { p.mov = p.faixa; p.x0 = p.faixa[p.f ? 1 : 0]; p.x1 = p.x0 + p.w; p.dx = 0; } Snd.fx('boto'); Snd.fx('splash'); part.solta('agua', (p.x0 + p.x1) / 2, AGUA, 20, .5); perto.feliz = .5; } } } p.sobe += ((p.off ? 0 : 1) - p.sobe) * Math.min(1, dt * 5); p.g.position.set((p.x0 + p.x1) / 2, lerp(AGUA - 2.2, p.y - .52, p.sobe) + Math.sin(this.t * 2.2) * .05, 0); }
    for (const b of L.bichos) {
      if (b.fuga > 0) { b.fuga -= dt; b.y += b.vy * dt; b.vy -= 22 * dt; if (b.fuga <= 0) b.fora = true; continue; } if (b.fora) continue;
      if (b.t === 'siri') { b.x += b.d * 1.5 * vel * dt; if (b.x > b.b) b.d = -1; if (b.x < b.a) b.d = 1; b.y = this.solo(b.x) ?? b.y; } else { b.x += b.d * 2.3 * vel * dt; if (b.x > b.b) b.d = -1; if (b.x < b.a) b.d = 1; b.y = b.y0 + Math.sin(this.t * 1.7 + b.t0) * .85; }
    }
    let acao = false; js.forEach(j => {
      const on = this.estado === 'jogo' && !(j.chegou && js.length > 1), q = on ? Inp.now[j.i] : {}; j.pedeB = on && Inp.hit(j.i, 'b'); acao = acao || j.pedeB; const va = j.vx; j.passo(dt, { ...q, ja: on && Inp.act(j.i), jb: j.pedeB, jd: on && Inp.hit(j.i, 'd') }, this); if (j.chao && !j.bolha && Math.abs(j.vx - va) / dt > 20 && Math.abs(j.vx) > .8 && (j.po = (j.po || 0) + 1) % 4 === 0) part.solta('poeira', j.x - Math.sign(j.vx) * .25, j.y, 2, j.z); if (j.sopro) { this.ensina('vento'); if (Math.random() < dt * 20) part.solta('vento', j.x, j.y, 1, .2); } if (j.bolha || !on) return; if (j.giro > 0) this.varre(j, 1.45, j.giro > .4); else if (j.desl > 0) this.varre(j, 1); else if (j.filhote) for (const b of L.barris) if (!b.fora && Math.abs(b.x - j.x) < .6 && Math.abs(b.y - j.y) < 1) this.quebra(b, j); const cy = j.y + .8, alc = j.poder === 'ima' ? 4 : j.filhote ? 1.25 : .85;
      for (const i of L.itens) { if (i.ok || Math.abs(i.x - j.x) > 4.2) continue; const d = Math.hypot(i.x - j.x, (i.y - cy) * .75); if (d < alc) { if (j.poder === 'ima' && d > .8 && i.t !== 'dourado') { i.x += (j.x - i.x) * dt * 7; i.y += (cy - i.y) * dt * 7; } else this.pega(i, j); } }
      for (const b of L.bichos) { if (b.fuga || b.fora || Math.abs(b.x - j.x) > .72) continue; const dy = j.y - b.y; if (dy > (b.t === 'siri' ? .25 : -.1) && dy < .95 && j.vy < -.5) { this.ctx.congela(.04); this.ctx.herois[j.i].pancada(-2.4); if (!j.pisao) j.vy = 9.5; j.chao = false; this.espanta(b, j, true); } else if (b.t === 'siri' ? dy > -.6 && dy < .55 : dy < .3 && dy > -1.45) { if (j.filhote || j.poder === 'escudo') this.espanta(b, j); else j.dano(this); } }
      for (const p of L.perigos) { if (p.fora || Math.abs(p.x - j.x) > .6 || j.y - p.y > .75 || j.y - p.y < -1) continue; if (j.filhote || j.poder === 'escudo') { p.fora = true; part.solta('nevoa', p.x, p.y + .4, 10, 0); Snd.fx('pop'); } else j.dano(this); }
      for (const m of L.molas) if (Math.abs(m.x - j.x) < 1.15 && j.vy <= 0 && j.y < m.y + .25 && j.y > m.y - .55) { j.y = m.y; j.vy = 17.5; j.seg = false; j.chao = false; j.duplo = true; m.q = 1; Snd.fx('spring'); part.solta('folha', m.x, m.y, 6, 0); this.cam().tremer(.15); }
      for (const c of L.caixas) if (!c.ok && Math.abs(c.x - j.x) < .85 && j.y + 1.55 * j.alt > c.y - .5 && j.y < c.y + .5) { c.ok = true; c.m.visible = false; j.poder = c.tipo; j.tp = 12; if (j.vy > 0) j.vy = -1; Snd.fx('power'); part.solta('brilho', c.x, c.y, 20, 0); this.cam().tremer(.2); ui.aviso({ ima: 'Ímã de conchas!', escudo: 'Escudo de estrela!', asa: 'Asas de gaivota: pule duas vezes!' }[c.tipo], true); ui.hud(this); }
      for (const b of L.bandeiras) if (!b.ok && j.x > b.x - .3) { b.ok = true; b.m.pano.material.color.set('#ef5b3f'); this.check = [b.x, b.y]; Snd.fx('gold'); part.solta('brilho', b.x, b.y + 2, 12, -1); }
      for (const p of L.pontos) if (!p.ok && p.id !== 'casario' && Math.abs(p.x - j.x) < 2) { p.ok = true; if (Save.sticker(p.id)) this.figs.push(p.id); Snd.fx('boto'); ui.lugar(p.id); }
    });
    for (const p of L.portoes) {
      if (!p.aberto) { const so = p.usa.length < 2, on = p.usa.map(x => js.some(j => Math.abs(j.x - x) < .8 && j.chao)); p.pl.forEach((o, i) => { o.position.y = on[i] ? .01 : .07; o.material.emissive.set(on[i] ? '#a06000' : '#000'); });
        if (on.every(Boolean)) { p.aberto = true; Snd.fx('gold'); this.cam().tremer(.3); Tato.bate(25); if (!so) { ui.aviso('Trabalho em equipe!', true); js.forEach(j => { j.feliz = .8; j.pontos += 3; }); } } else if (!so && !p.dica && on.some(Boolean)) { p.dica = true; ui.aviso('Cada criança numa placa para abrir o portão!', true); }
        if (!so && on.some(Boolean)) { p.esp = (p.esp || 0) + dt; if (p.esp > 15) p.aberto = true; } }
      p.h += ((p.aberto ? 1 : 0) - p.h) * Math.min(1, dt * 3);
    }
    if (js.length > 1 && this.estado === 'jogo') this.dupla(dt); if (this.troca && !this.meio && this.estado === 'jogo' && js.every(j => j.bolha || j.x > this.troca + 1.5)) { this.meio = true; this.ctx.meio(this); return; } this.guia(dt); this.toca(dt, acao); this.chegada(dt);
  }
  espanta(b, j, pisou) { b.fuga = .9; b.vy = 7; Snd.fx('stomp'); this.ctx.part.solta('poeira', b.x, b.y + .3, 8, 0); if (pisou) { j.pontos += 3; this.cam().tremer(.18); } }
  dupla(dt) { // ninguém fica para trás: quem sai do enquadramento volta numa bolha
    const [a, b] = this.js, at = a.x < b.x ? a : b, fr = at === a ? b : a, lim = this.cam().meia() + .4; for (const j of [a, b]) { const f = !j.bolha && !j.chegou && Math.abs(j.x - this.cam().x) > lim; j.fora = f ? j.fora + dt : 0; } if (at.fora > .7 && !fr.bolha) at.embolha(); else if (fr.fora > 2.5 && !at.bolha) fr.embolha(); if (a.bolha && b.bolha) { const q = a.bolha.t > b.bolha.t ? a : b; q.bolha = null; [q.x, q.y] = q.seguro; }
  }
  chegada(dt) {
    if (this.estado !== 'jogo') return; const m = this.marco; for (const j of this.js) if (!j.chegou && !j.bolha && j.x > m.x - .6) { j.chegou = true; this.ordem.push(j.i); if (this.js.length > 1 && this.ordem.length === 1) { j.pontos += 10; this.ctx.ui.aviso(NOMES[j.i] + ' chegou primeiro!', 'Chegou!'); } j.feliz = 2; }
    if (this.ordem.length) { this.fimT = (this.fimT || 0) + dt; const falta = this.js.find(j => !j.chegou); if (falta && this.fimT > 7 && !falta.bolha) falta.embolha(); if (!falta && (this.fimD = (this.fimD || 0) + dt) > 1.3) { this.estado = 'mini'; this.ctx.chegou(this); } }
  }
  premio() { // cristal de luz da fase
    this.estado = 'premio'; this.tp = 0; if (this.feixe) { this.feixe.visible = true; this.farl.luz.visible = true; } this.limpo = 1; this.feitosP = 1; const c = this.cr = Prop.cristal(); c.position.set(this.marco.x, this.marco.y + 6, -.6); c.alvo = this.marco.y + 2.9; c.t = 0; this.g.add(c); this.todos.forEach((j, i) => { j.bolha = null; j.vx = j.vy = 0; j.chao = true; j.x = this.marco.x - 1.1 + i * 2.2; j.y = this.solo(j.x); j.feliz = 99; }); Snd.fx('win'); this.cam().tremer(.3);
  }
  atualiza3D(dt) {
    const L = this.L, t = this.t, cx = this.cam().x, { herois, part, motor } = this.ctx;
    const larg = this.cam().meia() + 4; for (const k in this.lotes) { const l = this.lotes[k]; let n = 0; for (const i of l) { if (i.ok || Math.abs(i.x - cx) > larg) continue; const s = i.t === 'estrela' ? 1.15 : 1, lx = i.t === 'lixo'; QT.setFromEuler(EU.set(0, lx ? i.n : i.t !== 'lixo' ? Math.sin(t * 2 + i.x) * .7 : t * 2.2 + i.x * .5, lx ? .22 : 0)); M4.compose(V.set(i.x, i.y + (lx ? 0 : Math.sin(t * 3 + i.x) * .06), 0), QT, SC.setScalar(s)); l.m.setMatrixAt(n++, M4); } l.m.count = n; l.m.visible = n > 0; l.m.instanceMatrix.needsUpdate = true; }
    for (const i of L.itens) { if (i.m && !i.ok) { i.m.rotation.y = t * 1.5; i.m.position.y = i.y + Math.sin(t * 2.4) * .12; } if (i.nev) { if (i.nev.some) { i.nev.some -= dt * 1.6; i.nev.material.opacity = Math.max(0, i.nev.some * .5); i.nev.scale.multiplyScalar(1 + dt * 1.4); if (i.nev.some <= 0) { this.g.remove(i.nev); i.nev.material.dispose(); i.nev = null; } } else i.nev.visible = Math.abs(i.x - cx) < 24; } }
    for (const b of L.bichos) { b.m.visible = !b.fora && Math.abs(b.x - cx) < 26; if (!b.m.visible) continue; b.m.position.set(b.x, b.y, 0); if (b.t === 'siri') { b.m.rotation.z = b.fuga ? t * 9 : 0; b.m.pern.forEach((p, i) => { p.rotation.z = p.q * (.9 + Math.sin(t * 16 + i * 2) * .3); }); b.m.pin.forEach((p, i) => { p.rotation.z = Math.sin(t * 5 + i) * .25; }); } else { b.m.rotation.y = b.d > 0 ? 0 : Math.PI; b.m.rotation.z = b.fuga ? t * 8 : 0; b.m.asas.forEach((a, i) => { a.rotation.x = (i ? -1 : 1) * Math.sin(t * 9) * .55; }); } }
    for (const p of L.perigos) { p.m.visible = !p.fora && Math.abs(p.x - cx) < 26; const s = 1 + Math.sin(t * 3 + p.f) * .06; p.m.scale.set(s, 2 - s, s); } for (const c of L.caixas) { c.m.rotation.y = Math.sin(t * 1.5) * .35; c.m.position.y = c.y + Math.sin(t * 2 + c.x) * .07; }
    for (const m of L.molas) { m.q *= Math.exp(-dt * 7); m.g.topo.position.y = 1.5 + Math.sin(t * 32) * .28 * m.q; m.g.topo.scale.y = 1 - Math.sin(t * 32) * .4 * m.q; }
    for (const b of L.bandeiras) { const P = b.m.pano.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(P.getX(i) * 5 - t * 6) * .12 * P.getX(i)); P.needsUpdate = true; } for (const p of L.portoes) p.folha.position.y = 1.58 + p.h * 3.1;
    for (const c of L.cortinas) { c.m.visible = (!c.fora || c.some > 0) && Math.abs(c.x - cx) < 24; if (c.fora && c.some > 0) { c.some -= dt * 2.4; c.m.scale.set(1 + (1 - c.some) * 1.6, 1, 1); c.m.children.forEach(n => { n.material.opacity = Math.max(0, c.some * .85); }); } else if (c.m.visible) c.m.children.forEach((n, i) => { n.position.x = Math.sin(t * 1.3 + i * 2.1) * .28; }); }
    for (const v of L.ventos) if (Math.abs(v.x0 - cx) < 16 && Math.random() < dt * 26) part.solta('vento', (v.x0 + v.x1) / 2, v.y + 1, 1, -.3);
    for (const o of L.ondas) { o.position.set(cx, AGUA + .05 + Math.sin(t * .8 + o.f) * .06, o.z0 + Math.sin(t * .55 + o.f) * 1.5); o.material.map.offset.x = (cx + o.f * 5) / 12; o.material.opacity = .55 + .35 * Math.sin(t * .55 + o.f + 1); }
    for (const b of L.barcos) { b.position.y = AGUA - .15 + Math.sin(t * 1.1 + b.flut) * .07; b.rotation.z = Math.sin(t * .9 + b.flut) * .035; }
    // botos ao fundo: raros na névoa, em festa quando um trecho fica limpo
    const fst = t - (this.festa ?? -99) < 3; this.botos.forEach((b, i) => { if (this.estado === 'intro' && i === 0) return; const q = fst ? (t - this.festa) * .75 - i * .25 : (t * .42 + b.f) % lerp(6.5, 2.6, this.limpo), X = cx - 8 + i * 7 + q * 3.4, z = this.def.tema === 'centro' || this.def.tema === 'ponte' ? -17 - i * 2 : -24 - i * 2; b.visible = q > 0 && q < 1; b.position.set(X, AGUA + Math.sin(q * Math.PI) * (fst ? 4 : 2.6) - .5, z); b.rotation.z = Math.cos(q * Math.PI) * .9; if (b.visible && !b.on) { b.on = true; if (fst && i === 0) Snd.fx('boto'); } if (!b.visible && b.on) { b.on = false; part.solta('agua', X, AGUA, 10, z); } });
    // da névoa fria de Dona Neblina ao dourado do fim de tarde, conforme o lixo é recolhido
    const alvo = this.feitosP || (this.feitos || 0) / this.total; this.limpo += (alvo - this.limpo) * Math.min(1, dt * .7); const q = this.estado === 'menu' ? 1 : this.limpo, lz = L.tema.luz, q2 = suave(0, 1, q); clima.uLimpo.value = q; clima.uVento.value = t;
    for (const n of this.nuv) { const w = 138, X = ((n.off + t * .35 - cx) % w + w * 1.5) % w - w / 2; n.position.x = cx + X * .4; n.position.y = Math.max(0, this.cam().y - 3) + 1 + n.off % 3; n.material.opacity = .36 * (1 - q) ** 1.3; n.material.color.set('#a596c0').lerp(C1.set('#ffd9ae'), q); n.visible = n.material.opacity > .01; }
    motor.cena.fog.density = lerp(lz.dens[0], lz.dens[1], Math.sqrt(q)) * (Save.d.opt.contraste ? .6 : 1); motor.cena.fog.color.set(lz.fog[0]).lerp(C0.set(lz.fog[1]), q2); motor.sol.color.set(lz.sol[0]).lerp(C0.set(lz.sol[1]), q2); motor.sol.intensity = lerp(lz.forca[0], lz.forca[1], q2); motor.cena.environmentIntensity = lerp(.5, .68, q2); motor.hemi.color.set('#9fb0e6').lerp(C0.set('#ffdcae'), q2); this.ctx.lagoa.cor(C1.set(lz.agua[0]).lerp(C0.set(lz.agua[1]), q2), lerp(.8, 1.5, q2)); this.ctx.ceu.material.uniforms.uLimpo.value = q; if (motor.final) motor.final.q.material.uniforms.lim.value = q; if (this.estado === 'jogo' && Math.abs(q - (this.sm ?? -1)) > .03) { this.sm = q; Snd.clima(q); }
    this.farl.visible = this.def.id !== 'farol' || this.estado === 'intro' || this.estado === 'menu'; if (this.farl.feixe.visible) this.farl.feixe.rotation.y = t * .8; if (this.feixe && this.feixe.visible) { this.feixe.rotation.y = t * .7; } if (this.dona.visible) this.dona.vive(t);
    const js = this.todos; js.forEach((j, n) => {
      const ou = js[1 - n]; const h = herois[j.i], emB = !!j.bolha, parado = Math.abs(j.vx) < .3; h.anima({ x: j.x, y: j.y, z: j.z, vx: emB ? 0 : j.vx, vy: j.vy, chao: j.chao, dir: j.dir, feliz: j.feliz > 0, tonto: j.tonto > 0, giro: j.giro, desl: j.desl, pisao: j.pisao, plana: j.plana && !emB, toca: j.toca, uau: j.uau, susto: !!ou && (!!ou.bolha || ou.tonto > 0) && this.estado === 'jogo', solo: j.plat ? null : x => this.solo(x) ?? j.y, olhar: this.ctx.edita !== undefined && this.estado === 'menu' ? Math.sin(t * .6) * .55 : j.feliz > 0 || this.estado !== 'jogo' ? 0 : parado && j.chao && t - (j.mov || 0) > 2.5 ? .1 : undefined }, dt || .016); if (!parado) j.mov = t; h.g.visible = !(j.inv > 0 && j.tonto <= 0 && t * 12 % 1 < .4 && !emB);
      if (h.passo) { if (!j.bot) Snd.fx('passo', { tom: 1.5 - j.alt * .45, mat: j.plat ? 'madeira' : L.temaEm(j.x).som }); if (Math.abs(j.vx) > 4) part.solta('poeira', j.x - j.dir * .2, j.y, 1, j.z); } const b = this.bolhas[n]; b.visible = emB || j.poder === 'escudo'; if (b.visible) { b.position.set(j.x, j.y + .82 * h.alt, j.z); b.scale.setScalar((emB ? 1.25 : 1.1) * (1 + Math.sin(t * 5) * .03)); } if (j.poder && j.poder !== 'escudo' && Math.random() < dt * 14) part.solta('brilho', j.x, j.y + .8, 1, j.z);
    });
    if (this.cr) { const c = this.cr; c.t += dt; c.position.y += (c.alvo - c.position.y) * Math.min(1, dt * 1.6); c.rotation.y = c.t * 1.6; if (Math.random() < dt * 20) part.solta('brilho', c.position.x, c.position.y, 1, -.5); }
  }
  /* abertura: do Farol apagado e de Dona Neblina até as crianças, sem corte, com um boto trazendo a missão */
  comecaIntro() { this.estado = 'intro'; this.it = 0; this.dona.visible = true; this.dona.humor(false); const c = this.cam(); c.solta(); c.segue(this.js, 1, true); this.camF = c.c.position.clone(); this.camA = new THREE.Vector3(c.x, c.y - .1, 0); }
  intro3D(dt) {
    const t = this.it += dt, c = this.cam().c, F = this.farl.position, k = suave(2.3, 5.5, t), y = Math.sin(k * Math.PI) * 9, z0 = c.aspect < 1 ? 44 : 32; c.position.set(lerp(F.x - 9 + t * .7, this.camF.x, k), lerp(9.5, this.camF.y, k) + y * .55, lerp(F.z + z0, this.camF.z, suave(0, 1, k))); c.lookAt(CV.set(lerp(F.x - 1, this.camA.x, k), lerp(9.6, this.camA.y, k) + y * .45, lerp(F.z, this.camA.z, k)));
    this.dona.position.set(F.x - 4.6 - suave(1.9, 3.6, t) * 16, 13 + Math.sin(t * 1.4) * .4 + suave(1.9, 3.6, t) * 5, F.z + 6); this.dona.scale.setScalar(1.15); if (t > 3.8) this.dona.visible = false;
    const b = this.botos[0], q = clamp((t - 5) / 1.5, 0, 1); b.visible = q > 0 && q < 1; if (b.visible) { b.position.set(this.camA.x - 2.4 + q * 4.2, AGUA + Math.sin(q * Math.PI) * 3.1 - .4, 4.6); b.rotation.z = Math.cos(q * Math.PI) * .9; if (!this.ib) { this.ib = true; Snd.fx('boto'); this.ctx.part.solta('agua', b.position.x, AGUA, 18, 4.6); this.todos.forEach(j => { j.feliz = 1.6; }); } } else if (this.ib === true && q >= 1) { this.ib = 2; this.ctx.part.solta('agua', this.camA.x + 1.8, AGUA, 18, 4.6); Snd.fx('splash'); }
    return t > 6.9;
  }
  fimIntro() { this.estado = 'jogo'; this.dona.visible = false; this.botos[0].visible = false; this.cam().solta(); }
  camera3D(dt) { if (this.estado === 'premio') { const m = this.marco, asp = this.cam().c.aspect < 1, al = m.alto || 6, alta = (this.tp += dt) < 2.2 && al > 7; this.cam().plano(m.x + (alta ? -al * .2 : 0), m.y + 2.4 + (alta ? al * .2 : 0), 9.5 + (asp ? 6 : 0) + (alta ? al * .75 : 0), m.x, m.y + 1.9 + (alta ? al * .42 : 0), 0, dt, alta ? 3.2 : 2); } else this.cam().segue(this.js.map(j => j), dt); }
  desmonta() { const c = this.ctx.motor.cena; for (const g of [this.L.grupo, this.g]) { c.remove(g); g.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && o.geometry.userData.solto) o.geometry.dispose(); if (o.isSprite) o.material.dispose(); if (o.material && o.material.map && o.geometry && o.geometry.userData.solto && !Object.values(this.ctx.mats).includes(o.material)) { o.material.map.dispose(); o.material.dispose(); } }); } }
}
