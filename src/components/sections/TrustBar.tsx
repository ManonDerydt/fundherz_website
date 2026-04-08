import { motion } from 'framer-motion';
import { Building2, Landmark, BadgeEuro, Briefcase, Zap, Shield } from 'lucide-react';

const LOGOS = [Building2, Landmark, BadgeEuro, Briefcase, Zap, Shield];

export default function TrustBar() {
  return (
    <section className="relative border-y border-white/5 bg-fundherz-darker py-8">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-white/25">
          Ils nous font confiance
        </p>
        <div className="relative overflow-hidden">
          <motion.div
            className="flex items-center gap-16"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
          >
            {/* Double for infinite scroll */}
            {[...LOGOS, ...LOGOS].map((Icon, i) => (
              <div
                key={i}
                className="flex flex-shrink-0 items-center gap-2 text-white/15"
              >
                <Icon size={28} strokeWidth={1.2} />
                <span className="font-heading text-sm font-semibold">Partner {(i % LOGOS.length) + 1}</span>
              </div>
            ))}
          </motion.div>
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-fundherz-darker to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-fundherz-darker to-transparent" />
        </div>
      </div>
    </section>
  );
}
