import Link from 'next/link';
import { blendContactHref, blendHref, customBlend, featuredBlends } from '@/content/blends';
import { gramsList } from '@/lib/format';
import { imageSizes } from '@/lib/imageSizes';
import { Monogram } from './Monogram';
import { Photo } from './Photo';

/**
 * A linha na prateleira (home e landing page): a receita em número grande, o burger na frente
 * e uma faixa vermelha contínua como apoio. O "mB" marca o sob medida.
 * `linked`: cada item leva à ficha em /blends. Na landing page não há saída da página.
 */
export function BlendList({ linked = false }: { linked?: boolean }) {
  return (
    <>
      <ul className="shelf">
        {featuredBlends.map((blend) => (
          <li key={blend.slug}>
            <div className="shelf__art">
              <span className="ratio" aria-hidden="true">
                {blend.lean}/{blend.fat}
              </span>
              <Photo className="shelf__burger" image={blend.image} alt="" sizes={imageSizes.shelf} />
            </div>
            <h3>{linked ? <Link href={blendHref(blend)}>{blend.name}</Link> : blend.name}</h3>
            <p className="shelf__cuts">{blend.cuts}</p>
            <p>{blend.summary}</p>
            <p className="shelf__spec">
              {blend.lean}% carne, {blend.fat}% gordura
              <br />
              {gramsList(blend.weights)}
            </p>
          </li>
        ))}
      </ul>
      <div className="custom on-red">
        <Monogram />
        <div>
          <h3 className="h2">{customBlend.name}</h3>
          <p>{customBlend.summary}</p>
        </div>
        {linked ? (
          <Link className="btn" href={blendContactHref(customBlend)}>
            {customBlend.ctaLabel}
          </Link>
        ) : null}
      </div>
    </>
  );
}
