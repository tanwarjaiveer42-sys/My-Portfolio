import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/**
 * CustomCursor
 * Replaces the default cursor with a small dot + trailing ring that
 * expands on hover over interactive elements. Disabled automatically
 * on touch devices via the parent's CSS (cursor: auto fallback).
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const touchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    setIsTouch(touchDevice);
    if (touchDevice) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    let ringX = 0;
    let ringY = 0;
    let mouseX = 0;
    let mouseY = 0;

    function handleMouseMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.set(dot, { x: mouseX, y: mouseY });
    }

    function handleMouseOver(e) {
      if (e.target.closest('a, button, [data-cursor-hover]')) {
        gsap.to(ring, { width: 56, height: 56, borderColor: 'rgba(61,210,255,0.8)', duration: 0.3 });
      }
    }

    function handleMouseOut(e) {
      if (e.target.closest('a, button, [data-cursor-hover]')) {
        gsap.to(ring, { width: 36, height: 36, borderColor: 'rgba(110,90,255,0.6)', duration: 0.3 });
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    function tick() {
      ringX += (mouseX - ringX) * 0.20;
      ringY += (mouseY - ringY) * 0.20;
      gsap.set(ring, { x: ringX, y: ringY });
    }
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      gsap.ticker.remove(tick);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
