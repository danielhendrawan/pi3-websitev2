import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { CMS_PORTAL_URL } from '../data/showcaseData';

export function Navbar() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const links = [
    { to: '/solutions', label: t.nav.solutions },
    { to: '/how-it-works', label: t.nav.howItWorks },
    { to: '/clients', label: t.nav.clients },
    { to: '/compare', label: t.nav.compare },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/for-it', label: t.nav.forIt },
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="nav-brand">
          <img src="/pi3-logo.png" alt="Pi3 by Panelo logo" />
          <span>
            Pi3<small>by Panelo</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-switch" role="group" aria-label="Language switcher">
            {['en', 'id', 'zh'].map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn ${lang === code ? 'active' : ''}`}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <a
            href={CMS_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm nav-desktop-cta"
          >
            {t.nav.signIn} <ArrowUpRight size={14} />
          </a>

          <Link to="/contact" className="btn btn-primary btn-sm nav-desktop-cta">
            {t.nav.requestQuote}
          </Link>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'var(--nav-h)',
            left: 0,
            right: 0,
            background: '#ffffff',
            borderBottom: '1px solid var(--border)',
            boxShadow: 'var(--shadow-lg)',
            padding: '16px 20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {[
            { to: '/', label: t.nav.home },
            ...links,
            { to: '/os-devices', label: t.nav.players },
            { to: '/templates', label: t.nav.templates },
            { to: '/developers', label: t.nav.developers },
            { to: '/services', label: t.nav.services },
            { to: '/about', label: t.nav.about },
            { to: '/faq', label: 'FAQ' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ padding: '10px 14px' }}
            >
              {item.label}
            </NavLink>
          ))}
          <div style={{ display: 'flex', gap: 10, paddingTop: 10, borderTop: '1px solid var(--border)', marginTop: 6 }}>
            <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
              {t.nav.signIn}
            </a>
            <Link to="/contact" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
              {t.nav.requestQuote}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
