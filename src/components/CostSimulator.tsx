'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { calculator, volumeBand } from '@/content/calculator';
import { useSettled } from '@/hooks/useSettled';
import { monthlyCost, parseNum } from '@/lib/cost';
import { brl, decimal1 } from '@/lib/format';

type NumberFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
  optional?: boolean;
  decimal?: boolean;
};

function NumberField({ id, label, value, onChange, prefix, suffix, optional, decimal }: NumberFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {optional ? <span className="optional">(opcional)</span> : null}
      </label>
      <div className="affix">
        {prefix ? <span aria-hidden="true">{prefix}</span> : null}
        <input
          id={id}
          type="text"
          inputMode={decimal ? 'decimal' : 'numeric'}
          autoComplete="off"
          maxLength={10}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {suffix ? <span aria-hidden="true">{suffix}</span> : null}
      </div>
    </div>
  );
}

/** Traz o preço e a gramatura digitados na conta da home (?preco=…&gramas=…). */
function ReadQuery({ onRead }: { onRead: (price: string | null, grams: string | null) => void }) {
  const params = useSearchParams();
  useEffect(() => onRead(params.get('preco'), params.get('gramas')), [params, onRead]);
  return null;
}

/**
 * Simulador de custo da carne por burger e por mês (/simulador).
 * O leitor de tela recebe um resumo 700 ms depois da última alteração; o botão leva
 * o volume e a simulação ao formulário de contato.
 */
export function CostSimulator() {
  const { defaults, quickGrams } = calculator;
  const [price, setPrice] = useState<string>(defaults.pricePerKg);
  const [grams, setGrams] = useState<string>(defaults.grams);
  const [units, setUnits] = useState<string>(defaults.unitsPerMonth);
  const [sale, setSale] = useState('');

  const g = parseNum(grams);
  const u = parseNum(units);
  const s = parseNum(sale);
  const month = monthlyCost(parseNum(price), g, u);
  const perUnit = month ? brl.format(month.perUnit) : 'R$ …';
  const share = month && s > 0 ? (month.perUnit / s) * 100 : null;

  const readQuery = useCallback((queryPrice: string | null, queryGrams: string | null) => {
    if (queryPrice && parseNum(queryPrice) > 0) setPrice(queryPrice);
    if (queryGrams && parseNum(queryGrams) > 0) setGrams(queryGrams);
  }, []);

  const announce = useSettled(
    month
      ? `Carne por burger: ${brl.format(month.perUnit)}. Por mês: ${decimal1.format(month.kg)} quilos, ${brl.format(month.total)}.`
      : calculator.hint,
  );

  const contact = month
    ? {
        pathname: '/contato',
        query: {
          volume: volumeBand(u),
          mensagem: `Quero receber a tabela de preços. Simulei ${decimal1.format(g)} g por burger e ${decimal1.format(u)} burgers por mês.`,
        },
        hash: 'pedir-amostra',
      }
    : '/contato#pedir-amostra';

  return (
    <div className="simulator">
      <div className="simulator__inputs">
        {/* Só no celular, onde o resultado completo fica abaixo dos campos. */}
        <p className="simulator__live on-dark" aria-hidden="true">
          Carne por burger <strong>{perUnit}</strong>
        </p>
        <NumberField id="sim-preco" label="Preço do blend por quilo" prefix="R$" decimal value={price} onChange={setPrice} />
        <div>
          <NumberField id="sim-gramas" label="Gramatura do burger" suffix="g" value={grams} onChange={setGrams} />
          <div className="quick-grams" role="group" aria-label="Gramaturas da linha">
            {quickGrams.map((value) => (
              <button key={value} type="button" aria-pressed={value === g} onClick={() => setGrams(String(value))}>
                {value} g
              </button>
            ))}
          </div>
        </div>
        <NumberField id="sim-unidades" label="Burgers vendidos por mês" value={units} onChange={setUnits} />
        <NumberField
          id="sim-venda"
          label="Preço de venda do burger"
          prefix="R$"
          optional
          decimal
          value={sale}
          onChange={setSale}
        />
        <p className="muted">{calculator.priceNote}</p>
      </div>

      <div className="ticket on-white">
        <BrandLogo width={122} height={50} color="red" />
        <p>Carne por burger</p>
        <p className="ticket__big">{perUnit}</p>
        {month ? (
          <dl>
            {share === null ? null : (
              <div>
                <dt>Parte do preço de venda</dt>
                <dd>{decimal1.format(share)}%</dd>
              </div>
            )}
            <div>
              <dt>Blend por mês</dt>
              <dd>{decimal1.format(month.kg)} kg</dd>
            </div>
            <div>
              <dt>Custo de carne por mês</dt>
              <dd>{brl.format(month.total)}</dd>
            </div>
          </dl>
        ) : (
          <p>{calculator.hint}</p>
        )}
        <Link className="btn btn--block" href={contact}>
          Pedir tabela de preços
        </Link>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {announce}
        </p>
      </div>

      <Suspense fallback={null}>
        <ReadQuery onRead={readQuery} />
      </Suspense>
    </div>
  );
}
