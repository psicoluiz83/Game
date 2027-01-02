# Guardiões de Laguna

Aventura 3D com câmera lateral para um ou dois jogadores. São cinco fases (Centro Histórico, Morro da Glória, Praias do Mar Grosso e do Gi, Lagoa com a Ponte e os Molhes, Farol de Santa Marta), sete brincadeiras e perguntas sobre a cidade.

Cada criança monta o próprio personagem: nome, menina ou menino, idade (muda o tamanho), pele, cabelo, roupa, óculos, aparelho auditivo, cadeira de rodas e cordão de girassol. Tudo fica salvo só no aparelho; o jogo não envia dados.

## Como executar

**Jeito mais rápido:** abra `dist/guardioes-de-laguna.html` com dois cliques no Chrome ou no Edge. Não precisa de internet nem de instalação.

**Como app instalável (precisa do Node.js 22 ou mais novo):**

```bash
npm install
npm start
```

O terminal mostra o endereço do computador e o endereço para abrir no celular pelo mesmo Wi-Fi. O Android só oferece instalar o app e jogar sem internet quando a página está em HTTPS.

## Controles

| | Andar | Pular | Ação | Deslizar |
|---|---|---|---|---|
| Jogador 1 | A e D | W ou espaço | F ou E | S |
| Jogador 2 | setas | seta para cima ou Enter | Shift direito ou L | seta para baixo |
| Controle | direcional | A ou Y | B, X ou RB | para baixo |

No ar, segurar o pulo abre a pandorga e para baixo faz o pisão. A ação rodopia, espanta a névoa, quebra barris, chama os botos e faz o toca aqui.

Start, Esc ou P pausam. Com dois controles, cada um é de um jogador. Os botões de toque somem quando há controle conectado.

## Uso com crianças em grupo

O guia para escolas, OSCs e serviços públicos está em `docs/guia-guardioes-de-laguna.docx`. Há um resumo no jogo, em Para quem educa.

## Testes

`npm test` roda um robô pelas cinco fases em cada modo e dificuldade e confere editor, mapa, toque, controle, brincadeiras, perguntas, narração e progresso salvo. `npm test -- ui`, `npm test -- minis` e `npm test -- fase farol` rodam só uma parte. Precisa do Playwright.

## Narração

As falas são gravações, uma por frase, em três vozes: Brian (padrão, masculina), Thalita e Dora (femininas). A troca é feita em Opções, Narração, e cada voz só é baixada quando escolhida. Os arquivos são `js/voz-brian.js`, `js/voz-thalita.js` e `js/voz-dora.js`. Para mudar textos, rode `tools/narra.py` para cada voz e depois `npm run build`. As instruções estão no começo do arquivo.

Brian e Thalita são vozes neurais da Microsoft, gravadas pelo serviço de leitura em voz alta do Edge. Antes de distribuir o jogo de forma institucional, confira a licença ou regrave as mesmas vozes com uma conta do Azure Speech. Dora é do Kokoro, com licença Apache 2.0.

## Se o app não abrir

A tela de abertura tenta ligar o vídeo várias vezes. Se não der, ou se demorar mais de 25 segundos, mostra o motivo e dois botões: Tentar de novo, que apaga a cópia guardada e baixa outra (o progresso fica), e Abrir no modo leve. Se a última abertura morreu no meio, a próxima já entra no modo leve. `npm test -- abre` simula esses casos.

## Organização

- `js/`: conteúdo, save, som, controles e arte 2D
- `src/engine/`: renderização, qualidade, materiais, céu, água, partículas e câmera
- `src/world/`: peças repetidas, pontos turísticos, itens e montagem da fase
- `src/game/`: personagens, física, regras, brincadeiras e perguntas
- `src/ui/`: menus, editor, mapa, placar e toque
- `tools/`: build, servidor, ícones e testes
