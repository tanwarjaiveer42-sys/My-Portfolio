import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';

/**
 * useLenis
 * Initializes Lenis smooth scrolling and syncs it with GSAP's ticker
 * so any GSAP-driven animation timing stays in lockstep with the
 * custom smooth-scroll easing curve.
 */
export default function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
  duration: 0.35,
  wheelMultiplier: 1,
  touchMultiplier: 1,
  smoothWheel: false,
});

    lenisRef.current = lenis;
    window.__lenis = lenis;

    function raf(time) {
      lenis.raf(time);
    }

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return lenisRef;
}