import { useRef } from 'react';
import { gsap } from 'gsap';

/**
 * MagneticButton
 * A button that subtly follows the cursor when hovered, snapping
 * back to center on mouse leave. Adds a tactile, premium feel
 * to primary CTAs.
 *
 * variant: 'primary' (gradient fill) | 'ghost' (outline glass)
 */
export default function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  icon = null,
  type = 'button',
}) {
  const btnRef = useRef(null);

  function handleMouseMove(e) {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.4,
      ease: 'power3.out',
    });
  }

  function handleMouseLeave() {
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    });
  }

  const baseClasses =
    'relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-display font-medium text-sm tracking-wide transition-colors duration-300 select-none';

  const variantClasses =
    variant === 'primary'
      ? 'bg-gradient-violet-cyan text-void shadow-[0_0_24px_rgba(110,90,255,0.4)] hover:shadow-[0_0_36px_rgba(61,210,255,0.55)]'
      : 'glass text-mist hover:bg-white/[0.08] hover:border-white/20';

  const Tag = href ? 'a' : 'button';

  return (
    <Tag
      ref={btnRef}
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      type={!href ? type : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
      {icon}
    </Tag>
  );
}
