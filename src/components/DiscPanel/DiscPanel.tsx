import { motion, AnimatePresence } from 'framer-motion';
import type { ChannelId } from '../../data/channels';
import { CHANNEL_SLOTS, DISC_CONTENT } from '../../data/channels';
import { Backdrop } from './Backdrop';
import { PanelHeader } from './PanelHeader';
import { PanelFooter } from './PanelFooter';
import { AboutContent }      from './content/AboutContent';
import { ProjectsContent }   from './content/ProjectsContent';
import { ExperienceContent } from './content/ExperienceContent';
import { SkillsContent }     from './content/SkillsContent';
import { EducationContent }  from './content/EducationContent';
import { ContactContent }    from './content/ContactContent';
import { ResumeContent }     from './content/ResumeContent';

interface DiscPanelProps {
  /** The channel whose content to display */
  channelId: ChannelId;
  /** Layout key matching the source tile's layoutId — drives the FLIP animation */
  tileKey: string;
  onClose: () => void;
}

/**
 * DiscPanel
 *
 * Full disc-eject-to-panel animation using Framer Motion's `layoutId` FLIP.
 *
 * Three-phase animation (driven by a single Framer Motion transition):
 *   Phase 1 — pop:    tile scales up momentarily (handled by ChannelTile whileTap)
 *   Phase 2 — disc:   panel starts as a 50%-borderRadius circle (disc shape),
 *                     rotates 720° as Framer Motion interpolates from tile position
 *   Phase 3 — expand: borderRadius morphs from 50% to 16px, reaching final panel size
 *
 * The `layoutId` connecting tile → panel is the tileKey ("tile-{index}").
 * Framer Motion interpolates position and size automatically via FLIP.
 *
 * Close animation reverses the expand: panel collapses back toward tile position,
 * borderRadius returns to 50%, opacity fades.
 *
 * @param channelId — determines which content component to render
 * @param tileKey   — must match the clicked tile's layoutId for FLIP to work
 * @param onClose   — called by Back button, Backdrop click, or Escape key (in App.tsx)
 */
export function DiscPanel({ channelId, tileKey, onClose }: DiscPanelProps) {
  // Find the matching slot for header icon/color — first standard slot wins
  const slot = CHANNEL_SLOTS.find(s => s.id === channelId && s.type === 'standard');
  const iconColor = slot?.iconColor ?? '#1a2a4a';
  const emoji     = slot?.emoji     ?? '📄';
  const iconImage = slot?.iconImage;

  const content = DISC_CONTENT[channelId] as {
    title: string;
    subtitle?: string;
    footerAction?: { label: string; url: string } | null;
    [key: string]: unknown;
  };

  const footerAction = (content as { footerAction?: { label: string; url: string } | null }).footerAction ?? undefined;

  return (
    <>
      {/* Frosted backdrop — click to close */}
      <Backdrop onClose={onClose} />

      {/* Panel — centered via fixed+grid wrapper so layoutId can animate from tile */}
      <div style={{
        position: 'fixed',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        zIndex: 200,
        pointerEvents: 'none',
      }}>
        <motion.div
          layoutId={tileKey}
          // Start as a disc (circular) — Framer Motion FLIP takes it from the tile
          initial={{ borderRadius: '50%', opacity: 0, rotate: 0 }}
          animate={{ borderRadius: '16px', opacity: 1, rotate: 720 }}
          exit={{   borderRadius: '50%', opacity: 0, rotate: 0   }}
          transition={{
            // Layout (position + size) uses the expand easing
            layout:       { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
            // borderRadius morphs at the same pace as layout
            borderRadius: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
            // Disc spin happens during the first third of the animation
            rotate:       { duration: 0.32, ease: 'easeInOut' },
            // Fade in slightly delayed so it appears as the disc expands
            opacity:      { duration: 0.25, delay: 0.05 },
          }}
          style={{
            width: 'min(720px, 90vw)',
            height: 'min(520px, 82vh)',
            background: 'linear-gradient(145deg, #ffffff 0%, #f0f8ff 100%)',
            border: '1.5px solid rgba(43,134,200,0.25)',
            boxShadow: '0 24px 80px rgba(28,70,120,0.22), 0 4px 20px rgba(28,70,120,0.10)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            pointerEvents: 'auto',
          }}
        >
          <PanelHeader
            iconColor={iconColor}
            emoji={emoji}
            iconImage={iconImage}
            title={content.title as string}
            subtitle={(content.subtitle as string | undefined) ?? ''}
          />

          {/* Scrollable content body */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            display: channelId === 'resume' ? 'flex' : 'block',
            flexDirection: 'column',
          }}>
            <PanelBody channelId={channelId} />
          </div>

          <PanelFooter onClose={onClose} action={footerAction ?? undefined} />
        </motion.div>
      </div>
    </>
  );
}

/** Routes to the correct content component based on channelId */
function PanelBody({ channelId }: { channelId: ChannelId }) {
  switch (channelId) {
    case 'about':      return <AboutContent />;
    case 'projects':   return <ProjectsContent />;
    case 'experience': return <ExperienceContent />;
    case 'skills':     return <SkillsContent />;
    case 'education':  return <EducationContent />;
    case 'contact':    return <ContactContent />;
    case 'resume':     return <ResumeContent />;
  }
}

/** Re-exported so App.tsx can wrap it in AnimatePresence without importing the whole panel */
export { AnimatePresence };
