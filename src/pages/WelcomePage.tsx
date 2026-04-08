import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import FundingSimulator from '../components/sections/FundingSimulator';
import GlassCard from '../components/ui/GlassCard';
import { CALENDLY_SHORT_URL, TESTIMONIALS } from '../lib/constants';
import { Star, Quote } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function WelcomePage() {
  return (
    <main className="min-h-screen bg-fundherz-dark">
      {/* Minimal header */}
      <div className="flex items-center justify-between px-6 py-4 md:px-12">
        <a href="/" className="font-heading text-lg font-bold text-white">
          Fundherz
        </a>
        <a
          href={CALENDLY_SHORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-full bg-fundherz-accent px-4 py-1.5 text-sm font-semibold text-fundherz-dark"
        >
          Prendre rendez-vous
          <ArrowRight size={14} />
        </a>
      </div>

      {/* Hero condensed */}
      <section className="relative px-6 py-16 md:px-12 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-glow-radial-lg" />
        <motion.div
          className="relative z-10 mx-auto max-w-3xl text-center"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-fundherz-card-border bg-fundherz-card/40 px-4 py-1.5 text-xs text-white/60">
            <TrendingUp size={14} className="text-fundherz-accent" />
            Suite a notre echange
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-3xl font-bold leading-tight text-white md:text-5xl"
          >
            Votre levee de fonds{' '}
            <span className="text-gradient">commence ici</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-lg text-base text-white/50 md:text-lg"
          >
            Simulez votre financement, estimez vos commissions et prenez rendez-vous en 2 minutes.
          </motion.p>
        </motion.div>
      </section>

      {/* Simulator */}
      <FundingSimulator />

      {/* 2 Testimonials */}
      <section className="bg-fundherz-darker px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {TESTIMONIALS.slice(0, 2).map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-6">
                <Quote size={20} className="mb-2 text-fundherz-accent/30" />
                <p className="text-sm leading-relaxed text-white/70">"{t.quote}"</p>
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={10} className="fill-fundherz-accent text-fundherz-accent" />
                  ))}
                </div>
                <div className="mt-2 text-xs text-white/40">
                  {t.author} — {t.role}, {t.company} — {t.amount} en {t.duration}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-16 text-center md:px-12">
        <h2 className="font-heading text-2xl font-bold text-white md:text-3xl">
          Pret a discuter de votre projet ?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/50">
          15 minutes pour comprendre vos besoins et vous proposer une strategie.
        </p>
        <a
          href={CALENDLY_SHORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-fundherz-accent px-8 py-3.5 font-semibold text-fundherz-dark transition-transform hover:scale-105"
        >
          Prendre rendez-vous (15 min)
          <ArrowRight size={16} />
        </a>
      </section>
    </main>
  );
}
