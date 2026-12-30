/** Contorno oficial do isotipo (public/img/marca/isotipo-*.svg) em uma grade de 96. */
const SHAPE =
  'M74.529,24.273l13.125,-2.188l1.485,8.908l-5.109,0.852l-9.501,-7.572Zm-12.884,-10.268c5.649,-0.583 10.117,-5.199 10.428,-10.962l0.044,-0.807l9.018,0.487l-0.044,0.807c-0.405,7.496 -4.771,13.897 -11.02,17.191l-8.426,-6.716Zm-50.638,52.775c2.69,3.185 8.566,8.952 18.358,12.878c10.762,4.316 18.936,5.361 23.593,5.528l-1.806,-17.099l7.481,-4.737c2.762,-1.749 6.023,-2.542 9.28,-2.257l11.573,1.013l5.072,-9.873l-35.865,-28.582l-16.682,-0.381c-10.806,-0.247 -19.599,-8.773 -20.178,-19.505l-0.044,-0.801l9.014,-0.558l0.044,0.813c0.328,6.081 5.283,10.883 11.37,11.022l19.725,0.451l44.029,35.088l-11.226,21.851l-14.386,-1.259c-3.383,-0.295 -6.769,0.528 -9.637,2.344l2.175,20.596c0,-0 -16.915,2.74 -36.894,-5.272c-17.122,-6.866 -25.974,-21.34 -25.974,-21.34l20.451,-29.14l-15.266,2.002l-1.174,-8.954l21.204,-2.781l6.768,9.023l-0.337,0.48c-7.454,10.62 -18.519,26.388 -20.658,29.435l-0.01,0.015Zm43.075,-25.661c-10.538,7.508 -16.012,-2.076 -16.012,-2.076c10.453,-7.538 16.012,2.076 16.012,2.076Z';

/** Linha do meio do traço, da orelha ao chifre: guia a animação de desenho. */
const STROKE = 'M1 35.8L26.5 32.7 5.4 66.8Q23 88 59 90L56 70.4Q62 65.8 69 66L82.3 67 90.4 51.1 50.4 19.2 31.9 18.9Q16.8 17.6 16.3 1';

type OxProps = {
  className?: string;
  /** Desenha o traço uma vez, ao carregar. Use no máximo um por página (o id da máscara é fixo). */
  draw?: boolean;
};

/**
 * O boi da marca como grafismo: ampliado e cortado pela borda, como na capa do guia visual.
 * Decorativo. A cor vem de `--trace`, que muda com o fundo da seção (tokens.css).
 */
export function Ox({ className = 'ox', draw = false }: OxProps) {
  return (
    <svg className={className} viewBox="0 0 96 90" aria-hidden="true" focusable="false">
      {draw ? (
        <mask id="ox-traco" maskUnits="userSpaceOnUse" x="-6" y="-6" width="108" height="104">
          <path className="ox__stroke" d={STROKE} pathLength={1} fill="none" stroke="#fff" strokeWidth={13} />
          <rect className="ox__rest" x="-6" y="-6" width="108" height="104" fill="#fff" />
        </mask>
      ) : null}
      <path d={SHAPE} fill="currentColor" mask={draw ? 'url(#ox-traco)' : undefined} />
    </svg>
  );
}
