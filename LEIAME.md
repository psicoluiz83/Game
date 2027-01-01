# Guardiões de Laguna

Aventura 3D com câmera lateral para um ou dois jogadores. Esta versão traz a Fase 1, Centro Histórico, com o minijogo Memória de Anita.

## Como executar

**Jeito mais rápido:** abra `dist/guardioes-de-laguna.html` com dois cliques no Chrome ou no Edge. Não precisa de internet nem de instalação.

**Como app instalável (precisa do Node.js 22 ou mais novo):**

```bash
npm install
npm start
```

O terminal mostra o endereço do computador e o endereço para abrir no celular pelo mesmo Wi-Fi. O Android só oferece instalar o app e jogar sem internet quando a página está em HTTPS.

## Controles

| | Andar | Pular | Ação na memória |
|---|---|---|---|
| Bernardo | A e D | W ou espaço | Espaço |
| Joaquim | setas | seta para cima ou Enter | Enter |
| Controle | direcional | A, B, X ou Y | A |

Start, Esc ou P pausam. Com dois controles, o primeiro é do Bernardo e o segundo do Joaquim. Os botões de toque somem quando há controle conectado.

## Testes

`npm test` roda um robô pela fase inteira em cada modo e dificuldade e confere menus, toque, controle, minijogo e progresso salvo. Precisa do Playwright.

## Narração

As falas são gravações feitas com o Kokoro (voz Dora, português do Brasil, velocidade 1,25x) e ficam em `js/falas.js`. Para mudar textos, voz ou velocidade, rode `tools/narra.py` e depois `npm run build`. As instruções estão no começo do arquivo.

## Organização

- `js/`: conteúdo, save, som, controles e arte 2D
- `src/engine/`: renderização, qualidade, materiais, céu, água, partículas e câmera
- `src/world/`: peças repetidas, pontos turísticos, itens e montagem da fase
- `src/game/`: heróis, física, regras e memória
- `src/ui/`: menus, placar e toque
- `tools/`: build, servidor, ícones e testes
