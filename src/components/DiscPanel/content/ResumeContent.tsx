import { DISC_CONTENT } from '../../../data/channels';

const { resume } = DISC_CONTENT;

export function ResumeContent() {
  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      padding: '20px 24px',
    }}>
      <span style={{
        fontSize: 48,
        color: 'var(--accent-blue)',
        userSelect: 'none',
        filter: 'drop-shadow(0 4px 8px rgba(43,134,200,0.3))',
      }}>
        ⬇
      </span>

      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 700,
          fontSize: 22,
          color: 'var(--text-primary)',
        }}>
          Download Résumé
        </span>
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 400,
          fontSize: 13,
          color: 'var(--text-muted)',
        }}>
          {resume.subtitle}
        </span>
      </div>

      <a
        href={resume.pdfUrl}
        download
        style={{
          marginTop: 8,
          padding: '12px 32px',
          borderRadius: 40,
          background: 'rgba(43,134,200,0.12)',
          border: '1.5px solid rgba(43,134,200,0.40)',
          color: 'var(--accent-blue)',
          fontFamily: 'var(--font-main)',
          fontWeight: 700,
          fontSize: 14,
          textDecoration: 'none',
          cursor: 'pointer',
          transition: 'transform 150ms, box-shadow 150ms, background 150ms',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.04)';
          e.currentTarget.style.background = 'rgba(43,134,200,0.20)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(43,134,200,0.28)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.background = 'rgba(43,134,200,0.12)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        Download PDF
      </a>

      <span style={{
        fontFamily: 'var(--font-main)',
        fontWeight: 400,
        fontSize: 11,
        color: 'var(--text-muted)',
        marginTop: 4,
      }}>
        Place your PDF at <code style={{ color: 'var(--text-secondary)' }}>/public{resume.pdfUrl}</code>
      </span>
    </div>
  );
}
