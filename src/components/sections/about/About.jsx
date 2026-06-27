import { motion } from 'framer-motion';
import VideoBackground from '@components/ui/VideoBackground';
import SectionHeading from '@components/ui/SectionHeading';
import StatCounter from './StatCounter';
import { achievements } from '@data/experience';
import { profile } from '@data/profile';

/**
 * About
 * Introduces who I am with a personal narrative, set against a
 * subtle looping video backdrop, followed by a row of animated
 * achievement counters.
 */
export default function About() {
  return (
    <section id="about" className="relative section-padding overflow-hidden bg-void-light">
      <VideoBackground src="/videos/2.mp4" overlay="dark" blur opacity={0.5} />

      <div className="relative z-10 section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Building things that"
          highlight="feel inevitable."
          description={profile.tagline}
        />

        <div className="mt-12 grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 glass-card rounded-3xl p-8 md:p-10"
          >
            <p className="text-lg md:text-xl text-mist/80 leading-relaxed">
              I'm {profile.name}, a {profile.title.toLowerCase()} who enjoys turning
              ambitious ideas into fast, reliable products. I work across the stack —
              from designing intuitive interfaces to architecting the APIs and
              databases behind them — with a constant focus on performance,
              clean code, and details that make an interface feel considered.
            </p>
            <p className="mt-5 text-base md:text-lg text-mist/60 leading-relaxed">
              I care about the craft as much as the function: smooth motion,
              accessible interactions, and code that's easy for the next
              developer to read. When I'm not building, I'm usually exploring
              new tools in the React Three Fiber and creative-coding space.
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-cyan font-mono">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              {profile.availability}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-2 grid grid-cols-2 gap-4"
          >
            {achievements.map((item) => (
              <StatCounter
                key={item.id}
                value={item.value}
                suffix={item.suffix}
                label={item.label}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
