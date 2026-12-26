import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Stethoscope,
  Coffee,
  Building2,
  ShoppingBag,
  Landmark,
  Compass,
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
  HeartHandshake,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AiEnablerSection } from '../components/AiEnablerSection';
import { AndroidCmsSection } from '../components/AndroidCmsSection';
import { SyncDisplaySection } from '../components/SyncDisplaySection';
import { TrustedClientsStrip } from '../components/TrustedClientsStrip';
import { CMS_PORTAL_URL } from '../data/showcaseData';
import {
  LIFESTYLE,
  VERTICAL_MARKETS,
  HUMAN_MOMENTS,
  EASE_WORKFLOWS,
  LIVE_DEMOS,
} from '../data/verticalsData';

const VERTICAL_ICONS = { Stethoscope, Coffee, Building2, ShoppingBag, Landmark, Compass };
const EASE_ICONS = { LayoutTemplate, Sparkles, Send };

export default function Home({ onZoom }) {
  const { lang, t } = useLang();
  const [verticalId, setVerticalId] = useState(VERTICAL_MARKETS[0].id);
  const [easeMode, setEaseMode] = useState('sheets');

  const activeVertical = VERTICAL_MARKETS.find((v) => v.id === verticalId) || VERTICAL_MARKETS[0];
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
      {/* 1. HUMAN-CENTERED EDITORIAL HERO */}
      <section
        style={{
          position: 'relative',
          padding: '52px 0 64px',
          background: 'var(--grad-soft-mesh), #ffffff',
          borderBottom: '1px solid var(--border)',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.02fr) minmax(0, 1.18fr)',
              gap: 44,
              alignItems: 'center',
            }}
            className="hero-human-grid"
          >
            {/* Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="eyebrow teal"
                style={{ marginBottom: 18 }}
              >
                <HeartHandshake size={14} /> {t.hero.badge}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                style={{
                  fontSize: 'clamp(2.4rem, 4.4vw, 3.85rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  marginBottom: 18,
                }}
              >
                {t.hero.titleStart}{' '}
                <span className="text-gradient">{t.hero.titleHighlight}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                style={{
                  fontSize: '1.08rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.68,
                  marginBottom: 28,
                  maxWidth: 540,
                }}
              >
                {t.hero.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}
              >
                <a href="#verticals" className="btn btn-primary btn-lg">
                  {t.hero.ctaPrimary} <ArrowRight size={17} />
                </a>
                <a href="#easy-cms" className="btn btn-secondary btn-lg">
                  {t.hero.ctaSecondary}
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.28 }}
                style={{ marginTop: 20, fontSize: '0.84rem', color: 'var(--text-subtle)', fontWeight: 500 }}
              >
                {t.hero.trustLine}
              </motion.p>
            </div>

            {/* Human-Interaction Photo Stack */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              style={{ position: 'relative' }}
            >
              <div
                style={{
                  borderRadius: 24,
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border)',
                  aspectRatio: '16 / 10',
                  background: '#f1f5f9',
                }}
              >
                <img
                  src={LIFESTYLE.heroLobby}
                  alt="Smiling patients and receptionist looking at a bright digital lobby screen"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating Live Update Card */}
              <div
                className="float-slow hero-stat-card"
                style={{
                  position: 'absolute',
                  left: -18,
                  bottom: 20,
                  background: 'rgba(255,255,255,0.96)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: '12px 16px',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: '#dcfce7',
                    color: '#15803d',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                    {t.hero.floatStatTitle}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {t.hero.floatStatSub}
                  </div>
                </div>
              </div>

              {/* Floating Mini Live Tag */}
              <div
                className="float-delayed hero-live-tag"
                style={{
                  position: 'absolute',
                  right: 16,
                  top: 16,
                  background: 'rgba(15, 23, 42, 0.80)',
                  backdropFilter: 'blur(10px)',
                  color: '#ffffff',
                  borderRadius: 999,
                  padding: '7px 14px',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <span className="live-dot" /> {t.hero.liveBadge}
              </div>
            </motion.div>
          </div>
        </div>

        <style>{`
          @media (max-width: 960px) {
            .hero-human-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 32px !important; }
            .hero-stat-card { position: static !important; margin-top: 14px; }
          }
        `}</style>
      </section>

      {/* 1b. TRUSTED BY REAL ENTERPRISE CLIENTS */}
      <TrustedClientsStrip />

      {/* 2. OUTCOME KPI STRIP */}
      <section className="section-sm section-white">
        <div className="container">
          <div className="grid-4" style={{ gap: 18 }}>
            {t.kpis.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.05}>
                <div
                  style={{
                    padding: '22px 18px',
                    borderRadius: 16,
                    background: '#f8fafc',
                    border: '1px solid var(--border)',
                    textAlign: 'center',
                    height: '100%',
                  }}
                >
                  <div
                    className="text-gradient"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2rem, 3vw, 2.5rem)',
                      fontWeight: 800,
                      lineHeight: 1.05,
                      marginBottom: 6,
                    }}
                  >
                    <AnimatedCounter value={item.value} suffix={item.suffix} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {item.sub}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2b. AI ENABLER: PROGRAMMATIC FA + AI CO-PILOT */}
      <AiEnablerSection onZoom={onZoom} aiBannerImg="/lifestyle/ai_programmatic_fa.webp" />

      {/* 3. INTERACTIVE VERTICAL MARKET SELECTOR (HUMAN + OUTCOME FIRST) */}
      <section id="verticals" className="section section-subtle">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t.verticals.eyebrow}</span>
            <h2>{t.verticals.title}</h2>
            <p>{t.verticals.subtitle}</p>
          </Reveal>

          {/* 6 Vertical Tabs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 10,
              marginBottom: 32,
            }}
          >
            {VERTICAL_MARKETS.map((v) => {
              const Icon = VERTICAL_ICONS[v.icon] || Building2;
              const active = v.id === verticalId;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVerticalId(v.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 18px',
                    borderRadius: 999,
                    border: `1.5px solid ${active ? v.color : 'var(--border)'}`,
                    background: active ? v.color : '#ffffff',
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    boxShadow: active ? `0 10px 24px ${v.color}30` : 'var(--shadow-xs)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Icon size={16} />
                  {v.label[lang] || v.label.en}
                </button>
              );
            })}
          </div>

          {/* Active Vertical Story Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeVertical.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="card"
              style={{
                padding: 'clamp(22px, 3vw, 36px)',
                background: '#ffffff',
                border: '1px solid var(--border-strong)',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.08fr)',
                  gap: 32,
                  alignItems: 'center',
                }}
                className="vertical-split"
              >
                {/* Story Text */}
                <div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '5px 12px',
                      borderRadius: 999,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      background: activeVertical.accentBg,
                      color: activeVertical.color,
                      marginBottom: 14,
                    }}
                  >
                    {activeVertical.label[lang] || activeVertical.label.en}
                  </span>

                  <h3 style={{ fontSize: 'clamp(1.55rem, 2.5vw, 2.1rem)', fontWeight: 800, marginBottom: 18, lineHeight: 1.18 }}>
                    {activeVertical.headline[lang] || activeVertical.headline.en}
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 22 }}>
                    <div style={{ padding: '12px 16px', borderRadius: 12, background: '#f8fafc', borderLeft: `3px solid ${activeVertical.color}` }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginBottom: 3 }}>
                        {t.verticals.painLabel}
                      </div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                        {activeVertical.pain[lang] || activeVertical.pain.en}
                      </p>
                    </div>

                    <div style={{ padding: '0 4px' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: activeVertical.color, marginBottom: 4 }}>
                        {t.verticals.solutionLabel}
                      </div>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.62 }}>
                        {activeVertical.solution[lang] || activeVertical.solution.en}
                      </p>
                    </div>
                  </div>

                  {/* Plain Outcomes */}
                  <div className="grid-3" style={{ gap: 10, marginBottom: 24 }}>
                    {activeVertical.outcomes.map((out) => (
                      <div
                        key={out.label.en}
                        style={{
                          padding: '12px 10px',
                          borderRadius: 12,
                          background: activeVertical.accentBg,
                          textAlign: 'center',
                        }}
                      >
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', color: activeVertical.color }}>
                          {out.value}
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 500, lineHeight: 1.35, marginTop: 2 }}>
                          {out.label[lang] || out.label.en}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {activeVertical.liveDemoUrl.startsWith('https://www.') ? (
                      <Link to="/templates" className="btn btn-primary">
                        {activeVertical.liveDemoLabel[lang] || activeVertical.liveDemoLabel.en} <ArrowRight size={15} />
                      </Link>
                    ) : (
                      <a href={activeVertical.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                        {activeVertical.liveDemoLabel[lang] || activeVertical.liveDemoLabel.en} <ArrowUpRight size={15} />
                      </a>
                    )}
                    {activeVertical.extraDemoUrl && (
                      <a href={activeVertical.extraDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                        {activeVertical.extraDemoLabel[lang] || activeVertical.extraDemoLabel.en} <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Human Interaction Photo + Live Screen PiP */}
                <div style={{ position: 'relative' }}>
                  <div
                    className="zoomable-wrap"
                    onClick={() => onZoom({ src: activeVertical.photo, alt: activeVertical.headline[lang] || activeVertical.headline.en })}
                    style={{
                      borderRadius: 20,
                      overflow: 'hidden',
                      border: '1px solid var(--border)',
                      boxShadow: 'var(--shadow-md)',
                      aspectRatio: '16 / 10',
                      cursor: 'zoom-in',
                    }}
                  >
                    <img
                      src={activeVertical.photo}
                      alt={activeVertical.label[lang] || activeVertical.label.en}
                      className="zoomable-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  {/* Real Pi3 Screen Picture-in-Picture */}
                  <div
                    className="vertical-pip zoomable-wrap"
                    onClick={() => onZoom({ src: activeVertical.liveScreenImg, alt: `${activeVertical.label.en} — Live Pi3 Screen` })}
                    style={{
                      position: 'absolute',
                      right: 14,
                      bottom: -18,
                      width: '40%',
                      minWidth: 165,
                      borderRadius: 12,
                      overflow: 'hidden',
                      background: '#0f172a',
                      padding: 4,
                      boxShadow: 'var(--shadow-lg)',
                      border: '2px solid #ffffff',
                      cursor: 'zoom-in',
                    }}
                  >
                    <img
                      src={activeVertical.liveScreenImg}
                      alt={`${activeVertical.label.en} real screen`}
                      style={{ width: '100%', height: 'auto', borderRadius: 8, display: 'block' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 8,
                        left: 8,
                        background: 'rgba(15,23,42,0.78)',
                        color: '#fff',
                        fontSize: '0.62rem',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 999,
                      }}
                    >
                      REAL SCREEN
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <style>{`
            @media (max-width: 960px) {
              .vertical-split { grid-template-columns: minmax(0, 1fr) !important; }
              .vertical-pip { display: none !important; }
            }
          `}</style>
        </div>
      </section>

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
