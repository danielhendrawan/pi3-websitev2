import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Server, Cpu, Monitor, Smartphone, Code2, Radio } from 'lucide-react';
import { useLang } from '../context/LangContext';

export function ArchitectureFlow() {
  const { lang, t } = useLang();
  const [mode, setMode] = useState('cloud');
  const [activeNode, setActiveNode] = useState('bus');

  const isCloud = mode === 'cloud';

  const notesByLang = {
    en: {
      cms: isCloud
        ? 'Managed Pi3 Go API + PostgreSQL on secure HTTPS cloud infrastructure with multi-tenant isolation & automated backups.'
        : 'Self-hosted Go API + PostgreSQL binary running inside your local corporate VLAN / air-gapped server.',
      bus: 'Sub-second layout publish, emergency overrides, queue ticket events, and heartbeat telemetry over NATS + SSE + REST.',
      edge: '10+ player platforms cache video, images, offline RSS tables, FX rates, queue state, and Face Analytics v2 models locally.',
      kiosk: 'Instant QR companion apps for room RSVP, café menus, live order tracking, queue tickets, and multi-floor wayfinding.',
      erp: 'Canva-style OAuth 2.0 + PKCE S256 Open API v1 connects hospital HIS, POS, ERP, and HR directories with HMAC-SHA256 webhooks.',
    },
    id: {
      cms: isCloud
        ? 'Pi3 Go API + PostgreSQL terkelola di cloud HTTPS aman dengan isolasi multi-tenant & backup otomatis.'
        : 'Binary Go API + PostgreSQL mandiri di dalam VLAN perusahaan / server lokal tanpa ketergantungan cloud.',
      bus: 'Publikasi layout instan, override darurat, event antrian, dan telemetri heartbeat melalui NATS + SSE + REST.',
      edge: '10+ platform player menyimpan cache video, gambar, tabel RSS offline, kurs FX, status antrian, dan model Face Analytics v2 secara lokal.',
      kiosk: 'Aplikasi QR pendamping instan untuk RSVP ruang, menu kafe, pelacakan pesanan live, tiket antrian, dan wayfinding multi-lantai.',
      erp: 'Open API v1 OAuth 2.0 + PKCE S256 ala Canva menghubungkan HIS rumah sakit, POS, ERP, dan direktori HR dengan webhook HMAC-SHA256.',
    },
    zh: {
      cms: isCloud
        ? '基于安全 HTTPS 云端的托管 Go API + PostgreSQL，具备多租户隔离与自动备份。'
        : '可部署在企业内网 VLAN / 隔离服务器中的独立 Go API + PostgreSQL 服务。',
      bus: '通过 NATS + SSE + REST 实现秒级版面发布、紧急插播、叫号事件与设备心跳同步。',
      edge: '10+ 播放器平台本地缓存视频、图片、离线 RSS、汇率、排队状态及客流分析模型。',
      kiosk: '扫码即用的移动端页面，支持会议室 RSVP、餐饮菜单、订单追踪、取号与多层导览。',
      erp: 'Canva 风格 OAuth 2.0 + PKCE S256 Open API v1 对接 HIS、POS、ERP 与 HMAC-SHA256 Webhook。',
    },
  };
  const nodeNotes = notesByLang[lang] || notesByLang.en;

  return (
    <div
      className="card"
      style={{
        padding: '28px',
        background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
      }}
    >
      {/* Mode Toggle */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            background: '#f1f5f9',
            padding: 4,
            borderRadius: 999,
            border: '1px solid #e2e8f0',
          }}
        >
          <button
            onClick={() => setMode('cloud')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 16px',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.84rem',
              background: isCloud ? '#ffffff' : 'transparent',
              color: isCloud ? '#1d4ed8' : '#64748b',
              boxShadow: isCloud ? 'var(--shadow-xs)' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <Cloud size={15} /> {t.arch.cloud}
          </button>
          <button
            onClick={() => setMode('onprem')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 16px',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.84rem',
              background: !isCloud ? '#ffffff' : 'transparent',
              color: !isCloud ? '#0d9488' : '#64748b',
              boxShadow: !isCloud ? 'var(--shadow-xs)' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <Server size={15} /> {t.arch.onPrem}
          </button>
        </div>

        <span
          className={isCloud ? 'badge badge-blue' : 'badge badge-teal'}
          style={{ padding: '6px 12px', fontSize: '0.76rem' }}
        >
          <span className="live-dot" style={{ width: 7, height: 7 }} />
          {isCloud ? 'HTTPS / WSS • pi3.panelo.co' : 'Local LAN • Offline Capable'}
        </span>
      </div>

      {/* Animated Architecture SVG + Nodes */}
      <div style={{ position: 'relative' }}>
        <svg
          viewBox="0 0 980 280"
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          aria-label="Pi3 real-time architecture diagram"
        >
          <defs>
            <linearGradient id="flowBlue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isCloud ? '#2563eb' : '#0d9488'} />
              <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>
            <linearGradient id="flowIndigo" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>
          </defs>

          {/* Subtle Connectors */}
          <path d="M 225 140 L 365 140" stroke="#cbd5e1" strokeWidth="3" fill="none" />
          <path d="M 555 140 L 690 68" stroke="#cbd5e1" strokeWidth="3" fill="none" />
          <path d="M 555 140 L 690 140" stroke="#cbd5e1" strokeWidth="3" fill="none" />
          <path d="M 555 140 L 690 214" stroke="#cbd5e1" strokeWidth="3" fill="none" />

          {/* Animated Dashed Pulses */}
          <path
            d="M 225 140 L 365 140"
            stroke="url(#flowBlue)"
            strokeWidth="3"
            strokeDasharray="10 10"
            fill="none"
            style={{ animation: 'shimmerLine 1.1s linear infinite' }}
          />
          <path
            d="M 555 140 L 690 68"
            stroke="url(#flowBlue)"
            strokeWidth="3"
            strokeDasharray="8 10"
            fill="none"
            style={{ animation: 'shimmerLine 1.3s linear infinite' }}
          />
          <path
            d="M 555 140 L 690 140"
            stroke="url(#flowBlue)"
            strokeWidth="3"
            strokeDasharray="8 10"
            fill="none"
            style={{ animation: 'shimmerLine 1.0s linear infinite' }}
          />
          <path
            d="M 555 140 L 690 214"
            stroke="url(#flowIndigo)"
            strokeWidth="3"
            strokeDasharray="8 10"
            fill="none"
            style={{ animation: 'shimmerLine 1.5s linear infinite' }}
          />

          {/* Moving Data Packets */}
          {[
            { path: 'M 225 140 L 365 140', dur: '2.2s', color: isCloud ? '#2563eb' : '#0d9488' },
            { path: 'M 555 140 L 690 68', dur: '2.5s', color: '#0891b2' },
            { path: 'M 555 140 L 690 140', dur: '2.0s', color: '#059669' },
            { path: 'M 555 140 L 690 214', dur: '2.8s', color: '#4f46e5' },
          ].map((pkt, i) => (
            <circle key={i} r="5" fill={pkt.color}>
              <animateMotion dur={pkt.dur} repeatCount="indefinite" path={pkt.path} />
            </circle>
          ))}

          {/* Node Positions via foreignObject for crisp Lucide icons & HTML typography */}
          {/* 1. CMS */}
          <foreignObject x="20" y="88" width="210" height="104">
            <button
              type="button"
              onClick={() => setActiveNode('cms')}
              style={{
                width: '100%',
                height: '100%',
                background: activeNode === 'cms' ? (isCloud ? '#eff6ff' : '#f0fdfa') : '#ffffff',
                border: `2px solid ${activeNode === 'cms' ? (isCloud ? '#2563eb' : '#0d9488') : '#e2e8f0'}`,
                borderRadius: 16,
                padding: '14px',
                textAlign: 'left',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(15,23,42,0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    background: isCloud ? '#dbeafe' : '#ccfbf1',
                    color: isCloud ? '#1d4ed8' : '#0f766e',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isCloud ? <Cloud size={16} /> : <Server size={16} />}
                </span>
                <span style={{ fontWeight: 700, fontSize: 13.5, color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>
                  {t.arch.cmsTitle}
                </span>
              </div>
              <span style={{ fontSize: 11.5, color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>
                {t.arch.cmsSub}
              </span>
            </button>
          </foreignObject>

          {/* 2. Event Bus */}
          <foreignObject x="355" y="84" width="210" height="112">
            <button
              type="button"
              onClick={() => setActiveNode('bus')}
              style={{
                width: '100%',
                height: '100%',
                background: activeNode === 'bus' ? '#eff6ff' : '#ffffff',
                border: `2px solid ${activeNode === 'bus' ? '#0891b2' : '#e2e8f0'}`,
                borderRadius: 16,
                padding: '14px',
                textAlign: 'left',
                cursor: 'pointer',
                boxShadow: '0 10px 24px rgba(8,145,178,0.12)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    background: '#cffafe',
                    color: '#0e7490',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Radio size={16} />
                </span>
                <span style={{ fontWeight: 700, fontSize: 13.5, color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>
                  {t.arch.busTitle}
                </span>
              </div>
              <span style={{ fontSize: 11.5, color: '#0e7490', fontWeight: 600 }}>
                {t.arch.busSub}
              </span>
            </button>
          </foreignObject>

          {/* 3a. Multi-OS Players */}
          <foreignObject x="688" y="32" width="265" height="70">
            <button
              type="button"
              onClick={() => setActiveNode('edge')}
              style={{
                width: '100%',
                height: '100%',
                background: activeNode === 'edge' ? '#f0fdfa' : '#ffffff',
                border: `2px solid ${activeNode === 'edge' ? '#0d9488' : '#e2e8f0'}`,
                borderRadius: 14,
                padding: '10px 14px',
                textAlign: 'left',
                cursor: 'pointer',
                boxShadow: '0 6px 16px rgba(15,23,42,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{ width: 32, height: 32, borderRadius: 9, background: '#dcfce7', color: '#15803d', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Monitor size={16} />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>{t.arch.edgeTitle}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{t.arch.edgeSub}</div>
              </div>
            </button>
          </foreignObject>

          {/* 3b. Kiosks & Mobile QR */}
          <foreignObject x="688" y="108" width="265" height="70">
            <button
              type="button"
              onClick={() => setActiveNode('kiosk')}
              style={{
                width: '100%',
                height: '100%',
                background: activeNode === 'kiosk' ? '#eff6ff' : '#ffffff',
                border: `2px solid ${activeNode === 'kiosk' ? '#2563eb' : '#e2e8f0'}`,
                borderRadius: 14,
                padding: '10px 14px',
                textAlign: 'left',
                cursor: 'pointer',
                boxShadow: '0 6px 16px rgba(15,23,42,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{ width: 32, height: 32, borderRadius: 9, background: '#dbeafe', color: '#1d4ed8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Smartphone size={16} />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>{t.arch.kioskTitle}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{t.arch.kioskSub}</div>
              </div>
            </button>
          </foreignObject>

          {/* 3c. 3rd Party ERP / POS */}
          <foreignObject x="688" y="184" width="265" height="70">
            <button
              type="button"
              onClick={() => setActiveNode('erp')}
              style={{
                width: '100%',
                height: '100%',
                background: activeNode === 'erp' ? '#eef2ff' : '#ffffff',
                border: `2px solid ${activeNode === 'erp' ? '#4f46e5' : '#e2e8f0'}`,
                borderRadius: 14,
                padding: '10px 14px',
                textAlign: 'left',
                cursor: 'pointer',
                boxShadow: '0 6px 16px rgba(15,23,42,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{ width: 32, height: 32, borderRadius: 9, background: '#e0e7ff', color: '#4338ca', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Code2 size={16} />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>{t.arch.erpTitle}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{t.arch.erpSub}</div>
              </div>
            </button>
          </foreignObject>
        </svg>
      </div>

      {/* Interactive Node Explainer */}
      <motion.div
        key={`${mode}-${activeNode}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{
          marginTop: 18,
          padding: '14px 18px',
          borderRadius: 12,
          background: '#f1f5f9',
          border: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          fontSize: '0.9rem',
          color: '#334155',
        }}
      >
        <Cpu size={18} style={{ color: isCloud ? '#2563eb' : '#0d9488', flexShrink: 0 }} />
        <span>{nodeNotes[activeNode]}</span>
      </motion.div>
    </div>
  );
}
