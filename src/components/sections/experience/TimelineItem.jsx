import { motion } from 'framer-motion';
import { FiBriefcase, FiBookOpen } from 'react-icons/fi';

/**
 * TimelineItem
 * A single entry in the vertical experience/education timeline.
 * Alternates side on desktop, stacks on mobile, and reveals with a
 * scroll-triggered fade + slide animation.
 */
export default function TimelineItem({ item, index, isLast }) {
  const isLeft = index % 2 === 0;
  const Icon = item.type === 'work' ? FiBriefcase : FiBookOpen;

  return (
    <div className="relative grid md:grid-cols-2 gap-6 md:gap-12">
      {/* Connector line + dot */}
      <div className="absolute left-4 md:left-1/2 top-0 -translate-x-1/2 flex flex-col items-center h-full">
        <span className="w-9 h-9 rounded-full glass-strong flex items-center justify-center text-cyan z-10 shrink-0">
          <Icon size={14} />
        </span>
        {!isLast && (
          <span className="w-px flex-1 bg-gradient-to-b from-violet/40 to-transparent mt-2" />
        )}
      </div>

      {/* Spacer for alternating layout on desktop */}
      <div className={`${isLeft ? 'md:order-1' : 'md:order-2'} hidden md:block`} />

      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pl-14 md:pl-0 pb-12 ${isLeft ? 'md:order-2 md:pl-12' : 'md:order-1 md:pr-12 md:text-right'}`}
      >
        <div className="glass-card rounded-2xl p-6 inline-block w-full">
          <span className="font-mono text-xs uppercase tracking-wider text-cyan">
            {item.period}
          </span>
          <h3 className="mt-2 font-display text-xl font-semibold text-mist">{item.role}</h3>
          <p className="text-sm text-lavender">{item.company}</p>
          <p className="mt-3 text-sm text-mist/55 leading-relaxed">{item.description}</p>
          <div
            className={`mt-4 flex flex-wrap gap-2 ${isLeft ? '' : 'md:justify-end'}`}
          >
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-mist/50"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
