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
import { CALENDLY_URL, QUARTERLY_DATA } from '../../lib/constants';
import { useGSAPContext, gsap, ScrollTrigger } from '../../hooks/useGSAP';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
  const containerRef = useGSAPContext(() => {
    // Parallax floating shapes
    gsap.utils.toArray<HTMLElement>('.hero-shape').forEach((el, i) => {
      const speed = [0.15, 0.3, 0.2, 0.25][i % 4];
      gsap.to(el, {
        y: () => -window.innerHeight * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    // Hero content fades + scales down
    gsap.to('.hero-content', {
      alignItemps: 'center',
      opacity: 0,
      scale: 0.95,
      filter: 'blur(6px)',
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: '60% top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Glow intensifies then fades
    gsap.fromTo(
      '.hero-glow',
      { opacity: 0.4 },
      {
        opacity: 0.8,
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: '40% top',
          scrub: true,
        },
      }
    );

    // Headline words stagger reveal
    const words = gsap.utils.toArray<HTMLElement>('.hero-word');
    gsap.fromTo(
      words,
      { opacity: 0, y: 40, rotateX: -40 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.4,
      }
    );
  });

  return (
    <section
      ref={containerRef}
      className="hero-section relative min-h-screen overflow-hidden bg-fundherz-dark bg-grid-pattern bg-grid px-6 pt-28 pb-16 md:px-12 md:pt-36"
    >
      {/* === SVG de fond animé === */}
      <svg
        className="absolute top-1/3 left-0 w-full h-64 pointer-events-none z-10"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
      >
        <path
          d="M0,150 C240,40 480,260 720,150 C960,40 1200,260 1440,150"
          stroke="#007b87"
          strokeWidth="200"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="2000"
          strokeDashoffset="2000"
          style={{ animation: 'draw 2s ease-out forwards' }}
        />
      </svg>

      {/* Glow */}
      <div className="hero-glow pointer-events-none absolute inset-0 bg-glow-radial-lg" />

      {/* Floating shapes */}
      <div className="hero-shape pointer-events-none absolute left-[5%] top-[20%]">
        <svg width={120} height={120} viewBox="0 0 120 120">
          <circle
            cx={60}
            cy={60}
            r={56}
            fill="none"
            stroke="rgba(0,232,255,0.12)"
            strokeWidth={2}
          />
        </svg>
      </div>
      <div className="hero-shape pointer-events-none absolute right-[10%] top-[15%]">
        <svg width={40} height={40} viewBox="0 0 40 40">
          <circle cx={20} cy={20} r={18} fill="rgba(0,232,255,0.06)" />
        </svg>
      </div>
      <div className="hero-shape pointer-events-none absolute left-[15%] bottom-[20%]">
        <svg width={60} height={60} viewBox="0 0 60 60">
          <circle cx={30} cy={30} r={10} fill="rgba(0,232,255,0.12)" />
        </svg>
      </div>
      <div className="hero-shape pointer-events-none absolute right-[5%] bottom-[30%]">
        <svg width={80} height={80} viewBox="0 0 80 80">
          <circle
            cx={40}
            cy={40}
            r={36}
            fill="none"
            stroke="rgba(0,232,255,0.12)"
            strokeWidth={2}
          />
        </svg>
      </div>

      {/* Hero Content */}
      <motion.div
        className="hero-content items-center relative z-20 mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:gap-16"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {/* Left */}
        <div className="flex-1 pt-4 lg:pt-12">
          <motion.div
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-fundherz-card-border bg-fundherz-card/40 px-4 py-1.5 text-xs text-white/60"
          >
            <TrendingUp size={14} className="text-fundherz-accent" />
            Conseil en levee de fonds
          </motion.div>

          <h1
            className="font-heading text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl xl:text-7xl"
            style={{ perspective: '600px' }}
          >
            {'Transformez votre '.split(' ').map((word, i) => (
              <span key={i} className="hero-word inline-block" style={{ opacity: 0 }}>
                {word}&nbsp;
              </span>
            ))}
            <span className="hero-word inline-block text-gradient" style={{ opacity: 0 }}>
              vision
            </span>{' '}
            {'vision en financement.'.split(' ').map((word, i) => (
              <span key={`b${i}`} className="hero-word inline-block" style={{ opacity: 0 }}>
                {word}&nbsp;
              </span>
            ))}
          </h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-lg text-white leading-relaxed text-white md:text-lg">
            On vous accompagne pour obtenir les bons financements au bon moment, quel que soit le type de levée à partir de 500K€.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <a
              href="#simulateur"
              className="inline-flex items-center gap-2 rounded-full bg-[#7bf2ff] px-6 py-3 font-semibold text-fundherz-dark transition-transform hover:scale-105"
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

        {/* Right: Dashboard */}
        <motion.div variants={fadeUp} className="w-full max-w-md flex-shrink-0 lg:w-[420px]">
          <TiltCard className="p-6" maxDegree={6}>
            <div className="mb-4 flex items-center justify-between self-center">
              <span className="text-sm font-medium text-white/60">Performance trimestrielle</span>
              <span className="rounded-full bg-fundherz-accent/10 px-2.5 py-0.5 text-xs font-semibold text-[#7bf2ff]">
                +42%
              </span>
            </div>

            <div className="mb-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white/5 p-3 text-center">
                <div className="font-heading text-lg font-bold text-white">3M+</div>
                <div className="text-[10px] text-white/40">Leves</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3 text-center">
                <div className="font-heading text-lg font-bold text-fundherz-cyan">92%</div>
                <div className="text-[10px] text-white/40">Succes</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3 text-center">
                <div className="font-heading text-lg font-bold text-white">700K€</div>
                <div className="text-[10px] text-white/40">Mois moy.</div>
              </div>
            </div>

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
                      border: '1px solid rgba(51, 133, 142, 0.15)',
                      borderRadius: 12,
                      color: '#fff',
                      fontSize: 12,
                    }}
                    formatter={(value: number) => [`${value}M`, 'Montant']}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#7bf2ff"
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