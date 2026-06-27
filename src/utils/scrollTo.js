/**
 * scrollTo
 * Single source of truth for programmatic scrolling. Routes through
 * the active Lenis instance (window.__lenis, set by useLenis) so that
 * Lenis's own scroll hijacking never fights the browser's native
 * smooth-scroll for the same gesture. Falls back to native scrollTo
 * if Lenis hasn't initialized yet.
 *
 * @param {string|number|HTMLElement} target - CSS selector, element, or y-offset (e.g. 0 for top)
 */
export function scrollTo(target) {
  const lenis = typeof window !== 'undefined' ? window.__lenis : null;

  if (lenis) {
    lenis.scrollTo(target, { duration: 1.1 });
    return;
  }

  // Fallback before Lenis mounts
  if (typeof target === 'string') {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: 'smooth' });
  } else if (target instanceof HTMLElement) {
    target.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' });
  }
}