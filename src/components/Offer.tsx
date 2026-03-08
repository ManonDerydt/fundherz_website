import img from "../../public/secondTest3.png";
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.5 });


  return (

    <section className="bg-[#F5F6F8] py-32 px-8"  id="histoire"
      ref={elementRef}>
       

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* IMAGE */}

        <div className="relative">

          <img
            src={img}
            className="rounded-3xl shadow-lg object-cover w-full h-[420px]"
          />



        
        
        </div>


        {/* TEXTE */}

        <div className="max-w-xl">

          <h2 className="Title text-4xl md:text-5xl font-semibold leading-tight text-gray-900 " >

          
             Vous n’imaginez pas tout ce que vous pouvez lever, et vous épargner.
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">

            Nous combinons expertise financière et stratégie
            de financement pour identifier les meilleures
            opportunités : levées de fonds, dispositifs publics
            et financements hybrides.

          </p>

          <p className="mt-4 text-lg text-gray-600 leading-relaxed">

            Notre objectif : permettre aux
            entrepreneurs d’obtenir les bons financements
            au bon moment à partir de 500 000€.

          </p>

        </div>

      </div>

    </section>

  );
}

// import { ArrowRight, Check } from 'lucide-react';
// import { useScrollAnimation } from '../hooks/useScrollAnimation';
// import  secondImg  from '../../public/secondTest2.png';

// export default function Offer() {
//   const { elementRef: sectionRef, isVisible: sectionVisible } = useScrollAnimation();

//   return (
//     <div
//       id="section1"
//       ref={sectionRef}
//       className={`relative min-h-screen flex items-center justify-center -mt-32 transition-all duration-1000 ${
//         sectionVisible ? 'opacity-100' : 'opacity-0'
//       }`}
//     >
//       <div
//         className="mt-28 absolute inset-0 rounded-2xl sm:rounded-3xl lg:rounded-[40px] overflow-hidden"
//         style={{
//           backgroundImage: `url(${secondImg})`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           backgroundRepeat: 'no-repeat'
//         }}
//       >
//         <div className="absolute inset-0 bg-black/10" />
//       </div>

//       <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
    

//         <div className="text-center mb-8 sm:mb-12 lg:mb-16 pt-12 sm:pt-16">
//           <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4">
//             Une approche complète
//           </h2>
    
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
//           <div className="group relative bg-white rounded-2xl sm:rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all flex flex-col min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] overflow-hidden">
//             <div className="absolute inset-0 bg-fundherz-green transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
//             <div className="relative z-10 flex flex-col h-full">
//               <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black group-hover:text-white transition-colors duration-500 mb-4 sm:mb-6 lg:mb-8">Dilutif</h3>
//                 <ul class="blue-bullets">
//     <li>Business Angels</li>
//     <li>Fonds d’investissement (VC)</li>
//     <li>Seed / Série A</li>
//     <li>Structuration de la levée de fonds</li>
//   </ul>
//              <button className="flex items-center gap-2 bg-black group-hover:bg-white text-white group-hover:text-black px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-sm sm:text-base font-medium transition-all mt-6 sm:mt-8 w-fit">
//                 Découvrir
//                 <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
//               </button>
//             </div>
//           </div>

//           <div className="group relative bg-white rounded-2xl sm:rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all flex flex-col min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] overflow-hidden">
//             <div className="absolute inset-0 bg-fundherz-green transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
//             <div className="relative z-10 flex flex-col h-full">
//               <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black group-hover:text-white transition-colors duration-500 mb-4 sm:mb-6 lg:mb-8">Non Dilutif</h3>
//                 <ul class="blue-bullets">
//     <li>Subventions publiques</li>
//     <li>Prêts d’honneur</li>
//     <li>Prêts bancaires</li>
//     <li>Dispositifs d’aide à l’innovation</li>
//   </ul>
//               <button className="flex items-center gap-2 bg-black group-hover:bg-white text-white group-hover:text-black px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-sm sm:text-base font-medium transition-all mt-6 sm:mt-8 w-fit">
//                 Découvrir
//                 <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
//               </button>
//             </div>
//           </div>

//           <div className="group relative bg-white rounded-2xl sm:rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all flex flex-col min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] overflow-hidden">
//             <div className="absolute inset-0 bg-fundherz-green transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
//             <div className="relative z-10 flex flex-col h-full">
//               <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black group-hover:text-white transition-colors duration-500 mb-4 sm:mb-6 lg:mb-8">Mixte</h3>
//                 <ul class="blue-bullets">
//     <li>Combinaison financements dilutifs et non dilutifs</li>
//     <li>Optimisation de la dilution</li>
//     <li>Structuration de la stratégie financière</li>
//     <li>Plan de financement global</li>
//   </ul>
//               <button className="flex items-center gap-2 bg-black group-hover:bg-white text-white group-hover:text-black px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-sm sm:text-base font-medium transition-all mt-6 sm:mt-8 w-fit">
//                 Découvrir
//                 <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
