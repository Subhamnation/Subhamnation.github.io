import { useEffect } from 'react';
import { usePrefersReducedMotion } from '../lib/hooks';

/**
 * Ambient page background: slow-drifting fields of blue light (with a touch of teal),
 * a faint parallax on scroll and a soft glow that follows the pointer. Everything sits
 * behind the content at low opacity, so text and cards stay fully readable.
 */
export default function BackgroundFX() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const root = document.documentElement;
    let frame = 0;
    let mx = -9999;
    let my = -9999;
    const paint = () => {
      frame = 0;
      root.style.setProperty('--scroll', String(Math.round(window.scrollY)));
      root.style.setProperty('--mx', `${mx}px`);
      root.style.setProperty('--my', `${my}px`);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      queue();
    };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    queue();
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-layer ambient-l1">
        <span className="ambient-orb ambient-o1" />
      </div>
      <div className="ambient-layer ambient-l2">
        <span className="ambient-orb ambient-o2" />
      </div>
      <div className="ambient-layer ambient-l3">
        <span className="ambient-orb ambient-o3" />
      </div>
      <div className="ambient-layer ambient-l4">
        <span className="ambient-orb ambient-o4" />
      </div>
      <div className="ambient-glow" />
      <div className="ambient-veil" />
    </div>
  );
}
