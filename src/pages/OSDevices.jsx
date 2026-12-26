import { Link } from 'react-router-dom';
import { Check, Minus, WifiOff, Mic, Eye, ArrowRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { DeviceFrame } from '../components/DeviceFrame';
import { PLAYER_PLATFORMS } from '../data/showcaseData';

export default function OSDevices({ onZoom }) {
  const { t } = useLang();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow teal">{t.players.eyebrow}</span>
          <h1>{t.players.title}</h1>
          <p>{t.players.subtitle}</p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 28, marginBottom: 48, alignItems: 'center' }}>
            <DeviceFrame
              type="tv"
              src="/showcase/10_player_pairing_pin.webp"
              alt="Pi3 6-Digit PIN Player Pairing"
              badge="PIN PAIRING"
              onZoom={onZoom}
            />
            <DeviceFrame
              type="tv"
              src="/showcase/60_player_live_healthcare.webp"
              alt="Pi3 Live Healthcare Player Output"
              badge="LIVE OUTPUT"
              onZoom={onZoom}
            />
          </div>

          <Reveal>
            <div className="card" style={{ overflowX: 'auto', padding: 0 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 780, fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                    <th style={{ padding: '14px 18px', fontWeight: 700 }}>Platform</th>
                    <th style={{ padding: '14px 16px', fontWeight: 700 }}>Runtime</th>
                    <th style={{ padding: '14px 14px', fontWeight: 700, textAlign: 'center' }}><WifiOff size={14} style={{ verticalAlign: 'middle' }} /> Offline</th>
                    <th style={{ padding: '14px 14px', fontWeight: 700 }}>Add-Ons</th>
                    <th style={{ padding: '14px 14px', fontWeight: 700, textAlign: 'center' }}><Mic size={14} style={{ verticalAlign: 'middle' }} /> Voice TTS</th>
                    <th style={{ padding: '14px 14px', fontWeight: 700, textAlign: 'center' }}><Eye size={14} style={{ verticalAlign: 'middle' }} /> FA v2</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700 }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {PLAYER_PLATFORMS.map((pl) => (
                    <tr key={pl.name} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{pl.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{pl.note}</div>
                      </td>
                      <td style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        {pl.runtime}
                      </td>
                      <td style={{ padding: '14px 14px', textAlign: 'center' }}>
                        {pl.offline ? <Check size={17} color="#059669" /> : <Minus size={16} color="#94a3b8" />}
                      </td>
                      <td style={{ padding: '14px 14px', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.84rem' }}>
                        {pl.addons}
                      </td>
                      <td style={{ padding: '14px 14px', textAlign: 'center' }}>
                        {pl.voice ? <Check size={17} color="#059669" /> : <Minus size={16} color="#94a3b8" />}
                      </td>
                      <td style={{ padding: '14px 14px', textAlign: 'center' }}>
                        {pl.faV2 ? <Check size={17} color="#059669" /> : <Minus size={16} color="#94a3b8" />}
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <span className={`badge ${pl.status === 'Production' ? 'badge-green' : pl.status === 'Supported' ? 'badge-blue' : 'badge-slate'}`}>
                          {pl.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Ask About Hardware Compatibility <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
