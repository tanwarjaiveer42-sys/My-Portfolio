import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@components/ui/SectionHeading';
import SkillSphere from './SkillSphere';
import { skills, skillCategories } from '@data/skills';

/**
 * Skills
 * Displays the full skill set as interactive glowing spheres,
 * filterable by category. A background grid pattern reinforces
 * the "technical / systematic" theme of this section.
 */
export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredSkills = useMemo(() => {
    if (activeFilter === 'All') return skills;
    return skills.filter((s) => s.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="skills" className="relative section-padding overflow-hidden bg-void">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-[0.07]" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 glow-orb bg-violet/20 animate-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 glow-orb bg-cyan/15 animate-glow" />

      <div className="relative z-10 section-container">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit built for"
          highlight="full-stack craft."
          description="Hover any sphere to see proficiency. Filter by category to explore what I reach for at each layer of the stack."
        />

        {/* Filter tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {skillCategories.map((cat) => (
            <button
              key={cat}
              data-cursor-hover
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium font-mono transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gradient-violet-cyan text-void'
                  : 'glass text-mist/60 hover:text-mist hover:bg-white/[0.06]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sphere grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-y-10 gap-x-4"
        >
          {filteredSkills.map((skill, i) => (
            <SkillSphere key={skill.name} skill={skill} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
