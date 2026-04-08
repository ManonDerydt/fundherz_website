import { ArrowRight } from 'lucide-react';
import { CALENDLY_URL } from '../../lib/constants';
import { useGSAPContext, gsap } from '../../hooks/useGSAP';

export default function CTA() {
  const containerRef = useGSAPContext(() => {
    // Text split reveal on headline words
    gsap.fromTo(
      '.cta-word',
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cta-content',
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Subtitle and buttons stagger after headline
    gsap.fromTo(
      '.cta-fade',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.cta-content',
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Glow intensifies as section comes into view
    gsap.fromTo(
      '.cta-glow',
      { opacity: 0.2, scale: 0.8 },
      {
        opacity: 0.6,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.cta-content',
          start: 'top bottom',
          end: 'center center',
          scrub: 1,
        },
      }
    );

    // Floating shapes parallax
    gsap.utils.toArray<HTMLElement>('.cta-shape').forEach((el, i) => {
      gsap.to(el, {
        y: -(40 + i * 20),
        ease: 'none',
        scrollTrigger: {
          trigger: '.cta-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  });

  const headlineWords = ['Pret', 'a', 'lever', 'des', 'fonds', '?'];

  return (
    <section
      ref={containerRef}
      className="cta-section relative overflow-hidden bg-fundherz-dark px-6 py-24 md:px-12 md:py-32"
    >
      {/* Glow */}
      <div className="cta-glow pointer-events-none absolute inset-0 bg-glow-radial-lg" />

      {/* Floating shapes — GSAP parallax */}
      <div className="cta-shape pointer-events-none absolute -left-10 top-10">
        <svg width={140} height={140} viewBox="0 0 140 140">
          <circle cx={70} cy={70} r={66} fill="none" stroke="rgba(0,232,255,0.1)" strokeWidth={2} />
        </svg>
      </div>
      <div className="cta-shape pointer-events-none absolute right-20 top-20">
        <svg width={50} height={50} viewBox="0 0 50 50">
          <circle cx={25} cy={25} r={23} fill="rgba(0,232,255,0.04)" />
        </svg>
      </div>
      <div className="cta-shape pointer-events-none absolute bottom-10 right-10">
        <svg width={100} height={100} viewBox="0 0 100 100">
          <circle cx={50} cy={50} r={46} fill="none" stroke="rgba(0,232,255,0.08)" strokeWidth={2} />
        </svg>
      </div>

      <div className="cta-content relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
          {headlineWords.map((word, i) => (
            <span
              key={i}
              className={`cta-word inline-block ${
                ['lever', 'des', 'fonds'].includes(word) ? 'text-gradient' : ''
              }`}
              style={{ opacity: 0 }}
            >
              {word}{i < headlineWords.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
        </h2>
        <p className="cta-fade mx-auto mt-4 max-w-lg text-base text-white/50 md:text-lg" style={{ opacity: 0 }}>
          Donnez a votre projet le moyen de ses ambitions. Echange gratuit, sans engagement.
        </p>

        <div className="cta-fade mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ opacity: 0 }}>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-fundherz-accent px-8 py-3.5 font-semibold text-fundherz-dark transition-transform hover:scale-105"
          >
            Prendre rendez-vous
            <ArrowRight size={16} />
          </a>
          <a
            href="#simulateur"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-3.5 font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5"
          >
            Simuler
          </a>
        </div>
      </div>
    </section>
  );
}
