import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus, HelpCircle, X, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Reveal } from '../components/Reveal';
import { PageVisualBanner } from '../components/PageVisualBanner';
import {
  COVERAGE_SUMMARY,
  COMPETITORS,
  COMPARE_GROUPS,
  PI3_ADVANTAGES,
  TRANSPARENT_ROADMAP,
} from '../data/compareData';

const COPY = {
  en: {
    eyebrow: 'Competitive Comparison • Dec 25, 2026 Snapshot',
    title: 'How Pi3 Compares to Yodeck, Xibo, OptiSigns & Peers',
    subtitle:
      'An honest, evidence-based look across 77 documented capabilities from public competitor documentation — showing where Pi3 leads natively and where we are continuing to invest.',
    summaryTitle: 'Direct Documented Capability Coverage (Out of 77 Capabilities)',
    summaryNote:
      'Coverage counts reflect public documentation availability — not a paid ranking or third-party benchmark. D = Direct documented capability, I = Limited / via integration, U = Unverified, N = Explicitly unavailable.',
    advTitle: 'Why Teams Choose Pi3 Over Single-Purpose Signage Tools',
    matrixTitle: 'Side-by-Side Feature Matrix',
    allGroups: 'All Categories',
    capabilityCol: 'Capability',
    legendD: 'Direct',
    legendI: 'Limited / Integration',
    legendU: 'Unverified',
    legendN: 'Unavailable',
    roadmapTitle: 'Transparent Roadmap: Where Peers Currently Lead',
    roadmapSub:
      'Enterprise trust starts with honesty. Here are the areas we are actively expanding based on the same Dec 2026 competitive audit:',
    ctaTitle: 'Want a Tailored Comparison for Your Tender or RFP?',
    ctaBtn: 'Request Custom Comparison / Demo',
  },
  id: {
    eyebrow: 'Perbandingan Kompetitif • Snapshot 25 Des 2026',
    title: 'Bagaimana Pi3 Dibandingkan Yodeck, Xibo, OptiSigns & Lainnya',
    subtitle:
      'Ringkasan objektif berbasis bukti dari 77 kapabilitas yang terdokumentasi di situs resmi kompetitor — menampilkan keunggulan native Pi3 secara transparan sekaligus area pengembangan kami.',
    summaryTitle: 'Cakupan Kapabilitas Langsung Terdokumentasi (dari 77 Kapabilitas)',
    summaryNote:
      'Angka cakupan mencerminkan ketersediaan dokumentasi publik — bukan peringkat berbayar. D = Langsung/Native, I = Terbatas / via integrasi, U = Belum terverifikasi, N = Tidak tersedia.',
    advTitle: 'Alasan Tim Memilih Pi3 Dibanding Tools Signage Biasa',
    matrixTitle: 'Matriks Fitur Berdampingan',
    allGroups: 'Semua Kategori',
    capabilityCol: 'Kapabilitas',
    legendD: 'Langsung (Direct)',
    legendI: 'Terbatas / Integrasi',
    legendU: 'Belum Terverifikasi',
    legendN: 'Tidak Tersedia',
    roadmapTitle: 'Roadmap Transparan: Area yang Terus Kami Tingkatkan',
    roadmapSub:
      'Kepercayaan enterprise dimulai dari kejujuran. Berikut area yang saat ini sedang kami perluas berdasarkan audit kompetitif Desember 2026:',
    ctaTitle: 'Butuh Dokumen Perbandingan untuk Kebutuhan Tender / RFP?',
    ctaBtn: 'Minta Perbandingan & Demo Kustom',
  },
  zh: {
    eyebrow: '竞品对比 • 2026年12月25日快照',
    title: 'Pi3 与 Yodeck、Xibo、OptiSigns 等平台对比',
    subtitle:
      '基于各平台公开官方文档的 77 项能力客观对比——清晰呈现 Pi3 的原生优势以及我们正在持续完善的领域。',
    summaryTitle: '公开文档直接支持能力覆盖统计（共 77 项）',
    summaryNote:
      '统计基于公开文档可见性，并非商业排名。D = 原生直接支持，I = 受限或需集成，U = 未验证，N = 明确不支持。',
    advTitle: '为何团队选择 Pi3 而非单一标牌工具',
    matrixTitle: '详细功能对比矩阵',
    allGroups: '全部类别',
    capabilityCol: '功能项',
    legendD: '原生支持',
    legendI: '受限/集成',
    legendU: '未验证',
    legendN: '不支持',
    roadmapTitle: '透明路线图：我们正在持续补齐的方向',
    roadmapSub: '真正的信任源于坦诚。基于 2026 年 12 月审计，以下能力正在积极推进：',
    ctaTitle: '需要用于招投标或选型评估的定制对比？',
    ctaBtn: '获取定制对比 / 预约演示',
  },
};

function StatusCell({ code }) {
  if (code === 'D') {
    return (
      <span title="Direct" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 8, background: '#dcfce7', color: '#15803d', fontWeight: 700 }}>
        <Check size={15} />
      </span>
    );
  }
  if (code === 'I') {
    return (
      <span title="Limited / Integration" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 8, background: '#fef3c7', color: '#b45309' }}>
        <Minus size={15} />
      </span>
    );
  }
  if (code === 'N') {
    return (
      <span title="Unavailable" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 8, background: '#ffe4e6', color: '#be123c' }}>
        <X size={14} />
      </span>
    );
  }
  return (
    <span title="Unverified" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 8, background: '#f1f5f9', color: '#94a3b8' }}>
      <HelpCircle size={13} />
    </span>
  );
}

export default function Compare() {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;
  const [groupFilter, setGroupFilter] = useState('all');

  const visibleGroups =
    groupFilter === 'all' ? COMPARE_GROUPS : COMPARE_GROUPS.filter((g) => g.id === groupFilter);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.subtitle}</p>
        </div>
      </section>

      {/* 1. Coverage Bar Chart */}
      <section className="section section-white">
        <div className="container">
          <PageVisualBanner
            src="/lifestyle/page_compare_boardroom.webp"
            alt="Executive decision room comparing digital signage platforms"
            eyebrow={lang === 'id' ? 'Pilihan Cerdas Tanpa Kompromi' : lang === 'zh' ? '明智选型，告别堆砌' : 'Smarter Choice, Fewer Vendors'}
            title={lang === 'id' ? 'Bandingkan Berdasarkan Kebutuhan Nyata Tim Anda' : lang === 'zh' ? '基于团队真实需求客观对比' : 'Compare Based on Real Everyday Workflows'}
            desc={lang === 'id' ? 'Bukan sekadar daftar fitur teknis — lihat bagaimana satu platform Pi3 menggantikan layar signage, antrian, room booking, menu, dan wayfinding sekaligus.' : lang === 'zh' ? '不只看参数表——看看 Pi3 如何用一个平台替代标牌、叫号、会议室、菜单与导览。' : 'Look beyond generic signage players — see how one easy Pi3 platform replaces separate tools for signage, room booking, menus, queues, and wayfinding.'}
          />
          <Reveal className="section-head" style={{ marginBottom: 34 }}>
            <h2>{c.summaryTitle}</h2>
          </Reveal>

          <div className="card" style={{ padding: 'clamp(16px, 3vw, 34px)', maxWidth: 920, margin: '0 auto', overflow: 'hidden' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {COVERAGE_SUMMARY.map((item) => {
                const pctD = (item.direct / 77) * 100;
                const pctI = (item.limited / 77) * 100;
                return (
                  <div key={item.name} className="compare-bar-row">
                    <span style={{ fontWeight: item.highlight ? 800 : 600, fontSize: '0.92rem', color: item.highlight ? '#1d4ed8' : 'var(--text-primary)' }}>
                      {item.name}
                    </span>
                    <div style={{ height: 22, background: '#f1f5f9', borderRadius: 999, overflow: 'hidden', display: 'flex' }}>
                      <div style={{ width: `${pctD}%`, background: item.highlight ? 'var(--grad-brand)' : '#64748b', transition: 'width 0.5s ease' }} title={`Direct: ${item.direct}`} />
                      <div style={{ width: `${pctI}%`, background: item.highlight ? '#93c5fd' : '#cbd5e1' }} title={`Limited: ${item.limited}`} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 700, textAlign: 'right', color: item.highlight ? '#1d4ed8' : 'var(--text-secondary)' }}>
                      {item.direct}/77 D
                    </span>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{c.summaryNote}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Competitive Advantages */}
      <section className="section section-subtle">
        <div className="container">
          <Reveal className="section-head" style={{ marginBottom: 38 }}>
            <h2>{c.advTitle}</h2>
          </Reveal>
          <div className="grid-2" style={{ gap: 22 }}>
            {PI3_ADVANTAGES.map((adv, i) => (
              <Reveal key={adv.title.en} delay={i * 0.05}>
                <div className="card" style={{ padding: 26, height: '100%', borderTop: `3px solid ${adv.color}` }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 8 }}>{adv.title[lang] || adv.title.en}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', lineHeight: 1.62 }}>{adv.desc[lang] || adv.desc.en}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Side-by-Side Matrix */}
      <section className="section section-white">
        <div className="container">
          <Reveal className="section-head" style={{ marginBottom: 24 }}>
            <h2>{c.matrixTitle}</h2>
          </Reveal>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 22 }}>
            <button type="button" onClick={() => setGroupFilter('all')} className={`btn btn-sm ${groupFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}>
              {c.allGroups}
            </button>
            {COMPARE_GROUPS.map((g) => (
              <button key={g.id} type="button" onClick={() => setGroupFilter(g.id)} className={`btn btn-sm ${groupFilter === g.id ? 'btn-primary' : 'btn-secondary'}`}>
                {g.label[lang] || g.label.en}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 20, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><StatusCell code="D" /> {c.legendD}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><StatusCell code="I" /> {c.legendI}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><StatusCell code="U" /> {c.legendU}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><StatusCell code="N" /> {c.legendN}</span>
          </div>

          <div className="card" style={{ overflowX: 'auto', padding: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 820, fontSize: '0.86rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '14px 18px', textAlign: 'left', fontWeight: 700, minWidth: 260 }}>{c.capabilityCol}</th>
                  {COMPETITORS.map((name, i) => (
                    <th key={name} style={{ padding: '14px 10px', textAlign: 'center', fontWeight: 800, color: i === 0 ? '#1d4ed8' : 'var(--text-secondary)', background: i === 0 ? '#eff6ff' : 'transparent' }}>
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleGroups.map((grp) => (
                  <>
                    <tr key={`h-${grp.id}`} style={{ background: '#f1f5f9', borderBottom: '1px solid var(--border)' }}>
                      <td colSpan={8} style={{ padding: '10px 18px', fontWeight: 800, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#334155' }}>
                        {grp.label[lang] || grp.label.en}
                      </td>
                    </tr>
                    {grp.rows.map((row) => (
                      <tr key={row.cap} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '12px 18px', color: 'var(--text-primary)', fontWeight: 500 }}>{row.cap}</td>
                        {row.vals.map((val, vi) => (
                          <td key={vi} style={{ padding: '10px', textAlign: 'center', background: vi === 0 ? '#f8fbff' : 'transparent' }}>
                            <StatusCell code={val} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Honest Roadmap */}
      <section className="section section-tinted">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="card" style={{ padding: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <ShieldCheck size={22} color="#2563eb" />
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{c.roadmapTitle}</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: 18, lineHeight: 1.6 }}>{c.roadmapSub}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
              {(TRANSPARENT_ROADMAP[lang] || TRANSPARENT_ROADMAP.en).map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '0.92rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  <span className="badge badge-blue">Planned</span> {item}
                </li>
              ))}
            </ul>
            <div style={{ textAlign: 'center', paddingTop: 18, borderTop: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 12 }}>{c.ctaTitle}</h3>
              <Link to="/contact" className="btn btn-primary btn-lg">
                {c.ctaBtn} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
