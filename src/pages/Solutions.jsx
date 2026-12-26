import { Link } from 'react-router-dom';
import { Stethoscope, ShoppingBag, Building2, Landmark, Megaphone, GraduationCap, ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { SOLUTIONS } from '../data/showcaseData';

const ICON_MAP = { Stethoscope, ShoppingBag, Building2, Landmark, Megaphone, GraduationCap };

export default function Solutions({ onZoom }) {
  const { lang } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Industry Solutions</span>
          <h1>Tailored Signage &amp; Service Stacks for Every Vertical</h1>
          <p>
            Start with our industry setup wizard and activate only the add-ons each site requires — from hospitals and cafés to corporate HQs and nationwide DOOH networks.
          </p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div className="grid-2" style={{ gap: 28 }}>
            {SOLUTIONS.map((sol, idx) => {
              const Icon = ICON_MAP[sol.icon] || Building2;
              return (
                <Reveal key={sol.id} delay={idx * 0.05}>
                  <div className="card" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div
                      className="zoomable-wrap"
                      onClick={() => onZoom({ src: sol.img, alt: sol.title[lang] || sol.title.en })}
                      style={{ aspectRatio: '16 / 9', borderBottom: '1px solid var(--border)', cursor: 'zoom-in' }}
                    >
                      <img src={sol.img} alt={sol.title[lang] || sol.title.en} loading="lazy" className="zoomable-img" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                    </div>
                    <div style={{ padding: 26, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                        <span style={{ width: 38, height: 38, borderRadius: 10, background: `${sol.color}16`, color: sol.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={20} />
                        </span>
                        <h2 style={{ fontSize: '1.38rem', fontWeight: 700 }}>{sol.title[lang] || sol.title.en}</h2>
                      </div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.62, marginBottom: 18 }}>
                        {sol.desc[lang] || sol.desc.en}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
                        {sol.modules.map((m) => (
                          <span key={m} className="badge badge-slate">{m}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Request Industry Deployment Plan <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
