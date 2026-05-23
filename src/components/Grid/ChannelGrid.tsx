import { CHANNEL_SLOTS } from '../../data/channels';
import type { ChannelId, ChannelSlot } from '../../data/channels';
import { ChannelTile } from './ChannelTile';
import { FeaturedTile } from './FeaturedTile';
import { PlaceholderTile } from './PlaceholderTile';

interface ChannelGridProps {
  onOpen: (id: ChannelId, tileKey: string) => void;
}

/**
 * ChannelGrid
 *
 * Fills the full viewport between TopBar (44px) and BottomBar (88px).
 * Uses 1fr columns and rows so tiles scale with the viewport.
 * Padding gives tiles buffer so hover scale doesn't clip into the bars.
 */
export function ChannelGrid({ onOpen }: ChannelGridProps) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 44,
        bottom: 88,
        left: 0,
        right: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gridTemplateRows: 'repeat(3, 1fr)',
        gap: 'var(--grid-gap)',
        padding: '8px 16px',
        zIndex: 10,
      }}
    >
      {CHANNEL_SLOTS.map((slot: ChannelSlot, index) => {
        const tileKey = `tile-${index}`;
        const entranceDelay = index * 50;
        const bobDelay = index * 220;

        if (slot.type === 'standard') {
          return (
            <ChannelTile
              key={tileKey}
              slot={slot}
              index={index}
              tileKey={tileKey}
              onOpen={onOpen}
              bobDelay={bobDelay}
              entranceDelay={entranceDelay}
            />
          );
        }

        if (slot.type === 'featured-project' || slot.type === 'featured-experience') {
          return (
            <FeaturedTile
              key={tileKey}
              slot={slot}
              tileKey={tileKey}
              onOpen={onOpen}
              entranceDelay={entranceDelay}
            />
          );
        }

        return (
          <PlaceholderTile
            key={tileKey}
            slot={slot}
            index={index}
            entranceDelay={entranceDelay}
          />
        );
      })}
    </div>
  );
}
