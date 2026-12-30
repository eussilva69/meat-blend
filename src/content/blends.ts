import type { UrlObject } from 'url';
import type { TextItem } from './benefits';
import { cutouts, type ImageAsset } from './images';

/**
 * Linha de blends. FONTE ÚNICA usada na home, em /blends (linhas e tabela-resumo), na
 * landing page, no rodapé e nas opções do formulário de contato.
 *
 * ⚠️ Cortes, % de gordura e gramaturas são PROPOSTAS a validar com o cliente.
 * Costela em 77/23 (gordura perto do limite do RTIQ de hambúrguer): a confirmar com o responsável técnico.
 */

type BlendBase = {
  /** Âncora em /blends (ex.: /blends#smash) */
  slug: string;
  name: string;
  /** Uma frase, para a lista da home e da landing page. */
  summary: string;
  /** Linha de cortes em /blends (ex.: "Acém + peito"). */
  cuts: string;
  /** Descrição longa em /blends. */
  description: string;
  /** Aparece na lista da home e da landing page. */
  featured: boolean;
};

export type StandardBlend = BlendBase & {
  kind: 'standard';
  /** Proporção carne/gordura, em %. */
  lean: number;
  fat: number;
  /** Gramaturas disponíveis, em gramas. */
  weights: number[];
  format: string;
  /** Formato curto, para a tabela-resumo. */
  formatShort: string;
  idealFor: string;
  image: ImageAsset & { alt: string };
};

export type CustomBlend = BlendBase & {
  kind: 'custom';
  /** Texto do botão em /blends. */
  ctaLabel: string;
  /** Especificações exibidas em /blends. */
  specs: { label: string; value: string }[];
  /** Colunas da tabela-resumo de /blends. */
  table: { cuts: string; ratio: string; weights: string; format: string };
};

export type Blend = StandardBlend | CustomBlend;

export const blends: Blend[] = [
  {
    kind: 'standard',
    slug: 'classico',
    name: 'Clássico',
    summary: 'O coringa da casa. Suculento, com gosto de carne de verdade.',
    cuts: 'Acém + peito',
    description:
      'O coringa da casa. Suculento, com gosto de carne de verdade, vai do cheeseburger ao combo do almoço.',
    lean: 80,
    fat: 20,
    weights: [120, 150, 180],
    format: 'Disco moldado, com papel intercalado',
    formatShort: 'Disco',
    idealFor: 'Burger clássico, ponto médio, 1,5 a 2 cm de altura',
    featured: true,
    image: { ...cutouts.classico, alt: 'Hambúrguer duplo com queijo, molho, alface e tomate' },
  },
  {
    kind: 'standard',
    slug: 'costela',
    name: 'Costela',
    summary: 'Mais gordura, mais sabor. Pra burger alto, daqueles que escorrem.',
    cuts: 'Costela + acém',
    description:
      'A gordura derrete na chapa e deixa o burger alto, macio e escorrendo. Pra quem quer um hambúrguer de respeito.',
    lean: 77,
    fat: 23,
    weights: [150, 180, 200],
    format: 'Disco moldado, com papel intercalado',
    formatShort: 'Disco',
    idealFor: 'Burgers altos, ponto rosado, cardápio premium',
    featured: true,
    image: { ...cutouts.triplo, alt: 'Hambúrguer alto, com três carnes, queijo e bacon' },
  },
  {
    kind: 'standard',
    slug: 'smash',
    name: 'Smash',
    summary: 'Bolinha pronta pra esmagar. Chapa fervendo, crosta em segundos.',
    cuts: 'Acém + costela, moagem fina',
    description:
      'Bolinha pronta pra esmagar. Na chapa fervendo, a crosta sai crocante e caramelizada em segundos. Feito pra noite de casa cheia.',
    lean: 80,
    fat: 20,
    weights: [80, 100],
    format: 'Bolinha porcionada',
    formatShort: 'Bolinha',
    idealFor: 'Smash simples, duplo ou triplo, delivery e alto volume',
    featured: true,
    image: { ...cutouts.duplo, alt: 'Smash burger duplo com queijo derretido e pão com gergelim' },
  },
  {
    kind: 'standard',
    slug: 'fraldinha',
    name: 'Fraldinha',
    summary: 'Gosto de churrasco, mordida macia. Pro burger autoral.',
    cuts: 'Fraldinha + costela + peito',
    description:
      'Gosto de churrasco, mordida macia e fibra delicada. Blend com personalidade, pro burger que leva o nome da casa.',
    lean: 78,
    fat: 22,
    weights: [150, 180],
    format: 'Disco moldado, com papel intercalado',
    formatShort: 'Disco',
    idealFor: 'Burgers autorais, ponto médio, pão brioche ou australiano',
    featured: true,
    image: {
      ...cutouts.gourmet,
      alt: 'Hambúrguer artesanal em pão rústico com queijo e folhas',
    },
  },
  {
    kind: 'custom',
    slug: 'sob-medida',
    name: 'Sob medida',
    summary: 'Corte, gordura, moagem e peso do seu jeito. A receita é da sua casa, e só dela.',
    cuts: 'A receita é sua',
    description:
      'Quer um burger que ninguém mais tem? A gente acerta corte, gordura, moagem e peso com você, testando na sua chapa. Aprovou, a receita é só sua.',
    specs: [
      { label: 'Cortes', value: 'Definidos com você' },
      { label: 'Gordura', value: 'Do magro ao bem suculento' },
      { label: 'O que você recebe', value: 'Receita exclusiva, ficha técnica e testes na sua chapa' },
    ],
    table: {
      cuts: 'Definidos com você',
      ratio: 'Do magro ao suculento',
      weights: 'Sob medida',
      format: 'Disco, bolinha ou granel',
    },
    featured: false,
    ctaLabel: 'Desenvolver meu blend',
  },
];

/** Blends de linha exibidos na lista (home e landing page). */
export const featuredBlends = blends.filter((b): b is StandardBlend => b.kind === 'standard' && b.featured);

/** O blend sob medida (fim da lista e de /blends). */
export const customBlend = blends.find((b): b is CustomBlend => b.kind === 'custom')!;

/** Link para o blend na página /blends. */
export const blendHref = (blend: Pick<Blend, 'slug'>): string => `/blends#${blend.slug}`;

/** Link para o formulário de contato com o blend pré-selecionado. */
export const blendContactHref = (blend: Pick<Blend, 'name'>): UrlObject => ({
  pathname: '/contato',
  query: { blend: blend.name },
  hash: 'pedir-amostra',
});

/** Formatos de entrega (seção "Formatos" de /blends). */
export const formats: TextItem[] = [
  {
    title: 'Disco moldado',
    text: 'Prensado no diâmetro certo e separado por papel, pra não grudar.',
  },
  {
    title: 'Bolinha smash',
    text: 'Bolinhas de 80 g ou 100 g, prontas pra esmagar na hora do pico.',
  },
  {
    title: 'A granel',
    text: 'Pacotes de 1 kg ou 2,5 kg, pra quem modela o burger na casa.',
  },
];
