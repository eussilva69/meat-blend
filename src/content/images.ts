/**
 * Registro das imagens em `public/img`. As dimensões são as do arquivo original
 * (usadas pelo next/image para reservar espaço e gerar o srcset).
 *
 * As fotos são PROVISÓRIAS (Unsplash). Ao trocar por fotos reais, mantenha o nome do
 * arquivo e atualize `width`/`height` aqui se a proporção mudar.
 */
export type ImageAsset = {
  src: string;
  width: number;
  height: number;
};

const photo = (file: string, width: number, height: number): ImageAsset => ({
  src: `/img/fotos/${file}`,
  width,
  height,
});

const brand = (file: string, width: number, height: number): ImageAsset => ({
  src: `/img/marca/${file}`,
  width,
  height,
});

/**
 * Fotos usadas nas páginas, em JPEG de 1200 px. Cada uma tem variantes WebP
 * `<nome>-480/-800/-1200.webp` para a exportação estática (src/lib/imageLoader.ts);
 * no modo servidor o next/image gera os tamanhos sozinho.
 */
export const photos = {
  /** Home */
  medalhoesCrus: photo('medalhoes-crus.jpg', 1200, 1500),
  /** Para hamburguerias */
  burgersTrio4x3: photo('burgers-trio-4x3.jpg', 1200, 900),
  /** Qualidade */
  medalhoesCrus4x3: photo('medalhoes-crus-4x3.jpg', 1200, 900),
  carneGelo: photo('carne-gelo.jpg', 1200, 1500),
  /** A marca */
  cortesCrus: photo('cortes-crus.jpg', 1200, 1500),
} as const;

/** Burgers recortados (WebP com fundo transparente), com as mesmas variantes de tamanho. */
export const cutouts = {
  smash: photo('recorte-smash.webp', 1079, 780),
  duplo: photo('recorte-duplo.webp', 901, 649),
  classico: photo('recorte-classico.webp', 866, 707),
  triplo: photo('recorte-triplo.webp', 902, 847),
  gourmet: photo('recorte-gourmet.webp', 889, 706),
} as const;
export const brandImages = {
  logotipoCreme: brand('logotipo-creme.svg', 2002, 822),
  logotipoVermelho: brand('logotipo-vermelho.svg', 2002, 822),
} as const;

export const ogImage = {
  src: '/img/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Logotipo meat blend e a frase “O blend que vira assinatura da sua casa” ao lado de um hambúrguer duplo à frente do boi da marca',
} as const;
