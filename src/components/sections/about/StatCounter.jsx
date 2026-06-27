import useCounter from '@hooks/useCounter';

/**
 * StatCounter
 * Displays a single achievement metric that animates from 0 to its
 * target value once scrolled into view.
 */
export default function StatCounter({ value, suffix = '', label }) {
  const [ref, count] = useCounter(value, { duration: 2.2 });

  return (
    <div ref={ref} className="glass-card rounded-2xl p-6 flex flex-col gap-1">
      <span className="font-display text-3xl md:text-4xl font-semibold text-gradient tabular-nums">
        {count.toLocaleString()}
        {suffix}
      </span>
      <span className="text-sm text-mist/50">{label}</span>
    </div>
  );
}
