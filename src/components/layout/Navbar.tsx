import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { CALENDLY_URL } from '../../lib/constants';

const NAV_LINKS = [
  { label: 'Expertises', href: '#expertises' },
  { label: 'Resultats', href: '#resultats' },
  { label: 'Simulateur', href: '#simulateur' },
  { label: 'Processus', href: '#processus' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full border px-4 py-2.5 transition-all duration-300 md:px-6 ${
          scrolled
            ? 'border-fundherz-card-border bg-fundherz-dark/95 backdrop-blur-xl'
            : 'border-transparent bg-fundherz-dark/60 backdrop-blur-md'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex items-center gap-6">
          <a href="/" className="font-heading text-lg font-bold text-white">
            Fundherz
          </a>

          <div className="hidden items-center gap-5 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-fundherz-accent px-4 py-1.5 text-sm font-semibold text-fundherz-dark transition-transform hover:scale-105 lg:flex"
          >
            Prendre rendez-vous
            <ArrowRight size={14} />
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white lg:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-fundherz-dark/98 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-heading text-2xl font-semibold text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center gap-2 rounded-full bg-fundherz-accent px-6 py-3 font-semibold text-fundherz-dark"
          >
            Prendre rendez-vous
            <ArrowRight size={16} />
          </a>
        </motion.div>
      )}
    </>
  );
}
