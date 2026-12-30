/**
 * O que falta o cliente informar. As perguntas do FAQ que dependem disto estão como `draft` e
 * não são publicadas. `npm run pendencias` imprime esta lista junto com os dados cadastrais
 * de site.ts que ainda são provisórios.
 *
 * Ao receber uma resposta: escreva o dado no arquivo indicado em `where` e apague o item daqui.
 */
export type Pendency = {
  /** `bloqueia`: não publicar sem isto. `conversao`: a falta custa pedidos. `detalhe`: o resto. */
  level: 'bloqueia' | 'conversao' | 'detalhe';
  what: string;
  where: string;
};

export const pendencies: Pendency[] = [
  {
    level: 'bloqueia',
    what: 'Confirmar o domínio, o e-mail, o @ do Instagram e o horário de atendimento',
    where: 'src/content/site.ts',
  },
  {
    level: 'bloqueia',
    what: 'Validar com o responsável técnico os cortes, a proporção de gordura (Costela 77/23 inclusive) e as gramaturas de cada blend',
    where: 'src/content/blends.ts',
  },
  {
    level: 'bloqueia',
    what: 'Confirmar que a produção é feita sob inspeção oficial (SIF, SIE ou SIM) antes de publicar essa afirmação',
    where: 'src/content/faq.ts (inspecao) e src/content/benefits.ts (labelFields)',
  },
  {
    level: 'bloqueia',
    what: 'Trocar as fotos provisórias (Unsplash) por fotos do produto real',
    where: 'public/img/fotos e src/content/images.ts',
  },
  { level: 'conversao', what: 'A amostra é gratuita, paga ou abatida no primeiro pedido?', where: 'src/content/faq.ts (amostra-paga)' },
  { level: 'conversao', what: 'Quantidade e forma de envio da amostra', where: 'src/content/faq.ts (amostra)' },
  { level: 'conversao', what: 'Prazo de resposta no WhatsApp', where: 'src/content/faq.ts (resposta)' },
  { level: 'conversao', what: 'Pedido mínimo e se dá para misturar blends e formatos', where: 'src/content/faq.ts (minimo)' },
  { level: 'conversao', what: 'Cidades atendidas, prazo e frequência de entrega', where: 'src/content/faq.ts (entrega)' },
  { level: 'conversao', what: 'Nota fiscal, formas e prazo de pagamento', where: 'src/content/faq.ts (nf)' },
  { level: 'conversao', what: 'Atende só CNPJ ou também pessoa física?', where: 'src/content/faq.ts (pf)' },
  { level: 'detalhe', what: 'Validade congelado e depois de descongelado', where: 'src/content/faq.ts (validade) e src/content/process.ts (storageTips)' },
  { level: 'detalhe', what: 'Peso das caixas e tipo de veículo da entrega', where: 'src/content/faq.ts (como-chega)' },
  { level: 'detalhe', what: 'Método e tolerância da conferência de peso (± g)', where: 'src/content/process.ts (qualityTimeline)' },
  { level: 'detalhe', what: 'Política de troca para lote fora do padrão', where: 'src/content/faq.ts (troca)' },
  { level: 'detalhe', what: 'Como o abastecimento semanal é garantido', where: 'src/content/faq.ts (fornecimento)' },
  { level: 'detalhe', what: 'Existe contrato ou fidelidade?', where: 'src/content/faq.ts (contrato)' },
];
