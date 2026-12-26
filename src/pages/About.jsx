import { Link } from 'react-router-dom';
import { Layers, WifiOff, Globe2, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { DeviceFrame } from '../components/DeviceFrame';

export default function About({ onZoom }) {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Pi3 by Panelo</span>
          <h1>Built to Replace Fragmented Screen Software</h1>
          <p>
            Instead of juggling separate vendors for digital signage, meeting room panels, café menu boards, queue kiosks, and wayfinding, Pi3 unifies everything on one offline-first architecture.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: 48 }}>
            {[
              { icon: Layers, color: '#2563eb', title: 'One Shared Core', desc: 'Media, players, users, roles, schedules, and Proof of Play power all 9 add-on services.' },
              { icon: WifiOff, color: '#0d9488', title: 'Offline-First by Design', desc: 'Real lobbies lose Wi-Fi. Our players cache media, RSS, FX rates, queues, and Face Analytics locally.' },
              { icon: Globe2, color: '#4f46e5', title: 'Open & Multilingual', desc: 'Canva-style OAuth Open API v1 plus live EN / ID / ZH translation control across CMS and public docs.' },
            ].map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div className="card" style={{ padding: 26, height: '100%' }}>
                    <span style={{ width: 42, height: 42, borderRadius: 12, background: `${p.color}16`, color: p.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                      <Icon size={21} />
                    </span>
                    <h3 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: 8 }}>{p.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.62 }}>{p.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <DeviceFrame
            type="desktop"
            src="/showcase/13_dashboard_active.webp"
            alt="Pi3 Operational Dashboard — Panelo Medical Center"
            url="pi3.panelo.co/dashboard"
            badge="OPERATIONAL COMMAND CENTER"
            onZoom={onZoom}
          />

          <div style={{ textAlign: 'center', marginTop: 42 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Partner With Panelo <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
