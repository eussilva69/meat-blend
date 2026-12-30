'use client';

import Link from 'next/link';
import { useState } from 'react';
import { calculator } from '@/content/calculator';
import { costPerBurger, parseNum } from '@/lib/cost';
import { useSettled } from '@/hooks/useSettled';
import { brl } from '@/lib/format';

/** Home: a conta do burger em uma frase, com os números editáveis. */
export function QuickCost() {
  const [price, setPrice] = useState<string>(calculator.defaults.pricePerKg);
  const [grams, setGrams] = useState<string>(calculator.defaults.grams);
  const cost = costPerBurger(parseNum(price), Number(grams));
  const valid = Number.isFinite(cost);

  const announce = useSettled(valid ? `Carne por burger: ${brl.format(cost)}.` : calculator.hint);

  return (
    <div className="quick-cost">
      <p className="quick-cost__sentence">
        Com o quilo a{' '}
        <span className="quick-cost__field">
          R$
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            aria-label="Preço do quilo do blend, em reais"
            aria-describedby="conta-nota"
            maxLength={7}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </span>
        , um burger de{' '}
        <span className="quick-cost__field">
          <select aria-label="Gramatura do burger" value={grams} onChange={(e) => setGrams(e.target.value)}>
            {calculator.quickGrams.map((g) => (
              <option key={g} value={g}>
                {g} g
              </option>
            ))}
          </select>
        </span>{' '}
        leva <strong>{valid ? brl.format(cost) : 'R$ …'}</strong> de carne.
      </p>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      <p id="conta-nota" className="muted">
        {calculator.priceNote}
      </p>
      <Link
        className="link"
        href={valid ? { pathname: '/simulador', query: { preco: price, gramas: grams } } : '/simulador'}
      >
        Simular o custo do mês inteiro
      </Link>
    </div>
  );
}
