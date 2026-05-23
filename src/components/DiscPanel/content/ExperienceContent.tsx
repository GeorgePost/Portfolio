import { DISC_CONTENT } from '../../../data/channels';
import { BodyCard } from '../BodyCard';

const { experience } = DISC_CONTENT;

/**
 * ExperienceContent
 *
 * Body content for the "Work Experience" disc panel.
 * Renders each experience entry as a BodyCard with title, description, and tags.
 * Imports directly from channels.ts — no props needed.
 */
export function ExperienceContent() {
  return (
    <div style={{ padding: '20px 24px' }}>
      {experience.items.map(item => (
        <BodyCard
          key={item.title}
          title={item.title}
          description={item.description}
          tags={item.tags}
        />
      ))}
    </div>
  );
}
