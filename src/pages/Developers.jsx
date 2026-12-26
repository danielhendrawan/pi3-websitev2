import { Link } from 'react-router-dom';
import { ArrowUpRight, Shield, Webhook, Gauge, KeyRound, BookOpen, Code2 } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { DeviceFrame } from '../components/DeviceFrame';
import { API_DOCS_URL } from '../data/showcaseData';

const SAMPLE_SNIPPET = `// 1. Call Pi3 Open API v1 with scoped OAuth 2.0 Bearer token
const res = await fetch('https://api3.panelo.co/api/v1/displays', {
  headers: {
    'Authorization': 'Bearer pi3_at_xxxxxxxx',
    'Idempotency-Key': 'req-2026-0001'
  }
});

// 2. Push real-time content update across screens & services
await fetch('https://api3.panelo.co/api/v1/services/menu/items', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer pi3_at_xxxxxxxx',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Matcha Wellness Bowl',
    price: 42000,
    available: true
  })
});`;

export default function Developers({ onZoom }) {
  const { lang, t } = useLang();
  const c = {
    en: {
      eyebrow: 'Open API Platform • Canva Connect Model',
      title: 'Integrate Every Screen & Service via OAuth 2.0',
      sub: 'Third-party ERPs, hospital HIS, POS systems, and custom apps subscribe under the Open API add-on, receive scoped OAuth 2.0 + PKCE S256 access, and automate Digital Signage plus all 8 services safely.',
      docsBtn: 'Open Multi-Language API Docs',
      specBtn: 'OpenAPI 3.1 Spec (JSON)',
      qsEyebrow: 'Quickstart Snippet',
      qsTitle: 'Clean REST Endpoints. Predictable Errors.',
      qsDesc: 'Manage displays, playlists, schedules, media, room bookings, menu catalogs, ESL products, currency rates, queue tickets, self-orders, wayfinding POIs, and advertising campaigns programmatically.',
      qsBtn: 'Request Developer Sandbox Access',
    },
    id: {
      eyebrow: 'Platform Open API • Model Canva Connect',
      title: 'Integrasikan Setiap Layar & Layanan melalui OAuth 2.0',
      sub: 'ERP, HIS rumah sakit, sistem POS, dan aplikasi pihak ketiga berlangganan lewat add-on Open API, memperoleh akses OAuth 2.0 + PKCE S256 ber-scope, serta mengotomasi Signage dan 8 layanan lain dengan aman.',
      docsBtn: 'Buka Dokumentasi API Multi-Bahasa',
      specBtn: 'Spesifikasi OpenAPI 3.1 (JSON)',
      qsEyebrow: 'Contoh Cepat',
      qsTitle: 'Endpoint REST Bersih. Error Terprediksi.',
      qsDesc: 'Kelola display, playlist, jadwal, media, room booking, menu, produk ESL, kurs FX, antrian, self-order, POI wayfinding, dan kampanye iklan secara programatik.',
      qsBtn: 'Minta Akses Sandbox Developer',
    },
    zh: {
      eyebrow: '开放 API 平台 • Canva Connect 模式',
      title: '通过 OAuth 2.0 集成所有屏幕与服务',
      sub: '第三方 ERP、医院 HIS、POS 与自定义应用通过 Open API 订阅接入 OAuth 2.0 + PKCE S256，安全自动化数字标牌及全部 8 项增值服务。',
      docsBtn: '打开多语言 API 文档',
      specBtn: 'OpenAPI 3.1 规范 (JSON)',
      qsEyebrow: '快速上手',
      qsTitle: '清晰 REST 接口，规范错误返回。',
      qsDesc: '以编程方式管理屏幕、播放列表、排期、媒体、会议室、菜单、电子价签、汇率、排队、自助点餐、导览点位与广告投放。',
      qsBtn: '申请开发者沙盒权限',
    },
  }[lang] || {};
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow indigo">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.sub}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
            <a href={API_DOCS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              <BookOpen size={17} /> {c.docsBtn} <ArrowUpRight size={16} />
            </a>
            <a
              href="https://api3.panelo.co/api/v1/openapi.json"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg"
            >
              <Code2 size={17} /> {c.specBtn}
            </a>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-4" style={{ marginBottom: 48 }}>
            {[
              { icon: KeyRound, color: '#4f46e5', title: 'OAuth 2.0 + PKCE S256', desc: 'Authorization code with PKCE, client_credentials, refresh rotation & revoke.' },
              { icon: Shield, color: '#2563eb', title: 'Dual-Gated Scopes', desc: '39+ /api/v1/* endpoints checked by both tenant license & OAuth scope.' },
              { icon: Webhook, color: '#0d9488', title: 'HMAC-SHA256 Webhooks', desc: 'Signed event deliveries with retry tracking for display, order & queue events.' },
              { icon: Gauge, color: '#d97706', title: 'Rate Limits & Idempotency', desc: 'Per-plan quotas and Idempotency-Key protection for safe POS/ERP retries.' },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.title} delay={i * 0.05}>
                  <div className="card" style={{ padding: 22, height: '100%' }}>
                    <span style={{ width: 38, height: 38, borderRadius: 10, background: `${f.color}16`, color: f.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                      <Icon size={19} />
                    </span>
                    <h3 style={{ fontSize: '1.06rem', fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{f.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="grid-2" style={{ gap: 28, alignItems: 'center', marginBottom: 48 }}>
            <div>
              <span className="eyebrow">{c.qsEyebrow}</span>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 12 }}>
                {c.qsTitle}
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.65 }}>
                {c.qsDesc}
              </p>
              <Link to="/contact" className="btn btn-primary">
                {c.qsBtn}
              </Link>
            </div>
            <pre className="code-block">{SAMPLE_SNIPPET}</pre>
          </div>

          <div className="grid-2" style={{ gap: 24 }}>
            <DeviceFrame
              type="desktop"
              src="/showcase/50_open_api_portal.webp"
              alt="Pi3 Open API Developer Portal"
              url="pi3.panelo.co/services/open-api"
              badge="DEVELOPER PORTAL"
              onZoom={onZoom}
            />
            <DeviceFrame
              type="desktop"
              src="/showcase/51_open_api_docs_en.webp"
              alt="Pi3 Multi-Language How to Use API Docs"
              url="pi3.panelo.co/?apiDocs=1"
              badge="EN / ID / ZH DOCS"
              onZoom={onZoom}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
