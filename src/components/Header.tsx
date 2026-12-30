'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { mainNav, sampleHref } from '@/content/nav';
import { site, waLink, waMessages } from '@/content/site';
import { BrandLogo } from './BrandLogo';
import { NewTab } from './NewTab';
import { Ox } from './Ox';

/** Remove a barra final (export estático usa `/blends/`). */
const normalizePath = (path: string): string => (path.length > 1 ? path.replace(/\/+$/, '') : path);

/** O que fica atrás do menu aberto e deve sair do Tab e do leitor de tela. */
const BEHIND_MENU = 'main, footer, .skip-link';

/**
 * Cabeçalho do site. Até 1020px a navegação vira um painel em tela cheia: aria-expanded,
 * foco no 1º link ao abrir, conteúdo atrás `inert`, Escape fecha e devolve o foco.
 */
export function Header() {
  const pathname = normalizePath(usePathname() ?? '/');
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Trocou de rota: fecha o menu (ajuste de estado durante a renderização, sem efeito).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>(BEHIND_MENU);
    const desktop = window.matchMedia('(min-width: 1021px)');
    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      toggleRef.current?.focus();
    };

    document.body.classList.add('nav-open');
    behind.forEach((el) => {
      el.inert = true;
    });
    navRef.current?.querySelector('a')?.focus();
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);

    return () => {
      document.body.classList.remove('nav-open');
      behind.forEach((el) => {
        el.inert = false;
      });
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header on-dark">
      <div className="container site-header__bar">
        <Link className="brand" href="/" aria-label={`${site.name}: página inicial`} onClick={close}>
          <BrandLogo width={118} height={48} eager />
        </Link>
        <nav ref={navRef} className={open ? 'nav is-open' : 'nav'} id="nav" aria-label="Principal">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav__extra">
            <Link className="btn btn--block" href={sampleHref} onClick={close}>
              Pedir amostra
            </Link>
            <a href={waLink(waMessages.greeting)} target="_blank" rel="noopener">
              WhatsApp {site.phoneDisplay}
              <NewTab />
            </a>
          </div>
          <Ox />
        </nav>
        <Link className="btn btn--small site-header__cta" href={sampleHref} onClick={close}>
          Pedir amostra
        </Link>
        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
