import Link from 'next/link';
import { CtaBand } from '@/components/CtaBand';
import { Faq } from '@/components/Faq';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { NewTab } from '@/components/NewTab';
import { PageHero } from '@/components/PageHero';
import { Photo } from '@/components/Photo';
import { SectionHead } from '@/components/SectionHead';
import { Steps, TextList } from '@/components/Steps';
import { benefits } from '@/content/benefits';
import { faqHamburguerias } from '@/content/faq';
import { cutouts, photos } from '@/content/images';
import { sampleHref } from '@/content/nav';
import { pages } from '@/content/pages';
import { howItWorksSteps } from '@/content/process';
import { waLink, waMessages } from '@/content/site';
import { imageSizes } from '@/lib/imageSizes';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumb, faqPage } from '@/lib/schema';

export const metadata = buildMetadata(pages.hamburguerias);

export default function HamburgueriasPage() {
  return (
    <main id="conteudo">
      <JsonLd data={breadcrumb(pages.hamburguerias.crumb, pages.hamburguerias.path)} />
      <JsonLd data={faqPage(faqHamburguerias)} />

      <PageHero
        tone="on-dark"
        title="Casa cheia. Blend no padrão."
        lead="Pra hamburgueria, dark kitchen, food truck e restaurante: o mesmo burger todo dia, com custo conhecido e entrega programada."
        actions={
          <>
            <Link className="btn" href={sampleHref}>
              Pedir amostra
            </Link>
            <Link className="btn btn--ghost" href="/simulador">
              Simular o custo
            </Link>
          </>
        }
        media={
          <div className="trio">
            <Photo className="" image={cutouts.triplo} alt="" sizes={imageSizes.shelf} priority />
            <Photo className="" image={cutouts.classico} alt="" sizes={imageSizes.shelf} priority />
            <Photo
              className=""
              image={cutouts.smash}
              alt="Três hambúrgueres de estilos diferentes, com o smash duplo à frente"
              sizes={imageSizes.half}
              priority
            />
          </div>
        }
      />

      <section className="section on-white" aria-labelledby="muda-titulo">
        <div className="container split split--top">
          <div className="stack sticky">
            <h2 className="h1" id="muda-titulo">
              O que muda na cozinha e no caixa
            </h2>
            <Photo
              image={photos.burgersTrio4x3}
              alt="Três hambúrgueres lado a lado em uma tábua com batatas fritas e molhos"
              sizes={imageSizes.half}
            />
          </div>
          <TextList items={benefits} />
        </div>
      </section>

      <section className="section on-rose" aria-labelledby="como-titulo">
        <div className="container">
          <SectionHead titleId="como-titulo" title="Do primeiro papo ao pedido toda semana" />
          <Steps items={howItWorksSteps} />
        </div>
      </section>

      <section className="section on-white" aria-labelledby="faq-titulo">
        <div className="container split split--top">
          <div className="stack">
            <h2 className="h2" id="faq-titulo">
              Perguntas de quem está na chapa
            </h2>
            <p>Ficou faltando a sua? Chama no WhatsApp.</p>
            <div className="actions">
              <a className="btn btn--ghost" href={waLink(waMessages.question)} target="_blank" rel="noopener">
                <Icon name="wa" />
                Tirar dúvida
                <NewTab />
              </a>
            </div>
          </div>
          <Faq items={faqHamburguerias} />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
