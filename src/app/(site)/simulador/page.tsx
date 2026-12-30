import Link from 'next/link';
import { CostSimulator } from '@/components/CostSimulator';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { pages } from '@/content/pages';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumb } from '@/lib/schema';

export const metadata = buildMetadata(pages.simulador);

export default function SimuladorPage() {
  return (
    <main id="conteudo">
      <JsonLd data={breadcrumb(pages.simulador.crumb, pages.simulador.path)} />

      <PageHero
        title="Quanto custa a carne de cada burger?"
        lead="Coloque os números da sua casa. A conta muda enquanto você digita."
      >
        <CostSimulator />
      </PageHero>

      <section className="section on-white" aria-labelledby="ler-titulo">
        <div className="container split split--top">
          <h2 className="h2" id="ler-titulo">
            Como ler o resultado
          </h2>
          <div className="stack">
            <p>
              Num burger de 150 g, cada 10 g a mais no peso sobem o custo da carne em quase 7%. Em todo burger, o mês
              inteiro.
            </p>
            <p>
              A conta é só da carne. Pão, queijo, molho e embalagem entram à parte no CMV.
            </p>
            <p>
              Mói na casa? Some as aparas, a perda e as horas da equipe antes de comparar.
            </p>
            <Link className="link" href="/blends">
              Ver as gramaturas de cada blend
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
