import { Link } from 'react-router-dom';
import { ArrowUpRight, Shield, Webhook, Gauge, KeyRound, BookOpen, Code2 } from 'lucide-react';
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
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow indigo">Open API Platform • Canva Connect Model</span>
          <h1>Integrate Every Screen &amp; Service via OAuth 2.0</h1>
          <p>
            Third-party ERPs, hospital HIS, POS systems, and custom apps subscribe under the Open API add-on, receive scoped OAuth 2.0 + PKCE S256 access, and automate Digital Signage plus all 8 services safely.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
            <a href={API_DOCS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              <BookOpen size={17} /> Open Multi-Language API Docs <ArrowUpRight size={16} />
            </a>
            <a
              href="https://api3.panelo.co/api/v1/openapi.json"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg"
            >
              <Code2 size={17} /> OpenAPI 3.1 Spec (JSON)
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
              <span className="eyebrow">Quickstart Snippet</span>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 12 }}>
                Clean REST Endpoints. Predictable Errors.
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.65 }}>
                Manage displays, playlists, schedules, media, room bookings, menu catalogs, ESL products, currency rates, queue tickets, self-orders, wayfinding POIs, and advertising campaigns programmatically.
              </p>
              <Link to="/contact" className="btn btn-primary">
                Request Developer Sandbox Access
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
