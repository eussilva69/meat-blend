# CONTEXTO_PROJETO.md — Meat Blend

## 1. Identificação do Projeto
- **Nome Comercial:** Meat Blend
- **Descrição:** Fornecedora e distribuidora B2B de blends de carne bovina para hamburguerias, dark kitchens, food trucks e restaurantes. Oferece cortes selecionados, moagem controlada, porcionamento em gramatura exata e desenvolvimento de receitas sob medida com exclusividade.
- **Mercado Inicial:** Brasil (food service B2B).
- **Repositório:** `D:\PROJETOS CLAUDE\MEAT BLEND`
- **Valores da Marca:** Exclusiva / Rigorosa / Segura.

---

## 1.1 MAPEAMENTO DE PASTAS & ARQUIVOS-CHAVE (MIRA A LASER)

> **ATENÇÃO IA:** Consulte esta tabela antes de realizar qualquer busca no repositório. Nunca faça varreduras cegas de pastas; acesse diretamente os caminhos mapeados abaixo:

| Diretório / Caminho | Finalidade / O que contém | Arquivos e Pontos de Entrada Críticos |
|---|---|---|
| `src/app/` | Rotas (`(site)` e `(lp)`), layouts, fontes, sitemap e robots | `layout.tsx`, `globals.css`, `not-found.tsx` |
| `src/content/` | FONTE ÚNICA de textos e dados | `site.ts`, `blends.ts`, `faq.ts`, `forms.ts`, `pages.ts`, `images.ts`, `pendencias.ts` |
| `src/components/` | Componentes de interface (subpasta `lp` = landing page) | `Ox.tsx`, `Stamp.tsx`, `Monogram.tsx`, `BlendList.tsx`, `CostSimulator.tsx`, `WhatsAppForm.tsx`, `Header.tsx` |
| `src/lib/` | Regras puras e integrações | `cost.ts`, `whatsapp.ts`, `attribution.ts`, `metadata.ts`, `schema.ts` |
| `src/styles/` | CSS puro, do geral ao específico | `tokens.css`, `base.css`, `layout.css`, `components.css`, `forms.css`, `pages.css` |
| `scripts/` | `pendencias.mjs` (o que falta para publicar) | |
| `tests/` | Testes de unidade (Vitest) | `cost`, `whatsapp`, `content` |
| `public/` | Fotos, marca, favicons e imagem de compartilhamento | `img/fotos`, `img/marca` |
| Raiz (`./`) | Configuração | `package.json`, `next.config.ts`, `vitest.config.mts` |

## 2. Decisões Arquiteturais e Stack
- **Arquitetura Next.js Padrão (App Router):**
  - Next.js 16.5.3 (App Router + Turbopack), React 19, TypeScript 6 estrito, ESLint 9, Vitest. TypeScript 7 e ESLint 10 ainda não são aceitos pelo `eslint-config-next`.
  - Todas as páginas são estáticas. `STATIC_EXPORT=1 npm run build` exporta para `out/`.
- **Design System e Estilos:**
  - Cor por contexto: `on-white`, `on-rose`, `on-red`, `on-dark` definem as variáveis que os componentes usam. O vermelho da marca (`#CD3B44`) e o grafite `#232629` dominam; creme `#EBE4E2`, preto e branco apoiam.
  - Elementos de marca: **boi ampliado** como marca-d'água (`Ox.tsx`, classe `with-ox`), **selo** redondo (`Stamp.tsx`, no máximo um por tela; nunca imitar selo de inspeção), **mB** no sob medida (`Monogram.tsx`), etiqueta do boi nas fotos, barra `/` e burgers recortados. O cliente rejeitou grafismo abstrato (o antigo "disco de grãos") e visual simples demais.
  - Texto: linguagem de hamburgueria, frases curtas, sem promessa que não dê para provar.
  - Evitar: sobretítulos em caixa-alta, faixas correndo, grades de cards com ícone, setas em botões, palavra colorida no meio do título, animação de entrada em toda seção.
  - Exo (títulos e números) e Hanken Grotesk (texto), locais em WOFF2.
- **Rotas e Páginas Principais:**
  - Portal Institucional:
    - `/`: proposta, linha de blends, processo e conta rápida de custo.
    - `/blends`: tabela comparativa, fichas, sob medida, formatos e dicas de chapa.
    - `/simulador`: custo da carne por burger e por mês; leva o resultado ao formulário.
    - `/hamburguerias`: operação, fornecimento e FAQ.
    - `/qualidade`: processo, cadeia de frio, etiqueta e armazenamento.
    - `/sobre`: marca e valores.
    - `/contato#pedir-amostra`: formulário de amostra e tabela de preços.
    - `/privacidade`: Política de privacidade e tratamento de dados.
    - `/not-found`: Página 404 personalizada sem indexação.
  - Landing Page de Conversão:
    - `/amostra`: LP focada em teste na chapa e solicitação de kit para donos de hamburgueria.

## 3. SEO, Performance e Acessibilidade
- **Dados Estruturados (JSON-LD):** Implementados em `src/lib/schema.ts` (`Organization`, `WebSite`, `BreadcrumbList` e `FAQPage`).
- **Mídia Responsiva:** Imagens de produtos e processos em formato WebP com variantes de 480w, 800w e 1200w via `next/image`.
- **Dados pendentes:** `npm run pendencias` lista tudo. Perguntas do FAQ sem resposta confirmada ficam com `draft: true` e não são publicadas. `withMarkers()` marca na tela os poucos dados provisórios que restam (registro sanitário).
- **Regulatório:** Costela 77/23 fica perto do limite de gordura do RTIQ de hambúrguer (Portaria SDA/MAPA 724/2022); o responsável técnico precisa validar. Cocção de 70 °C conforme a RDC 216/2004.
- **Segurança:** CSP e demais cabeçalhos em `next.config.ts` (modo servidor). Analytics ou pixel exigem liberar o domínio ali.

## 4. Integração e Fluxo de Conversão
- **Formulário Honesto via WhatsApp:** Implementado em `WhatsAppForm.tsx` com validações no cliente, modal "Falta só um passo", mecanismo de retry para bloqueadores de pop-up e fallback via link direto `mailto:`.
- **Mobile Sticky CTA:** Barra fixa inferior (`SiteMobileCta.tsx` / `MobileCta.tsx`). Aparece quando a abertura com botão (`data-hero`) sai da tela; não existe em `/contato`.

## 5. Scripts e Comandos de Operação (executados na raiz)
- `npm run dev`: Ambiente de desenvolvimento Next.js (porta 3000).
- `npm run build`: Build de produção otimizado do Next.js.
- `STATIC_EXPORT=1 npm run build`: Exportação estática para a pasta `out/` (SSG puro).
- `npm run start`: Inicia o servidor de produção do Next.js.
- `npm run lint`: Validação ESLint.
- `npm run typecheck`: Verificação estrita de tipagem TypeScript sem emissão.
- `npm test`: Testes de unidade (Vitest).
- `npm run pendencias`: O que falta confirmar antes de publicar.

## 6. Governança e Regras da Frota
- Todas as 114 skills e 80 agentes do Kit Base Antigravity estão instalados em `.agents/skills`, `.claude/skills` e subpastas de agentes.
- Seguir as invariantes de `AI_RULES.md` e consultar `GUIA_TECNICO_DETALHADO.md` quando necessário.
