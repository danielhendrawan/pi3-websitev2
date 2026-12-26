import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ScanFace,
  ShieldCheck,
  Mic,
  Eye,
  TrendingUp,
  ArrowRight,
  Zap,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { Reveal } from './Reveal';

const PERSONAS = [
  {
    id: 'wellness',
    color: '#0d9488',
    bg: '#f0fdfa',
    label: { en: 'Young Shopper', id: 'Pembeli Muda', zh: '年轻顾客' },
    profile: { en: 'Est. 22–32 • Female • Curious', id: 'Est. 22–32 • Wanita • Antusias', zh: '约 22–32 岁 • 女性 • 关注' },
    gaze: '4.6s',
    trigger: { en: 'Wellness & Skincare Promo', id: 'Promo Skincare & Wellness', zh: '护肤与健康促销' },
    adHeadline: { en: 'Fresh Botanical Glow — 20% Off Today', id: 'Skincare Botanical Segar — Diskon 20%', zh: '植萃焕肤系列 · 今日立减 20%' },
    adSub: { en: 'Shown automatically when wellness shoppers pause near the shelf.', id: 'Otomatis tayang saat pembeli produk sehat berhenti di depan rak.', zh: '当健康品类顾客驻足货架前时自动切换展示。' },
    img: '/lifestyle/ai_programmatic_fa.webp',
    screenImg: '/showcase/37_esl_products_pharmacy.webp',
  },
  {
    id: 'exec',
    color: '#2563eb',
    bg: '#eff6ff',
    label: { en: 'Business Traveler', id: 'Pelaku Bisnis', zh: '商务旅客' },
    profile: { en: 'Est. 35–48 • Male • Neutral', id: 'Est. 35–48 • Pria • Tenang', zh: '约 35–48 岁 • 男性 • 平静' },
    gaze: '5.2s',
    trigger: { en: 'Live FX Rates & Lounge Pass', id: 'Kurs Live & Akses Lounge', zh: '实时汇率与贵宾厅' },
    adHeadline: { en: 'Check USD / EUR / SGD Rates & Meeting Suites', id: 'Cek Kurs USD / EUR / SGD & Ruang Rapat', zh: '查看实时汇率与商务会议室' },
    adSub: { en: 'Tailored lobby welcome for arriving corporate guests.', id: 'Sambutan lobi personal untuk tamu korporat & internasional.', zh: '为商务宾客自动呈现专属迎宾信息。' },
    img: '/lifestyle/hotel_fx_lobby.webp',
    screenImg: '/showcase/39_digital_currency_public.webp',
  },
  {
    id: 'family',
    color: '#4f46e5',
    bg: '#eef2ff',
    label: { en: 'Clinic Family', id: 'Keluarga di Klinik', zh: '就医家庭' },
    profile: { en: 'Group (3) • Smiling • Relaxed', id: 'Grup (3) • Tersenyum • Tenang', zh: '家庭三人 • 微笑 • 放松' },
    gaze: '6.1s',
    trigger: { en: 'Kids Health & Queue Status', id: 'Info Kesehatan Anak & Antrian', zh: '儿童健康科普与叫号' },
    adHeadline: { en: 'Next Pediatric Slot + Healthy Café Reminder', id: 'Info Antrian Poli Anak + Menu Sehat Kafe', zh: '儿科候诊提示 + 院内健康餐饮' },
    adSub: { en: 'Helpful guidance replaces repetitive generic ads in waiting areas.', id: 'Informasi relevan menggantikan iklan umum yang membosankan di ruang tunggu.', zh: '用贴心实用信息替代候诊区单调的通用广告。' },
    img: '/lifestyle/healthcare_queue_lounge.webp',
    screenImg: '/showcase/60_player_live_healthcare.webp',
  },
];

const COPY = {
  en: {
    eyebrow: 'Pi3 • AI-Enabled Digital Signage',
    title: 'Not Just Smarter Screens — AI That Listens, Sees & Adapts',
    subtitle:
      'Pi3 brings practical AI to everyday operations: manage every screen by voice with AI Co-Pilot, and trigger relevant programmatic ads automatically with anonymous on-device Face Analytics (FA).',
    card1Tag: 'AI Pillar 1 • Programmatic Signage',
    card1Title: 'Face Analytics (FA) Triggers the Right Ad Automatically',
    card1Desc:
      'Tap a visitor scenario below to see how Pi3 anonymously estimates audience profile & attention right on the player — and instantly switches the screen to relevant content.',
    privacyBadge: '100% Anonymous • Processed Locally • Zero Face Photos Stored',
    viewerLabel: 'Simulated Visitor Profile (Local AI)',
    gazeLabel: 'Attention',
    triggeredLabel: 'Auto-Triggered Content',
    realReport: 'See Real FA v2 Report',
    card2Title: 'AI Co-Pilot: Run Your Network by Voice & Text',
    card2Desc:
      'Alongside programmatic FA screens, your team gets a built-in AI assistant inside Pi3 Android CMS with 16 autonomous tools to check status, switch layouts, and schedule campaigns effortlessly.',
    pillars: [
      { title: 'Zero Manual Guessing', desc: 'Ads adapt to who is actually watching instead of looping blindly.' },
      { title: 'Measurable Attention', desc: 'See anonymous dwell time, gaze rate, and audience mood trends.' },
      { title: 'Privacy-First Edge AI', desc: 'No cloud face uploads and no personal identity tracking.' },
    ],
    cta: 'Explore AI & Analytics',
  },
  id: {
    eyebrow: 'Pi3 • Digital Signage Berbasis AI',
    title: 'Bukan Sekadar Layar Pintar — AI yang Mendengar, Melihat & Menyesuaikan',
    subtitle:
      'Pi3 menghadirkan AI praktis untuk operasional harian: kelola layar lewat suara dengan AI Co-Pilot, dan tayangkan iklan programmatic otomatis lewat Face Analytics (FA) anonim di perangkat.',
    card1Tag: 'Pilar AI 1 • Programmatic Signage',
    card1Title: 'Face Analytics (FA) Otomatis Menampilkan Iklan yang Relevan',
    card1Desc:
      'Klik skenario pengunjung di bawah untuk melihat bagaimana Pi3 membaca profil & perhatian audiens secara anonim di player — lalu langsung mengganti konten layar.',
    privacyBadge: '100% Anonim • Diproses Lokal • Tanpa Menyimpan Foto Wajah',
    viewerLabel: 'Simulasi Profil Pengunjung (AI Lokal)',
    gazeLabel: 'Perhatian',
    triggeredLabel: 'Konten yang Dipicu Otomatis',
    realReport: 'Lihat Laporan FA v2 Asli',
    card2Title: 'AI Co-Pilot: Kelola Jaringan Layar Lewat Suara & Teks',
    card2Desc:
      'Selain layar FA programmatic, tim Anda mendapatkan asisten AI bawaan di Pi3 Android CMS dengan 16 tool otonom untuk cek status, ganti layout, dan buat jadwal dengan mudah.',
    pillars: [
      { title: 'Tanpa Tebak-Tebakan', desc: 'Iklan menyesuaikan siapa yang benar-benar menonton, bukan sekadar looping.' },
      { title: 'Perhatian Terukur', desc: 'Pantau durasi tatap, tingkat perhatian, dan tren ekspresi audiens secara anonim.' },
      { title: 'AI Lokal Ramah Privasi', desc: 'Tanpa unggah foto wajah ke cloud dan tanpa melacak identitas pribadi.' },
    ],
    cta: 'Pelajari AI & Analitik',
  },
  zh: {
    eyebrow: 'Pi3 • AI 赋能智能数字标牌',
    title: '不只是播放屏幕 —— 会听、会看、会自适应的 AI',
    subtitle:
      'Pi3 将实用 AI 融入日常运营：既能用 AI Co-Pilot 语音操控屏幕，也能通过本地匿名人脸分析（FA）自动触发最匹配的程序化广告。',
    card1Tag: 'AI 支柱 1 • 程序化广告',
    card1Title: 'Face Analytics (FA) 实时感知受众，自动切换最相关广告',
    card1Desc:
      '点击下方访客场景，体验 Pi3 如何在播放器本地匿名评估受众画像与注意力——并秒级切换至匹配内容。',
    privacyBadge: '100% 匿名 • 端侧本地处理 • 不存储任何人脸照片',
    viewerLabel: '模拟访客画像（端侧 AI）',
    gazeLabel: '注视时长',
    triggeredLabel: '自动触发内容',
    realReport: '查看真实 FA v2 报告',
    card2Title: 'AI Co-Pilot：语音与文字轻松管理所有屏幕',
    card2Desc:
      '搭配内置 16 项自动化指令的安卓端 AI 助手，随时查询状态、切换版面、创建排期，运营更省心。',
    pillars: [
      { title: '告别盲目轮播', desc: '广告依据现场实际观众动态呈现，提升有效触达。' },
      { title: '注意力可量化', desc: '掌握匿名停留时长、注视率与情绪趋势洞察。' },
      { title: '隐私优先端侧 AI', desc: '无需上传人脸至云端，绝不追踪个人身份。' },
    ],
    cta: '了解 AI 与分析',
  },
};

export function AiEnablerSection({ onZoom, aiBannerImg }) {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;
  const [personaId, setPersonaId] = useState(PERSONAS[0].id);
  const p = PERSONAS.find((x) => x.id === personaId) || PERSONAS[0];

  return (
    <section
      id="ai-enabler"
      className="section"
      style={{
        background: 'linear-gradient(180deg, #f8fafc 0%, #eef2ff 50%, #f0fdfa 100%)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow indigo">
            <Sparkles size={14} /> {c.eyebrow}
          </span>
          <h2>{c.title}</h2>
          <p>{c.subtitle}</p>
        </Reveal>

        {/* Interactive Programmatic FA Simulator */}
        <div
          className="card"
          style={{
            padding: 'clamp(22px, 3vw, 36px)',
            background: '#ffffff',
            border: '1px solid #c7d2fe',
            boxShadow: 'var(--shadow-lg)',
            marginBottom: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
            <span className="badge badge-indigo">
              <ScanFace size={13} /> {c.card1Tag}
            </span>
            <span className="badge badge-green">
              <ShieldCheck size={13} /> {c.privacyBadge}
            </span>
          </div>

          <h3 style={{ fontSize: 'clamp(1.4rem, 2.3vw, 1.9rem)', fontWeight: 800, marginBottom: 8 }}>
            {c.card1Title}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.62, maxWidth: 780, marginBottom: 22 }}>
            {c.card1Desc}
          </p>

          {/* Persona Trigger Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
            {PERSONAS.map((item) => {
              const active = item.id === personaId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPersonaId(item.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '9px 18px',
                    borderRadius: 999,
                    border: `1.5px solid ${active ? item.color : 'var(--border)'}`,
                    background: active ? item.color : '#f8fafc',
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    boxShadow: active ? `0 8px 20px ${item.color}30` : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Users size={15} /> {item.label[lang] || item.label.en}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26 }}
              className="grid-2"
              style={{ gap: 28, alignItems: 'center' }}
            >
              {/* Left: Human Viewing Scene with Subtle Anonymous AI Aura */}
              <div style={{ position: 'relative' }}>
                <div
                  className="zoomable-wrap"
                  onClick={() => onZoom && onZoom({ src: aiBannerImg || p.img, alt: p.label[lang] || p.label.en })}
                  style={{
                    borderRadius: 20,
                    overflow: 'hidden',
                    border: `2px solid ${p.color}55`,
                    aspectRatio: '16 / 10',
                    cursor: 'zoom-in',
                    position: 'relative',
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.label[lang] || p.label.en}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {/* Subtle Anonymous Detection Pill */}
                  <div
                    style={{
                      position: 'absolute',
                      left: 12,
                      top: 12,
                      right: 12,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 8,
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        background: 'rgba(15, 23, 42, 0.80)',
                        backdropFilter: 'blur(8px)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        padding: '5px 11px',
                        borderRadius: 999,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <ScanFace size={13} color="#38bdf8" /> {p.profile[lang] || p.profile.en}
                    </span>
                    <span
                      style={{
                        background: p.color,
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '5px 11px',
                        borderRadius: 999,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <Eye size={13} /> {c.gazeLabel}: {p.gaze}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Dynamically Triggered Ad / Content Output */}
              <div
                style={{
                  borderRadius: 20,
                  padding: 22,
                  background: p.bg,
                  border: `1.5px solid ${p.color}44`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: p.color, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Zap size={13} /> {c.triggeredLabel}
                  </span>
                  <span className="badge badge-slate">{p.trigger[lang] || p.trigger.en}</span>
                </div>

                <div
                  className="zoomable-wrap"
                  onClick={() => onZoom && onZoom({ src: p.screenImg, alt: p.trigger[lang] || p.trigger.en })}
                  style={{ borderRadius: 12, overflow: 'hidden', border: '2px solid #0f172a', background: '#0f172a', aspectRatio: '16 / 9', cursor: 'zoom-in' }}
                >
                  <img
                    src={p.screenImg}
                    alt={p.adHeadline[lang] || p.adHeadline.en}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                  />
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: 4 }}>
                    {p.adHeadline[lang] || p.adHeadline.en}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {p.adSub[lang] || p.adSub.en}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 4 }}>
                  <button
                    type="button"
                    onClick={() => onZoom && onZoom({ src: '/showcase/26_face_analytics_report.webp', alt: 'Real Pi3 Face Analytics v2 Report' })}
                    className="btn btn-secondary btn-sm"
                  >
                    <TrendingUp size={14} /> {c.realReport}
                  </button>
                  <a href="#mobile-cms" className="btn btn-primary btn-sm">
                    <Mic size={14} /> AI Co-Pilot <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid-3" style={{ gap: 18 }}>
          {c.pillars.map((pil, i) => (
            <Reveal key={pil.title} delay={i * 0.05}>
              <div className="card" style={{ padding: 22, height: '100%' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 6 }}>{pil.title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{pil.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {aiBannerImg && (
          <Reveal delay={0.08} style={{ marginTop: 28 }}>
            <div className="card grid-2" style={{ padding: 22, gap: 24, alignItems: 'center', background: '#ffffff' }}>
              <div className="zoomable-wrap" onClick={() => onZoom && onZoom({ src: aiBannerImg, alt: 'Pi3 Programmatic AI Signage' })} style={{ borderRadius: 14, overflow: 'hidden', aspectRatio: '16 / 9', cursor: 'zoom-in' }}>
                <img src={aiBannerImg} alt="Pi3 AI-enabled digital signage" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <span className="badge badge-blue" style={{ marginBottom: 10 }}>
                  <Mic size={12} /> AI Enabler
                </span>
                <h3 style={{ fontSize: '1.38rem', fontWeight: 800, marginBottom: 8 }}>{c.card2Title}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 16 }}>{c.card2Desc}</p>
                <Link to="/features" className="btn btn-secondary btn-sm">
                  {c.cta} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
