import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';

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

const LOGOS = [
  { id: 'antara', name: 'LKBN Antara', src: '/client-logos/antara.webp', h: 38 },
  { id: 'sambal-bakar', name: 'Sambal Bakar', src: '/client-logos/sambal-bakar.webp', h: 60 },
  { id: 'uob', name: 'UOB Bank', src: '/client-logos/uob.webp', h: 38 },
  { id: 'danone', name: 'Danone', src: '/client-logos/danone.webp', h: 48 },
  { id: 'bni', name: 'BNI Bank', src: '/client-logos/bni.webp', h: 40 },
];

export function TrustedClientsStrip() {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;

  // Repeat logos in each half-track so ultrawide monitors always look seamless
  const halfTrack = [...LOGOS, ...LOGOS];

  return (
    <section
      className="section-sm section-white"
      style={{
        borderBottom: '1px solid var(--border)',
        paddingTop: 28,
        paddingBottom: 30,
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--text-muted)',
            }}
          >
            {c.label}
          </span>
          <Link
            to="/clients"
            style={{
              fontSize: '0.84rem',
              fontWeight: 600,
              color: 'var(--blue-600)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            {c.cta} <ArrowRight size={14} />
          </Link>
        </div>

        {/* Seamless Infinite Left -> Right Monochrome Logo Marquee (bounded by container) */}
        <div className="logo-marquee-viewport" aria-label="Trusted client logos">
          <div className="logo-marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="logo-marquee-group" aria-hidden={dup === 1}>
                {halfTrack.map((logo, idx) => (
                  <Link
                    key={`${dup}-${logo.id}-${idx}`}
                    to="/clients"
                    className="logo-marquee-item"
                    title={logo.name}
                    tabIndex={dup === 1 ? -1 : 0}
                  >
                    <img
                      src={logo.src}
                      alt={dup === 1 ? '' : logo.name}
                      style={{ height: logo.h, width: 'auto', display: 'block' }}
                    />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .logo-marquee-viewport {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 8px 0;
          mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
        }
        .logo-marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeLeftToRight 30s linear infinite;
          will-change: transform;
        }
        .logo-marquee-viewport:hover .logo-marquee-track {
          animation-play-state: paused;
        }
        .logo-marquee-group {
          display: flex;
          align-items: center;
          gap: 68px;
          padding-right: 68px;
          flex-shrink: 0;
        }
        .logo-marquee-item {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          opacity: 0.88;
          transition: opacity 0.22s ease, transform 0.22s ease;
          flex-shrink: 0;
        }
        .logo-marquee-item:hover {
          opacity: 1;
          transform: scale(1.06);
        }
        @keyframes marqueeLeftToRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0%, 0, 0); }
        }
        @media (max-width: 768px) {
          .logo-marquee-group {
            gap: 44px;
            padding-right: 44px;
          }
          .logo-marquee-track {
            animation-duration: 24s;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .logo-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
