/* Controles virtuais. Aparecem em tela de toque e somem quando há controle conectado. */
const IC = { l: 'M15 5l-7 7 7 7', r: 'M9 5l7 7-7 7', a: 'M6 15l6-7 6 7' };
export class Toque {
  constructor() {
    this.el = document.createElement('div'); this.el.id = 'toque'; this.el.hidden = true; document.body.append(this.el); this.usa = matchMedia('(pointer:coarse)').matches;
    addEventListener('touchstart', () => { this.usa = true; }, { passive: true }); addEventListener('keydown', e => { if (!e.repeat && /^(Arrow|Key[WASD]|Space)/.test(e.code)) this.usa = false; });
    for (const t of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) this.el.addEventListener(t, e => { e.preventDefault(); Snd.wake(); this.le(e.touches); }, { passive: false });
  }
  monta(quem, dif) { // em dupla, cada irmão fica com um lado da tela
    const b = (i, k, g = '') => `<i class="bt ${g}" data-j="${i}" data-k="${k}"><svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg></i>`;
    this.el.className = quem.length > 1 ? 'dupla' : 'um'; this.el.innerHTML = quem.length > 1 ? quem.map(i => `<div class="lado j${i}">${i ? b(i, 'a', 'pulo') : ''}${b(i, 'l', dif[i] ? '' : 'menor')}${b(i, 'r', dif[i] ? '' : 'maior')}${i ? '' : b(i, 'a', 'pulo')}</div>`).join('') : `<div class="lado j${quem[0]}">${b(quem[0], 'l')}${b(quem[0], 'r', dif[quem[0]] ? '' : 'maior')}</div><div class="lado j${quem[0]}">${b(quem[0], 'a', 'pulo')}</div>`; this.bs = [...this.el.querySelectorAll('.bt')];
  }
  le(ts) { // o dedo pode escorregar de um botão para outro
    Inp.touch = [{}, {}]; const on = new Set(); for (const t of ts) { let m = null, md = 62; for (const b of this.bs) { const r = b.getBoundingClientRect(), d = Math.hypot(t.clientX - r.x - r.width / 2, t.clientY - r.y - r.height / 2) - r.width / 2; if (d < md && d < 30) { md = d; m = b; } } if (m) { Inp.touch[m.dataset.j][m.dataset.k] = true; on.add(m); } } this.bs.forEach(b => b.classList.toggle('on', on.has(b)));
  }
  mostra(v) { const h = !(v && this.usa && !Inp.pads); if (this.el.hidden !== h) { this.el.hidden = h; Inp.touch = [{}, {}]; } }
}
