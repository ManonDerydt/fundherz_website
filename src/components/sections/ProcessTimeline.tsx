import { Search, Target, Rocket, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { useGSAPContext, gsap } from '../../hooks/useGSAP';

const ICONS = { Search, Target, Rocket, CheckCircle2 };

const STEPS = [
  {
    icon: 'Search' as const,
    title: 'Diagnostic',
    description: 'Analyse de votre projet, marche et besoins de financement',
  },
  {
    icon: 'Target' as const,
    title: 'Strategie',
    description: 'Elaboration du plan de financement optimal et preparation du dossier',
  },
  {
    icon: 'Rocket' as const,
    title: 'Execution',
    description: 'Mise en relation avec investisseurs et montage complet du dossier',
  },
  {
    icon: 'CheckCircle2' as const,
    title: 'Closing',
    description: 'Negociation finale et securisation du financement',
  },
];

export default function ProcessTimeline() {
  const containerRef = useGSAPContext(() => {
    // Scrub the connecting line width with scroll
    gsap.fromTo(
      '.process-line-fill',
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 70%',
          end: 'top 25%',
          scrub: 1,
        },
      }
    );

    // Mobile vertical line scrub
    gsap.fromTo(
      '.process-line-fill-v',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 70%',
          end: 'bottom 50%',
          scrub: 1,
        },
      }
    );

    // Stagger step cards as scroll progresses
    gsap.fromTo(
      '.process-step',
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.15,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 65%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Icon boxes: subtle glow intensifies per step
    gsap.fromTo(
      '.process-icon-box',
      { boxShadow: '0 0 0 rgba(0,232,255,0)' },
      {
        boxShadow: '0 0 20px rgba(0,232,255,0.15)',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 60%',
          end: 'top 20%',
          scrub: 1,
        },
      }
    );
  });

  return (
    <section ref={containerRef} id="processus" className="bg-fundherz-dark px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          title="Comment ca marche"
          subtitle="Un processus structure en 4 etapes pour securiser votre financement."
        />

        <div className="process-grid relative">
          {/* Connecting line (desktop) — GSAP scrub target */}
          <div className="absolute left-0 right-0 top-10 hidden h-[2px] overflow-hidden md:block">
            <div
              className="process-line-fill h-full bg-gradient-to-r from-fundherz-accent/60 via-fundherz-accent to-fundherz-accent/60"
              style={{ transformOrigin: 'left', scaleX: 0 }}
            />
          </div>

          {/* Connecting line (mobile) — GSAP scrub target */}
          <div className="absolute bottom-0 left-10 top-0 w-[2px] overflow-hidden md:hidden">
            <div
              className="process-line-fill-v h-full bg-gradient-to-b from-fundherz-accent to-fundherz-accent/0"
              style={{ transformOrigin: 'top', scaleY: 0 }}
            />
          </div>

          <div className="grid gap-8 md:grid-cols-4 md:gap-6">
            {STEPS.map((step, i) => {
              const Icon = ICONS[step.icon];
              return (
                <div
                  key={step.title}
                  className="process-step relative flex gap-4 md:flex-col md:items-center md:text-center"
                  style={{ opacity: 0 }}
                >
                  <div className="process-icon-box relative z-10 flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl border border-fundherz-card-border bg-fundherz-card">
                    <Icon size={28} className="text-fundherz-accent" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-fundherz-accent text-[10px] font-bold text-fundherz-dark">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-1 text-sm text-white/50">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
