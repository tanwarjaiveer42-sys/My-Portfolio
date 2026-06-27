import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoBackground from '@components/ui/VideoBackground';
import SectionHeading from '@components/ui/SectionHeading';
import ProjectCard from './ProjectCard';
import { projects, projectFilters } from '@data/projects';

/**
 * Projects
 * Showcases featured and additional work in a responsive grid with
 * a video-backed atmosphere and dynamic category filtering.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="relative section-padding overflow-hidden bg-void-light">
      <VideoBackground src="/videos/3.mp4" overlay="dark" blur opacity={0.5} />

      <div className="relative z-10 section-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects worth"
            highlight="a closer look."
            description="A mix of full-stack platforms, frontend systems, and creative 3D experiments — replace these placeholders with your real work."
          />
        </div>

        {/* Filter tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              data-cursor-hover
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-medium font-mono transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-violet-cyan text-void'
                  : 'glass text-mist/60 hover:text-mist hover:bg-white/[0.06]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="mt-12 text-center text-mist/40">No projects in this category yet.</p>
        )}
      </div>
    </section>
  );
}
