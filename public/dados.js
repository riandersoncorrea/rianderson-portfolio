/* ===== EDITE AQUI =====
   Este arquivo guarda só o conteúdo da home. A lógica fica em index.js.
*/

// PROJETOS: cada linha é um card de vídeo no carrossel.
// Os vídeos ficam em Assets/videos. Escreva o nome do arquivo exatamente igual,
// com as mesmas maiúsculas e minúsculas.
const PROJETOS = [
  { titulo: 'Descubra sua fragrância', cliente: 'Francis',   video: 'francis.mp4' },
  { titulo: 'Previsões Champions',     cliente: 'HBO Max',   video: 'hboMax.mp4' },
  { titulo: 'Traz o dourado',          cliente: 'Mendorato', video: 'mendorato.mp4' },
  { titulo: 'Brasileirão Betano',      cliente: 'Betano',    video: 'betano.mp4' },
  // Novos projetos: ponha o vídeo em Assets/videos, troque os textos e apague as duas barras.
  { titulo: 'Modelo Avon', cliente: 'Avon', video: 'Avon.mp4' },
  { titulo: 'Stranger Fiat', cliente: 'Fiat', video: 'Fiat.mp4' },
  { titulo: 'Desafio do balde', cliente: 'Smart Fit', video: 'smartfit.mp4' },
  { titulo: 'Lindas de morrer', cliente: 'Avon', video: 'Avon2.mp4' },
  { titulo: 'Zerando o treino', cliente: 'Red Bull', video: 'redbull.mp4' },
];

// MARCAS: [nome, arquivo] ou [nome, arquivo, escala].
// - Use PNG ou SVG com fundo transparente: a página deixa todas as logos brancas.
// - O arquivo fica em Assets/logos, com o nome exatamente igual ao da pasta
//   (maiúsculas, espaços e extensão contam: 'Tnt Sports.png' não é 'tnt sports.png').
// - Se o arquivo ainda não existir, o nome da marca aparece em texto.
// - Escala é opcional: 1 é o tamanho normal, 0.8 diminui 20%, 1.2 aumenta 20%.
//   Use para igualar logos que vieram com mais ou menos margem.
// - A primeira metade da lista fica na linha de cima, o resto na de baixo.
const MARCAS = [
  // Linha de cima
  ['HBO Max', 'hbo max.png'],
  ['Heineken', 'heineken-logo.svg'],
  ['Betano', 'betano.png'],
  ['Coca-Cola', 'Coca-Cola.png', 0.85],
  ['TNT Sports', 'Tnt Sports.png'],
  ['Petrobras', 'petrobras.png'],
  ['VCT Americas', 'VCT_2023_Americas.png'],
  ['Fiat', 'Fiat.png', 0.75],
  ['Francis', 'francis.png'],
  // Linha de baixo
  ['Avon', 'avon.png'],
  ['Red Bull', 'Red-Bull.png', 0.88],
  ['Mendorato', 'Mendorato.png'],
  ['Natura', 'natura.png'],
  ['Estu', 'estu.png'],
  ['Smart Fit', 'smart-fit.png', 0.85],
  ['Crokíssimo', 'crockissimo.png'],
  ['Uber', 'uber.png', 0.7],
  ['Heinz', 'heinz.svg', 0.85],
];

// TITULO: os começos que trocam em loop antes de "para campanhas de marcas."
const TITULO = ['Ativações interativas', 'Efeitos interativos', 'Jogos interativos', 'Filtros interativos'];
const TEMPO_TITULO = 3000; // milissegundos com cada começo na tela

// Velocidade dos carrosséis, em pixels por segundo.
const VELOCIDADE_PROJETOS = 45;
const VELOCIDADE_MARCAS = -35;  // negativo = sentido contrário; a segunda linha anda ao contrário da primeira
/* ====================== */
