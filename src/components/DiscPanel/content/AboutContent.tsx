import { DISC_CONTENT } from '../../../data/channels';

const { about } = DISC_CONTENT;

/**
 * AboutContent
 *
 * Body content for the "About Me" disc panel.
 * Renders a bio paragraph and three highlight rows.
 * Imports directly from channels.ts — no props needed.
 */
export function AboutContent() {
  return (
    <div style={{ padding: '20px 24px' }}>
      <p style={{
        fontFamily: 'var(--font-main)',
        fontWeight: 400,
        fontSize: 14,
        color: 'var(--text-secondary)',
        lineHeight: 1.65,
        marginBottom: 20,
      }}>
        {about.bio}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {about.highlights.map(h => (
          <div key={h.label} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
          }}>
            <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>{h.emoji}</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{
                fontFamily: 'var(--font-main)',
                fontWeight: 700,
                fontSize: 11,
                color: 'var(--accent-blue)',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
              }}>
                {h.label}
              </span>
              <span style={{
                fontFamily: 'var(--font-main)',
                fontWeight: 400,
                fontSize: 13,
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
              }}>
                {h.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
