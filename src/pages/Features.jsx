import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { CORE_BENTO } from '../data/showcaseData';

export default function Features({ onZoom }) {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.bento.eyebrow}</span>
          <h1>Core Digital Signage Engine, Engineered for Real Teams</h1>
          <p>{t.bento.subtitle}</p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            {CORE_BENTO.map((feat, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={feat.id} delay={0.04}>
                  <div
                    className="card grid-2"
                    style={{
                      padding: 28,
                      gap: 32,
                      alignItems: 'center',
                    }}
                  >
                    <div
                      className="zoomable-wrap"
                      onClick={() => onZoom({ src: feat.img, alt: feat.title[lang] || feat.title.en })}
                      style={{
                        order: reversed ? 2 : 1,
                        borderRadius: 14,
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                        cursor: 'zoom-in',
                        aspectRatio: '16 / 10',
                      }}
                    >
                      <img
                        src={feat.img}
                        alt={feat.title[lang] || feat.title.en}
                        loading="lazy"
                        className="zoomable-img"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                      />
                    </div>
                    <div style={{ order: reversed ? 1 : 2 }}>
                      <span className={`badge badge-${feat.badgeColor}`} style={{ marginBottom: 12 }}>
                        {feat.badge}
                      </span>
                      <h2 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: 12 }}>
                        {feat.title[lang] || feat.title.en}
                      </h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.68 }}>
                        {feat.desc[lang] || feat.desc.en}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/services" className="btn btn-primary btn-lg">
              Explore 9 Add-On Services <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
