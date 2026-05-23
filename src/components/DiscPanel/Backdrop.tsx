import { motion } from 'framer-motion';

interface BackdropProps {
  onClose: () => void;
}

/**
 * Backdrop
 *
 * Full-viewport frosted overlay rendered behind the DiscPanel.
 * Click anywhere on the backdrop to close the panel.
 * Fade in/out is handled by the parent AnimatePresence in App.tsx.
 */
export function Backdrop({ onClose }: BackdropProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(40,80,120,0.28)',
        backdropFilter: 'blur(8px)',
        zIndex: 100,
      }}
    />
  );
}
