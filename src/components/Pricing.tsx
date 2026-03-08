import { X, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const comparisonRows = [
    {
      label: 'Frais de versement et arbitrage',
      mpp: '0%',
      market: '0,5% - 2,5% / an'
    },
    {
      label: 'Frais de gestion',
      mpp: '0,75% en moyenne',
      market: '0,83% - 1,19% / an'
    },
    {
      label: 'Commission sur le capital',
      mpp: null,
      market: '0,60% - 2% / an'
    },
    {
      label: 'Commission de performance',
      mpp: 'link',
      market: 'Jamais vu ailleurs que chez Mon Petit Placement'
    }
  ];

  return (
    // <section id="pricing" className="py-16 bg-gray-50">
    //   <div className="max-w-5xl mx-auto px-6">
    //     <h2 className="text-4xl md:text-5xl font-bold mb-12">
    //       Frais
    //     </h2>

    //     <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 md:p-8">
    //       <div className="grid grid-cols-1 md:grid-cols-[2fr,1.5fr,1.5fr] gap-4 md:gap-6">
    //         {/* Header */}
    //         <div></div>
    //         <div className="bg-green-100/60 rounded-2xl p-4 flex flex-col items-center justify-center">
    //           <div className="flex items-center gap-2">
    //             <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
    //               <span className="text-white text-lg font-bold">M</span>
    //             </div>
    //             <div>
    //               <div className="font-bold text-sm leading-tight">Mon Petit</div>
    //               <div className="font-bold text-sm leading-tight">Placement</div>
    //             </div>
    //           </div>
    //         </div>
    //         <div className="flex items-center justify-center">
    //           <div className="inline-flex items-center gap-2">
    //             <span className="bg-green-200 text-black font-bold px-3 py-1 rounded-full text-xs">
    //               VS
    //             </span>
    //             <span className="font-semibold text-sm">La moyenne du marché*</span>
    //           </div>
    //         </div>

    //         {/* Comparison Rows */}
    //         {comparisonRows.map((row, index) => (
    //           <div key={index} className="contents">
    //             <div className="flex items-center py-4 border-b border-gray-100 last:border-0">
    //               <span className="font-medium text-sm">{row.label}</span>
    //             </div>
    //             <div className="flex items-center justify-center py-4 border-b border-gray-100 last:border-0 bg-green-50/40">
    //               {row.mpp === null ? (
    //                 <X className="w-5 h-5 text-red-500" />
    //               ) : row.mpp === 'link' ? (
    //                 <a href="#" className="inline-flex items-center gap-1 text-sm font-medium underline hover:no-underline">
    //                   En savoir plus
    //                   <ArrowRight className="w-3 h-3" />
    //                 </a>
    //               ) : (
    //                 <span className="font-semibold text-sm">{row.mpp}</span>
    //               )}
    //             </div>
    //             <div className="flex items-center justify-center py-4 border-b border-gray-100 last:border-0">
    //               <span className="font-semibold text-sm text-center">{row.market}</span>
    //             </div>
    //           </div>
    //         ))}
    //       </div>

    //       <p className="text-xs text-gray-500 mt-6 text-center leading-relaxed">
    //         *Analyse comparative réalisée par Mon Petit Placement en 2025, sur la base des données publiées en 2024
    //         par France Assureurs et France Transactions. Pour plus d'informations, veuillez nous contacter sur le chat.
    //       </p>
    //     </div>
    //   </div>
    // </section>
    <div></div>
  );
}
