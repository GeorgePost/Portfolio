import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconCube } from '../IconCube/IconCube';
import type { ChannelSlot } from '../../data/channels';

interface PlaceholderTileProps {
  slot: Extract<ChannelSlot, { type: 'placeholder' }>;
  index: number;
  entranceDelay: number;
}

export function PlaceholderTile({ slot, entranceDelay }: PlaceholderTileProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = () => {
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 0.55, y: 0 }}
      transition={{ delay: entranceDelay / 1000, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}
      onClick={handleClick}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 'var(--tile-radius)',
        background: 'linear-gradient(160deg, rgba(255,255,255,0.70) 0%, rgba(220,238,252,0.60) 100%)',
        border: '1.5px solid rgba(43,134,200,0.12)',
        boxShadow: '0 2px 10px rgba(28,70,120,0.06)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        padding: '10px 8px 8px',
        position: 'relative',
        overflow: 'visible',
        cursor: 'pointer',
      }}
    >
      <IconCube color="#8aaac8" emoji={slot.emoji} size={68} />

      <span style={{
        fontFamily: 'var(--font-main)',
        fontWeight: 600,
        fontSize: 11,
        letterSpacing: '0.3px',
        color: 'var(--text-muted)',
        textAlign: 'center',
        userSelect: 'none',
      }}>
        {slot.label}
      </span>

      {/* Coming Soon tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 8px)',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(255,255,255,0.96)',
              border: '1px solid rgba(43,134,200,0.2)',
              borderRadius: 8,
              padding: '5px 10px',
              fontFamily: 'var(--font-main)',
              fontWeight: 600,
              fontSize: 11,
              color: 'var(--text-secondary)',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              boxShadow: '0 4px 12px rgba(28,70,120,0.12)',
              zIndex: 10,
            }}
          >
            Coming Soon
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
