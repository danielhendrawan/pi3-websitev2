import { createContext, useContext, useState, useEffect } from 'react';

const LangContext = createContext(null);

export const LANG_STORAGE_KEY = 'pi3_web_lang';

const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      features: 'Features',
      services: 'Add-On Services',
      howItWorks: 'How It Works',
      players: 'OS & Players',
      developers: 'Open API',
      pricing: 'Add-On Store',
      templates: 'Templates',
      solutions: 'Solutions',
      about: 'About',
      contact: 'Contact',
      signIn: 'Sign In',
      requestQuote: 'Request Quote',
    },
    hero: {
      badge: 'v2.0 Platform • Modular Signage + 9 Add-On Services + Open API',
      titleStart: 'Every Screen.',
      titleHighlight: 'One Modular Platform.',
      subtitle:
        'Design multi-zone layouts with timeline animation, publish offline-first to 10+ player OS platforms, and plug in 9 interactive add-on services — from Room Booking and Self-Order Kiosks to Hospital Wayfinding and a Canva-style Open API.',
      ctaPrimary: 'View Add-On Store',
      ctaSecondary: 'Launch CMS Portal',
      ctaQuote: 'Request Quote',
      trustLine: 'Built for Healthcare, Retail, Corporate, Hospitality, Banking & Smart Campuses',
      liveBadge: 'LIVE PLAYER SYNC',
      mobileBadge: 'QR MOBILE VIEW',
      cmsBadge: 'CANVAS DESIGNER',
    },
    kpis: [
      { value: 9, suffix: '', label: 'Add-On Services', sub: 'Modular per-service licensing' },
      { value: 10, suffix: '+', label: 'Player Platforms', sub: 'Web, Android, Windows, Linux, RPi & TVs' },
      { value: 39, suffix: '+', label: 'Open API Endpoints', sub: 'OAuth 2.0 + PKCE + HMAC Webhooks' },
      { value: 3, suffix: '', label: 'UI Languages', sub: 'English, Bahasa Indonesia & 中文' },
      { value: 100, suffix: '%', label: 'Offline-First Core', sub: 'Queue, FX, RSS & Face Analytics local' },
    ],
    arch: {
      eyebrow: 'Architecture',
      title: 'Real-Time Sync. Resilient Offline Playback.',
      subtitle:
        'Toggle between Cloud-Managed and On-Premises deployments. Changes push instantly via NATS & SSE while every player caches media, RSS, currency rates, queue state, and Face Analytics locally.',
      cloud: 'Cloud SaaS',
      onPrem: 'On-Premises / LAN',
      cmsTitle: 'Pi3 CMS & Services',
      cmsSub: 'Go API + PostgreSQL',
      busTitle: 'NATS + SSE + REST',
      busSub: 'Instant push & sync',
      edgeTitle: 'Multi-OS Players',
      edgeSub: 'Offline cache & PoP',
      kioskTitle: 'Kiosks & Mobile QR',
      kioskSub: 'Touch, voice & live tracking',
      erpTitle: '3rd-Party ERP / POS',
      erpSub: 'OAuth 2.0 Open API v1',
    },
    lifecycle: {
      eyebrow: 'Full-Lifecycle Walkthrough',
      title: 'From Sign-Up to Proof of Play in Minutes',
      subtitle:
        'Captured live from our Panelo Medical Center showcase tenant — real data, real online display, zero mockups.',
      autoPlay: 'Auto-Play Tour',
      paused: 'Paused',
    },
    bento: {
      eyebrow: 'Core Signage Engine',
      title: 'Everything You Need to Design, Schedule & Prove',
      subtitle:
        'A visual canvas designer paired with timeline editing, drag-and-drop media pipelines, frame-accurate sync displays, and verifiable analytics.',
      exploreAll: 'Explore All Features',
    },
    services: {
      eyebrow: '9 Modular Add-On Services',
      title: 'Start with Signage. Activate Services as You Grow.',
      subtitle:
        'Every add-on shares your media library, players, displays, and user roles. Subscribe only to what you need — unsubscribed modules stay hidden automatically.',
      adminTab: 'CMS Admin Console',
      publicTab: 'Live Kiosk / Public View',
      viewAll: 'Open Full Services Catalog',
      liveDemo: 'Open Live Demo',
      apiDocs: 'Read Open API Docs',
    },
    licensing: {
      eyebrow: 'Modular Licensing & Multi-Language',
      title: 'Per-Service Control. Any Team. Any Language.',
      subtitle:
        'Super Admins govern every service license, custom sidebar menu entry, role-based approval workflow, and live EN/ID/ZH translation key from one console.',
      ctaStore: 'View Add-On Store',
      ctaQuote: 'Request Custom Quote',
    },
    players: {
      eyebrow: 'Multi-OS Ecosystem',
      title: 'Deploy on the Screens You Already Own',
      subtitle:
        'One unified CMS drives browsers, smart TVs, media boxes, kiosks, and embedded Linux boards — with honest capability badges for each runtime.',
      cta: 'Compare All Players',
    },
    caseStudy: {
      eyebrow: 'Featured Showcase',
      title: 'Panelo Medical Center — One Complete Hospital Deployment',
      subtitle:
        'We provisioned an end-to-end Healthcare tenant running every Pi3 capability side-by-side: 12 custom layouts, 5 bookable rooms, 16 café menu items, 10 pharmacy ESL tags, 8 FX rates, OPD queue, 90-POI 3-floor hospital wayfinding, advertising rate cards, and Open API apps.',
      stats: [
        { k: '12', v: 'Healthcare Layouts' },
        { k: '90', v: 'Wayfinding POIs (3 Floors)' },
        { k: '9/9', v: 'Add-On Services Active' },
        { k: '61', v: 'Live Retina Screenshots' },
      ],
      ctaPrimary: 'Explore Healthcare Solution',
      ctaSecondary: 'Request Quote',
    },
    cta: {
      eyebrow: 'Ready to Modernize Every Screen?',
      title: 'See Pi3 Running on Your Own Screens',
      subtitle:
        'Launch a trial workspace on pi3.panelo.co, browse the modular Add-On Store, or request a tailored Cloud / On-Premises quote from our engineering team.',
      primary: 'Request Quote',
      secondary: 'View Add-On Store',
      tertiary: 'Open CMS Portal',
    },
    footer: {
      tagline:
        'Modular digital signage CMS, 9 interactive add-on services, offline-first multi-OS players, and a Canva-style Open API platform.',
      product: 'Platform',
      ecosystem: 'Ecosystem',
      company: 'Resources',
      rights: 'All rights reserved.',
      cmsPortal: 'CMS Portal Login',
      advPortal: 'Advertiser Portal',
      apiDocs: 'Open API Docs',
    },
    pricing: {
      eyebrow: 'Modular Add-On Store',
      title: 'Only Activate the Services You Actually Need',
      subtitle:
        'Pi3 uses transparent modular licensing instead of rigid all-in bundles. Combine Core Signage display licenses with any of the 9 add-on services — tailored for Cloud SaaS or On-Premises deployment.',
      requestQuote: 'Request Quote',
      openStore: 'Open CMS Add-On Store',
      includedBadge: 'Core Included',
      addonBadge: 'Modular Add-On',
      approvalBadge: 'Approval Gated',
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      features: 'Fitur',
      services: 'Layanan Add-On',
      howItWorks: 'Cara Kerja',
      players: 'OS & Player',
      developers: 'Open API',
      pricing: 'Add-On Store',
      templates: 'Template',
      solutions: 'Solusi',
      about: 'Tentang',
      contact: 'Kontak',
      signIn: 'Masuk',
      requestQuote: 'Minta Penawaran',
    },
    hero: {
      badge: 'Platform v2.0 • Signage Modular + 9 Add-On Services + Open API',
      titleStart: 'Semua Layar.',
      titleHighlight: 'Satu Platform Modular.',
      subtitle:
        'Desain layout multi-zona dengan animasi timeline, tayangkan secara offline-first ke 10+ OS player, dan aktifkan 9 layanan interaktif — mulai dari Room Booking dan Self-Order Kiosk hingga Wayfinding Rumah Sakit serta Open API ala Canva.',
      ctaPrimary: 'Lihat Add-On Store',
      ctaSecondary: 'Buka Portal CMS',
      ctaQuote: 'Minta Penawaran',
      trustLine: 'Dirancang untuk Healthcare, Retail, Corporate, Perhotelan, Perbankan & Kampus Pintar',
      liveBadge: 'SINKRON PLAYER LIVE',
      mobileBadge: 'TAMPILAN QR MOBILE',
      cmsBadge: 'CANVAS DESIGNER',
    },
    kpis: [
      { value: 9, suffix: '', label: 'Layanan Add-On', sub: 'Lisensi modular per layanan' },
      { value: 10, suffix: '+', label: 'Platform Player', sub: 'Web, Android, Windows, Linux, RPi & TV' },
      { value: 39, suffix: '+', label: 'Endpoint Open API', sub: 'OAuth 2.0 + PKCE + Webhook HMAC' },
      { value: 3, suffix: '', label: 'Bahasa UI', sub: 'English, Bahasa Indonesia & 中文' },
      { value: 100, suffix: '%', label: 'Offline-First', sub: 'Antrian, Kurs, RSS & Face Analytics lokal' },
    ],
    arch: {
      eyebrow: 'Arsitektur',
      title: 'Sinkronisasi Real-Time. Playback Offline Tangguh.',
      subtitle:
        'Pilih mode Cloud-Managed atau On-Premises LAN. Perubahan didorong instan via NATS & SSE sementara setiap player menyimpan cache media, RSS, kurs, antrian, dan Face Analytics secara lokal.',
      cloud: 'Cloud SaaS',
      onPrem: 'On-Premises / LAN',
      cmsTitle: 'Pi3 CMS & Services',
      cmsSub: 'Go API + PostgreSQL',
      busTitle: 'NATS + SSE + REST',
      busSub: 'Push & sinkron instan',
      edgeTitle: 'Multi-OS Players',
      edgeSub: 'Cache offline & PoP',
      kioskTitle: 'Kiosk & Mobile QR',
      kioskSub: 'Sentuh, suara & tracking live',
      erpTitle: 'ERP / POS Pihak Ke-3',
      erpSub: 'OAuth 2.0 Open API v1',
    },
    lifecycle: {
      eyebrow: 'Tur Siklus Lengkap',
      title: 'Dari Registrasi hingga Proof of Play dalam Hitungan Menit',
      subtitle:
        'Diambil langsung secara live dari showcase Panelo Medical Center — data asli, layar online asli, tanpa mockup palsu.',
      autoPlay: 'Putar Otomatis',
      paused: 'Dijeda',
    },
    bento: {
      eyebrow: 'Mesin Signage Inti',
      title: 'Semua yang Dibutuhkan untuk Desain, Jadwal & Audit',
      subtitle:
        'Canvas Designer visual dengan editor timeline, pipeline media drag-and-drop, sinkronisasi layar presisi, dan analitik yang dapat diverifikasi.',
      exploreAll: 'Jelajahi Semua Fitur',
    },
    services: {
      eyebrow: '9 Layanan Add-On Modular',
      title: 'Mulai dari Signage. Aktifkan Layanan Sesuai Kebutuhan.',
      subtitle:
        'Setiap add-on berbagi library media, player, layar, dan role pengguna yang sama. Langganan hanya layanan yang dipakai — menu yang tidak aktif otomatis tersembunyi.',
      adminTab: 'Konsol Admin CMS',
      publicTab: 'Tampilan Kiosk / Publik Live',
      viewAll: 'Buka Katalog Layanan Lengkap',
      liveDemo: 'Buka Demo Live',
      apiDocs: 'Baca Dokumentasi Open API',
    },
    licensing: {
      eyebrow: 'Lisensi Modular & Multi-Bahasa',
      title: 'Kontrol Per-Layanan. Tim Mana Pun. Bahasa Apa Pun.',
      subtitle:
        'Super Admin mengatur lisensi tiap layanan, menu sidebar dinamis, alur persetujuan konten, dan terjemahan EN/ID/ZH dari satu konsol.',
      ctaStore: 'Lihat Add-On Store',
      ctaQuote: 'Minta Penawaran Kustom',
    },
    players: {
      eyebrow: 'Ekosistem Multi-OS',
      title: 'Jalankan di Perangkat Layar yang Sudah Anda Miliki',
      subtitle:
        'Satu CMS terpadu menggerakkan browser, smart TV, media box, kiosk, dan board Linux — dengan badge kapabilitas yang jujur untuk tiap runtime.',
      cta: 'Bandingkan Semua Player',
    },
    caseStudy: {
      eyebrow: 'Studi Kasus Unggulan',
      title: 'Panelo Medical Center — Implementasi Rumah Sakit Lengkap',
      subtitle:
        'Satu tenant Healthcare live yang menjalankan seluruh fitur Pi3 sekaligus: 12 layout kustom, 5 ruang rapat, 16 menu kafe, 10 label ESL farmasi, 8 kurs FX, antrian OPD, wayfinding 3 lantai (90 POI), advertising rate card, dan aplikasi Open API.',
      stats: [
        { k: '12', v: 'Layout Healthcare' },
        { k: '90', v: 'POI Wayfinding (3 Lantai)' },
        { k: '9/9', v: 'Layanan Add-On Aktif' },
        { k: '61', v: 'Screenshot Retina Live' },
      ],
      ctaPrimary: 'Lihat Solusi Healthcare',
      ctaSecondary: 'Minta Penawaran',
    },
    cta: {
      eyebrow: 'Siap Memodernisasi Semua Layar Anda?',
      title: 'Lihat Pi3 Berjalan di Layar Anda Sendiri',
      subtitle:
        'Buka workspace di pi3.panelo.co, telusuri Add-On Store modular, atau minta penawaran Cloud / On-Premises sesuai kebutuhan organisasi Anda.',
      primary: 'Minta Penawaran',
      secondary: 'Lihat Add-On Store',
      tertiary: 'Buka Portal CMS',
    },
    footer: {
      tagline:
        'CMS digital signage modular, 9 layanan add-on interaktif, player multi-OS offline-first, dan platform Open API ala Canva.',
      product: 'Platform',
      ecosystem: 'Ekosistem',
      company: 'Sumber Daya',
      rights: 'Hak cipta dilindungi.',
      cmsPortal: 'Login Portal CMS',
      advPortal: 'Portal Advertiser',
      apiDocs: 'Dokumentasi Open API',
    },
    pricing: {
      eyebrow: 'Add-On Store Modular',
      title: 'Aktifkan Hanya Layanan yang Benar-Benar Anda Butuhkan',
      subtitle:
        'Pi3 menggunakan lisensi modular transparan tanpa paket kaku. Padukan lisensi layar Core Signage dengan 9 layanan add-on sesuai kebutuhan Cloud SaaS maupun On-Premises.',
      requestQuote: 'Minta Penawaran',
      openStore: 'Buka Add-On Store di CMS',
      includedBadge: 'Termasuk Core',
      addonBadge: 'Add-On Modular',
      approvalBadge: 'Perlu Persetujuan',
    },
  },
  zh: {
    nav: {
      home: '首页',
      features: '核心功能',
      services: '增值服务',
      howItWorks: '工作原理',
      players: '系统与播放器',
      developers: '开放 API',
      pricing: '插件商店',
      templates: '模板库',
      solutions: '行业方案',
      about: '关于我们',
      contact: '联系我们',
      signIn: '登录',
      requestQuote: '获取报价',
    },
    hero: {
      badge: 'v2.0 平台 • 模块化数字标牌 + 9 大增值服务 + 开放 API',
      titleStart: '所有屏幕，',
      titleHighlight: '一个模块化平台。',
      subtitle:
        '使用时间轴动画设计多区域版面，离线优先发布至 10+ 播放器操作系统，并按需启用 9 大交互增值服务——涵盖会议室预订、自助点餐、医院导览与 Canva 风格开放 API。',
      ctaPrimary: '查看插件商店',
      ctaSecondary: '打开 CMS 后台',
      ctaQuote: '获取报价',
      trustLine: '专为医疗、零售、企业、酒店、银行与智慧园区打造',
      liveBadge: '实时同步播放',
      mobileBadge: '扫码手机端',
      cmsBadge: '画布设计器',
    },
    kpis: [
      { value: 9, suffix: '', label: '大增值服务', sub: '按服务模块化授权' },
      { value: 10, suffix: '+', label: '播放器平台', sub: 'Web、Android、Windows、Linux、树莓派及电视' },
      { value: 39, suffix: '+', label: '开放 API 接口', sub: 'OAuth 2.0 + PKCE + HMAC Webhook' },
      { value: 3, suffix: '', label: '界面语言', sub: '英文、印尼语与中文' },
      { value: 100, suffix: '%', label: '离线优先内核', sub: '排队、汇率、RSS 与客流分析本地缓存' },
    ],
    arch: {
      eyebrow: '系统架构',
      title: '实时推送，离线依然稳定播放。',
      subtitle:
        '自由切换云端 SaaS 与本地私有化部署。变更通过 NATS 与 SSE 即时下发，同时每台播放器本地缓存媒体、RSS、汇率、排队状态及人脸分析数据。',
      cloud: '云端 SaaS',
      onPrem: '本地私有化 / LAN',
      cmsTitle: 'Pi3 CMS 与服务',
      cmsSub: 'Go API + PostgreSQL',
      busTitle: 'NATS + SSE + REST',
      busSub: '毫秒级实时同步',
      edgeTitle: '多系统播放器',
      edgeSub: '离线缓存与播控日志',
      kioskTitle: '自助终端与手机 QR',
      kioskSub: '触控、语音与实时进度',
      erpTitle: '第三方 ERP / POS',
      erpSub: 'OAuth 2.0 开放 API v1',
    },
    lifecycle: {
      eyebrow: '全流程演示',
      title: '从注册到播放证明，几分钟内完成闭环',
      subtitle:
        '全部截图实时采集自 Panelo Medical Center 医疗示范租户——真实数据、真实在线屏幕，无静态假图。',
      autoPlay: '自动演示',
      paused: '已暂停',
    },
    bento: {
      eyebrow: '核心标牌引擎',
      title: '设计、排期与播控审计一站式完成',
      subtitle:
        '可视化画布设计器结合时间轴编辑、拖拽式素材管理、多屏帧同步与可验证的数据报告。',
      exploreAll: '查看全部功能',
    },
    services: {
      eyebrow: '9 大模块化增值服务',
      title: '从数字标牌起步，随业务增长按需扩展。',
      subtitle:
        '所有增值服务共享媒体库、播放器、屏幕与用户权限体系。按需订阅——未订阅模块自动隐藏。',
      adminTab: 'CMS 管理后台',
      publicTab: '终端 / 公众实时视图',
      viewAll: '查看完整服务目录',
      liveDemo: '打开在线演示',
      apiDocs: '阅读 API 文档',
    },
    licensing: {
      eyebrow: '模块化授权与多语言',
      title: '按服务管控，适配任何团队与语言。',
      subtitle:
        '超级管理员可在同一后台统一管理服务授权、动态菜单、内容审批流及 EN/ID/ZH 多语言词条。',
      ctaStore: '查看插件商店',
      ctaQuote: '获取定制报价',
    },
    players: {
      eyebrow: '多操作系统生态',
      title: '直接运行在您现有的屏幕硬件上',
      subtitle:
        '一个统一 CMS 驱动浏览器、智能电视、播放器盒子、触控一体机及嵌入式 Linux 主板，并清晰标注各端能力。',
      cta: '对比全部播放器',
    },
    caseStudy: {
      eyebrow: '精选行业案例',
      title: 'Panelo Medical Center —— 全场景智慧医院示范',
      subtitle:
        '一套完整医疗租户同时运行全部 Pi3 模块：12 套定制版面、5 间可预订会议室、16 款健康餐饮、10 个药房价签、8 项汇率、门诊叫号、3 层 90 个点位院内导览、广告刊例及开放 API 应用。',
      stats: [
        { k: '12', v: '医疗定制版面' },
        { k: '90', v: '导览点位 (3 层楼)' },
        { k: '9/9', v: '已启用增值服务' },
        { k: '61', v: '高清实时截图' },
      ],
      ctaPrimary: '查看医疗解决方案',
      ctaSecondary: '获取报价',
    },
    cta: {
      eyebrow: '准备好升级您的所有屏幕了吗？',
      title: '在您自己的屏幕上体验 Pi3',
      subtitle:
        '前往 pi3.panelo.co 开启试用、浏览模块化插件商店，或联系团队获取云端/私有化定制报价。',
      primary: '获取报价',
      secondary: '查看插件商店',
      tertiary: '打开 CMS 后台',
    },
    footer: {
      tagline:
        '模块化数字标牌 CMS、9 大交互增值服务、离线优先多系统播放器与 Canva 风格开放 API 平台。',
      product: '平台',
      ecosystem: '生态',
      company: '资源',
      rights: '保留所有权利。',
      cmsPortal: 'CMS 后台登录',
      advPortal: '广告主门户',
      apiDocs: '开放 API 文档',
    },
    pricing: {
      eyebrow: '模块化插件商店',
      title: '仅为您真正需要的服务付费',
      subtitle:
        'Pi3 采用灵活的模块化授权体系，告别僵化的打包捆绑。自由组合核心屏幕授权与 9 大增值服务，支持云端 SaaS 与本地部署。',
      requestQuote: '获取报价',
      openStore: '打开 CMS 插件商店',
      includedBadge: '核心包含',
      addonBadge: '模块插件',
      approvalBadge: '需审批开通',
    },
  },
};

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'id' || saved === 'zh') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const setLang = (next) => {
    if (!['en', 'id', 'zh'].includes(next)) return;
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
