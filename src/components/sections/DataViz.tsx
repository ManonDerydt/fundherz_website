import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { QUARTERLY_DATA, FUNDING_TYPE_DATA } from '../../lib/constants';
import { useGSAPContext, gsap } from '../../hooks/useGSAP';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-fundherz-card-border bg-fundherz-card px-3 py-2 text-xs text-white shadow-lg">
      <p className="text-white/50">{label}</p>
      <p className="font-semibold text-fundherz-cyan">{payload[0].value}M&euro;</p>
    </div>
  );
};

export default function DataViz() {
  const containerRef = useGSAPContext(() => {
    // Parallax: left chart rises slightly faster than right
    gsap.to('.dataviz-left', {
      y: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.dataviz-grid',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
    gsap.to('.dataviz-right', {
      y: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.dataviz-grid',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Cards reveal with scale
    gsap.fromTo(
      '.dataviz-card',
      { opacity: 0, y: 40, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.dataviz-grid',
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Badge shimmer effect
    gsap.fromTo(
      '.dataviz-badge',
      { backgroundPosition: '-200% center' },
      {
        backgroundPosition: '200% center',
        duration: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: '.dataviz-grid',
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  return (
    <div></div>
    // <section ref={containerRef} className="bg-fundherz-dark px-6 py-20 md:px-12 md:py-28">
    //   <div className="mx-auto max-w-6xl">
    //     <SectionHeading
    //       title="Des resultats concrets"
    //       subtitle="Des chiffres qui parlent, une croissance trimestre apres trimestre."
    //     />

    //     <div className="dataviz-grid grid gap-6 md:grid-cols-2">
    //       {/* Area Chart */}
    //       <div className="dataviz-left">
    //         <GlassCard className="dataviz-card p-6" hover={false}>
    //           <div className="mb-1 flex items-center justify-between">
    //             <h3 className="font-heading text-base font-semibold text-white">
    //               Montants leves par trimestre
    //             </h3>
    //             <span
    //               className="dataviz-badge rounded-full bg-fundherz-accent/10 px-2.5 py-0.5 text-xs font-semibold text-fundherz-accent"
    //               style={{
    //                 backgroundImage: 'linear-gradient(110deg, transparent 33%, rgba(0,232,255,0.15) 50%, transparent 66%)',
    //                 backgroundSize: '200% 100%',
    //               }}
    //             >
    //               +42% YoY
    //             </span>
    //           </div>
    //           <p className="mb-4 text-xs text-white/40">En millions d'euros</p>

    //           <div className="h-64">
    //             <ResponsiveContainer width="100%" height="100%">
    //               <AreaChart data={QUARTERLY_DATA}>
    //                 <defs>
    //                   <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
    //                     <stop offset="0%" stopColor="#00e8ff" stopOpacity={0.25} />
    //                     <stop offset="100%" stopColor="#00e8ff" stopOpacity={0} />
    //                   </linearGradient>
    //                 </defs>
    //                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
    //                 <XAxis
    //                   dataKey="name"
    //                   tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }}
    //                   axisLine={false}
    //                   tickLine={false}
    //                 />
    //                 <YAxis
    //                   tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }}
    //                   axisLine={false}
    //                   tickLine={false}
    //                   tickFormatter={(v) => `${v}M`}
    //                 />
    //                 <Tooltip content={<CustomTooltip />} />
    //                 <Area
    //                   type="monotone"
    //                   dataKey="value"
    //                   stroke="#00e8ff"
    //                   strokeWidth={2.5}
    //                   fill="url(#areaGrad)"
    //                   animationDuration={2000}
    //                 />
    //               </AreaChart>
    //             </ResponsiveContainer>
    //           </div>
    //         </GlassCard>
    //       </div>

    //       {/* Bar Chart */}
    //       <div className="dataviz-right">
    //         <GlassCard className="dataviz-card p-6" hover={false}>
    //           <h3 className="mb-1 font-heading text-base font-semibold text-white">
    //             Repartition par type de financement
    //           </h3>
    //           <p className="mb-4 text-xs text-white/40">Pourcentage des dossiers</p>

    //           <div className="h-64">
    //             <ResponsiveContainer width="100%" height="100%">
    //               <BarChart data={FUNDING_TYPE_DATA} layout="vertical" barCategoryGap="30%">
    //                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
    //                 <XAxis
    //                   type="number"
    //                   tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }}
    //                   axisLine={false}
    //                   tickLine={false}
    //                   tickFormatter={(v) => `${v}%`}
    //                 />
    //                 <YAxis
    //                   type="category"
    //                   dataKey="name"
    //                   tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
    //                   axisLine={false}
    //                   tickLine={false}
    //                   width={90}
    //                 />
    //                 <Tooltip
    //                   contentStyle={{
    //                     background: '#1a1a1f',
    //                     border: '1px solid rgba(168,247,255,0.15)',
    //                     borderRadius: 12,
    //                     color: '#fff',
    //                     fontSize: 12,
    //                   }}
    //                   formatter={(value: number) => [`${value}%`, 'Part']}
    //                 />
    //                 <Bar dataKey="value" radius={[0, 8, 8, 0]} animationDuration={1500}>
    //                   {FUNDING_TYPE_DATA.map((entry, i) => (
    //                     <Cell key={i} fill={entry.fill} />
    //                   ))}
    //                 </Bar>
    //               </BarChart>
    //             </ResponsiveContainer>
    //           </div>
    //         </GlassCard>
    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
}
