import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone, FiSend, FiDownload } from 'react-icons/fi';
import VideoBackground from '@components/ui/VideoBackground';
import SectionHeading from '@components/ui/SectionHeading';
import MagneticButton from '@components/ui/MagneticButton';
import FloatingInput from './FloatingInput';
import { profile, socialLinks } from '@data/profile';

const ICONS = { FiGithub, FiLinkedin, FiMail };

// ---------------------------------------------------------------------------
// EmailJS configuration
// Replace these with your own EmailJS Service ID, Template ID, and Public
// Key from https://www.emailjs.com/ — the form is fully wired and will
// send real emails once these are filled in.
// ---------------------------------------------------------------------------
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

const initialForm = { name: '', email: '', message: '' };

/**
 * Contact
 * Final conversion section: a floating-label contact form wired for
 * EmailJS, alongside direct contact details, social links, and a
 * resume download — all set against a cinematic video backdrop.
 */
export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const formRef = useRef(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');

    try {
      if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
        // EmailJS not yet configured — simulate success so the UI can be
        // previewed, but log a clear reminder for the developer.
        // eslint-disable-next-line no-console
        console.warn(
          'EmailJS is not configured yet. Add your Service ID, Template ID, and Public Key in Contact.jsx.'
        );
        await new Promise((res) => setTimeout(res, 900));
        setStatus('success');
        setForm(initialForm);
        return;
      }

      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
    } finally {
      setTimeout(() => setStatus('idle'), 4000);
    }
  }

  return (
    <section id="contact" className="relative section-padding overflow-hidden bg-void-light">
      <VideoBackground src="/videos/4.mp4" overlay="gradient" blur opacity={0.5} />

      <div className="relative z-10 section-container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something"
          highlight="worth shipping."
          description="Have a project in mind, or just want to talk shop? My inbox is open."
          align="center"
        />

        <div className="mt-14 grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <div className="glass-card rounded-2xl p-6 flex items-center gap-4">
              <span className="w-11 h-11 rounded-xl bg-violet/15 flex items-center justify-center text-violet shrink-0">
                <FiMail size={18} />
              </span>
              <div>
                <p className="text-xs text-mist/40 font-mono uppercase">Email</p>
                <a href={`mailto:${profile.email}`} className="text-mist hover:text-cyan transition-colors break-all">
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-center gap-4">
              <span className="w-11 h-11 rounded-xl bg-cyan/15 flex items-center justify-center text-cyan shrink-0">
                <FiPhone size={18} />
              </span>
              <div>
                <p className="text-xs text-mist/40 font-mono uppercase">Phone</p>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-mist hover:text-cyan transition-colors">
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-center gap-4">
              <span className="w-11 h-11 rounded-xl bg-lavender/15 flex items-center justify-center text-lavender shrink-0">
                <FiMapPin size={18} />
              </span>
              <div>
                <p className="text-xs text-mist/40 font-mono uppercase">Location</p>
                <p className="text-mist">{profile.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-2">
              {socialLinks
                .filter((s) => s.icon !== 'FiMail')
                .map((social) => {
                  const Icon = ICONS[social.icon];
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-hover
                      aria-label={social.name}
                      className="w-11 h-11 rounded-full glass-strong flex items-center justify-center text-mist/70 hover:text-cyan hover:bg-violet/15 transition-colors duration-300"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
            </div>

            <MagneticButton variant="ghost" href={profile.resumeUrl} icon={<FiDownload size={14} />} className="mt-2 w-fit">
              Download Resume
            </MagneticButton>
          </motion.div>

          {/* Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-3 glass-card rounded-3xl p-6 md:p-8 flex flex-col gap-5"
          >
            <FloatingInput label="Your Name" name="name" value={form.name} onChange={handleChange} />
            <FloatingInput label="Your Email" name="email" type="email" value={form.email} onChange={handleChange} />
            <FloatingInput label="Your Message" name="message" textarea value={form.message} onChange={handleChange} />

            <MagneticButton
              type="submit"
              variant="primary"
              icon={<FiSend size={15} />}
              className="mt-2 justify-center"
            >
              {status === 'sending' ? 'Sending…' : status === 'success' ? 'Sent!' : 'Send Message'}
            </MagneticButton>

            {status === 'success' && (
              <p className="text-sm text-cyan text-center">Thanks for reaching out — I'll reply soon.</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400 text-center">Something went wrong. Please try emailing me directly.</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
