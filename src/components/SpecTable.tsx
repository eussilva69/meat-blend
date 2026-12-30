import { blends } from '@/content/blends';
import { gramsList } from '@/lib/format';

const columns = ['Blend', 'Cortes', 'Carne / gordura', 'Gramaturas', 'Formato'] as const;

/**
 * Os blends lado a lado em /blends. O nome leva à ficha, na mesma página.
 * No celular cada linha vira um bloco (`data-label` dá o nome da coluna). Os `role` explícitos
 * mantêm a tabela para leitores de tela mesmo com `display: grid`.
 */
export function SpecTable() {
  return (
    <table className="table" role="table">
      <caption className="sr-only">Os blends lado a lado: cortes, proporção, gramaturas e formato</caption>
      <thead role="rowgroup">
        <tr role="row">
          {columns.map((column) => (
            <th scope="col" role="columnheader" key={column}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {blends.map((b) => {
          const cells =
            b.kind === 'standard'
              ? [b.cuts, `${b.lean} / ${b.fat}`, gramsList(b.weights), b.formatShort]
              : [b.table.cuts, b.table.ratio, b.table.weights, b.table.format];
          return (
            <tr key={b.slug} role="row">
              <th scope="row" role="rowheader">
                <a href={`#${b.slug}`}>{b.name}</a>
              </th>
              {cells.map((cell, i) => (
                <td key={columns[i + 1]} role="cell" data-label={columns[i + 1]}>
                  {cell}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
