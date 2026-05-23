import { motion } from 'framer-motion';
import type { ChannelId, ChannelSlot } from '../../data/channels';
import { FEATURED } from '../../data/channels';

type FeaturedSlot = Extract<ChannelSlot, { type: 'featured-project' | 'featured-experience' }>;

interface FeaturedTileProps {
  slot: FeaturedSlot;
  tileKey: string;
  onOpen: (id: ChannelId, tileKey: string) => void;
  entranceDelay: number;
}

export function FeaturedTile({ slot, tileKey, onOpen, entranceDelay }: FeaturedTileProps) {
  const isProject = slot.type === 'featured-project';
  const data = isProject ? FEATURED.project : FEATURED.experience;

  const accent    = isProject ? '#2b86c8'             : '#e07c40';
  const accentRgb = isProject ? '43,134,200'          : '224,124,64';
  const glowAnim  = isProject ? 'glow-pulse-blue 2.5s ease-in-out infinite'
                               : 'glow-pulse-amber 2.5s ease-in-out infinite';
  const bgGradient = isProject
    ? 'linear-gradient(145deg, rgba(220,240,255,0.96) 0%, rgba(200,228,248,0.92) 100%)'
    : 'linear-gradient(145deg, rgba(255,238,220,0.96) 0%, rgba(248,224,200,0.92) 100%)';

  return (
    <motion.div
      layoutId={tileKey}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: entranceDelay / 1000, duration: 0.4, ease: 'easeOut' }}
      whileHover={{
        scale: 1.04,
        transition: { duration: 0.15, ease: [0.34, 1.56, 0.64, 1] },
      }}
      onClick={() => onOpen(slot.id, tileKey)}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 'var(--tile-radius)',
        background: bgGradient,
        border: `1.5px solid rgba(${accentRgb},0.45)`,
        animation: glowAnim,
        display: 'flex',
        flexDirection: 'column',
        padding: 10,
        gap: 4,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      {/* Specular sheen */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '40%',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.5) 0%, transparent 100%)',
        borderRadius: '16px 16px 0 0',
        pointerEvents: 'none',
      }} />

      {/* FEATURED badge */}
      <span style={{
        alignSelf: 'flex-start',
        padding: '3px 8px',
        borderRadius: 20,
        background: `rgba(${accentRgb},0.12)`,
        border: `1px solid rgba(${accentRgb},0.35)`,
        fontFamily: 'var(--font-main)',
        fontWeight: 700,
        fontSize: 9,
        color: accent,
        letterSpacing: 1,
        userSelect: 'none',
      }}>
        FEATURED
      </span>

      {/* Title */}
      <span style={{
        fontFamily: 'var(--font-main)',
        fontWeight: 700,
        fontSize: 14,
        color: 'var(--text-primary)',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        userSelect: 'none',
      }}>
        {data.title}
      </span>

      {/* Descriptor */}
      <span style={{
        fontFamily: 'var(--font-main)',
        fontWeight: 400,
        fontSize: 12,
        color: 'var(--text-secondary)',
        lineHeight: 1.4,
        userSelect: 'none',
      }}>
        {data.descriptor}
      </span>

      {/* Tag pills */}
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 'auto' }}>
        {data.tags.map(tag => (
          <span key={tag} style={{
            padding: '2px 6px',
            borderRadius: 8,
            background: `rgba(${accentRgb},0.10)`,
            border: `1px solid rgba(${accentRgb},0.28)`,
            fontFamily: 'var(--font-main)',
            fontWeight: 700,
            fontSize: 9,
            color: accent,
            userSelect: 'none',
          }}>
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
