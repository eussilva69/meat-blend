import Link from 'next/link';
import { privacyLink } from '@/content/nav';
import { site } from '@/content/site';
import { withMarkers } from '@/lib/markers';
import { CurrentYear } from '../CurrentYear';
import { NewTab } from '../NewTab';

const buildYear = new Date().getFullYear();

/** Rodapé mínimo da landing page (privacidade abre em nova aba). */
export function LpFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="container site-footer__legal">
        <p>
          © <CurrentYear buildYear={buildYear} /> {site.name}. CNPJ {site.cnpj}. Registro{' '}
          {withMarkers(site.sanitaryRegistration)}.
        </p>
        <nav aria-label="Links do rodapé">
          <Link href="/">Visitar o site</Link>
          <Link href={privacyLink.href} target="_blank" rel="noopener">
            {privacyLink.label}
            <NewTab />
          </Link>
        </nav>
      </div>
    </footer>
  );
}
