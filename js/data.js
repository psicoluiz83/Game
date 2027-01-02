'use strict';
/* Conteúdo: fases, lugares, figurinhas, chapéus e história.
   Cada fase é uma sequência de trechos:
   F plano  G buraco  u/d sobe/desce degrau  P plataformas  C siri  B gaivota  S guarda-sol (mola)
   M balsa  H obstáculo  K bandeira  D portão dos irmãos  X caixa de poder  O boto dourado alto  *id ponto turístico */
const LEVELS = [
  { id: 'centro', nome: 'Centro Histórico', curto: 'Centro', cor: '#ffc533', tema: 'centro', som: 'centro', minis: ['memoria'], mapa: [27, 45],
    frase: 'As pistas de Anita Garibaldi começam nas ruas antigas da cidade.',
    t: 'F *casario F C *museu P G *anita u F S d H *igreja K Z G P X C *casaanita G O D F *carioca u B P d A K C *mussi H G S F *docas M C X P G *marco F' },
  { id: 'morro', nome: 'Morro da Glória', curto: 'Morro', cor: '#5fb548', tema: 'morro', som: 'morro', minis: ['voo'], mapa: [49, 36],
    frase: 'Lá do alto dá para ver a cidade, a lagoa e o mar. Vamos subir!',
    t: 'F u C u P G u *ipe u B S u H u K V F Z u P C u D X u G u O u B u *mirante K V F M u H C u P G u S u B Z X C u *gloria F' },
  { id: 'praias', nome: 'Praias do Mar Grosso e do Gi', curto: 'Praias', cor: '#ff8a5c', tema: 'margrosso', som: 'praia', minis: ['surfe', 'conchas'], mapa: [71, 24],
    frase: 'As praias estão cheias de lixo trazido pelas ondas. Os guardiões limpam tudo!',
    t: 'F C S F *salvavidas G P H A K *surfista Z B X P *orla C G O *sorvete D F *milho G P C F @gi u B *coruja V F K d H *pinguim u C P d B *siri A F X S Z O u *frade F' },
  { id: 'lagoa', nome: 'Lagoa, Ponte e Molhes', curto: 'Lagoa', cor: '#8fc7e8', tema: 'ponte', som: 'lagoa', minis: ['bateira', 'tarrafa'], mapa: [34, 72],
    frase: 'Vamos atravessar a lagoa pela grande ponte e encontrar os botos pescadores.',
    t: 'F H C P G *ponte1 B V F S K X Z O C P M *garca D C *bateira B G P *ponte2 K F d d d d @molhes F C A *tarrafeiro H P B *boto A F X S C Z O *tainha B D F G P *farolete F' },
  { id: 'farol', nome: 'Farol de Santa Marta', curto: 'Farol', cor: '#ef5b3f', tema: 'farol', som: 'farol', minis: ['neblina'], mapa: [70, 86],
    frase: 'Falta pouco! Dona Neblina escondeu a luz do Farol.',
    t: 'F u C G P u B d *sambaqui S Z H C A K X V F u O d C *baleia B G D P M H C u K Z S u B u X V F C P u M O B u G H u *farol F' }
];

const LUGARES = {
  centro: ['Centro Histórico', 'Ruas de pedra, casas coloridas e muita história. Você ajudou a cuidar de tudo!'],
  casario: ['Casario colonial', 'As casas antigas do Centro são coloridas e guardam a história da cidade, fundada em 1676.'],
  museu: ['Museu Anita Garibaldi', 'Aqui foi a Casa de Câmara e Cadeia. Em 1839, a República Juliana foi proclamada neste lugar.'],
  anita: ['Anita Garibaldi', 'Anita era de Laguna. Corajosa, ela ficou conhecida como a Heroína de Dois Mundos.'],
  igreja: ['Igreja Santo Antônio dos Anjos', 'Santo Antônio dos Anjos é o padroeiro de Laguna e dá nome à lagoa.'],
  casaanita: ['Casa de Anita', 'Uma casinha muito antiga, ao lado da igreja, que conta a história de Anita.'],
  carioca: ['Fonte da Carioca', 'Antigamente, as pessoas vinham buscar água nesta fonte. Ela é do ano de 1863.'],
  mussi: ['Cine Teatro Mussi', 'Um cinema e teatro antigo, palco de muitas histórias de Laguna.'],
  docas: ['Docas e Mercado Público', 'Na beira da lagoa chegavam os barcos com peixe, camarão e mercadorias.'],
  marco: ['Marco de Tordesilhas', 'Ele lembra uma linha imaginária, de 1494, que dividia terras de Portugal e Espanha e passava por Laguna.'],
  ipe: ['Mata do morro', 'As árvores dão sombra, água limpa e casa para os passarinhos.'],
  mirante: ['Mirante', 'Daqui se vê a cidade de um lado e o mar do outro.'],
  gloria: ['Nossa Senhora da Glória', 'A estátua fica no Morro da Glória, a 126 metros de altura, olhando por toda a cidade.'],
  salvavidas: ['Posto do guarda-vidas', 'Na praia, criança entra no mar só com um adulto e perto do guarda-vidas.'],
  surfista: ['Surfe no Mar Grosso', 'O Mar Grosso é a praia mais movimentada da cidade e tem boas ondas.'],
  orla: ['Orla do Mar Grosso', 'Prédios, calçadão e areia larga para brincar e jogar bola.'],
  sorvete: ['Carrinho de picolé', 'Depois do picolé, o palito vai para a lixeira!'],
  milho: ['Milho verde', 'Milho quentinho é gostoso demais na praia.'],
  coruja: ['Coruja-buraqueira', 'Ela faz o ninho num buraco na areia. Olhe de longe, sem assustar.'],
  pinguim: ['Pinguim visitante', 'No inverno, pinguins cansados podem parar na praia. Chame um adulto e não coloque no gelo.'],
  siri: ['Siri', 'O siri anda de lado e ajuda a limpar a praia.'],
  frade: ['Pedra do Frade', 'Uma pedra enorme, em pé sobre a outra, no final da Praia do Gi. Como ela não cai?'],
  ponte1: ['Ponte Anita Garibaldi', 'Ela tem mais de 2 mil e 800 metros e foi inaugurada em 2015.'],
  ponte2: ['Cabos da ponte', 'Os cabos brancos seguram a ponte, como as cordas de um balanço gigante.'],
  garca: ['Garça-branca', 'A garça fica bem paradinha esperando o peixe passar.'],
  bateira: ['Bateira', 'O barquinho de madeira dos pescadores da lagoa.'],
  tarrafeiro: ['Pescador de tarrafa', 'A tarrafa é uma rede redonda, aberta no ar como um guarda-chuva.'],
  boto: ['Boto-pescador', 'O boto empurra os peixes e avisa o pescador a hora de jogar a tarrafa. É amizade de verdade!'],
  tainha: ['Tainha', 'No outono e no inverno, cardumes de tainha passam pelo litoral.'],
  farolete: ['Molhes da Barra', 'Paredões de pedra que protegem a entrada do canal entre a lagoa e o mar.'],
  sambaqui: ['Sambaqui', 'Um morro de conchas feito há milhares de anos pelos primeiros moradores daqui.'],
  baleia: ['Baleia-franca', 'No inverno e na primavera, as mamães baleias vêm ter seus filhotes neste mar.'],
  farol: ['Farol de Santa Marta', 'Ele brilha desde 1891. Tem 29 metros e sua luz guia os barcos na escuridão.']
};

const PISTAS = ['Comece onde nasceu a heroína.', 'Suba até onde a cidade cabe nos olhos.', 'Ouça o mar e procure a pedra que não cai.',
  'Siga os fios brancos sobre a lagoa.', 'O tesouro aparece quando a luz voltar.'];
const ORDEM = ['primeiro', 'segundo', 'terceiro', 'quarto', 'quinto'];

const MINIS = {
  memoria: { nome: 'Memória de Anita', fase: 'centro', como: 'Ache os pares iguais. Ande com as setas e vire a carta com o botão de ação, ou toque nela.', alvo: 1, un: 'pares' },
  voo: { nome: 'Voo do mirante', fase: 'morro', como: 'Segure o botão para subir e solte para descer. Pegue as luzes e fuja das nuvens escuras.', alvo: 22, un: 'luzes' },
  surfe: { nome: 'Surfe no Mar Grosso', fase: 'praias', como: 'Aperte para pular com a prancha. Pegue as estrelas e pule o lixo.', alvo: 20, un: 'estrelas' },
  conchas: { nome: 'Chuva de conchas', fase: 'praias', como: 'Ande para os lados e pegue as conchas com o balde. Cuidado com a água-viva!', alvo: 22, un: 'conchas' },
  bateira: { nome: 'Corrida de bateira', fase: 'lagoa', como: 'Aperte muitas vezes para remar. Vamos chegar antes do Capitão Siri!', alvo: 1, un: 'metros' },
  tarrafa: { nome: 'Pesca com os botos', fase: 'lagoa', como: 'Espere o boto dar o sinal com o salto. Aí jogue a tarrafa!', alvo: 14, un: 'tainhas' },
  neblina: { nome: 'A luz contra Dona Neblina', fase: 'farol', como: 'A luz do Farol está girando. Aperte quando ela apontar para uma nuvem.', alvo: 1, un: 'nuvens' }
};

const HATS = [
  ['nenhum', 'Sem chapéu', 0], ['pescador', 'Chapéu de palha', 40], ['bone', 'Boné de guardião', 60], ['pirata', 'Chapéu de pirata', 90],
  ['faroleiro', 'Quepe de faroleiro', 120], ['boto', 'Touca de boto', 160], ['carnaval', 'Cartola de carnaval', 200], ['coroa', 'Coroa de conchas', 300]
];

const DIFS = [
  { nome: 'Fraldinha', desc: 'O jogo ajuda nos pulos e ninguém se machuca', hp: 99 },
  { nome: 'Aventureiro', desc: 'Cinco corações e desafios médios', hp: 5 },
  { nome: 'Pro', desc: 'Três corações, rápido e difícil', hp: 3 }
];
const NOMES = ['Téo', 'Lara']; // nomes que aparecem na tela: trocados pelo que cada criança digita
const HISTORIA = [
  ['cena1', 'Numa noite em Laguna, a luz do Farol de Santa Marta apagou. Dona Neblina espalhou nuvens e lixo por toda a lagoa.'],
  ['cena2', 'Os botos ficaram perdidos e pediram ajuda a uma dupla muito corajosa: vocês!'],
  ['cena3', 'Um velho mapa de Anita Garibaldi mostra o caminho. São cinco lugares, cinco cristais de luz e um tesouro no final!']
];
/* quem joga sozinho ouve a história no singular */
const HISTORIA_SO = HISTORIA.map(([c, t]) => c === 'cena2' ? [c, 'Os botos ficaram perdidos e pediram ajuda a uma criança muito corajosa: você!'] : [c, t]);
const FINAL = [
  ['fim1', 'A luz voltou! O Farol brilha de novo e os barcos acham o caminho de casa.'],
  ['fim2', 'Dona Neblina só estava triste e sozinha. Agora ela é amiga e faz chuvinha para limpar a lagoa.'],
  ['fim3', 'E o tesouro de Anita? É Laguna inteira: o mar, a lagoa, os botos e a nossa história. Viva os Guardiões de Laguna!']
];

/* ---------- personagens: tudo editável e salvo só no aparelho ---------- */
const PELES = [['#fbdcc4', '#e9bc9c'], ['#f6cfae', '#e5b08c'], ['#eab98d', '#d49c6d'], ['#d49b6a', '#b87f50'], ['#b97a4b', '#9a6138'], ['#945a35', '#784527'], ['#6f4128', '#57301c'], ['#4d2c1c', '#3a2014']];
const CABCOR = [['#1d1715', '#4a3c36'], ['#4a2f22', '#6b4733'], ['#7a4c2c', '#9c6a42'], ['#c99a58', '#e4bd7c'], ['#e8cc8c', '#f6e3b4'], ['#b0482a', '#d66a40'], ['#8c8f98', '#c4c8d0'], ['#3f6fd0', '#6f9cf0'], ['#d8549c', '#f08cc0'], ['#6c48b8', '#9a78e0']];
const OLHOS = ['#3a2416', '#6a4426', '#5f8a4e', '#6f93ab', '#4c6fae'];
const PANOS = ['#a9adb5', '#3f5fa8', '#e24d30', '#ffc533', '#3fa86a', '#33b5b0', '#8a55c0', '#ee6fa6', '#ffffff', '#2b3140', '#f58a35'];
const CABELOS = [['curto', 'Curto'], ['topete', 'Topete'], ['crespo', 'Crespo'], ['cachos', 'Cachos'], ['longo', 'Longo'], ['rabo', 'Rabo de cavalo'], ['trancas', 'Tranças'], ['coques', 'Dois coques'], ['careca', 'Sem cabelo']];
const ESTAMPAS = [['lisa', 'Lisa'], ['boto', 'Boto'], ['farol', 'Farol'], ['dino', 'Dinossauro'], ['estrela', 'Estrela'], ['coracao', 'Coração'], ['flor', 'Flor'], ['listras', 'Listras'], ['bola', 'Bola']];
const BAIXO = [['bermuda', 'Bermuda'], ['saia', 'Saia'], ['calca', 'Calça']];
const EXTRAS = [['oculos', 'Óculos'], ['audio', 'Aparelho auditivo'], ['cadeira', 'Cadeira de rodas'], ['girassol', 'Cordão de girassol']];
const perfilBase = i => i ? { nome: 'Lara', g: 'menina', idade: 7, pele: 4, cabelo: 'cachos', corCab: 0, olho: 0, camisa: 3, estampa: 'boto', baixo: 'saia', corB: 6, tenis: 7, oculos: false, audio: false, cadeira: false, girassol: false }
  : { nome: 'Téo', g: 'menino', idade: 7, pele: 2, cabelo: 'topete', corCab: 1, olho: 1, camisa: 5, estampa: 'farol', baixo: 'bermuda', corB: 1, tenis: 2, oculos: false, audio: false, cadeira: false, girassol: false };
const limpaNome = t => String(t || '').normalize('NFC').replace(/[^\p{L}\p{M} -]/gu, '').replace(/\s+/g, ' ').slice(0, 12);
const alturaDe = idade => .68 + clamp(idade, 3, 14) * .046; // 3 anos: 0,82; 7 anos: 1; 14 anos: 1,32
/* completa e confere o que veio do armazenamento */
function perfil(i) {
  const b = perfilBase(i), o = { ...b, ...((Save.d.perfis || [])[i] || {}) }, lista = (k, n) => { o[k] = Number.isInteger(o[k]) && o[k] >= 0 && o[k] < n ? o[k] : b[k]; }, chave = (k, l) => { if (!l.some(x => x[0] === o[k])) o[k] = b[k]; };
  lista('pele', PELES.length); lista('corCab', CABCOR.length); lista('olho', OLHOS.length); for (const k of ['camisa', 'corB', 'tenis']) lista(k, PANOS.length); chave('cabelo', CABELOS); chave('estampa', ESTAMPAS); chave('baixo', BAIXO); o.idade = clamp(Math.round(+o.idade) || 7, 3, 14); o.nome = limpaNome(o.nome).trim() || b.nome; return o;
}
function leNomes() { for (const i of [0, 1]) NOMES[i] = perfil(i).nome; }
leNomes();

/* ---------- desafio do saber: [pergunta, figura, certa, erradas]. As respostas saem das plaquinhas da fase ---------- */
const PERGUNTAS = {
  centro: [['Qual era o apelido de Anita Garibaldi?', 'anita', 'Heroína de Dois Mundos', ['Rainha da Lagoa', 'Princesa do Farol']], ['O que foi proclamado em 1839, onde hoje é o Museu Anita Garibaldi?', 'museu', 'A República Juliana', ['O Carnaval de Laguna', 'A Festa da Tainha']], ['Para que servia a Fonte da Carioca?', 'carioca', 'Para buscar água', ['Para guardar barcos', 'Para assistir filmes']], ['Quem é o padroeiro de Laguna?', 'igreja', 'Santo Antônio dos Anjos', ['São Pedro', 'São João']], ['O que o Marco de Tordesilhas lembra?', 'marco', 'Uma linha imaginária', ['Um tesouro pirata', 'Uma corrida de barcos']]],
  morro: [['Quantos metros de altura tem o Morro da Glória?', 'gloria', '126 metros', ['10 metros', '3 mil metros']], ['O que as árvores do morro nos dão?', 'ipe', 'Sombra e água limpa', ['Areia e sal', 'Pedras e fumaça']], ['O que se vê do mirante?', 'mirante', 'A cidade e o mar', ['Só nuvens', 'Um deserto']]],
  praias: [['Onde a coruja-buraqueira faz o ninho?', 'coruja', 'Num buraco na areia', ['No alto do prédio', 'Dentro do mar']], ['O que fazer ao achar um pinguim cansado?', 'pinguim', 'Chamar um adulto', ['Colocar no gelo', 'Levar para casa']], ['Como a criança deve entrar no mar?', 'salvavidas', 'Com um adulto por perto', ['Sem ninguém por perto', 'De olhos fechados']], ['Para onde vai o palito do picolé?', 'sorvete', 'Para a lixeira', ['Para a areia', 'Para o mar']], ['Como o siri anda?', 'siri', 'De lado', ['Voando', 'De cabeça para baixo']]],
  lagoa: [['Como o boto ajuda o pescador?', 'boto', 'Avisa a hora de jogar a rede', ['Rema o barco', 'Conserta a rede']], ['O que é a tarrafa?', 'tarrafeiro', 'Uma rede redonda', ['Um tipo de peixe', 'Um barco grande']], ['O que segura a Ponte Anita Garibaldi?', 'ponte2', 'Cabos brancos', ['Balões', 'Cordas de pular']], ['Para que servem os molhes?', 'farolete', 'Proteger a entrada do canal', ['Guardar carros', 'Plantar milho']]],
  farol: [['O que é um sambaqui?', 'sambaqui', 'Um morro antigo de conchas', ['Um tipo de dança', 'Um barco de madeira']], ['Para que serve a luz do Farol?', 'farol', 'Guiar os barcos', ['Esquentar a areia', 'Chamar os passarinhos']], ['Por que as baleias-francas vêm para cá?', 'baleia', 'Para ter seus filhotes', ['Para comer picolé', 'Para tomar sol na areia']], ['Desde que ano o Farol de Santa Marta brilha?', 'farol', '1891', ['1500', '2015']]]
};
