import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  HeartHandshake,
  CheckCircle2,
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
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { INDUSTRIES } from '../data/industriesData';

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
};

const GENERAL_COPY = {
  en: {
    pill: 'Overview',
    badge: 'AI-Enabled Digital Signage • Easy for Everyday Teams',
    titleStart: 'Right Information.',
    titleHighlight: 'Right Moment. Powered by AI.',
    subtitle:
      'Manage every screen in seconds by drag & drop or voice AI Co-Pilot, and adapt content automatically with anonymous Face Analytics (FA).',
    primary: 'Explore All 11 Industries',
    secondary: 'See How Easy It Is',
    trust: 'Trusted by LKBN Antara, Sambal Bakar, UOB Bank, Danone & BNI Bank',
    live: 'LIVE EVERYWHERE',
    floatTitle: 'Updated 12 seconds ago',
    floatSub: 'By Marketing • Zero IT tickets',
    explore: 'Explore',
    pausedLabel: 'Paused',
    autoLabel: 'Auto',
  },
  id: {
    pill: 'Ringkasan',
    badge: 'Digital Signage Berbasis AI • Mudah untuk Semua Tim',
    titleStart: 'Informasi Tepat.',
    titleHighlight: 'Momen Tepat. Didukung AI.',
    subtitle:
      'Kelola semua layar dalam hitungan detik lewat drag & drop atau suara AI Co-Pilot, dan sesuaikan iklan otomatis dengan Face Analytics (FA) anonim.',
    primary: 'Jelajahi 11 Industri',
    secondary: 'Lihat Cara Mudahnya',
    trust: 'Dipercaya LKBN Antara, Sambal Bakar, UOB Bank, Danone & BNI Bank',
    live: 'LIVE DI MANA SAJA',
    floatTitle: 'Diperbarui 12 detik lalu',
    floatSub: 'Oleh Marketing • Tanpa tiket IT',
    explore: 'Jelajahi',
    pausedLabel: 'Jeda',
    autoLabel: 'Auto',
  },
  zh: {
    pill: '平台总览',
    badge: 'AI 赋能数字标牌 • 日常团队轻松上手',
    titleStart: '恰当信息，',
    titleHighlight: '恰当时刻，AI 驱动。',
    subtitle:
      '拖拽或通过 AI Co-Pilot 语音即可秒级更新屏幕，并借助匿名人脸分析 (FA) 自动呈现更匹配的内容。',
    primary: '探索全部 11 行业',
    secondary: '看看有多简单',
    trust: '深受 LKBN Antara、Sambal Bakar、UOB、Danone 与 BNI 信赖',
    live: '全场景实时在线',
    floatTitle: '12 秒前刚更新',
    floatSub: '市场团队操作 • 无需 IT',
    explore: '查看',
    pausedLabel: '暂停',
    autoLabel: '自动',
  },
};

const SECTION_HEAD = {
  en: {
    eyebrow: 'Solutions by Industry',
    title: 'Pick Your Space. See How People Use It Every Day.',
    subtitle: 'Swipe through 11 industries or jump straight to your space to explore real outcomes and live demos.',
  },
  id: {
    eyebrow: 'Solusi per Industri',
    title: 'Pilih Ruang Anda. Lihat Cara Tim Menggunakannya Setiap Hari.',
    subtitle: 'Geser 11 industri atau langsung pilih bidang Anda untuk melihat manfaat nyata dan demo interaktif.',
  },
  zh: {
    eyebrow: '行业解决方案',
    title: '选择您的场景，看看每天如何轻松使用。',
    subtitle: '滑动浏览 11 大行业，或直达您的行业查看真实成效与在线演示。',
  },
};

export function HeroCarousel({ generalHeroImg, asSection = false }) {
  const { lang } = useLang();
  const g = GENERAL_COPY[lang] || GENERAL_COPY.en;
  const sh = SECTION_HEAD[lang] || SECTION_HEAD.en;

  // Build 12 slides: 1 General + 11 Industries
  const slides = [
    {
      id: 'general',
      isGeneral: true,
      pill: g.pill,
      color: '#2563eb',
      bg: '#eff6ff',
      badge: g.badge,
      titleStart: g.titleStart,
      titleHighlight: g.titleHighlight,
      subtitle: g.subtitle,
      ctaLabel: g.primary,
      ctaTo: '/solutions',
      secondaryLabel: g.secondary,
      secondaryHref: '#easy-cms',
      img: generalHeroImg || '/lifestyle/hero_general_overview.webp',
      liveLabel: g.live,
      floatTitle: g.floatTitle,
      floatSub: g.floatSub,
      iconKey: null,
    },
    ...INDUSTRIES.map((ind) => ({
      id: ind.slug,
      isGeneral: false,
      pill: ind.label[lang] || ind.label.en,
      color: ind.color,
      bg: ind.bg,
      badge: ind.short[lang] || ind.short.en,
      headline: ind.heroHeadline[lang] || ind.heroHeadline.en,
      subtitle: ind.heroSub[lang] || ind.heroSub.en,
      ctaLabel: `${g.explore} ${ind.label[lang] || ind.label.en}`,
      ctaTo: `/solutions/${ind.slug}`,
      secondaryLabel: g.secondary,
      secondaryHref: '#easy-cms',
      img: ind.heroImg,
      liveLabel: `${(ind.label[lang] || ind.label.en).toUpperCase()}`,
      floatTitle: ind.outcomes[0]?.v || 'Live',
      floatSub: ind.outcomes[0]?.l[lang] || ind.outcomes[0]?.l.en || '',
      iconKey: ind.icon,
    })),
  ];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const pillStripRef = useRef(null);

  const isRunning = !paused && !hoverPaused;

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(id);
  }, [isRunning, slides.length]);

  useEffect(() => {
    const strip = pillStripRef.current;
    if (!strip) return;
    const btn = strip.children[index];
    if (!btn) return;
    const targetLeft = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [index]);

  // Keep slide captions concise; preload next slide image lightly
  useEffect(() => {
    const nextSlide = slides[(index + 1) % slides.length];
    if (nextSlide?.img) {
      const preload = new Image();
      preload.src = nextSlide.img;
    }
  }, [index, slides.length]);

  const active = slides[index] || slides[0];
  const SlideIcon = active.iconKey ? ICON_MAP[active.iconKey] || LayoutGrid : HeartHandshake;

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      id={asSection ? 'verticals' : undefined}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      style={{
        position: 'relative',
        padding: asSection ? '76px 0 68px' : '38px 0 42px',
        background: active.isGeneral
          ? 'var(--grad-soft-mesh), #ffffff'
          : `linear-gradient(135deg, ${active.bg} 0%, #ffffff 55%, #f8fafc 100%)`,
        borderTop: asSection ? '1px solid var(--border)' : 'none',
        borderBottom: '1px solid var(--border)',
        overflow: 'hidden',
        transition: 'background 0.45s ease',
      }}
    >
      <div className="container">
        {asSection && (
          <div className="section-head" style={{ marginBottom: 42 }}>
            <span className="eyebrow">{sh.eyebrow}</span>
            <h2>{sh.title}</h2>
            <p>{sh.subtitle}</p>
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.id}-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.02fr) minmax(0, 1.18fr)',
              gap: 40,
              alignItems: 'center',
              minHeight: 410,
            }}
            className="hero-human-grid"
          >
            {/* Copy Column */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: '#ffffff',
                  border: `1px solid ${active.color}44`,
                  color: active.color,
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  marginBottom: 18,
                  maxWidth: '100%',
                }}
              >
                <SlideIcon size={14} />
                <span>{active.badge}</span>
              </div>

              {active.isGeneral ? (
                asSection ? (
                  <h2
                    style={{
                      fontSize: 'clamp(2.05rem, 3.6vw, 3.1rem)',
                      fontWeight: 800,
                      lineHeight: 1.1,
                      marginBottom: 16,
                    }}
                  >
                    {active.titleStart}{' '}
                    <span className="text-gradient">{active.titleHighlight}</span>
                  </h2>
                ) : (
                  <h1
                    style={{
                      fontSize: 'clamp(2.3rem, 4.3vw, 3.7rem)',
                      fontWeight: 800,
                      lineHeight: 1.08,
                      marginBottom: 16,
                    }}
                  >
                    {active.titleStart}{' '}
                    <span className="text-gradient">{active.titleHighlight}</span>
                  </h1>
                )
              ) : (
                asSection ? (
                  <h2
                    style={{
                      fontSize: 'clamp(1.95rem, 3.3vw, 2.85rem)',
                      fontWeight: 800,
                      lineHeight: 1.12,
                      marginBottom: 16,
                    }}
                  >
                    {active.headline}
                  </h2>
                ) : (
                  <h1
                    style={{
                      fontSize: 'clamp(2.15rem, 3.9vw, 3.35rem)',
                      fontWeight: 800,
                      lineHeight: 1.1,
                      marginBottom: 16,
                    }}
                  >
                    {active.headline}
                  </h1>
                )
              )}

              <p
                style={{
                  fontSize: '1.04rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.65,
                  marginBottom: 26,
                  maxWidth: 530,
                }}
              >
                {active.subtitle}
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <Link to={active.ctaTo} className="btn btn-primary btn-lg">
                  {active.ctaLabel} <ArrowRight size={17} />
                </Link>
                <a href={active.secondaryHref} className="btn btn-secondary btn-lg">
                  {active.secondaryLabel}
                </a>
              </div>

              <p style={{ marginTop: 18, fontSize: '0.82rem', color: 'var(--text-subtle)', fontWeight: 500 }}>
                {g.trust}
              </p>
            </div>

            {/* Visual Column */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  borderRadius: 24,
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: `1.5px solid ${active.color}2e`,
                  aspectRatio: '16 / 10',
                  background: '#f1f5f9',
                  position: 'relative',
                }}
              >
                <img
                  src={active.img}
                  alt={active.pill}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />

                {/* Top-Right Live Tag */}
                <div
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: 14,
                    background: 'rgba(15, 23, 42, 0.78)',
                    backdropFilter: 'blur(8px)',
                    color: '#ffffff',
                    borderRadius: 999,
                    padding: '6px 13px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    letterSpacing: '0.03em',
                  }}
                >
                  <span className="live-dot" style={{ width: 6, height: 6 }} />
                  {active.liveLabel}
                </div>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  style={arrowStyle('left')}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  style={arrowStyle('right')}
                >
                  <ChevronRight size={18} />
                </button>

                {/* Auto-play Progress Bar */}
                {isRunning && (
                  <div
                    key={`bar-${index}`}
                    style={{
                      position: 'absolute',
                      left: 0,
                      bottom: 0,
                      height: 4,
                      background: active.color,
                      animation: 'progressFill 5.5s linear forwards',
                    }}
                  />
                )}
              </div>

              {/* Floating Outcome / Update Badge */}
              <div
                className="hero-stat-card"
                style={{
                  position: 'absolute',
                  left: -16,
                  bottom: 18,
                  background: 'rgba(255,255,255,0.96)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: '11px 16px',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                }}
              >
                <span
                  style={{
                    minWidth: 38,
                    height: 36,
                    padding: '0 8px',
                    borderRadius: 10,
                    background: active.isGeneral ? '#dcfce7' : active.bg,
                    color: active.isGeneral ? '#15803d' : active.color,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                  }}
                >
                  {active.isGeneral ? <CheckCircle2 size={18} /> : active.floatTitle}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                    {active.isGeneral ? active.floatTitle : active.pill}
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    {active.floatSub}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom 12-Slide Selector Bar */}
        <div
          style={{
            marginTop: 28,
            paddingTop: 16,
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            className="btn btn-secondary btn-sm"
            style={{ padding: '6px 11px', fontSize: '0.74rem', flexShrink: 0 }}
            aria-label={paused ? 'Play carousel' : 'Pause carousel'}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
            <span>{index + 1}/{slides.length}</span>
          </button>

          <div
            ref={pillStripRef}
            style={{
              display: 'flex',
              gap: 6,
              overflowX: 'auto',
              paddingBottom: 2,
              scrollbarWidth: 'none',
              flex: 1,
            }}
          >
            {slides.map((sl, i) => {
              const isAct = i === index;
              return (
                <button
                  key={sl.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: `1px solid ${isAct ? sl.color : 'var(--border)'}`,
                    background: isAct ? sl.color : '#ffffff',
                    color: isAct ? '#ffffff' : 'var(--text-secondary)',
                    fontWeight: isAct ? 700 : 500,
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    transition: 'all 0.18s ease',
                  }}
                >
                  {sl.pill}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-human-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 26px !important; min-height: auto !important; }
          .hero-stat-card { position: static !important; margin-top: 12px; }
        }
      `}</style>
    </section>
  );
}

const arrowStyle = (side) => ({
  position: 'absolute',
  top: '50%',
  [side]: 12,
  transform: 'translateY(-50%)',
  width: 36,
  height: 36,
  borderRadius: '50%',
  border: '1px solid rgba(255,255,255,0.65)',
  background: 'rgba(255,255,255,0.88)',
  backdropFilter: 'blur(6px)',
  color: '#0f172a',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  boxShadow: '0 6px 18px rgba(15,23,42,0.18)',
  zIndex: 3,
});
