/** Faixa da home: a assinatura da marca (guia visual) e o que ela garante no produto.
 * Em caixa-baixa, como o nome da marca. */
export const brandPromises: { title: string; text: string }[] = [
  { title: 'exclusiva', text: 'Um blend da linha ou uma receita só da sua casa.' },
  { title: 'rigorosa', text: 'Mesma gordura e mesmo peso, lote após lote.' },
  { title: 'segura', text: 'Congelado, com lote e validade na embalagem.' },
];

/** Página "A marca": os três valores, com o que cada um quer dizer na prática. */
export const valueRows: { title: string; lead: string; items: string[] }[] = [
  {
    title: 'exclusiva',
    lead: 'Seu burger não precisa ter o mesmo gosto do burger do vizinho.',
    items: [
      'Linha de blends pensada para estilos diferentes de burger.',
      'Blend sob medida, com receita que fica só na sua casa.',
      'Atendimento próximo, de quem entende de hamburgueria.',
    ],
  },
  {
    title: 'rigorosa',
    lead: 'Todo lote segue a mesma ficha técnica, sem improviso.',
    items: [
      'Cortes, gordura e moagem definidos para cada blend.',
      'Porções na gramatura combinada.',
      'Lotes identificados com data de produção e validade.',
    ],
  },
  {
    title: 'segura',
    lead: 'Alimento é coisa séria, do nosso freezer até o seu.',
    items: [
      'Produção com boas práticas de manipulação e higiene.',
      'Embalagem fechada e congelamento rápido.',
      'Orientação de armazenamento e preparo para a sua equipe.',
    ],
  },
];
