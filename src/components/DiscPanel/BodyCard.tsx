interface BodyCardProps {
  title: string;
  description?: string;
  tags?: string[];
  url?: string;
}

export function BodyCard({ title, description, tags, url }: BodyCardProps) {
  const inner = (
    <>
      {url && (
        <span style={{
          position: 'absolute',
          top: 10,
          right: 12,
          fontSize: 14,
          color: 'var(--accent-blue)',
          opacity: 0.5,
          transition: 'opacity 150ms, transform 150ms',
        }}
          className="card-arrow"
        >
          ↗
        </span>
      )}

      <span style={{
        fontFamily: 'var(--font-main)',
        fontWeight: 700,
        fontSize: 14,
        color: 'var(--text-primary)',
        lineHeight: 1.3,
      }}>
        {title}
      </span>

      {description && (
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 400,
          fontSize: 13,
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          marginTop: 3,
        }}>
          {description}
        </span>
      )}

      {tags && tags.length > 0 && (
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 6 }}>
          {tags.map(tag => (
            <span key={tag} style={{
              padding: '2px 7px',
              borderRadius: 8,
              background: 'rgba(43,134,200,0.10)',
              border: '1px solid rgba(43,134,200,0.25)',
              fontFamily: 'var(--font-main)',
              fontWeight: 700,
              fontSize: 10,
              color: 'var(--accent-blue)',
            }}>
              {tag}
            </span>
          ))}
        </div>
      )}
    </>
  );

  const sharedStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    background: 'rgba(255,255,255,0.70)',
    border: '1px solid rgba(43,134,200,0.12)',
    borderRadius: 'var(--card-radius)',
    padding: '12px 16px',
    marginBottom: 10,
    transition: 'border-color 150ms, background 150ms, box-shadow 150ms',
    textDecoration: 'none',
    boxShadow: '0 1px 4px rgba(28,70,120,0.06)',
  };

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...sharedStyle, cursor: 'pointer' }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(43,134,200,0.40)';
          e.currentTarget.style.background = 'rgba(255,255,255,0.90)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(28,70,120,0.12)';
          const arrow = e.currentTarget.querySelector('.card-arrow') as HTMLElement | null;
          if (arrow) { arrow.style.opacity = '1'; arrow.style.transform = 'translate(2px,-2px)'; }
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(43,134,200,0.12)';
          e.currentTarget.style.background = 'rgba(255,255,255,0.70)';
          e.currentTarget.style.boxShadow = '0 1px 4px rgba(28,70,120,0.06)';
          const arrow = e.currentTarget.querySelector('.card-arrow') as HTMLElement | null;
          if (arrow) { arrow.style.opacity = '0.5'; arrow.style.transform = 'none'; }
        }}
      >
        {inner}
      </a>
    );
  }

  return <div style={sharedStyle}>{inner}</div>;
}
