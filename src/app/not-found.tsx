import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { PageHero } from '@/components/PageHero';
import { pages } from '@/content/pages';

// O Next injeta <meta name="robots" content="noindex"> automaticamente no 404.
export const metadata: Metadata = {
  title: pages.notFound.title,
  description: pages.notFound.description,
};

/** 404 (rotas inexistentes). Na exportação estática vira out/404.html. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <PageHero
          tone="on-red"
          title="Esse corte não está no cardápio"
          lead="A página que você procura não existe ou mudou de endereço."
          actions={
            <>
              <Link className="btn" href="/blends">
                Ver os blends
              </Link>
              <Link className="btn btn--ghost" href="/">
                Voltar ao início
              </Link>
            </>
          }
        />
      </main>
      <Footer />
    </>
  );
}
