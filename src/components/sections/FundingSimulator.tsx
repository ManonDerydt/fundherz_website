import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calculator } from 'lucide-react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from 'recharts';
import GlassCard from '../ui/GlassCard';
import SectionHeading from '../ui/SectionHeading';
import { CALENDLY_URL, formatEUR } from '../../lib/constants';
import { insertSimulatorLead } from '../../lib/supabase';
import { useUTMParams } from '../../hooks/useUTMParams';

const TYPES = ['Dilutif', 'Non-Dilutif', 'Mixte'] as const;

// Fonction pour calculer la commission décroissante
function calculateCommission(amount: number) {
  const minAmount = 500_000;
  const maxAmount = 10_000_000;
  const maxRate = 0.06; // 6% à 500k
  const minRate = 0.03; // 3% à 10M

  if (amount <= minAmount) return amount * maxRate;
  if (amount >= maxAmount) return amount * minRate;

  // Linéaire entre maxRate et minRate
  const rate = maxRate - ((amount - minAmount) / (maxAmount - minAmount)) * (maxRate - minRate);
  return amount * rate;
}

// Timeline pour le graphique (progression sur 6 mois)
function generateTimeline(amount: number) {
  const steps = 6;
  const timeline = [];
  for (let i = 0; i < steps; i++) {
    const progress = i / (steps - 1); // 0 → 1
    const currentAmount = amount * progress;
    timeline.push({
      name: `M${i + 1}`,
      value: currentAmount,
      commission: calculateCommission(currentAmount),
    });
  }
  return timeline;
}

export default function FundingSimulator() {
  const [amount, setAmount] = useState(1_000_000);
  const [type, setType] = useState<(typeof TYPES)[number]>('Dilutif');
  const utm = useUTMParams();

  const timeline = useMemo(() => generateTimeline(amount), [amount]);

  const commissionMin = calculateCommission(amount); // à 500k→6% → à 10M→3%
  const commissionMax = calculateCommission(amount); // ici on ne fait pas de min/max séparé

  const handleCTA = async () => {
    await insertSimulatorLead({
      amount,
      funding_type: type,
      utm_source: utm.utm_source,
      utm_medium: utm.utm_medium,
      utm_campaign: utm.utm_campaign,
    });
    window.open(CALENDLY_URL, '_blank');
  };

  return (
    <section id="simulateur" className="bg-fundherz-darker px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Simulez votre levée"
          subtitle="Estimez votre commission et visualisez le calendrier prévisionnel de votre financement."
        />

        <GlassCard className="mx-auto max-w-4xl p-6 md:p-10" hover={false}>
          <div className="grid gap-10 md:grid-cols-2">
            {/* Inputs */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white/60">
                Montant visé
              </label>
              <div className="mb-2 font-heading text-3xl font-bold text-white">
                {formatEUR(amount)}
              </div>
              <input
                type="range"
                min={500_000}
                max={10_000_000}
                step={100_000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="slider mb-8 w-full accent-fundherz-accent"
                aria-label="Montant de la levée"
                aria-valuemin={500000}
                aria-valuemax={10000000}
                aria-valuenow={amount}
              />

              <label className="mb-3 block text-sm font-medium">
                Type de financement
              </label>
              <div className="flex gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                      type === t
                        ? 'bg-[#7bf2ff] text-fundherz-dark'
                        : 'border border-white/10 text-white/50 hover:border-white/20 hover:text-white/80'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-white/5 p-4">
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <Calculator size={14} className="text-fundherz-accent" />
                  Commission estimée
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={amount}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="mt-1 font-heading text-xl font-bold text-white"
                  >
                    {formatEUR(commissionMin)}
                  </motion.div>
                </AnimatePresence>
                <p className="mt-2 text-xs text-white/30">
                  Commission progressive : 6% à 500k€, décroissante jusqu'à 3% à 10M€.
                </p>
              </div>
            </div>

            {/* Output / Chart */}
            <div className="flex flex-col">
              <div className="mb-2 text-sm font-medium text-white/60">
                Calendrier prévisionnel
              </div>
              <div className="flex-1 min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={timeline}>
                    <defs>
                      <linearGradient id="simGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00e8ff" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#00e8ff" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="name"
                      tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: '#1a1a1f',
                        border: '1px solid rgba(168,247,255,0.15)',
                        borderRadius: 12,
                        color: '#fff',
                        fontSize: 12,
                      }}
                      formatter={(value: number, name: string) => [`${formatEUR(value)}`, name]}
                    />
                    <Area
                      type="monotone"
                      dataKey="commission"
                      stroke="#7bf2ff"
                      strokeWidth={2}
                      fill="url(#simGrad)"
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <button
                onClick={handleCTA}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#7bf2ff] px-6 py-3.5 font-semibold text-fundherz-dark transition-transform hover:scale-[1.02]"
              >
                Obtenir une estimation détaillée
                <ArrowRight size={16} />
              </button>
              <p className="mt-2 text-center text-xs text-white/30">
                Échange gratuit de 30 minutes, sans engagement
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}