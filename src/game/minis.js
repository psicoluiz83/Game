/* Brincadeiras das fases: voo, surfe, conchas, bateira, tarrafa, neblina e o desafio do saber.
   Desenho em 2D com a arte de js/art.js e os retratos 3D. O laço principal chama passo() e desenha().
   Ninguém perde: o tempo acaba, os pontos contam e a festa continua. */
import { memoria, desenhaLugar } from './memory.js';
const H = 540, sorte = (a, b) => a + Math.random() * (b - a);

const JOGOS = {
  voo: { tema: 'morro', dur: 34, teclas: ['a'],
    cria(S) { S.it = []; S.prox = 0; S.js.forEach((j, n) => Object.assign(j, { x: 190 + n * 110, y: 200 + n * 90, vy: 0, tonto: 0 })); },
    passo(S, dt) {
      if ((S.prox -= dt) <= 0) { S.prox = [1.5, 1.25, 1.05][S.nv]; const y0 = sorte(110, 400), f = sorte(-60, 60); for (let i = 0; i < 4; i++) S.it.push({ t: 'luz', x: S.W + 40 + i * 54, y: clamp(y0 + Math.sin(i) * f, 80, 430) }); if (Math.random() < [.25, .6, .9][S.nv]) S.it.push({ t: 'nuvem', x: S.W + 90, y: y0 > 260 ? sorte(80, 180) : sorte(330, 430) }); }
      const v = [185, 225, 275][S.nv]; for (const i of S.it) i.x -= v * dt; S.it = S.it.filter(i => i.x > -90 && !i.ok);
      for (const j of S.js) { j.tonto = Math.max(0, j.tonto - dt); const e = S.ent(j); j.vy += (e.a ? -900 : 620) * dt; if (!j.dif) { const a = S.it.find(i => i.t === 'luz' && i.x > j.x - 10); if (a && !e.a) j.vy += ((a.y - j.y) * 9 - j.vy * 2.4 - 620 * .9) * dt; } j.vy = clamp(j.vy, -330, 330); j.y += j.vy * dt; if (j.y < 70 || j.y > 445) { j.y = clamp(j.y, 70, 445); j.vy *= -.25; }
        for (const i of S.it) if (!i.ok && Math.abs(i.x - j.x) < (i.t === 'luz' ? 46 : 58) && Math.abs(i.y - j.y) < (i.t === 'luz' ? 58 : 48)) { if (i.t === 'luz') { i.ok = true; S.ponto(j, 1, i.x, i.y); } else if (!j.tonto && j.dif) { j.tonto = 1.1; j.vy = 200; Snd.fx('hit'); S.treme = .3; } } }
    },
    desenha(S, g) { Fundo.cena('morro', S.t * 130, 0, S.W, S.t); for (const i of S.it) if (i.t === 'luz') { const gr = g.createRadialGradient(i.x, i.y, 2, i.x, i.y, 30); gr.addColorStop(0, 'rgba(255,240,160,.95)'); gr.addColorStop(1, 'rgba(255,220,90,0)'); E(i.x, i.y, 30, 30, gr); estrela(i.x, i.y, 15, '#ffc21f', S.t * 2); } else { nuvem(i.x, i.y, 1, '#75679f'); nuvem(i.x + 6, i.y + 6, .7, '#8f80b8'); }
      for (const j of S.js) { g.save(); g.translate(j.x, j.y); g.rotate(clamp(j.vy / 900, -.35, .35) + (j.tonto ? Math.sin(S.t * 30) * .2 : 0)); Pg([0, -118, 96, -66, 0, -42, -96, -66], j.n ? '#1463a5' : '#ef5b3f'); Pg([0, -118, 96, -66, 0, -42], j.n ? '#33b5b0' : '#ffc533'); L([0, -118, 0, -42], '#fff', 3); L([-60, -62, -14, -22], '#fff', 2); L([60, -62, 14, -22], '#fff', 2); S.corpo(j, 0, 74, .42, j.tonto ? 'susto' : 'voa'); g.restore(); } } },
  surfe: { tema: 'margrosso', dur: 34, teclas: ['a'],
    onda: (S, x) => 372 + Math.sin(x * .009 + S.t * 1.9) * 24 + Math.sin(x * .021 - S.t) * 7,
    cria(S) { S.it = []; S.prox = .6; S.js.forEach((j, n) => Object.assign(j, { x: 210 + n * 130, y: 0, vy: 0, ar: false, tonto: 0 })); },
    passo(S, dt) {
      if ((S.prox -= dt) <= 0) { S.prox = [1.7, 1.25, .95][S.nv]; if (Math.random() < [.35, .5, .6][S.nv]) { S.it.push({ t: 'lixo', x: S.W + 60, e: Math.random() * 4 | 0 }); for (let i = 0; i < 3; i++) S.it.push({ t: 'estrela', x: S.W + 10 + i * 50, h: 110 + (i === 1 ? 45 : 0) }); } else for (let i = 0; i < 3; i++) S.it.push({ t: 'estrela', x: S.W + 40 + i * 60, h: 44 }); }
      const v = [210, 260, 320][S.nv]; for (const i of S.it) { i.x -= v * dt; i.y = this.onda(S, i.x) - (i.h || 12); } S.it = S.it.filter(i => i.x > -60 && !i.ok);
      for (const j of S.js) { const e = S.ent(j), b = this.onda(S, j.x); j.tonto = Math.max(0, j.tonto - dt); const auto = !j.dif && S.it.some(i => i.t === 'lixo' && i.x > j.x && i.x - j.x < 120); if (!j.ar && (e.ja || auto)) { j.ar = true; j.vy = -610; j.y = b; Snd.fx('jump'); } if (j.ar) { j.vy += (e.a || !j.dif ? 1250 : 1750) * dt; j.y += j.vy * dt; if (j.y >= b && j.vy > 0) { j.ar = false; Snd.fx('splash'); S.solta(j.x, b, '#fff', 8); } } else j.y = b;
        for (const i of S.it) if (!i.ok && Math.abs(i.x - j.x) < 42 && Math.abs(i.y - (j.y - 46)) < (i.t === 'lixo' ? 46 : 62)) { if (i.t === 'estrela') { i.ok = true; S.ponto(j, 1, i.x, i.y); } else if (!j.ar && !j.tonto && j.dif) { j.tonto = 1; i.ok = true; Snd.fx('hit'); S.treme = .3; } } }
    },
    desenha(S, g) { Fundo.cena('margrosso', S.t * 120, 0, S.W, S.t); g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= S.W + 20; x += 20) g.lineTo(x, this.onda(S, x) + 6); g.lineTo(S.W + 20, H); const w = g.createLinearGradient(0, 360, 0, H); w.addColorStop(0, '#2fb6c4'); w.addColorStop(1, '#14708f'); fill(w); g.beginPath(); for (let x = 0; x <= S.W + 20; x += 20) g.lineTo(x, this.onda(S, x) + 6); line('#fff', 8);
      for (const i of S.it) i.t === 'lixo' ? lixo(i.x, i.y, i.e, 1.5) : estrela(i.x, i.y, 17, '#ffc21f', S.t * 2);
      for (const j of S.js) { const a = j.ar ? clamp(j.vy / 1500, -.35, .35) : Math.cos(j.x * .009 + S.t * 1.9) * .2; g.save(); g.translate(j.x, j.y); g.rotate(a + (j.tonto ? Math.sin(S.t * 26) * .15 : 0)); E(0, 4, 74, 10, j.n ? '#1463a5' : '#ef5b3f'); E(0, 1, 70, 7, '#fff'); S.corpo(j, 0, 0, .4, j.tonto ? 'susto' : j.ar ? 'feliz' : 'normal'); g.restore(); } } },
  conchas: { tema: 'gi', dur: 34, teclas: ['l', 'r'],
    cria(S) { S.it = []; S.prox = 0; S.js.forEach((j, n) => Object.assign(j, { x: S.W * (S.js.length > 1 ? .33 + n * .34 : .5), vx: 0, tonto: 0 })); },
    passo(S, dt) {
      if ((S.prox -= dt) <= 0) { S.prox = [.95, .72, .5][S.nv]; const q = Math.random(); S.it.push({ t: q < [.0, .16, .26][S.nv] ? 'agua' : q > .93 ? 'estrela' : 'concha', x: sorte(70, S.W - 70), y: -30, g: Math.random() * 6 }); }
      const v = [135, 175, 225][S.nv]; for (const i of S.it) { i.y += v * dt; i.x += Math.sin(S.t * 2 + i.g) * 18 * dt; } S.it = S.it.filter(i => i.y < 500 && !i.ok);
      for (const j of S.js) { const e = S.ent(j), d = (e.r ? 1 : 0) - (e.l ? 1 : 0); j.tonto = Math.max(0, j.tonto - dt); j.vx += (d * 400 - j.vx) * Math.min(1, dt * 9); j.x = clamp(j.x + j.vx * dt * (j.tonto ? .35 : 1), 50, S.W - 50); for (const i of S.it) { if (!j.dif && i.t !== 'agua' && i.y > 240 && Math.abs(i.x - j.x) < 190) i.x += (j.x - i.x) * dt * 2.2; if (!i.ok && Math.abs(i.x - j.x) < 52 && Math.abs(i.y - 352) < 26) { i.ok = true; if (i.t === 'agua') { j.tonto = 1.2; Snd.fx('hit'); S.treme = .3; } else S.ponto(j, i.t === 'estrela' ? 3 : 1, i.x, i.y); } } }
    },
    desenha(S, g) { Fundo.cena('gi', 0, 0, S.W, S.t); R(0, 470, S.W, 70, '#ecc683'); R(0, 470, S.W, 8, '#f9dea4'); for (const i of S.it) i.t === 'concha' ? concha(i.x, i.y, 2, S.t) : i.t === 'estrela' ? estrela(i.x, i.y, 17, '#ffc21f', S.t * 2) : agua(g, i.x, i.y, S.t); for (const j of S.js) { S.corpo(j, j.x, 476, .44, j.tonto ? 'susto' : Math.abs(j.vx) > 60 ? 'feliz' : 'voa', j.vx * .0004, Math.abs(Math.sin(S.t * 11)) * Math.min(6, Math.abs(j.vx) * .02)); Pg([j.x - 46, 340, j.x + 46, 340, j.x + 34, 388, j.x - 34, 388], j.n ? '#1463a5' : '#ef5b3f'); R(j.x - 50, 334, 100, 10, '#fff', 5); } } },
  bateira: { tema: 'ponte', dur: 50, teclas: ['a'],
    cria(S) { S.D = 200; S.cap = { p: 0 }; S.bs = S.modo === 'comp' ? S.js.map(j => ({ js: [j], p: 0, v: 0 })) : [{ js: S.js, p: 0, v: 0 }]; },
    passo(S, dt) {
      const lid = Math.max(...S.bs.map(b => b.p)); let vs = [4, 5.4, 8][S.nv]; if (!S.nv) vs = S.cap.p > lid - 8 ? Math.max(0, S.bs[0].v * .7) : 4; S.cap.p = Math.min(S.D, S.cap.p + vs * dt);
      for (const b of S.bs) { for (const j of b.js) { const e = S.ent(j); j.rem = Math.max(0, (j.rem || 0) - dt * 4); j.cad = (j.cad || 0) - dt; if (e.ja || (!j.dif && e.a && j.cad <= 0)) { b.v += (b.js.length > 1 ? 1.7 : 2.7) * (j.dif ? 1 : 1.3); j.rem = 1; j.cad = .24; Snd.fx('splash'); } else if (!j.dif) b.v += 1.6 * dt; } b.v *= Math.exp(-1.25 * dt); b.p = Math.min(S.D, b.p + b.v * dt); }
      if (S.bs.some(b => b.p >= S.D) && !S.fimEm) { S.fimEm = S.t + .9; const v = S.bs.reduce((a, b) => b.p > a.p ? b : a); for (const b of S.bs) for (const j of b.js) S.ponto(j, (b === v ? 14 : 8) + (v.p > S.cap.p ? 6 : 0), 300, 300); S.recado = v.p > S.cap.p ? 'Passamos o Capitão Siri!' : 'Chegamos!'; Snd.fx('win'); } if (S.fimEm && S.t > S.fimEm) S.fim = true;
      if (S.t > 48) for (const b of S.bs) for (const j of b.js) if (!j.pts) S.ponto(j, 8, 300, 300);
    },
    desenha(S, g) {
      const mp = Math.max(...S.bs.map(b => b.p)), lid = Math.max(mp, Math.min(S.cap.p, mp + 6)), cam = lid * 42 - S.W * .5, X = p => p * 42 - cam; Fundo.cena('ponte', cam, 0, S.W, S.t); R(0, 330, S.W, 210, '#2b7fa8'); for (let i = 0; i < 26; i++) { const x = ((i * 137 - cam) % (S.W + 200) + S.W + 200) % (S.W + 200) - 100; R(x, 345 + (i * 53) % 190, 60, 3, 'rgba(255,255,255,.35)', 2); }
      const xf = X(S.D) + 90; R(xf, 250, 6, 260, '#fff'); for (let i = 0; i < 10; i++) R(xf + 6 + (i % 2) * 18, 250 + i * 12, 18, 12, '#22303c'); const raia = S.bs.length > 1 ? [392, 450] : [420]; const yb = y => y + Math.sin(S.t * 3 + y) * 4;
      const bc = (x, y, c) => { bateira(x, yb(y) + 20, 1.15, c); }; siri(X(S.cap.p), yb(348) - 30, 1.5, S.t); bc(X(S.cap.p), 344, '#8f6a3c');
      S.bs.forEach((b, n) => { const x = X(b.p), y = yb(raia[n]); b.js.forEach((j, k) => { const px = x + (b.js.length > 1 ? (k ? 34 : -34) : 0); S.corpo(j, px, y + 26, .34, j.rem > .3 ? 'feliz' : 'normal', j.rem * .18); const a = -.9 + j.rem * 1.5; L([px + 8, y - 40, px + 8 + Math.cos(a + 1.2) * 84, y - 40 + Math.sin(a + 1.2) * 84], '#d8b080', 7); }); bc(x, raia[n], n ? '#1463a5' : '#ef5b3f'); if (b.v > 4) for (let i = 0; i < 4; i++) E(x - 110 - i * 16, y + 14, 9, 4, 'rgba(255,255,255,.6)'); });
      R(S.W * .2, 505, S.W * .6, 12, '#0d2b4e88', 6); const P2 = p => S.W * .2 + S.W * .6 * p / S.D; siri(P2(S.cap.p), 512, .55, 0); S.bs.forEach((b, n) => { b.js.forEach((j, k) => S.rosto(j, P2(b.p) + k * 26, 506, 34)); });
    } },
  tarrafa: { tema: 'molhes', dur: 36, teclas: ['a'],
    cria(S) { S.b = { f: 0, t: sorte(1.2, 2.4), x: S.W * .5 }; S.px = []; S.js.forEach((j, n) => Object.assign(j, { x: S.js.length > 1 ? (n ? S.W - 130 : 130) : 170, net: 0, jogou: false, cans: 0 })); },
    passo(S, dt) {
      const b = S.b, jan = [2.4, 1.15, .8][S.nv]; b.t -= dt; if (!b.f) b.x = S.W * (.5 + .16 * Math.sin(S.t * .9)); if (b.t <= 0) { b.f = b.f ? 0 : 1; b.t = b.f ? jan : sorte(1.3, [2.4, 3, 3.2][S.nv]); if (b.f) { Snd.fx('boto'); Snd.fx('splash'); S.solta(b.x, 400, '#fff', 12); } S.js.forEach(j => { j.jogou = false; }); }
      for (const j of S.js) { const e = S.ent(j); j.net = Math.max(0, j.net - dt); j.cans = Math.max(0, j.cans - dt); const auto = !j.dif && b.f && b.t < .5 && !j.jogou; if ((e.ja || auto) && !j.jogou && !j.cans) { j.net = .9; Snd.fx('papel'); if (b.f) { j.jogou = true; const q = auto ? 1 : 1 + Math.round(2 * b.t / jan); S.ponto(j, q, j.x + (j.x < S.W / 2 ? 150 : -150), 380); for (let i = 0; i < q; i++) S.px.push({ j, x: j.x + (j.x < S.W / 2 ? 150 : -150), y: 400, t: i * -.1 }); } else { j.cans = 1.1; j.dica = 1.2; Snd.fx('no'); } } if (j.dica) j.dica = Math.max(0, j.dica - dt); }
      for (const p of S.px) p.t += dt; S.px = S.px.filter(p => p.t < .8);
    },
    desenha(S, g) {
      Fundo.cena('molhes', 0, 0, S.W, S.t); const w = g.createLinearGradient(0, 370, 0, H); w.addColorStop(0, '#2aa5b5'); w.addColorStop(1, '#125f7c'); R(0, 372, S.W, 168, w); for (let i = 0; i < 12; i++) R((i * 131 + Math.sin(S.t + i) * 14) % S.W, 388 + (i * 37) % 140, 54, 3, 'rgba(255,255,255,.35)', 2);
      const b = S.b; if (b.f) { const q = clamp(1 - (b.t - ([2.4, 1.15, .8][S.nv] - .8)) / .8, 0, 1); boto(b.x + q * 50, 410 - Math.sin(q * Math.PI) * 120, 1.9, -1 + q * 2); g.save(); g.translate(S.W / 2, 170); const k = 1 + Math.sin(S.t * 18) * .07; g.scale(k, k); R(-118, -40, 236, 76, '#ffc533', 38); T('Agora!', 0, 16, 50, '#0d2b4e'); g.restore(); } else { Q(`M${b.x - 16} 404q4-26 24-30q-4 16 4 30z`, '#587489'); E(b.x + 2, 406, 34, 4, 'rgba(255,255,255,.5)'); }
      for (const j of S.js) { const d = j.x < S.W / 2 ? 1 : -1; for (let i = 0; i < 4; i++) E(j.x - 60 + i * 40, 448 + (i % 2) * 8, 34, 20, ['#8f8880', '#a59d94'][i % 2]); S.corpo(j, j.x, 444, .46, j.net ? 'feliz' : 'normal', 0, 0, d); if (j.net) { const q = 1 - j.net / .9; tarrafa(j.x + d * (40 + 130 * Math.min(1, q * 2)), 300 + Math.min(1, q * 2) * 104 - Math.sin(Math.min(1, q * 2) * Math.PI) * 70, 20 + 52 * Math.min(1, q * 2), .55); } if (j.dica) { R(j.x - 92, 196, 184, 44, '#fffaf0', 22); T('Espere o boto!', j.x, 226, 24, '#0d2b4e'); } }
      for (const p of S.px) if (p.t > 0) { const q = p.t / .8; tainha(lerp(p.x, p.j.x, q), lerp(p.y, 330, q) - Math.sin(q * Math.PI) * 110, 1.5); }
    } },
  neblina: { tema: 'farol', dur: 999, teclas: ['a'],
    cria(S) { const n = [7, 9, 12][S.nv]; S.nu = [...Array(n)].map((_, i) => ({ a: .3 + (Math.PI - .6) * (i + .5) / n, r: [250, 310][i % 2] * Math.min(1, S.W / 900), vida: 1, pas: 0, era: 0 })); S.ang = .2; S.luz = 0; S.feliz = 0; },
    passo(S, dt) {
      const ant = S.ang; S.ang = Math.PI * (.5 - .46 * Math.cos(S.t * [.75, 1, 1.3][S.nv])); S.luz = Math.max(0, S.luz - dt * 3); const tol = [.16, .1, .07][S.nv] + Math.max(0, S.t - 25) * .005, acerta = (c, j) => { c.vida = 0; const [x, y] = this.pos(S, c); S.ponto(j, 2, x, y); S.solta(x, y, '#fff3a8', 16); Snd.fx('luz'); S.treme = .25; S.luz = 1; };
      for (const c of S.nu) if (c.vida && (ant - c.a) * (S.ang - c.a) < 0) { c.pas++; const j = S.js.find(j => !j.dif); if ((j && c.pas > 1) || S.t > 70) acerta(c, j || S.js[0]); }
      for (const j of S.js) if (S.ent(j).ja) { const c = S.nu.filter(c => c.vida).sort((a, b) => Math.abs(a.a - S.ang) - Math.abs(b.a - S.ang))[0]; if (c && Math.abs(c.a - S.ang) < tol) acerta(c, j); else { S.luz = .5; Snd.fx('click'); } }
      if (S.nu.every(c => !c.vida)) { if (!S.feliz) { S.recado = 'Dona Neblina sorriu!'; Snd.fx('win'); } if ((S.feliz += dt) > 2.6) S.fim = true; }
    },
    pos: (S, c) => [S.W / 2 + Math.cos(c.a) * c.r * 1.25, 345 - Math.sin(c.a) * c.r],
    desenha(S, g) {
      const resta = S.nu.filter(c => c.vida).length / S.nu.length; Fundo.cena('farol', 0, 0, S.W, S.t); g.globalAlpha = resta * .45; R(0, 0, S.W, H, '#3a3566'); g.globalAlpha = 1; const lx = S.W / 2, ly = 345; g.save(); g.globalCompositeOperation = 'lighter'; for (const o of [0, Math.PI]) { const a = S.ang + o, gr = g.createRadialGradient(lx, ly, 8, lx, ly, 620); gr.addColorStop(0, `rgba(255,226,130,${.55 + S.luz * .4})`); gr.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(lx, ly); g.arc(lx, ly, 620, -a - .09, -a + .09); g.fill(); } g.restore();
      neblina(lx, 86, .62 + resta * .25, S.t, S.feliz > 0); for (const c of S.nu) if (c.vida) { const [x, y] = this.pos(S, c), p = Math.abs(c.a - S.ang) < .12; nuvem(x, y + Math.sin(S.t * 2 + c.a * 9) * 5, .8, p ? '#c9b8ff' : '#75679f'); for (const q of [-1, 1]) E(x + q * 9, y - 8, 3.4, 4.6, '#fff'); }
      R(0, 500, S.W, 40, '#6e5b4c'); g.save(); g.translate(lx, 512); g.scale(.46, .46); farol(true); g.restore(); S.js.forEach((j, n) => S.corpo(j, lx + (S.js.length > 1 ? (n ? 190 : -190) : -190), 508, .44, S.feliz ? 'feliz' : S.luz > .6 ? 'uau' : 'normal'));
    } }
};
function agua(g, x, y, t) { Q(`M${x - 24} ${y}q0-28 24-28t24 28z`, 'rgba(225,120,200,.85)'); for (let i = -2; i < 3; i++) Q(`M${x + i * 9} ${y}q${Math.sin(t * 5 + i) * 9} 14 0 30`, null, 'rgba(235,150,215,.9)', 3); E(x - 7, y - 11, 3, 4, '#fff'); E(x + 7, y - 11, 3, 4, '#fff'); E(x - 7, y - 10, 1.6, 2, '#222'); E(x + 7, y - 10, 1.6, 2, '#222'); }

/* abre uma brincadeira. Devolve {pts:[a,b]} na ordem de quem, já em escala comum (0 a 30) */
export function brinca(ctx, id, cfg) {
  if (id === 'memoria') return memoria(ctx, cfg).then(r => ({ pts: cfg.quem.map((_, n) => r.pares[n] * 5) }));
  return new Promise(fim => {
    const J = JOGOS[id], M = MINIS[id], { modo, quem, dif } = cfg, el = document.createElement('section'); el.className = 'mini'; el.innerHTML = `<canvas></canvas><header><h2>${M.nome}</h2><div class="pla">${quem.map((i, n) => `<span class="j${i}"><canvas width="84" height="84"></canvas><b>0</b></span>`).join('')}</div><i class="tempo"><i></i></i><button class="parar" data-v="pausamini" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button></header><div class="regra"><h2>${M.nome}</h2><p>${M.como}</p></div>`;
    $('#ui').append(el); UI.open = false; const cv = el.querySelector('canvas'), g = cv.getContext('2d'), b = [...el.querySelectorAll('.pla b')], barra = el.querySelector('.tempo i'), regra = el.querySelector('.regra'); el.querySelectorAll('.pla canvas').forEach((c, n) => c.getContext('2d').drawImage(ctx.retratos.foto(quem[n], 'rosto', 'feliz'), 0, 0, 84, 84));
    const S = { W: 960, t: 0, modo, nv: Math.min(...quem.map(i => dif[i])), js: quem.map((i, n) => ({ i, n, dif: dif[i], pts: 0, seq: 0 })), treme: 0, px: [], fx: [], fase: 'regra', e: 0,
      ent: j => ({ a: !!(Inp.now[j.i].a || Inp.now[j.i].u), ja: Inp.act(j.i) || Inp.hit(j.i, 'b'), l: !!Inp.now[j.i].l, r: !!Inp.now[j.i].r }),
      ponto(j, n, x, y) { j.pts += n; j.seq = S.t - (j.ts || -9) < 1.2 ? Math.min(j.seq + 1, 8) : 0; j.ts = S.t; Snd.fx('shell', { semi: [0, 2, 4, 7, 9, 12, 14, 16, 19][j.seq] }); S.solta(x, y, '#ffe27a', 7); b[j.n].textContent = j.pts; b[j.n].parentNode.classList.remove('pop'); void b[j.n].offsetWidth; b[j.n].parentNode.classList.add('pop'); S.fx.push({ x, y, t: 0, txt: '+' + n }); },
      solta(x, y, cor, n) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = sorte(60, 240); S.fx.push({ x, y, t: 0, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, cor }); } },
      corpo(j, x, y, s, humor, rot = 0, sobe = 0, d = 1) { const f = ctx.retratos.foto(j.i, 'corpo', humor), k = s * (.8 + .2 * alturaDe(perfil(j.i).idade)); g.save(); g.translate(x, y - sobe); g.rotate(rot); g.scale(k * d, k); g.drawImage(f, -f.width / 2, -f.height + 24); g.restore(); },
      rosto(j, x, y, t) { g.drawImage(ctx.retratos.foto(j.i, 'rosto'), x - t / 2, y - t / 2, t, t); } };
    const mede = () => { const w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, 1.5); S.W = clamp(H * w / h, 760, 1250); cv.width = w * d; cv.height = h * d; S.k = Math.min(cv.width / S.W, cv.height / H); S.ox = (cv.width - S.W * S.k) / 2; S.oy = (cv.height - H * S.k) / 2; }; mede(); addEventListener('resize', mede); J.cria(S); ctx.toque.monta(quem, dif, J.teclas); let falou = false; Voz.say(M.como, { leg: false, fim: () => { falou = true; } });
    const sai = () => { removeEventListener('resize', mede); el.remove(); ctx.mini = null; ctx.saiMem = null; Inp.clear(); };
    ctx.mini = {
      id, S, passo(dt) {
        S.e += dt; if (S.fase === 'regra') { if ((falou && S.e > 2) || S.e > 9 || (S.e > 1 && quem.some(i => Inp.act(i) || Inp.hit(i, 'b')))) { S.fase = 'vai'; regra.remove(); Snd.fx('power'); } return; }
        if (S.fase === 'vai') { S.t += dt; J.passo(S, dt); if (S.t >= J.dur || S.fim) { S.fase = 'fim'; S.e = 0; Snd.fx('win'); S.recado = S.recado || 'Muito bem!'; for (let i = 0; i < 4; i++) S.solta(sorte(200, S.W - 200), sorte(120, 300), ['#ffc533', '#ef5b3f', '#33b5b0'][i % 3], 12); } } else if (S.e > 2.2) { S.fase = 'acabou'; sai(); fim({ pts: S.js.map(j => Math.min(30, Math.round(j.pts / M.alvo * (M.alvo > 1 ? 24 : 1)))) }); return; }
        S.treme = Math.max(0, S.treme - dt); for (const f of S.fx) { f.t += dt; if (f.vx !== undefined) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 420 * dt; } else f.y -= 60 * dt; } S.fx = S.fx.filter(f => f.t < .8);
      },
      desenha() {
        g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#0d2b4e'; g.fillRect(0, 0, cv.width, cv.height); const q = Save.d.opt.calmo ? 0 : S.treme * 18; g.setTransform(S.k, 0, 0, S.k, S.ox + Math.sin(S.t * 70) * q, S.oy + Math.cos(S.t * 60) * q); g.save(); g.beginPath(); g.rect(0, 0, S.W, H); g.clip(); g.lineCap = g.lineJoin = 'round'; Art.use(g); J.desenha(S, g);
        for (const f of S.fx) { g.globalAlpha = 1 - f.t / .8; f.txt ? T(f.txt, f.x, f.y - 20, 30, '#fff', 'center', '#0d2b4e') : E(f.x, f.y, 6, 6, f.cor); g.globalAlpha = 1; } if (S.fase === 'fim') { const k = Math.min(1, S.e * 4); g.save(); g.translate(S.W / 2, 250); g.scale(k, k); R(-280, -56, 560, 104, '#ffc533', 52); T(S.recado, 0, 16, 46, '#0d2b4e'); g.restore(); } g.restore(); barra.style.transform = `scaleX(${J.dur > 100 ? S.nu.filter(c => !c.vida).length / S.nu.length : clamp(1 - S.t / J.dur, 0, 1)})`;
      }
    };
    ctx.saiMem = sai;
  });
}

/* Desafio do saber: três perguntas sobre os lugares da fase, lidas em voz alta. Errar só convida a tentar de novo. */
export function saber(ctx, fase, { modo, quem, dif }) {
  return new Promise(fim => {
    const nv = Math.min(...quem.map(i => dif[i])), ps = [...PERGUNTAS[fase]].sort(() => Math.random() - .5).slice(0, 3), pts = quem.map(() => 0); let n = 0, prim = 0, vivo = true;
    const el = document.createElement('section'); el.className = 'saber'; $('#ui').append(el); UI.open = true;
    const sai = () => { vivo = false; el.remove(); ctx.saiMem = null; UI.open = false; Inp.clear(); }, acaba = () => { sai(); fim({ pts, certas: prim, total: ps.length }); }; ctx.saiMem = sai;
    const mostra = () => {
      const [per, fig, certa, err] = ps[n], ops = [certa, ...err.slice(0, nv ? 2 : 1)].sort(() => Math.random() - .5), vez = n % quem.length; let errou = false;
      el.innerHTML = `<div class="ficha"><header><h2>Desafio do saber</h2><span>${n + 1} de ${ps.length}</span><button class="parar" data-v="pausamini" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button></header><canvas width="480" height="320" data-lugar="${fig}"></canvas><div><p class="per">${modo === 'comp' ? `<b class="j${quem[vez]}">${NOMES[quem[vez]]}</b> ` : ''}${per}</p><div class="ops3">${ops.map((o, i) => `<button data-o="${i}">${o}</button>`).join('')}</div><button class="ouve">Ouvir de novo</button></div></div>`; desenhaLugar(el.querySelector('canvas'), fig); const bs = [...el.querySelectorAll('[data-o]')]; bs[0].focus();
      const le = () => { const fala = k => { if (!vivo || k > ops.length || !bs[0].isConnected) return; bs.forEach((b, i) => b.classList.toggle('lendo', i === k - 1)); Voz.say(k ? ops[k - 1] : per, { leg: false, fim: () => fala(k + 1) }); if (k === ops.length) setTimeout(() => bs.forEach(b => b.classList.remove('lendo')), 1600); }; fala(0); }; le(); el.querySelector('.ouve').onclick = e => { e.stopPropagation(); le(); };
      bs.forEach((b, i) => { b.onclick = e => { e.stopPropagation(); if (el.dataset.trava) return; if (ops[i] === certa) { el.dataset.trava = 1; b.classList.add('certa'); Snd.fx('gold'); Tato.bate(20); if (!errou) prim++; (modo === 'comp' ? [vez] : quem.map((_, k) => k)).forEach(k => { pts[k] += errou ? 2 : 5; }); bs.forEach(x => x.classList.remove('lendo')); let foi = false; const segue = () => { if (foi || !vivo) return; foi = true; delete el.dataset.trava; if (++n < ps.length) mostra(); else acaba(); }; Voz.say('Isso mesmo!', { leg: false, fim: () => setTimeout(segue, 350) }); setTimeout(segue, 3500); } else if (!b.disabled) { errou = true; b.disabled = true; Snd.fx('no'); bs.forEach(x => x.classList.remove('lendo')); Voz.say('Quase! Tente de novo.', { leg: false }); (bs.find(x => !x.disabled) || b).focus(); } }; });
    }; mostra();
  });
}
