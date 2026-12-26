import { Link } from 'react-router-dom';
import { Layers, WifiOff, Globe2, ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PageVisualBanner } from '../components/PageVisualBanner';
import { DeviceFrame } from '../components/DeviceFrame';

const COPY = {
  en: {
    eyebrow: 'About Pi3 by Panelo',
    title: 'Built to Replace Fragmented Screen Software',
    subtitle:
      'Instead of juggling separate vendors for digital signage, meeting room panels, café menu boards, queue kiosks, and wayfinding, Pi3 unifies everything on one offline-first architecture.',
    pillars: [
      { title: 'One Shared Core', desc: 'Media, players, users, roles, schedules, and Proof of Play power all 9 add-on services.' },
      { title: 'Offline-First by Design', desc: 'Real lobbies lose Wi-Fi. Our players cache media, RSS, FX rates, queues, and Face Analytics locally.' },
      { title: 'Open & Multilingual', desc: 'Canva-style OAuth Open API v1 plus live EN / ID / ZH translation control across CMS and public docs.' },
    ],
    cta: 'Partner With Panelo',
  },
  id: {
    eyebrow: 'Tentang Pi3 by Panelo',
    title: 'Dibangun untuk Menggantikan Software Layar yang Terpisah-Pisah',
    subtitle:
      'Daripada memakai vendor terpisah untuk digital signage, panel ruang rapat, papan menu kafe, kiosk antrian, dan wayfinding, Pi3 menyatukan semuanya dalam satu platform tahan offline.',
    pillars: [
      { title: 'Satu Inti Terpadu', desc: 'Media, player, pengguna, role, jadwal, dan Proof of Play menopang seluruh 9 layanan add-on.' },
      { title: 'Dirancang Offline-First', desc: 'Lobi nyata bisa kehilangan Wi-Fi. Player kami menyimpan cache media, RSS, kurs, antrian, dan Face Analytics secara lokal.' },
      { title: 'Terbuka & Multi-Bahasa', desc: 'Open API v1 ala Canva plus pengaturan terjemahan live EN / ID / ZH di seluruh CMS dan dokumentasi publik.' },
    ],
    cta: 'Bermitra dengan Panelo',
  },
  zh: {
    eyebrow: '关于 Pi3 by Panelo',
    title: '替代碎片化屏幕软件的一体化平台',
    subtitle:
      '告别同时采购数字标牌、会议室门牌、餐饮菜单、叫号机与导览系统的繁琐，Pi3 在同一离线优先架构下实现全部统一管理。',
    pillars: [
      { title: '统一共享内核', desc: '媒体、播放器、用户、权限、排期与播放证明驱动全部 9 大增值服务。' },
      { title: '原生离线优先', desc: '真实大厅难免断网。播放器本地缓存媒体、RSS、汇率、队列与客流分析。' },
      { title: '开放且多语言', desc: 'Canva 风格 OAuth Open API v1 与后台/文档实时 EN / ID / ZH 三语切换。' },
    ],
    cta: '联系 Panelo 合作',
  },
};

export default function About({ onZoom }) {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;
  const icons = [Layers, WifiOff, Globe2];
  const colors = ['#2563eb', '#0d9488', '#4f46e5'];

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.subtitle}</p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <PageVisualBanner
            src="/lifestyle/page_about_specialists.webp"
            alt="Modern specialists walking through a connected digital hallway"
            eyebrow={lang === 'id' ? 'Berawal dari Kebutuhan Nyata' : lang === 'zh' ? '源自真实场景需求' : 'Built Around Real People'}
            title={lang === 'id' ? 'Teknologi yang Tenang & Mudah Dipakai Semua Tim' : lang === 'zh' ? '让每位员工都能轻松上手的温暖科技' : 'Calm Technology That Empowers Everyday Teams'}
            desc={lang === 'id' ? 'Pi3 dirancang agar staf operasional fokus melayani manusia — sementara layar, antrian, menu, dan AI bekerja otomatis di belakang layar.' : lang === 'zh' ? '让一线人员专注服务顾客，屏幕、排队、菜单与 AI 在幕后默默协同。' : 'We build Pi3 so front-line teams can focus on welcoming people — while screens, queues, room panels, and privacy-first AI work seamlessly behind the scenes.'}
          />
          <div className="grid-3" style={{ marginBottom: 48 }}>
            {c.pillars.map((p, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div className="card" style={{ padding: 26, height: '100%' }}>
                    <span style={{ width: 42, height: 42, borderRadius: 12, background: `${colors[i]}16`, color: colors[i], display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                      <Icon size={21} />
                    </span>
                    <h3 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: 8 }}>{p.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.62 }}>{p.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <DeviceFrame
            type="desktop"
            src="/showcase/13_dashboard_active.webp"
            alt="Pi3 Operational Dashboard — Panelo Medical Center"
            url="pi3.panelo.co/dashboard"
            badge="OPERATIONAL COMMAND CENTER"
            onZoom={onZoom}
          />

          <div style={{ textAlign: 'center', marginTop: 42 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {c.cta} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
