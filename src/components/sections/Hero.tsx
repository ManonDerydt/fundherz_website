import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import TiltCard from '../ui/TiltCard';
import FloatingShape from '../ui/FloatingShape';
import { CALENDLY_URL, QUARTERLY_DATA } from '../../lib/constants';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-fundherz-dark bg-grid-pattern bg-grid px-6 pt-28 pb-16 md:px-12 md:pt-36">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-0 bg-glow-radial-lg" />

      {/* Floating shapes */}
      <FloatingShape variant="ring" size={120} className="left-[5%] top-[20%]" delay={0} />
      <FloatingShape variant="circle" size={40} color="rgba(0,232,255,0.06)" className="right-[10%] top-[15%]" delay={1} />
      <FloatingShape variant="dot" size={60} className="left-[15%] bottom-[20%]" delay={2} />
      <FloatingShape variant="ring" size={80} className="right-[5%] bottom-[30%]" delay={0.5} />

      <motion.div
        className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {/* Left: Text */}
        <div className="flex-1 pt-4 lg:pt-12">
          <motion.div variants={fadeUp} className="mb-4 inline-flex items-center gap-2 rounded-full border border-fundherz-card-border bg-fundherz-card/40 px-4 py-1.5 text-xs text-white/60">
            <TrendingUp size={14} className="text-fundherz-accent" />
            Conseil en levee de fonds
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl xl:text-7xl"
          >
            Transformez votre{' '}
            <span className="text-gradient">vision</span> en financement.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-base leading-relaxed text-white/50 md:text-lg"
          >
            On vous accompagne pour obtenir les bons financements au bon moment,
            quel que soit le type de levee. A partir de 500K.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <a
              href="#simulateur"
              className="inline-flex items-center gap-2 rounded-full bg-fundherz-accent px-6 py-3 font-semibold text-fundherz-dark transition-transform hover:scale-105"
            >
              Simuler votre levee
              <ArrowRight size={16} />
            </a>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5"
            >
              Prendre rendez-vous
            </a>
          </motion.div>
        </div>

        {/* Right: Dashboard Card */}
        <motion.div variants={fadeUp} className="w-full max-w-md flex-shrink-0 lg:w-[420px]">
          <TiltCard className="p-6" maxDegree={6}>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-white/60">Performance trimestrielle</span>
              <span className="rounded-full bg-fundherz-accent/10 px-2.5 py-0.5 text-xs font-semibold text-fundherz-accent">
                +42%
              </span>
            </div>

            {/* Mini KPIs */}
            <div className="mb-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white/5 p-3 text-center">
                <div className="font-heading text-lg font-bold text-white">50M+</div>
                <div className="text-[10px] text-white/40">Leves</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3 text-center">
                <div className="font-heading text-lg font-bold text-fundherz-cyan">96%</div>
                <div className="text-[10px] text-white/40">Succes</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3 text-center">
                <div className="font-heading text-lg font-bold text-white">3.5</div>
                <div className="text-[10px] text-white/40">Mois moy.</div>
              </div>
            </div>

            {/* Chart */}
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={QUARTERLY_DATA}>
                  <defs>
                    <linearGradient id="heroGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00e8ff" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#00e8ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="name"
                    tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      background: '#1a1a1f',
                      border: '1px solid rgba(168,247,255,0.15)',
                      borderRadius: 12,
                      color: '#fff',
                      fontSize: 12,
                    }}
                    formatter={(value: number) => [`${value}M`, 'Montant']}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#00e8ff"
                    strokeWidth={2}
                    fill="url(#heroGradient)"
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </TiltCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
