import Image from 'next/image';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { Monogram } from '@/components/Monogram';
import { Ox } from '@/components/Ox';
import { PageHero } from '@/components/PageHero';
import { Photo } from '@/components/Photo';
import { valueRows } from '@/content/brand';
import { brandImages, photos } from '@/content/images';
import { pages } from '@/content/pages';
import { site } from '@/content/site';
import { imageSizes } from '@/lib/imageSizes';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumb } from '@/lib/schema';

export const metadata = buildMetadata(pages.sobre);

export default function SobrePage() {
  return (
    <main id="conteudo">
      <JsonLd data={breadcrumb(pages.sobre.crumb, pages.sobre.path)} />

      <PageHero
        tone="on-red"
        title={
          <>
            Carne é commodity. <br />
            Blend é assinatura.
          </>
        }
        lead="A Meat Blend desenvolve e produz blends de carne bovina para hamburguerias que levam o burger a sério."
      />

      <section className="section on-white" aria-labelledby="quem-titulo">
        <div className="container split">
          <div className="stack">
            <h2 className="h2" id="quem-titulo">
              Feita para somar à hamburgueria
            </h2>
            <p className="lead">
              O burger é a estrela do cardápio. A carne decide se ele brilha todo dia ou só de vez em quando.
            </p>
            <p>
              A gente cuida da parte menos glamourosa e mais importante: escolhe o corte, acerta a gordura, mói bem frio e
              pesa. Quem está na chapa recebe sempre a mesma carne. Quem está no caixa sabe quanto custa cada burger.
            </p>
          </div>
          <Photo
            image={photos.cortesCrus}
            alt="Dois cortes de carne bovina crua sobre tábua de madeira escura"
            sizes={imageSizes.half}
          />
        </div>
      </section>

      <section className="section with-ox on-rose" aria-label="Valores da marca">
        <Ox />
        <div className="container values">
          {valueRows.map((row) => (
            <div className="values__row" key={row.title}>
              <h2 className="display">{row.title}</h2>
              <div className="stack">
                <p className="lead">{row.lead}</p>
                <ul className="list">
                  {row.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section on-dark" aria-labelledby="simbolo-titulo">
        <div className="container split">
          <div className="marks">
            <div className="on-red">
              <Image src={brandImages.logotipoCreme.src} alt="Logotipo da Meat Blend" width={2002} height={822} unoptimized />
            </div>
            <div className="on-rose">
              <Ox className="marks__ox" />
            </div>
            <div className="marks__black">
              <Monogram className="marks__monogram" />
            </div>
          </div>
          <div className="stack">
            <h2 className="h2" id="simbolo-titulo">
              Um boi que não é igual aos outros
            </h2>
            <p>
              Quase toda marca de carne usa um boi, um touro ou um cutelo. A gente também quis o boi, mas desenhado do
              nosso jeito: um traço contínuo e geométrico, fácil de reconhecer na etiqueta da embalagem ou no letreiro.
            </p>
            <p>
              O nome vem em caixa-baixa de propósito. <strong>{site.nameLower}</strong> é uma marca próxima, que entra
              no dia a dia da cozinha.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
