import { DISC_CONTENT } from '../../../data/channels';

const { education } = DISC_CONTENT;

/**
 * EducationContent
 *
 * Body content for the "Education" disc panel.
 * Renders a large GPA stat and focus area tags.
 * Imports directly from channels.ts — no props needed.
 */
export function EducationContent() {
  return (
    <div style={{ padding: '20px 24px' }}>
      {/* GPA hero stat */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '24px 0 28px',
        gap: 4,
      }}>
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 700,
          fontSize: 11,
          color: 'var(--text-secondary)',
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
        }}>
          GPA
        </span>
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 800,
          fontSize: 48,
          color: 'var(--accent-green)',
          textShadow: '0 2px 8px rgba(58,170,133,0.25)',
          lineHeight: 1,
        }}>
          {education.gpa}
        </span>
      </div>

      {/* Focus areas */}
      <span style={{
        display: 'block',
        fontFamily: 'var(--font-main)',
        fontWeight: 700,
        fontSize: 10,
        color: 'var(--accent-blue)',
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
        marginBottom: 10,
      }}>
        Focus Areas
      </span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {education.focusAreas.map(area => (
          <span key={area} style={{
            padding: '4px 10px',
            borderRadius: 8,
            background: 'rgba(43,134,200,0.10)',
            border: '1px solid rgba(43,134,200,0.25)',
            fontFamily: 'var(--font-main)',
            fontWeight: 700,
            fontSize: 11,
            color: 'var(--accent-blue)',
          }}>
            {area}
          </span>
        ))}
      </div>
    </div>
  );
}
