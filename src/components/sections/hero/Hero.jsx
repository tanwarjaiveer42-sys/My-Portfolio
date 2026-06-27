import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FiArrowDown, FiDownload } from 'react-icons/fi';
import HeroScene from '@components/three/HeroScene';
import VideoBackground from '@components/ui/VideoBackground';
import MagneticButton from '@components/ui/MagneticButton';
import useMousePosition from '@hooks/useMousePosition';
import { profile } from '@data/profile';
import { scrollTo } from '@utils/scrollTo';

/**
 * Hero
 * Full-screen cinematic opening section. Layers a muted looping
 * video, a 3D shader-core scene, and a GSAP-animated text intro
 * with a split-line reveal for a premium agency-style entrance.
 */
export default function Hero() {
  const mouse = useMousePosition();
  const containerRef = useRef(null);
  const titleLine1Ref = useRef(null);
  const titleLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const eyebrowRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )
      .fromTo(
        titleLine1Ref.current,
        { opacity: 0, y: 60, rotateX: -40 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1, ease: 'power4.out' },
        '-=0.4'
      )
      .fromTo(
        titleLine2Ref.current,
        { opacity: 0, y: 60, rotateX: -40 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1, ease: 'power4.out' },
        '-=0.75'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );

    return () => tl.kill();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-void"
    >
      {/* Layer 1: Cinematic video background */}
      <VideoBackground
        src="/videos/1.mp4"
        overlay="gradient"
        opacity={0.85}
      />

      {/* Layer 2: 3D scene */}
      <div className="absolute inset-0 z-10">
        <HeroScene mouse={mouse} />
      </div>

      {/* Layer 3: Content */}
      <div className="relative z-20 section-container w-full pt-28 pb-20">
        <div className="max-w-4xl" style={{ perspective: '1000px' }}>
          <span
            ref={eyebrowRef}
            className="font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-cyan inline-flex items-center gap-3 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
            {profile.title}
          </span>

          <h1 className="font-display font-semibold text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.98] text-mist">
            <span ref={titleLine1Ref} className="block overflow-hidden">
              {profile.firstName}
            </span>
            <span ref={titleLine2Ref} className="block overflow-hidden text-gradient">
              {profile.lastName}
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="mt-6 text-base md:text-lg text-mist/60 max-w-xl leading-relaxed"
          >
            {profile.heroSubtitle}
          </p>

          <div ref={ctaRef} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              onClick={() => scrollTo('#projects')}
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              variant="ghost"
              href={profile.resumeUrl}
              icon={<FiDownload size={16} />}
            >
              Download Resume
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 inset-x-0 flex justify-center z-20">
        <div className="flex flex-col items-center gap-2 text-mist/40 animate-float">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
          <FiArrowDown size={16} />
        </div>
      </div>
    </section>
  );
}