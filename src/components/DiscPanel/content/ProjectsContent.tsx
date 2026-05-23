import { DISC_CONTENT } from '../../../data/channels';
import { BodyCard } from '../BodyCard';

const { projects } = DISC_CONTENT;

/**
 * ProjectsContent
 *
 * Body content for the "Projects" disc panel.
 * Renders each project as a BodyCard with title, description, tags, and GitHub link.
 * Imports directly from channels.ts — no props needed.
 */
export function ProjectsContent() {
  return (
    <div style={{ padding: '20px 24px' }}>
      {projects.items.map(item => (
        <BodyCard
          key={item.title}
          title={item.title}
          description={item.description}
          tags={item.tags}
          url={item.url}
        />
      ))}
    </div>
  );
}
