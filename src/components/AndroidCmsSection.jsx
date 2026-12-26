import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, QrCode, Sparkles, CheckCircle2, Globe2, Mic } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from './Reveal';

const TABS = [
  {
    id: 'ai',
    icon: Sparkles,
    color: '#0284c7',
    img: '/android/android_cms_ai_copilot.webp',
    label: { en: 'AI Co-Pilot (Voice & Text)', id: 'AI Co-Pilot (Suara & Teks)', zh: 'AI 智能助手（语音/文字）' },
    title: {
      en: 'Manage Screens Just by Talking to Your Phone',
      id: 'Kelola Layar Cukup dengan Bicara di HP Anda',
      zh: '对着手机说句话，轻松管理所有屏幕',
    },
    desc: {
      en: 'Speak or type naturally to check online status, swap lobby layouts, update running text, schedule promos "10 minutes from now", or view Face Analytics — powered by 16 autonomous tools.',
      id: 'Bicara atau ketik dengan bahasa alami untuk cek layar online, ganti layout lobi, ubah running text, buat jadwal "10 menit lagi", atau cek Face Analytics — didukung 16 tool otonom.',
      zh: '用自然语言语音或打字即可查询在线状态、切换大厅版面、修改跑马灯、创建“10 分钟后”排期或查看客流分析——内置 16 项自动化指令。',
    },
    bullets: {
      en: ['Voice input + spoken replies (TTS)', '16 hands-free CMS & analytics tools', 'Instant one-tap jump to the updated module'],
      id: ['Input suara + balasan suara (TTS)', '16 tool CMS & analitik otomatis', 'Langsung menuju modul yang baru diubah'],
      zh: ['支持语音输入与语音播报回复', '内置 16 项后台与分析自动化工具', '执行完成后一键跳转对应模块'],
    },
  },
  {
    id: 'qr',
    icon: QrCode,
    color: '#0d9488',
    img: '/android/android_cms_qr_pair.webp',
    label: { en: 'Register Display by QR', id: 'Registrasi Layar via QR', zh: '扫码快速配对屏幕' },
    title: {
      en: 'Walk Up to Any TV, Scan the QR, Done in Seconds',
      id: 'Dekati TV Mana Pun, Scan QR, Beres dalam Detik',
      zh: '走近电视扫一扫，几秒完成绑定上线',
    },
    desc: {
      en: 'Point your Android camera at the screen’s pairing QR code (with manual 6-digit PIN backup), pick a license key, auto-tag GPS coordinates, and bring the screen live immediately.',
      id: 'Arahkan kamera Android ke QR pairing di layar (tersedia juga PIN 6 digit manual), pilih lisensi, rekam lokasi GPS otomatis, dan layar langsung aktif.',
      zh: '打开安卓相机扫描屏幕配对二维码（也支持 6 位 PIN 码），选择授权并自动记录 GPS 位置即可立即上线。',
    },
    bullets: {
      en: ['Fast CameraX + ML Kit QR scanning (ZXing fallback)', 'Automatic GPS location capture for your map', 'Manual 6-digit PIN option anytime'],
      id: ['Scan cepat CameraX + ML Kit (fallback ZXing)', 'Tangkap koordinat GPS otomatis ke peta', 'Opsi input manual PIN 6 digit kapan saja'],
      zh: ['CameraX + ML Kit 极速扫码（ZXing 备用）', '自动捕获 GPS 位置并同步至地图', '随时可切换 6 位 PIN 码手动绑定'],
    },
  },
  {
    id: 'dash',
    icon: Smartphone,
    color: '#2563eb',
    img: '/android/android_cms_dashboard.webp',
    label: { en: 'Mobile Command Center', id: 'Pantau dari Genggaman', zh: '掌上运营看板' },
    title: {
      en: 'Check Every Branch While You Walk the Floor',
      id: 'Pantau Seluruh Cabang Sambil Berkeliling',
      zh: '走动巡店也能实时掌握每块屏幕',
    },
    desc: {
      en: 'Track online/offline screens, live OpenStreetMap pins, Proof of Play counts, remote screenshots, schedules, and Face Analytics across 11 languages from any Android 7+ smartphone.',
      id: 'Pantau layar online/offline, peta lokasi OpenStreetMap, Proof of Play, screenshot jarak jauh, jadwal, dan Face Analytics dalam 11 bahasa dari HP Android 7+.',
      zh: '在 Android 7+ 手机上随时查看在线率、OpenStreetMap 分布图、播放统计、远程截屏、排期与客流分析，支持 11 种语言。',
    },
    bullets: {
      en: ['Native Kotlin + Jetpack Compose speed', '11 built-in app languages (EN, ID, ZH & more)', 'Remote reboot, reload & screenshot actions'],
      id: ['Cepat & ringan (native Kotlin + Jetpack Compose)', '11 bahasa bawaan (EN, ID, ZH, dll.)', 'Reboot, reload & ambil screenshot jarak jauh'],
      zh: ['原生 Kotlin + Jetpack Compose 流畅体验', '内置 11 种语言（英、印、中等）', '支持远程重启、刷新与截屏'],
    },
  },
];

const UI_TEXT = {
  en: {
    eyebrow: 'Pi3 Android CMS App • v1.1.0',
    title: 'Run Every Screen Right From Your Smartphone',
    subtitle:
      'No laptop at the lobby? Open the native Pi3 Android CMS app to pair new TVs by scanning their QR code, check health on the move, or simply talk to Pi3 AI Co-Pilot.',
    note: 'UI preview rendered faithfully from native pi3-android-cms (Kotlin / Jetpack Compose) source.',
    badge: 'Native Android 7–14+',
  },
  id: {
    eyebrow: 'Aplikasi Pi3 Android CMS • v1.1.0',
    title: 'Kelola Semua Layar Langsung dari Smartphone Anda',
    subtitle:
      'Sedang tidak bawa laptop di lobi? Buka aplikasi native Pi3 Android CMS untuk pairing TV baru lewat scan QR, memantau kesehatan layar, atau cukup bicara ke Pi3 AI Co-Pilot.',
    note: 'Pratinjau UI dirender sesuai kode sumber native pi3-android-cms (Kotlin / Jetpack Compose).',
    badge: 'Android Native 7–14+',
  },
  zh: {
    eyebrow: 'Pi3 Android CMS 应用 • v1.1.0',
    title: '用一部手机，轻松掌控每一块屏幕',
    subtitle:
      '不在电脑前？打开原生 Pi3 安卓应用扫码配对新电视、随时巡检屏幕健康状态，或直接对 Pi3 AI 助手下达语音指令。',
    note: '界面预览基于原生 pi3-android-cms（Kotlin / Jetpack Compose）源码忠实呈现。',
    badge: '原生 Android 7–14+',
  },
};

export function AndroidCmsSection({ onZoom }) {
  const { lang } = useLang();
  const [activeId, setActiveId] = useState('ai');
  const txt = UI_TEXT[lang] || UI_TEXT.en;
  const active = TABS.find((tab) => tab.id === activeId) || TABS[0];

  return (
    <section id="mobile-cms" className="section section-white">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">
            <Smartphone size={14} /> {txt.eyebrow}
          </span>
          <h2>{txt.title}</h2>
          <p>{txt.subtitle}</p>
        </Reveal>

        {/* Tab Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 32 }}>
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isAct = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: `1.5px solid ${isAct ? tab.color : 'var(--border)'}`,
                  background: isAct ? tab.color : '#ffffff',
                  color: isAct ? '#ffffff' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  boxShadow: isAct ? `0 8px 20px ${tab.color}30` : 'var(--shadow-xs)',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={16} />
                {tab.label[lang] || tab.label.en}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Card */}
        <div
          className="card"
          style={{
            padding: 'clamp(24px, 3vw, 38px)',
            background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 60%, #f0fdfa 100%)',
            border: '1px solid var(--border-strong)',
          }}
        >
          <div className="grid-2" style={{ gap: 36, alignItems: 'center' }}>
            {/* Text Story */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
                  <span style={{ padding: '4px 12px', borderRadius: 999, fontSize: '0.73rem', fontWeight: 700, background: `${active.color}18`, color: active.color }}>
                    {active.label[lang] || active.label.en}
                  </span>
                  <span className="badge badge-slate">{txt.badge}</span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 800, marginBottom: 12, lineHeight: 1.18 }}>
                  {active.title[lang] || active.title.en}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: 20 }}>
                  {active.desc[lang] || active.desc.en}
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
                  {(active.bullets[lang] || active.bullets.en).map((b) => (
                    <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                      <CheckCircle2 size={17} style={{ color: active.color, flexShrink: 0 }} /> {b}
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="badge badge-blue"><Mic size={11} /> AI Voice + TTS</span>
                  <span className="badge badge-teal"><QrCode size={11} /> CameraX QR</span>
                  <span className="badge badge-indigo"><Globe2 size={11} /> 11 Languages</span>
                </div>
                <p style={{ marginTop: 14, fontSize: '0.74rem', color: 'var(--text-subtle)' }}>{txt.note}</p>
              </motion.div>
            </AnimatePresence>

            {/* 3-Phone Fan Showcase */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              {TABS.map((tab) => {
                const isAct = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => (isAct && onZoom ? onZoom({ src: tab.img, alt: tab.label[lang] || tab.label.en }) : setActiveId(tab.id))}
                    className="frame-phone"
                    style={{
                      width: isAct ? 210 : 148,
                      padding: isAct ? 7 : 5,
                      borderRadius: isAct ? 28 : 22,
                      transform: isAct ? 'scale(1) translateY(-6px)' : 'scale(0.95)',
                      opacity: isAct ? 1 : 0.72,
                      cursor: 'pointer',
                      border: `2px solid ${isAct ? tab.color : '#334155'}`,
                      boxShadow: isAct ? '0 26px 56px rgba(15,23,42,0.28)' : '0 10px 24px rgba(15,23,42,0.14)',
                      transition: 'all 0.3s ease',
                      background: '#0f172a',
                    }}
                    title={tab.label[lang] || tab.label.en}
                  >
                    <div className="frame-phone-screen" style={{ borderRadius: isAct ? 21 : 17 }}>
                      <img src={tab.img} alt={tab.label[lang] || tab.label.en} style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
