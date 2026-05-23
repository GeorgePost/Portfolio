import { DISC_CONTENT } from '../../../data/channels';

const { contact } = DISC_CONTENT;

export function ContactContent() {
  return (
    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {contact.links.map(link => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '14px 18px',
            background: 'rgba(255,255,255,0.70)',
            border: '1px solid rgba(43,134,200,0.14)',
            borderRadius: 'var(--card-radius)',
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'border-color 150ms, background 150ms, box-shadow 150ms',
            boxShadow: '0 1px 4px rgba(28,70,120,0.06)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(43,134,200,0.40)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.92)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(28,70,120,0.12)';
            const arrow = e.currentTarget.querySelector('.link-arrow') as HTMLElement | null;
            if (arrow) arrow.style.transform = 'translate(2px,-2px)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(43,134,200,0.14)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.70)';
            e.currentTarget.style.boxShadow = '0 1px 4px rgba(28,70,120,0.06)';
            const arrow = e.currentTarget.querySelector('.link-arrow') as HTMLElement | null;
            if (arrow) arrow.style.transform = 'none';
          }}
        >
          <div style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'rgba(43,134,200,0.12)',
            border: '1px solid rgba(43,134,200,0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-main)',
            fontWeight: 700,
            fontSize: 13,
            color: 'var(--accent-blue)',
            flexShrink: 0,
          }}>
            {link.icon}
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{
              fontFamily: 'var(--font-main)',
              fontWeight: 700,
              fontSize: 14,
              color: 'var(--text-primary)',
            }}>
              {link.label}
            </span>
            <span style={{
              fontFamily: 'var(--font-main)',
              fontWeight: 400,
              fontSize: 12,
              color: 'var(--text-secondary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {link.url}
            </span>
          </div>

          <span
            className="link-arrow"
            style={{
              fontSize: 18,
              color: 'var(--accent-blue)',
              transition: 'transform 150ms',
              flexShrink: 0,
              opacity: 0.7,
            }}
          >
            ↗
          </span>
        </a>
      ))}

      {contact.infoRows.map(row => (
        <div key={row.label} style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          padding: '12px 18px',
          background: 'rgba(255,255,255,0.50)',
          border: '1px solid rgba(43,134,200,0.10)',
          borderRadius: 'var(--card-radius)',
        }}>
          <span style={{
            fontFamily: 'var(--font-main)',
            fontWeight: 700,
            fontSize: 10,
            color: 'var(--accent-blue)',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
          }}>
            {row.label}
          </span>
          <span style={{
            fontFamily: 'var(--font-main)',
            fontWeight: 400,
            fontSize: 13,
            color: 'var(--text-secondary)',
            lineHeight: 1.5,
          }}>
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}
