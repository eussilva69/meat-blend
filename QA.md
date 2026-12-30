# Conferência do site

Última conferência: 30/12/2026, no build de produção (`npm run build` e `npm start`).

## O que foi verificado

| Verificação | Resultado |
|---|---|
| Tipos (`npx tsc --noEmit`) e lint | Sem erros |
| Testes de unidade (`npm test`) | 35 de 35 |
| Build para servidor e exportação estática | Concluídos |
| 10 páginas (com a 404) em 7 larguras, de 320 a 1920 px | 70 de 70 sem estouro lateral, com alvos de toque de 44 px ou mais |
| Acessibilidade com axe (WCAG 2.2 AA), em 375 e 1021 px | Nenhuma violação |
| Conta rápida → simulador → formulário | Preço, gramatura, volume e mensagem chegam preenchidos |
| Formulário vazio | Um erro por campo e foco no primeiro |
| Envio com a janela liberada e bloqueada | Aviso certo nos dois casos, com e-mail como alternativa |
| Edição depois do envio | O aviso antigo some |
| Menu do celular | Abre, trava a rolagem e fecha com Esc |

O envio foi testado sem abrir o WhatsApp de verdade: o número ainda é provisório.

## O que falta conferir

- Pedido real chegando ao WhatsApp, depois de cadastrar o número.
- Safari e Firefox. Neles o canto cortado dos botões vira um canto reto, como previsto.
- Dados, fotos e receitas com o cliente: `npm run pendencias`.
