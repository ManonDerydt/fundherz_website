import { motion } from 'framer-motion';
import { Search, Target, Rocket, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const ICONS = { Search, Target, Rocket, CheckCircle2 };

const STEPS = [
  {
    icon: 'Search' as const,
    title: 'Diagnostic',
    description: 'Analyse de votre projet, marche et besoins de financement',
  },
  {
    icon: 'Target' as const,
    title: 'Strategie',
    description: 'Elaboration du plan de financement optimal et preparation du dossier',
  },
  {
    icon: 'Rocket' as const,
    title: 'Execution',
    description: 'Mise en relation avec investisseurs et montage complet du dossier',
  },
  {
    icon: 'CheckCircle2' as const,
    title: 'Closing',
    description: 'Negociation finale et securisation du financement',
  },
];

export default function ProcessTimeline() {
  return (
    <section id="processus" className="bg-fundherz-dark px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          title="Comment ca marche"
          subtitle="Un processus structure en 4 etapes pour securiser votre financement."
        />

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-10 hidden h-[2px] md:block">
            <motion.div
              className="h-full bg-gradient-to-r from-fundherz-accent/0 via-fundherz-accent/40 to-fundherz-accent/0"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
            />
          </div>

          {/* Connecting line (mobile) */}
          <div className="absolute bottom-0 left-10 top-0 w-[2px] md:hidden">
            <motion.div
              className="h-full bg-gradient-to-b from-fundherz-accent/40 to-fundherz-accent/0"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
              style={{ transformOrigin: 'top' }}
            />
          </div>

          <div className="grid gap-8 md:grid-cols-4 md:gap-6">
            {STEPS.map((step, i) => {
              const Icon = ICONS[step.icon];
              return (
                <motion.div
                  key={step.title}
                  className="relative flex gap-4 md:flex-col md:items-center md:text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                >
                  <div className="relative z-10 flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl border border-fundherz-card-border bg-fundherz-card">
                    <Icon size={28} className="text-fundherz-accent" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-fundherz-accent text-[10px] font-bold text-fundherz-dark">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-1 text-sm text-white/50">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
