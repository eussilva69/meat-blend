import Link from 'next/link';
import { footerBlends, footerNav, privacyLink, type NavItem } from '@/content/nav';
import { mailtoLink, site, waLink, waMessages } from '@/content/site';
import { withMarkers } from '@/lib/markers';
import { BrandLogo } from './BrandLogo';
import { CurrentYear } from './CurrentYear';
import { NewTab } from './NewTab';
import { Ox } from './Ox';

const buildYear = new Date().getFullYear();

function LinkColumn({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div>
      <h2 className="site-footer__title">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Rodapé do site (todas as páginas, exceto a landing page). */
export function Footer() {
  return (
    <footer className="site-footer with-ox on-dark">
      <Ox />
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <BrandLogo alt={site.nameLower} width={190} height={78} />
            <p>Blend de carne bovina pra hamburgueria. Peso exato, entregue congelado.</p>
          </div>
          <LinkColumn title="Site" items={footerNav} />
          <LinkColumn title="Blends" items={footerBlends} />
          <div>
            <h2 className="site-footer__title">Contato</h2>
            <ul>
              <li>
                <a href={waLink(waMessages.greeting)} target="_blank" rel="noopener">
                  WhatsApp {site.phoneDisplay}
                  <NewTab />
                </a>
              </li>
              <li>
                <a href={mailtoLink}>{site.email}</a>
              </li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener">
                  Instagram {site.instagram.handle}
                  <NewTab />
                </a>
              </li>
              <li>{site.address.city}</li>
              <li>{site.hours.short}</li>
            </ul>
          </div>
        </div>
        <div className="site-footer__legal">
          <p>
            © <CurrentYear buildYear={buildYear} /> {site.name}. CNPJ {site.cnpj}. Registro{' '}
            {withMarkers(site.sanitaryRegistration)}.
          </p>
          <Link href={privacyLink.href}>{privacyLink.label}</Link>
        </div>
        <p className="site-footer__sign" aria-hidden="true">
          exclusiva / rigorosa / segura
        </p>
      </div>
    </footer>
  );
}
