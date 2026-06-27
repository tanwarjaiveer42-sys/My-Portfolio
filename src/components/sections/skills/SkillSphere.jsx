import { motion } from 'framer-motion';

/**
 * SkillSphere
 * A circular glassmorphism "sphere" representing a single skill.
 * On hover it glows, rotates its progress ring, and reveals the
 * exact proficiency percentage.
 */
export default function SkillSphere({ skill, index }) {
  const { name, percentage, color } = skill;
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col items-center gap-3"
      data-cursor-hover
    >
      <div
        className="relative w-24 h-24 md:w-28 md:h-28 rounded-full glass flex items-center justify-center transition-all duration-500 group-hover:shadow-[0_0_30px_var(--glow-color)]"
        style={{ '--glow-color': `${color}66` }}
      >
        {/* Progress ring */}
        <svg className="absolute inset-0 -rotate-90 w-full h-full" viewBox="0 0 96 96">
          <circle
            cx="48"
            cy="48"
            r="42"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="3"
          />
          <circle
            cx="48"
            cy="48"
            r="42"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-out opacity-70 group-hover:opacity-100"
          />
        </svg>

        {/* Rotating inner ring on hover */}
        <div
          className="absolute inset-2 rounded-full border border-dashed opacity-0 group-hover:opacity-40 group-hover:animate-spin-slow transition-opacity duration-500"
          style={{ borderColor: color }}
        />

        <span className="font-display text-sm md:text-base font-semibold text-mist z-10">
          {name.length > 8 ? name.slice(0, 6) + '…' : name}
        </span>
      </div>

      <div className="flex flex-col items-center gap-0.5">
        <span className="text-sm font-medium text-mist/80">{name}</span>
        <span
          className="font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ color }}
        >
          {percentage}%
        </span>
      </div>
    </motion.div>
  );
}
