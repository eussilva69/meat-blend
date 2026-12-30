import type { FaqItem } from '@/content/faq';
import { withMarkers } from '@/lib/markers';

/** Perguntas frequentes em <details> nativos (abrem sem JavaScript). */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <div className="faq__answer">
            {item.answer.map((paragraph) => (
              <p key={paragraph}>{withMarkers(paragraph)}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
