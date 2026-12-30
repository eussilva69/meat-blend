/** Número de um campo, aceitando vírgula decimal ("45,90", "1.500"). Vazio, zero ou inválido = NaN. */
export function parseNum(value: string): number {
  let s = value.trim();
  if (s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, '');
  }
  if (!/^\d+(\.\d+)?$/.test(s)) return Number.NaN;
  const v = Number(s);
  return v > 0 ? v : Number.NaN;
}

/** Custo da carne de um burger: preço do quilo × gramatura. NaN se faltar algum dado. */
export const costPerBurger = (pricePerKg: number, grams: number): number => (pricePerKg * grams) / 1000;

export type MonthlyCost = { perUnit: number; kg: number; total: number };

/** Conta do mês, ou `null` se algum dos três números não for válido. */
export function monthlyCost(pricePerKg: number, grams: number, units: number): MonthlyCost | null {
  if ([pricePerKg, grams, units].some((n) => !Number.isFinite(n) || n <= 0)) return null;
  const perUnit = costPerBurger(pricePerKg, grams);
  return { perUnit, kg: (grams * units) / 1000, total: perUnit * units };
}
