import { ArrowRight, Check } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import  img1  from '../../public/headertest1.png';
import  img2  from '../../public/TestImg3.png';

export default function Hero() {
  const { elementRef: leftRef, isVisible: leftVisible } = useScrollAnimation();
  const { elementRef: rightRef, isVisible: rightVisible } = useScrollAnimation({ delay: 200 });

  return (
    <div className="relative min-h-screen overflow-hidden pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-[#D6FFFC]">
      {/* Thick green stroke in hero */}
      <svg
  className="absolute top-1/3 left-0 w-full h-64 pointer-events-none"
  viewBox="0 0 1440 300"
  preserveAspectRatio="none"
  style={{ zIndex: 1 }}
>
  <path
    d="M0,150 C240,40 480,260 720,150 C960,40 1200,260 1440,150"
    stroke="#00e8ff"
    strokeWidth="240"
    fill="none"
    strokeLinecap="round"
    opacity="0.6"
    style={{
      strokeDasharray: 2000,
      strokeDashoffset: 2000,
      animation: "draw 2s ease-out forwards"
    }}
  />
</svg>
      <div className="relative max-w-7xl mx-auto" style={{ zIndex: 10 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 xl:gap-20 items-center">
          <div
            ref={leftRef}
            className={`space-y-6 sm:space-y-8 transition-all duration-1000 ${
              leftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black leading-tight mt-20 main-title">
              Transformez votre vision en financement.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-black leading-relaxed max-w-xl">
              On vous accompagne pour obtenir les bons financements au bon moment, quel que soit le type de levée.
            </p>

            <div>
              <a  href="https://calendly.com/contact-fundherz/30min"
        target="_blank">
                <button className="flex items-center gap-2 bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                Simuler
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              </a>
             
            </div>
          </div>

          <div
            ref={rightRef}
            className={`relative transition-all duration-1000 ${
              rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative max-w-md ml-auto">
              <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl mt-20">
                <div className="relative">
                  <img
                    src={img2}
                    alt="Family happiness"
                    className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-[2.5rem]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
