import { useEffect, useRef, useState } from 'react';

/**
 * VideoBackground
 * Renders a looping, muted, autoplaying background video with a
 * gradient + blur overlay to preserve text readability. Uses
 * IntersectionObserver so the video only starts loading/playing
 * once it's near the viewport (lazy loading for performance).
 *
 * overlay: 'dark' | 'gradient' | 'radial' controls the overlay treatment.
 */
export default function VideoBackground({
  src,
  poster,
  overlay = 'gradient',
  blur = false,
  opacity = 1,
  className = '',
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoad && videoRef.current) {
      videoRef.current.playbackRate = 0.5;
      videoRef.current.play().catch(() => {
        // Autoplay can be blocked by browser policy; fail silently,
        // the poster image remains visible as a fallback.
      });
    }
  }, [shouldLoad]);

  const overlayClasses = {
    dark: 'bg-void/70',
    gradient: 'bg-gradient-to-b from-void/40 via-void/70 to-void',
    radial: 'bg-radial-glow bg-void/60',
  };

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {shouldLoad && (
        <video
          ref={videoRef}
          className={`absolute inset-0 w-full h-full object-cover ${blur ? 'blur-sm' : ''}`}
          style={{ opacity }}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
disablePictureInPicture
         preload="metadata"
          aria-hidden="true"
          onError={() => setHasError(true)}
        />
      )}
      {hasError && (
        <p className="absolute bottom-2 left-2 z-50 font-mono text-[10px] text-red-400 bg-black/60 px-2 py-1 rounded">
          Video failed to load: {src}
        </p>
      )}
      <div className={`absolute inset-0 ${overlayClasses[overlay]}`} />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20 mix-blend-overlay" />
    </div>
  );
}
