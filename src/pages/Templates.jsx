import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PageVisualBanner } from '../components/PageVisualBanner';
import { HEALTHCARE_GALLERY } from '../data/showcaseData';

const COPY = {
  en: {
    eyebrow: 'Live Template Gallery',
    title: 'Real Layouts & Kiosk Views Built in Pi3',
    subtitle: 'Every screen below was designed and rendered inside our live Panelo Medical Center showcase tenant — landscape, portrait, kiosk, KDS, and mobile QR formats ready to clone.',
    cta: 'Request Custom Template Pack',
  },
  id: {
    eyebrow: 'Galeri Template Live',
    title: 'Layout & Tampilan Kiosk Nyata yang Dibuat di Pi3',
    subtitle: 'Setiap layar di bawah dirancang dan dijalankan langsung di tenant showcase Panelo Medical Center — format landscape, portrait, kiosk, KDS, dan QR mobile siap dipakai.',
    cta: 'Minta Paket Template Kustom',
  },
  zh: {
    eyebrow: '真实模板库',
    title: '全部版面与终端视图均在 Pi3 实时构建',
    subtitle: '以下每块屏幕均来自 Panelo Medical Center 实时示范租户——横屏、竖屏、自助终端、厨房屏与手机扫码版面即刻复用。',
    cta: '获取定制模板包',
  },
};

export default function Templates({ onZoom }) {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;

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
            src="/lifestyle/page_templates_cafe.webp"
            alt="Fresh appetizing café visuals ready for menu board templates"
            eyebrow={lang === 'id' ? 'Siap Pakai & Mudah Diubah' : lang === 'zh' ? '开箱即用，轻松换图' : 'Ready to Use, Easy to Edit'}
            title={lang === 'id' ? 'Pilih Layout Favorit, Ganti Foto & Langsung Tayang' : lang === 'zh' ? '选定喜欢的版面，换图即刻上线' : 'Pick a Look, Swap Your Photos & Go Live'}
            desc={lang === 'id' ? 'Seluruh template mendukung layar landscape, portrait, kiosk interaktif, hingga tampilan QR mobile.' : lang === 'zh' ? '所有模板覆盖横屏、竖屏、触控终端与手机扫码端。' : 'Every layout adapts effortlessly across landscape TVs, portrait totems, touch kiosks, kitchen screens, and guest mobile phones.'}
          />
          <div className="grid-3" style={{ gap: 22 }}>
            {HEALTHCARE_GALLERY.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.04}>
                <div className="card zoomable-wrap" onClick={() => onZoom({ src: item.img, alt: item.title })} style={{ overflow: 'hidden', cursor: 'zoom-in', height: '100%', display: 'flex', flexDirection: 'column' }}>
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
              {c.cta} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
