import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { DeviceFrame } from '../components/DeviceFrame';
import { CMS_PORTAL_URL, LIFECYCLE_STEPS } from '../data/showcaseData';
import { EASE_WORKFLOWS, LIFESTYLE } from '../data/verticalsData';

export default function HowItWorks({ onZoom }) {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow indigo">{t.ease.eyebrow}</span>
          <h1>{t.ease.title}</h1>
          <p>{t.ease.subtitle}</p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 28, alignItems: 'center', marginBottom: 48 }}>
            <div style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)', aspectRatio: '16 / 10' }}>
              <img src={LIFESTYLE.cmsManager} alt="Modern workspace ready for effortless signage updates" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <span className="badge badge-teal" style={{ marginBottom: 12 }}>Built for Non-IT Teams</span>
              <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: 12 }}>
                Keep Using Tools Your Team Already Knows
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: 20 }}>
                Update menus straight from <strong>Google Sheets</strong>, pull branded posters from <strong>Canva</strong>, drag media from <strong>Google Drive</strong>, or start with a ready-made template — then publish across every branch in seconds.
              </p>
              <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Open CMS Portal <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="grid-3" style={{ gap: 20 }}>
            {EASE_WORKFLOWS.map((step, i) => (
              <Reveal key={step.id} delay={i * 0.05}>
                <div className="card" style={{ overflow: 'hidden', height: '100%' }}>
                  <div className="zoomable-wrap" onClick={() => onZoom({ src: step.img, alt: step.title[lang] || step.title.en })} style={{ aspectRatio: '16 / 10', borderBottom: '1px solid var(--border)', cursor: 'zoom-in' }}>
                    <img src={step.img} alt={step.title[lang] || step.title.en} loading="lazy" className="zoomable-img" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                  </div>
                  <div style={{ padding: 20 }}>
                    <span className="badge badge-blue" style={{ marginBottom: 8 }}>STEP {step.step}</span>
                    <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 6 }}>{step.title[lang] || step.title.en}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.58 }}>{step.desc[lang] || step.desc.en}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div className="section-head" style={{ marginBottom: 18 }}>
            <span className="eyebrow">{t.lifecycle.eyebrow}</span>
            <h2>{t.lifecycle.title}</h2>
          </div>
          {LIFECYCLE_STEPS.map((st) => (
            <Reveal key={st.id}>
              <div className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <span className="badge badge-blue">STEP {st.step}</span>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{st.title[lang] || st.title.en}</h3>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: 18, lineHeight: 1.6 }}>{st.desc[lang] || st.desc.en}</p>
                <div className="grid-2" style={{ gap: 18 }}>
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
