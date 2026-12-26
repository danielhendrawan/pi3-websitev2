import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Play,
  Pause,
  Sparkles,
  Globe2,
  ShieldCheck,
  Monitor,
  Layers,
  Code2,
  WifiOff,
  Mic,
  Eye,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { DeviceFrame } from '../components/DeviceFrame';
import { ArchitectureFlow } from '../components/ArchitectureFlow';
import {
  CMS_PORTAL_URL,
  API_DOCS_URL,
  LIFECYCLE_STEPS,
  CORE_BENTO,
  ADDON_SERVICES,
  PLAYER_PLATFORMS,
  HEALTHCARE_GALLERY,
} from '../data/showcaseData';

export default function Home({ onZoom }) {
  const { lang, t } = useLang();

  // Lifecycle interactive tour state
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % LIFECYCLE_STEPS.length);
    }, 5200);
    return () => clearInterval(id);
  }, [autoPlay]);

  // Add-on Services explorer state
  const [serviceId, setServiceId] = useState(ADDON_SERVICES[0].id);
  const [serviceView, setServiceView] = useState('both'); // 'cms' | 'public' | 'both'
  const activeService = ADDON_SERVICES.find((s) => s.id === serviceId) || ADDON_SERVICES[0];
  const activeStep = LIFECYCLE_STEPS[stepIdx];

  return (
    <div>
      {/* 1. LIGHT / CLEAN ANIMATED HERO */}
      <section
        className="bg-grid-pattern"
        style={{
          position: 'relative',
          padding: '44px 0 72px',
          background: 'var(--grad-soft-mesh), #ffffff',
          borderBottom: '1px solid var(--border)',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 880, margin: '0 auto 38px' }}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="eyebrow"
              style={{ marginBottom: 22 }}
            >
              <Sparkles size={14} /> {t.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06 }}
              style={{
                fontSize: 'clamp(2.6rem, 5.4vw, 4.35rem)',
                fontWeight: 800,
                lineHeight: 1.07,
                marginBottom: 20,
              }}
            >
              {t.hero.titleStart}{' '}
              <span className="text-gradient">{t.hero.titleHighlight}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.14 }}
              style={{
                fontSize: 'clamp(1.02rem, 1.5vw, 1.18rem)',
                color: 'var(--text-muted)',
                maxWidth: 740,
                margin: '0 auto 30px',
                lineHeight: 1.65,
              }}
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22 }}
              style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}
            >
              <Link to="/pricing" className="btn btn-primary btn-lg">
                {t.hero.ctaPrimary} <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                {t.hero.ctaQuote}
              </Link>
              <a
                href={CMS_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-lg"
              >
                {t.hero.ctaSecondary} <ArrowUpRight size={16} />
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              style={{ marginTop: 18, fontSize: '0.84rem', color: 'var(--text-subtle)', fontWeight: 500 }}
            >
              {t.hero.trustLine}
            </motion.p>
          </div>

          {/* Floating 3-Device Showcase Stack */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            style={{ position: 'relative', maxWidth: 1080, margin: '0 auto', paddingBottom: 30 }}
          >
            {/* Main Desktop Frame: Canvas Designer */}
            <div style={{ maxWidth: '88%', margin: '0 auto' }}>
              <DeviceFrame
                type="desktop"
                src="/showcase/18_canvas_designer_hc01.webp"
                alt="Pi3 Canvas Designer — Panelo Medical Center HC-01"
                url="pi3.panelo.co/canvas/hc-01"
                badge={t.hero.cmsBadge}
                onZoom={onZoom}
                priority
              />
            </div>

            {/* Floating Left TV Player */}
            <div
              className="float-slow hero-float-tv"
              style={{
                position: 'absolute',
                left: '-1%',
                bottom: '4px',
                width: '34%',
                minWidth: 210,
                maxWidth: 340,
                zIndex: 4,
              }}
            >
              <DeviceFrame
                type="tv"
                src="/showcase/60_player_live_healthcare.webp"
                alt="Pi3 Live Healthcare Player Output"
                badge={t.hero.liveBadge}
                onZoom={onZoom}
                priority
              />
            </div>

            {/* Floating Right Phone QR Menu */}
            <div
              className="float-delayed hero-float-phone"
              style={{
                position: 'absolute',
                right: '1%',
                bottom: '0px',
                width: '16.5%',
                minWidth: 120,
                maxWidth: 168,
                zIndex: 5,
              }}
            >
              <DeviceFrame
                type="phone"
                src="/showcase/36_menu_board_public_mobile.webp"
                alt="Pi3 Mobile QR Menu Board"
                onZoom={onZoom}
                priority
              />
            </div>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .hero-float-tv { position: static !important; width: 100% !important; max-width: 100% !important; margin-top: 16px; }
            .hero-float-phone { display: none !important; }
          }
        `}</style>
      </section>

      {/* 2. ANIMATED KPI STRIP */}
      <section className="section-sm section-white">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
              gap: 20,
            }}
          >
            {t.kpis.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.06}>
                <div
                  style={{
                    padding: '22px 20px',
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
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {item.sub}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ANIMATED ARCHITECTURE FLOW */}
      <section className="section section-subtle">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow teal">{t.arch.eyebrow}</span>
            <h2>{t.arch.title}</h2>
            <p>{t.arch.subtitle}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ArchitectureFlow />
          </Reveal>
        </div>
      </section>

      {/* 4. INTERACTIVE 6-STEP LIFECYCLE TOUR */}
      <section className="section section-white">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t.lifecycle.eyebrow}</span>
            <h2>{t.lifecycle.title}</h2>
            <p>{t.lifecycle.subtitle}</p>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(280px, 380px) minmax(0, 1fr)',
              gap: 32,
              alignItems: 'center',
            }}
            className="lifecycle-grid"
          >
            {/* Step List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Step {activeStep.step} / 06
                </span>
                <button
                  type="button"
                  onClick={() => setAutoPlay((v) => !v)}
                  className="btn btn-secondary btn-sm"
                  style={{ padding: '5px 12px', fontSize: '0.76rem' }}
                >
                  {autoPlay ? <Pause size={12} /> : <Play size={12} />}
                  {autoPlay ? t.lifecycle.autoPlay : t.lifecycle.paused}
                </button>
              </div>

              {LIFECYCLE_STEPS.map((st, idx) => {
                const isActive = idx === stepIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setStepIdx(idx);
                      setAutoPlay(false);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '14px 16px',
                      borderRadius: 14,
                      border: `1px solid ${isActive ? 'var(--blue-500)' : 'var(--border)'}`,
                      background: isActive ? '#eff6ff' : '#ffffff',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            padding: '3px 8px',
                            borderRadius: 6,
                            background: isActive ? '#2563eb' : '#f1f5f9',
                            color: isActive ? '#ffffff' : '#64748b',
                          }}
                        >
                          {st.step}
                        </span>
                        <span style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                          {st.title[lang] || st.title.en}
                        </span>
                      </div>
                    </div>
                    {isActive && (
                      <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: 8, lineHeight: 1.55 }}>
                        {st.desc[lang] || st.desc.en}
                      </p>
                    )}
                    {isActive && autoPlay && (
                      <div
                        key={`prog-${stepIdx}`}
                        style={{
                          position: 'absolute',
                          left: 0,
                          bottom: 0,
                          height: 3,
                          background: 'var(--grad-brand)',
                          animation: 'progressFill 5.2s linear forwards',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Screenshot Frame */}
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.32 }}
                >
                  <DeviceFrame
                    type="desktop"
                    src={activeStep.img}
                    alt={activeStep.title[lang] || activeStep.title.en}
                    url={activeStep.url}
                    badge={activeStep.tag}
                    onZoom={onZoom}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <style>{`
            @media (max-width: 960px) {
              .lifecycle-grid { grid-template-columns: minmax(0, 1fr) !important; }
            }
          `}</style>
        </div>
      </section>

      {/* 5. CORE SIGNAGE BENTO GRID */}
      <section className="section section-tinted">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow indigo">{t.bento.eyebrow}</span>
            <h2>{t.bento.title}</h2>
            <p>{t.bento.subtitle}</p>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 20,
            }}
            className="bento-grid"
          >
            {CORE_BENTO.map((item, i) => (
              <Reveal
                key={item.id}
                delay={i * 0.04}
                className={item.span === 'wide' ? 'bento-wide' : ''}
              >
                <div
                  className="card"
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    className="zoomable-wrap"
                    onClick={() => onZoom({ src: item.img, alt: item.title[lang] || item.title.en })}
                    style={{
                      background: '#f1f5f9',
                      borderBottom: '1px solid var(--border)',
                      aspectRatio: item.span === 'wide' ? '16 / 9' : '16 / 10',
                      cursor: 'zoom-in',
                    }}
                  >
                    <img
                      src={item.img}
                      alt={item.title[lang] || item.title.en}
                      loading="lazy"
                      className="zoomable-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                    />
                  </div>
                  <div style={{ padding: '20px 22px', flex: 1 }}>
                    <span className={`badge badge-${item.badgeColor}`} style={{ marginBottom: 10 }}>
                      {item.badge}
                    </span>
                    <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 8 }}>
                      {item.title[lang] || item.title.en}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.58 }}>
                      {item.desc[lang] || item.desc.en}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 38 }}>
            <Link to="/features" className="btn btn-secondary btn-lg">
              {t.bento.exploreAll} <ArrowRight size={16} />
            </Link>
          </div>

          <style>{`
            .bento-wide { grid-column: span 2; }
            @media (max-width: 1024px) {
              .bento-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
              .bento-wide { grid-column: span 2; }
            }
            @media (max-width: 680px) {
              .bento-grid { grid-template-columns: minmax(0, 1fr) !important; }
              .bento-wide { grid-column: span 1; }
            }
          `}</style>
        </div>
      </section>

      {/* 6. INTERACTIVE 9 ADD-ON SERVICES EXPLORER */}
      <section className="section section-white">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow teal">{t.services.eyebrow}</span>
            <h2>{t.services.title}</h2>
            <p>{t.services.subtitle}</p>
          </Reveal>

          {/* Animated Service Selector Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 8,
              marginBottom: 32,
            }}
          >
            {ADDON_SERVICES.map((svc) => {
              const active = svc.id === serviceId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    setServiceId(svc.id);
                    setServiceView('both');
                  }}
                  style={{
                    padding: '9px 16px',
                    borderRadius: 999,
                    border: `1px solid ${active ? svc.color : 'var(--border)'}`,
                    background: active ? svc.color : '#ffffff',
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    boxShadow: active ? `0 8px 20px ${svc.color}33` : 'var(--shadow-xs)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {svc.name}
                </button>
              );
            })}
          </div>

          {/* Active Service Showcase Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="card"
              style={{
                padding: '32px',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 20,
                  marginBottom: 24,
                }}
              >
                <div style={{ maxWidth: 640 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        background: `${activeService.color}18`,
                        color: activeService.color,
                      }}
                    >
                      {activeService.category[lang] || activeService.category.en}
                    </span>
                    <span className="badge badge-slate">{activeService.badge}</span>
                  </div>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 10 }}>
                    {activeService.name}
                  </h3>
                  <p style={{ fontSize: '0.98rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                    {activeService.summary[lang] || activeService.summary.en}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      background: '#f1f5f9',
                      padding: 3,
                      borderRadius: 999,
                      border: '1px solid #e2e8f0',
                    }}
                  >
                    {[
                      { k: 'both', l: 'Side-by-Side' },
                      { k: 'cms', l: t.services.adminTab },
                      { k: 'public', l: t.services.publicTab },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        onClick={() => setServiceView(opt.k)}
                        style={{
                          border: 'none',
                          background: serviceView === opt.k ? '#ffffff' : 'transparent',
                          color: serviceView === opt.k ? 'var(--text-primary)' : 'var(--text-muted)',
                          padding: '6px 12px',
                          borderRadius: 999,
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          boxShadow: serviceView === opt.k ? 'var(--shadow-xs)' : 'none',
                        }}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {activeService.liveUrl && (
                      <a
                        href={activeService.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        {activeService.id === 'open-api' ? t.services.apiDocs : t.services.liveDemo} <ArrowUpRight size={14} />
                      </a>
                    )}
                    <Link to="/contact" className="btn btn-primary btn-sm">
                      {t.hero.ctaQuote}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Highlight Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
                {activeService.highlights.map((h) => (
                  <span
                    key={h}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.82rem',
                      color: 'var(--text-secondary)',
                      background: '#ffffff',
                      border: '1px solid var(--border)',
                      padding: '6px 12px',
                      borderRadius: 999,
                      fontWeight: 500,
                    }}
                  >
                    <CheckCircle2 size={14} style={{ color: activeService.color }} /> {h}
                  </span>
                ))}
              </div>

              {/* Dual Device Showcase */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    serviceView === 'both'
                      ? activeService.publicFrame === 'phone'
                        ? 'minmax(0, 1fr) 230px'
                        : 'repeat(2, minmax(0, 1fr))'
                      : 'minmax(0, 1fr)',
                  gap: 24,
                  alignItems: 'center',
                }}
                className="service-frames-grid"
              >
                {(serviceView === 'both' || serviceView === 'cms') && (
                  <DeviceFrame
                    type="desktop"
                    src={activeService.cmsImg}
                    alt={`${activeService.name} — CMS Admin`}
                    url={`pi3.panelo.co/services/${activeService.id}`}
                    badge="CMS ADMIN"
                    onZoom={onZoom}
                  />
                )}
                {(serviceView === 'both' || serviceView === 'public') && (
                  <div style={{ maxWidth: activeService.publicFrame === 'phone' ? 240 : '100%', margin: '0 auto', width: '100%' }}>
                    <DeviceFrame
                      type={activeService.publicFrame}
                      src={activeService.publicImg}
                      alt={`${activeService.name} — Live View`}
                      url={activeService.liveUrl ? activeService.liveUrl.replace('https://', '') : 'kiosk.pi3.panelo.co'}
                      badge="LIVE VIEW"
                      onZoom={onZoom}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/services" className="btn btn-secondary btn-lg">
              {t.services.viewAll} <ArrowRight size={16} />
            </Link>
            <a href={API_DOCS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
              <Code2 size={16} /> {t.services.apiDocs} <ArrowUpRight size={15} />
            </a>
          </div>

          <style>{`
            @media (max-width: 900px) {
              .service-frames-grid { grid-template-columns: minmax(0, 1fr) !important; }
            }
          `}</style>
        </div>
      </section>

      {/* 7. MODULAR LICENSING, MENU MANAGER & MULTI-LANGUAGE */}
      <section className="section section-subtle">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t.licensing.eyebrow}</span>
            <h2>{t.licensing.title}</h2>
            <p>{t.licensing.subtitle}</p>
          </Reveal>

          <div className="grid-3">
            {[
              {
                icon: ShieldCheck,
                color: '#2563eb',
                title: 'Add-On Store & Service Licenses',
                desc: 'Enable or disable each service per tenant. Unsubscribed modules disappear cleanly from every user sidebar.',
                img: '/showcase/30_addon_store.webp',
              },
              {
                icon: Layers,
                color: '#0d9488',
                title: 'Dynamic Menu Manager & Roles',
                desc: 'Super Admins reorder navigation menus, assign Creator / Manager roles, and require approval before publishing.',
                img: '/showcase/57_settings_menu_manager.webp',
              },
              {
                icon: Globe2,
                color: '#4f46e5',
                title: 'Live EN / ID / ZH Language Admin',
                desc: 'Translate UI labels, API docs, and multi-region screens dynamically with built-in Language Manager.',
                img: '/showcase/58_settings_language_manager.webp',
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={i * 0.06}>
                  <div className="card" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div
                      className="zoomable-wrap"
                      onClick={() => onZoom({ src: card.img, alt: card.title })}
                      style={{ aspectRatio: '16 / 10', borderBottom: '1px solid var(--border)', cursor: 'zoom-in' }}
                    >
                      <img src={card.img} alt={card.title} loading="lazy" className="zoomable-img" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                    </div>
                    <div style={{ padding: 22 }}>
                      <div style={{ width: 38, height: 38, borderRadius: 10, background: `${card.color}14`, color: card.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                        <Icon size={19} />
                      </div>
                      <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 8 }}>{card.title}</h3>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.58 }}>{card.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 34, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/pricing" className="btn btn-primary">{t.licensing.ctaStore} <ArrowRight size={15} /></Link>
            <Link to="/contact" className="btn btn-secondary">{t.licensing.ctaQuote}</Link>
          </div>
        </div>
      </section>

      {/* 8. MULTI-OS PLAYERS ECOSYSTEM */}
      <section className="section section-white">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow teal">{t.players.eyebrow}</span>
            <h2>{t.players.title}</h2>
            <p>{t.players.subtitle}</p>
          </Reveal>

          <div className="grid-4" style={{ gap: 16 }}>
            {PLAYER_PLATFORMS.slice(0, 8).map((pl, i) => (
              <Reveal key={pl.name} delay={i * 0.04}>
                <div className="card" style={{ padding: '20px', height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <span style={{ width: 34, height: 34, borderRadius: 9, background: '#eff6ff', color: '#2563eb', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Monitor size={17} />
                    </span>
                    <span className={`badge ${pl.status === 'Production' ? 'badge-green' : 'badge-blue'}`}>
                      {pl.status}
                    </span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.02rem', fontWeight: 700 }}>{pl.name}</h3>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
                      {pl.runtime}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto', paddingTop: 6 }}>
                    {pl.offline && (
                      <span className="badge badge-teal"><WifiOff size={10} /> Offline</span>
                    )}
                    {pl.voice && (
                      <span className="badge badge-indigo"><Mic size={10} /> TTS</span>
                    )}
                    {pl.faV2 && (
                      <span className="badge badge-blue"><Eye size={10} /> FA v2</span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/os-devices" className="btn btn-secondary btn-lg">
              {t.players.cta} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FEATURED CASE STUDY: PANELO MEDICAL CENTER */}
      <section className="section section-tinted">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t.caseStudy.eyebrow}</span>
            <h2>{t.caseStudy.title}</h2>
            <p>{t.caseStudy.subtitle}</p>
          </Reveal>

          <div className="grid-4" style={{ marginBottom: 32 }}>
            {t.caseStudy.stats.map((st) => (
              <div key={st.v} className="card" style={{ padding: '20px', textAlign: 'center' }}>
                <div className="text-gradient" style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 800 }}>
                  {st.k}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600, marginTop: 4 }}>
                  {st.v}
                </div>
              </div>
            ))}
          </div>

          <div className="grid-3" style={{ gap: 18 }}>
            {HEALTHCARE_GALLERY.slice(0, 6).map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div
                  className="card zoomable-wrap"
                  onClick={() => onZoom({ src: item.img, alt: item.title })}
                  style={{ overflow: 'hidden', cursor: 'zoom-in' }}
                >
                  <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="zoomable-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                    />
                  </div>
                  <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border)' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>{item.title}</span>
                    <span className="badge badge-blue">{item.tag}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 34, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/solutions" className="btn btn-primary btn-lg">
              {t.caseStudy.ctaPrimary} <ArrowRight size={16} />
            </Link>
            <Link to="/templates" className="btn btn-secondary btn-lg">
              View All Templates
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FINAL CLEAN CTA */}
      <section className="section section-white">
        <div className="container">
          <Reveal>
            <div
              style={{
                borderRadius: 28,
                padding: 'clamp(36px, 6vw, 68px)',
                background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdfa 52%, #eef2ff 100%)',
                border: '1px solid #bfdbfe',
                textAlign: 'center',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <span className="eyebrow" style={{ background: '#ffffff' }}>{t.cta.eyebrow}</span>
              <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', fontWeight: 800, marginBottom: 16 }}>
                {t.cta.title}
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: 660, margin: '0 auto 30px' }}>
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
