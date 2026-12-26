import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PageVisualBanner } from '../components/PageVisualBanner';

const FAQ_DATA = {
  en: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Everything You Need to Know Before Deploying Pi3',
    subtitle: 'Answers on modular licensing, offline reliability, mobile Android CMS, Open API, and Cloud vs On-Premises setups.',
    cta: 'Still Have Questions? Talk to Us',
    items: [
      {
        q: 'What is the difference between www.pi3.panelo.co and pi3.panelo.co?',
        a: 'www.pi3.panelo.co is the public product website, live demo hub, and comparison guide. pi3.panelo.co is the live CMS portal where teams log in, manage screens, order add-on licenses, and read Open API docs (?apiDocs=1).',
      },
      {
        q: 'Do I have to buy all 9 add-on services together?',
        a: 'No. Pi3 uses modular per-service licensing. Start with Core Signage display licenses and activate only the add-ons you need (Room Booking, Menu Board, Queue System, Wayfinding, etc.). Unsubscribed modules stay hidden automatically.',
      },
      {
        q: 'Can my team manage screens from an Android smartphone?',
        a: 'Yes. The native Pi3 Android CMS app (v1.1.0) lets you monitor online health, pair new TVs via QR code, edit media/layouts/schedules, and talk directly to Pi3 AI Co-Pilot using 16 autonomous tools.',
      },
      {
        q: 'Do Queue System, Digital Currency, RSS, and Face Analytics work offline?',
        a: 'Yes. Players cache media, offline RSS tables, currency snapshots, queue ticket state, and bundled Face Analytics v2 models locally so screens keep running reliably even if the internet drops temporarily.',
      },
      {
        q: 'Can we deploy Pi3 On-Premises instead of Cloud SaaS?',
        a: 'Yes. The same Go API + PostgreSQL + NATS + multi-OS player architecture runs smoothly in isolated LAN or private cloud environments.',
      },
      {
        q: 'Which languages does Pi3 support?',
        a: 'The CMS, Open API Docs, and this website ship with English, Bahasa Indonesia, and Simplified Chinese (EN / ID / ZH). The Android CMS app supports 11 languages.',
      },
    ],
  },
  id: {
    eyebrow: 'Pertanyaan yang Sering Diajukan',
    title: 'Semua yang Perlu Anda Ketahui Sebelum Menggunakan Pi3',
    subtitle: 'Jawaban tentang lisensi modular, ketahanan offline, aplikasi Android CMS, Open API, dan opsi Cloud vs On-Premises.',
    cta: 'Masih Ada Pertanyaan? Hubungi Kami',
    items: [
      {
        q: 'Apa perbedaan www.pi3.panelo.co dan pi3.panelo.co?',
        a: 'www.pi3.panelo.co adalah website produk, galeri demo live, dan halaman perbandingan. pi3.panelo.co adalah portal CMS aktif untuk login, mengelola layar, memesan lisensi add-on, dan membuka dokumentasi Open API (?apiDocs=1).',
      },
      {
        q: 'Apakah saya harus membeli semua 9 layanan add-on sekaligus?',
        a: 'Tidak. Pi3 memakai lisensi modular per layanan. Mulai dari layar Core Signage lalu aktifkan add-on sesuai kebutuhan (Room Booking, Menu Board, Antrian, Wayfinding, dll.). Menu yang belum aktif otomatis tersembunyi.',
      },
      {
        q: 'Apakah tim bisa mengelola layar dari smartphone Android?',
        a: 'Ya. Aplikasi native Pi3 Android CMS (v1.1.0) memungkinkan Anda memantau status layar, pairing TV baru lewat scan QR, mengatur media/jadwal, hingga berbicara ke Pi3 AI Co-Pilot dengan 16 tool otonom.',
      },
      {
        q: 'Apakah Antrian, Kurs FX, RSS, dan Face Analytics tetap jalan saat offline?',
        a: 'Ya. Player menyimpan cache media, tabel RSS offline, snapshot kurs, status tiket antrian, dan model Face Analytics v2 secara lokal agar layar tetap berjalan meski koneksi terputus sementara.',
      },
      {
        q: 'Apakah Pi3 bisa dipasang On-Premises selain Cloud SaaS?',
        a: 'Ya. Arsitektur yang sama (Go API + PostgreSQL + NATS + player multi-OS) dapat berjalan mulus di jaringan LAN internal maupun private cloud.',
      },
      {
        q: 'Bahasa apa saja yang didukung Pi3?',
        a: 'CMS web, dokumentasi Open API, dan website ini mendukung English, Bahasa Indonesia, dan 中文 (EN / ID / ZH). Aplikasi Android CMS mendukung 11 bahasa.',
      },
    ],
  },
  zh: {
    eyebrow: '常见问题解答',
    title: '部署 Pi3 前您需要了解的一切',
    subtitle: '涵盖模块化授权、离线稳定性、安卓移动 CMS、开放 API 及云端/私有化部署。',
    cta: '还有疑问？联系我们',
    items: [
      {
        q: 'www.pi3.panelo.co 与 pi3.panelo.co 有什么区别？',
        a: 'www.pi3.panelo.co 是产品官网、在线体验中心与竞品对比页；pi3.panelo.co 是 CMS 登录后台，用于管理屏幕、订购插件及查看开放 API 文档 (?apiDocs=1)。',
      },
      {
        q: '是否必须一次性购买全部 9 项增值服务？',
        a: '不需要。Pi3 采用按模块授权模式，您可从核心标牌起步，按需开启会议室预订、餐饮菜单、叫号、导览等模块。',
      },
      {
        q: '支持用安卓手机直接管理屏幕吗？',
        a: '支持。原生 Pi3 Android CMS (v1.1.0) 可查看在线状态、扫码绑定新电视、编辑排期，并通过内置 16 项工具的 AI 助手语音操控。',
      },
      {
        q: '排队、汇率、RSS 与客流分析支持断网运行吗？',
        a: '支持。播放器会在本地缓存媒体、RSS 图文、汇率快照、排队状态及客流分析模型，网络中断也能持续稳定播放。',
      },
      {
        q: '支持本地私有化部署吗？',
        a: '支持。同一套架构可流畅运行于企业内网 LAN 或私有云环境。',
      },
      {
        q: 'Pi3 支持哪些语言？',
        a: 'Web CMS、API 文档与官网支持英文、印尼语及简体中文（EN / ID / ZH）；Android CMS 应用支持 11 种语言。',
      },
    ],
  },
};

export default function FAQ() {
  const { lang } = useLang();
  const data = FAQ_DATA[lang] || FAQ_DATA.en;
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{data.eyebrow}</span>
          <h1>{data.title}</h1>
          <p>{data.subtitle}</p>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container" style={{ maxWidth: 860 }}>
          <PageVisualBanner
            src="/lifestyle/page_faq_lounge.webp"
            alt="Calm modern waiting lounge powered by Pi3 signage"
            eyebrow={lang === 'id' ? 'Jawaban Jelas & Jujur' : lang === 'zh' ? '清晰直接的解答' : 'Clear, Jargon-Free Answers'}
            title={lang === 'id' ? 'Semua Pertanyaan Umum Sebelum Memulai Pi3' : lang === 'zh' ? '上线前最常被问到的问题' : 'Everything Non-IT & IT Teams Ask First'}
            desc={lang === 'id' ? 'Pelajari kemudahan kelola konten, ketahanan offline, privasi AI Face Analytics, hingga opsi Cloud & On-Premises.' : lang === 'zh' ? '了解轻松内容管理、断网续航、AI 隐私保护与云端/私有化部署选项。' : 'Learn about everyday ease of use, offline playback, privacy-first Face Analytics AI, mobile QR pairing, and deployment freedom.'}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {data.items.map((item, i) => {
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
              {data.cta} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
