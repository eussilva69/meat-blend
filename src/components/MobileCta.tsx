'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { waLink } from '@/content/site';
import { Icon } from './Icon';

type MobileCtaProps = {
  /** Destino de "Pedir amostra" (site: /contato#pedir-amostra; LP: #amostra). */
  sampleHref: string;
  /** Mensagem pronta do botão de WhatsApp. */
  waText: string;
};

/** Abertura que já tem botão de ação: enquanto está na tela, a barra fica escondida. */
const HERO = '[data-hero]';

/**
 * Barra fixa de CTA no celular (≤ 640px; o CSS a esconde acima disso).
 * Aparece quando a abertura com botão sai da tela (ou já no início, se não houver); some com o
 * menu aberto ou com foco dentro de um formulário. Escondida = `inert` (fora do Tab).
 */
export function MobileCta({ sampleHref, waText }: MobileCtaProps) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(true);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (navRef.current) navRef.current.inert = hidden;
  }, [hidden]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const hero = document.querySelector(HERO);
    let heroOn = Boolean(hero);

    const sync = () => {
      const active = document.activeElement;
      setHidden(
        heroOn ||
          document.body.classList.contains('nav-open') ||
          Boolean(active && active.closest('form')),
      );
    };

    const start = window.setTimeout(sync, 0);
    const io = new IntersectionObserver((entries) => {
      heroOn = entries.at(-1)?.isIntersecting ?? false;
      sync();
    });
    if (hero) io.observe(hero);
    const onFocusOut = () => setTimeout(sync, 0);
    document.addEventListener('focusin', sync);
    document.addEventListener('focusout', onFocusOut);
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    return () => {
      window.clearTimeout(start);
      io.disconnect();
      mo.disconnect();
      document.removeEventListener('focusin', sync);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, [pathname]);

  const isHash = sampleHref.startsWith('#');

  return (
    <nav ref={navRef} className={hidden ? 'mobile-cta on-dark is-hidden' : 'mobile-cta on-dark'} aria-label="Ações rápidas">
      {isHash ? (
        <a className="btn" href={sampleHref}>
          Pedir amostra
        </a>
      ) : (
        <Link className="btn" href={sampleHref}>
          Pedir amostra
        </Link>
      )}
      <a className="btn btn--ghost" href={waLink(waText)} target="_blank" rel="noopener">
        <Icon name="wa" />
        <span className="sr-only">Chamar no WhatsApp (abre em nova aba)</span>
      </a>
    </nav>
  );
}
