import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function CTA() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.5 });

  return (
    <div ref={elementRef} className="bg-fundherz-green px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'linear-gradient(135deg, transparent 20%, rgba(255, 255, 255, 0.4) 50%, transparent 80%)',
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2
          className={`Title text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-4 sm:mb-6 leading-tight transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
         Donnez à votre projet le moyen de ses ambitions
        </h2>

      <a
        href="https://calendly.com/contact-fundherz/30min"
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-10 inline-flex items-center gap-2 sm:gap-3 bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-gray-800 transition-all mb-4 sm:mb-6 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionDelay: '200ms', transitionDuration: '1000ms' }}
      >
        Se lancer
        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </a>

        <p
          className={`text-xs sm:text-sm text-black/70 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
        
        </p>
      </div>
    </div>
  );
}
