import { JsonLd } from '@/components/JsonLd';
import { NewTab } from '@/components/NewTab';
import { Ox } from '@/components/Ox';
import { WhatsAppForm } from '@/components/WhatsAppForm';
import { contactForm } from '@/content/forms';
import { pages } from '@/content/pages';
import { mailtoLink, site, waLink, waMessages } from '@/content/site';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumb } from '@/lib/schema';

export const metadata = buildMetadata(pages.contato);

export default function ContatoPage() {
  return (
    <main id="conteudo">
      <JsonLd data={breadcrumb(pages.contato.crumb, pages.contato.path)} />

      <section className="form-page with-ox on-dark">
        <Ox />
        <div className="container form-page__grid">
          <div className="form-page__intro">
            <h1 className="display">Peça sua amostra</h1>
            <p className="lead">
              Conte da sua hamburgueria. A gente responde no WhatsApp com o blend indicado, os preços e a entrega na sua
              região.
            </p>
          </div>

          <div className="form-card" id="pedir-amostra">
            <h2 className="h3">Amostra ou tabela de preços</h2>
            <WhatsAppForm config={contactForm} />
          </div>

          <div className="form-page__channels">
            <h2 className="h3">Prefere falar direto?</h2>
            <dl className="channels">
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={waLink(waMessages.greeting)} target="_blank" rel="noopener">
                    {site.phoneDisplay}
                    <NewTab />
                  </a>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={mailtoLink}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={site.instagram.url} target="_blank" rel="noopener">
                    {site.instagram.handle}
                    <NewTab />
                  </a>
                </dd>
              </div>
              <div>
                <dt>Atendimento</dt>
                <dd>{site.hours.long}</dd>
              </div>
              <div>
                <dt>Endereço</dt>
                <dd>
                  {site.address.street}, {site.address.city}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
