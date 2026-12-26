import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { FAQS } from '../data/showcaseData';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Frequently Asked Questions</span>
          <h1>Everything You Need to Know Before Deploying Pi3</h1>
          <p>Answers on modular licensing, offline reliability, multi-OS players, Open API, and Cloud vs On-Premises setups.</p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container" style={{ maxWidth: 820 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FAQS.map((item, i) => {
              const open = openIdx === i;
              return (
                <Reveal key={item.q} delay={i * 0.03}>
                  <div className="card" style={{ overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(open ? -1 : i)}
                      style={{
                        width: '100%',
                        padding: '18px 22px',
                        background: open ? '#eff6ff' : '#ffffff',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 16,
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-primary)' }}>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          color: 'var(--blue-600)',
                          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {open && (
                      <div style={{ padding: '16px 22px 20px', color: 'var(--text-secondary)', fontSize: '0.93rem', lineHeight: 1.68, borderTop: '1px solid var(--border)' }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Still Have Questions? Talk to Us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
