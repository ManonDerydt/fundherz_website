import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import SectionHeading from '../ui/SectionHeading';
import { TESTIMONIALS } from '../../lib/constants';

export default function Testimonials() {
  return (
    <section className="bg-fundherz-darker px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Ce que disent nos clients"
          subtitle="Des fondateurs qui ont boucle leur levee avec Fundherz."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            >
              <GlassCard className="flex h-full flex-col p-6">
                <Quote size={24} className="mb-3 text-fundherz-accent/30" />
                <p className="flex-1 text-sm leading-relaxed text-white/70">
                  "{t.quote}"
                </p>
                <div className="mt-5 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={12} className="fill-fundherz-accent text-fundherz-accent" />
                  ))}
                </div>
                <div className="mt-3 border-t border-white/5 pt-3">
                  <div className="font-heading text-sm font-semibold text-white">
                    {t.author}
                  </div>
                  <div className="text-xs text-white/40">
                    {t.role}, {t.company}
                  </div>
                  <div className="mt-1 flex gap-3 text-xs text-fundherz-accent/70">
                    <span>{t.amount} leves</span>
                    <span>en {t.duration}</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
