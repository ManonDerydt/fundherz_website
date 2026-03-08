import { ArrowRight, ArrowUp, ArrowDown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';


export default function Performance() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.5 });
  
  return (
    <section className="bg-white min-h-screen" id="model"  ref={elementRef}>
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}

        <div className="text-center mb-12">
        
        </div>


        {/* CARD */}

        <div className="bg-[#101012] rounded-3xl p-8 md:p-12">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

            {/* LEFT VISUAL */}

            <div className="flex items-center justify-center">

              <div className="relative">

                <div className="absolute inset-0 bg-fundherz-green/30 rounded-full blur-3xl"></div>

                <div className="relative w-64 h-64 bg-[#a6f8ff] rounded-full flex items-center justify-center">

                  <span className="text-[#101012] text-6xl font-bold">
                    2-6%
                  </span>

                </div>

              </div>

            </div>


            {/* RIGHT CONTENT */}

            <div className="flex flex-col justify-center">

              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white">
                Notre commission s'adapte à votre levée de fonds.
              </h3>

              <p className="text-base mb-6 leading-relaxed text-white">
                Nous croyons que notre réussite doit être
                alignée avec la vôtre. Notre commission varie entre
                <strong> 2% et 6% </strong> selon le financement obtenu et la
                complexité du dossier.
              </p>

              <p className="text-base mb-6 leading-relaxed text-white">
                Vous ne payez une commission que si le financement est obtenu.
                Notre objectif : structurer les bons financements
                pour accélérer la croissance de votre entreprise.
              </p>


              {/* EXAMPLES */}

              <div className="mb-8">
 
                <p className="font-semibold mb-4 text-white">
                  Exemple pour un financement de 500 000€
                </p>

                <div className="space-y-3">

                  <div className="bg-white rounded-xl p-4 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                      <div className="w-8 h-8 bg-fundherz-green rounded-full flex items-center justify-center">
                        <ArrowUp className="w-4 h-4 text-black" />
                      </div>

                      <span className="text-sm">
                        Commission à 2%
                      </span>

                    </div>

                    <span className="bg-fundherz-green text-black px-4 py-2 rounded-full font-bold text-sm">
                      10 000€
                    </span>

                  </div>


                  <div className="bg-white rounded-xl p-4 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                      <div className="w-8 h-8 bg-fundherz-green rounded-full flex items-center justify-center">
                        <ArrowDown className="w-4 h-4 text-black" />
                      </div>

                      <span className="text-sm">
                        Commission à 6%
                      </span>

                    </div>

                    <span className="bg-fundherz-green text-black px-4 py-2 rounded-full font-bold text-sm">
                      30 000€
                    </span>

                  </div>

                </div>

              </div>


              {/* CTA */}

              <a
                href="https://calendly.com/contact-fundherz/30min"
                target="_blank"
                rel="noopener noreferrer"
                className='text-black inline-flex items-center gap-2 bg-[#a6f8ff] px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors self-start'
                style={{ transitionDelay: '200ms', transitionDuration: '1000ms' }}
              >
                Voir plus
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

            </div>

          </div>

        </div>


        {/* FOOTNOTE */}

        <p className="text-xs text-gray-500 mt-6 text-center">
          La commission Fundherz varie entre 2% et 6% selon la nature du financement,
          la complexité du dossier et les partenaires impliqués.
        </p>

      </div>
    </section>
  );
}