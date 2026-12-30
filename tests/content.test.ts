import { describe, expect, it } from 'vitest';
import { calculator } from '@/content/calculator';
import { blends, featuredBlends } from '@/content/blends';
import { faqHamburguerias, faqLp, faqMaster } from '@/content/faq';
import { contactForm } from '@/content/forms';
import { gramsList } from '@/lib/format';

describe('linha de blends', () => {
  it.each(featuredBlends.map((b) => [b.name, b] as const))('a receita do %s soma 100%%', (_, blend) => {
    expect(blend.lean + blend.fat).toBe(100);
  });
});

describe('conteúdo publicado', () => {
  it('não publica resposta com dado a confirmar', () => {
    [...faqHamburguerias, ...faqLp].forEach((q) => expect(q.answer.join()).not.toContain('['));
    faqMaster.filter((q) => q.answer.join().includes('[')).forEach((q) => expect(q.draft, q.id).toBe(true));
  });

  it('oferece no formulário todos os blends, para a pré-seleção por link funcionar', () => {
    const field = contactForm.rows.flat().find((f) => f.name === 'blend');
    expect(field && 'options' in field ? field.options : []).toEqual(blends.map((b) => b.name));
  });

  it('oferece no simulador as gramaturas da linha', () => {
    const weights = new Set(featuredBlends.flatMap((b) => b.weights));
    expect([...weights].sort((a, b) => a - b)).toEqual([...calculator.quickGrams]);
  });

  it('escreve a lista de gramaturas', () => {
    expect(gramsList([120, 150, 180])).toBe('120, 150 ou 180 g');
    expect(gramsList([80])).toBe('80 g');
  });
});
