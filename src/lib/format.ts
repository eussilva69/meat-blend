export const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Número com no máximo 1 casa decimal (ex.: 225; 112,5). */
export const decimal1 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

/** [120, 150, 180] → "120, 150 ou 180 g" */
export const gramsList = (weights: readonly number[]): string =>
  `${weights.length > 1 ? `${weights.slice(0, -1).join(', ')} ou ${weights.at(-1)}` : weights[0]} g`;
