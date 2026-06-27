import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { gsap } from 'gsap';

/**
 * ProjectCard
 * A glass project card with a real-time 3D tilt effect that follows
 * the cursor, an animated gradient border, and tech-stack badges.
 * The tilt uses GSAP for buttery interpolation rather than raw
 * mousemove jumps.
 */
export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  function handleMouseMove(e) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 6;
    const rotateX = -((y - centerY) / centerY) * 6;

    gsap.to(card, {
      rotateY,
      rotateX,
      transformPerspective: 800,
      duration: 0.4,
      ease: 'power2.out',
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: x - 100,
        y: y - 100,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }

  function handleMouseLeave() {
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'power3.out',
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card group relative rounded-3xl overflow-hidden will-change-transform"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Cursor-following glow */}
      <div
        ref={glowRef}
        className="absolute w-48 h-48 rounded-full bg-violet/25 blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Image preview */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
        <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan glass px-3 py-1 rounded-full">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="relative p-6 z-10">
        <h3 className="font-display text-xl font-semibold text-mist group-hover:text-gradient transition-all duration-300">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-mist/55 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] uppercase tracking-wide px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-mist/60"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full glass text-sm text-mist/80 hover:text-mist hover:bg-white/[0.08] transition-colors duration-300"
          >
            <FiGithub size={14} /> Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-gradient-violet-cyan text-void text-sm font-medium hover:shadow-[0_0_20px_rgba(61,210,255,0.4)] transition-shadow duration-300"
          >
            <FiExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}
