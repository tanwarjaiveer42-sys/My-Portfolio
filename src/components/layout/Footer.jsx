import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { profile, socialLinks, navLinks } from '@data/profile';
import { scrollTo } from '@utils/scrollTo';

const ICONS = { FiGithub, FiLinkedin, FiMail };

/**
 * Footer
 * Closing section with an infinite marquee of the name/role, quick
 * navigation, social links, and a back-to-top affordance, wrapped
 * in a glass panel to bookend the page.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-void">
      {/* Marquee strip */}
      <div className="relative py-6 border-b border-white/[0.06] overflow-hidden">
        <div className="marquee-track">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-2xl md:text-3xl font-semibold text-mist/10 px-8 whitespace-nowrap"
            >
              {profile.name} — {profile.title} •
            </span>
          ))}
        </div>
      </div>

      <div className="section-container py-12 grid md:grid-cols-3 gap-10">
        <div>
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo(0);
            }}
            className="font-display font-semibold text-2xl text-mist"
          >
            JT<span className="text-cyan">.</span>
          </a>
          <p className="mt-3 text-sm text-mist/50 max-w-xs leading-relaxed">
            {profile.heroSubtitle}
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist/40 mb-4">
            Navigate
          </p>
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="text-sm text-mist/60 hover:text-cyan transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist/40 mb-4">
            Connect
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = ICONS[social.icon];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-mist/60 hover:text-cyan hover:bg-violet/15 transition-colors duration-300"
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="section-container py-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-mist/40">
          © {year} {profile.name}. All rights reserved.
        </p>
        <button
          onClick={() => scrollTo(0)}
          data-cursor-hover
          className="flex items-center gap-2 text-xs text-mist/40 hover:text-cyan transition-colors duration-300"
        >
          Back to top <FiArrowUp size={12} />
        </button>
      </div>
    </footer>
  );
}