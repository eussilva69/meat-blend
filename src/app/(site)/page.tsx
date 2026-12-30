import Link from 'next/link';
import { BlendList } from '@/components/BlendList';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { Ox } from '@/components/Ox';
import { Photo } from '@/components/Photo';
import { QuickCost } from '@/components/QuickCost';
import { SectionHead } from '@/components/SectionHead';
import { Stamp } from '@/components/Stamp';
import { Steps } from '@/components/Steps';
import { brandPromises } from '@/content/brand';
import { cutouts, photos } from '@/content/images';
import { sampleHref } from '@/content/nav';
import { pages } from '@/content/pages';
import { processSteps } from '@/content/process';
import { imageSizes } from '@/lib/imageSizes';
import { buildMetadata } from '@/lib/metadata';
import { organization } from '@/lib/schema';

export const metadata = buildMetadata(pages.home);

export default function HomePage() {
  return (
    <main id="conteudo">
      <JsonLd data={organization()} />

      <section className="hero on-dark" data-hero="">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1>
              <span>Chapa quente.</span> <span>Blend na medida.</span>
            </h1>
            <p className="lead">
              Blend de carne bovina para hamburgueria, com a gordura certa e o peso exato. A gente mói. Você manda pra
              chapa.
            </p>
            <div className="actions">
              <Link className="btn" href={sampleHref}>
                Pedir amostra
              </Link>
              <Link className="btn btn--ghost" href="/blends">
                Ver os blends
              </Link>
            </div>
          </div>
          <div className="hero__art">
            <Ox draw />
            <Photo
              className="hero__burger"
              image={cutouts.smash}
              alt="Hambúrguer duplo com crosta caramelizada, queijo derretido e picles"
              sizes={imageSizes.hero}
              priority
            />
            <Stamp className="hero__stamp" />
          </div>
        </div>
      </section>

      <section className="promises on-red" aria-label="O que a marca promete">
        <ul className="container">
          {brandPromises.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section with-ox on-rose" aria-labelledby="linha-titulo">
        <Ox />
        <div className="container">
          <SectionHead
            titleId="linha-titulo"
            title="Do smash ao burger alto"
            action={
              <Link className="link" href="/blends">
                Comparar todos
              </Link>
            }
          />
          <BlendList linked />
        </div>
      </section>

      <section className="bleed on-dark" aria-labelledby="porque-titulo">
        <Photo
          className="bleed__photo"
          image={photos.medalhoesCrus}
          alt="Porções de carne bovina crua sobre papel, com sal e pimenta ao lado"
          sizes={imageSizes.bleed}
        />
        <div className="bleed__text with-ox stack">
          <Ox />
          <h2 className="h1" id="porque-titulo">
            Hambúrguer bom não pode depender da sorte do dia.
          </h2>
          <p className="lead">
            A gente cuida da carne, na ficha e na balança. Você cuida do pão, do molho e da fila na porta.
          </p>
          <Link className="btn btn--ghost" href="/hamburguerias">
            Como funciona
          </Link>
        </div>
      </section>

      <section className="section on-white" aria-labelledby="processo-titulo">
        <div className="container">
          <SectionHead
            titleId="processo-titulo"
            title="Do corte à sua chapa"
            action={
              <Link className="link" href="/qualidade">
                Ver o processo completo
              </Link>
            }
          />
          <Steps items={processSteps} />
        </div>
      </section>

      <section className="section with-ox with-ox--left on-rose" aria-labelledby="conta-titulo">
        <Ox />
        <div className="container">
          <h2 className="h3" id="conta-titulo">
            Faça a conta antes de acender a chapa
          </h2>
          <QuickCost />
        </div>
      </section>

      <CtaBand burger={cutouts.triplo} />
    </main>
  );
}
