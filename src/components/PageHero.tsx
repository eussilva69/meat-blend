import type { ReactNode } from 'react';
import { Ox } from './Ox';

type PageHeroProps = {
  title: ReactNode;
  lead?: ReactNode;
  /** Fundo da abertura. */
  tone?: 'on-red' | 'on-dark' | 'on-rose';
  /** Botões abaixo do texto. */
  actions?: ReactNode;
  /** Coluna da direita (foto, símbolo). */
  media?: ReactNode;
  /** Conteúdo logo abaixo do texto, na largura toda. */
  children?: ReactNode;
};

/**
 * Abertura das páginas internas, com o boi da marca cortado pela borda. `data-hero` = já tem
 * botão de ação na abertura, e a barra de CTA do celular (MobileCta) espera ela sair da tela.
 */
export function PageHero({ title, lead, tone = 'on-rose', actions, media, children }: PageHeroProps) {
  return (
    <section className={`page-hero with-ox ${tone}`} data-hero={actions ? '' : undefined}>
      <Ox />
      <div className={media ? 'container page-hero__grid' : 'container'}>
        <div>
          <h1 className="display">{title}</h1>
          {lead ? <p className="lead">{lead}</p> : null}
          {actions ? <div className="actions">{actions}</div> : null}
        </div>
        {media}
        {children}
      </div>
    </section>
  );
}
