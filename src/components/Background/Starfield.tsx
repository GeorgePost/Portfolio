/**
 * Starfield (now SoftBackground)
 *
 * Light sky gradient with floating soft orbs.
 * Orbs are large, low-opacity circles that drift slowly.
 * Renders as fixed, pointer-events-none, z-index 0.
 */

interface Orb {
  x: number;
  y: number;
  size: number;
  opacity: number;
  animation: string;
  duration: number;
  delay: number;
  color: string;
}

const ORBS: Orb[] = [
  { x: 8,  y: 12, size: 340, opacity: 0.18, animation: 'orb-drift-1', duration: 22, delay: 0,   color: '#ffffff' },
  { x: 75, y: 8,  size: 280, opacity: 0.14, animation: 'orb-drift-2', duration: 28, delay: 4,   color: '#c8e3f5' },
  { x: 50, y: 55, size: 420, opacity: 0.12, animation: 'orb-drift-3', duration: 34, delay: 8,   color: '#ffffff' },
  { x: 85, y: 70, size: 200, opacity: 0.20, animation: 'orb-drift-1', duration: 20, delay: 12,  color: '#b8e0f7' },
  { x: 20, y: 72, size: 260, opacity: 0.15, animation: 'orb-drift-2', duration: 26, delay: 6,   color: '#ffffff' },
  { x: 60, y: 20, size: 180, opacity: 0.22, animation: 'orb-drift-3', duration: 18, delay: 2,   color: '#d4ecf8' },
  { x: 35, y: 40, size: 150, opacity: 0.10, animation: 'orb-drift-1', duration: 30, delay: 10,  color: '#ffffff' },
];

export function Starfield() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        background: 'linear-gradient(170deg, #8ec8e8 0%, #aed8f0 25%, #c8e6f7 55%, #dff0fa 80%, #eef7fd 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Ambient centre glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 65% 50% at 50% 52%, rgba(255,255,255,0.38) 0%, transparent 70%)',
      }} />

      {/* Soft orbs */}
      {ORBS.map((orb, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: orb.color,
            opacity: orb.opacity,
            animationName: orb.animation,
            animationDuration: `${orb.duration}s`,
            animationDelay: `${orb.delay}s`,
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            transform: 'translateZ(0)',
            filter: 'blur(2px)',
          }}
        />
      ))}

      {/* Subtle horizon shimmer at bottom */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '35%',
        background: 'linear-gradient(0deg, rgba(255,255,255,0.25) 0%, transparent 100%)',
      }} />
    </div>
  );
}
