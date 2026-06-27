import Hero from '@components/sections/hero/Hero';
import About from '@components/sections/about/About';
import Skills from '@components/sections/skills/Skills';
import Projects from '@components/sections/projects/Projects';
import Experience from '@components/sections/experience/Experience';
import Contact from '@components/sections/contact/Contact';
import Footer from '@components/layout/Footer';

/**
 * Page
 * Composes every section of the one-page portfolio in scroll order.
 * Kept as its own component (separate from App) so App can stay
 * focused on global concerns: loading screen, cursor, smooth scroll.
 */
export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}
