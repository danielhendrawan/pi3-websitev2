import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight, ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PageVisualBanner } from '../components/PageVisualBanner';
import { DeviceFrame } from '../components/DeviceFrame';
import { ADDON_SERVICES } from '../data/showcaseData';

export default function Services({ onZoom }) {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow teal">{t.services.eyebrow}</span>
          <h1>{t.services.title}</h1>
          <p>{t.services.subtitle}</p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <PageVisualBanner
            src="/lifestyle/page_services_pharmacy.webp"
            alt="Modern pharmacy and service counter powered by Pi3 add-ons"
            eyebrow={lang === 'id' ? 'Satu Ekosistem Terpadu' : lang === 'zh' ? '一体化生态模块' : 'One Unified Experience'}
            title={lang === 'id' ? 'Aktifkan Layanan Interaktif Sesuai Alur Bisnis Anda' : lang === 'zh' ? '围绕业务流程按需启用交互模块' : 'Plug In Real Operational Workflows, Not Clutter'}
            desc={lang === 'id' ? 'Dari apotek & klinik hingga kafe dan lobi kantor — semua layanan berbagi media, layar, dan tim yang sama.' : lang === 'zh' ? '从药房诊所到咖啡厅与办公大堂，所有模块共享素材与屏幕。' : 'From pharmacies and clinics to cafés and offices, every interactive service shares your media library, screens, and staff permissions.'}
          />
          {ADDON_SERVICES.map((svc, idx) => (
            <Reveal key={svc.id} delay={idx * 0.02}>
              <div className="card" style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 22 }}>
                  <div style={{ maxWidth: 680 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                      <span style={{ padding: '4px 10px', borderRadius: 999, fontSize: '0.73rem', fontWeight: 700, background: `${svc.color}18`, color: svc.color }}>
                        {svc.category[lang] || svc.category.en}
                      </span>
                      <span className="badge badge-slate">{svc.badge}</span>
                    </div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 10 }}>{svc.name}</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}>
                      {svc.summary[lang] || svc.summary.en}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {svc.liveUrl && (
                      <a href={svc.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                        {t.services.liveDemo} <ArrowUpRight size={14} />
                      </a>
                    )}
                    <Link to="/contact" className="btn btn-primary btn-sm">
                      {t.hero.ctaQuote}
                    </Link>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                  {svc.highlights.map((h) => (
                    <span key={h} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', padding: '5px 12px', borderRadius: 999, border: '1px solid var(--border)', background: '#f8fafc', color: 'var(--text-secondary)', fontWeight: 500 }}>
                      <CheckCircle2 size={14} style={{ color: svc.color }} /> {h}
                    </span>
                  ))}
                </div>

                <div
                  className={svc.publicFrame === 'phone' ? 'split-phone' : 'grid-2'}
                  style={{
                    gap: 20,
                    alignItems: 'center',
                  }}
                >
                  <DeviceFrame type="desktop" src={svc.cmsImg} alt={`${svc.name} CMS`} url={`pi3.panelo.co/services/${svc.id}`} badge="CMS ADMIN" onZoom={onZoom} />
                  <div style={{ maxWidth: svc.publicFrame === 'phone' ? 220 : '100%', margin: '0 auto', width: '100%' }}>
                    <DeviceFrame type={svc.publicFrame} src={svc.publicImg} alt={`${svc.name} Live`} url={`live.pi3.panelo.co/${svc.id}`} badge="LIVE VIEW" onZoom={onZoom} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          <div style={{ textAlign: 'center', marginTop: 12 }}>
            <Link to="/pricing" className="btn btn-primary btn-lg">
              {t.growth.ctaStore} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
