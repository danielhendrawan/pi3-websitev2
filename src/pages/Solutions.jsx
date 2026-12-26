import { Link } from 'react-router-dom';
import {
  Coffee,
  ShoppingBag,
  Landmark,
  Stethoscope,
  GraduationCap,
  Factory,
  Truck,
  BedDouble,
  Car,
  Plane,
  LayoutGrid,
  ArrowRight,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { INDUSTRIES } from '../data/industriesData';

const ICON_MAP = {
  Coffee,
  ShoppingBag,
  Landmark,
  Stethoscope,
  GraduationCap,
  Factory,
  Truck,
  BedDouble,
  Car,
  Plane,
  LayoutGrid,
};

const COPY = {
  en: {
    eyebrow: '11 Vertical Markets',
    title: 'Pick Your Industry — Built Around Real People & Daily Needs',
    subtitle:
      'Every industry page pairs real human interaction visuals with tailored pain points, suggested Pi3 add-on services, and ready-to-use widgets.',
    openBtn: 'Explore Solution',
    cta: 'Need a Custom Industry Setup?',
  },
  id: {
    eyebrow: '11 Industri Vertikal',
    title: 'Pilih Industri Anda — Dirancang untuk Kebutuhan Nyata',
    subtitle:
      'Setiap halaman industri menyajikan visual interaksi manusia, solusi masalah harian, saran layanan add-on, dan daftar widget siap pakai.',
    openBtn: 'Lihat Solusi',
    cta: 'Butuh Paket Khusus Industri Anda?',
  },
  zh: {
    eyebrow: '11 大垂直行业',
    title: '选择您的行业 —— 围绕真实访客与日常需求打造',
    subtitle:
      '每个行业专属页面均包含双图人文场景、痛点解析、推荐增值服务及即插即用组件建议。',
    openBtn: '查看方案',
    cta: '需要定制行业方案？',
  },
};

export default function Solutions() {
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
          <div className="grid-3" style={{ gap: 22 }}>
            {INDUSTRIES.map((ind, idx) => {
              const Icon = ICON_MAP[ind.icon] || LayoutGrid;
              return (
                <Reveal key={ind.slug} delay={idx * 0.03}>
                  <Link
                    to={`/solutions/${ind.slug}`}
                    className="card"
                    style={{
                      overflow: 'hidden',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      textDecoration: 'none',
                    }}
                  >
                    <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', position: 'relative', background: ind.bg }}>
                      <img
                        src={ind.heroImg}
                        alt={ind.label[lang] || ind.label.en}
                        loading="lazy"
                        className="zoomable-img"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: 12,
                          left: 12,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '5px 11px',
                          borderRadius: 999,
                          background: 'rgba(255,255,255,0.94)',
                          color: ind.color,
                          fontSize: '0.73rem',
                          fontWeight: 700,
                          backdropFilter: 'blur(6px)',
                        }}
                      >
                        <Icon size={13} /> {ind.label[lang] || ind.label.en}
                      </span>
                    </div>

                    <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <h2 style={{ fontSize: '1.14rem', fontWeight: 700, marginBottom: 6, lineHeight: 1.28 }}>
                        {ind.heroHeadline[lang] || ind.heroHeadline.en}
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: 14 }}>
                        {ind.short[lang] || ind.short.en}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
                        {ind.suggestedServices.slice(0, 3).map((s) => (
                          <span key={s} className="badge badge-slate" style={{ fontSize: '0.68rem' }}>{s}</span>
                        ))}
                      </div>
                      <span style={{ marginTop: 'auto', fontSize: '0.85rem', fontWeight: 700, color: ind.color, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        {c.openBtn} <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 46 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {c.cta} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
