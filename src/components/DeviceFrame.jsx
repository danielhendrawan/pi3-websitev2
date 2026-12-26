import { Maximize2 } from 'lucide-react';

export function DeviceFrame({
  type = 'desktop',
  src,
  alt,
  url = 'pi3.panelo.co',
  badge,
  onZoom,
  className = '',
  style,
  imgStyle,
  priority = false,
}) {
  const handleClick = () => {
    if (onZoom) onZoom({ src, alt, url });
  };

  if (type === 'tv') {
    return (
      <div className={`frame-tv ${className}`} style={style}>
        <div
          className="frame-tv-screen zoomable-wrap"
          onClick={handleClick}
          role={onZoom ? 'button' : undefined}
          tabIndex={onZoom ? 0 : undefined}
          onKeyDown={(e) => e.key === 'Enter' && handleClick()}
        >
          {badge && (
            <div
              style={{
                position: 'absolute',
                top: 10,
                left: 10,
                zIndex: 3,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'rgba(15, 23, 42, 0.78)',
                color: '#fff',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.03em',
                backdropFilter: 'blur(6px)',
              }}
            >
              <span className="live-dot" />
              {badge}
            </div>
          )}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            className={onZoom ? 'zoomable-img' : ''}
            style={{ width: '100%', height: 'auto', display: 'block', ...imgStyle }}
          />
          {onZoom && (
            <span className="zoom-hint">
              <Maximize2 size={12} /> Zoom
            </span>
          )}
        </div>
      </div>
    );
  }

  if (type === 'phone') {
    return (
      <div className={`frame-phone ${className}`} style={style}>
        <div className="frame-phone-notch" />
        <div
          className="frame-phone-screen zoomable-wrap"
          onClick={handleClick}
          role={onZoom ? 'button' : undefined}
          tabIndex={onZoom ? 0 : undefined}
          onKeyDown={(e) => e.key === 'Enter' && handleClick()}
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            className={onZoom ? 'zoomable-img' : ''}
            style={{ width: '100%', height: 'auto', display: 'block', ...imgStyle }}
          />
          {onZoom && (
            <span className="zoom-hint">
              <Maximize2 size={12} />
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`frame-desktop ${className}`} style={style}>
      <div className="frame-desktop-bar">
        <div className="frame-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="frame-url">{url}</span>
        {badge ? (
          <span
            className="frame-desktop-badge"
            style={{
              fontSize: '0.64rem',
              fontWeight: 700,
              color: '#059669',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <span className="live-dot" style={{ width: 6, height: 6 }} />
            {badge}
          </span>
        ) : (
          <span style={{ width: 32 }} />
        )}
      </div>
      <div
        className="zoomable-wrap"
        onClick={handleClick}
        role={onZoom ? 'button' : undefined}
        tabIndex={onZoom ? 0 : undefined}
        onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      >
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          className={onZoom ? 'zoomable-img' : ''}
          style={{ width: '100%', height: 'auto', display: 'block', ...imgStyle }}
        />
        {onZoom && (
          <span className="zoom-hint">
            <Maximize2 size={12} /> Zoom
          </span>
        )}
      </div>
    </div>
  );
}
