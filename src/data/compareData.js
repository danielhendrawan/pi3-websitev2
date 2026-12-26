// Structured competitive comparison summary derived directly from:
// PI3_Competitive_Feature_Matrix_2026-12-25.xlsx (77 capabilities across 7 platforms)
// Legend: D = Direct documented capability, I = Limited / via integration, U = Unverified, N = Explicitly unavailable

export const COVERAGE_SUMMARY = [
  { name: 'Pi3 by Panelo', direct: 57, limited: 5, unverified: 15, unavailable: 0, highlight: true },
  { name: 'Xibo', direct: 30, limited: 17, unverified: 30, unavailable: 0 },
  { name: 'Yodeck', direct: 29, limited: 19, unverified: 29, unavailable: 0 },
  { name: 'OptiSigns', direct: 29, limited: 22, unverified: 26, unavailable: 0 },
  { name: 'NoviSign', direct: 27, limited: 25, unverified: 25, unavailable: 0 },
  { name: 'Rise Vision', direct: 20, limited: 13, unverified: 44, unavailable: 0 },
  { name: 'ScreenSign', direct: 11, limited: 9, unverified: 55, unavailable: 2 },
];

export const COMPETITORS = ['PI3', 'Xibo', 'Yodeck', 'OptiSigns', 'ScreenSign', 'Rise Vision', 'NoviSign'];

export const COMPARE_GROUPS = [
  {
    id: 'core',
    label: { en: 'Core CMS & Creation', id: 'CMS Inti & Kreasi', zh: '核心后台与创作' },
    rows: [
      { cap: 'Media library: images/video, folders & tags', vals: ['D', 'D', 'I', 'I', 'I', 'I', 'D'] },
      { cap: 'Bulk deletion guard & 30-day recoverable bin', vals: ['D', 'I', 'U', 'U', 'U', 'U', 'U'] },
      { cap: 'Built-in image & video cutter (H.264 output)', vals: ['D', 'I', 'U', 'U', 'U', 'U', 'U'] },
      { cap: 'Google Drive media import', vals: ['D', 'U', 'I', 'I', 'U', 'U', 'D'] },
      { cap: 'Canva design integration', vals: ['D', 'D', 'D', 'D', 'U', 'D', 'D'] },
      { cap: 'Multi-track timeline & keyframe motion', vals: ['D', 'I', 'I', 'U', 'U', 'U', 'U'] },
      { cap: 'Layout draft & approval workflow', vals: ['D', 'I', 'I', 'D', 'U', 'D', 'D'] },
      { cap: 'Layout ZIP package export/import & sharing', vals: ['D', 'D', 'U', 'U', 'U', 'I', 'U'] },
    ],
  },
  {
    id: 'rooms',
    label: { en: 'Room Booking (End-to-End)', id: 'Room Booking (Menyeluruh)', zh: '全流程会议室预订' },
    rows: [
      { cap: 'Native buildings, floors, rooms & reservations', vals: ['D', 'I', 'I', 'I', 'D', 'I', 'I'] },
      { cap: 'Interactive door status panel & widget', vals: ['D', 'I', 'I', 'D', 'D', 'D', 'I'] },
      { cap: 'Approval, check-in & no-show auto-release', vals: ['D', 'U', 'U', 'I', 'U', 'U', 'U'] },
      { cap: 'ICS email invites & public RSVP link', vals: ['D', 'U', 'U', 'U', 'U', 'U', 'U'] },
      { cap: 'Room facilities, issues & utilization reports', vals: ['D', 'U', 'U', 'U', 'U', 'U', 'U'] },
    ],
  },
  {
    id: 'retail',
    label: { en: 'Menu, ESL, FX & Queue', id: 'Menu, ESL, Kurs & Antrian', zh: '餐饮、价签、汇率与排队' },
    rows: [
      { cap: 'Digital menu catalog (outlets, variants, prices)', vals: ['D', 'D', 'I', 'I', 'I', 'I', 'I'] },
      { cap: 'Auto-sync menu (Sheets/RSS/API) & sold-out flags', vals: ['D', 'I', 'I', 'D', 'U', 'U', 'I'] },
      { cap: 'Public QR mobile menu & guest feedback', vals: ['D', 'U', 'U', 'U', 'U', 'U', 'I'] },
      { cap: 'ESL product SKU & per-display override', vals: ['D', 'U', 'U', 'U', 'U', 'U', 'U'] },
      { cap: 'Digital currency / FX board, ticker & converter', vals: ['D', 'I', 'U', 'U', 'U', 'U', 'U'] },
      { cap: '3-screen Queue (register + PIN caller + board)', vals: ['D', 'U', 'U', 'I', 'D', 'U', 'D'] },
      { cap: 'Queue voice TTS, recall, transfer & offline sync', vals: ['D', 'U', 'U', 'U', 'I', 'U', 'I'] },
    ],
  },
  {
    id: 'selforder',
    label: { en: 'Self-Order & Kitchen (KDS)', id: 'Self-Order & Layar Dapur', zh: '自助点餐与厨房屏' },
    rows: [
      { cap: 'Transactional kiosk & table QR ordering cart', vals: ['D', 'I', 'I', 'I', 'U', 'U', 'I'] },
      { cap: 'POS webhook outbox (HMAC retry / ack)', vals: ['D', 'U', 'U', 'I', 'U', 'U', 'I'] },
      { cap: 'Multi-station Kitchen Display (PIN routing)', vals: ['D', 'U', 'U', 'U', 'U', 'U', 'U'] },
      { cap: 'Voice pickup queue & live QR order tracking', vals: ['D', 'U', 'U', 'U', 'U', 'U', 'U'] },
    ],
  },
  {
    id: 'wayfinding',
    label: { en: 'Multi-Floor Wayfinding', id: 'Wayfinding Multi-Lantai', zh: '多层智慧导览' },
    rows: [
      { cap: 'Floor-map upload & node/polyline graph editor', vals: ['D', 'I', 'I', 'I', 'U', 'I', 'I'] },
      { cap: 'Rich POI profiles with photos & access doorway', vals: ['D', 'U', 'I', 'I', 'U', 'I', 'I'] },
      { cap: 'Multi-floor Dijkstra + animated offline route', vals: ['D', 'U', 'I', 'I', 'U', 'I', 'I'] },
      { cap: 'Strict step-free accessible routing (no fallback)', vals: ['D', 'U', 'U', 'U', 'U', 'U', 'U'] },
      { cap: 'Temporary closures & immutable SHA-256 revisions', vals: ['D', 'U', 'U', 'I', 'U', 'U', 'U'] },
    ],
  },
  {
    id: 'platform',
    label: { en: 'Operations, Player & Licensing', id: 'Operasional, Player & Lisensi', zh: '运维、播放器与授权' },
    rows: [
      { cap: 'Offline playback core', vals: ['D', 'D', 'D', 'D', 'D', 'D', 'D'] },
      { cap: 'Multicast media distribution', vals: ['D', 'U', 'U', 'U', 'U', 'U', 'U'] },
      { cap: 'Offline RSS table with cached images', vals: ['D', 'I', 'I', 'I', 'U', 'I', 'I'] },
      { cap: 'Dynamic QR campaigns + scan analytics', vals: ['D', 'U', 'I', 'U', 'U', 'U', 'U'] },
      { cap: 'Dynamic EN/ID/ZH + customizable CMS menus', vals: ['D', 'I', 'U', 'I', 'D', 'U', 'U'] },
      { cap: 'Modular per-service add-on marketplace', vals: ['D', 'I', 'I', 'I', 'D', 'I', 'I'] },
    ],
  },
];

export const PI3_ADVANTAGES = [
  {
    color: '#0d9488',
    title: {
      en: 'One Platform Instead of 5 Separate Vendors',
      id: 'Satu Platform Menggantikan 5 Vendor Terpisah',
      zh: '一个平台替代 5 套独立系统',
    },
    desc: {
      en: 'Most peers focus on displaying media and rely on third-party add-ons. Pi3 natively unifies Signage, Room Booking, Menu + Self-Order + KDS, Queue TTS, FX Boards, ESL, and Multi-Floor Wayfinding.',
      id: 'Mayoritas kompetitor fokus menampilkan media dan bergantung pada aplikasi pihak ketiga. Pi3 menyatukan Signage, Room Booking, Menu + Self-Order + KDS, Antrian TTS, Kurs FX, ESL, dan Wayfinding secara native.',
      zh: '多数竞品仅专注播放内容并依赖第三方插件，Pi3 原生整合标牌、会议室、菜单/点餐/厨房屏、叫号、汇率、价签与多层导览。',
    },
  },
  {
    color: '#2563eb',
    title: {
      en: 'Mobile Control + AI Co-Pilot in Your Pocket',
      id: 'Kontrol Mobile + AI Co-Pilot di Genggaman',
      zh: '手机端管理 + 口袋里的 AI 助手',
    },
    desc: {
      en: 'Walk up to any lobby TV, scan its QR code with the Pi3 Android CMS app, or speak naturally to AI Co-Pilot to switch layouts, check health, or schedule promos.',
      id: 'Cukup dekati TV lobi, scan QR lewat aplikasi Pi3 Android CMS, atau bicara langsung ke AI Co-Pilot untuk ganti layout, cek status, dan buat jadwal.',
      zh: '走近大厅屏幕用 Pi3 安卓应用扫码配对，或直接对 AI 助手说话即可切换版面、查看状态与创建排期。',
    },
  },
  {
    color: '#4f46e5',
    title: {
      en: 'Built for Real-World Offline Resilience',
      id: 'Dirancang Tahan Offline di Lapangan',
      zh: '专为真实断网场景打造',
    },
    desc: {
      en: 'Beyond cached video, Pi3 keeps dynamic operational workflows — queues, FX boards, RSS images, and wayfinding routes — working smoothly when connectivity drops.',
      id: 'Bukan hanya cache video, Pi3 menjaga layanan dinamis — antrian, papan kurs, gambar RSS, dan rute wayfinding — tetap jalan saat koneksi terganggu.',
      zh: '不止缓存视频，队列叫号、汇率牌价、RSS 图文与导览路径在断网时同样稳定运行。',
    },
  },
  {
    color: '#d97706',
    title: {
      en: 'Modular Per-Service Licensing',
      id: 'Lisensi Modular Sesuai Kebutuhan',
      zh: '按模块灵活授权',
    },
    desc: {
      en: 'Activate only the services each site uses — keeping both budgets and staff sidebars clean and uncluttered.',
      id: 'Aktifkan hanya layanan yang dipakai tiap lokasi sehingga biaya dan tampilan menu staf tetap bersih.',
      zh: '仅启用各站点真正需要的模块，预算与后台菜单都更清爽。',
    },
  },
];

export const TRANSPARENT_ROADMAP = {
  en: [
    'Expanded stock photography & industry template catalog (benchmark: Yodeck 800+, OptiSigns 1,000+)',
    'Enterprise SAML/OIDC federation & generalized 2FA/MFA across all tenants',
    'Two-way Google Workspace & Microsoft 365 room calendar sync',
    'Authenticated BI connectors (Power BI / Tableau) & CAP emergency alert adapters',
  ],
  id: [
    'Perluasan katalog foto stok & template industri (benchmark: Yodeck 800+, OptiSigns 1.000+)',
    'Federasi SSO SAML/OIDC enterprise & MFA/2FA menyeluruh untuk semua tenant',
    'Sinkronisasi kalender dua arah Google Workspace & Microsoft 365',
    'Konektor BI terautentikasi (Power BI / Tableau) & adapter peringatan darurat CAP',
  ],
  zh: [
    '扩充行业模板与图库（对标 Yodeck 800+、OptiSigns 1,000+）',
    '企业级 SAML/OIDC 单点登录与全租户双因素认证 (MFA)',
    'Google Workspace 与 Microsoft 365 会议室双向日历同步',
    'Power BI / Tableau 数据看板连接器与 CAP 应急预警适配',
  ],
};
