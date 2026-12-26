import { useState } from 'react';
import { CheckCircle2, ArrowUpRight, Mail, Globe2, Server } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { PageVisualBanner } from '../components/PageVisualBanner';
import { CMS_PORTAL_URL, API_DOCS_URL, ADDON_SERVICES } from '../data/showcaseData';

const COPY = {
  en: {
    eyebrow: 'Request Quote & Consultation',
    title: 'Tell Us About Your Screens & Services',
    subtitle: 'Whether piloting a single clinic screen or rolling out a multi-floor hospital, retail chain, or on-premises corporate network, our team will prepare a tailored quote.',
    name: 'Full Name *',
    email: 'Work Email *',
    company: 'Organization / Company',
    screens: 'Estimated Screens',
    deployment: 'Preferred Deployment',
    addons: 'Interested Add-On Services',
    notes: 'Project Notes',
    notesPh: 'Target OS/hardware, timeline, integrations (ERP/POS/HIS), or multi-language needs...',
    submit: 'Prepare Custom Quote Request',
    readyTitle: 'Quote Request Ready',
    sendEmail: 'Send via Email',
    openCms: 'Open CMS Portal',
    cmsCard: 'Live CMS Portal',
    cmsCardDesc: 'Ready to try Pi3 directly? Sign in or register on pi3.panelo.co to explore the Add-On Store and wizard.',
    apiCard: 'Technical & API Docs',
    apiCardDesc: 'Explore OAuth 2.0 + PKCE setup, webhook signature checks, and endpoint examples in EN / ID / ZH.',
    readApi: 'Read Open API Docs',
  },
  id: {
    eyebrow: 'Minta Penawaran & Konsultasi',
    title: 'Ceritakan Kebutuhan Layar & Layanan Anda',
    subtitle: 'Mulai dari uji coba 1 layar klinik hingga implementasi rumah sakit multi-lantai, jaringan retail, atau kantor on-premises, tim kami siap menyusun penawaran terbaik.',
    name: 'Nama Lengkap *',
    email: 'Email Kerja *',
    company: 'Organisasi / Perusahaan',
    screens: 'Perkiraan Jumlah Layar',
    deployment: 'Model Deploy Pilihan',
    addons: 'Layanan Add-On yang Diminati',
    notes: 'Catatan Proyek',
    notesPh: 'Target OS/perangkat, jadwal, integrasi (ERP/POS/HIS), atau kebutuhan multi-bahasa...',
    submit: 'Siapkan Permintaan Penawaran',
    readyTitle: 'Permintaan Penawaran Siap',
    sendEmail: 'Kirim lewat Email',
    openCms: 'Buka Portal CMS',
    cmsCard: 'Portal CMS Live',
    cmsCardDesc: 'Ingin mencoba Pi3 langsung? Masuk atau daftar di pi3.panelo.co untuk membuka Add-On Store dan wizard.',
    apiCard: 'Dokumentasi Teknis & API',
    apiCardDesc: 'Pelajari setup OAuth 2.0 + PKCE, verifikasi webhook, dan contoh endpoint dalam EN / ID / ZH.',
    readApi: 'Baca Dokumentasi Open API',
  },
  zh: {
    eyebrow: '获取报价与方案咨询',
    title: '告诉我们您的屏幕规模与场景需求',
    subtitle: '无论是单屏诊所试点，还是多层医院、连锁零售或内网私有化部署，我们的团队都将为您定制方案。',
    name: '姓名 *',
    email: '工作邮箱 *',
    company: '公司 / 机构',
    screens: '预计屏幕数量',
    deployment: '部署方式偏好',
    addons: '感兴趣的增值服务',
    notes: '项目补充说明',
    notesPh: '目标硬件/系统、上线时间、ERP/POS/HIS 集成或多语言需求...',
    submit: '生成定制报价申请',
    readyTitle: '报价申请已准备好',
    sendEmail: '通过邮件发送',
    openCms: '打开 CMS 后台',
    cmsCard: '在线 CMS 后台',
    cmsCardDesc: '想直接体验 Pi3？前往 pi3.panelo.co 登录或注册即可浏览插件商店与向导。',
    apiCard: '技术与 API 文档',
    apiCardDesc: '查看 OAuth 2.0 + PKCE、Webhook 验签及中/英/印三语接口示例。',
    readApi: '阅读开放 API 文档',
  },
};

export default function Contact() {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;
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

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.subtitle}</p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <PageVisualBanner
            src="/lifestyle/page_contact_consult.webp"
            alt="Friendly consultation room for tailored signage planning"
            eyebrow={lang === 'id' ? 'Konsultasi Santai & Cepat' : lang === 'zh' ? '轻松快速沟通' : 'Friendly Consultation'}
            title={lang === 'id' ? 'Diskusikan Skenario Layar Anda Bersama Tim Kami' : lang === 'zh' ? '与我们一起规划您的专属屏幕方案' : 'Design Your Screen Experience Together'}
            desc={lang === 'id' ? 'Ceritakan lokasi & jumlah layar — kami siapkan demo langsung sesuai industri Anda (Healthcare, F&B, Kantor, Retail, Hotel, atau Kampus).' : lang === 'zh' ? '告诉我们场景与屏幕数量，我们为您安排定制演示与清晰报价。' : 'Tell us about your lobby, clinic, café, or office — we will tailor a live walkthrough and straightforward quote to match your goals.'}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.85fr', gap: 28, alignItems: 'start' }} className="contact-grid">
            <div className="card" style={{ padding: 32 }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                  <CheckCircle2 size={48} color="#059669" style={{ margin: '0 auto 14px' }} />
                  <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 10 }}>{c.readyTitle}</h2>
                  <p style={{ color: 'var(--text-muted)', maxWidth: 460, margin: '0 auto 22px', lineHeight: 1.65 }}>
                    <strong>{form.name}</strong> • {form.screens} • {form.deployment} • {form.services.join(', ')}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <a
                      href={`mailto:hello@panelo.co?subject=${encodeURIComponent(`Pi3 Quote Request - ${form.company || form.name}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nScreens: ${form.screens}\nDeployment: ${form.deployment}\nAdd-Ons: ${form.services.join(', ')}\n\nNotes:\n${form.notes}`)}`}
                      className="btn btn-primary"
                    >
                      <Mail size={16} /> {c.sendEmail}
                    </a>
                    <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      {c.openCms} <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label style={labelStyle}>{c.name}</label>
                      <input required style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" />
                    </div>
                    <div>
                      <label style={labelStyle}>{c.email}</label>
                      <input required type="email" style={inputStyle} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" />
                    </div>
                  </div>
                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label style={labelStyle}>{c.company}</label>
                      <input style={inputStyle} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Panelo Medical Center" />
                    </div>
                    <div>
                      <label style={labelStyle}>{c.screens}</label>
                      <select style={inputStyle} value={form.screens} onChange={(e) => setForm({ ...form, screens: e.target.value })}>
                        <option value="1-10">1 – 10</option>
                        <option value="11-50">11 – 50</option>
                        <option value="51-200">51 – 200</option>
                        <option value="200+">200+ (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>{c.deployment}</label>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {['Cloud SaaS', 'On-Premises / LAN', 'Hybrid'].map((d) => (
                        <button key={d} type="button" onClick={() => setForm({ ...form, deployment: d })} className={`btn btn-sm ${form.deployment === d ? 'btn-primary' : 'btn-secondary'}`}>
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>{c.addons}</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {ADDON_SERVICES.map((svc) => {
                        const checked = form.services.includes(svc.name);
                        return (
                          <button key={svc.id} type="button" onClick={() => toggleService(svc.name)} style={{ padding: '7px 13px', borderRadius: 999, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', border: `1px solid ${checked ? svc.color : 'var(--border)'}`, background: checked ? `${svc.color}18` : '#ffffff', color: checked ? svc.color : 'var(--text-secondary)' }}>
                            {checked ? '✓ ' : '+ '}{svc.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>{c.notes}</label>
                    <textarea rows={4} style={{ ...inputStyle, resize: 'vertical' }} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder={c.notesPh} />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                    {c.submit}
                  </button>
                </form>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <Globe2 size={18} color="#2563eb" />
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{c.cmsCard}</h3>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 14, lineHeight: 1.58 }}>{c.cmsCardDesc}</p>
                <a href={CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  {c.openCms} <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <Server size={18} color="#4f46e5" />
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{c.apiCard}</h3>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 14, lineHeight: 1.58 }}>{c.apiCardDesc}</p>
                <a href={API_DOCS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  {c.readApi} <ArrowUpRight size={14} />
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

const labelStyle = { display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 };
const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#ffffff', color: '#0f172a', fontSize: '0.92rem', outline: 'none' };
