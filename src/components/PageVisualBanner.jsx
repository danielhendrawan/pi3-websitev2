import { Reveal } from './Reveal';

export function PageVisualBanner({ src, alt, eyebrow, title, desc, reverse = false }) {
  return (
    <Reveal>
      <div
        className="card grid-2"
        style={{
          padding: 20,
          gap: 28,
          alignItems: 'center',
          marginBottom: 38,
          background: '#ffffff',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            order: reverse ? 2 : 1,
            borderRadius: 16,
            overflow: 'hidden',
            aspectRatio: '16 / 9',
            border: '1px solid var(--border)',
            background: '#f1f5f9',
          }}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <div style={{ order: reverse ? 1 : 2, padding: '4px 8px' }}>
          {eyebrow && (
            <span className="badge badge-teal" style={{ marginBottom: 10 }}>
              {eyebrow}
            </span>
          )}
          <h2 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', fontWeight: 800, marginBottom: 8, lineHeight: 1.2 }}>
            {title}
          </h2>
          <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{desc}</p>
        </div>
      </div>
    </Reveal>
  );
}
