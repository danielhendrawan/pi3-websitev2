import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, CheckCircle2, Sparkles, Monitor, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { Reveal } from './Reveal';

const SCENARIOS = [
  {
    id: 'hospital-3',
    screens: 3,
    color: '#0d9488',
    bg: '#f0fdfa',
    img: '/lifestyle/sync_display_hospital_3.webp',
    tab: { en: '3-Display Hospital Sync', id: 'Sync 3 Layar Rumah Sakit', zh: '医院 3 屏联播' },
    title: {
      en: '3 Screens Moving as One Calm Panoramic Welcome',
      id: '3 Layar Menyatu Jadi Satu Sambutan Panorama yang Tenang',
      zh: '3 块屏幕化作一幅同步流动的全景迎宾墙',
    },
    desc: {
      en: 'Span wellness visuals, patient welcome messages, and synchronized running text across 3 lobby screens — automatically split and aligned from one layout in Pi3.',
      id: 'Bentangkan visual edukasi kesehatan, sambutan pasien, dan running text tersinkronisasi di 3 layar lobi — otomatis terpotong presisi dari satu layout di Pi3.',
      zh: '将健康宣教视觉、患者迎宾与滚动字幕无缝延展至 3 块大厅屏幕，在 Pi3 内一次排布自动精准对齐。',
    },
    bullets: {
      en: ['One upload auto-slices cleanly across 3 displays', 'Frame-accurate synchronized video & running ticker', 'Schedule lobby moods by morning / afternoon / evening'],
      id: ['Satu upload otomatis terbagi rapi ke 3 layar', 'Video & running text berjalan sinkron presisi', 'Jadwal suasana lobi pagi / siang / malam otomatis'],
      zh: ['一次上传自动切分对齐至 3 块屏幕', '视频与跑马灯字幕精准帧同步', '支持按早/中/晚时段自动切换画面'],
    },
  },
  {
    id: 'retail-4',
    screens: 4,
    color: '#2563eb',
    bg: '#eff6ff',
    img: '/lifestyle/sync_display_retail_4.webp',
    tab: { en: '4-Display Retail Sync', id: 'Sync 4 Layar Retail', zh: '零售 4 屏联播' },
    title: {
      en: '4-Screen Flagship Ribbon That Stops Shoppers in Their Tracks',
      id: 'Pita 4 Layar Flagship yang Langsung Menarik Perhatian Pembeli',
      zh: '4 屏旗舰联播墙，瞬间吸引门店顾客目光',
    },
    desc: {
      en: 'Turn four everyday commercial TVs behind your counter into one dramatic panoramic campaign wall — switch promos across every store in seconds with zero expensive video-wall hardware.',
      id: 'Ubah empat TV komersial biasa di belakang kasir menjadi satu dinding promo panorama dramatis — ganti kampanye di seluruh toko dalam hitungan detik tanpa controller video wall mahal.',
      zh: '无需昂贵拼接处理器，把柜台后 4 台普通商用电视变身为全景促销巨幕，几秒内全店焕新。',
    },
    bullets: {
      en: ['No external video-wall matrix box needed', 'Built-in Media Cutter keeps motion crisp across bezels', 'Control entire retail chains from one group console'],
      id: ['Tanpa kotak matrix controller video wall tambahan', 'Media Cutter bawaan jaga transisi tetap mulus antar bezel', 'Kelola seluruh jaringan toko dari satu grup layar'],
      zh: ['无需额外采购拼接矩阵硬件', '内置剪辑对齐让跨边框画面流畅自然', '一个分组控制台统一调度全国门店'],
    },
  },
];

const COPY = {
  en: {
    eyebrow: 'Sync Display • Multi-Screen Storytelling',
    title: 'Connect 3 or 4 Screens Into One Seamless Canvas',
    subtitle:
      'Whether welcoming patients across a wide hospital lobby or launching a seasonal ribbon behind your retail counter, Pi3 keeps every screen playing in perfect sync — with zero extra matrix hardware.',
    cmsLabel: 'Simple Group Control in Pi3 CMS',
    cmsDesc: 'Create a Sync Group, pick 3 or 4 screens, drop one wide visual, and press Publish.',
    cta: 'Ask About Sync Display Setup',
  },
  id: {
    eyebrow: 'Sync Display • Tampilan Multi-Layar Menyatu',
    title: 'Hubungkan 3 atau 4 Layar Menjadi Satu Kanvas Mulus',
    subtitle:
      'Baik untuk menyambut pasien di lobi rumah sakit yang lebar maupun dinding promo di belakang kasir retail, Pi3 menjaga semua layar tampil serentak presisi — tanpa hardware matrix mahal.',
    cmsLabel: 'Kontrol Grup Sederhana di Pi3 CMS',
    cmsDesc: 'Buat Sync Group, pilih 3 atau 4 layar, masukkan 1 visual lebar, lalu klik Publish.',
    cta: 'Konsultasi Setup Sync Display',
  },
  zh: {
    eyebrow: '多屏同步 • Sync Display',
    title: '将 3 或 4 块屏幕连成一幅无缝巨幕',
    subtitle:
      '无论是宽阔的医院迎宾大厅，还是零售柜台后的旗舰促销带，Pi3 让每块屏幕精准同步播放——无需额外矩阵处理器。',
    cmsLabel: 'Pi3 后台极简分组控制',
    cmsDesc: '创建同步分组，勾选 3 或 4 块屏幕，拖入一张宽幅素材，点击发布即可上线。',
    cta: '咨询多屏同步方案',
  },
};

export function SyncDisplaySection({ onZoom }) {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;
  const [activeId, setActiveId] = useState(SCENARIOS[0].id);
  const s = SCENARIOS.find((x) => x.id === activeId) || SCENARIOS[0];

  return (
    <section id="sync-display" className="section section-subtle">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow teal">
            <LayoutGrid size={14} /> {c.eyebrow}
          </span>
          <h2>{c.title}</h2>
          <p>{c.subtitle}</p>
        </Reveal>

        {/* Scenario Switcher */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
          {SCENARIOS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 20px',
                  borderRadius: 999,
                  border: `1.5px solid ${active ? item.color : 'var(--border)'}`,
                  background: active ? item.color : '#ffffff',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  boxShadow: active ? `0 8px 20px ${item.color}30` : 'var(--shadow-xs)',
                  transition: 'all 0.2s ease',
                }}
              >
                <Monitor size={15} />
                {item.tab[lang] || item.tab.en}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26 }}
            className="card"
            style={{
              padding: 'clamp(22px, 3vw, 34px)',
              background: '#ffffff',
              border: `1px solid ${s.color}44`,
            }}
          >
            <div className="grid-2" style={{ gap: 30, alignItems: 'center' }}>
              {/* Visual Photo */}
              <div
                className="zoomable-wrap"
                onClick={() => onZoom && onZoom({ src: s.img, alt: s.tab[lang] || s.tab.en })}
                style={{
                  borderRadius: 18,
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-md)',
                  aspectRatio: '16 / 9',
                  cursor: 'zoom-in',
                  position: 'relative',
                }}
              >
                <img
                  src={s.img}
                  alt={s.tab[lang] || s.tab.en}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: 12,
                    background: 'rgba(15, 23, 42, 0.80)',
                    color: '#fff',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '4px 11px',
                    borderRadius: 999,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  <span className="live-dot" style={{ width: 6, height: 6 }} />
                  {s.screens}× SYNC ACTIVE
                </span>
              </div>

              {/* Story */}
              <div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    background: s.bg,
                    color: s.color,
                    marginBottom: 12,
                  }}
                >
                  <Sparkles size={13} /> {s.tab[lang] || s.tab.en}
                </span>
                <h3 style={{ fontSize: 'clamp(1.4rem, 2.3vw, 1.85rem)', fontWeight: 800, marginBottom: 10, lineHeight: 1.2 }}>
                  {s.title[lang] || s.title.en}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.62, marginBottom: 18 }}>
                  {s.desc[lang] || s.desc.en}
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 20 }}>
                  {(s.bullets[lang] || s.bullets.en).map((b) => (
                    <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                      <CheckCircle2 size={16} style={{ color: s.color, flexShrink: 0 }} /> {b}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Link to="/contact" className="btn btn-primary btn-sm">
                    {c.cta} <ArrowRight size={14} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onZoom && onZoom({ src: '/showcase/27_sync_display.webp', alt: c.cmsLabel })}
                    className="btn btn-secondary btn-sm"
                  >
                    {c.cmsLabel}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Both Visuals Side-by-Side Preview Strip */}
        <div className="grid-2" style={{ gap: 18, marginTop: 22 }}>
          {SCENARIOS.map((item) => (
            <button
              key={`mini-${item.id}`}
              type="button"
              onClick={() => setActiveId(item.id)}
              className="card"
              style={{
                padding: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: item.id === activeId ? item.color : 'var(--border)',
                background: item.id === activeId ? item.bg : '#ffffff',
              }}
            >
              <img
                src={item.img}
                alt={item.tab[lang] || item.tab.en}
                style={{ width: 96, height: 56, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  {item.tab[lang] || item.tab.en}
                </div>
                <div style={{ fontSize: '0.78rem', color: item.color, fontWeight: 600 }}>
                  {lang === 'id'
                    ? `${item.screens} Layar • 1 Kanvas Sinkron`
                    : lang === 'zh'
                    ? `${item.screens} 块屏幕 • 1 幅同步画布`
                    : `${item.screens} Displays • 1 Synchronized Canvas`}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
