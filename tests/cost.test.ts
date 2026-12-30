import { describe, expect, it } from 'vitest';
import { volumeBand } from '@/content/calculator';
import { volumeOptions } from '@/content/forms';
import { costPerBurger, monthlyCost, parseNum } from '@/lib/cost';

describe('parseNum', () => {
  it.each([
    ['45,90', 45.9],
    ['45.90', 45.9],
    ['1.500', 1500],
    ['1.500,50', 1500.5],
    ['12.345.678', 12345678],
    [' 150 ', 150],
  ])('lê %j como %d', (text, value) => {
    expect(parseNum(text)).toBe(value);
  });

  it.each(['', '0', '0,00', '-5', 'abc', '1e5', '45,', '4 5', '1,2,3', 'Infinity'])('recusa %j', (text) => {
    expect(parseNum(text)).toBeNaN();
  });
});

describe('custo', () => {
  it('multiplica o preço do quilo pela gramatura', () => {
    expect(costPerBurger(45, 150)).toBeCloseTo(6.75);
  });

  it('fecha a conta do mês', () => {
    expect(monthlyCost(45, 150, 1500)).toEqual({ perUnit: 6.75, kg: 225, total: 10125 });
  });

  it('não calcula com dado faltando', () => {
    expect(monthlyCost(Number.NaN, 150, 1500)).toBeNull();
    expect(monthlyCost(45, 0, 1500)).toBeNull();
  });
});

describe('volumeBand', () => {
  it.each([
    [500, 'Até 500'],
    [501, 'De 500 a 1.500'],
    [1500, 'De 500 a 1.500'],
    [3000, 'De 1.500 a 3.000'],
    [3001, 'Mais de 3.000'],
  ])('%d burgers = %s, uma opção que existe no formulário', (units, band) => {
    expect(volumeBand(units)).toBe(band);
    expect(volumeOptions).toContain(band);
  });
});
