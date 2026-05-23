import { useState, useEffect, useRef } from 'react';

export interface CursorState {
  x: number;
  y: number;
  /** Normalised horizontal velocity in range [-1, 1].
   *  Negative = moving left, positive = moving right.
   *  Used to tilt the pill remote cursor. */
  velocity: number;
  visible: boolean;
}

/**
 * useCursor
 *
 * Tracks mouse position and calculates horizontal velocity to drive
 * the Wii remote cursor tilt effect.
 *
 * Returns:
 *   x        — current cursor X (px from left edge of viewport)
 *   y        — current cursor Y (px from top edge of viewport)
 *   velocity — normalised horizontal speed [-1, 1]; negative = left, positive = right
 *   visible  — false when mouse leaves the window
 */
export function useCursor(): CursorState {
  const [state, setState] = useState<CursorState>({ x: -200, y: -200, velocity: 0, visible: false });
  const mouse = useRef({ x: -200, y: -200 });
  const prevX = useRef(-200);
  const rafId = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    const onLeave = () => setState(s => ({ ...s, visible: false }));
    const onEnter = () => setState(s => ({ ...s, visible: true }));

    const tick = () => {
      const { x, y } = mouse.current;
      const dx = x - prevX.current;
      // 40px/frame ~ max real mouse speed at 60fps; clamp to [-1, 1]
      const velocity = Math.max(-1, Math.min(1, dx / 40));
      prevX.current = x;
      setState({ x, y, velocity, visible: true });
      rafId.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return state;
}
