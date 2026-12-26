import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { HEALTHCARE_GALLERY } from '../data/showcaseData';

export default function Templates({ onZoom }) {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Live Template Gallery</span>
          <h1>Real Layouts &amp; Kiosk Views Built in Pi3</h1>
          <p>
            Every screen below was designed and rendered inside our live Panelo Medical Center showcase tenant — landscape, portrait, kiosk, KDS, and mobile QR formats ready to clone.
          </p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div className="grid-3" style={{ gap: 22 }}>
            {HEALTHCARE_GALLERY.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.04}>
                <div
                  className="card zoomable-wrap"
                  onClick={() => onZoom({ src: item.img, alt: item.title })}
                  style={{ overflow: 'hidden', cursor: 'zoom-in', height: '100%', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', background: '#f1f5f9' }}>
                    <img src={item.img} alt={item.title} loading="lazy" className="zoomable-img" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                  </div>
                  <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{item.title}</span>
                    <span className="badge badge-blue">{item.tag}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Request Custom Template Pack <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
