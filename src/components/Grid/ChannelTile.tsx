import { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { IconCube } from '../IconCube/IconCube';
import type { ChannelId, ChannelSlot } from '../../data/channels';

interface ChannelTileProps {
  slot: Extract<ChannelSlot, { type: 'standard' }>;
  index: number;
  tileKey: string;
  onOpen: (id: ChannelId, tileKey: string) => void;
  bobDelay: number;
  entranceDelay: number;
}

export function ChannelTile({ slot, index, tileKey, onOpen, bobDelay, entranceDelay }: ChannelTileProps) {
  const controls = useAnimation();
  const bobDuration = 2.8 + ((index * 37) % 7) / 10;

  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { delay: entranceDelay / 1000, duration: 0.4, ease: 'easeOut' },
    }).then(() => {
      controls.start({
        y: [0, -3, 0],
        transition: {
          duration: bobDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: bobDelay / 1000,
        },
      });
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      layoutId={tileKey}
      initial={{ opacity: 0, y: 18 }}
      animate={controls}
      whileHover={{
        scale: 1.04,
        transition: { duration: 0.15, ease: [0.34, 1.56, 0.64, 1] },
      }}
      onClick={() => onOpen(slot.id, tileKey)}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 'var(--tile-radius)',
        background: 'linear-gradient(160deg, rgba(255,255,255,0.94) 0%, rgba(232,246,255,0.90) 100%)',
        border: '1.5px solid rgba(43,134,200,0.18)',
        boxShadow: '0 4px 18px rgba(28,70,120,0.10), 0 1px 4px rgba(28,70,120,0.06)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        padding: '10px 8px 8px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      onHoverStart={e => {
        const el = e.target as HTMLElement;
        el.style.border = '1.5px solid rgba(43,134,200,0.60)';
        el.style.boxShadow = '0 8px 28px rgba(28,70,120,0.18), 0 2px 8px rgba(28,70,120,0.10)';
      }}
      onHoverEnd={e => {
        const el = e.target as HTMLElement;
        el.style.border = '1.5px solid rgba(43,134,200,0.18)';
        el.style.boxShadow = '0 4px 18px rgba(28,70,120,0.10), 0 1px 4px rgba(28,70,120,0.06)';
      }}
    >
      {/* Specular highlight — top 45% */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '45%',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 100%)',
        borderRadius: '16px 16px 0 0',
        pointerEvents: 'none',
      }} />

      <IconCube
        color={slot.iconColor}
        emoji={slot.emoji}
        iconImage={slot.iconImage}
        size={68}
      />

      <span style={{
        fontFamily: 'var(--font-main)',
        fontWeight: 600,
        fontSize: 13,
        letterSpacing: '0.3px',
        color: 'var(--text-secondary)',
        textAlign: 'center',
        lineHeight: 1.3,
        maxWidth: '100%',
        userSelect: 'none',
      }}>
        {slot.label}
      </span>
    </motion.div>
  );
}
