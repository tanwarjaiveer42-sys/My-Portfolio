import SectionHeading from '@components/ui/SectionHeading';
import TimelineItem from './TimelineItem';
import { experience } from '@data/experience';

/**
 * Experience
 * Vertical timeline combining work experience and education,
 * alternating sides on desktop with scroll-triggered reveals.
 */
export default function Experience() {
  return (
    <section id="experience" className="relative section-padding overflow-hidden bg-void">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-[0.06]" />

      <div className="relative z-10 section-container">
        <SectionHeading
          eyebrow="Journey"
          title="Where the work"
          highlight="actually happened."
          description="A timeline of roles and education that shaped how I build today."
          align="center"
        />

        <div className="mt-16 max-w-4xl mx-auto">
          {experience.map((item, i) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={i}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
