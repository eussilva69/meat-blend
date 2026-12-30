import { BlendSheet, CustomSheet } from '@/components/BlendSheet';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { Ox } from '@/components/Ox';
import { PageHero } from '@/components/PageHero';
import { Photo } from '@/components/Photo';
import { SectionHead } from '@/components/SectionHead';
import { SpecTable } from '@/components/SpecTable';
import { TextList } from '@/components/Steps';
import { customBlend, featuredBlends, formats } from '@/content/blends';
import { pages } from '@/content/pages';
import { griddleTips } from '@/content/process';
import { imageSizes } from '@/lib/imageSizes';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumb } from '@/lib/schema';

export const metadata = buildMetadata(pages.blends);

export default function BlendsPage() {
  return (
    <main id="conteudo">
      <JsonLd data={breadcrumb(pages.blends.crumb, pages.blends.path)} />

      <PageHero
        tone="on-red"
        title="Um blend para cada estilo de burger"
        lead="Gordura certa, peso exato. Escolha o seu e veja a ficha."
      >
        <ul className="lineup">
          {featuredBlends.map((blend) => (
            <li key={blend.slug}>
              <a href={`#${blend.slug}`}>
                <span className="lineup__name">{blend.name}</span>
                <Photo className="lineup__burger" image={blend.image} alt="" sizes={imageSizes.shelf} priority />
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="section on-white">
        <div className="container sheets">
          {featuredBlends.map((blend, i) => (
            <BlendSheet key={blend.slug} blend={blend} tone={i % 2 ? 'on-dark' : 'on-red'} />
          ))}
        </div>
      </div>

      <section className="section on-rose" aria-labelledby="tabela-titulo">
        <div className="container">
          <SectionHead titleId="tabela-titulo" title="Lado a lado" />
          <SpecTable />
        </div>
      </section>

      <CustomSheet blend={customBlend} />

      <section className="section on-white" aria-labelledby="formatos-titulo">
        <div className="container">
          <SectionHead titleId="formatos-titulo" title="Disco, bolinha ou a granel" />
          <TextList items={formats} className="text-list text-list--3" />
        </div>
      </section>

      <section className="section with-ox with-ox--left on-dark" aria-labelledby="dicas-titulo">
        <Ox />
        <div className="container split split--top">
          <h2 className="h1" id="dicas-titulo">
            Na chapa, quatro cuidados
          </h2>
          <TextList items={griddleTips} />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
