import type { NextConfig } from 'next';

/**
 * Dois modos de build:
 *
 * - Padrão (Node.js / Vercel): `npm run build` + `npm start`. O next/image gera WebP nos
 *   tamanhos de `deviceSizes` a partir dos JPEGs recortados de public/img/fotos.
 * - Exportação estática: `STATIC_EXPORT=1 npm run build` gera a pasta `out/` com HTML/CSS/JS
 *   puros, para hospedagem comum. Sem servidor de imagens, o loader de src/lib/imageLoader.ts
 *   aponta para as variantes WebP pré-geradas (`<nome>-480|800|1200.webp`).
 */
const isStaticExport = process.env.STATIC_EXPORT === '1';

const images: NextConfig['images'] = {
  formats: ['image/webp'],
  deviceSizes: [480, 800, 1200, 1600],
  imageSizes: [],
  ...(isStaticExport ? { loader: 'custom' as const, loaderFile: './src/lib/imageLoader.ts' } : {}),
};

/**
 * Cabeçalhos de segurança (só no modo servidor; na exportação estática, configure na hospedagem).
 * O site só carrega arquivos próprios. Ao instalar analytics ou pixel, libere o domínio em
 * `script-src` e `connect-src`. `unsafe-inline` é exigido pelos scripts de hidratação do Next.
 */
const isDev = process.env.NODE_ENV === 'development';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  `connect-src 'self'${isDev ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images,
  ...(isStaticExport
    ? { output: 'export' as const, trailingSlash: true }
    : { headers: async () => [{ source: '/:path*', headers: securityHeaders }] }),
};

export default nextConfig;
