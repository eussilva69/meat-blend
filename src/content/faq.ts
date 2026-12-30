/**
 * Perguntas frequentes (fonte única). Cada resposta é uma lista de parágrafos.
 *
 * `draft: true` = a resposta depende de dado que o cliente ainda não informou. O rascunho fica
 * guardado aqui, com os [a confirmar…], e não é publicado. Preencha e apague o `draft`.
 * As perguntas publicadas entram sozinhas no JSON-LD FAQPage de /hamburguerias.
 */
export type FaqItem = {
  question: string;
  answer: string[];
};

type MasterItem = FaqItem & {
  id: string;
  draft?: true;
  /** Versão da resposta usada na landing page, quando difere. */
  answerLp?: string[];
};

export const faqMaster: MasterItem[] = [
  {
    id: 'amostra',
    question: 'Como funciona a amostra?',
    answer: [
      'Você conta como é a sua operação: estilo de burger, volume e equipamento. A gente indica os blends que fazem sentido e combina o envio pelo WhatsApp. Você testa na sua chapa, com a sua equipe.',
    ],
  },
  {
    id: 'amostra-paga',
    draft: true,
    question: 'A amostra é paga?',
    answer: [
      '[a confirmar: é gratuita / custa R$ X, abatidos no primeiro pedido / o frete fica por conta de quem pede]. Em qualquer caso, você só fecha pedido depois de testar.',
    ],
  },
  {
    id: 'preco',
    question: 'Quanto custa o blend?',
    answer: [
      'Depende do blend, do formato, da gramatura e do volume por mês. Peça a tabela pelo WhatsApp e receba os valores e as condições para a sua região. Para estimar o custo de carne por burger, use o simulador de custo do site.',
    ],
    answerLp: [
      'Depende do blend, do formato, da gramatura e do volume por mês. Peça a tabela pelo WhatsApp e receba os valores e as condições para a sua região.',
    ],
  },
  {
    id: 'minimo',
    question: 'Vendo pouco, ou ainda vou abrir. Vocês atendem?',
    answer: [
      'Conte o seu volume no contato, mesmo que seja uma previsão, e a gente vê a melhor forma de atender. O pedido mínimo é informado junto com a tabela de preços.',
    ],
  },
  {
    id: 'entrega',
    question: 'Vocês entregam na minha cidade?',
    answer: [
      'Informe a cidade no formulário ou no WhatsApp. A gente confirma se atende e passa o prazo e os dias de entrega na sua região.',
    ],
  },
  {
    id: 'como-chega',
    question: 'Como o produto chega?',
    answer: [
      'Congelado, em embalagem fechada e identificada com lote, data de produção e validade. Os discos vêm separados por papel, para não grudarem.',
    ],
  },
  {
    id: 'armazenar',
    question: 'Como armazenar e descongelar?',
    answer: [
      'Mantenha em freezer a −18 °C ou menos. Para descongelar, deixe na geladeira (entre 0 °C e 5 °C), nunca em temperatura ambiente. Depois de descongelado, não volte a congelar.',
      'Os discos também podem ir congelados direto para a chapa, ajustando o tempo de cocção.',
    ],
  },
  {
    id: 'validade',
    question: 'Qual é a validade?',
    answer: [
      'A data vem impressa em cada embalagem, junto com o lote, e vale para o produto congelado a −18 °C ou menos, na embalagem original.',
    ],
  },
  {
    id: 'inspecao',
    draft: true,
    question: 'O produto tem inspeção sanitária?',
    answer: [
      'Sim. A produção é feita sob inspeção oficial, registro [SIF/SIE/SIM nº 0000]. Se a vigilância sanitária ou o seu nutricionista pedirem, a gente envia a ficha técnica e os dados do registro.',
    ],
  },
  {
    id: 'nf',
    draft: true,
    question: 'Vocês emitem nota fiscal? Como é o pagamento?',
    answer: [
      '[a confirmar: todo pedido sai com nota fiscal]. Pagamento por [a confirmar: Pix / boleto / cartão], [a confirmar: com prazo de X dias para clientes recorrentes].',
    ],
  },
  {
    id: 'troca',
    draft: true,
    question: 'E se algum lote chegar fora do padrão?',
    answer: [
      '[a confirmar: política de troca. Ex.: avise em até X horas do recebimento, com foto da etiqueta, e a gente repõe ou credita no próximo pedido]. Como cada embalagem tem lote identificado, dá para rastrear exatamente o que aconteceu.',
    ],
  },
  {
    id: 'fornecimento',
    draft: true,
    question: 'Vocês garantem o fornecimento toda semana?',
    answer: [
      'Com pedido recorrente, a sua entrega entra na programação combinada. [a confirmar: como o abastecimento é garantido, ex.: estoque de segurança para clientes ativos; aviso com X dias de antecedência se houver mudança de prazo.]',
    ],
  },
  {
    id: 'contrato',
    draft: true,
    question: 'Preciso assinar contrato ou fidelidade?',
    answer: ['[a confirmar: não há fidelidade, você pede quando precisar / contrato de X meses para blend sob medida].'],
  },
  {
    id: 'exclusivo',
    question: 'Posso ter um blend só meu?',
    answer: [
      'Sim. No blend sob medida, a gente define com você os cortes, a proporção de gordura, a moagem e a gramatura, e testa na sua chapa até aprovar. A receita aprovada fica exclusiva para a sua casa. Volume mínimo e prazo de desenvolvimento são combinados no contato.',
    ],
  },
  {
    id: 'pf',
    draft: true,
    question: 'Vocês vendem para pessoa física?',
    answer: [
      '[a confirmar: atendemos apenas empresas com CNPJ (hamburguerias, restaurantes, dark kitchens e food trucks) / também vendemos para pessoa física, com pedido mínimo de X].',
    ],
  },
  {
    id: 'resposta',
    draft: true,
    question: 'Em quanto tempo vocês respondem?',
    answer: [
      '[a confirmar: prazo de resposta, ex.: em até 2 horas úteis], no horário de atendimento (seg a sex, 8h às 18h).',
    ],
  },
];

const published = faqMaster.filter((item) => !item.draft);

/** /hamburguerias: todas as publicadas, na ordem da lista. */
export const faqHamburguerias: FaqItem[] = published.map(({ question, answer }) => ({ question, answer }));

/** Landing page: sem armazenamento, que só interessa a quem já compra. */
export const faqLp: FaqItem[] = published
  .filter((item) => item.id !== 'armazenar')
  .map(({ question, answer, answerLp }) => ({ question, answer: answerLp ?? answer }));
