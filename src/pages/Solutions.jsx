import { Link } from 'react-router-dom';
import { Stethoscope, Coffee, Building2, ShoppingBag, Landmark, Compass, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { VERTICAL_MARKETS } from '../data/verticalsData';

const ICON_MAP = { Stethoscope, Coffee, Building2, ShoppingBag, Landmark, Compass };

export default function Solutions({ onZoom }) {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.verticals.eyebrow}</span>
          <h1>{t.verticals.title}</h1>
          <p>{t.verticals.subtitle}</p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {VERTICAL_MARKETS.map((v, idx) => {
            const Icon = ICON_MAP[v.icon] || Building2;
            const rev = idx % 2 === 1;
            return (
              <Reveal key={v.id} delay={0.04}>
                <div className="card grid-2" style={{ padding: 28, gap: 32, alignItems: 'center' }}>
                  <div
                    className="zoomable-wrap"
                    onClick={() => onZoom({ src: v.photo, alt: v.headline[lang] || v.headline.en })}
                    style={{
                      order: rev ? 2 : 1,
                      borderRadius: 18,
                      overflow: 'hidden',
                      border: '1px solid var(--border)',
                      cursor: 'zoom-in',
                      aspectRatio: '16 / 10',
                    }}
                  >
                    <img src={v.photo} alt={v.label[lang] || v.label.en} loading="lazy" className="zoomable-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ order: rev ? 1 : 2 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <span style={{ width: 38, height: 38, borderRadius: 10, background: v.accentBg, color: v.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={19} />
                      </span>
                      <span style={{ fontWeight: 700, fontSize: '0.88rem', color: v.color }}>
                        {v.label[lang] || v.label.en}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 12, lineHeight: 1.2 }}>
                      {v.headline[lang] || v.headline.en}
                    </h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 10, lineHeight: 1.58 }}>
                      <strong>{t.verticals.painLabel}:</strong> {v.pain[lang] || v.pain.en}
                    </p>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 20, lineHeight: 1.62 }}>
                      {v.solution[lang] || v.solution.en}
                    </p>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {v.liveDemoUrl.startsWith('https://www.') ? (
                        <Link to="/templates" className="btn btn-primary btn-sm">
                          {v.liveDemoLabel[lang] || v.liveDemoLabel.en} <ArrowRight size={14} />
                        </Link>
                      ) : (
                        <a href={v.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                          {v.liveDemoLabel[lang] || v.liveDemoLabel.en} <ArrowUpRight size={14} />
                        </a>
                      )}
                      <Link to="/contact" className="btn btn-secondary btn-sm">
                        {t.hero.ctaQuote}
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
