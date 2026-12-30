import type { TextItem } from '@/content/benefits';
import { withMarkers } from '@/lib/markers';

/** Sequência numerada (a ordem importa). `vertical` = linha do tempo de /qualidade. */
export function Steps({ items, vertical = false }: { items: TextItem[]; vertical?: boolean }) {
  return (
    <ol className={vertical ? 'steps steps--vertical' : 'steps'}>
      {items.map((step) => (
        <li key={step.title}>
          <h3>{step.title}</h3>
          <p>{withMarkers(step.text)}</p>
        </li>
      ))}
    </ol>
  );
}

/** Pares título + texto sem ordem: vantagens, dicas, campos da etiqueta. */
export function TextList({ items, className = 'text-list' }: { items: TextItem[]; className?: string }) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{withMarkers(item.text)}</dd>
        </div>
      ))}
    </dl>
  );
}
