import { Compass, BadgePercent, Users, Network } from 'lucide-react';
import TiltCard from '../ui/TiltCard';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';

const REASONS = [
  {
    icon: Compass,
    title: 'Expertise Multi-Financement',
    description: 'Dilutif, non-dilutif et mixte : on maitrise les trois axes pour trouver la strategie optimale.',
  },
  // {
  //   icon: BadgePercent,
  //   title: '100% Success Fee',
  //   description: 'Aucun frais fixe. Vous ne payez une commission que si le financement est obtenu.',
  // },
  {
    icon: Users,
    title: 'Accompagnement sur mesure',
    description: 'Du diagnostic au closing, un suivi personnalise par un interlocuteur dedie.',
  },
  {
    icon: Network,
    title: 'Reseau 500+ investisseurs',
    description: 'BAs, VCs, fonds institutionnels : un acces direct aux decision-makers.',
  },
];

export default function WhyUs() {
  return (
    <section className="bg-fundherz-dark px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Pourquoi Fundherz"
          subtitle="Un modele aligne sur vos interets, une expertise qui fait la difference."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 d-flex">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <TiltCard className="h-full p-6" maxDegree={6}>
                <div className="mb-4 inline-flex rounded-xl bg-fundherz-accent/10 p-3">
                  <reason.icon size={22} className="text-fundherz-accent" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{reason.description}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
