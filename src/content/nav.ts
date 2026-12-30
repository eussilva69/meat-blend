import { blends, blendHref } from './blends';

export type NavItem = {
  href: string;
  label: string;
};

/** Destino de todo "Pedir amostra" do site: o formulário do Contato. */
export const sampleHref = '/contato#pedir-amostra';

/** Menu principal (cabeçalho do site). O Contato é o botão "Pedir amostra". */
export const mainNav: NavItem[] = [
  { href: '/blends', label: 'Blends' },
  { href: '/simulador', label: 'Simulador de custo' },
  { href: '/hamburguerias', label: 'Para hamburguerias' },
  { href: '/qualidade', label: 'Qualidade' },
  { href: '/sobre', label: 'A marca' },
];

/** Coluna "Site" do rodapé. */
export const footerNav: NavItem[] = [...mainNav, { href: '/contato', label: 'Contato' }];

/** Coluna "Blends" do rodapé. */
export const footerBlends: NavItem[] = blends.map((b) => ({ href: blendHref(b), label: b.name }));

export const privacyLink: NavItem = { href: '/privacidade', label: 'Política de privacidade' };
