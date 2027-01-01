/* Regras da fase: itens, bichos, poderes, modos de jogo, névoa e chegada. */
import * as THREE from 'three';
import { Jogador } from './player.js';
import { montar, AGUA } from '../world/level.js';
import { Prop, manchaNevoa } from '../world/props.js';
import { clima } from '../engine/materials.js';

const VAL = { concha: 1, lixo: 2, estrela: 5, dourado: 10 };
const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), EU = new THREE.Euler(), V = new THREE.Vector3(), SC = new THREE.Vector3();

export class Fase {
  constructor(def, ctx, cfg) { // cfg: {modo:'solo'|'coop'|'comp', quem:[0]|[1]|[0,1], dif:[a,b]}
    Object.assign(this, { def, ctx, cfg, t: 0, agua: AGUA, estado: 'jogo', tempo: 0, figs: [], limpo: 0, ordem: [] }); const { motor, mats, herois } = ctx;
    this.difMundo = Math.min(...cfg.quem.map(i => cfg.dif[i])); const L = this.L = montar(def, mats, motor.q, this.difMundo); motor.cena.add(L.grupo); Object.assign(this, { solo: L.solo, plats: L.plats, portoes: L.portoes, ini: L.ini, fim: L.fim });
    this.js = cfg.quem.map((i, n) => new Jogador(i, cfg.dif[i], 2.4 + (cfg.quem.length - n) * 1.1, 0)); this.check = [3, 0]; herois.forEach((h, i) => { h.g.visible = cfg.quem.includes(i); h.chapeu(Save.d.hat[i]); });
    this.marco = L.pontos[L.pontos.length - 1]; this.total = L.itens.filter(i => i.t === 'lixo').length; this.dourados = L.itens.filter(i => i.t === 'dourado').length;
    // itens repetidos desenhados por instancing
    this.lotes = {}; const g = this.g = new THREE.Group(); motor.cena.add(g);
    for (const i of L.itens) { const k = i.t === 'lixo' ? 'lixo' + i.e : i.t; if (i.t === 'dourado') { i.m = Prop.dourado(); i.m.position.set(i.x, i.y, 0); g.add(i.m); continue; } const l = this.lotes[k] || (this.lotes[k] = []); i.k = l.length; l.push(i); if (i.t === 'lixo') { i.nev = manchaNevoa(2.5, .5); i.nev.position.set(i.x, i.y + .3, .5); g.add(i.nev); } }
    for (const k in this.lotes) { const l = this.lotes[k], ref = k.startsWith('lixo') ? Prop.lixo(+k[4]) : Prop[k](), m = new THREE.InstancedMesh(ref.geometry, ref.material, l.length); m.castShadow = true; m.frustumCulled = false; m.instanceMatrix.array.fill(0); l.m = m; g.add(m); }
    for (const b of L.bichos) { b.m = Prop[b.t](); b.m.position.set(b.x, b.y, 0); g.add(b.m); b.t0 = b.x; b.fuga = 0; }
    for (const p of L.perigos) { p.m = Prop.nevoinha(); p.m.position.set(p.x, p.y, 0); g.add(p.m); }
    for (const c of L.caixas) { c.m = Prop.caixa(); c.m.position.set(c.x, c.y, 0); g.add(c.m); }
    for (const b of L.bandeiras) { b.m = Prop.bandeira(); b.m.position.set(b.x, b.y, -1.5); g.add(b.m); }
    for (const p of L.portoes) this.fazPortao(p);
    for (const p of L.plats) if (p.mov) p.x0i = p.mov[0];
    this.bolhas = this.js.map(() => { const b = Prop.bolha(); b.visible = false; g.add(b); return b; }); this.botos = [0, 1, 2].map(i => { const b = Prop.boto(); b.scale.setScalar(1.25); b.f = i * 2.3; g.add(b); return b; });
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
      pulo: () => { som('jump', { tom: j.i ? 1.18 : 1 }); part.solta('poeira', j.x, j.y, 5, j.z); this.ctx.herois[j.i].pancada(-2.6); },
      pouso: () => { if (v > 3) { part.solta('poeira', j.x, j.y, v > 13 ? 12 : 5, j.z); this.ctx.herois[j.i].pancada(Math.min(4.2, v * .3)); som('pouso', { v: v / 18 }); } if (v > 15) camera.tremer(.35); },
      agua: () => { part.solta('agua', j.x, AGUA, 22, j.z); som('splash'); camera.tremer(.25); },
      dano: () => { som('hit'); camera.tremer(.6); part.solta('nevoa', j.x, j.y + .8, 6, j.z); this.ctx.ui.hud(this); },
      estoura: () => { som('pop'); part.solta('agua', j.x, j.y + .8, 8, j.z); }, volta: () => this.ctx.ui.aviso('Vamos de novo! Você consegue.', true)
    }[t] || (() => {}))();
  };
  pega(i, j) {
    i.ok = true; const { part, ui } = this.ctx; if (i.nev) i.nev.some = 1; if (i.m) i.m.visible = false; j.pontos += VAL[i.t];
    if (i.t === 'concha') { j.conchas++; j.seq = this.t - (j.ts || 0) < .7 ? Math.min(j.seq + 1, 9) : 0; j.ts = this.t; Snd.fx('shell', { tom: 1 + j.seq * .06 }); part.solta('brilho', i.x, i.y, 3, 0); }
    if (i.t === 'estrela') { j.estrelas++; Snd.fx('power'); part.solta('brilho', i.x, i.y, 10, 0); } if (i.t === 'dourado') { j.ouro++; Snd.fx('gold'); Snd.fx('boto'); part.solta('brilho', i.x, i.y, 18, 0); j.feliz = 1; ui.aviso('Boto dourado!', true); }
    if (i.t === 'lixo') { j.lixo++; Snd.fx('trash'); part.solta('limpa', i.x, i.y, 9, 0); part.solta('nevoa', i.x, i.y, 4, 0); const f = this.feitos = (this.feitos || 0) + 1; if (f === Math.ceil(this.total / 2)) ui.aviso('Metade do lixo já foi! A névoa está sumindo.', true); if (f === this.total) { ui.aviso('Tudo limpo! Os botos agradecem.', true); Snd.fx('win'); } }
    ui.hud(this);
  }
  passo(dt) {
    this.t += dt; if (this.estado === 'jogo') this.tempo += dt; const L = this.L, js = this.js, { part, ui } = this.ctx, vel = [.55, 1, 1.45][this.difMundo];
    for (const p of L.plats) if (p.mov) { const k = .5 - .5 * Math.cos((this.t + p.f) * (.55 + this.difMundo * .12)), nx = lerp(p.mov[0], p.mov[1], k); p.dx = nx - p.x0; p.x0 = nx; p.x1 = nx + p.w; p.g.position.set(nx + p.w / 2, p.y - .42 + Math.sin(this.t * 2) * .03, 0); }
    for (const b of L.bichos) {
      if (b.fuga > 0) { b.fuga -= dt; b.y += b.vy * dt; b.vy -= 22 * dt; if (b.fuga <= 0) b.fora = true; continue; } if (b.fora) continue;
      if (b.t === 'siri') { b.x += b.d * 1.5 * vel * dt; if (b.x > b.b) b.d = -1; if (b.x < b.a) b.d = 1; b.y = this.solo(b.x) ?? b.y; } else { b.x += b.d * 2.3 * vel * dt; if (b.x > b.b) b.d = -1; if (b.x < b.a) b.d = 1; b.y = b.y0 + Math.sin(this.t * 1.7 + b.t0) * .85; }
    }
    js.forEach(j => {
      const on = this.estado === 'jogo' && !(j.chegou && js.length > 1), q = on ? Inp.now[j.i] : {}; j.passo(dt, { ...q, ja: on && Inp.act(j.i) }, this); if (j.bolha || !on) return; const cy = j.y + .8, alc = j.poder === 'ima' ? 4 : j.filhote ? 1.15 : .85;
      for (const i of L.itens) { if (i.ok || Math.abs(i.x - j.x) > 4.2) continue; const d = Math.hypot(i.x - j.x, (i.y - cy) * .75); if (d < alc) { if (j.poder === 'ima' && d > .8 && i.t !== 'dourado') { i.x += (j.x - i.x) * dt * 7; i.y += (cy - i.y) * dt * 7; } else this.pega(i, j); } }
      for (const b of L.bichos) { if (b.fuga || b.fora || Math.abs(b.x - j.x) > .72) continue; const dy = j.y - b.y; if (dy > (b.t === 'siri' ? .25 : -.1) && dy < .95 && j.vy < -.5) { j.vy = 9.5; j.chao = false; this.espanta(b, j, true); } else if (b.t === 'siri' ? dy > -.6 && dy < .55 : dy < .3 && dy > -1.45) { if (j.filhote || j.poder === 'escudo') this.espanta(b, j); else j.dano(this); } }
      for (const p of L.perigos) { if (p.fora || Math.abs(p.x - j.x) > .6 || j.y - p.y > .75 || j.y - p.y < -1) continue; if (j.filhote || j.poder === 'escudo') { p.fora = true; part.solta('nevoa', p.x, p.y + .4, 10, 0); Snd.fx('pop'); } else j.dano(this); }
      for (const m of L.molas) if (Math.abs(m.x - j.x) < 1.15 && j.vy <= 0 && j.y < m.y + .25 && j.y > m.y - .55) { j.y = m.y; j.vy = 17.5; j.seg = false; j.chao = false; j.duplo = true; m.q = 1; Snd.fx('spring'); part.solta('folha', m.x, m.y, 6, 0); this.cam().tremer(.15); }
      for (const c of L.caixas) if (!c.ok && Math.abs(c.x - j.x) < .85 && j.y + 1.55 * (j.i ? .84 : 1) > c.y - .5 && j.y < c.y + .5) { c.ok = true; c.m.visible = false; j.poder = c.tipo; j.tp = 12; if (j.vy > 0) j.vy = -1; Snd.fx('power'); part.solta('brilho', c.x, c.y, 20, 0); this.cam().tremer(.2); ui.aviso({ ima: 'Ímã de conchas!', escudo: 'Escudo de estrela!', asa: 'Asas de gaivota: pule duas vezes!' }[c.tipo], true); ui.hud(this); }
      for (const b of L.bandeiras) if (!b.ok && j.x > b.x - .3) { b.ok = true; b.m.pano.material.color.set('#ef5b3f'); this.check = [b.x, b.y]; Snd.fx('gold'); part.solta('brilho', b.x, b.y + 2, 12, -1); }
      for (const p of L.pontos) if (!p.ok && p.id !== 'casario' && Math.abs(p.x - j.x) < 2) { p.ok = true; if (Save.sticker(p.id)) this.figs.push(p.id); Snd.fx('boto'); ui.lugar(p.id); }
    });
    for (const p of L.portoes) {
      if (!p.aberto) { const so = p.usa.length < 2, on = p.usa.map(x => js.some(j => Math.abs(j.x - x) < .8 && j.chao)); p.pl.forEach((o, i) => { o.position.y = on[i] ? .01 : .07; o.material.emissive.set(on[i] ? '#a06000' : '#000'); });
        if (on.every(Boolean)) { p.aberto = true; Snd.fx('gold'); this.cam().tremer(.3); if (!so) { ui.aviso('Trabalho em equipe!', true); js.forEach(j => { j.feliz = .8; j.pontos += 3; }); } } else if (!so && !p.dica && on.some(Boolean)) { p.dica = true; ui.aviso('Cada irmão numa placa para abrir o portão!', true); }
        if (!so && on.some(Boolean)) { p.esp = (p.esp || 0) + dt; if (p.esp > 15) p.aberto = true; } }
      p.h += ((p.aberto ? 1 : 0) - p.h) * Math.min(1, dt * 3);
    }
    if (js.length > 1 && this.estado === 'jogo') this.dupla(dt); this.chegada(dt);
  }
  espanta(b, j, pisou) { b.fuga = .9; b.vy = 7; Snd.fx('stomp'); this.ctx.part.solta('poeira', b.x, b.y + .3, 8, 0); if (pisou) { j.pontos += 3; this.cam().tremer(.18); } }
  dupla(dt) { // ninguém fica para trás: quem sai do enquadramento volta numa bolha
    const [a, b] = this.js, at = a.x < b.x ? a : b, fr = at === a ? b : a, lim = this.cam().meia() + .4; for (const j of [a, b]) { const f = !j.bolha && !j.chegou && Math.abs(j.x - this.cam().x) > lim; j.fora = f ? j.fora + dt : 0; } if (at.fora > .7 && !fr.bolha) at.embolha(); else if (fr.fora > 2.5 && !at.bolha) fr.embolha(); if (a.bolha && b.bolha) { const q = a.bolha.t > b.bolha.t ? a : b; q.bolha = null; [q.x, q.y] = q.seguro; }
  }
  chegada(dt) {
    if (this.estado !== 'jogo') return; const m = this.marco; for (const j of this.js) if (!j.chegou && !j.bolha && j.x > m.x - .6) { j.chegou = true; this.ordem.push(j.i); if (this.js.length > 1 && this.ordem.length === 1) { j.pontos += 10; this.ctx.ui.aviso(NOMES[j.i] + ' chegou ao Marco!', true); } j.feliz = 2; }
    if (this.ordem.length) { this.fimT = (this.fimT || 0) + dt; const falta = this.js.find(j => !j.chegou); if (falta && this.fimT > 7 && !falta.bolha) falta.embolha(); if (!falta && (this.fimD = (this.fimD || 0) + dt) > 1.3) { this.estado = 'mini'; this.ctx.chegou(this); } }
  }
  premio() { // primeiro cristal de luz
    this.estado = 'premio'; const c = this.cr = Prop.cristal(); c.position.set(this.marco.x, this.marco.y + 6, -.6); c.alvo = this.marco.y + 2.9; c.t = 0; this.g.add(c); this.js.forEach((j, i) => { j.bolha = null; j.x = this.marco.x - 1.1 + i * 2.2 + (this.js.length < 2 ? 0 : 0); j.y = this.solo(j.x); j.feliz = 99; }); Snd.fx('win'); this.cam().tremer(.3);
  }
  atualiza3D(dt) {
    const L = this.L, t = this.t, cx = this.cam().x, { herois, part, motor } = this.ctx;
    const larg = this.cam().meia() + 4; for (const k in this.lotes) { const l = this.lotes[k]; let n = 0; for (const i of l) { if (i.ok || Math.abs(i.x - cx) > larg) continue; const s = i.t === 'estrela' ? 1.15 : 1, lx = i.t === 'lixo'; QT.setFromEuler(EU.set(0, lx ? i.n : i.t !== 'lixo' ? Math.sin(t * 2 + i.x) * .7 : t * 2.2 + i.x * .5, lx ? .22 : 0)); M4.compose(V.set(i.x, i.y + (lx ? 0 : Math.sin(t * 3 + i.x) * .06), 0), QT, SC.setScalar(s)); l.m.setMatrixAt(n++, M4); } l.m.count = n; l.m.visible = n > 0; l.m.instanceMatrix.needsUpdate = true; }
    for (const i of L.itens) { if (i.m && !i.ok) { i.m.rotation.y = t * 1.5; i.m.position.y = i.y + Math.sin(t * 2.4) * .12; } if (i.nev) { if (i.nev.some) { i.nev.some -= dt * 1.6; i.nev.material.opacity = Math.max(0, i.nev.some * .5); i.nev.scale.multiplyScalar(1 + dt * 1.4); if (i.nev.some <= 0) { this.g.remove(i.nev); i.nev.material.dispose(); i.nev = null; } } else i.nev.visible = Math.abs(i.x - cx) < 24; } }
    for (const b of L.bichos) { b.m.visible = !b.fora && Math.abs(b.x - cx) < 26; if (!b.m.visible) continue; b.m.position.set(b.x, b.y, 0); if (b.t === 'siri') { b.m.rotation.z = b.fuga ? t * 9 : 0; b.m.pern.forEach((p, i) => { p.rotation.z = p.q * (.9 + Math.sin(t * 16 + i * 2) * .3); }); b.m.pin.forEach((p, i) => { p.rotation.z = Math.sin(t * 5 + i) * .25; }); } else { b.m.rotation.y = b.d > 0 ? 0 : Math.PI; b.m.rotation.z = b.fuga ? t * 8 : 0; b.m.asas.forEach((a, i) => { a.rotation.x = (i ? -1 : 1) * Math.sin(t * 9) * .55; }); } }
    for (const p of L.perigos) { p.m.visible = !p.fora; const s = 1 + Math.sin(t * 3 + p.f) * .06; p.m.scale.set(s, 2 - s, s); } for (const c of L.caixas) { c.m.rotation.y = Math.sin(t * 1.5) * .35; c.m.position.y = c.y + Math.sin(t * 2 + c.x) * .07; }
    for (const m of L.molas) { m.q *= Math.exp(-dt * 7); m.g.topo.position.y = 1.5 + Math.sin(t * 32) * .28 * m.q; m.g.topo.scale.y = 1 - Math.sin(t * 32) * .4 * m.q; }
    for (const b of L.bandeiras) { const P = b.m.pano.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(P.getX(i) * 5 - t * 6) * .12 * P.getX(i)); P.needsUpdate = true; } for (const p of L.portoes) p.folha.position.y = 1.58 + p.h * 3.1;
    for (const b of L.barcos) { b.position.y = AGUA - .15 + Math.sin(t * 1.1 + b.flut) * .07; b.rotation.z = Math.sin(t * .9 + b.flut) * .035; }
    this.botos.forEach((b, i) => { const q = (t * .42 + b.f) % 3.2, X = cx - 9 + i * 9 + q * 3.4; b.visible = q < 1; b.position.set(X, AGUA + Math.sin(q * Math.PI) * 2.4 - .5, -16 - i * 3); b.rotation.z = Math.cos(q * Math.PI) * .9; if (b.visible && !b.on) b.on = true; if (!b.visible && b.on) { b.on = false; part.solta('agua', X, AGUA, 10, -16 - i * 3); } });
    // névoa da Dona Neblina: some conforme o lixo é recolhido
    const alvo = (this.feitos || 0) / this.total; this.limpo += (alvo - this.limpo) * Math.min(1, dt * .9); const q = this.limpo; clima.uLimpo.value = q; this.nuv.forEach(n => { const w = 138, X = ((n.off - cx * .0 + t * .35 - cx) % w + w * 1.5) % w - w / 2; n.position.x = cx + X * .4; n.material.opacity = .34 * (1 - q) ** 1.3; n.visible = n.material.opacity > .01; }); motor.cena.fog.density = lerp(.02, .0065, q); motor.cena.fog.color.setRGB(lerp(.6, .95, q), lerp(.47, .62, q), lerp(.56, .46, q)); motor.sol.intensity = lerp(2.9, 3.9, q); this.ctx.ceu.material.uniforms.uLimpo.value = q; if (motor.final) motor.final.q.material.uniforms.lim.value = q;
    this.js.forEach((j, n) => {
      const h = herois[j.i], emB = !!j.bolha, parado = Math.abs(j.vx) < .3; h.anima({ x: j.x, y: j.y, z: j.z, vx: emB ? 0 : j.vx, vy: j.vy, chao: j.chao, dir: j.dir, feliz: j.feliz > 0, tonto: j.tonto > 0, solo: j.plat ? null : x => this.solo(x) ?? j.y, olhar: j.feliz > 0 || this.estado !== 'jogo' ? 0 : parado && j.chao && t - (j.mov || 0) > 2.5 ? .1 : undefined }, dt || .016); if (!parado) j.mov = t; h.g.visible = !(j.inv > 0 && j.tonto <= 0 && t * 12 % 1 < .4 && !emB);
      if (h.passo) { Snd.fx('passo', { tom: j.i ? 1.25 : 1, mat: j.plat ? 'madeira' : 'pedra' }); if (Math.abs(j.vx) > 4) part.solta('poeira', j.x - j.dir * .2, j.y, 1, j.z); } const b = this.bolhas[n]; b.visible = emB || j.poder === 'escudo'; if (b.visible) { b.position.set(j.x, j.y + .82 * h.alt, j.z); b.scale.setScalar((emB ? 1.25 : 1.1) * (1 + Math.sin(t * 5) * .03)); } if (j.poder && j.poder !== 'escudo' && Math.random() < dt * 14) part.solta('brilho', j.x, j.y + .8, 1, j.z);
    });
    if (this.cr) { const c = this.cr; c.t += dt; c.position.y += (c.alvo - c.position.y) * Math.min(1, dt * 1.6); c.rotation.y = c.t * 1.6; if (Math.random() < dt * 20) part.solta('brilho', c.position.x, c.position.y, 1, -.5); }
  }
  camera3D(dt) { if (this.estado === 'premio') { const m = this.marco; this.cam().plano(m.x, m.y + 2.4, 9.5 + (this.cam().c.aspect < 1 ? 6 : 0), m.x, m.y + 1.9, 0, dt, 2); } else this.cam().segue(this.js.map(j => j), dt); }
  desmonta() { const c = this.ctx.motor.cena, vistos = new Set(Object.values(this.ctx.mats)); for (const g of [this.L.grupo, this.g]) { c.remove(g); g.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.geometry && o.parent === this.L.grupo.children.find(x => x === o.parent)) o.geometry.dispose(); }); } vistos.clear(); }
}
