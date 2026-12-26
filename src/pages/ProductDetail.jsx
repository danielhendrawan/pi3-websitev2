import { Link, useParams, Navigate } from 'react-router-dom';
import {
  Utensils,
  CalendarCheck,
  Coins,
  Users,
  ShoppingBag,
  Compass,
  CalendarDays,
  Newspaper,
  MonitorPlay,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  Building2,
  Maximize2,
  MonitorSmartphone,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PRODUCTS } from '../data/productsData';

const ICON_MAP = {
  Utensils,
  CalendarCheck,
  Coins,
  Users,
  ShoppingBag,
  Compass,
  CalendarDays,
  Newspaper,
  MonitorPlay,
  Sparkles,
};

const UI = {
  en: {
    backAll: 'All 10 Products',
    featEyebrow: 'Deployable Capabilities',
    featTitle: 'Features You Can Turn On in This Product',
    featSub: 'Every capability below runs inside the same easy Pi3 dashboard — no separate plugins or messy maintenance.',
    indEyebrow: 'Where & How It Is Deployed',
    indTitle: 'Industries That Use This Product & Deployment Forms',
    indSub: 'See real spaces adopting this module and the exact screen setup typically installed.',
    indCol: 'Industry',
    formCol: 'Typical Form Factor & Setup',
    realLabel: 'Inside Pi3 CMS',
    realTitle: 'Real Dashboard & Control Screen',
    realDesc: 'Your team updates layouts, schedules, prices, and rules from one bright browser dashboard or the Pi3 Android CMS mobile app.',
    exploreOther: 'Explore Other Products',
    ctaTitle: 'Want to See This Product Live With Your Own Content?',
    ctaSub: 'Book a quick demo tailored to your venue, screen layout, and workflow.',
    ctaBtn: 'Book a Demo / Request Quote',
    zoom: 'Click to zoom',
  },
  id: {
    backAll: 'Semua 10 Produk',
    featEyebrow: 'Fitur Penerapan',
    featTitle: 'Fitur Apa Saja yang Bisa Digunakan di Produk Ini',
    featSub: 'Semua fitur di bawah tersedia di satu dashboard Pi3 yang sama — tanpa plugin terpisah atau perawatan rumit.',
    indEyebrow: 'Industri & Bentuk Penerapan',
    indTitle: 'Industri yang Bisa Menggunakannya & Bentuk Implementasinya',
    indSub: 'Lihat contoh bidang industri beserta format layar & perangkat yang umum dipasang di lapangan.',
    indCol: 'Industri',
    formCol: 'Bentuk Penerapan & Format Layar',
    realLabel: 'Di Dalam CMS Pi3',
    realTitle: 'Tampilan Asli Dashboard & Pengaturan',
    realDesc: 'Tim Anda mengelola konten, jadwal, harga, dan aturan langsung dari browser modern atau aplikasi mobile Pi3 Android CMS.',
    exploreOther: 'Jelajahi Produk Lainnya',
    ctaTitle: 'Ingin Melihat Demo Langsung Dengan Konten Anda?',
    ctaSub: 'Jadwalkan demo singkat sesuai lokasi, ukuran layar, dan alur kerja tim Anda.',
    ctaBtn: 'Jadwalkan Demo / Penawaran',
    zoom: 'Klik untuk perbesar',
  },
  zh: {
    backAll: '全部 10 款产品',
    featEyebrow: '核心可部署功能',
    featTitle: '本产品支持的关键实用功能',
    featSub: '以下能力均内置于统一的 Pi3 后台，无需拼凑第三方插件。',
    indEyebrow: '适用行业与部署形态',
    indTitle: '哪些行业在使用及常见安装形式',
    indSub: '了解典型行业的实际部署方式与推荐屏幕形态。',
    indCol: '适用行业',
    formCol: '常见部署形态与屏幕配置',
    realLabel: 'Pi3 后台实景',
    realTitle: '真实管理界面与操作体验',
    realDesc: '团队可通过浏览器或 Pi3 安卓移动应用随时更新内容、价格、排期与规则。',
    exploreOther: '浏览更多产品',
    ctaTitle: '想结合您的真实场景体验演示？',
    ctaSub: '预约针对您场地与屏幕数量的专属演示。',
    ctaBtn: '预约演示 / 获取报价',
    zoom: '点击放大',
  },
};

export default function ProductDetail({ onZoom }) {
  const { slug } = useParams();
  const { lang } = useLang();
  const u = UI[lang] || UI.en;

  const idx = PRODUCTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return <Navigate to="/products" replace />;

  const prod = PRODUCTS[idx];
  const Icon = ICON_MAP[prod.icon] || Sparkles;
  const prev = PRODUCTS[(idx - 1 + PRODUCTS.length) % PRODUCTS.length];
  const next = PRODUCTS[(idx + 1) % PRODUCTS.length];
  const isInternalDemo = prod.liveDemoUrl.startsWith('/');

  return (
    <div>
      {/* 1. HERO */}
      <section
        style={{
          padding: '54px 0 64px',
          background: `linear-gradient(135deg, ${prod.bg} 0%, #ffffff 55%, #f8fafc 100%)`,
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <Link
            to="/products"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.84rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              marginBottom: 22,
            }}
          >
            <ArrowLeft size={15} /> {u.backAll}
          </Link>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.02fr) minmax(0, 1.12fr)',
              gap: 40,
              alignItems: 'center',
            }}
            className="prod-hero-grid"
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
                  border: `1px solid ${prod.color}44`,
                  color: prod.color,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  marginBottom: 18,
                }}
              >
                <Icon size={15} /> {prod.label[lang] || prod.label.en}
              </span>

              <h1
                style={{
                  fontSize: 'clamp(2.1rem, 4vw, 3.35rem)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginBottom: 16,
                }}
              >
                {prod.heroHeadline[lang] || prod.heroHeadline.en}
              </h1>

              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.66,
                  marginBottom: 26,
                  maxWidth: 560,
                }}
              >
                {prod.heroSub[lang] || prod.heroSub.en}
              </p>

              {/* 3 Outcome Pills */}
              <div className="grid-3" style={{ gap: 10, marginBottom: 26, maxWidth: 520 }}>
                {prod.outcomes.map((o) => (
                  <div
                    key={o.l.en}
                    style={{
                      padding: '12px 10px',
                      borderRadius: 14,
                      background: '#ffffff',
                      border: `1px solid ${prod.color}2a`,
                      textAlign: 'center',
                      boxShadow: 'var(--shadow-xs)',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem', color: prod.color }}>
                      {o.v}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', lineHeight: 1.3, marginTop: 2 }}>
                      {o.l[lang] || o.l.en}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {isInternalDemo ? (
                  <Link to={prod.liveDemoUrl} className="btn btn-primary btn-lg">
                    {prod.liveDemoLabel[lang] || prod.liveDemoLabel.en} <ArrowRight size={16} />
                  </Link>
                ) : (
                  <a href={prod.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                    {prod.liveDemoLabel[lang] || prod.liveDemoLabel.en} <ArrowUpRight size={16} />
                  </a>
                )}
                <Link to="/contact" className="btn btn-secondary btn-lg">
                  {u.ctaBtn}
                </Link>
              </div>
            </div>

            {/* Hero Visual */}
            <div
              className="zoomable-wrap"
              onClick={() => onZoom && onZoom({ src: prod.heroImg, alt: prod.label[lang] || prod.label.en })}
              style={{
                borderRadius: 24,
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
                border: `1.5px solid ${prod.color}30`,
                aspectRatio: '16 / 10',
                cursor: 'zoom-in',
                background: '#f1f5f9',
                position: 'relative',
              }}
            >
              <img
                src={prod.heroImg}
                alt={prod.label[lang] || prod.label.en}
                className="zoomable-img"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span className="zoom-hint">
                <Maximize2 size={12} /> {u.zoom}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY FEATURES GRID */}
      <section className="section section-white">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow" style={{ background: prod.bg, color: prod.color, borderColor: `${prod.color}38` }}>
              {u.featEyebrow}
            </span>
            <h2>{u.featTitle}</h2>
            <p>{u.featSub}</p>
          </Reveal>

          <div className="grid-3" style={{ gap: 20 }}>
            {prod.features.map((f, i) => (
              <Reveal key={f.t.en} delay={(i % 3) * 0.05}>
                <div className="card" style={{ padding: 24, height: '100%', background: '#ffffff' }}>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: prod.bg,
                      color: prod.color,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 14,
                    }}
                  >
                    <CheckCircle2 size={19} />
                  </span>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: 8 }}>
                    {f.t[lang] || f.t.en}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {f.d[lang] || f.d.en}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INDUSTRIES & DEPLOYMENT FORMS */}
      <section className="section section-subtle">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow teal">
              <MonitorSmartphone size={14} /> {u.indEyebrow}
            </span>
            <h2>{u.indTitle}</h2>
            <p>{u.indSub}</p>
          </Reveal>

          <div className="grid-2" style={{ gap: 20 }}>
            {prod.deployments.map((d, i) => (
              <Reveal key={d.ind.en} delay={(i % 2) * 0.05}>
                <Link
                  to={`/solutions/${d.slug}`}
                  className="card"
                  style={{
                    padding: 24,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    background: '#ffffff',
                    textDecoration: 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        fontWeight: 800,
                        fontSize: '1.06rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          background: prod.bg,
                          color: prod.color,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Building2 size={17} />
                      </span>
                      {d.ind[lang] || d.ind.en}
                    </span>
                    <ArrowRight size={16} color={prod.color} />
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: '#f8fafc', borderLeft: `3px solid ${prod.color}` }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginBottom: 4 }}>
                      {u.formCol}
                    </div>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {d.form[lang] || d.form.en}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REAL CMS SCREEN PREVIEW */}
      <section className="section section-white">
        <div className="container">
          <div
            className="grid-2"
            style={{ gap: 36, alignItems: 'center' }}
          >
            <div>
              <span className="eyebrow indigo">{u.realLabel}</span>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: 14 }}>
                {u.realTitle}
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.66, marginBottom: 22 }}>
                {u.realDesc}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/pricing" className="btn btn-primary btn-sm">
                  {lang === 'id' ? 'Lihat Add-On Store' : lang === 'zh' ? '前往应用商店' : 'View Add-On Store'} <ArrowRight size={15} />
                </Link>
                <Link to="/how-it-works" className="btn btn-secondary btn-sm">
                  {lang === 'id' ? 'Lihat Cara Mudah Kelola' : lang === 'zh' ? '了解如何轻松管理' : 'See How Easy It Is'}
                </Link>
              </div>
            </div>

            <div
              className="frame-desktop zoomable-wrap"
              onClick={() => onZoom && onZoom({ src: prod.realScreenImg, alt: `${prod.label.en} — Pi3 CMS` })}
              style={{ cursor: 'zoom-in' }}
            >
              <div className="frame-desktop-bar">
                <div className="frame-dots"><span /><span /><span /></div>
                <span className="frame-url">pi3.panelo.co / {prod.slug}</span>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>LIVE CMS</span>
              </div>
              <img
                src={prod.realScreenImg}
                alt={`${prod.label.en} CMS interface`}
                className="zoomable-img"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. PREV / NEXT + FINAL CTA */}
      <section className="section section-subtle">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 42 }}>
            <Link to={`/products/${prev.slug}`} className="btn btn-secondary">
              <ArrowLeft size={16} /> {prev.label[lang] || prev.label.en}
            </Link>
            <Link to={`/products/${next.slug}`} className="btn btn-secondary">
              {next.label[lang] || next.label.en} <ArrowRight size={16} />
            </Link>
          </div>

          <div
            style={{
              borderRadius: 26,
              padding: 'clamp(32px, 5vw, 56px)',
              background: `linear-gradient(135deg, ${prod.bg} 0%, #eff6ff 60%, #f0fdfa 100%)`,
              border: '1px solid var(--border-blue)',
              textAlign: 'center',
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 800, marginBottom: 12 }}>
              {u.ctaTitle}
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto 24px' }}>
              {u.ctaSub}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary btn-lg">
                {u.ctaBtn} <ArrowRight size={17} />
              </Link>
              <Link to="/products" className="btn btn-secondary btn-lg">
                {u.exploreOther}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .prod-hero-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 26px !important; }
        }
      `}</style>
    </div>
  );
}
