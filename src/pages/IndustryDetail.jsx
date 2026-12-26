import { Link, useParams, Navigate } from 'react-router-dom';
import {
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
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Puzzle,
  Maximize2,
  Smartphone,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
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

const UI = {
  en: {
    backAll: 'All 11 Industries',
    painTitle: 'Common Daily Frustrations',
    solTitle: 'How Pi3 Helps Your People & Guests',
    svcEyebrow: 'Recommended Add-On Services',
    svcTitle: 'Suggested Services for This Space',
    widgetEyebrow: 'Ready-to-Use Widgets & Tools',
    widgetTitle: 'Suggested Widgets You Can Drop Into Any Screen',
    easeBadge: 'Easy for Everyday Teams',
    easeTitle: 'Manage Everything in Seconds — From Laptop or Phone',
    easeDesc:
      'Pick a ready template, drag photos from Google Drive or Canva, sync prices from Google Sheets, or speak naturally to Pi3 AI Co-Pilot in the Android CMS app.',
    easeBtn: 'See How Easy It Is',
    exploreOther: 'Explore Other Industries',
    ctaTitle: 'Ready to Tailor Pi3 for Your Space?',
    ctaSub: 'Book a friendly live demo based on your exact floor plan, screen count, and goals.',
    ctaBtn: 'Book a Free Demo / Quote',
    zoom: 'Click to zoom',
  },
  id: {
    backAll: 'Semua 11 Industri',
    painTitle: 'Tantangan Sehari-hari di Lapangan',
    solTitle: 'Cara Pi3 Membantu Tim & Pengunjung Anda',
    svcEyebrow: 'Rekomendasi Layanan Add-On',
    svcTitle: 'Layanan yang Disarankan untuk Industri Ini',
    widgetEyebrow: 'Widget & Alat Siap Pakai',
    widgetTitle: 'Saran Widget yang Bisa Langsung Dipasang ke Layar',
    easeBadge: 'Mudah untuk Tim Sehari-hari',
    easeTitle: 'Kelola Semua dalam Detik — dari Laptop maupun HP',
    easeDesc:
      'Pilih template siap pakai, tarik foto dari Google Drive atau Canva, sinkron harga dari Google Sheets, atau bicara langsung ke Pi3 AI Co-Pilot di aplikasi Android CMS.',
    easeBtn: 'Lihat Kemudahan Kelola',
    exploreOther: 'Jelajahi Industri Lainnya',
    ctaTitle: 'Siap Menyesuaikan Pi3 untuk Ruang Anda?',
    ctaSub: 'Jadwalkan demo langsung sesuai denah lokasi, jumlah layar, dan target tim Anda.',
    ctaBtn: 'Jadwalkan Demo / Penawaran',
    zoom: 'Klik untuk perbesar',
  },
  zh: {
    backAll: '全部 11 个行业',
    painTitle: '日常常见痛点',
    solTitle: 'Pi3 如何帮助您的团队与访客',
    svcEyebrow: '推荐增值服务',
    svcTitle: '适合该行业的核心服务组合',
    widgetEyebrow: '即插即用组件',
    widgetTitle: '推荐搭配的实用组件与工具',
    easeBadge: '日常团队零门槛',
    easeTitle: '电脑或手机，几秒即可更新全部屏幕',
    easeDesc:
      '选择现成模板，从 Google Drive 或 Canva 拖入素材，通过 Google Sheets 同步价格，或直接在安卓端对 Pi3 AI 助手语音操作。',
    easeBtn: '查看有多简单',
    exploreOther: '浏览更多行业',
    ctaTitle: '准备好为您的空间定制 Pi3 了吗？',
    ctaSub: '预约针对您场地规模与屏幕数量的专属在线演示。',
    ctaBtn: '预约免费演示 / 报价',
    zoom: '点击放大',
  },
};

export default function IndustryDetail({ onZoom }) {
  const { slug } = useParams();
  const { lang } = useLang();
  const u = UI[lang] || UI.en;

  const idx = INDUSTRIES.findIndex((x) => x.slug === slug);
  if (idx === -1) return <Navigate to="/solutions" replace />;

  const ind = INDUSTRIES[idx];
  const Icon = ICON_MAP[ind.icon] || LayoutGrid;
  const prev = INDUSTRIES[(idx - 1 + INDUSTRIES.length) % INDUSTRIES.length];
  const next = INDUSTRIES[(idx + 1) % INDUSTRIES.length];
  const isInternalDemo = ind.liveDemoUrl.startsWith('https://www.');

  return (
    <div>
      {/* 1. PEOPLE-CENTRIC HERO */}
      <section
        style={{
          padding: '44px 0 64px',
          background: `linear-gradient(135deg, ${ind.bg} 0%, #ffffff 55%, #f8fafc 100%)`,
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <div style={{ marginBottom: 22 }}>
            <Link
              to="/solutions"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.86rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
              }}
            >
              <ArrowLeft size={15} /> {u.backAll}
            </Link>
          </div>

          <div
            style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.12fr)', gap: 40, alignItems: 'center' }}
            className="industry-hero-grid"
          >
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: '#ffffff',
                  border: `1px solid ${ind.color}44`,
                  color: ind.color,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  marginBottom: 16,
                }}
              >
                <Icon size={15} />
                {ind.label[lang] || ind.label.en}
              </span>

              <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: 18 }}>
                {ind.heroHeadline[lang] || ind.heroHeadline.en}
              </h1>

              <p style={{ fontSize: '1.06rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 26 }}>
                {ind.heroSub[lang] || ind.heroSub.en}
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  {u.ctaBtn} <ArrowRight size={16} />
                </Link>
                {isInternalDemo ? (
                  <Link
                    to={ind.liveDemoUrl.replace('https://www.pi3.panelo.co', '')}
                    className="btn btn-secondary btn-lg"
                  >
                    {ind.liveDemoLabel[lang] || ind.liveDemoLabel.en} <ArrowRight size={15} />
                  </Link>
                ) : (
                  <a href={ind.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
                    {ind.liveDemoLabel[lang] || ind.liveDemoLabel.en} <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>

            {/* Hero People-Centric Visual */}
            <div
              className="zoomable-wrap"
              onClick={() => onZoom && onZoom({ src: ind.heroImg, alt: `${ind.label[lang] || ind.label.en} — Hero` })}
              style={{
                borderRadius: 24,
                overflow: 'hidden',
                border: `1.5px solid ${ind.color}33`,
                boxShadow: 'var(--shadow-lg)',
                aspectRatio: '16 / 10',
                cursor: 'zoom-in',
                background: '#f1f5f9',
                position: 'relative',
              }}
            >
              <img
                src={ind.heroImg}
                alt={ind.heroHeadline[lang] || ind.heroHeadline.en}
                className="zoomable-img"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span className="zoom-hint">
                <Maximize2 size={12} /> {u.zoom}
              </span>
            </div>
          </div>

          <style>{`
            @media (max-width: 960px) {
              .industry-hero-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 28px !important; }
            }
          `}</style>
        </div>
      </section>

      {/* 2. OUTCOME STRIP */}
      <section className="section-sm section-white">
        <div className="container">
          <div className="grid-3" style={{ gap: 20 }}>
            {ind.outcomes.map((o) => (
              <div key={o.l.en} className="card" style={{ padding: '22px 20px', textAlign: 'center', background: ind.bg, borderColor: `${ind.color}33` }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 800, color: ind.color, lineHeight: 1.05 }}>
                  {o.v}
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', marginTop: 6 }}>
                  {o.l[lang] || o.l.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HUMAN STORY + SUPPORTING IMAGE */}
      <section className="section section-subtle">
        <div className="container">
          <div className="card grid-2" style={{ padding: 'clamp(22px, 3vw, 36px)', gap: 34, alignItems: 'center', marginBottom: 30 }}>
            <div
              className="zoomable-wrap"
              onClick={() => onZoom && onZoom({ src: ind.supportImg, alt: `${ind.label[lang] || ind.label.en} — In Action` })}
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                border: '1px solid var(--border)',
                aspectRatio: '16 / 10',
                cursor: 'zoom-in',
                position: 'relative',
              }}
            >
              <img
                src={ind.supportImg}
                alt={ind.storyTitle[lang] || ind.storyTitle.en}
                loading="lazy"
                className="zoomable-img"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span className="zoom-hint">
                <Maximize2 size={12} /> {u.zoom}
              </span>
            </div>

            <div>
              <span className="badge badge-teal" style={{ marginBottom: 12 }}>
                <Sparkles size={12} /> {ind.short[lang] || ind.short.en}
              </span>
              <h2 style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.1rem)', fontWeight: 800, marginBottom: 14, lineHeight: 1.18 }}>
                {ind.storyTitle[lang] || ind.storyTitle.en}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7 }}>
                {ind.story[lang] || ind.story.en}
              </p>
            </div>
          </div>

          {/* Challenges vs How Pi3 Helps */}
          <div className="grid-2" style={{ gap: 22 }}>
            <Reveal>
              <div className="card" style={{ padding: 28, height: '100%' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AlertCircle size={20} color="#d97706" /> {u.painTitle}
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {(ind.challenges[lang] || ind.challenges.en).map((item) => (
                    <li key={item} style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.55, paddingLeft: 14, borderLeft: '3px solid #fde68a' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="card" style={{ padding: 28, height: '100%', borderColor: `${ind.color}44`, background: '#ffffff' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={20} style={{ color: ind.color }} /> {u.solTitle}
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {(ind.solutions[lang] || ind.solutions.en).map((item) => (
                    <li key={item} style={{ fontSize: '0.94rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.55, display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                      <CheckCircle2 size={17} style={{ color: ind.color, flexShrink: 0, marginTop: 3 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. SUGGESTED SERVICES & WIDGETS */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 26 }}>
            <Reveal>
              <div className="card" style={{ padding: 30, height: '100%', background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)' }}>
                <span className="eyebrow" style={{ marginBottom: 12 }}>{u.svcEyebrow}</span>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 18 }}>{u.svcTitle}</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
                  {ind.suggestedServices.map((svc) => (
                    <Link
                      key={svc}
                      to="/services"
                      style={{
                        padding: '10px 16px',
                        borderRadius: 12,
                        background: ind.bg,
                        border: `1px solid ${ind.color}44`,
                        color: ind.color,
                        fontWeight: 700,
                        fontSize: '0.88rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <Sparkles size={14} /> {svc}
                    </Link>
                  ))}
                </div>
                <Link to="/pricing" style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--blue-600)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  View Add-On Store <ArrowRight size={14} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="card" style={{ padding: 30, height: '100%', background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)' }}>
                <span className="eyebrow teal" style={{ marginBottom: 12 }}>
                  <Puzzle size={13} /> {u.widgetEyebrow}
                </span>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 18 }}>{u.widgetTitle}</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                  {ind.suggestedWidgets.map((w) => (
                    <span
                      key={w}
                      style={{
                        padding: '8px 14px',
                        borderRadius: 999,
                        background: '#f1f5f9',
                        border: '1px solid var(--border)',
                        color: 'var(--text-primary)',
                        fontWeight: 600,
                        fontSize: '0.83rem',
                      }}
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. EASE OF USE CALLOUT */}
      <section className="section-sm section-subtle">
        <div className="container">
          <div className="card" style={{ padding: '28px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, background: '#ffffff' }}>
            <div style={{ maxWidth: 680 }}>
              <span className="badge badge-blue" style={{ marginBottom: 10 }}>
                <Smartphone size={12} /> {u.easeBadge}
              </span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 6 }}>{u.easeTitle}</h3>
              <p style={{ fontSize: '0.93rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{u.easeDesc}</p>
            </div>
            <Link to="/how-it-works" className="btn btn-secondary">
              {u.easeBtn} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. PREV / NEXT INDUSTRY NAVIGATOR */}
      <section className="section-sm section-white">
        <div className="container">
          <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', textAlign: 'center', marginBottom: 16 }}>
            {u.exploreOther}
          </div>
          <div className="grid-2" style={{ gap: 16 }}>
            <Link to={`/solutions/${prev.slug}`} className="card" style={{ padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none' }}>
              <ArrowLeft size={18} color={prev.color} />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>← Previous</div>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>{prev.label[lang] || prev.label.en}</div>
              </div>
            </Link>
            <Link to={`/solutions/${next.slug}`} className="card" style={{ padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 14, textDecoration: 'none', textAlign: 'right' }}>
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Next →</div>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>{next.label[lang] || next.label.en}</div>
              </div>
              <ArrowRight size={18} color={next.color} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. WARM FINAL CTA */}
      <section className="section section-subtle">
        <div className="container">
          <div
            style={{
              borderRadius: 24,
              padding: 'clamp(32px, 5vw, 56px)',
              background: `linear-gradient(135deg, ${ind.bg} 0%, #ffffff 55%, #eff6ff 100%)`,
              border: `1px solid ${ind.color}44`,
              textAlign: 'center',
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', fontWeight: 800, marginBottom: 10 }}>{u.ctaTitle}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>{u.ctaSub}</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {u.ctaBtn} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
