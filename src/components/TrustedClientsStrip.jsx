import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { CLIENTS } from '../data/clientsData';
import { Reveal } from './Reveal';

const COPY = {
  en: {
    label: 'Trusted by Real Organizations',
    cta: 'See All Client Stories',
  },
  id: {
    label: 'Dipercaya oleh Organisasi Nyata',
    cta: 'Lihat Semua Studi Kasus Klien',
  },
  zh: {
    label: '真实客户信赖之选',
    cta: '查看全部客户案例',
  },
};

export function TrustedClientsStrip() {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;

  return (
    <section className="section-sm section-white" style={{ borderBottom: '1px solid var(--border)', paddingTop: 34, paddingBottom: 38 }}>
      <div className="container">
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
              {c.label}
            </span>
            <Link to="/clients" style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--blue-600)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {c.cta} <ArrowRight size={14} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gap: 14,
            }}
            className="trusted-clients-grid"
          >
            {CLIENTS.map((client) => (
              <Link
                key={client.id}
                to="/clients"
                className="card"
                style={{
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  textDecoration: 'none',
                  background: '#f8fafc',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                    flexShrink: 0,
                    background: '#fff',
                  }}
                >
                  <img
                    src={client.img}
                    alt={client.name}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {client.name}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: client.color, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {client.sector[lang] || client.sector.en}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        <style>{`
          @media (max-width: 1024px) {
            .trusted-clients-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
          }
          @media (max-width: 640px) {
            .trusted-clients-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
