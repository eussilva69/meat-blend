import { site } from './site';

export type TextItem = { title: string; text: string };

/** /hamburguerias: o que muda na operação. */
export const benefits: TextItem[] = [
  { title: 'Padrão em todo pedido', text: 'O burger de segunda sai igual ao de sábado à noite.' },
  { title: 'CMV previsível', text: 'Peso exato é custo conhecido. Você põe preço sem chutar.' },
  { title: 'Cozinha mais solta', text: 'Ninguém moendo, pesando e modelando antes de abrir a casa.' },
  { title: 'Entrega programada', text: 'Freezer enxuto na semana e abastecido pra sexta.' },
  { title: 'Ficha técnica', text: 'Corte, peso e preparo no papel, pra treinar qualquer chapeiro.' },
  { title: 'Blend exclusivo', text: 'Receita criada com você, que ninguém mais serve.' },
];

/** /qualidade: cadeia de frio. */
export const coldChain: TextItem[] = [
  { title: 'Congelamento rápido', text: 'Preserva a textura e a suculência da carne.' },
  { title: 'Embalagem fechada', text: 'Identificada com lote, data de produção e validade.' },
  { title: 'Entrega congelada', text: 'Do nosso freezer ao seu, sem descongelar no caminho.' },
];

/** /qualidade: o que a etiqueta e a ficha técnica de cada lote informam. */
export const labelFields: TextItem[] = [
  { title: 'Blend e composição', text: 'Quais cortes, em que proporção de carne e gordura.' },
  { title: 'Gramatura', text: 'O peso de cada porção, com orientação de preparo e armazenamento.' },
  { title: 'Lote', text: 'Identificado em cada embalagem. Se surgir dúvida, dá para saber de onde veio.' },
  { title: 'Produção e validade', text: 'As duas datas, para o estoque girar na ordem certa.' },
  { title: 'Registro de inspeção', text: `${site.sanitaryRegistration}. Os dados ficam à disposição da sua vigilância sanitária.` },
];

/** Landing page (hero). */
export const lpHighlights: string[] = [
  'Mesmo sabor e ponto de segunda a sábado',
  'Custo de carne conhecido em cada burger',
  'Nada de moer, pesar e modelar na cozinha',
];

/** Landing page: situações que o blend resolve. */
export const lpPains: TextItem[] = [
  {
    title: 'Cada lote, um burger diferente',
    text: 'A gordura muda, o ponto muda e o cliente reclama. E ninguém sabe explicar por quê.',
  },
  {
    title: 'Peso no olho, margem no escuro',
    text: 'Sem gramatura exata, o custo de cada burger é um chute. E o lucro também.',
  },
  {
    title: 'Equipe moendo e pesando',
    text: 'Horas toda semana moendo, pesando e modelando carne, em vez de produzir e vender.',
  },
];

/** Comparativo entre moer na casa e receber o blend pronto (landing page). */
export const comparisonColumns = { common: 'Moer na casa', brand: 'Receber da meat blend' } as const;
export const comparison: { criterion: string; common: string; meatBlend: string }[] = [
  { criterion: 'Gordura', common: 'Muda conforme a peça do dia', meatBlend: 'Padronizada por ficha técnica' },
  { criterion: 'Gramatura', common: 'No olho ou burger a burger na balança', meatBlend: 'Porcionada na gramatura exata' },
  { criterion: 'Mão de obra', common: 'Equipe moendo, pesando e modelando', meatBlend: 'Chega pronto para a chapa' },
  {
    criterion: 'Custo por burger',
    common: 'Difícil de fechar: aparas, perdas e horas',
    meatBlend: 'Preço do quilo × gramatura',
  },
  { criterion: 'Receita', common: 'A que a casa conseguir repetir', meatBlend: 'Da linha ou exclusiva da sua casa' },
];
