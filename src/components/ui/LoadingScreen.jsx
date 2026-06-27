import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/**
 * LoadingScreen
 * Full-screen preloader shown while the page boots. Animates a
 * percentage counter and progress bar, then reveals the page with
 * a curtain-wipe transition once complete. Calls onComplete when
 * the exit animation finishes so the parent can unmount it.
 */
export default function LoadingScreen({ onComplete }) {
  const containerRef = useRef(null);
  const barRef = useRef(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          onComplete,
        });
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => setPercent(Math.floor(counter.val)),
    });

    gsap.to(barRef.current, {
      width: '100%',
      duration: 2.2,
      ease: 'power2.inOut',
    });

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-void loader-bg"
    >
      <div className="flex flex-col items-center gap-6">
        <span className="font-display text-6xl md:text-7xl font-semibold text-gradient tabular-nums">
          {percent}%
        </span>
        <div className="w-56 md:w-72 h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div ref={barRef} className="h-full w-0 bg-gradient-violet-cyan" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-mist/40">
          Loading Experience
        </p>
      </div>
    </div>
  );
}
