import { useEffect, useState } from 'react';

/**
 * useMousePosition
 * Tracks the mouse position normalized to a -1..1 range (like NDC space),
 * which is convenient for driving both CSS transforms and Three.js camera
 * parallax without re-deriving the math in every consumer.
 */
export default function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0, rawX: 0, rawY: 0 });

  useEffect(() => {
    function handleMouseMove(e) {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      setPosition({ x, y, rawX: e.clientX, rawY: e.clientY });
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return position;
}
