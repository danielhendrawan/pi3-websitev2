import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { CMS_PORTAL_URL, API_DOCS_URL, ADV_PORTAL_URL } from '../data/showcaseData';

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="nav-brand" style={{ marginBottom: 14, display: 'inline-flex' }}>
              <img src="/pi3-logo.png" alt="Pi3 logo" />
              <span>
                Pi3<small>by Panelo</small>
              </span>
            </Link>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', maxWidth: 320, lineHeight: 1.65 }}>
              {t.footer.tagline}
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 18, flexWrap: 'wrap' }}>
              <span className="badge badge-green">
                <span className="live-dot" style={{ width: 6, height: 6 }} /> Cloud &amp; On-Prem
              </span>
              <span className="badge badge-blue">EN / ID / ZH</span>
            </div>
          </div>

          <div>
            <h4>{t.footer.product}</h4>
            <ul>
              <li><Link to="/features">{t.nav.features}</Link></li>
              <li><Link to="/services">{t.nav.services}</Link></li>
              <li><Link to="/how-it-works">{t.nav.howItWorks}</Link></li>
              <li><Link to="/templates">{t.nav.templates}</Link></li>
              <li><Link to="/pricing">{t.nav.pricing}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.ecosystem}</h4>
            <ul>
              <li><Link to="/os-devices">{t.nav.players}</Link></li>
              <li><Link to="/solutions">{t.nav.solutions}</Link></li>
              <li><Link to="/developers">{t.nav.developers}</Link></li>
              <li>
                <a href={API_DOCS_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {t.footer.apiDocs} <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a href={ADV_PORTAL_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {t.footer.advPortal} <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.company}</h4>
            <ul>
              <li><Link to="/about">{t.nav.about}</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">{t.nav.contact}</Link></li>
              <li>
                <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {t.footer.cmsPortal} <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Pi3 by Panelo. {t.footer.rights}</span>
          <span>www.pi3.panelo.co • CMS Portal: <a href={CMS_PORTAL_URL} style={{ color: 'var(--blue-600)', fontWeight: 500 }}>pi3.panelo.co</a></span>
        </div>
      </div>
    </footer>
  );
}
