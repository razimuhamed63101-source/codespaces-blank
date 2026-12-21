import wordmarkImg from '../assets/the-umami-labs-wordmark.png';
import SmartLink from './SmartLink';
import { useContent } from '../content/store';

export default function Footer() {
  const { site } = useContent();
  const list = (items = []) =>
    items.filter(item => item.to !== '/journey').map((item, i) => (
      <li key={`${item.to}-${i}`}>
        <SmartLink to={item.to}>{item.to === '/approach' ? 'Our Process' : item.label}</SmartLink>
      </li>
    ));
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <img src={site.logoUrl || wordmarkImg} alt={site.name} className="footer__brand-mark" />
            <p>{site.description}</p>
            {(site.email || site.phone || site.address) && (
              <p style={{ marginTop: '0.75rem' }}>
                {site.email && <><a href={`mailto:${site.email}`}>{site.email}</a><br /></>}
                {site.phone && <><a href={`tel:${site.phone.replace(/\s+/g, '')}`}>{site.phone}</a><br /></>}
                {site.address}
              </p>
            )}
          </div>

          <div>
            <p className="footer__heading">{site.footerHeadingExplore}</p>
            <ul className="footer__list">{list(site.footerExplore)}</ul>
          </div>

          <div>
            <p className="footer__heading">{site.footerHeadingCompany}</p>
            <ul className="footer__list">{list(site.footerCompany)}</ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {site.legalName}. {site.tagline}</span>
          <a href="https://lumiodigital.store/" style={{ color: 'var(--ink-muted)' }}>
            Crafted by<br />
            <span style={{ color: 'var(--ink)', borderBottom: '1px solid var(--border-ink)' }}>Lumio Digital</span>
          </a>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            {(site.footerLegal || []).map((l, i) => (
              <SmartLink key={i} to={l.to}>{l.label}</SmartLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
