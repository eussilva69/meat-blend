import Link from 'next/link';
import { blendContactHref, type CustomBlend, type StandardBlend } from '@/content/blends';
import { imageSizes } from '@/lib/imageSizes';
import { Monogram } from './Monogram';
import { Ox } from './Ox';
import { Photo } from './Photo';

/** Ficha de um blend da linha em /blends. `tone` = cor do painel do burger. */
export function BlendSheet({ blend, tone }: { blend: StandardBlend; tone: 'on-red' | 'on-dark' }) {
  return (
    <article className="sheet" id={blend.slug} aria-labelledby={`${blend.slug}-titulo`}>
      <div className={`sheet__media ${tone}`}>
        <Ox />
        <span className="ratio" aria-hidden="true">
          {blend.lean}/{blend.fat}
        </span>
        <Photo className="sheet__burger" image={blend.image} alt={blend.image.alt} sizes={imageSizes.half} />
      </div>
      <div className="sheet__body">
        <header>
          <h2 className="h1" id={`${blend.slug}-titulo`}>
            {blend.name}
          </h2>
          <p className="sheet__cuts">{blend.cuts}</p>
        </header>
        <p>{blend.description}</p>
        <dl className="specs">
          <div>
            <dt>Receita</dt>
            <dd>
              {blend.lean}% carne, {blend.fat}% gordura
            </dd>
          </div>
          <div>
            <dt>Gramaturas</dt>
            <dd className="weights">
              {blend.weights.map((grams) => (
                <span key={grams}>{grams} g</span>
              ))}
            </dd>
          </div>
          <div>
            <dt>Formato</dt>
            <dd>{blend.format}</dd>
          </div>
          <div>
            <dt>Ideal para</dt>
            <dd>{blend.idealFor}</dd>
          </div>
        </dl>
        <Link className="btn" href={blendContactHref(blend)}>
          Pedir amostra do blend {blend.name}
        </Link>
      </div>
    </article>
  );
}

/** Bloco do blend sob medida, no fim de /blends. */
export function CustomSheet({ blend }: { blend: CustomBlend }) {
  return (
    <section className="section on-red with-ox" id={blend.slug} aria-labelledby={`${blend.slug}-titulo`}>
      <Monogram />
      <div className="container split">
        <div className="stack">
          <h2 className="display" id={`${blend.slug}-titulo`}>
            {blend.name}
          </h2>
          <p className="lead">{blend.description}</p>
          <div className="actions">
            <Link className="btn" href={blendContactHref(blend)}>
              {blend.ctaLabel}
            </Link>
          </div>
        </div>
        <dl className="specs">
          {blend.specs.map((spec) => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
