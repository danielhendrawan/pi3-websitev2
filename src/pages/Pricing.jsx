import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PageVisualBanner } from '../components/PageVisualBanner';
import { DeviceFrame } from '../components/DeviceFrame';
import { ADDON_SERVICES, CMS_PORTAL_URL } from '../data/showcaseData';

export default function Pricing({ onZoom }) {
  const { lang, t } = useLang();
  const isId = lang === 'id';
  const isZh = lang === 'zh';
  const tr = {
    coreTitle: isId ? 'Lisensi Inti Pi3 Digital Signage' : isZh ? 'Pi3 核心数字标牌授权' : 'Pi3 Core Digital Signage License',
    coreDesc: isId
      ? 'Lisensi fleksibel per layar dengan opsi Cloud SaaS atau On-Premises. Sudah termasuk seluruh fitur desain, jadwal, sinkronisasi, dan analitik inti.'
      : isZh
      ? '灵活按屏幕授权，支持云端 SaaS 或本地部署。包含全部核心设计、排期、同步与分析功能。'
      : 'Flexible per-display licensing with Cloud SaaS or On-Premises deployment. Includes every core design, scheduling, sync, and analytics capability.',
    coreItems: isId
      ? ['Canvas Designer & Timeline', 'Media Library, Cutter & GDrive/YT', 'Playlist & Jadwal 5 Layer', 'Sinkronisasi Layar & Video Wall', 'Log Audit Proof of Play', 'QR, Touch & Face Analytics v2', 'Player Multi-OS Offline-First', 'EN / ID / ZH + Approval Konten']
      : isZh
      ? ['画布设计器与时间轴', '媒体库、剪辑与 GDrive/YT', '播放列表与 5 层排期', '多屏同步与拼接墙', '播放证明审计日志', 'QR、触控与客流分析 v2', '多系统离线优先播放器', '中/英/印三语 + 内容审批']
      : ['Canvas Designer & Timeline', 'Media Library, Cutter & GDrive/YT', 'Playlists & 5-Layer Schedules', 'Sync Display & Video Walls', 'Proof of Play Audit Logs', 'QR, Touch & Face Analytics v2', 'Multi-OS Offline-First Players', 'EN / ID / ZH + Role Approvals'],
    addonHead: isId ? '9 Layanan Add-On Modular' : isZh ? '9 大模块化增值服务' : '9 Modular Add-On Services',
    addonSub: isId
      ? 'Pilih kombinasi layanan sesuai kebutuhan organisasi Anda. Hubungi kami untuk penawaran volume multi-cabang.'
      : isZh
      ? '按需自由组合服务模块，欢迎联系获取多门店或年度批量报价。'
      : 'Select any combination of services for your organization. Contact our team for tailored multi-site, hospital, retail chain, or annual volume quotes.',
    details: isId ? 'Detail' : isZh ? '详情' : 'Details',
  };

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
          <PageVisualBanner
            src="/lifestyle/page_pricing_exec.webp"
            alt="Modern boardroom planning modular digital signage rollout"
            eyebrow={isId ? 'Mulai Kecil, Tumbuh Fleksibel' : isZh ? '从小起步，弹性扩容' : 'Start Small, Scale Confidently'}
            title={isId ? 'Bayar Hanya Sesuai Kebutuhan Tiap Lokasi' : isZh ? '按站点实际需求灵活启用' : 'Only Activate What Each Site Actually Uses'}
            desc={isId ? 'Aktifkan layanan per lokasi tanpa biaya berlebih — mulai dari layar informasi lobi hingga antrian, menu, room booking, dan wayfinding.' : isZh ? '无需为闲置功能付费——从大厅信息屏按需扩展至叫号、菜单、会议室与导览。' : 'No rigid all-in bundles. Start with one lobby TV and switch on Room Booking, Menu Boards, Queues, AI FA, or Wayfinding whenever your team is ready.'}
          />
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
                  {tr.coreTitle}
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 18, lineHeight: 1.65 }}>
                  {tr.coreDesc}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginBottom: 22 }}>
                  {tr.coreItems.map((item) => (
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
            <h2>{tr.addonHead}</h2>
            <p>{tr.addonSub}</p>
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
                      {tr.details}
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
