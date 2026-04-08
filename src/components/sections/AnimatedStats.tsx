import AnimatedCounter from '../ui/AnimatedCounter';
import { STATS } from '../../lib/constants';

export default function AnimatedStats() {
  return (
    <section id="resultats" className="relative bg-fundherz-dark px-6 py-20 md:px-12 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-glow-radial" />
      <div className="relative z-10 mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
        {STATS.map((stat) => (
          <AnimatedCounter
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  );
}
