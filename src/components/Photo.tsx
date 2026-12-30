import Image from 'next/image';
import type { ImageAsset } from '@/content/images';

type PhotoProps = {
  image: ImageAsset;
  alt: string;
  /** Valor de `sizes` (ver src/lib/imageSizes.ts). */
  sizes: string;
  className?: string;
  /** Foto da primeira dobra: carrega com prioridade. */
  priority?: boolean;
};

/** Foto do site. A classe `photo` corta o canto superior direito, no ângulo da testa do boi. */
export function Photo({ image, alt, sizes, className = 'photo', priority = false }: PhotoProps) {
  return (
    <figure className={className}>
      <Image
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </figure>
  );
}
