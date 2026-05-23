import { useCursor } from './useCursor';

/**
 * Cursor
 *
 * Renders the custom pill-remote cursor and its trailing dot.
 * Hides the native OS cursor via `body { cursor: none }` in global.css.
 *
 * Layout:
 *   #cursor-main  — 18×52px white pill, rotates ±8° with horizontal velocity
 *   #cursor-trail — 8×8px cyan circle that lags 80ms behind the main cursor
 *
 * Both elements are `position: fixed; pointer-events: none; z-index: 9999`.
 * On touch devices (@media pointer:coarse) both are hidden via global.css.
 */
export function Cursor() {
  const { x, y, velocity, visible } = useCursor();

  // Map normalised velocity [-1, 1] → rotation [-8°, +8°]
  const rotation = velocity * 8;
  const opacity = visible ? 1 : 0;

  return (
    <>
      {/* Main pill cursor — position updates every RAF frame, only rotation transitions */}
      <div
        id="cursor-main"
        style={{
          position: 'fixed',
          left: x - 9,   // 18px wide → centre on cursor hotspot
          top:  y - 26,  // 52px tall → centre vertically
          width: 18,
          height: 52,
          borderRadius: 9,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(220,232,240,0.9) 100%)',
          border: '1.5px solid rgba(0,0,0,0.35)',
          boxShadow: '2px 4px 8px rgba(0,0,0,0.5)',
          transform: `rotate(${rotation}deg)`,
          transition: 'transform 120ms ease-out, opacity 200ms',
          opacity,
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      >
        {/* Cyan tip glow dot — 10% from top */}
        <div style={{
          position: 'absolute',
          top: 5,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#00c8ff',
          boxShadow: '0 0 6px #00c8ff, 0 0 12px rgba(0,200,255,0.5)',
        }} />
        {/* Bottom weight detail */}
        <div style={{
          position: 'absolute',
          bottom: 6,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 4,
          height: 8,
          borderRadius: 3,
          background: 'rgba(0,0,0,0.15)',
        }} />
      </div>

      {/* Trail dot — CSS transition on left/top creates the 80ms lag effect */}
      <div
        id="cursor-trail"
        style={{
          position: 'fixed',
          left: x - 4,  // 8px wide → centre
          top:  y - 4,  // 8px tall → centre
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#00c8ff',
          boxShadow: '0 0 6px rgba(0,200,255,0.5)',
          opacity: visible ? 0.35 : 0,
          transition: 'left 80ms ease-out, top 80ms ease-out, opacity 200ms',
          pointerEvents: 'none',
          zIndex: 9998,
        }}
      />
    </>
  );
}
