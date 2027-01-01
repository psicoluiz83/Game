/* Controles virtuais. Aparecem em tela de toque e somem quando há controle conectado. */
const IC = { l: 'M15 5l-7 7 7 7', r: 'M9 5l7 7-7 7', a: 'M6 15l6-7 6 7', d: 'M6 9l6 7 6-7', b: 'M12 4a8 8 0 1 1-7.6 5.5M4 4v5.500h5.500' };
const NOME = { l: 'Esquerda', r: 'Direita', a: 'Pular', d: 'Deslizar', b: 'Ação' };
export class Toque {
  constructor() {
    this.el = document.createElement('div'); this.el.id = 'toque'; this.el.hidden = true; document.body.append(this.el); this.usa = matchMedia('(pointer:coarse)').matches; this.bs = [];
    addEventListener('touchstart', () => { this.usa = true; }, { passive: true }); addEventListener('keydown', e => { if (!e.repeat && /^(Arrow|Key[WASD]|Space)/.test(e.code) && !(e.target.matches && e.target.matches('input'))) this.usa = false; }); addEventListener('resize', () => { this.rs = null; });
    for (const t of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) this.el.addEventListener(t, e => { e.preventDefault(); Snd.wake(); this.le(e.touches); }, { passive: false });
  }
  /* em dupla, cada criança fica com um lado da tela. teclas limita os botões nos minijogos */
  monta(quem, dif, teclas = 'lrdab') {
    const t = [...teclas], b = (i, k, g = '') => t.includes(k) ? `<i class="bt ${g}" data-j="${i}" data-k="${k}" role="img" aria-label="${NOME[k]}"><svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg></i>` : '';
    const anda = i => t.includes('l') ? `<div class="anda">${dif[i] ? b(i, 'd', 'desce') : ''}<div>${b(i, 'l', dif[i] ? '' : 'menor')}${b(i, 'r', dif[i] ? '' : 'maior')}</div></div>` : '', age = i => t.includes('a') || t.includes('b') ? `<div class="acoes">${b(i, 'b', 'acao')}${b(i, 'a', 'pulo')}</div>` : '';
    this.el.className = quem.length > 1 ? 'dupla' : 'um'; this.el.innerHTML = quem.length > 1 ? quem.map(i => `<div class="lado j${i}">${i ? age(i) + anda(i) : anda(i) + age(i)}</div>`).join('') : `<div class="lado j${quem[0]}">${anda(quem[0])}</div><div class="lado j${quem[0]}">${age(quem[0])}</div>`; this.bs = [...this.el.querySelectorAll('.bt')]; this.rs = null; Inp.touch = [{}, {}];
  }
  le(ts) { // o dedo pode escorregar de um botão para outro; as posições são medidas uma vez só
    if (!this.rs || !this.rs[0] || !this.rs[0].r) this.rs = this.bs.map(b => { const q = b.getBoundingClientRect(); return { b, x: q.x + q.width / 2, y: q.y + q.height / 2, r: q.width / 2 }; });
    Inp.touch = [{}, {}]; const on = new Set(); for (const t of ts) { let m = null, md = 30; for (const q of this.rs) { const d = Math.hypot(t.clientX - q.x, t.clientY - q.y) - q.r; if (d < md) { md = d; m = q.b; } } if (m) { Inp.touch[m.dataset.j][m.dataset.k] = true; on.add(m); } } this.bs.forEach(b => b.classList.toggle('on', on.has(b)));
  }
  mostra(v) { const h = !(v && this.usa && !Inp.pads); if (this.el.hidden !== h) { this.el.hidden = h; this.rs = null; Inp.touch = [{}, {}]; } }
}
