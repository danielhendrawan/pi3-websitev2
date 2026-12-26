import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { DeviceFrame } from '../components/DeviceFrame';
import { ADDON_SERVICES, CMS_PORTAL_URL } from '../data/showcaseData';

export default function Pricing({ onZoom }) {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t.pricing.eyebrow}</span>
          <h1>{t.pricing.title}</h1>
          <p>{t.pricing.subtitle}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {t.pricing.requestQuote} <ArrowRight size={17} />
            </Link>
            <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
              {t.pricing.openStore} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          {/* Core Signage Card */}
          <Reveal>
            <div
              className="card split-pricing"
              style={{
                padding: 32,
                marginBottom: 40,
                background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 65%)',
                border: '1px solid #bfdbfe',
              }}
            >
              <div>
                <span className="badge badge-blue" style={{ marginBottom: 12 }}>{t.pricing.includedBadge}</span>
                <h2 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: 12 }}>
                  Pi3 Core Digital Signage License
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 18, lineHeight: 1.65 }}>
                  Flexible per-display licensing with Cloud SaaS or On-Premises deployment. Includes every core design, scheduling, sync, and analytics capability.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginBottom: 22 }}>
                  {[
                    'Canvas Designer & Timeline',
                    'Media Library, Cutter & GDrive/YT',
                    'Playlists & 5-Layer Schedules',
                    'Sync Display & Video Walls',
                    'Proof of Play Audit Logs',
                    'QR, Touch & Face Analytics v2',
                    'Multi-OS Offline-First Players',
                    'EN / ID / ZH + Role Approvals',
                  ].map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                      <CheckCircle2 size={15} color="#2563eb" /> {item}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Link to="/contact" className="btn btn-primary">{t.pricing.requestQuote}</Link>
                  <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    {t.pricing.openStore} <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <DeviceFrame
                type="desktop"
                src="/showcase/30_addon_store.webp"
                alt="Pi3 Modular Add-On Store inside CMS"
                url="pi3.panelo.co/addon-store"
                badge="ADD-ON STORE"
                onZoom={onZoom}
              />
            </div>
          </Reveal>

          {/* 9 Modular Add-Ons */}
          <div className="section-head" style={{ marginBottom: 36 }}>
            <h2>9 Modular Add-On Services</h2>
            <p>
              Select any combination of services for your organization. Contact our team for tailored multi-site, hospital, retail chain, or annual volume quotes.
            </p>
          </div>

          <div className="grid-3" style={{ gap: 20 }}>
            {ADDON_SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={idx * 0.03}>
                <div className="card" style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        background: `${svc.color}18`,
                        color: svc.color,
                      }}
                    >
                      {svc.id === 'open-api' ? t.pricing.approvalBadge : t.pricing.addonBadge}
                    </span>
                    <span className="badge badge-slate">{svc.badge}</span>
                  </div>
                  <h3 style={{ fontSize: '1.24rem', fontWeight: 700, marginBottom: 8 }}>{svc.name}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.58, marginBottom: 16 }}>
                    {svc.summary[lang] || svc.summary.en}
                  </p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 20 }}>
                    {svc.highlights.slice(0, 3).map((h) => (
                      <li key={h} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={14} style={{ color: svc.color, flexShrink: 0 }} /> {h}
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 'auto', display: 'flex', gap: 8 }}>
                    <Link to="/contact" className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                      {t.pricing.requestQuote}
                    </Link>
                    <Link to="/services" className="btn btn-ghost btn-sm">
                      Details
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
