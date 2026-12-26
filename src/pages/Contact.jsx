import { useState } from 'react';
import { CheckCircle2, ArrowUpRight, Mail, Globe2, Server } from 'lucide-react';
import { CMS_PORTAL_URL, API_DOCS_URL, ADDON_SERVICES } from '../data/showcaseData';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    screens: '1-10',
    deployment: 'Cloud SaaS',
    services: ['Room Booking'],
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (name) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(name)
        ? prev.services.filter((s) => s !== name)
        : [...prev.services, name],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Request Quote &amp; Consultation</span>
          <h1>Tell Us About Your Screens &amp; Services</h1>
          <p>
            Whether you are piloting a single clinic display or rolling out a multi-floor hospital, retail chain, or on-premises corporate network, our team will prepare a tailored quote.
          </p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.85fr', gap: 28, alignItems: 'start' }} className="contact-grid">
            <div className="card" style={{ padding: 32 }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                  <CheckCircle2 size={48} color="#059669" style={{ margin: '0 auto 14px' }} />
                  <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 10 }}>Quote Request Ready</h2>
                  <p style={{ color: 'var(--text-muted)', maxWidth: 460, margin: '0 auto 22px', lineHeight: 1.65 }}>
                    Thank you, <strong>{form.name}</strong>. We captured your configuration ({form.screens} screens • {form.deployment} • {form.services.length} add-ons). You can also open the live CMS portal right away to browse the Add-On Store.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <a
                      href={`mailto:hello@panelo.co?subject=${encodeURIComponent(`Pi3 Quote Request - ${form.company || form.name}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nScreens: ${form.screens}\nDeployment: ${form.deployment}\nAdd-Ons: ${form.services.join(', ')}\n\nNotes:\n${form.notes}`)}`}
                      className="btn btn-primary"
                    >
                      <Mail size={16} /> Send via Email
                    </a>
                    <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      Open CMS Portal <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label style={labelStyle}>Full Name *</label>
                      <input required style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" />
                    </div>
                    <div>
                      <label style={labelStyle}>Work Email *</label>
                      <input required type="email" style={inputStyle} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" />
                    </div>
                  </div>
                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label style={labelStyle}>Organization / Company</label>
                      <input style={inputStyle} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Panelo Medical Center" />
                    </div>
                    <div>
                      <label style={labelStyle}>Estimated Screens</label>
                      <select style={inputStyle} value={form.screens} onChange={(e) => setForm({ ...form, screens: e.target.value })}>
                        <option value="1-10">1 – 10 screens</option>
                        <option value="11-50">11 – 50 screens</option>
                        <option value="51-200">51 – 200 screens</option>
                        <option value="200+">200+ screens (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Preferred Deployment</label>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {['Cloud SaaS', 'On-Premises / LAN', 'Hybrid'].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setForm({ ...form, deployment: d })}
                          className={`btn btn-sm ${form.deployment === d ? 'btn-primary' : 'btn-secondary'}`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Interested Add-On Services</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {ADDON_SERVICES.map((svc) => {
                        const checked = form.services.includes(svc.name);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleService(svc.name)}
                            style={{
                              padding: '7px 13px',
                              borderRadius: 999,
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                              border: `1px solid ${checked ? svc.color : 'var(--border)'}`,
                              background: checked ? `${svc.color}18` : '#ffffff',
                              color: checked ? svc.color : 'var(--text-secondary)',
                            }}
                          >
                            {checked ? '✓ ' : '+ '}
                            {svc.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Project Notes</label>
                    <textarea
                      rows={4}
                      style={{ ...inputStyle, resize: 'vertical' }}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Target OS/hardware, timeline, integrations (ERP/POS/HIS), or multi-language needs..."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                    Prepare Custom Quote Request
                  </button>
                </form>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <Globe2 size={18} color="#2563eb" />
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>Live CMS Portal</h3>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 14, lineHeight: 1.58 }}>
                  Ready to try Pi3 directly? Sign in or register on pi3.panelo.co to explore the Add-On Store and wizard.
                </p>
                <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  Open pi3.panelo.co <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <Server size={18} color="#4f46e5" />
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>Technical &amp; API Docs</h3>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 14, lineHeight: 1.58 }}>
                  Explore OAuth 2.0 + PKCE setup, webhook signature checks, and endpoint examples in EN / ID / ZH.
                </p>
                <a href={API_DOCS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  Read Open API Docs <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <style>{`
            @media (max-width: 900px) {
              .contact-grid { grid-template-columns: minmax(0, 1fr) !important; }
            }
          `}</style>
        </div>
      </section>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.82rem',
  fontWeight: 600,
  color: '#334155',
  marginBottom: 6,
};

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid #cbd5e1',
  background: '#ffffff',
  color: '#0f172a',
  fontSize: '0.92rem',
  outline: 'none',
};
