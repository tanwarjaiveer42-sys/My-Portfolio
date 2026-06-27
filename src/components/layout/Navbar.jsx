import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { navLinks, profile } from '@data/profile';
import useScrollProgress from '@hooks/useScrollProgress';
import useActiveSection from '@hooks/useActiveSection';
import MagneticButton from '@components/ui/MagneticButton';
import { scrollTo } from '@utils/scrollTo';

/**
 * Navbar
 * Fixed floating glass navbar with a scroll-progress bar along its
 * top edge, an active-section indicator, and a mobile menu that
 * slides in as a full-screen glass panel.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();
  const activeSection = useActiveSection(navLinks.map((l) => l.href.replace('#', '')));

  function handleNavClick(href) {
    setMobileOpen(false);
    scrollTo(href);
  }

  return (
    <>
      <header className="fixed top-4 md:top-6 inset-x-0 z-50 flex justify-center px-4">
        <nav className="relative w-full max-w-5xl glass-strong rounded-full px-4 md:px-6 py-3 flex items-center justify-between overflow-hidden">
          {/* Scroll progress bar */}
          <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-violet-cyan transition-[width] duration-150" style={{ width: `${progress}%` }} />

          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            data-cursor-hover
            className="font-display font-semibold text-lg tracking-tight text-mist flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-violet-cyan animate-pulse-slow" />
            JT<span className="text-cyan">.</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor-hover
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
                      isActive ? 'text-void' : 'text-mist/70 hover:text-mist'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 bg-gradient-violet-cyan rounded-full -z-10"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <div className="hidden md:block">
            <MagneticButton
              variant="ghost"
              className="!px-5 !py-2 text-xs"
              href={profile.resumeUrl}
            >
              Resume
            </MagneticButton>
          </div>

          {/* Mobile toggle */}
          <button
            data-cursor-hover
            className="md:hidden text-mist p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 inset-x-4 z-40 glass-strong rounded-3xl p-6 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="block px-4 py-3 rounded-xl text-mist/80 hover:text-mist hover:bg-white/[0.06] font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 px-4">
              <MagneticButton variant="primary" href={profile.resumeUrl} className="w-full">
                Download Resume
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}