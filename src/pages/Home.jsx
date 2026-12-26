import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  WifiOff,
  ShieldCheck,
  Globe2,
  Sparkles,
  FileSpreadsheet,
  Palette,
  LayoutTemplate,
  Send,
  Monitor,
  Code2,
  Layers,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { StrengthsCarousel } from '../components/StrengthsCarousel';
import { HeroCarousel } from '../components/HeroCarousel';
import { AiEnablerSection } from '../components/AiEnablerSection';
import { AndroidCmsSection } from '../components/AndroidCmsSection';
import { SyncDisplaySection } from '../components/SyncDisplaySection';
import { TrustedClientsStrip } from '../components/TrustedClientsStrip';
import { CMS_PORTAL_URL } from '../data/showcaseData';
import {
  HUMAN_MOMENTS,
  EASE_WORKFLOWS,
  LIVE_DEMOS,
} from '../data/verticalsData';

const EASE_ICONS = { LayoutTemplate, Sparkles, Send };

export default function Home({ onZoom }) {
  const { lang, t } = useLang();
  const [easeMode, setEaseMode] = useState('sheets');

  const activeEaseMode = t.ease.modes.find((m) => m.id === easeMode) || t.ease.modes[0];

  const easePreviewMap = {
    sheets: {
      img: '/showcase/35_menu_board_cms.webp',
      alt: 'Google Sheets live menu & price sync',
      badge: 'AUTO-SYNC',
      icon: FileSpreadsheet,
      color: '#0d9488',
    },
    canva: {
      img: '/showcase/29_widget_editor.webp',
      alt: 'Canva design import inside Pi3',
      badge: 'CANVA READY',
      icon: Palette,
      color: '#4f46e5',
    },
    cms: {
      img: '/showcase/18_canvas_designer_hc01.webp',
      alt: 'Drag and drop layout studio',
      badge: '3-CLICK PUBLISH',
      icon: LayoutTemplate,
      color: '#2563eb',
    },
  };
  const easePreview = easePreviewMap[easeMode] || easePreviewMap.sheets;

  return (
    <div>
      {/* 1. 10-STRENGTH POINTS HERO CAROUSEL */}
      <StrengthsCarousel />

      {/* 1b. TRUSTED BY REAL ENTERPRISE CLIENTS */}
      <TrustedClientsStrip />

      {/* 2. AI ENABLER: PROGRAMMATIC FA + AI CO-PILOT */}
      <AiEnablerSection onZoom={onZoom} aiBannerImg="/lifestyle/ai_programmatic_fa.webp" />

      {/* 3. SOLUTIONS BY INDUSTRY (12-SLIDE CAROUSEL MOVED FROM TOP) */}
      <HeroCarousel generalHeroImg="/lifestyle/hero_general_overview.webp" asSection />

      {/* 4. REAL PEOPLE, REAL MOMENTS GALLERY */}
      <section className="section section-white">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow teal">{t.moments.eyebrow}</span>
            <h2>{t.moments.title}</h2>
            <p>{t.moments.subtitle}</p>
          </Reveal>

          <div className="grid-4" style={{ gap: 18 }}>
            {HUMAN_MOMENTS.map((m, i) => (
              <Reveal key={m.caption.en} delay={i * 0.04}>
                <div
                  className="card zoomable-wrap"
                  onClick={() => onZoom({ src: m.img, alt: `${m.vertical} — ${m.caption[lang] || m.caption.en}` })}
                  style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column', cursor: 'zoom-in' }}
                >
                  <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={m.img}
                      alt={m.caption[lang] || m.caption.en}
                      loading="lazy"
                      className="zoomable-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        background: 'rgba(255,255,255,0.92)',
                        color: m.color,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 999,
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      {m.vertical}
                    </span>
                  </div>
                  <p style={{ padding: '14px 16px', fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {m.caption[lang] || m.caption.en}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. SYNC DISPLAY (3-SCREEN HOSPITAL & 4-SCREEN RETAIL) */}
      <SyncDisplaySection onZoom={onZoom} />

      {/* 5. EFFORTLESS CONTENT MANAGEMENT */}
      <section id="easy-cms" className="section section-tinted">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow indigo">{t.ease.eyebrow}</span>
            <h2>{t.ease.title}</h2>
            <p>{t.ease.subtitle}</p>
          </Reveal>

          {/* Interactive Tool Switcher */}
          <div className="card" style={{ padding: 'clamp(22px, 3vw, 34px)', marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 22 }}>
              <span style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {t.ease.toggleLabel}
              </span>
              <div style={{ display: 'inline-flex', background: '#f1f5f9', padding: 4, borderRadius: 999, border: '1px solid var(--border)', flexWrap: 'wrap' }}>
                {t.ease.modes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setEaseMode(m.id)}
                    style={{
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: 999,
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: easeMode === m.id ? '#ffffff' : 'transparent',
                      color: easeMode === m.id ? 'var(--blue-700)' : 'var(--text-muted)',
                      boxShadow: easeMode === m.id ? 'var(--shadow-xs)' : 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={easeMode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid-2"
                style={{ gap: 28, alignItems: 'center' }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '4px 12px',
                      borderRadius: 999,
                      fontSize: '0.73rem',
                      fontWeight: 700,
                      background: `${easePreview.color}16`,
                      color: easePreview.color,
                      marginBottom: 12,
                    }}
                  >
                    <easePreview.icon size={14} /> {easePreview.badge}
                  </span>
                  <h3 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: 12 }}>
                    {activeEaseMode.label}
                  </h3>
                  <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: 22 }}>
                    {activeEaseMode.caption}
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Link to="/how-it-works" className="btn btn-primary btn-sm">
                      {t.ease.cta} <ArrowRight size={15} />
                    </Link>
                    <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      {t.cta.tertiary} <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
                <div
                  className="zoomable-wrap"
                  onClick={() => onZoom({ src: easePreview.img, alt: easePreview.alt })}
                  style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)', cursor: 'zoom-in', aspectRatio: '16 / 10' }}
                >
                  <img src={easePreview.img} alt={easePreview.alt} className="zoomable-img" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3-Step Visual Simplicity */}
          <div className="grid-3" style={{ gap: 20 }}>
            {EASE_WORKFLOWS.map((step, i) => {
              const Icon = EASE_ICONS[step.icon] || Sparkles;
              return (
                <Reveal key={step.id} delay={i * 0.05}>
                  <div className="card" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div
                      className="zoomable-wrap"
                      onClick={() => onZoom({ src: step.img, alt: step.title[lang] || step.title.en })}
                      style={{ aspectRatio: '16 / 10', borderBottom: '1px solid var(--border)', cursor: 'zoom-in' }}
                    >
                      <img src={step.img} alt={step.title[lang] || step.title.en} loading="lazy" className="zoomable-img" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                    </div>
                    <div style={{ padding: 20 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: '#2563eb' }}>
                          STEP {step.step}
                        </span>
                        <span className="badge badge-teal">{step.badge[lang] || step.badge.en}</span>
                      </div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 7 }}>
                        <Icon size={17} color="#2563eb" />
                        {step.title[lang] || step.title.en}
                      </h3>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.58 }}>
                        {step.desc[lang] || step.desc.en}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5b. PI3 ANDROID CMS MOBILE APP (QR PAIRING + AI CO-PILOT) */}
      <AndroidCmsSection onZoom={onZoom} />

      {/* 6. PEACE OF MIND (JARGON-FREE RELIABILITY) */}
      <section className="section section-white">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow teal">{t.reliability.eyebrow}</span>
            <h2>{t.reliability.title}</h2>
          </Reveal>
          <div className="grid-3" style={{ gap: 22 }}>
            {[
              { icon: WifiOff, color: '#0d9488' },
              { icon: ShieldCheck, color: '#2563eb' },
              { icon: Globe2, color: '#4f46e5' },
            ].map((meta, i) => {
              const Icon = meta.icon;
              const item = t.reliability.items[i];
              return (
                <Reveal key={item.title} delay={i * 0.05}>
                  <div className="card" style={{ padding: 28, height: '100%' }}>
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        background: `${meta.color}16`,
                        color: meta.color,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 14,
                      }}
                    >
                      <Icon size={22} />
                    </span>
                    <h3 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.62 }}>{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. LIVE INTERACTIVE PROOF (TRY IT YOURSELF) */}
      <section id="live-demos" className="section section-subtle">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t.demos.eyebrow}</span>
            <h2>{t.demos.title}</h2>
            <p>{t.demos.subtitle}</p>
          </Reveal>

          <div className="grid-3" style={{ gap: 22 }}>
            {LIVE_DEMOS.map((demo, i) => (
              <Reveal key={demo.title} delay={i * 0.04}>
                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card"
                  style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column', textDecoration: 'none' }}
                >
                  <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={demo.photo}
                      alt={demo.title}
                      loading="lazy"
                      className="zoomable-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(15,23,42,0.8)',
                        color: '#fff',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: 999,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <span className="live-dot" style={{ width: 6, height: 6 }} /> LIVE
                    </span>
                  </div>
                  <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.73rem', fontWeight: 700, color: demo.color, marginBottom: 4 }}>
                      {demo.vertical}
                    </span>
                    <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 6 }}>{demo.title}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: 14 }}>
                      {demo.desc[lang] || demo.desc.en}
                    </p>
                    <span style={{ marginTop: 'auto', fontSize: '0.84rem', fontWeight: 600, color: demo.color, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      {t.demos.cta} <ArrowUpRight size={15} />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. START SMALL, GROW WHENEVER */}
      <section className="section section-white">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t.growth.eyebrow}</span>
            <h2>{t.growth.title}</h2>
            <p>{t.growth.subtitle}</p>
          </Reveal>

          <div className="grid-3" style={{ gap: 22, marginBottom: 32 }}>
            {t.growth.steps.map((st, i) => (
              <Reveal key={st.n} delay={i * 0.05}>
                <div className="card" style={{ padding: 26, height: '100%', textAlign: 'center', background: '#f8fafc' }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: 'var(--grad-brand)',
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: '1.15rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 14,
                    }}
                  >
                    {st.n}
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>{st.t}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{st.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/pricing" className="btn btn-primary btn-lg">{t.growth.ctaStore} <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn btn-secondary btn-lg">{t.growth.ctaQuote}</Link>
          </div>
        </div>
      </section>

      {/* 9. COMPACT IT & DEVELOPERS BAND */}
      <section className="section-sm section-subtle">
        <div className="container">
          <div
            className="card"
            style={{
              padding: '28px 32px',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 20,
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <span className="badge badge-indigo" style={{ marginBottom: 10 }}>{t.itBand.eyebrow}</span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: 6 }}>{t.itBand.title}</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.58 }}>{t.itBand.subtitle}</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/os-devices" className="btn btn-secondary btn-sm">
                <Monitor size={15} /> {t.itBand.ctaPlayers}
              </Link>
              <Link to="/developers" className="btn btn-secondary btn-sm">
                <Code2 size={15} /> {t.itBand.ctaApi}
              </Link>
              <Link to="/for-it" className="btn btn-ghost btn-sm">
                <Layers size={15} /> {t.itBand.ctaArch} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. WARM FINAL CTA */}
      <section className="section section-white">
        <div className="container">
          <Reveal>
            <div
              style={{
                borderRadius: 28,
                padding: 'clamp(36px, 6vw, 64px)',
                background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdfa 55%, #eef2ff 100%)',
                border: '1px solid #bfdbfe',
                textAlign: 'center',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <span className="eyebrow" style={{ background: '#ffffff' }}>{t.cta.eyebrow}</span>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.85rem)', fontWeight: 800, marginBottom: 14 }}>
                {t.cta.title}
              </h2>
              <p style={{ fontSize: '1.03rem', color: 'var(--text-secondary)', maxWidth: 640, margin: '0 auto 28px' }}>
                {t.cta.subtitle}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  {t.cta.primary} <ArrowRight size={17} />
                </Link>
                <Link to="/pricing" className="btn btn-secondary btn-lg">
                  {t.cta.secondary}
                </Link>
                <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
                  {t.cta.tertiary} <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
