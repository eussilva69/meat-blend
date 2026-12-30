/**
 * Lista o que falta antes de publicar: dados provisórios de src/content/site.ts e perguntas
 * em aberto de src/content/pendencias.ts. Sai com código 1 se houver algo que bloqueia.
 *
 * Uso: npm run pendencias (Node 22.18 ou mais novo, que lê TypeScript direto)
 */
import { pendencies } from '../src/content/pendencias.ts';
import { site } from '../src/content/site.ts';

const PLACEHOLDER = /0{4,}|0{2}\.0{3}|\[|Exemplo|Cidade – UF/;

const flatten = (value, path) =>
  typeof value === 'object'
    ? Object.entries(value).flatMap(([key, inner]) => flatten(inner, `${path}.${key}`))
    : [[path, String(value)]];

const placeholders = flatten(site, 'site').filter(([, value]) => PLACEHOLDER.test(value));

const print = (title, lines) => {
  if (lines.length) console.log(`\n${title}\n${lines.map((line) => `  - ${line}`).join('\n')}`);
};
const byLevel = (level) =>
  pendencies.filter((item) => item.level === level).map((item) => `${item.what}\n    ${item.where}`);

print(
  'Dados provisórios em src/content/site.ts (bloqueiam a publicação)',
  placeholders.map(([path, value]) => `${path} = ${value}`),
);
print('Bloqueiam a publicação', byLevel('bloqueia'));
print('Custam conversão', byLevel('conversao'));
print('Detalhes', byLevel('detalhe'));

const blocking = placeholders.length + byLevel('bloqueia').length;
console.log(`\n${blocking} itens bloqueiam a publicação; ${pendencies.length + placeholders.length} no total.`);
process.exitCode = blocking ? 1 : 0;
