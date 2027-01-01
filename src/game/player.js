/* Física de cada criança: inércia, rampas, coyote time, memória do pulo, as ações
   (pular, planar, rodopiar, deslizar, pisão) e a ajuda do modo Fraldinha. */
export const FIS = { vel: 5.3, acel: 34, freio: 30, ar: 20, arD: 30, g: 34, pulo: 12.1, coyote: .11, buffer: .13, queda: 19 };
export class Jogador {
  constructor(i, dif, x, y) {
    Object.assign(this, { i, dif, x, y, vx: 0, vy: 0, dir: 1, chao: true, coy: 0, buf: 0, z: i ? .55 : -.25, hp: DIFS[dif].hp, inv: 0, conchas: 0, lixo: 0, estrelas: 0, ouro: 0, pontos: 0, bolha: null, seguro: [x, y], poder: null, tp: 0, duplo: false, plat: null, auto: 0, tonto: 0, feliz: 0, fora: 0, chegou: false, seg: false, giro: 0, giroE: 0, ar1: false, turbo: 0, toca: 0, uau: 0, preso: 0, desl: 0, pisao: 0, embalo: 0, embD: 1, quiques: 0, plana: false, alt: alturaDe(perfil(i).idade) });
  }
  get yc() { return this.y; }
  get filhote() { return this.dif === 0; }
  passo(dt, inp, m) {
    const ev = m.ev; this.inv = Math.max(0, this.inv - dt); this.tonto = Math.max(0, this.tonto - dt); this.feliz = Math.max(0, this.feliz - dt); for (const k of ['giro', 'giroE', 'turbo', 'toca', 'uau', 'desl', 'embalo']) if (this[k] > 0) this[k] = Math.max(0, this[k] - dt); if (this.tp > 0 && (this.tp -= dt) <= 0) this.poder = null;
    if (this.bolha) return this.naBolha(dt, inp, m);
    let d = (inp.r ? 1 : 0) - (inp.l ? 1 : 0); if (this.tonto > .9) d = 0; if (d) this.dir = d;
    const pediu = inp.ja, segura = inp.a || inp.u; if (pediu) this.buf = FIS.buffer; else this.buf -= dt;
    if (inp.jb && this.giroE <= 0 && this.tonto <= .9) { this.giro = .46; this.giroE = .7; if (!this.chao && !this.ar1) { this.vy = Math.max(this.vy, 4.2); this.ar1 = true; } ev('giro', this); } // rodopio: no ar dá um pequeno embalo, uma vez por pulo
    if (inp.jd && this.tonto <= .9 && !this.plat) { // para baixo: desliza no chão, pisão no ar
      if (this.chao && Math.abs(this.vx) > 1.5 && this.desl <= 0) { this.desl = .5; this.vx = this.dir * 8.4; ev('desliza', this); } else if (!this.chao && !this.pisao && this.y - (m.solo(this.x) ?? this.y) > .9) { this.pisao = 1; this.vx *= .2; this.vy = -17; ev('mergulha', this); }
    }
    // ajuda do Fraldinha: pula sozinho antes de buracos, bichos e obstáculos
    if (this.filhote && this.chao && d) { const px = this.x + d * .55; if (this.beira(px, m) || m.perigo(this, d)) { this.buf = .05; this.auto = d; } }
    if (this.auto && !this.chao) { d = d || (m.solo(this.x) === null ? this.auto : 0); if (m.solo(this.x) === null) this.vx = this.auto * Math.max(Math.abs(this.vx), FIS.vel * .96); } else if (this.chao && this.buf <= 0) this.auto = 0;
    if (this.chao || this.pisao || (d && d !== this.embD)) this.embalo = 0; // o embalo do guarda-sol acaba no chão ou se a criança quiser voltar
    const alvo = this.desl > 0 ? this.dir * FIS.vel * 1.25 : this.pisao ? 0 : this.embalo > 0 ? this.embD * 6.3 : d * FIS.vel * (this.turbo > 0 ? 1.18 : 1), ac = this.desl > 0 ? 9 * dt : (this.chao ? (d && Math.sign(d) === Math.sign(this.vx || d) ? FIS.acel : FIS.freio * 1.25) : d ? FIS.arD : FIS.ar) * dt; this.vx += clamp(alvo - this.vx, -ac, ac);
    // pulo
    this.coy = this.chao ? FIS.coyote : this.coy - dt;
    if (this.buf > 0 && (this.coy > 0 || (this.poder === 'asa' && this.duplo))) { if (this.coy <= 0) this.duplo = false; this.vy = FIS.pulo; this.buf = this.coy = 0; this.chao = false; this.plat = null; this.seg = true; ev('pulo', this); if (this.auto) this.vx = this.auto * FIS.vel; else if (d) this.vx = d * Math.max(this.vx * d, FIS.vel * .88); } // com direção, o pulo já sai na diagonal
    if (this.seg && !segura && this.vy > 5 && !this.auto && !this.filhote) { this.vy *= .5; this.seg = false; }
    this.vy = Math.max(-FIS.queda, this.vy - FIS.g * (this.vy < 0 ? 1.12 : 1) * dt);
    // segurar o pulo na queda abre a pandorga; as colunas de vento levantam quem passa
    const voo = m.ventos && m.ventos.find(v => this.x > v.x0 && this.x < v.x1 && this.y > v.y - 5 && this.y < v.y + 3.4); if (voo && !this.pisao && (!this.chao || m.solo(this.x) === null)) { this.vy += (70 + (voo.y + 1.7 - this.y) * 22) * dt; this.vy = clamp(this.vy, -3, 7); if (this.filhote && d) this.vx = d * Math.max(Math.abs(this.vx), 4.4); this.sopro = true; } else this.sopro = false;
    const era2 = this.plana; this.plana = !this.chao && !this.pisao && (this.sopro || (segura && !this.auto && this.vy < -2.4)); if (this.plana) { this.vy = Math.max(this.vy, -3.1); if (!era2) ev('plana', this); }
    if (this.plat && this.chao) this.x += this.plat.dx || 0;
    const nx = this.x + this.vx * dt, gy = m.solo(nx, .12); // parede do cais: só barra quem já caiu no canal
    if (gy !== null && this.y < gy - .35) { if (this.vy <= 0) this.vx = 0; } // subindo rente ao degrau, guarda a velocidade para passar por cima
    else this.x = clamp(nx, m.ini, m.fim); for (const p of m.portoes) if (!p.aberto && Math.abs(this.x - p.x) < .55) { this.x = p.x + (this.x < p.x ? -.55 : .55); this.vx = 0; }
    for (const p of m.cortinas) if (!p.fora && Math.abs(this.x - p.x) < .6 && this.y < p.y + 4) { if (this.giro > 0 || this.desl > 0 || this.pisao || this.filhote) m.abre(p, this); else { this.x = p.x + (this.x < p.x ? -.6 : .6); this.vx = 0; p.enc = (p.enc || 0) + dt; if (p.enc > .5) m.dicaCortina(p); if (p.enc > 7) m.abre(p, this); } }
    const y0 = this.y, era = this.chao; this.y += this.vy * dt; this.chao = false; this.plat = null; let s = m.solo(this.x, .2);
    if (s !== null && this.vy <= 0 && (this.y <= s || (era && this.y - s < .3)) && y0 >= s - .5) this.pousa(s, era, m);
    else if (this.vy <= 0) for (const p of m.plats) if (!p.off && this.x > p.x0 - .22 && this.x < p.x1 + .22 && y0 >= p.y - .06 - Math.abs(p.dy || 0) && this.y <= p.y + (era ? .12 : 0) && !(inp.d && inp.a && !p.boto)) { this.pousa(p.y, era, m); this.plat = p; break; }
    if (this.chao) { this.duplo = true; this.ar1 = false; this.plana = false; if (!this.plat && m.solo(this.x - .7) !== null && m.solo(this.x + .7) !== null && !m.perto(this)) this.seguro = [this.x, this.y]; }
    // Fraldinha nunca trava: se insistir numa direção sem sair do lugar, ganha um pulinho e depois uma bolha
    if (this.filhote && d && m.estado === 'jogo' && !m.portoes.some(p => !p.aberto && Math.abs(p.x - this.x) < 1.2) && !m.cortinas.some(p => !p.fora && Math.abs(p.x - this.x) < 1.2)) { this.preso = Math.abs(this.x - (this.px ?? this.x)) < .004 ? this.preso + dt : 0; if (this.preso > .5 && this.chao) { this.buf = .1; this.auto = d; } if (this.preso > 3) { this.seguro = [this.x + d * 2.5, m.solo(this.x + d * 2.5) ?? this.y]; this.preso = 0; this.embolha(); } } this.px = this.x;
    if (this.y < m.queda(this.x) - .3) { ev('agua', this); this.cai(m); }
  }
  beira(px, m) { if (m.solo(px) !== null && Math.abs(m.solo(px) - this.y) < .6) return false; if (m.solo(px) !== null && this.plat) return false; const p = this.plat; if (p) return px > p.x1 + .1 || px < p.x0 - .1; return !(m.ventos || []).some(v => px > v.x0 && px < v.x1) && !m.plats.some(q => !q.off && px > q.x0 && px < q.x1 && Math.abs(q.y - this.y) < .3); }
  pousa(y, era, m) { const v = this.vy; this.y = y; this.vy = 0; this.chao = true; this.quiques = 0; if (this.pisao) { this.pisao = 0; m.ev('estrondo', this); } else if (!era) m.ev('pouso', this, -v); }
  /* guarda-sol: joga para cima e, com direção, na diagonal. No segundo quique parado, ele mesmo leva a criança para o lado */
  quica(d, y, m) {
    const forte = this.pisao > 0; this.pisao = this.desl = this.auto = 0; this.plana = false; this.y = y; this.vy = forte ? 18.6 : 17.5; this.seg = this.chao = false; this.duplo = true; this.ar1 = false; this.quiques++;
    if (!d && this.quiques > 1) { d = this.dir || 1; const livre = k => [2, 3, 4, 5].every(q => m.solo(this.x + k * q) !== null && m.solo(this.x + k * q) < y); if (!livre(d) && livre(-d)) d = -d; }
    if (d) { this.dir = this.embD = d; this.embalo = .5; this.vx = d * Math.max(this.vx * d, 6.3); }
  }
  cai(m) { if (!this.filhote) this.dano(m, true); this.embolha(); }
  embolha() { if (this.bolha) return; this.bolha = { t: 0 }; this.vx = this.vy = 0; this.auto = this.pisao = this.desl = this.giro = this.embalo = this.quiques = 0; this.plana = false; this.chao = false; }
  dano(m, queda) {
    if (this.filhote || this.inv > 0 || this.poder === 'escudo') return false; this.hp--; this.inv = 1.7; this.tonto = 1.15; if (!queda) { this.vy = 7; this.vx = -this.dir * 4; this.chao = false; } m.ev('dano', this);
    if (this.hp <= 0) { this.hp = DIFS[this.dif].hp; this.seguro = [...m.check]; this.embolha(); m.ev('volta', this); } return true;
  }
  naBolha(dt, inp, m) {
    const b = this.bolha, am = m.js.find(j => j !== this && !j.bolha); b.t += dt; const ax = am ? am.x - (am.chegou ? 0 : .9) : this.seguro[0], ay = (am ? am.y : this.seguro[1]) + 2, dx = ax - this.x, dy = ay - this.y, d = Math.hypot(dx, dy), v = Math.min(d / dt, clamp(d * 3, 4, 26)); if (d > .01) { this.x += dx / d * v * dt; this.y += dy / d * v * dt; }
    const s = m.solo(this.x, .3), toque = am && Math.hypot(am.x - this.x, am.y + .9 - this.y) < 1.3; if (d < 1.2 && s !== null && b.t > .6 && (inp.ja || b.t > (this.filhote ? 1.2 : 2) || toque)) { this.bolha = null; this.vy = 0; this.inv = 1.5; m.ev('estoura', this); }
  }
}
