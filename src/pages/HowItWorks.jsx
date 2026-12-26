import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { ArchitectureFlow } from '../components/ArchitectureFlow';
import { DeviceFrame } from '../components/DeviceFrame';
import { LIFECYCLE_STEPS } from '../data/showcaseData';

export default function HowItWorks({ onZoom }) {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.lifecycle.eyebrow}</span>
          <h1>{t.lifecycle.title}</h1>
          <p>{t.lifecycle.subtitle}</p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <ArchitectureFlow />
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {LIFECYCLE_STEPS.map((st, idx) => (
            <Reveal key={st.id} delay={idx * 0.04}>
              <div className="card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.84rem', padding: '5px 12px', borderRadius: 8, background: '#2563eb', color: '#fff' }}>
                    STEP {st.step}
                  </span>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{st.title[lang] || st.title.en}</h2>
                  <span className="badge badge-blue">{st.tag}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: 22, maxWidth: 760, lineHeight: 1.65 }}>
                  {st.desc[lang] || st.desc.en}
                </p>
                <div className="grid-2" style={{ gap: 20 }}>
                  <DeviceFrame type="desktop" src={st.img} alt={st.title[lang] || st.title.en} url={st.url} onZoom={onZoom} />
                  <DeviceFrame type="desktop" src={st.secondaryImg} alt={`${st.title.en} detail`} url={st.url} onZoom={onZoom} />
                </div>
              </div>
            </Reveal>
          ))}

          <div style={{ textAlign: 'center', marginTop: 12 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {t.hero.ctaQuote} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
