import Image from 'next/image';
import { brandImages } from '@/content/images';

type BrandLogoProps = {
  /** Texto alternativo ("" quando o link ao redor já tem aria-label). */
  alt?: string;
  /** Largura/altura dos atributos HTML (o CSS define o tamanho final). */
  width: number;
  height: number;
  /** Vermelho sobre fundo claro; creme sobre vermelho ou grafite. */
  color?: 'red' | 'cream';
  /** Logo do topo: carrega já (não é lazy). */
  eager?: boolean;
};

/** Logotipo oficial "meat blend" (SVG). */
export function BrandLogo({ alt = '', width, height, color = 'cream', eager = false }: BrandLogoProps) {
  const image = color === 'red' ? brandImages.logotipoVermelho : brandImages.logotipoCreme;
  return (
    <Image src={image.src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} unoptimized />
  );
}
