'use strict';
/* Conteúdo: fases, lugares, figurinhas, chapéus e história.
   Cada fase é uma sequência de trechos:
   F plano  G buraco  u/d sobe/desce degrau  P plataformas  C siri  B gaivota  S guarda-sol (mola)
   M balsa  H obstáculo  K bandeira  D portão dos irmãos  X caixa de poder  O boto dourado alto  *id ponto turístico */
const LEVELS = [
  { id: 'centro', nome: 'Centro Histórico', cor: '#ffc533', tema: 'centro', som: 'centro', mini: 'memoria', mapa: [25, 36],
    frase: 'As pistas de Anita Garibaldi começam nas ruas antigas da cidade.',
    t: 'F *casario F C *museu P G *anita u F S d H *igreja K G P X C *casaanita G O D F *carioca u B P d G C *mussi K H G S F *docas M C X P G *marco F' },
  { id: 'morro', nome: 'Morro da Glória', cor: '#5fb548', tema: 'morro', som: 'morro', mini: 'voo', mapa: [45, 41],
    frase: 'Lá do alto dá para ver a cidade, a lagoa e o mar. Vamos subir!',
    t: 'F u C u P G u *ipe u B S u H u K u G u P C u D X u G u O u B u *mirante K u M u H C u P G u S u B u G u X C u *gloria F' },
  { id: 'margrosso', nome: 'Praia do Mar Grosso', cor: '#ff8a5c', tema: 'margrosso', som: 'praia', mini: 'surfe', mapa: [66, 33],
    frase: 'A praia está cheia de lixo trazido pelas ondas. Os guardiões limpam tudo!',
    t: 'F C S F *salvavidas G P H C O K M *surfista B G X C P D G S *orla H C G K B P M C *sorvete G S X H B O G *milho C P F' },
  { id: 'gi', nome: 'Praia do Gi', cor: '#e9b65a', tema: 'gi', som: 'praia', mini: 'conchas', mapa: [68, 12],
    frase: 'Dunas, vento e uma pedra misteriosa: a Pedra do Frade.',
    t: 'F u C u d G P B *coruja S u G u C X d M K O G H *pinguim C u P u B d d D G S C H X K M B *siri G P u G u C O d B G *frade F' },
  { id: 'ponte', nome: 'Ponte Anita Garibaldi', cor: '#8fc7e8', tema: 'ponte', som: 'lagoa', mini: 'bateira', mapa: [12, 62],
    frase: 'Vamos atravessar a lagoa pela grande ponte de cabos brancos.',
    t: 'F H C P G *ponte1 B M S C K X G O H B P M *garca D C G S *bateira B M H P K C G X B O M *ponte2 C H G P B F' },
  { id: 'molhes', nome: 'Molhes da Barra', cor: '#33b5b0', tema: 'molhes', som: 'lagoa', mini: 'tarrafa', mapa: [55, 57],
    frase: 'Os botos precisam de água limpa para ajudar os pescadores.',
    t: 'F u d C G *tarrafeiro H G P B u G d C K X M S *boto G C H O D B G P M K *tainha C u G u d X H S B M *farolete C G O P G F' },
  { id: 'farol', nome: 'Farol de Santa Marta', cor: '#ef5b3f', tema: 'farol', som: 'farol', mini: 'neblina', mapa: [64, 87],
    frase: 'Falta pouco! Dona Neblina escondeu a luz do Farol.',
    t: 'F u C G P u B d *sambaqui S G H C M K X u G u O d C *baleia B G D P M H C u K G u S B u X G C P u M O B u G H u *farol F' }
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

const PISTAS = ['Comece onde nasceu a heroína.', 'Suba até onde a cidade cabe nos olhos.', 'Ouça o mar que canta mais alto.', 'Procure a pedra que não cai.',
  'Siga os fios brancos sobre a lagoa.', 'Pergunte ao amigo que mora na água.', 'O tesouro aparece quando a luz voltar.'];

const MINIS = {
  memoria: { nome: 'Memória de Anita', fase: 'centro', como: 'Ache os pares iguais. Ande com as setas e vire a carta com o botão de ação, ou toque nela.', alvo: 1, un: 'pares' },
  voo: { nome: 'Voo do mirante', fase: 'morro', como: 'Segure o botão para subir e solte para descer. Pegue as luzes e fuja das nuvens escuras.', alvo: 22, un: 'luzes' },
  surfe: { nome: 'Surfe no Mar Grosso', fase: 'margrosso', como: 'Aperte para pular com a prancha. Pegue as estrelas e pule o lixo.', alvo: 20, un: 'estrelas' },
  conchas: { nome: 'Chuva de conchas', fase: 'gi', como: 'Ande para os lados e pegue as conchas com o balde. Cuidado com a água-viva!', alvo: 22, un: 'conchas' },
  bateira: { nome: 'Corrida de bateira', fase: 'ponte', como: 'Aperte muitas vezes para remar e chegar antes do Capitão Siri.', alvo: 1, un: 'metros' },
  tarrafa: { nome: 'Pesca com os botos', fase: 'molhes', como: 'Espere o boto dar o sinal com o salto. Aí jogue a tarrafa!', alvo: 14, un: 'tainhas' },
  neblina: { nome: 'A luz contra Dona Neblina', fase: 'farol', como: 'A luz do Farol está girando. Aperte quando ela apontar para uma nuvem.', alvo: 1, un: 'nuvens' }
};

const HATS = [
  ['nenhum', 'Sem chapéu', 0], ['pescador', 'Chapéu de palha', 40], ['bone', 'Boné de guardião', 60], ['pirata', 'Chapéu de pirata', 90],
  ['faroleiro', 'Quepe de faroleiro', 120], ['boto', 'Touca de boto', 160], ['carnaval', 'Cartola de carnaval', 200], ['coroa', 'Coroa de conchas', 300]
];

const DIFS = [
  { nome: 'Filhote', desc: 'Pula sozinho e nunca se machuca', hp: 99 },
  { nome: 'Aventureiro', desc: 'Cinco corações e desafios médios', hp: 5 },
  { nome: 'Guardião', desc: 'Três corações, rápido e difícil', hp: 3 }
];
const NOMES = ['Bernardo', 'Joaquim'];
const HISTORIA = [
  ['cena1', 'Numa noite em Laguna, a luz do Farol de Santa Marta apagou. Dona Neblina espalhou nuvens e lixo por toda a lagoa.'],
  ['cena2', 'Os botos ficaram perdidos e pediram ajuda a dois irmãos muito corajosos: Bernardo e Joaquim.'],
  ['cena3', 'Um velho mapa de Anita Garibaldi mostra o caminho. São sete lugares, sete cristais de luz e um tesouro no final!']
];
const FINAL = [
  ['fim1', 'A luz voltou! O Farol brilha de novo e os barcos acham o caminho de casa.'],
  ['fim2', 'Dona Neblina só estava triste e sozinha. Agora ela é amiga e faz chuvinha para limpar a lagoa.'],
  ['fim3', 'E o tesouro de Anita? É Laguna inteira: o mar, a lagoa, os botos e a nossa história. Viva os Guardiões de Laguna!']
];
