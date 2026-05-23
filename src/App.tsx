import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { ChannelId } from './data/channels';
import { Starfield }   from './components/Background/Starfield';
import { TopBar }      from './components/Layout/TopBar';
import { BottomBar }   from './components/Layout/BottomBar';
import { ChannelGrid } from './components/Grid/ChannelGrid';
import { DiscPanel }   from './components/DiscPanel/DiscPanel';

interface PanelState {
  channelId: ChannelId;
  /** Layout key of the tile that was clicked — must match the tile's layoutId */
  tileKey: string;
}

/**
 * App
 *
 * Root layout and panel state owner. Pure composition — no visual styles.
 *
 * Render order (z-index stack):
 *   0    Starfield        (fixed, background)
 *   10   ChannelGrid      (fixed, between bars)
 *   50   TopBar / BottomBar
 *   100  Backdrop         (when panel open)
 *   200  DiscPanel        (when panel open)
 *
 * State:
 *   openPanel — null when grid is shown, { channelId, tileKey } when a panel is open.
 *               channelId drives content; tileKey drives the FLIP animation.
 */
export default function App() {
  const [openPanel, setOpenPanel] = useState<PanelState | null>(null);

  // Close panel on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPanel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleOpen = (channelId: ChannelId, tileKey: string) => {
    setOpenPanel({ channelId, tileKey });
  };

  const handleClose = () => setOpenPanel(null);

  return (
    <>
      <Starfield />
      <TopBar />
      <ChannelGrid onOpen={handleOpen} />
      <BottomBar onOpen={handleOpen} />

      {/* AnimatePresence enables the exit animation when the panel unmounts */}
      <AnimatePresence>
        {openPanel && (
          <DiscPanel
            key={openPanel.tileKey}
            channelId={openPanel.channelId}
            tileKey={openPanel.tileKey}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </>
  );
}
