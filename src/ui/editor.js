/* Tela "Quem vai jogar?": cada criança monta o próprio personagem, que muda na hora em 3D.
   Tudo fica salvo só no aparelho. */
const SUG = ['Ana', 'Davi', 'Bia', 'Léo', 'Cora', 'Caio', 'Iara', 'Noah', 'Flora', 'Ravi', 'Maya', 'Gael', 'Nina', 'Tom', 'Luz', 'Sol'];
const ABAS = [['quem', 'Nome'], ['rosto', 'Rosto'], ['roupa', 'Roupa'], ['mais', 'Mais']];
const esc = t => t.replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
export class Editor {
  constructor(ui) { this.ui = ui; this.i = 0; this.aba = 'quem'; }
  abre(i = this.i) { this.i = i; this.ui.app.palco(i); this.desenha(); }
  cores(k, l, nome) { const v = perfil(this.i)[k]; return `<fieldset><legend>${nome}</legend><div class="amostras">${l.map((c, n) => `<button data-v="ed" data-a="${k}:${n}" style="--c:${Array.isArray(c) ? c[0] : c}" aria-label="${nome} ${n + 1}" aria-pressed="${v === n}"></button>`).join('')}</div></fieldset>`; }
  tipos(k, l, nome) { const v = perfil(this.i)[k]; return `<fieldset><legend>${nome}</legend><div class="tipos">${l.map(([c, n]) => `<button data-v="ed" data-a="${k}:${c}" aria-pressed="${v === c}">${n}</button>`).join('')}</div></fieldset>`; }
  desenha(foco) {
    const i = this.i, p = perfil(i), C = {
      quem: () => `<fieldset><legend><label for="e-nome">Nome</label></legend><div class="nome"><input type="text" id="e-nome" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${esc(p.nome)}"><button data-v="sugere">Outro nome</button></div></fieldset>${this.tipos('g', [['menina', 'Menina'], ['menino', 'Menino']], 'Personagem')}<fieldset><legend>Idade</legend><div class="idade"><button data-v="idade" data-a="-1" aria-label="Menos um ano" ${p.idade <= 3 ? 'disabled' : ''}>−</button><b aria-live="polite">${p.idade} anos</b><button data-v="idade" data-a="1" aria-label="Mais um ano" ${p.idade >= 14 ? 'disabled' : ''}>+</button></div></fieldset>`,
      rosto: () => this.cores('pele', PELES, 'Pele') + this.tipos('cabelo', CABELOS, 'Cabelo') + this.cores('corCab', CABCOR, 'Cor do cabelo') + this.cores('olho', OLHOS, 'Olhos'),
      roupa: () => this.cores('camisa', PANOS, 'Camiseta') + this.tipos('estampa', ESTAMPAS, 'Desenho') + this.tipos('baixo', BAIXO, 'Parte de baixo') + this.cores('corB', PANOS, 'Cor de baixo') + this.cores('tenis', PANOS, 'Tênis'),
      mais: () => `<fieldset><legend>Do meu jeito</legend><div class="tipos um">${EXTRAS.map(([k, n]) => `<button data-v="ed" data-a="${k}:!" aria-pressed="${p[k]}">${n}</button>`).join('')}</div></fieldset><p class="nota">Todo mundo corre, pula e salva a lagoa do mesmo jeito.</p>`
    };
    const y = this.ui.el.querySelector('.corpo'), rol = y ? y.scrollTop : 0;
    this.ui.qual = 'editor'; this.ui.tela(`<div class="painel j${i}"><header><div class="vagas" role="group" aria-label="Jogador">${(this.ui.cfg.modo === 'solo' ? [i] : [0, 1]).map(n => `<button class="v${n}" data-v="vaga" data-a="${n}" aria-pressed="${n === i}">${esc(perfil(n).nome)}</button>`).join('')}</div></header><div class="abas" role="group" aria-label="O que mudar">${ABAS.map(([k, n]) => `<button data-v="aba" data-a="${k}" aria-pressed="${k === this.aba}">${n}</button>`).join('')}</div><div class="corpo">${C[this.aba]()}</div><footer><button data-v="sorteia">Surpresa</button><button class="ir" data-v="edpronto" data-foco>${i === 0 && !Save.d.pronto && this.ui.cfg.modo !== 'solo' ? 'Próxima criança' : 'Pronto'}</button></footer></div>`, 'editor');
    if (foco) { const c = this.ui.el.querySelector('.corpo'); c.scrollTop = rol; const f = this.ui.el.querySelector(foco); if (f) f.focus({ preventScroll: true }); }
  }
  grava(m) { const l = Save.d.perfis || (Save.d.perfis = [{}, {}]); l[this.i] = { ...perfil(this.i), ...m }; Save.put(); leNomes(); }
  veste() { this.ui.app.vestir(this.i); const j = this.ui.app.fase.js[this.i]; j.alt = alturaDe(perfil(this.i).idade); j.feliz = .7; }
  nome(t) { this.grava({ nome: limpaNome(t).trim() }); const b = this.ui.el.querySelector(`.vagas .v${this.i}`); if (b) b.textContent = perfil(this.i).nome; }
  muda(a) {
    const [k, v] = a.split(':'), p = perfil(this.i), m = {}; m[k] = v === '!' ? !p[k] : /^\d+$/.test(v) ? +v : v;
    if (k === 'g' && v !== p.g) { const nn = [['Téo', 'Davi'], ['Nina', 'Lara']], era = nn.flat(); m.cabelo = v === 'menina' ? ['rabo', 'cachos'][this.i] : ['topete', 'crespo'][this.i]; m.baixo = v === 'menina' ? 'saia' : 'bermuda'; if (era.includes(p.nome)) m.nome = nn[v === 'menina' ? 1 : 0][this.i]; }
    this.grava(m); this.veste(); this.desenha(`[data-a="${a}"]`);
  }
  idade(d) { const p = perfil(this.i), n = clamp(p.idade + d, 3, 14); this.grava({ idade: n }); if ((n <= 5) !== (p.idade <= 5)) Save.d.diff[this.i] = n <= 5 ? 0 : 1; Save.put(); this.veste(); Snd.fx('jump', { tom: 1.5 - n * .05 }); this.desenha(`[data-v=idade][data-a="${d}"]:not(:disabled)`); }
  sugere() { const o = perfil(1 - this.i).nome, p = perfil(this.i).nome, l = SUG.filter(x => x !== o && x !== p); this.grava({ nome: l[Math.random() * l.length | 0] }); this.desenha('[data-v=sugere]'); }
  sorteia() { const s = l => l[Math.random() * l.length | 0], n = l => Math.random() * l.length | 0; this.grava({ pele: n(PELES), cabelo: s(CABELOS)[0], corCab: n(CABCOR), olho: n(OLHOS), camisa: n(PANOS), estampa: s(ESTAMPAS)[0], baixo: s(BAIXO)[0], corB: n(PANOS), tenis: n(PANOS) }); this.veste(); Snd.fx('power'); this.desenha('[data-v=sorteia]'); }
  pronto() { if (this.i === 0 && !Save.d.pronto && this.ui.cfg.modo !== 'solo') { this.aba = 'quem'; this.abre(1); return; } Save.d.pronto = true; Save.put(); this.ui.app.palco(); this.i = 0; this.ui.preparar(); }
}
