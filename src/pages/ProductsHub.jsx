import { Link } from 'react-router-dom';
import {
  Utensils,
  CalendarCheck,
  Coins,
  Users,
  ShoppingBag,
  Compass,
  CalendarDays,
  Newspaper,
  MonitorPlay,
  Sparkles,
  ArrowRight,
  Package,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PRODUCTS, PRODUCTS_COPY } from '../data/productsData';

const ICON_MAP = {
  Utensils,
  CalendarCheck,
  Coins,
  Users,
  ShoppingBag,
  Compass,
  CalendarDays,
  Newspaper,
  MonitorPlay,
  Sparkles,
};

export default function ProductsHub() {
  const { lang } = useLang();
  const c = PRODUCTS_COPY[lang] || PRODUCTS_COPY.en;

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <Package size={14} /> {c.menuLabel}
          </span>
          <h1>{c.hubTitle}</h1>
          <p>{c.hubSub}</p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 24 }}>
            {PRODUCTS.map((p, i) => {
              const Icon = ICON_MAP[p.icon] || Package;
              return (
                <Reveal key={p.slug} delay={(i % 4) * 0.04}>
                  <Link
                    to={`/products/${p.slug}`}
                    className="card"
                    style={{
                      overflow: 'hidden',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      textDecoration: 'none',
                    }}
                  >
                    <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', position: 'relative', background: '#f1f5f9' }}>
                      <img
                        src={p.heroImg}
                        alt={p.label[lang] || p.label.en}
                        loading="lazy"
                        className="zoomable-img"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: 12,
                          left: 12,
                          background: 'rgba(255,255,255,0.94)',
                          color: p.color,
                          padding: '5px 12px',
                          borderRadius: 999,
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          backdropFilter: 'blur(6px)',
                        }}
                      >
                        <Icon size={14} /> {p.label[lang] || p.label.en}
                      </span>
                    </div>
                    <div style={{ padding: 22, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 8 }}>
                        {p.heroHeadline[lang] || p.heroHeadline.en}
                      </h2>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.58, marginBottom: 16 }}>
                        {p.heroSub[lang] || p.heroSub.en}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                        {p.deployments.slice(0, 3).map((d) => (
                          <span key={d.ind.en} className="badge badge-slate">
                            {d.ind[lang] || d.ind.en}
                          </span>
                        ))}
                      </div>
                      <span style={{ marginTop: 'auto', fontSize: '0.86rem', fontWeight: 700, color: p.color, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        {lang === 'id' ? 'Lihat Fitur & Penerapan' : lang === 'zh' ? '查看功能与场景' : 'Explore Features & Use Cases'} <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
