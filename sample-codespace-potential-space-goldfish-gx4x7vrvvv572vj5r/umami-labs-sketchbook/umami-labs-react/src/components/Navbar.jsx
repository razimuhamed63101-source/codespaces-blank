import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import wordmarkImg from '../assets/the-umami-labs-wordmark.png';
import { useContent } from '../content/store';

export default function Navbar() {
  const c = useContent();
  const NAV_ITEMS = c.site.nav.filter(item => item.to !== '/journey').map(item => item.to === '/approach' ? { ...item, label: 'Approach & Journey' } : item);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={() => setOpen(false)}>
          <img src={c.site.logoUrl || wordmarkImg} alt={c.site.name} />
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={`${item.to}-${item.label}`}>
                <NavLink to={item.to} className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <Link to="/contact" className="btn btn--primary navbar__desktop-cta">
            {c.site.navCtaLabel}
          </Link>
          <button
            type="button"
            className="navbar__hamburger"
            aria-label={open ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div className={`navbar__mobile ${open ? 'is-open' : ''}`}>
        <ul className="navbar__mobile-list">
          {NAV_ITEMS.map((item) => (
            <li key={`${item.to}-${item.label}`}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          {(c.site.mobileExtraNav || []).map((item) => (
            <li key={`x-${item.to}-${item.label}`}>
              <NavLink to={item.to} className="navbar__link" onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to="/contact" className="btn btn--primary" style={{ width: '100%' }} onClick={() => setOpen(false)}>
          {c.site.mobileCtaLabel}
        </Link>
      </div>
    </header>
  );
}
