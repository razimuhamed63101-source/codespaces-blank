import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import wordmarkImg from '../assets/the-umami-labs-wordmark.png';
import { useContent } from '../content/store';

export default function Navbar() {
  const c = useContent();
  const NAV_ITEMS = c.site.nav.filter(item => item.to !== '/journey').map(item => item.to === '/approach' ? { ...item, label: 'Our Process' } : item);
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  function toggleTheme() {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setDark(next === 'dark');
    try {
      localStorage.setItem('umami-theme', next);
    } catch { /* Keep the selection for this visit. */ }
  }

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
          <button type="button" className="theme-toggle" aria-label="Dark mode"
            aria-pressed={dark} title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}>
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>
                : <path d="M20.5 14A8.6 8.6 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z" />}
            </svg>
          </button>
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
