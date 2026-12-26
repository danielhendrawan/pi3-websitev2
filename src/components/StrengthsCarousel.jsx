import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  ScanFace,
  Layers,
  WifiOff,
  MonitorPlay,
  Smartphone,
  FileSpreadsheet,
  Compass,
  ShoppingBag,
  Code2,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { STRENGTHS, STRENGTHS_HEAD_COPY } from '../data/strengthsData';

const ICON_MAP = {
  Sparkles,
  ScanFace,
  Layers,
  WifiOff,
  MonitorPlay,
  Smartphone,
  FileSpreadsheet,
  Compass,
  ShoppingBag,
  Code2,
};

export function StrengthsCarousel() {
  const { lang } = useLang();
  const h = STRENGTHS_HEAD_COPY[lang] || STRENGTHS_HEAD_COPY.en;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const pillStripRef = useRef(null);

  const isRunning = !paused && !hoverPaused;

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % STRENGTHS.length);
    }, 5500);
    return () => clearInterval(id);
  }, [isRunning]);

  useEffect(() => {
    const strip = pillStripRef.current;
    if (!strip) return;
    const btn = strip.children[index];
    if (!btn) return;
    const targetLeft = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [index]);

  useEffect(() => {
    const next = STRENGTHS[(index + 1) % STRENGTHS.length];
    if (next?.img) {
      const preload = new Image();
      preload.src = next.img;
    }
  }, [index]);

  const active = STRENGTHS[index] || STRENGTHS[0];
  const SlideIcon = ICON_MAP[active.icon] || Sparkles;

  const goPrev = () => setIndex((prev) => (prev - 1 + STRENGTHS.length) % STRENGTHS.length);
  const goNext = () => setIndex((prev) => (prev + 1) % STRENGTHS.length);

  return (
    <section
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      style={{
        position: 'relative',
        padding: '40px 0 42px',
        background: `linear-gradient(135deg, ${active.bg} 0%, #ffffff 55%, #f8fafc 100%)`,
        borderBottom: '1px solid var(--border)',
        overflow: 'hidden',
        transition: 'background 0.45s ease',
      }}
    >
      <div className="container">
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
              minHeight: 416,
            }}
            className="strength-hero-grid"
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
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.025em',
                  marginBottom: 18,
                  maxWidth: '100%',
                }}
              >
                <SlideIcon size={14} />
                <span>{active.badge[lang] || active.badge.en}</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.2rem, 4.1vw, 3.55rem)',
                  fontWeight: 800,
                  lineHeight: 1.09,
                  marginBottom: 16,
                }}
              >
                {active.title[lang] || active.title.en}
              </h1>

              <p
                style={{
                  fontSize: '1.04rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.65,
                  marginBottom: 26,
                  maxWidth: 530,
                }}
              >
                {active.subtitle[lang] || active.subtitle.en}
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <Link to={active.ctaTo} className="btn btn-primary btn-lg">
                  {h.explore} <ArrowRight size={17} />
                </Link>
                <a href="#verticals" className="btn btn-secondary btn-lg">
                  {h.secondary}
                </a>
              </div>

              <p style={{ marginTop: 18, fontSize: '0.82rem', color: 'var(--text-subtle)', fontWeight: 500 }}>
                {h.trust}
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
                  alt={active.pill[lang] || active.pill.en}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />

                {/* Top-Right Strength Number Tag */}
                <div
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: 14,
                    background: 'rgba(15, 23, 42, 0.8)',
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
                  {h.live} #{active.num}
                </div>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous strength"
                  style={arrowStyle('left')}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next strength"
                  style={arrowStyle('right')}
                >
                  <ChevronRight size={18} />
                </button>

                {isRunning && (
                  <div
                    key={`sbar-${index}`}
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

              {/* Floating Outcome Card */}
              <div
                className="strength-stat-card"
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
                    minWidth: 44,
                    height: 36,
                    padding: '0 9px',
                    borderRadius: 10,
                    background: active.bg,
                    color: active.color,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                  }}
                >
                  {active.outcomeVal}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                    {active.pill[lang] || active.pill.en}
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    {active.outcomeLabel[lang] || active.outcomeLabel.en}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom 10-Slide Selector Bar */}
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
            aria-label={paused ? 'Play strengths carousel' : 'Pause strengths carousel'}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
            <span>{index + 1}/{STRENGTHS.length}</span>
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
            {STRENGTHS.map((sl, i) => {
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
                  {sl.num}. {sl.pill[lang] || sl.pill.en}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .strength-hero-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 26px !important; min-height: auto !important; }
          .strength-stat-card { position: static !important; margin-top: 12px; }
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
