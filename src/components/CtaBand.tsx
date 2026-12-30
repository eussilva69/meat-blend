import Link from 'next/link';
import { cutouts, type ImageAsset } from '@/content/images';
import { sampleHref } from '@/content/nav';
import { waLink, waMessages } from '@/content/site';
import { imageSizes } from '@/lib/imageSizes';
import { Icon } from './Icon';
import { NewTab } from './NewTab';
import { Ox } from './Ox';
import { Photo } from './Photo';

type CtaBandProps = {
  title?: string;
  text?: string;
  /** Destino de "Pedir amostra" (na landing page, a âncora do formulário). */
  href?: string;
  waText?: string;
  burger?: ImageAsset;
};

/** Chamada final das páginas. */
export function CtaBand({
  title = 'Prove na sua chapa.',
  text = 'Conte como é a sua casa. A gente indica o blend e combina o envio da amostra.',
  href = sampleHref,
  waText = waMessages.sample,
  burger = cutouts.smash,
}: CtaBandProps) {
  return (
    <section className="cta-band with-ox on-red" aria-labelledby="cta-titulo">
      <Ox />
      <div className="container cta-band__inner">
        <div className="cta-band__text">
          <h2 className="display" id="cta-titulo">
            {title}
          </h2>
          <p className="lead">{text}</p>
          <div className="actions">
            <Link className="btn" href={href}>
              Pedir amostra
            </Link>
            <a className="btn btn--ghost" href={waLink(waText)} target="_blank" rel="noopener">
              <Icon name="wa" />
              Chamar no WhatsApp
              <NewTab />
            </a>
          </div>
        </div>
        <Photo className="cta-band__burger" image={burger} alt="" sizes={imageSizes.half} />
      </div>
    </section>
  );
}
