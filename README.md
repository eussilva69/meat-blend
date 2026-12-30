# Meat Blend: site e landing page

Site institucional e landing page de captação da Meat Blend, fornecedora de blends de carne bovina para hamburguerias. O objetivo do site é um só: levar quem visita a **pedir amostra ou tabela de preços pelo WhatsApp**.

Next.js 16 (App Router, Turbopack), React 19, TypeScript estrito e CSS puro. Todas as páginas são estáticas e não há back-end: os formulários abrem o WhatsApp com a mensagem pronta.

## Como rodar

Node.js 22.18 ou mais novo.

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # build de produção
npm start           # serve o build
npm run typecheck   # tipos de rota + tsc
npm run lint
npm test            # testes de unidade (Vitest)
npm run pendencias  # o que falta confirmar com o cliente antes de publicar
```

## Antes de publicar

`npm run pendencias` lista tudo o que falta e onde editar. Enquanto o WhatsApp em `src/content/site.ts` for `5500000000000`, **nenhum pedido chega**.

- Dados da empresa: `src/content/site.ts`.
- Perguntas em aberto (preço da amostra, pedido mínimo, prazos, pagamento): `src/content/pendencias.ts`.
- Perguntas do FAQ com `draft: true` ficam guardadas em `src/content/faq.ts` e não são publicadas. Preencha a resposta e apague o `draft`.
- As fotos de `public/img/fotos/` são provisórias (Unsplash). Mantenha os nomes ao trocar; se a proporção mudar, atualize `src/content/images.ts`.
- Não use ® no logotipo até o registro no INPI ser concedido.

## Rotas

| Rota | Papel |
|---|---|
| `/` | Proposta, linha de blends, processo e conta rápida de custo |
| `/blends` | Tabela comparativa, ficha de cada blend, sob medida, formatos e dicas de chapa |
| `/simulador` | Custo da carne por burger e por mês; leva o resultado para o formulário |
| `/hamburguerias` | O que muda na operação, como funciona o fornecimento e FAQ |
| `/qualidade` | Processo, cadeia de frio, etiqueta e armazenamento |
| `/sobre` | A marca e seus valores |
| `/contato` | Formulário de amostra e tabela de preços |
| `/amostra` | Landing page de campanha, sem menu |
| `/privacidade` | Política de privacidade |
| `/blend` | Redireciona para `/blends` |

`/sitemap.xml` e `/robots.txt` saem de `src/content/pages.ts`.

## Onde editar

| Quero mudar | Arquivo |
|---|---|
| Contatos, CNPJ, domínio, mensagens dos botões de WhatsApp | `src/content/site.ts` |
| Blends: cortes, gordura, gramaturas, textos, foto | `src/content/blends.ts` |
| Perguntas frequentes | `src/content/faq.ts` |
| Campos e textos dos formulários | `src/content/forms.ts` |
| Menu e rodapé | `src/content/nav.ts` |
| Títulos e descrições para o Google | `src/content/pages.ts` |
| Vantagens, comparativo, etiqueta | `src/content/benefits.ts` |
| Etapas, passos e dicas | `src/content/process.ts` |
| Valores iniciais do simulador | `src/content/calculator.ts` |
| Cores, fontes e espaçamentos | `src/styles/tokens.css` |

Títulos de seção e parágrafos ficam no `page.tsx` de cada rota.

## Como a interface é montada

**Cor por contexto.** Cada seção recebe `on-white`, `on-rose`, `on-red` ou `on-dark`. Essas classes definem fundo, texto, linha, botão e foco; os componentes usam só essas variáveis e nunca escolhem uma cor direto.

**A marca nos fundos.** Tudo vem do guia visual do cliente e é decorativo (fora da leitura de tela):

| Elemento | Onde está | Uso |
|---|---|---|
| Boi ampliado | `Ox.tsx` + classe `with-ox` na seção (`with-ox--left` sai pela esquerda) | Marca-d'água, cortada pela borda. A cor vem de `--trace` |
| Selo redondo | `Stamp.tsx` | No máximo um por tela. Não é selo de inspeção: nunca escreva SIF nele |
| Monograma mB | `Monogram.tsx` | Só no blend sob medida e em `/sobre` |
| Etiqueta vermelha com o boi | `.photo::after` e `.bleed__photo::after` | Automática em toda foto |
| Barra `/` | Passos, listas, faixa da home e rodapé | Vem da assinatura "exclusiva / rigorosa / segura" |
| Burger recortado | `cutouts` em `src/content/images.ts` | WebP com fundo transparente e variantes 480, 800 e 1200 |

Alterne seções com e sem boi: em todas, ele deixa de marcar. O texto usa linguagem de chapa ("casa cheia", "na boca da chapa"), em frases curtas.
**Estilos** em `src/styles/`, do geral para o específico: `tokens`, `base`, `layout`, `components`, `forms`, `pages`.

**No navegador** rodam só `Header`, `QuickCost`, `CostSimulator`, `WhatsAppForm`, `MobileCta`, `CurrentYear` e `VisitTracker`. O resto é Server Component.

## Formulários

`WhatsAppForm` valida os campos, monta a mensagem e abre `wa.me`. Se o navegador bloquear a janela, aparece um botão para abrir a mensagem; o e-mail é sempre uma alternativa.

- Pré-preenchimento por link: `/contato?blend=Smash`, `?volume=De 500 a 1.500`, `?mensagem=…`.
- A mensagem leva a origem da campanha (UTMs) e a página anterior.
- Para enviar a um CRM ou e-mail, troque o `handleSubmit` em `src/components/WhatsAppForm.tsx`.

## Publicação

**Vercel ou servidor Node:** `npm run build` e `npm start`. Sem variáveis de ambiente. Os cabeçalhos de segurança (inclusive a CSP) estão em `next.config.ts`; ao instalar analytics ou pixel, libere o domínio lá, ou o navegador bloqueia o script.

**Hospedagem comum (cPanel, FTP):** gera a pasta `out/`, com URLs terminadas em barra e imagens WebP prontas. Configure na hospedagem a página 404 (`/404.html`) e os cabeçalhos de segurança.

```powershell
$env:STATIC_EXPORT='1'; npm run build; Remove-Item Env:STATIC_EXPORT
```
