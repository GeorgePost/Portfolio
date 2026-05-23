interface PanelFooterProps {
  onClose: () => void;
  action?: { label: string; url: string };
}

export function PanelFooter({ onClose, action }: PanelFooterProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 24px',
      borderTop: '1px solid rgba(43,134,200,0.12)',
      background: 'rgba(240,248,255,0.60)',
      minHeight: 52,
      flexShrink: 0,
    }}>
      <button
        onClick={onClose}
        style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 600,
          fontSize: 13,
          color: 'var(--text-secondary)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          transition: 'color 150ms',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
      >
        ← Back
      </button>

      {action && (
        <a
          href={action.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-main)',
            fontWeight: 600,
            fontSize: 13,
            color: 'var(--accent-blue)',
            textDecoration: 'none',
            opacity: 0.8,
            transition: 'opacity 150ms',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '0.8')}
        >
          {action.label}
        </a>
      )}
    </div>
  );
}
