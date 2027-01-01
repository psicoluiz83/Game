/* Memória de Anita: cartas com os lugares do Centro. Sozinho, em dupla ajudando ou por turnos.
   Devolve {pares:[a,b], erros}. */
const IDS = ['museu', 'anita', 'igreja', 'casaanita', 'carioca', 'mussi', 'docas', 'marco', 'boto', 'farol', 'frade', 'coruja'];
export function desenhaLugar(cv, id) { // figurinha ou carta a partir da arte 2D
  const [w, h] = MARCO[id], g = cv.getContext('2d'); Art.use(g); g.setTransform(1, 0, 0, 1, 0, 0); const W = cv.width, H = cv.height, c2 = g.createLinearGradient(0, 0, 0, H); c2.addColorStop(0, '#7cc8ea'); c2.addColorStop(.75, '#ffe6b0'); c2.addColorStop(.76, '#c9b48c'); c2.addColorStop(1, '#a8926c'); g.fillStyle = c2; g.fillRect(0, 0, W, H);
  const s = Math.min(W * .94 / w, H * .86 / h); g.translate(W / 2, H * .9); g.scale(s, s); g.lineJoin = g.lineCap = 'round'; MARCO[id][2]();
}
export function memoria(ctx, { modo, quem, dif }) {
  return new Promise(fim => {
    const nv = Math.min(...quem.map(i => dif[i])), np = [4, 6, 8][nv], cols = [4, 4, 4][nv], ids = [...IDS].sort(() => Math.random() - .5).slice(0, np), cartas = [...ids, ...ids].sort(() => Math.random() - .5), lin = cartas.length / cols;
    const el = document.createElement('section'); el.className = 'mem'; el.innerHTML = `<header><div class="vez"></div><h2>${MINIS.memoria.nome}</h2><div class="placar"></div><button class="parar" data-v="pausamini" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button></header><div class="cartas" style="--c:${cols};--l:${lin}">${cartas.map((id, i) => `<button class="carta" data-i="${i}" aria-label="Carta ${i + 1}"><span class="dentro"><span class="verso"></span><span class="frente"><canvas width="360" height="270"></canvas><b>${LUGARES[id][0]}</b></span></span></button>`).join('')}</div><p class="como">${MINIS.memoria.como}</p>`;
    $('#ui').append(el); UI.open = true; const bs = [...el.querySelectorAll('.carta')]; bs.forEach((b, i) => desenhaLugar(b.querySelector('canvas'), cartas[i]));
    let vez = 0, cur = 0, ab = [], trava = true, pares = [0, 0], erros = 0, seguidos = 0, achou = 0, raf, vivo = true; const J = () => quem[vez], vistos = {};
    const mostra = () => { bs.forEach((b, i) => b.classList.toggle('cur', i === cur)); el.dataset.j = J(); el.querySelector('.vez').innerHTML = quem.length > 1 ? `Vez de <b>${NOMES[J()]}</b>` : `<b>${NOMES[J()]}</b>`; el.querySelector('.placar').textContent = modo === 'comp' ? quem.map(i => `${NOMES[i]} ${pares[i]}`).join('  ') : `${achou} de ${np} pares`; };
    const vira = i => {
      if (trava || ab.includes(i) || bs[i].classList.contains('par')) return; cur = i; bs[i].classList.add('ab'); bs[i].classList.remove('dica'); ab.push(i); Snd.fx('click'); mostra(); if (ab.length < 2) { const par = cartas.findIndex((c, n) => c === cartas[i] && n !== i); if (dif[J()] === 0 && (seguidos >= 1 || vistos[par])) bs[par].classList.add('dica'); vistos[i] = true; return; }
      trava = true; const [a, b] = ab; bs.forEach(x => x.classList.remove('dica')); if (cartas[a] === cartas[b]) { setTimeout(() => { if (!vivo) return; bs[a].classList.add('par'); bs[b].classList.add('par'); pares[J()]++; achou++; seguidos = 0; ab = []; trava = false; Snd.fx('gold'); Voz.say(LUGARES[cartas[a]][0]); if (modo === 'coop') vez = (vez + 1) % quem.length; mostra(); if (achou === np) { trava = true; setTimeout(() => { vivo = false; cancelAnimationFrame(raf); el.remove(); UI.open = false; Inp.tap = null; fim({ pares, erros, np }); }, 1500); } }, 450); } else { erros++; seguidos++; vistos[a] = vistos[b] = true; setTimeout(() => { if (!vivo) return; bs[a].classList.remove('ab'); bs[b].classList.remove('ab'); ab = []; trava = false; vez = (vez + 1) % quem.length; Snd.fx('no'); mostra(); }, 1050 + (2 - nv) * 250); }
    };
    bs.forEach((b, i) => b.addEventListener('click', () => vira(i)));
    bs.forEach(b => b.classList.add('ab')); Voz.say(MINIS.memoria.como, { leg: false }); setTimeout(() => { if (!vivo) return; bs.forEach(b => b.classList.remove('ab')); trava = false; mostra(); }, [3600, 2400, 1500][nv]); mostra();
    const laco = () => { if (!vivo) return; raf = requestAnimationFrame(laco); if (ctx.pausado()) return; const i = J(); let x = cur % cols, y = Math.floor(cur / cols); const o = cur; if (Inp.hit(i, 'l')) x = (x + cols - 1) % cols; if (Inp.hit(i, 'r')) x = (x + 1) % cols; if (Inp.hit(i, 'u')) y = (y + lin - 1) % lin; if (Inp.hit(i, 'd')) y = (y + 1) % lin; cur = y * cols + x; if (cur !== o) { Snd.fx('click'); mostra(); } if (Inp.hit(i, 'a')) vira(cur); }; laco();
    ctx.saiMem = () => { vivo = false; cancelAnimationFrame(raf); el.remove(); UI.open = false; };
  });
}
