import { BlendList } from '@/components/BlendList';
import { CtaBand } from '@/components/CtaBand';
import { Faq } from '@/components/Faq';
import { CompareTable } from '@/components/lp/CompareTable';
import { Ox } from '@/components/Ox';
import { Photo } from '@/components/Photo';
import { SectionHead } from '@/components/SectionHead';
import { Stamp } from '@/components/Stamp';
import { Steps, TextList } from '@/components/Steps';
import { WhatsAppForm } from '@/components/WhatsAppForm';
import { lpHighlights, lpPains } from '@/content/benefits';
import { cutouts } from '@/content/images';
import { faqLp } from '@/content/faq';
import { lpForm } from '@/content/forms';
import { pages } from '@/content/pages';
import { lpSteps } from '@/content/process';
import { waMessages } from '@/content/site';
import { imageSizes } from '@/lib/imageSizes';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata(pages.amostra);

/** Landing page de captação (pedido de amostra): formulário na primeira dobra, sem menu do site. */
export default function AmostraPage() {
  return (
    <main id="conteudo">
      <section className="form-page with-ox on-red" data-hero="">
        <Ox />
        <div className="container form-page__grid">
          <div className="form-page__intro">
            <h1 className="display">Seu burger igual em todo pedido.</h1>
            <p className="lead">
              Blend bovino com a gordura certa e o peso exato, entregue congelado. Teste na sua chapa antes de fechar.
            </p>
            <ul className="list">
              {lpHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Photo className="form-page__burger" image={cutouts.smash} alt="" sizes={imageSizes.half} />
            <Stamp className="form-page__stamp" />
          </div>
          <div className="form-card" id="amostra">
            <h2 className="h3">Peça sua amostra</h2>
            <WhatsAppForm config={lpForm} />
          </div>
        </div>
      </section>

      <section className="section on-white" aria-labelledby="dores-titulo">
        <div className="container split split--top">
          <h2 className="h1" id="dores-titulo">
            Se isso acontece na sua cozinha, a culpa não é do chapeiro
          </h2>
          <TextList items={lpPains} />
        </div>
      </section>

      <section className="section on-rose" aria-labelledby="diferenca-titulo">
        <div className="container">
          <SectionHead titleId="diferenca-titulo" title="Moer na casa ou receber pronto" />
          <CompareTable />
        </div>
      </section>

      <section className="section on-white clip" aria-labelledby="linha-titulo">
        <div className="container">
          <SectionHead
            titleId="linha-titulo"
            title="Escolha por onde começar"
            lead="Não sabe qual? Conte a sua operação e a gente indica."
          />
          <BlendList />
        </div>
      </section>

      <section className="section with-ox on-dark" aria-labelledby="passos-titulo">
        <Ox />
        <div className="container">
          <SectionHead
            titleId="passos-titulo"
            title="Da amostra ao pedido"
            action={
              <a className="btn" href="#amostra">
                Pedir amostra
              </a>
            }
          />
          <Steps items={lpSteps} />
        </div>
      </section>

      <section className="section on-white" aria-labelledby="faq-titulo">
        <div className="container split split--top">
          <h2 className="h2" id="faq-titulo">
            Antes de pedir a amostra
          </h2>
          <Faq items={faqLp} />
        </div>
      </section>

      <CtaBand
        text="Teste com a sua equipe e descubra o blend que vai virar a assinatura da sua casa."
        href="#amostra"
        waText={waMessages.lpSample}
        burger={cutouts.triplo}
      />
    </main>
  );
}
