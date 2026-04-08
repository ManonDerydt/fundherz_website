import { useRef, useState, useEffect } from 'react';
import { useGSAPContext, gsap, ScrollTrigger } from '../../hooks/useGSAP';
import { STATS } from '../../lib/constants';

export default function AnimatedStats() {
  const [values, setValues] = useState(STATS.map(() => 0));
  const valuesRef = useRef(STATS.map(() => ({ val: 0 })));

  const containerRef = useGSAPContext(() => {
    // Scrub-linked counters: numbers progress with scroll position
    STATS.forEach((stat, i) => {
      gsap.to(valuesRef.current[i], {
        val: stat.value,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
          onUpdate: () => {
            setValues((prev) => {
              const next = [...prev];
              next[i] = Math.round(valuesRef.current[i].val);
              return next;
            });
          },
        },
      });
    });

    // Stagger labels fade-up
    gsap.fromTo(
      '.stat-label',
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Background glow pulses in sync
    gsap.fromTo(
      '.stats-glow',
      { opacity: 0.3 },
      {
        opacity: 0.7,
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );
  });

  return (
    <section
      ref={containerRef}
      id="resultats"
      className="relative bg-fundherz-dark px-6 py-20 md:px-12 md:py-28"
    >
      <div className="stats-glow pointer-events-none absolute inset-0 bg-glow-radial" />
      <div className="stats-grid relative z-10 mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
        {STATS.map((stat, i) => (
          <div key={stat.label} className="text-center">
            <span className="block font-heading text-4xl font-bold text-fundherz-cyan md:text-5xl lg:text-6xl">
              {values[i]}
              {stat.suffix}
            </span>
            <span className="stat-label mt-2 block text-sm text-white/50 md:text-base">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
