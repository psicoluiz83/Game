'use strict';
/* Base do jogo: progresso salvo, som, voz e controles. */
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------- progresso ---------- */
const Save = {
  key: 'guardioes-laguna-v1',
  base: () => ({ stars: {}, stickers: [], shells: 0, hats: ['nenhum'], hat: ['nenhum', 'nenhum'], diff: [1, 1],
    opt: { music: .5, sfx: .8, voice: true, voz: 'brian', limit: 0, free: false, saber: true, cap: true, contraste: false, calmo: matchMedia('(prefers-reduced-motion:reduce)').matches, vibra: true }, intro: false, end: false, wins: [0, 0], coop: 0, best: {}, perfis: null, pronto: false, vezes: {}, saber: {} }),
  d: null,
  load() {
    this.d = this.base();
    try { const o = JSON.parse(localStorage.getItem(this.key)); if (o) this.d = { ...this.d, ...o, opt: { ...this.d.opt, ...o.opt } }; } catch (e) { /* sem armazenamento */ }
  },
  put() { try { localStorage.setItem(this.key, JSON.stringify(this.d)); } catch (e) { /* idem */ } },
  reset() { const { opt, perfis, pronto } = this.d; this.d = Object.assign(this.base(), { opt, perfis, pronto }); this.put(); },
  sticker(id) { if (this.d.stickers.includes(id)) return false; this.d.stickers.push(id); this.put(); return true; }
};
Save.load();

/* ---------- música e efeitos: tudo sintetizado ---------- */
const Snd = {
  ac: null, tune: null, step: 0, next: 0, alegria: 1, // alegria: 0 com névoa, 1 com tudo limpo; abre o filtro e soma instrumentos
  wake() {
    if (!this.ac) {
      try { this.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
      this.m = this.ac.createGain(); this.filtro = this.ac.createBiquadFilter(); this.filtro.type = 'lowpass'; this.filtro.frequency.value = 9000; this.m.connect(this.filtro); this.filtro.connect(this.ac.destination);
      this.f = this.ac.createGain(); this.f.connect(this.ac.destination); this.vol();
      setInterval(() => this.seq(), 60);
    }
    if (this.ac.state === 'suspended') this.ac.resume().catch(() => {});
  },
  vol() { if (!this.ac) return; this.m.gain.cancelScheduledValues(0); this.m.gain.value = Save.d.opt.music * .22; this.f.gain.value = Save.d.opt.sfx * .4; },
  note(f, t, d, type, v, out, slide) {
    const o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .02);
  },
  hiss(t, d, v, out) {
    if (!this.nb) { this.nb = this.ac.createBuffer(1, 22050, 22050); const a = this.nb.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
    const s = this.ac.createBufferSource(), g = this.ac.createGain(); s.buffer = this.nb;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(g); g.connect(out); s.start(t); s.stop(t + d);
  },
  clima(v) { this.alegria = v; if (this.ac) this.filtro.frequency.setTargetAtTime(700 * 16 ** v, this.ac.currentTime, .8); },
  /* op: {tom, v, mat, semi}. Cada toque varia um pouco de altura para não soar repetido. */
  fx(n, op = {}) {
    if (!this.ac || this.ac.state !== 'running') return;
    const t = this.ac.currentTime, o = this.f, k = op.semi !== undefined ? 2 ** (op.semi / 12) : (op.tom || 1) * (.96 + Math.random() * .08), N = (f, a, d, y, v, g, s) => this.note(f * k, a, d, y, v, g, s && s * k);
    ({
      jump: () => N(300, t, .18, 'sine', .5, o, 620),
      shell: () => { N(980, t, .09, 'triangle', .4, o); N(1470, t + .06, .14, 'triangle', .4, o); },
      trash: () => { N(420, t, .08, 'square', .14, o); N(640, t + .06, .1, 'square', .14, o); },
      gold: () => [523, 659, 784, 1047].forEach((f, i) => N(f, t + i * .07, .22, 'triangle', .45, o)),
      hit: () => N(260, t, .25, 'sawtooth', .2, o, 110),
      stomp: () => N(180, t, .14, 'square', .25, o, 420),
      spring: () => N(220, t, .35, 'sine', .6, o, 980),
      splash: () => this.hiss(t, .4, .35, o),
      pop: () => N(700, t, .08, 'sine', .6, o, 1300),
      click: () => N(560, t, .07, 'triangle', .35, o),
      papel: () => { this.hiss(t, .16, .1, o); this.hiss(t + .07, .22, .06, o); },
      madeira: () => { N(210, t, .07, 'triangle', .5, o, 120); N(520, t, .03, 'sine', .25, o, 300); this.hiss(t, .025, .07, o); },
      freia: () => this.hiss(t, .14, .06, o),
      giro: () => { N(260, t, .32, 'sine', .28, o, 900); this.hiss(t, .3, .13, o); },
      toca: () => { this.hiss(t, .05, .5, o); N(900, t, .05, 'square', .12, o, 400);[659, 880, 1319].forEach((f, i) => N(f, t + .05 + i * .06, .2, 'triangle', .35, o)); },
      luz: () => { N(660, t, .3, 'sine', .35, o); N(990, t + .05, .45, 'sine', .25, o); },
      estrela: () => { N(1047, t, .12, 'triangle', .35, o); N(1568, t + .05, .22, 'triangle', .3, o); N(2093, t + .1, .3, 'sine', .18, o); },
      onda: () => [392, 494, 587, 784, 988, 1175].forEach((f, i) => { N(f, t + i * .09, .9, 'sine', .28, o); N(f * 2, t + i * .09 + .04, .6, 'triangle', .08, o); }),
      no: () => N(240, t, .2, 'triangle', .35, o, 190),
      power: () => [392, 523, 659, 880, 1175].forEach((f, i) => N(f, t + i * .05, .2, 'square', .13, o)),
      win: () => [523, 523, 523, 698, 880, 784, 1047].forEach((f, i) => N(f, t + [0, .12, .24, .36, .54, .7, .86][i], .3, 'triangle', .5, o)),
      passo: () => { const m = op.mat === 'madeira'; N(m ? 170 : 110, t, m ? .07 : .05, 'triangle', .16, o, m ? 90 : 70); this.hiss(t, .035, m ? .03 : .07, o); },
      pouso: () => { N(120, t, .12, 'sine', .25 + (op.v || 0) * .4, o, 55); this.hiss(t, .09, .06 + (op.v || 0) * .15, o); },
      boto: () => { N(1500, t, .12, 'sine', .3, o, 2600); N(2400, t + .13, .16, 'sine', .3, o, 1400); }
    }[n] || (() => {}))();
  },
  /* ambiente: marulho da lagoa com vento leve e, de vez em quando, um passarinho */
  ambiente() {
    if (!this.ac || this.amb) return; this.hiss(this.ac.currentTime, .01, .0001, this.f); const s = this.ac.createBufferSource(), q = this.ac.createBiquadFilter(), g = this.ac.createGain(), l = this.ac.createOscillator(), lg = this.ac.createGain();
    s.buffer = this.nb; s.loop = true; s.playbackRate.value = .6; q.type = 'lowpass'; q.frequency.value = 420; g.gain.value = .09; l.frequency.value = .13; lg.gain.value = .05; l.connect(lg); lg.connect(g.gain); s.connect(q); q.connect(g); g.connect(this.f); s.start(); l.start(); this.amb = s;
    setInterval(() => { if (this.ac.state === 'running' && Math.random() < .35) { const t = this.ac.currentTime, f = 2400 + Math.random() * 900; for (let i = 0; i < 3; i++) this.note(f, t + i * .12, .09, 'sine', .04, this.f, f * 1.25); } }, 4200);
  },
  play(id) { if (this.tune !== id) { this.tune = id; this.step = 0; } },
  seq() {
    if (!this.tune || this.ac.state !== 'running' || Save.d.opt.music <= 0) { this.next = 0; return; }
    const T = TUNES[this.tune], sp = 60 / T.bpm / 2, now = this.ac.currentTime;
    if (this.next < now) this.next = now + .05;
    while (this.next < now + .2) {
      const i = this.step, bar = Math.floor(i / 8) % T.ch.length, b = i % 8, root = T.ch[bar], t = this.next;
      const hz = n => 220 * 2 ** (n / 12);
      const al = this.alegria, ma = T.min.includes(bar) ? 3 : 4, n = T.mel[i % T.mel.length]; // camadas entram conforme a névoa recua
      if (b === 0 || b === 4) this.note(hz(root - 12 + (b ? 7 : 0)), t, sp * 1.8, 'triangle', .7, this.m);
      if (n !== null) this.note(hz(n + 12), t, sp * 1.5, al < .25 ? 'sine' : T.wave, .2 + al * .1, this.m);
      if (al < .25 && b === 0) [0, 7].forEach(k => this.note(hz(root + k), t, sp * 7, 'sine', .14, this.m));
      if (al >= .2 && b % 2) [0, ma, 7].forEach(k => this.note(hz(root + k), t, sp * .7, 'sine', .22, this.m));
      if (al >= .4 && (b === 2 || b === 6 || (b === 7 && bar % 2))) this.hiss(t, .05, .12, this.m);
      if (al >= .6) { this.note(hz(root + 24 + [0, ma, 7, 12, 7, ma, 7, 12][b]), t, sp * .5, 'triangle', .1, this.m); if (b % 2) this.hiss(t, .025, .05, this.m); } // cavaquinho e chocalho
      if (al >= .85 && n !== null && i % 2 === 0) this.note(hz(n + 24), t, sp * 2.4, 'sine', .12, this.m); // sininhos
      this.step++; this.next += sp;
    }
  }
};
const _ = null;
var UI = { open: true }; // trocado pela interface em src/ui/ui.js
const TUNES = {
  menu: { bpm: 96, wave: 'triangle', ch: [0, 5, 7, 0], min: [], mel: [4, _, 7, _, 9, 7, 4, _, 5, _, 9, _, 12, _, 9, _, 11, _, 7, _, 2, 4, 5, _, 4, _, 0, _, _, _, _, _] },
  centro: { bpm: 126, wave: 'square', ch: [0, 0, 7, 7, 5, 0, 7, 0], min: [], mel: [0, 4, 7, 4, 7, _, 7, _, 9, 7, 4, 0, 4, _, _, _, 2, 5, 7, 5, 7, _, 11, _, 7, 5, 2, _, 7, _, _, _, 9, _, 9, 12, 9, _, 5, _, 7, _, 7, 9, 7, _, 4, _, 5, 4, 2, 4, 5, _, 2, _, 0, _, 4, _, 0, _, _, _] },
  praia: { bpm: 112, wave: 'triangle', ch: [3, 8, 10, 3], min: [], mel: [7, _, 10, 12, _, 10, 7, _, 8, _, 12, _, 15, 12, 8, _, 10, _, 14, _, 12, 10, 5, _, 7, 5, 3, _, _, 7, 3, _] },
  morro: { bpm: 118, wave: 'triangle', ch: [-2, 5, 3, 5], min: [], mel: [2, _, 5, _, 10, _, 9, 7, 5, _, 9, _, 12, _, _, _, 10, 7, 3, 7, 10, _, 7, _, 9, _, 7, _, 5, _, _, _] },
  lagoa: { bpm: 104, wave: 'sine', ch: [0, 9, 5, 7], min: [1], mel: [4, _, _, 7, 12, _, 11, _, 9, _, _, 12, 16, _, 12, _, 9, _, 5, _, 9, _, 12, _, 11, _, 7, _, 2, _, _, _] },
  farol: { bpm: 132, wave: 'square', ch: [-3, 5, 0, 7], min: [0], mel: [9, _, 12, 9, 4, _, 9, _, 5, _, 9, 12, 9, _, _, _, 7, 4, 7, 12, 16, _, 12, _, 14, _, 11, _, 7, _, 11, _] }
};

/* ---------- narração: gravações em js/voz-<nome>.js, uma por frase; cada voz só é carregada quando escolhida ----------
   Um texto é dividido em frases, que tocam em sequência. Frase sem gravação cai na voz do aparelho. */
const Leg = { // legenda: acompanha cada frase falada e continua valendo com a narração desligada
  ts: [], el: null,
  mostra(fs, ds) { this.some(); if (!Save.d.opt.cap) return; this.el = this.el || $('#legenda'); if (!this.el) return; let t = 0; fs.forEach((f, i) => { this.ts.push(setTimeout(() => { this.el.textContent = f + (/[!?]$/.test(f) ? '' : '.'); this.el.className = 'on'; }, t * 1000)); t += ds[i]; }); this.ts.push(setTimeout(() => this.some(), t * 1000 + 500)); },
  some() { this.ts.forEach(clearTimeout); this.ts = []; if (this.el) this.el.className = ''; }
};
const Voz = {
  vez: 0, tocando: false, prontas: {}, fontes: [], faltou: [], pede: {},
  /* traz o arquivo da voz escolhida; no arquivo único todas já estão na página */
  carrega(n = Save.d.opt.voz) {
    const V = window.VOZES || (window.VOZES = {}); if (V[n]) return Promise.resolve(V[n]);
    return this.pede[n] || (this.pede[n] = new Promise(r => { const s = document.createElement('script'); s.src = `js/voz-${n}.js`; s.onload = () => r(V[n]); s.onerror = () => { delete this.pede[n]; s.remove(); r(null); }; document.head.append(s); }));
  },
  frases(t) { return (t.match(/[^.!?]+[.!?]*/g) || []).map(x => x.trim().replace(/\.+$/, '')).filter(Boolean); },
  /* leg: falso quando o texto já está escrito na tela. fim: chamado quando a fala termina */
  async say(txt, { leg = true, fim } = {}) {
    this.stop(); const vez = this.vez, fs = this.frases(txt), ler = fs.map(f => 1 + f.length * .06), acaba = s => { this.tf = setTimeout(() => { if (vez === this.vez && fim) fim(); }, s * 1000); };
    const mudo = () => { if (leg) Leg.mostra(fs, ler); acaba(ler.reduce((a, b) => a + b, 0)); };
    if (!Save.d.opt.voice) return mudo(); Snd.wake(); const n = Save.d.opt.voz, F = await this.carrega(n); if (vez !== this.vez) return; const falta = fs.filter(f => !F || !F[f]);
    if (falta.length || !Snd.ac) { this.faltou.push(...falta); this.reserva(txt); return mudo(); }
    this.tocando = true; const ac = Snd.ac;
    try {
      const sons = await Promise.all(fs.map(f => this.prontas[n + f] || (this.prontas[n + f] = ac.decodeAudioData(Uint8Array.from(atob(F[f]), c => c.charCodeAt(0)).buffer)))); if (vez !== this.vez) return;
      if (!this.saida) { this.saida = ac.createGain(); this.saida.gain.value = .95; this.saida.connect(ac.destination); }
      let t = ac.currentTime + .03; this.musica(.35); if (leg) Leg.mostra(fs, sons.map(b => b.duration + .12));
      this.fontes = sons.map(b => { const s = ac.createBufferSource(); s.buffer = b; s.connect(this.saida); s.start(t); t += b.duration + .12; return s; });
      this.fontes[this.fontes.length - 1].onended = () => { if (vez === this.vez) { this.tocando = false; this.musica(1); } }; acaba(t - ac.currentTime);
    } catch (e) { if (vez === this.vez) { this.tocando = false; this.reserva(txt); mudo(); } }
  },
  musica(v) { if (!Snd.ac) return; const g = Snd.m.gain, t = Snd.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(Save.d.opt.music * .22 * v, t, .12); }, // abaixa a música enquanto fala
  reserva(txt) {
    if (!window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(txt), v = speechSynthesis.getVoices().filter(v => /^pt/i.test(v.lang)).sort((a, b) => /BR/i.test(b.lang) - /BR/i.test(a.lang))[0]; u.lang = 'pt-BR'; u.rate = 1.25; if (v) u.voice = v; speechSynthesis.speak(u);
    } catch (e) { /* aparelho sem voz */ }
  },
  stop() { this.vez++; clearTimeout(this.tf); Leg.some(); if (this.tocando) this.musica(1); this.tocando = false; this.fontes.forEach(s => { try { s.stop(); } catch (e) { /* já parou */ } }); this.fontes = []; try { speechSynthesis.cancel(); } catch (e) { /* idem */ } }
};

if (Save.d.opt.voice) Voz.carrega();

/* ---------- vibração curta no celular e no controle ---------- */
const Tato = { bate(ms = 18, f = .4, i = 0) { if (!Save.d.opt.vibra || Save.d.opt.calmo) return; try { if (Inp.pads) { const p = [...navigator.getGamepads()].filter(Boolean)[i] || [...navigator.getGamepads()].filter(Boolean)[0]; if (p && p.vibrationActuator) p.vibrationActuator.playEffect('dual-rumble', { duration: ms * 4, strongMagnitude: f, weakMagnitude: f }).catch(() => {}); } else if (UI.app && UI.app.toque.usa && navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* aparelho sem vibração */ } } };

/* ---------- controles: teclado, toque e controle de videogame ----------
   l/r/u/d = direções, a = pular, b = rodopio (ação). Jogador 0 e jogador 1. */
const Inp = {
  keys: {}, touch: [{}, {}], pad: [{}, {}], now: [{}, {}], was: [{}, {}], pause: false, tap: null, pads: 0, solo: -1,
  map: [{ l: ['KeyA'], r: ['KeyD'], u: ['KeyW'], d: ['KeyS'], a: ['Space'], b: ['KeyF', 'KeyE'] },
    { l: ['ArrowLeft'], r: ['ArrowRight'], u: ['ArrowUp'], d: ['ArrowDown'], a: ['Enter', 'NumpadEnter'], b: ['ShiftRight', 'Numpad0', 'Slash', 'KeyL'] }],
  read() {
    const ps = [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter(Boolean); this.pads = ps.length;
    this.pad = [{}, {}]; let start = false;
    ps.slice(0, 2).forEach((p, i) => {
      const b = n => !!(p.buttons[n] && p.buttons[n].pressed), x = p.axes[0] || 0, y = p.axes[1] || 0;
      this.pad[i] = { l: b(14) || x < -.45, r: b(15) || x > .45, u: b(12) || y < -.6, d: b(13) || y > .6, a: b(0) || b(3), b: b(1) || b(2) || b(5) };
      start = start || b(9);
    });
    this.start = start && !this.sWas; this.sWas = start;
    for (let i = 0; i < 2; i++) {
      this.was[i] = this.now[i]; const o = {};
      for (const k of 'lrudab') {
        const on = j => this.map[j][k].some(c => this.keys[c]) || !!this.touch[j][k] || !!this.pad[j][k];
        o[k] = this.solo < 0 ? on(i) : i === this.solo && (on(0) || on(1));
      }
      this.now[i] = o;
    }
  },
  hit(i, k) { return !!this.now[i][k] && !this.was[i][k]; },
  act(i) { return this.hit(i, 'a') || this.hit(i, 'u'); },
  clear() { this.keys = {}; this.touch = [{}, {}]; }
};
addEventListener('keydown', e => {
  if (e.target.matches && e.target.matches('input,select')) return;
  if (/^(Arrow|Space)/.test(e.code) && !UI.open) e.preventDefault();
  if (!e.repeat) { Inp.keys[e.code] = true; if (e.code === 'Escape' || e.code === 'KeyP') Inp.pause = true; }
  Snd.wake();
});
addEventListener('keyup', e => { Inp.keys[e.code] = false; });
addEventListener('blur', () => Inp.clear());
addEventListener('pointerdown', () => Snd.wake());
