import { describe, expect, it } from 'vitest';
import { site, waLink } from '@/content/site';
import { buildMailto, buildWhatsAppMessage } from '@/lib/whatsapp';

const form = (...entries: [string, string][]) => {
  const data = new FormData();
  entries.forEach(([name, value]) => data.append(name, value));
  return data;
};

describe('buildWhatsAppMessage', () => {
  it('segue a ordem dos campos, junta opções e ignora vazios', () => {
    const text = buildWhatsAppMessage(
      'Olá!',
      form(['nome', ' Ana '], ['volume', ''], ['blend', 'Clássico'], ['blend', 'Smash']),
      { nome: 'Nome', volume: 'Volume', blend: 'Blends' },
      [
        ['Origem', ''],
        ['Página', '/blends'],
      ],
    );
    expect(text).toBe('Olá!\n\n*Nome:* Ana\n*Blends:* Clássico, Smash\n*Página:* /blends');
  });
});

describe('links', () => {
  it('codifica a mensagem para não injetar parâmetros na URL', () => {
    const url = new URL(waLink('A & B?x=1#y\nç'));
    expect(url.host).toBe('wa.me');
    expect(url.pathname).toBe(`/${site.whatsapp}`);
    expect([...url.searchParams.keys()]).toEqual(['text']);
    expect(url.searchParams.get('text')).toBe('A & B?x=1#y\nç');
  });

  it('manda o mesmo texto por e-mail, sem os asteriscos', () => {
    const url = new URL(buildMailto('Pedido', '*Nome:* Ana & Cia'));
    expect(url.pathname).toBe(site.email);
    expect(url.searchParams.get('body')).toBe('Nome: Ana & Cia');
  });
});
