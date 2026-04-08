import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import FloatingShape from '../ui/FloatingShape';
import GradientText from '../ui/GradientText';
import { CALENDLY_URL } from '../../lib/constants';

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-fundherz-dark px-6 py-24 md:px-12 md:py-32">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-0 bg-glow-radial-lg" />

      {/* Floating decorations */}
      <FloatingShape variant="ring" size={140} className="-left-10 top-10" delay={0} />
      <FloatingShape variant="circle" size={50} color="rgba(0,232,255,0.05)" className="right-20 top-20" delay={1.5} />
      <FloatingShape variant="ring" size={100} className="bottom-10 right-10" delay={0.8} />

      <motion.div
        className="relative z-10 mx-auto max-w-2xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
          Pret a{' '}
          <GradientText>lever des fonds</GradientText> ?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base text-white/50 md:text-lg">
          Donnez a votre projet le moyen de ses ambitions. Echange gratuit, sans engagement.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-fundherz-accent px-8 py-3.5 font-semibold text-fundherz-dark transition-transform hover:scale-105"
          >
            Prendre rendez-vous
            <ArrowRight size={16} />
          </a>
          <a
            href="#simulateur"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-3.5 font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5"
          >
            Simuler
          </a>
        </div>
      </motion.div>
    </section>
  );
}
