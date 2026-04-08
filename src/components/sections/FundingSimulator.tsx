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

function generateTimeline(amount: number) {
  const base = amount * 0.15;
  return [
    { name: 'M1', value: 0 },
    { name: 'M2', value: base * 0.2 },
    { name: 'M3', value: base * 0.5 },
    { name: 'M4', value: base * 0.8 },
    { name: 'M5', value: base * 0.95 },
    { name: 'M6', value: amount },
  ];
}

export default function FundingSimulator() {
  const [amount, setAmount] = useState(1_000_000);
  const [type, setType] = useState<(typeof TYPES)[number]>('Dilutif');
  const utm = useUTMParams();

  const commissionMin = amount * 0.02;
  const commissionMax = amount * 0.06;
  const timeline = useMemo(() => generateTimeline(amount), [amount]);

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
          title="Simulez votre levee"
          subtitle="Estimez votre commission et visualisez le calendrier previsionnel de votre financement."
        />

        <GlassCard className="mx-auto max-w-4xl p-6 md:p-10" hover={false}>
          <div className="grid gap-10 md:grid-cols-2">
            {/* Inputs */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white/60">
                Montant vise
              </label>
              <div className="mb-2 font-heading text-3xl font-bold text-fundherz-cyan">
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
                aria-label="Montant de la levee"
                aria-valuemin={500000}
                aria-valuemax={10000000}
                aria-valuenow={amount}
              />

              <label className="mb-3 block text-sm font-medium text-white/60">
                Type de financement
              </label>
              <div className="flex gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                      type === t
                        ? 'bg-fundherz-accent text-fundherz-dark'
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
                  Commission estimee
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={amount}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="mt-1 font-heading text-xl font-bold text-white"
                  >
                    {formatEUR(commissionMin)} — {formatEUR(commissionMax)}
                  </motion.div>
                </AnimatePresence>
                <p className="mt-2 text-xs text-white/30">
                  Uniquement en cas de succes. 2% a 6% selon le dossier.
                </p>
              </div>
            </div>

            {/* Output / Chart */}
            <div className="flex flex-col">
              <div className="mb-2 text-sm font-medium text-white/60">
                Calendrier previsionnel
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
                      formatter={(value: number) => [formatEUR(value), 'Obtenu']}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#00e8ff"
                      strokeWidth={2}
                      fill="url(#simGrad)"
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <button
                onClick={handleCTA}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-fundherz-accent px-6 py-3.5 font-semibold text-fundherz-dark transition-transform hover:scale-[1.02]"
              >
                Obtenir une estimation detaillee
                <ArrowRight size={16} />
              </button>
              <p className="mt-2 text-center text-xs text-white/30">
                Echange gratuit de 30 minutes, sans engagement
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
