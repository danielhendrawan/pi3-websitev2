import { Link } from 'react-router-dom';
import { Monitor, Code2, ShieldCheck, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PageVisualBanner } from '../components/PageVisualBanner';
import { ArchitectureFlow } from '../components/ArchitectureFlow';
import { API_DOCS_URL } from '../data/showcaseData';

const COPY = {
  en: {
    title: 'Architecture, Hardware Compatibility & Open API',
    subtitle: 'Everything your IT, security, and engineering teams need to evaluate Pi3 — Cloud SaaS or On-Premises deployment, 10+ player OS runtimes, and Canva-style OAuth 2.0 integration.',
    cards: [
      { title: '10+ Player OS Platforms', desc: 'Web/PWA, Android TV, Windows, macOS, Linux, Raspberry Pi, Samsung Tizen, LG webOS & Rust lightweight runtime.', to: '/os-devices', cta: 'Compare Player Matrix' },
      { title: 'OAuth 2.0 + PKCE Open API', desc: 'Connect hospital HIS, POS, ERP, and custom apps across 39+ dual-gated /api/v1/* endpoints and HMAC-SHA256 webhooks.', to: '/developers', cta: 'Open API Hub' },
      { title: 'Compare vs Yodeck, Xibo & Peers', desc: 'Objective 77-capability matrix compiled from public competitor docs snapshot (Dec 25, 2026).', to: '/compare', cta: 'Open Comparison' },
    ],
    ctaDocs: 'Read Interactive API Docs',
    ctaEng: 'Talk to Solutions Engineering',
  },
  id: {
    title: 'Arsitektur, Kompatibilitas Perangkat & Open API',
    subtitle: 'Semua informasi untuk tim IT, keamanan, dan engineering Anda — deploy Cloud SaaS atau On-Premises, 10+ OS player, dan integrasi OAuth 2.0 ala Canva.',
    cards: [
      { title: '10+ Platform OS Player', desc: 'Web/PWA, Android TV, Windows, macOS, Linux, Raspberry Pi, Samsung Tizen, LG webOS & runtime ringan Rust.', to: '/os-devices', cta: 'Bandingkan Matriks Player' },
      { title: 'Open API OAuth 2.0 + PKCE', desc: 'Hubungkan HIS rumah sakit, POS, ERP, dan aplikasi kustom ke 39+ endpoint /api/v1/* dan webhook HMAC-SHA256.', to: '/developers', cta: 'Buka Hub API' },
      { title: 'Bandingkan vs Yodeck, Xibo & Lainnya', desc: 'Matriks objektif 77 kapabilitas dari dokumentasi publik kompetitor (snapshot 25 Des 2026).', to: '/compare', cta: 'Lihat Perbandingan' },
    ],
    ctaDocs: 'Baca Dokumentasi API Interaktif',
    ctaEng: 'Diskusi dengan Solutions Engineering',
  },
  zh: {
    title: '系统架构、硬件兼容与开放 API',
    subtitle: '为 IT、安全与开发团队准备的完整技术视图——支持云端或私有化部署、10+ 播放器系统与 Canva 风格 OAuth 2.0 集成。',
    cards: [
      { title: '10+ 播放器操作系统', desc: '覆盖 Web/PWA、Android TV、Windows、macOS、Linux、树莓派、Tizen、webOS 与轻量 Rust 运行时。', to: '/os-devices', cta: '对比播放器矩阵' },
      { title: 'OAuth 2.0 + PKCE 开放 API', desc: '通过 39+ 双重鉴权 /api/v1/* 接口与 HMAC-SHA256 Webhook 连接 HIS、POS 与 ERP。', to: '/developers', cta: '进入 API 中心' },
      { title: '对比 Yodeck、Xibo 等竞品', desc: '基于公开官方文档的 77 项能力客观对比（2026年12月25日快照）。', to: '/compare', cta: '查看竞品对比' },
    ],
    ctaDocs: '阅读交互式 API 文档',
    ctaEng: '联系解决方案工程师',
  },
};

export default function ForIT() {
  const { lang, t } = useLang();
  const c = COPY[lang] || COPY.en;
  const icons = [Monitor, Code2, ShieldCheck];
  const colors = ['#0d9488', '#4f46e5', '#2563eb'];

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow indigo">{t.itBand.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.subtitle}</p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <PageVisualBanner
            src="/lifestyle/page_for_it_studio.webp"
            alt="Clean modern workspace for IT and engineering teams"
            eyebrow={lang === 'id' ? 'Ramah Tim IT & Keamanan' : lang === 'zh' ? 'IT 与安全团队友好' : 'IT & Engineering Friendly'}
            title={lang === 'id' ? 'Mudah Diintegrasikan, Aman Dijalankan On-Premises maupun Cloud' : lang === 'zh' ? '易于集成，兼顾云端与本地安全' : 'Easy to Integrate, Safe to Run Anywhere'}
            desc={lang === 'id' ? 'Dukungan 10+ OS player, Open API OAuth 2.0 ala Canva, dan arsitektur tahan offline memberi ketenangan penuh bagi tim IT.' : lang === 'zh' ? '支持 10+ 播放器平台、Canva 风格 OAuth 2.0 开放 API 与离线架构。' : 'Ten-plus player targets, Canva-style OAuth 2.0 APIs, and offline-resilient caching keep IT maintenance low and uptime high.'}
            reverse
          />
          <div className="grid-3" style={{ gap: 22, marginBottom: 48 }}>
            {c.cards.map((item, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={item.title} delay={i * 0.05}>
                  <div className="card" style={{ padding: 26, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <span style={{ width: 42, height: 42, borderRadius: 12, background: `${colors[i]}16`, color: colors[i], display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                      <Icon size={21} />
                    </span>
                    <h2 style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: 8 }}>{item.title}</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 18 }}>{item.desc}</p>
                    <Link to={item.to} style={{ marginTop: 'auto', fontWeight: 600, fontSize: '0.88rem', color: colors[i], display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      {item.cta} <ArrowRight size={15} />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="section-head" style={{ marginBottom: 32 }}>
              <span className="eyebrow teal">{t.arch.eyebrow}</span>
              <h2>{t.arch.title}</h2>
              <p>{t.arch.subtitle}</p>
            </div>
            <ArchitectureFlow />
          </Reveal>

          <div style={{ textAlign: 'center', marginTop: 40, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <a href={API_DOCS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              {c.ctaDocs} <ArrowUpRight size={16} />
            </a>
            <Link to="/contact" className="btn btn-secondary btn-lg">{c.ctaEng}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
