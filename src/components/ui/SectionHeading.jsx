import { motion } from 'framer-motion';

/**
 * SectionHeading
 * Consistent heading pattern used across sections: a small mono-font
 * eyebrow label, a large display headline (with optional gradient
 * word), and an optional supporting paragraph.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
}) {
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-4 max-w-2xl ${alignClass}`}
    >
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan flex items-center gap-2">
          <span className="w-6 h-px bg-cyan/60" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-mist leading-[1.05]">
        {title}{' '}
        {highlight && <span className="text-gradient-lavender">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-base md:text-lg text-mist/60 leading-relaxed max-w-xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}
