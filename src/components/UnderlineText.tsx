import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight } from 'lucide-react';

export default function UnderlineText() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.5 });

  return (
    <div ref={elementRef} className="">
      {/* <div className="max-w-7xl mx-auto text-center relative z-10">
        <h2
          className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-black mb-8 sm:mb-12 leading-tight transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Alors{' '}
          <span className="relative inline-block mx-1 sm:mx-2">
            <img
              src="https://images.pexels.com/photos/7504837/pexels-photo-7504837.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
              alt="Relaxed person"
              className="inline-block w-20 h-14 sm:w-28 sm:h-20 md:w-36 md:h-24 lg:w-48 lg:h-32 object-cover rounded-2xl sm:rounded-3xl align-middle"
            />
          </span>{' '}
          Section 3<br />
          Levez !
        </h2>

        <button
          className={`inline-flex items-center gap-0 bg-black text-white pl-2 pr-6 py-2.5 sm:pl-3 sm:pr-8 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-gray-800 transition-all ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '400ms', transitionDuration: '1000ms' }}
        >
          <span className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-fundherz-green rounded-full mr-2 sm:mr-3">
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
          </span>
          Se lancer
        </button>
      </div> */}
    </div>
  );
}
