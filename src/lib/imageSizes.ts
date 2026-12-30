/** Valores de `sizes` do next/image por contexto. Ajuste aqui se o layout mudar. */
export const imageSizes = {
  /** Burger da abertura da home. */
  hero: '(max-width: 860px) 92vw, 50vw',
  /** Metade da tela, sangrando até a borda. */
  bleed: '(max-width: 860px) 100vw, 50vw',
  /** Metade do container. */
  half: '(max-width: 860px) 92vw, 580px',
  /** Um de quatro burgers lado a lado. */
  shelf: '(max-width: 860px) 45vw, 300px',
} as const;
