import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Maximize2, ShieldCheck, Building2, MonitorSmartphone } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { CLIENTS, CLIENT_CATEGORIES } from '../data/clientsData';

const COPY = {
  en: {
    eyebrow: 'Real-World Deployments',
    title: 'Trusted by Leading Brands, Banks & Public Spaces',
    subtitle:
      'See how Pi3 powers live screens every day — from airport news kiosks and national banking lobbies to open-air culinary counters and multinational offices.',
    stats: [
      { icon: Building2, v: '5', l: 'Featured Enterprise Brands' },
      { icon: MonitorSmartphone, v: '4+', l: 'Formats: Kiosk, Videotron, Menu & Office' },
      { icon: ShieldCheck, v: 'Live', l: 'Real Production Installations' },
    ],
    ctaTitle: 'Want to See Your Brand Running on Pi3?',
    ctaSub: 'Book a quick walkthrough tailored to your locations and hardware.',
    ctaBtn: 'Book a Free Demo / Quote',
    zoomHint: 'Click photo to zoom',
  },
  id: {
    eyebrow: 'Implementasi Nyata',
    title: 'Dipercaya Brand, Bank & Ruang Publik Terkemuka',
    subtitle:
      'Lihat bagaimana Pi3 menggerakkan layar aktif setiap hari — mulai dari kiosk berita bandara dan lobi perbankan nasional hingga konter kuliner ramai dan kantor perusahaan global.',
    stats: [
      { icon: Building2, v: '5', l: 'Brand Enterprise Unggulan' },
      { icon: MonitorSmartphone, v: '4+', l: 'Format: Kiosk, Videotron, Menu & Kantor' },
      { icon: ShieldCheck, v: 'Live', l: 'Instalasi Produksi Nyata' },
    ],
    ctaTitle: 'Ingin Melihat Brand Anda Berjalan dengan Pi3?',
    ctaSub: 'Jadwalkan demo singkat sesuai kebutuhan lokasi dan perangkat Anda.',
    ctaBtn: 'Jadwalkan Demo / Penawaran',
    zoomHint: 'Klik foto untuk perbesar',
  },
  zh: {
    eyebrow: '真实落地案例',
    title: '深受知名品牌、银行与公共空间信赖',
    subtitle:
      '看看 Pi3 如何在真实场景中每日稳定运行——涵盖机场新闻终端、全国性银行网点、热门餐饮门店与跨国企业办公区。',
    stats: [
      { icon: Building2, v: '5', l: '精选代表客户' },
      { icon: MonitorSmartphone, v: '4+', l: '屏幕形态：终端、大屏、菜单与办公屏' },
      { icon: ShieldCheck, v: 'Live', l: '真实生产环境部署' },
    ],
    ctaTitle: '想让您的品牌也用上 Pi3 吗？',
    ctaSub: '预约针对您场地与硬件定制的快速演示。',
    ctaBtn: '预约免费演示 / 报价',
    zoomHint: '点击放大查看',
  },
};

export default function Clients({ onZoom }) {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;
  const [filter, setFilter] = useState('all');

  const visible = filter === 'all' ? CLIENTS : CLIENTS.filter((x) => x.category === filter);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.subtitle}</p>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <div className="container">
          <div className="grid-3" style={{ gap: 20 }}>
            {c.stats.map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.l} className="card" style={{ padding: '22px 24px', display: 'flex', alignItems: 'center', gap: 16, background: '#f8fafc' }}>
                  <span style={{ width: 44, height: 44, borderRadius: 12, background: '#dbeafe', color: '#1d4ed8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={22} />
                  </span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, lineHeight: 1 }}>{st.v}</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 4, fontWeight: 500 }}>{st.l}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Monochrome Transparent Client Logos Bar */}
          <div
            style={{
              marginTop: 32,
              paddingTop: 28,
              borderTop: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              flexWrap: 'wrap',
              gap: '22px 40px',
            }}
          >
            {CLIENTS.map((cl) => (
              <a
                key={cl.id}
                href={`#client-${cl.id}`}
                title={cl.name}
                style={{ display: 'inline-flex', alignItems: 'center', opacity: 0.88, transition: 'opacity 0.2s ease, transform 0.2s ease' }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'scale(1)'; }}
              >
                <img
                  src={cl.logo}
                  alt={cl.name}
                  style={{ height: cl.logoH, width: 'auto', display: 'block' }}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          {/* Category Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 38 }}>
            {CLIENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`btn btn-sm ${filter === cat.id ? 'btn-primary' : 'btn-secondary'}`}
              >
                {cat.label[lang] || cat.label.en}
              </button>
            ))}
          </div>

          {/* Alternating Client Case Studies */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {visible.map((client, idx) => {
              const rev = idx % 2 === 1;
              const isPortrait = client.orientation === 'portrait';
              return (
                <Reveal key={client.id} delay={0.04}>
                  <div
                    id={`client-${client.id}`}
                    className="card grid-2"
                    style={{
                      padding: 'clamp(22px, 3vw, 34px)',
                      gap: 32,
                      alignItems: 'center',
                      borderTop: `3px solid ${client.color}`,
                      scrollMarginTop: 92,
                    }}
                  >
                    {/* Photo Frame */}
                    <div
                      className="zoomable-wrap"
                      onClick={() => onZoom && onZoom({ src: client.img, alt: `${client.name} — ${client.solution[lang] || client.solution.en}` })}
                      style={{
                        order: rev ? 2 : 1,
                        borderRadius: 18,
                        overflow: 'hidden',
                        background: client.bg,
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        maxHeight: isPortrait ? 520 : 380,
                        cursor: 'zoom-in',
                        position: 'relative',
                      }}
                    >
                      <img
                        src={client.img}
                        alt={`${client.name} live Pi3 installation`}
                        loading="lazy"
                        className="zoomable-img"
                        style={{
                          width: isPortrait ? 'auto' : '100%',
                          height: isPortrait ? '100%' : 'auto',
                          maxHeight: isPortrait ? 520 : 380,
                          maxWidth: '100%',
                          objectFit: isPortrait ? 'contain' : 'cover',
                          display: 'block',
                        }}
                      />
                      <span className="zoom-hint">
                        <Maximize2 size={12} /> {c.zoomHint}
                      </span>
                    </div>

                    {/* Case Study Story */}
                    <div style={{ order: rev ? 1 : 2 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                        <span
                          style={{
                            padding: '4px 12px',
                            borderRadius: 999,
                            fontSize: '0.73rem',
                            fontWeight: 700,
                            background: client.bg,
                            color: client.color,
                          }}
                        >
                          {client.sector[lang] || client.sector.en}
                        </span>
                        <span className="badge badge-slate">
                          {client.solution[lang] || client.solution.en}
                        </span>
                      </div>

                      {client.logo && (
                        <div style={{ marginBottom: 12 }}>
                          <img
                            src={client.logo}
                            alt={`${client.name} logo`}
                            style={{ height: client.logoH, width: 'auto', display: 'block' }}
                          />
                        </div>
                      )}
                      <h2 style={{ fontSize: 'clamp(1.7rem, 2.6vw, 2.2rem)', fontWeight: 800, marginBottom: 8 }}>
                        {client.name}
                      </h2>
                      <h3 style={{ fontSize: '1.12rem', fontWeight: 600, color: client.color, marginBottom: 14, lineHeight: 1.38 }}>
                        {client.headline[lang] || client.headline.en}
                      </h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.66, marginBottom: 20 }}>
                        {client.story[lang] || client.story.en}
                      </p>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 22 }}>
                        {client.tags.map((tag) => (
                          <span key={tag} className="badge badge-slate" style={{ padding: '5px 11px', fontSize: '0.74rem' }}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link to="/contact" className="btn btn-secondary btn-sm">
                        {c.ctaBtn} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section section-white">
        <div className="container">
          <div
            style={{
              borderRadius: 24,
              padding: 'clamp(32px, 5vw, 56px)',
              background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdfa 55%, #eef2ff 100%)',
              border: '1px solid #bfdbfe',
              textAlign: 'center',
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: 10 }}>{c.ctaTitle}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>{c.ctaSub}</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {c.ctaBtn} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
