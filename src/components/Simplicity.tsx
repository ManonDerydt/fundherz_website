import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight } from 'lucide-react';

export default function Simplicity() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.5 });

  return (
    <div
      id="section2"
      ref={elementRef}
      className="relative min-h-screen bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 overflow-hidden"
    >

      {/* VAGUE */}

      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ zIndex: 1 }}
      >
        <path
          d="M -100 250
             Q 200 200, 400 300
             T 800 450
             Q 1000 500, 1200 450
             T 1540 650"
          stroke="#00e8ff"
          strokeWidth="180"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.6"

          /* ANIMATION */

          style={{
            strokeDasharray: 3000,
            strokeDashoffset: isVisible ? 0 : 3000,
            transition: 'stroke-dashoffset 2s ease-out'
          }}
        />
      </svg>

      {/* CONTENU */}

      <div className="relative z-10 max-w-7xl w-full text-center">

        <h2
          className={`Title text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-4 sm:mb-6 max-w-4xl mx-auto leading-tight transition-all duration-1000 delay-400 px-4 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Tout n'est pas bon dans le jargon.
        </h2>

        <p
          className={`text-sm sm:text-base lg:text-lg text-gray-700 mb-8 sm:mb-10 max-w-2xl mx-auto transition-all duration-1000 delay-600 px-4 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Fini le casse-tête du financement. Chez Fundherz, on transforme la complexité en opportunités concrètes.
        </p>

        <a
         href="https://calendly.com/contact-fundherz/30min"
        target="_blank"
          className={`bg-[#101012] inline-flex items-center gap-2 bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-gray-800 transition-all ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '800ms', transitionDuration: '1000ms' }}
        >
          Découvrir
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </a>

  

      </div>
    </div>
  );
}