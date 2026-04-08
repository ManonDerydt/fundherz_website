import { motion } from 'framer-motion';
import { TrendingUp, Landmark, Layers } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const TYPES = [
  {
    icon: TrendingUp,
    title: 'Financement Dilutif',
    description: 'Equity, capital-risque et investisseurs strategiques.',
    items: ['Business Angels', 'Fonds VC (Venture Capital)', 'Rounds Seed & Serie A', 'Structuration de la levee'],
    span: true,
  },
  {
    icon: Landmark,
    title: 'Financement Non-Dilutif',
    description: 'Subventions, aides et prets sans dilution.',
    items: ['Subventions publiques', "Prets d'honneur", 'Prets bancaires', "Aides a l'innovation"],
    span: false,
  },
  {
    icon: Layers,
    title: 'Financement Mixte',
    description: 'La combinaison optimale pour maximiser votre levee.',
    items: ['Strategie hybride', 'Optimisation de dilution', 'Plan de financement global', 'Sequencement optimal'],
    span: false,
  },
];

export default function FundingTypes() {
  return (
    <section id="expertises" className="bg-fundherz-dark px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Nos Expertises"
          subtitle="Trois axes de financement pour couvrir tous vos besoins, de la subvention au capital-risque."
        />

        <div className="grid gap-4 md:grid-cols-2 md:grid-rows-2">
          {TYPES.map((type, i) => (
            <GlassCard
              key={type.title}
              className={`p-6 md:p-8 ${type.span ? 'md:row-span-2' : ''}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="mb-4 inline-flex rounded-xl bg-fundherz-accent/10 p-3">
                  <type.icon size={24} className="text-fundherz-accent" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white md:text-2xl">
                  {type.title}
                </h3>
                <p className="mt-2 text-sm text-white/50">{type.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {type.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-white/70">
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-fundherz-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
