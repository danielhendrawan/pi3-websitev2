import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Coffee,
  ShoppingBag,
  Landmark,
  Stethoscope,
  GraduationCap,
  Factory,
  Truck,
  BedDouble,
  Car,
  Plane,
  LayoutGrid,
  Utensils,
  CalendarCheck,
  Coins,
  Users,
  Compass,
  CalendarDays,
  Newspaper,
  MonitorPlay,
  Sparkles,
  Package,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { CMS_PORTAL_URL } from '../data/showcaseData';
import { INDUSTRIES } from '../data/industriesData';
import { PRODUCTS, PRODUCTS_COPY } from '../data/productsData';

const ICON_MAP = {
  Coffee,
  ShoppingBag,
  Landmark,
  Stethoscope,
  GraduationCap,
  Factory,
  Truck,
  BedDouble,
  Car,
  Plane,
  LayoutGrid,
  Utensils,
  CalendarCheck,
  Coins,
  Users,
  Compass,
  CalendarDays,
  Newspaper,
  MonitorPlay,
  Sparkles,
  Package,
};

export function Navbar() {
  const { lang, setLang, t } = useLang();
  const prodCopy = PRODUCTS_COPY[lang] || PRODUCTS_COPY.en;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [indOpen, setIndOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const [mobIndOpen, setMobIndOpen] = useState(false);
  const [mobProdOpen, setMobProdOpen] = useState(false);
  const ddRef = useRef(null);
  const prodRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setIndOpen(false);
    setProdOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOut = (e) => {
      if (ddRef.current && !ddRef.current.contains(e.target)) setIndOpen(false);
      if (prodRef.current && !prodRef.current.contains(e.target)) setProdOpen(false);
    };
    document.addEventListener('mousedown', onClickOut);
    return () => document.removeEventListener('mousedown', onClickOut);
  }, []);

  const isIndustryActive = location.pathname.startsWith('/solutions');
  const isProductsActive = location.pathname.startsWith('/products');

  // Note: Compare menu intentionally removed from top nav (still accessible via /compare & footer)
  const otherLinks = [
    { to: '/how-it-works', label: t.nav.howItWorks },
    { to: '/clients', label: t.nav.clients },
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
          {/* By Industry Mega-Dropdown */}
          <div
            ref={ddRef}
            style={{ position: 'relative' }}
            onMouseEnter={() => { setIndOpen(true); setProdOpen(false); }}
            onMouseLeave={() => setIndOpen(false)}
          >
            <button
              type="button"
              className={`nav-link ${isIndustryActive ? 'active' : ''}`}
              onClick={() => setIndOpen(true)}
              style={{
                border: 'none',
                background: isIndustryActive ? 'var(--bg-tint-blue)' : 'transparent',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                cursor: 'pointer',
              }}
              aria-expanded={indOpen}
            >
              {t.nav.solutions}
              <ChevronDown
                size={14}
                style={{
                  transform: indOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.18s ease',
                }}
              />
            </button>

            {indOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: -24,
                  paddingTop: 10,
                  zIndex: 200,
                }}
              >
                <div
                  style={{
                    width: 620,
                    background: '#ffffff',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 18,
                    boxShadow: '0 24px 60px rgba(15, 23, 42, 0.14)',
                    padding: 14,
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: 4,
                    }}
                  >
                    {INDUSTRIES.map((ind) => {
                      const Icon = ICON_MAP[ind.icon] || LayoutGrid;
                      return (
                        <Link
                          key={ind.slug}
                          to={`/solutions/${ind.slug}`}
                          onClick={() => setIndOpen(false)}
                          className="nav-dd-item"
                        >
                          <span
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: 9,
                              background: ind.bg,
                              color: ind.color,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <Icon size={16} />
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>
                              {ind.label[lang] || ind.label.en}
                            </div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {ind.short[lang] || ind.short.en}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div style={{ borderTop: '1px solid var(--border)', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingInline: 8 }}>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      {lang === 'id' ? '11 konsep industri siap pakai' : lang === 'zh' ? '11 大行业专属方案' : '11 tailored industry playbooks'}
                    </span>
                    <Link
                      to="/solutions"
                      onClick={() => setIndOpen(false)}
                      style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--blue-600)' }}
                    >
                      {lang === 'id' ? 'Lihat Semua →' : lang === 'zh' ? '查看全部 →' : 'View All →'}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* By Products Mega-Dropdown */}
          <div
            ref={prodRef}
            style={{ position: 'relative' }}
            onMouseEnter={() => { setProdOpen(true); setIndOpen(false); }}
            onMouseLeave={() => setProdOpen(false)}
          >
            <button
              type="button"
              className={`nav-link ${isProductsActive ? 'active' : ''}`}
              onClick={() => setProdOpen(true)}
              style={{
                border: 'none',
                background: isProductsActive ? 'var(--bg-tint-blue)' : 'transparent',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                cursor: 'pointer',
              }}
              aria-expanded={prodOpen}
            >
              {prodCopy.menuLabel}
              <ChevronDown
                size={14}
                style={{
                  transform: prodOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.18s ease',
                }}
              />
            </button>

            {prodOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: -40,
                  paddingTop: 10,
                  zIndex: 200,
                }}
              >
                <div
                  style={{
                    width: 640,
                    background: '#ffffff',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 18,
                    boxShadow: '0 24px 60px rgba(15, 23, 42, 0.14)',
                    padding: 14,
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: 4,
                    }}
                  >
                    {PRODUCTS.map((prod) => {
                      const Icon = ICON_MAP[prod.icon] || Package;
                      return (
                        <Link
                          key={prod.slug}
                          to={`/products/${prod.slug}`}
                          onClick={() => setProdOpen(false)}
                          className="nav-dd-item"
                        >
                          <span
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: 9,
                              background: prod.bg,
                              color: prod.color,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <Icon size={16} />
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>
                              {prod.label[lang] || prod.label.en}
                            </div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {prod.short[lang] || prod.short.en}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div style={{ borderTop: '1px solid var(--border)', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingInline: 8 }}>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      {prodCopy.playbookCount}
                    </span>
                    <Link
                      to="/products"
                      onClick={() => setProdOpen(false)}
                      style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--blue-600)' }}
                    >
                      {prodCopy.viewAll}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {otherLinks.map((item) => (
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
            gap: 6,
            maxHeight: 'calc(100vh - var(--nav-h))',
            overflowY: 'auto',
          }}
        >
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ padding: '10px 14px' }}>
            {t.nav.home}
          </NavLink>

          {/* Expandable 11 Industries */}
          <button
            type="button"
            onClick={() => setMobIndOpen((v) => !v)}
            className={`nav-link ${isIndustryActive ? 'active' : ''}`}
            style={{
              border: 'none',
              background: isIndustryActive ? 'var(--bg-tint-blue)' : 'transparent',
              padding: '10px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span>{t.nav.solutions} (11)</span>
            <ChevronDown size={16} style={{ transform: mobIndOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
          </button>
          {mobIndOpen && (
            <div style={{ paddingLeft: 14, display: 'flex', flexDirection: 'column', gap: 4, borderLeft: '2px solid var(--border)', marginLeft: 14 }}>
              <Link to="/solutions" style={{ padding: '7px 10px', fontSize: '0.84rem', fontWeight: 700, color: 'var(--blue-600)' }}>
                {lang === 'id' ? 'Semua 11 Industri' : lang === 'zh' ? '全部 11 行业' : 'All 11 Industries'}
              </Link>
              {INDUSTRIES.map((ind) => (
                <Link key={ind.slug} to={`/solutions/${ind.slug}`} style={{ padding: '7px 10px', fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {ind.label[lang] || ind.label.en}
                </Link>
              ))}
            </div>
          )}

          {/* Expandable 10 Products */}
          <button
            type="button"
            onClick={() => setMobProdOpen((v) => !v)}
            className={`nav-link ${isProductsActive ? 'active' : ''}`}
            style={{
              border: 'none',
              background: isProductsActive ? 'var(--bg-tint-blue)' : 'transparent',
              padding: '10px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span>{prodCopy.menuLabel} (10)</span>
            <ChevronDown size={16} style={{ transform: mobProdOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
          </button>
          {mobProdOpen && (
            <div style={{ paddingLeft: 14, display: 'flex', flexDirection: 'column', gap: 4, borderLeft: '2px solid var(--border)', marginLeft: 14 }}>
              <Link to="/products" style={{ padding: '7px 10px', fontSize: '0.84rem', fontWeight: 700, color: 'var(--blue-600)' }}>
                {lang === 'id' ? 'Semua 10 Produk' : lang === 'zh' ? '全部 10 款产品' : 'All 10 Products'}
              </Link>
              {PRODUCTS.map((prod) => (
                <Link key={prod.slug} to={`/products/${prod.slug}`} style={{ padding: '7px 10px', fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {prod.label[lang] || prod.label.en}
                </Link>
              ))}
            </div>
          )}

          {[
            ...otherLinks,
            { to: '/os-devices', label: t.nav.players },
            { to: '/templates', label: t.nav.templates },
            { to: '/developers', label: t.nav.developers },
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
