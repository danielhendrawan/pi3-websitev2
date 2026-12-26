import { createContext, useContext, useState, useEffect } from 'react';

const LangContext = createContext(null);

export const LANG_STORAGE_KEY = 'pi3_web_lang';

const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      solutions: 'By Industry',
      howItWorks: 'How Easy It Is',
      clients: 'Clients',
      demos: 'Live Demos',
      compare: 'Compare',
      pricing: 'Add-On Store',
      forIt: 'For IT',
      features: 'Features',
      services: 'Add-On Services',
      players: 'OS & Players',
      developers: 'Open API',
      templates: 'Templates',
      about: 'About',
      contact: 'Contact',
      signIn: 'Sign In',
      requestQuote: 'Book Demo / Quote',
    },
    hero: {
      badge: 'AI-Enabled Digital Signage • AI Co-Pilot + Programmatic Face Analytics',
      titleStart: 'Right Information.',
      titleHighlight: 'Right Moment. Powered by AI.',
      subtitle:
        'An AI-enabled platform made for real people: manage every screen by voice with AI Co-Pilot, trigger relevant programmatic ads automatically via anonymous Face Analytics (FA), and keep every lobby calm & up to date in seconds.',
      ctaPrimary: 'Explore Your Industry',
      ctaSecondary: 'See How Easy It Is',
      ctaQuote: 'Book a Free Demo',
      trustLine: 'Loved by Healthcare, F&B, Offices, Retail, Hotels, Banks & Campuses',
      liveBadge: 'LIVE IN LOBBY',
      mobileBadge: 'QR MOBILE VIEW',
      cmsBadge: 'UPDATED IN SECONDS',
      floatStatTitle: 'Updated 12 seconds ago',
      floatStatSub: 'By Marketing • Zero IT tickets',
    },
    kpis: [
      { value: 6, suffix: '', label: 'Core Verticals', sub: 'Healthcare, F&B, Office, Retail, Hotel & Campus' },
      { value: 30, suffix: 's', label: 'To Update a Screen', sub: 'Edit like a slide, publish once' },
      { value: 3, suffix: '', label: 'Built-In Languages', sub: 'English, Bahasa Indonesia & 中文' },
      { value: 100, suffix: '%', label: 'Keeps Running Offline', sub: 'Wi-Fi drops won’t blank your lobby' },
    ],
    verticals: {
      eyebrow: 'Solutions by Industry',
      title: 'Pick Your Space. See How People Use It Every Day.',
      subtitle:
        'Every industry has different visitors and daily headaches. Choose yours to see real moments, plain outcomes, and try a live interactive screen.',
      painLabel: 'Common Daily Frustration',
      solutionLabel: 'How Pi3 Helps Your Team & Guests',
      momentLabel: 'Everyday Moment',
      tryLive: 'Try Live Demo',
    },
    moments: {
      eyebrow: 'Real People. Real Moments.',
      title: 'Designed Around How Guests Actually Move & Decide',
      subtitle:
        'Great signage fades quietly into a better experience — fewer questions, shorter lines, calmer lobbies, and happier teams.',
    },
    ease: {
      eyebrow: 'Effortless Content Management',
      title: 'If Your Team Can Edit a Slide, They Can Run Every Screen.',
      subtitle:
        'No code, no USB sticks, no waiting for IT. Empower clinic staff, café managers, HR, and marketing teams to update screens safely in under a minute.',
      toggleLabel: 'See how easy it is to update:',
      modes: [
        { id: 'sheets', label: 'Google Sheets', caption: 'Change a price in your spreadsheet — every café menu & FX board updates automatically.' },
        { id: 'canva', label: 'Canva Designs', caption: 'Design promos in the Canva you already love, then send them straight to your lobby TVs.' },
        { id: 'cms', label: 'Drag & Drop CMS', caption: 'Drop photos, trim clips, pick a template, and schedule across branches in 3 clicks.' },
      ],
      cta: 'See Full Walkthrough',
    },
    reliability: {
      eyebrow: 'Peace of Mind',
      title: 'Keep Every Screen Running — With Zero Daily Stress',
      items: [
        {
          title: 'Internet drops? Screens keep playing.',
          desc: 'Menus, clinic queues, exchange rates, and lobby messages stay cached locally so your guests never stare at a black screen.',
        },
        {
          title: 'No accidental branch mistakes.',
          desc: 'Let local teams draft promos and announcements while managers review and approve in one click before anything goes live.',
        },
        {
          title: 'Speak every visitor’s language.',
          desc: 'Switch lobbies, menus, and interactive guides across English, Bahasa Indonesia, and Chinese whenever your audience needs it.',
        },
      ],
    },
    demos: {
      eyebrow: 'Try It Yourself — No Sign-Up',
      title: 'Tap Through Real Live Screens Right Now',
      subtitle:
        'Every link below opens a working public screen from our Panelo Medical Center showcase — click around just like your guests would.',
      cta: 'Open Live Screen',
    },
    growth: {
      eyebrow: 'Start Small, Grow Whenever',
      title: 'Begin with One Lobby Screen. Add More Only When Ready.',
      subtitle:
        'No bloated bundles or paying for modules you won’t use. Start with basic signage, then turn on Room Booking, Menus, Queues, or Wayfinding as each site grows.',
      steps: [
        { n: '1', t: 'Start with 1 Screen', d: 'Replace USB sticks on your main lobby TV in minutes.' },
        { n: '2', t: 'Add Interactive Moments', d: 'Turn on room panels, QR menus, queues, or wayfinding when needed.' },
        { n: '3', t: 'Scale Across Branches', d: 'Manage every floor and city from one calm dashboard.' },
      ],
      ctaStore: 'View Add-On Store',
      ctaQuote: 'Request Custom Quote',
    },
    itBand: {
      eyebrow: 'For IT, Security & Developers',
      title: 'Need ERP/POS integration, existing smart TVs, or on-premises hosting?',
      subtitle:
        'We kept technical specs out of your way here — your IT team can inspect all 10+ player OS platforms, offline architecture, and Canva-style OAuth 2.0 Open API docs in one dedicated space.',
      ctaPlayers: 'Hardware & OS Compatibility',
      ctaApi: 'Open API & Developer Docs',
      ctaArch: 'System Architecture',
    },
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
      eyebrow: 'Step-by-Step Walkthrough',
      title: 'From Sign-Up to Live Lobby Screens in Minutes',
      subtitle: 'See the exact flow your team uses to launch and manage screens effortlessly.',
      autoPlay: 'Auto-Play Tour',
      paused: 'Paused',
    },
    bento: {
      eyebrow: 'Inside the Studio',
      title: 'Built for Everyday Teams, Powerful When You Need It',
      subtitle: 'Visual design, drag-and-drop media, scheduling, multi-screen sync, and proof-of-play reports in one place.',
      exploreAll: 'Explore All Tools',
    },
    services: {
      eyebrow: 'Modular Capabilities',
      title: 'Activate Only What Your Space Needs',
      subtitle: 'Every add-on shares your media, displays, and team roles — keeping your workspace uncluttered.',
      adminTab: 'Team Console',
      publicTab: 'Guest Screen',
      viewAll: 'See All Capabilities',
      liveDemo: 'Open Live Demo',
      apiDocs: 'Read Open API Docs',
    },
    players: {
      eyebrow: 'Hardware & OS Ecosystem',
      title: 'Run on the Screens You Already Own',
      subtitle: 'Browsers, Android TVs, Windows PCs, macOS, Linux, Raspberry Pi, Samsung Tizen, and LG webOS.',
      cta: 'Compare All Players',
    },
    cta: {
      eyebrow: 'Let’s Talk About Your Space',
      title: 'See How Pi3 Fits Your Lobby, Clinic, Café, or Office',
      subtitle:
        'Book a friendly walkthrough tailored to your industry, explore live screens, or ask for a simple quote based on your screen count.',
      primary: 'Book a Free Demo / Quote',
      secondary: 'View Add-On Store',
      tertiary: 'Open CMS Portal',
    },
    footer: {
      tagline:
        'Human-centered digital signage for Healthcare, F&B, Corporate Offices, Retail, Banking, Hospitality, and Campuses.',
      product: 'By Industry',
      ecosystem: 'For Teams & IT',
      company: 'Resources',
      rights: 'All rights reserved.',
      cmsPortal: 'CMS Portal Login',
      advPortal: 'Advertiser Portal',
      apiDocs: 'Open API Docs',
    },
    pricing: {
      eyebrow: 'Modular Add-On Store',
      title: 'Start Simple. Add Only What Your Space Actually Needs.',
      subtitle:
        'Flexible per-screen licensing plus modular add-ons for Room Booking, Menu Boards, Queues, Wayfinding, and more — Cloud or On-Premises.',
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
      solutions: 'Per Industri',
      howItWorks: 'Cara Mudah Kelola',
      clients: 'Klien',
      demos: 'Demo Live',
      compare: 'Bandingkan',
      pricing: 'Add-On Store',
      forIt: 'Untuk Tim IT',
      features: 'Fitur',
      services: 'Layanan Add-On',
      players: 'OS & Player',
      developers: 'Open API',
      templates: 'Template',
      about: 'Tentang',
      contact: 'Kontak',
      signIn: 'Masuk',
      requestQuote: 'Jadwalkan Demo',
    },
    hero: {
      badge: 'Digital Signage Berbasis AI • AI Co-Pilot + Programmatic Face Analytics',
      titleStart: 'Informasi Tepat.',
      titleHighlight: 'Momen Tepat. Didukung AI.',
      subtitle:
        'Platform AI enabler untuk pengalaman nyata: kelola layar lewat suara dengan AI Co-Pilot, picu iklan programmatic otomatis via Face Analytics (FA) anonim, dan perbarui semua layar dalam hitungan detik tanpa ribet.',
      ctaPrimary: 'Pilih Industri Anda',
      ctaSecondary: 'Lihat Cara Mudahnya',
      ctaQuote: 'Jadwalkan Demo Gratis',
      trustLine: 'Dirancang untuk Healthcare, F&B, Perkantoran, Retail, Hotel, Bank & Kampus',
      liveBadge: 'LIVE DI LOBI',
      mobileBadge: 'TAMPILAN QR HP',
      cmsBadge: 'UPDATE HITUNGAN DETIK',
      floatStatTitle: 'Diperbarui 12 detik lalu',
      floatStatSub: 'Oleh Marketing • Tanpa tiket IT',
    },
    kpis: [
      { value: 6, suffix: '', label: 'Industri Utama', sub: 'RS, Kafe, Kantor, Retail, Hotel & Kampus' },
      { value: 30, suffix: 'dtk', label: 'Untuk Update Layar', sub: 'Semudah edit slide, tayang sekali klik' },
      { value: 3, suffix: '', label: 'Bahasa Siap Pakai', sub: 'English, Bahasa Indonesia & 中文' },
      { value: 100, suffix: '%', label: 'Tetap Jalan Offline', sub: 'Wi-Fi putus, lobi tetap informatif' },
    ],
    verticals: {
      eyebrow: 'Solusi Per Industri',
      title: 'Pilih Ruang Anda. Lihat Bagaimana Pengunjung Menggunakannya.',
      subtitle:
        'Setiap industri punya masalah harian yang berbeda. Pilih industri Anda untuk melihat momen nyata, manfaat praktis, dan mencoba layar interaktif langsung.',
      painLabel: 'Masalah Sehari-hari',
      solutionLabel: 'Cara Pi3 Membantu Tim & Tamu Anda',
      momentLabel: 'Momen Nyata di Lokasi',
      tryLive: 'Coba Demo Live',
    },
    moments: {
      eyebrow: 'Manusia Asli. Momen Nyata.',
      title: 'Dirancang Mengikuti Cara Pengunjung Bergerak & Memilih',
      subtitle:
        'Digital signage terbaik terasa menyatu — lebih sedikit pertanyaan berulang, antrian lebih pendek, lobi tenang, dan tim lebih lega.',
    },
    ease: {
      eyebrow: 'Kemudahan Kelola Konten',
      title: 'Kalau Tim Anda Bisa Edit Slide, Mereka Bisa Mengelola Semua Layar.',
      subtitle:
        'Tanpa coding, tanpa flashdisk, tanpa menunggu tim IT. Berdayakan staf klinik, manajer kafe, HR, dan marketing memperbarui layar dengan aman dalam semenit.',
      toggleLabel: 'Pilih cara paling nyaman untuk update:',
      modes: [
        { id: 'sheets', label: 'Google Sheets', caption: 'Ubah harga di spreadsheet — menu kafe & papan kurs otomatis ikut berubah.' },
        { id: 'canva', label: 'Desain Canva', caption: 'Buat poster promo di Canva yang biasa Anda pakai, langsung kirim ke TV lobi.' },
        { id: 'cms', label: 'CMS Drag & Drop', caption: 'Tarik foto, potong video, pilih template, dan jadwalkan ke semua cabang dalam 3 klik.' },
      ],
      cta: 'Lihat Alur Lengkap',
    },
    reliability: {
      eyebrow: 'Tenang Tanpa Ribet',
      title: 'Semua Layar Tetap Berjalan — Tanpa Stres Harian',
      items: [
        {
          title: 'Internet putus? Layar tetap tayang.',
          desc: 'Menu, antrian klinik, papan kurs, dan pengumuman lobi tersimpan lokal sehingga tamu tidak pernah melihat layar hitam.',
        },
        {
          title: 'Bebas salah upload di cabang.',
          desc: 'Staf lokal menyiapkan draf promo, manajer menyetujui 1 klik sebelum benar-benar tayang ke publik.',
        },
        {
          title: 'Sapa setiap pengunjung dengan bahasanya.',
          desc: 'Ganti tampilan lobi, menu, dan panduan dalam Bahasa Indonesia, English, atau 中文 sesuai kebutuhan tamu.',
        },
      ],
    },
    demos: {
      eyebrow: 'Coba Sendiri — Tanpa Daftar',
      title: 'Sentuh & Jelajahi Layar Interaktif Live Sekarang',
      subtitle:
        'Setiap tautan di bawah membuka layar publik aktif dari showcase Panelo Medical Center — rasakan sendiri pengalaman pengunjung Anda.',
      cta: 'Buka Layar Live',
    },
    growth: {
      eyebrow: 'Mulai Kecil, Tumbuh Kapan Saja',
      title: 'Mulai dari 1 Layar Lobi. Tambahkan Hanya Saat Dibutuhkan.',
      subtitle:
        'Tanpa paket kaku atau membayar fitur yang belum terpakai. Mulai dari signage dasar, lalu aktifkan Room Booking, Menu, Antrian, atau Wayfinding sesuai perkembangan.',
      steps: [
        { n: '1', t: 'Mulai dari 1 Layar', d: 'Ganti flashdisk di TV lobi utama dalam beberapa menit.' },
        { n: '2', t: 'Tambah Interaksi', d: 'Aktifkan panel ruangan, menu QR, antrian, atau wayfinding saat siap.' },
        { n: '3', t: 'Ekspansi ke Cabang', d: 'Kelola seluruh lantai & kota dari satu dashboard tenang.' },
      ],
      ctaStore: 'Lihat Add-On Store',
      ctaQuote: 'Minta Penawaran Kustom',
    },
    itBand: {
      eyebrow: 'Untuk Tim IT, Keamanan & Developer',
      title: 'Butuh integrasi ERP/POS, smart TV yang sudah ada, atau server on-premises?',
      subtitle:
        'Spesifikasi teknis kami pisahkan agar halaman ini tetap ringan dibaca — tim IT Anda dapat meninjau 10+ OS player, arsitektur offline, dan Open API OAuth 2.0 ala Canva di halaman khusus.',
      ctaPlayers: 'Kompatibilitas OS & Perangkat',
      ctaApi: 'Open API & Dokumentasi',
      ctaArch: 'Arsitektur Sistem',
    },
    arch: {
      eyebrow: 'Arsitektur',
      title: 'Sinkronisasi Real-Time. Playback Offline Tangguh.',
      subtitle: 'Pilih Cloud SaaS atau On-Premises LAN dengan sinkronisasi NATS + SSE dan cache lokal di setiap player.',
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
      eyebrow: 'Panduan Langkah demi Langkah',
      title: 'Dari Daftar hingga Layar Lobi Aktif dalam Hitungan Menit',
      subtitle: 'Alur sederhana yang dipakai tim non-IT setiap hari.',
      autoPlay: 'Putar Otomatis',
      paused: 'Dijeda',
    },
    bento: {
      eyebrow: 'Di Dalam Studio',
      title: 'Ringan untuk Tim Harian, Kuat Saat Dibutuhkan',
      subtitle: 'Desain visual, media drag-and-drop, jadwal, sinkronisasi layar, dan laporan tayang dalam satu tempat.',
      exploreAll: 'Lihat Semua Alat',
    },
    services: {
      eyebrow: 'Kapabilitas Modular',
      title: 'Aktifkan Sesuai Kebutuhan Ruang Anda',
      subtitle: 'Setiap modul berbagi media, layar, dan role tim yang sama agar ruang kerja tetap rapi.',
      adminTab: 'Konsol Tim',
      publicTab: 'Layar Tamu',
      viewAll: 'Lihat Semua Layanan',
      liveDemo: 'Buka Demo Live',
      apiDocs: 'Baca Dokumentasi API',
    },
    players: {
      eyebrow: 'Ekosistem Perangkat & OS',
      title: 'Jalankan di Layar yang Sudah Anda Miliki',
      subtitle: 'Browser, Android TV, Windows, macOS, Linux, Raspberry Pi, Samsung Tizen, dan LG webOS.',
      cta: 'Bandingkan Semua Player',
    },
    cta: {
      eyebrow: 'Ceritakan Ruang Anda',
      title: 'Lihat Bagaimana Pi3 Cocok untuk Lobi, Klinik, Kafe, atau Kantor Anda',
      subtitle:
        'Jadwalkan demo santai sesuai industri Anda, coba layar interaktif live, atau minta penawaran sederhana sesuai jumlah layar.',
      primary: 'Jadwalkan Demo / Penawaran',
      secondary: 'Lihat Add-On Store',
      tertiary: 'Buka Portal CMS',
    },
    footer: {
      tagline:
        'Digital signage yang berfokus pada manusia untuk Healthcare, F&B, Kantor, Retail, Bank, Hotel, dan Kampus.',
      product: 'Per Industri',
      ecosystem: 'Untuk Tim & IT',
      company: 'Sumber Daya',
      rights: 'Hak cipta dilindungi.',
      cmsPortal: 'Login Portal CMS',
      advPortal: 'Portal Advertiser',
      apiDocs: 'Dokumentasi Open API',
    },
    pricing: {
      eyebrow: 'Add-On Store Modular',
      title: 'Mulai Sederhana. Aktifkan Hanya yang Benar-Benar Diperlukan.',
      subtitle:
        'Lisensi fleksibel per layar plus add-on modular untuk Room Booking, Menu Board, Antrian, Wayfinding, dan lainnya — Cloud atau On-Premises.',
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
      solutions: '行业方案',
      howItWorks: '有多简单',
      clients: '客户案例',
      demos: '在线体验',
      compare: '竞品对比',
      pricing: '插件商店',
      forIt: 'IT 与开发',
      features: '功能',
      services: '增值服务',
      players: '系统与播放器',
      developers: '开放 API',
      templates: '模板库',
      about: '关于',
      contact: '联系',
      signIn: '登录',
      requestQuote: '预约演示 / 报价',
    },
    hero: {
      badge: 'AI 赋能数字标牌 • AI 助手 + 程序化人脸分析 (FA)',
      titleStart: '恰当信息，',
      titleHighlight: '恰当时刻，AI 驱动。',
      subtitle:
        '为真实场景打造的 AI 赋能平台：通过 AI Co-Pilot 语音管理屏幕，借助匿名端侧 Face Analytics (FA) 自动触发匹配广告，几秒即可更新大厅内容。',
      ctaPrimary: '查看行业方案',
      ctaSecondary: '看看有多简单',
      ctaQuote: '预约免费演示',
      trustLine: '服务于医疗、餐饮、企业办公、零售、酒店、银行与校园',
      liveBadge: '大厅实时播放',
      mobileBadge: '手机扫码端',
      cmsBadge: '秒级更新完成',
      floatStatTitle: '12 秒前刚更新',
      floatStatSub: '市场团队操作 • 无需 IT 协助',
    },
    kpis: [
      { value: 6, suffix: '', label: '核心行业场景', sub: '医疗、餐饮、办公、零售、酒店与园区' },
      { value: 30, suffix: '秒', label: '完成一次更新', sub: '像编辑幻灯片一样简单' },
      { value: 3, suffix: '', label: '内置多语言', sub: '英文、印尼语与中文' },
      { value: 100, suffix: '%', label: '断网稳定运行', sub: '网络波动大堂依然不黑屏' },
    ],
    verticals: {
      eyebrow: '按行业探索',
      title: '选择您的场景，看看大家每天如何使用。',
      subtitle: '不同空间有不同的痛点。选择您的行业，查看真实互动场景、实际收益，并直接体验在线屏幕。',
      painLabel: '常见日常痛点',
      solutionLabel: 'Pi3 如何帮助团队与访客',
      momentLabel: '真实互动瞬间',
      tryLive: '体验在线屏幕',
    },
    moments: {
      eyebrow: '真实人物 · 真实瞬间',
      title: '围绕访客的真实动线与决策习惯而设计',
      subtitle: '优秀的数字标牌自然融入体验——问路更少、排队更短、大厅更从容。',
    },
    ease: {
      eyebrow: '轻松管理内容',
      title: '只要会编辑幻灯片，就能管理每一块屏幕。',
      subtitle: '无需代码、告别 U 盘、不用等 IT。诊所、咖啡店、HR 与市场人员一分钟即可安全更新。',
      toggleLabel: '选择最顺手的更新方式：',
      modes: [
        { id: 'sheets', label: 'Google Sheets', caption: '表格里改价格，门店菜单与汇率屏自动同步。' },
        { id: 'canva', label: 'Canva 设计', caption: '继续用熟悉的 Canva 做海报，一键直推大厅屏幕。' },
        { id: 'cms', label: '拖拽式后台', caption: '拖入图片、选模板、三步即可推送到所有分店。' },
      ],
      cta: '查看完整流程',
    },
    reliability: {
      eyebrow: '省心可靠',
      title: '每块屏幕稳定在线，告别日常焦虑',
      items: [
        { title: '断网了？屏幕照常播放。', desc: '菜单、排队、汇率与通知均本地缓存，绝不让访客看到黑屏。' },
        { title: '不怕门店误发内容。', desc: '员工草拟活动海报，经理一键审批后才会正式上线。' },
        { title: '用访客熟悉的语言交流。', desc: '大厅、菜单与导览可随时切换英文、印尼语与中文。' },
      ],
    },
    demos: {
      eyebrow: '免注册直接体验',
      title: '立即点击体验真实运行的公开屏幕',
      subtitle: '以下每个链接都直连 Panelo Medical Center 真实在线演示屏幕。',
      cta: '打开在线屏幕',
    },
    growth: {
      eyebrow: '从小起步，按需扩展',
      title: '从一块大厅屏幕开始，准备好了再叠加更多功能。',
      subtitle: '无需一次性购买冗余套装，随业务增长随时开启会议室门牌、菜单、叫号或导览。',
      steps: [
        { n: '1', t: '从 1 块屏幕起步', d: '几分钟内告别大堂电视 U 盘换图。' },
        { n: '2', t: '叠加交互体验', d: '按需开启会议室预订、扫码菜单、叫号或导览。' },
        { n: '3', t: '扩展至多家分店', d: '一个清爽后台轻松管理所有楼层与城市。' },
      ],
      ctaStore: '查看插件商店',
      ctaQuote: '获取定制报价',
    },
    itBand: {
      eyebrow: 'IT、安全与开发团队专区',
      title: '需要对接 ERP/POS、复用现有智能电视或本地私有化部署？',
      subtitle: '我们将技术参数集中收纳，方便 IT 团队在专属页面查看 10+ 播放器平台、离线架构与 OAuth 2.0 开放 API 文档。',
      ctaPlayers: '硬件与系统兼容',
      ctaApi: '开放 API 文档',
      ctaArch: '系统架构',
    },
    arch: {
      eyebrow: '系统架构',
      title: '实时同步，离线依然稳定播放。',
      subtitle: '自由选择云端 SaaS 或本地私有化部署。',
      cloud: '云端 SaaS',
      onPrem: '本地私有化 / LAN',
      cmsTitle: 'Pi3 CMS 与服务',
      cmsSub: 'Go API + PostgreSQL',
      busTitle: 'NATS + SSE + REST',
      busSub: '实时同步',
      edgeTitle: '多系统播放器',
      edgeSub: '离线缓存',
      kioskTitle: '自助终端与 QR',
      kioskSub: '触控与语音',
      erpTitle: '第三方 ERP / POS',
      erpSub: 'OAuth 2.0 Open API',
    },
    lifecycle: {
      eyebrow: '分步演示',
      title: '几分钟内完成从注册到大厅上线',
      subtitle: '非技术团队每天都在使用的极简流程。',
      autoPlay: '自动演示',
      paused: '已暂停',
    },
    bento: {
      eyebrow: '创作工具箱',
      title: '日常操作简单，关键时刻依然强大',
      subtitle: '可视化设计、拖拽媒体、排期、多屏同步与播放审计一站集成。',
      exploreAll: '查看全部工具',
    },
    services: {
      eyebrow: '模块化能力',
      title: '按空间需求灵活启用',
      subtitle: '所有模块共享素材、屏幕与团队权限，保持界面简洁。',
      adminTab: '管理端',
      publicTab: '访客端',
      viewAll: '查看全部服务',
      liveDemo: '打开在线演示',
      apiDocs: '阅读 API 文档',
    },
    players: {
      eyebrow: '硬件与系统生态',
      title: '直接运行在现有屏幕设备上',
      subtitle: '支持浏览器、Android TV、Windows、macOS、Linux、树莓派、Tizen 与 webOS。',
      cta: '对比全部播放器',
    },
    cta: {
      eyebrow: '聊聊您的空间',
      title: '看看 Pi3 如何契合您的医院、咖啡馆、门店或办公室',
      subtitle: '预约行业定制演示、体验真实在线屏幕，或按屏幕数量获取清晰报价。',
      primary: '预约演示 / 获取报价',
      secondary: '查看插件商店',
      tertiary: '打开 CMS 后台',
    },
    footer: {
      tagline: '以人为本的智能数字标牌，服务于医疗、餐饮、企业、零售、银行、酒店与园区。',
      product: '按行业',
      ecosystem: '团队与 IT',
      company: '资源',
      rights: '保留所有权利。',
      cmsPortal: 'CMS 后台登录',
      advPortal: '广告主门户',
      apiDocs: '开放 API 文档',
    },
    pricing: {
      eyebrow: '模块化插件商店',
      title: '简单起步，仅为您真正需要的功能付费。',
      subtitle: '灵活按屏幕授权并可叠加会议室、菜单、排队、导览等模块，支持云端与私有化。',
      requestQuote: '获取报价',
      openStore: '打开 CMS 插件商店',
      includedBadge: '核心包含',
      addonBadge: '模块插件',
      approvalBadge: '需审批',
    },
  },
};

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'id' || saved === 'zh') return saved;
    } catch {
      // ignore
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
