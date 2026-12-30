import { site, waLink, waMessages } from '@/content/site';
import { BrandLogo } from '../BrandLogo';
import { Icon } from '../Icon';
import { NewTab } from '../NewTab';

/** Cabeçalho da landing page: logo SEM link (nenhuma saída acidental) e WhatsApp. */
export function LpHeader() {
  return (
    <header className="site-header on-dark">
      <div className="container site-header__bar">
        <span className="brand">
          <BrandLogo alt={site.nameLower} width={118} height={48} eager />
        </span>
        <a className="btn btn--ghost btn--small" href={waLink(waMessages.lpHeader)} target="_blank" rel="noopener">
          <Icon name="wa" />
          WhatsApp
          <NewTab />
        </a>
      </div>
    </header>
  );
}
