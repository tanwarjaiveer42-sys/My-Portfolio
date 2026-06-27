import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/**
 * useCounter
 * Animates a number from 0 to `end` once the element scrolls into view.
 * Returns a ref to attach to the trigger element and the current displayed value.
 */
export default function useCounter(end, { duration = 2, decimals = 0 } = {}) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: end,
            duration,
            ease: 'power2.out',
            onUpdate: () => setValue(Number(obj.val.toFixed(decimals))),
          });
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration, decimals]);

  return [ref, value];
}
