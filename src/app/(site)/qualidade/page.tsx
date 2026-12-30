import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { Ox } from '@/components/Ox';
import { PageHero } from '@/components/PageHero';
import { Photo } from '@/components/Photo';
import { SectionHead } from '@/components/SectionHead';
import { Stamp } from '@/components/Stamp';
import { Steps, TextList } from '@/components/Steps';
import { coldChain, labelFields } from '@/content/benefits';
import { photos } from '@/content/images';
import { pages } from '@/content/pages';
import { qualityTimeline, storageTips } from '@/content/process';
import { imageSizes } from '@/lib/imageSizes';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumb } from '@/lib/schema';

export const metadata = buildMetadata(pages.qualidade);

export default function QualidadePage() {
  return (
    <main id="conteudo">
      <JsonLd data={breadcrumb(pages.qualidade.crumb, pages.qualidade.path)} />

      <PageHero
        tone="on-dark"
        title="Rigor na moagem. Segurança na chapa."
        lead="O mesmo método, lote após lote. Veja por onde a carne passa antes de chegar à sua cozinha."
        media={
          <Photo
            image={photos.medalhoesCrus4x3}
            alt="Porções de carne bovina crua sobre papel, com sal e pimenta ao lado"
            sizes={imageSizes.half}
            priority
          />
        }
      />

      <section className="section on-white" aria-labelledby="processo-titulo">
        <div className="container split split--top">
          <h2 className="h1 sticky" id="processo-titulo">
            Seis etapas, na mesma ordem
          </h2>
          <Steps items={qualityTimeline} vertical />
        </div>
      </section>

      <section className="bleed on-dark" aria-labelledby="frio-titulo">
        <Photo
          className="bleed__photo"
          image={photos.carneGelo}
          alt="Corte de carne bovina crua sobre gelo picado"
          sizes={imageSizes.bleed}
        />
        <div className="bleed__text stack">
          <h2 className="h1" id="frio-titulo">
            −18 °C do nosso freezer até o seu
          </h2>
          <p className="lead">O blend sai congelado, viaja congelado e chega congelado.</p>
          <TextList items={coldChain} />
        </div>
      </section>

      <section className="section with-ox with-ox--left on-rose" aria-labelledby="lote-titulo">
        <Ox />
        <div className="container split">
          <div className="stack">
            <h2 className="h1" id="lote-titulo">
              Todo lote tem registro
            </h2>
            <p className="lead">
              A etiqueta diz o que é, quando foi feito e até quando usar. Serve pro seu estoque, pra sua equipe e pra
              vigilância sanitária.
            </p>
            <Stamp />
          </div>
          <TextList items={labelFields} className="label-card" />
        </div>
      </section>

      <section className="section on-white" aria-labelledby="armazenar-titulo">
        <div className="container">
          <SectionHead titleId="armazenar-titulo" title="Na sua cozinha" lead="Como armazenar e preparar." />
          <TextList items={storageTips} className="text-list text-list--4" />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
