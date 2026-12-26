import { Link } from 'react-router-dom';
import { Monitor, Code2, ShieldCheck, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { ArchitectureFlow } from '../components/ArchitectureFlow';
import { API_DOCS_URL } from '../data/showcaseData';

export default function ForIT() {
  const { t } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow indigo">{t.itBand.eyebrow}</span>
          <h1>Architecture, Hardware Compatibility &amp; Open API</h1>
          <p>
            Everything your IT, security, and engineering teams need to evaluate Pi3 — Cloud SaaS or On-Premises deployment, 10+ player OS runtimes, and Canva-style OAuth 2.0 integration.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-3" style={{ gap: 22, marginBottom: 48 }}>
            {[
              {
                icon: Monitor,
                color: '#0d9488',
                title: '10+ Player OS Platforms',
                desc: 'Web/PWA, Android TV, Windows, macOS, Linux, Raspberry Pi, Samsung Tizen, LG webOS & Rust lightweight runtime.',
                to: '/os-devices',
                cta: 'Compare Player Matrix',
              },
              {
                icon: Code2,
                color: '#4f46e5',
                title: 'OAuth 2.0 + PKCE Open API',
                desc: 'Connect hospital HIS, POS, ERP, and custom apps across 39+ dual-gated /api/v1/* endpoints and HMAC-SHA256 webhooks.',
                to: '/developers',
                cta: 'Open API Hub',
              },
              {
                icon: ShieldCheck,
                color: '#2563eb',
                title: 'Offline-First & Governance',
                desc: 'Local caching for queues, FX, RSS & Face Analytics v2 plus multi-tenant isolation, RBAC, and approval workflows.',
                to: '/features',
                cta: 'Inspect Core Tools',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 0.05}>
                  <div className="card" style={{ padding: 26, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <span style={{ width: 42, height: 42, borderRadius: 12, background: `${item.color}16`, color: item.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                      <Icon size={21} />
                    </span>
                    <h2 style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: 8 }}>{item.title}</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 18 }}>
                      {item.desc}
                    </p>
                    <Link to={item.to} style={{ marginTop: 'auto', fontWeight: 600, fontSize: '0.88rem', color: item.color, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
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
              Read Interactive API Docs <ArrowUpRight size={16} />
            </a>
            <Link to="/contact" className="btn btn-secondary btn-lg">
              Talk to Solutions Engineering
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
