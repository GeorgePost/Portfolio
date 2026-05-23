import { DISC_CONTENT } from '../../../data/channels';

const { skills } = DISC_CONTENT;

/**
 * SkillsContent
 *
 * Body content for the "Tech Skills" disc panel.
 * Renders tag-cloud groups under uppercase section headings.
 * Imports directly from channels.ts — no props needed.
 */
export function SkillsContent() {
  return (
    <div style={{ padding: '20px 24px' }}>
      {skills.groups.map(group => (
        <div key={group.heading} style={{ marginBottom: 18 }}>
          <span style={{
            display: 'block',
            fontFamily: 'var(--font-main)',
            fontWeight: 700,
            fontSize: 10,
            color: 'var(--accent-blue)',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}>
            {group.heading}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {group.tags.map(tag => (
              <span key={tag} style={{
                padding: '4px 10px',
                borderRadius: 8,
                background: 'rgba(43,134,200,0.10)',
                border: '1px solid rgba(43,134,200,0.25)',
                fontFamily: 'var(--font-main)',
                fontWeight: 700,
                fontSize: 11,
                color: 'var(--accent-blue)',
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
