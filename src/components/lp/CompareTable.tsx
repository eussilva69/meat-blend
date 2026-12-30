import { comparison, comparisonColumns } from '@/content/benefits';

/** Moer na casa × receber pronto. No celular cada critério vira um bloco (ver SpecTable). */
export function CompareTable() {
  return (
    <table className="table table--compare" role="table">
      <caption className="sr-only">Comparativo entre moer a carne na casa e receber o blend pronto</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader">
            <span className="sr-only">Critério</span>
          </th>
          <th scope="col" role="columnheader">
            {comparisonColumns.common}
          </th>
          <th scope="col" role="columnheader">
            {comparisonColumns.brand}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {comparison.map((row) => (
          <tr key={row.criterion} role="row">
            <th scope="row" role="rowheader">
              {row.criterion}
            </th>
            <td role="cell" data-label={comparisonColumns.common}>
              {row.common}
            </td>
            <td role="cell" data-label={comparisonColumns.brand}>
              {row.meatBlend}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
