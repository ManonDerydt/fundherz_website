import { Star, Quote } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import SectionHeading from '../ui/SectionHeading';
import { TESTIMONIALS } from '../../lib/constants';
import { useGSAPContext, gsap } from '../../hooks/useGSAP';

export default function Testimonials() {
  const containerRef = useGSAPContext(() => {
    // Cards stagger with subtle scale + y reveal
    gsap.fromTo(
      '.testimonial-card',
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Parallax: cards move at slightly different rates
    gsap.utils.toArray<HTMLElement>('.testimonial-card').forEach((el, i) => {
      const offset = [-10, -20, -10][i % 3];
      gsap.to(el, {
        y: offset,
        ease: 'none',
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    // Quote marks rotate subtly on scroll
    gsap.to('.testimonial-quote', {
      rotate: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: '.testimonials-grid',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Stars stagger after card reveal
    gsap.fromTo(
      '.testimonial-stars',
      { opacity: 0, x: -10 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.15,
        duration: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 65%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  return (
    <div></div>
    // <section ref={containerRef} className="bg-fundherz-darker px-6 py-20 md:px-12 md:py-28">
    //   <div className="mx-auto max-w-6xl">
    //     <SectionHeading
    //       title="Ce que disent nos clients"
    //       subtitle="Des fondateurs qui ont boucle leur levee avec Fundherz."
    //     />

    //     <div className="testimonials-grid grid gap-4 md:grid-cols-3">
    //       {TESTIMONIALS.map((t) => (
    //         <div key={t.author} className="testimonial-card" style={{ opacity: 0 }}>
    //           <GlassCard className="flex h-full flex-col p-6" hover={false}>
    //             <Quote size={24} className="testimonial-quote mb-3 text-fundherz-accent/30" />
    //             <p className="flex-1 text-sm leading-relaxed text-white/70">
    //               "{t.quote}"
    //             </p>
    //             <div className="testimonial-stars mt-5 flex items-center gap-1">
    //               {Array.from({ length: 5 }).map((_, j) => (
    //                 <Star key={j} size={12} className="fill-fundherz-accent text-fundherz-accent" />
    //               ))}
    //             </div>
    //             <div className="mt-3 border-t border-white/5 pt-3">
    //               <div className="font-heading text-sm font-semibold text-white">
    //                 {t.author}
    //               </div>
    //               <div className="text-xs text-white/40">
    //                 {t.role}, {t.company}
    //               </div>
    //               <div className="mt-1 flex gap-3 text-xs text-fundherz-accent/70">
    //                 <span>{t.amount} leves</span>
    //                 <span>en {t.duration}</span>
    //               </div>
    //             </div>
    //           </GlassCard>
    //         </div>
    //       ))}
    //     </div>
    //   </div>
    // </section>
  );
}
