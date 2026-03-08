import { ChevronRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState } from 'react';

import ManonPng from '../../public/testManon1.png';
import ManonPng2 from '../../public/testManon2.png';
import ManonPng3 from '../../public/testManon3.png';
import ManonPng4 from '../../public/testManon4.png';
import ManonPng5 from '../../public/testManon5.png';
import RolandOng1 from '../../public/testRoland.jpeg';
import Eddy from '../../public/testEddy.jpeg';

export default function Team() {

  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.3 });

  const [currentIndex, setCurrentIndex] = useState(0);

  const teamMembers = [
    {
      name: 'Manon Derydt',
      role: 'Head of Sustainability',
      image: ManonPng4,
    },
    {
      name: 'Roland Derydt',
      role: 'Head of Sustainability',
      image: Eddy,
    },
    {
      name: 'Damien Didier',
      role: 'Head of Sustainability',
      image: ManonPng5,
    },
  ];

  const extendedMembers = [...teamMembers, ...teamMembers, ...teamMembers];

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const next = prev + 1;
      if (next >= teamMembers.length) {
        return 0;
      }
      return next;
    });
  };

  return (

    <div></div>
    // <div
    //   id="team"
    //   ref={elementRef}
    //   className="bg-white px-4 sm:px-6 lg:px-8 py-16"
    // >

    //   <div className="max-w-7xl mx-auto">

    //     {/* HEADER */}

    //     <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-12">

    //       <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
    //         Team
    //       </h2>

    //     </div>

    //     {/* CAROUSEL */}

    //     <div className="relative">

    //       <div className="overflow-hidden">

    //         <div
    //           className="flex gap-6 transition-transform duration-500 ease-out"
    //           style={{
    //             transform: `translateX(-${currentIndex * (100 / 3 + 2)}%)`,
    //           }}
    //         >

    //           {extendedMembers.map((member, index) => (

    //             <div
    //               key={`${member.name}-${index}`}
    //               className={`flex-shrink-0 w-[calc(33.333%-1.5rem)] max-w-[260px] transition-all duration-1000 ${
    //                 isVisible
    //                   ? 'opacity-100 translate-y-0'
    //                   : 'opacity-0 translate-y-12'
    //               }`}
    //               style={{
    //                 transitionDelay: `${
    //                   300 + (index % teamMembers.length) * 100
    //                 }ms`,
    //               }}
    //             >

    //               {/* IMAGE */}

    //               <div className="relative aspect-[4/5] max-h-[380px] rounded-2xl overflow-hidden mb-4 group">

    //                 <img
    //                   src={member.image}
    //                   alt={member.name}
    //                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    //                 />

    //               </div>

    //               {/* TEXT */}

    //               <h3 className="text-lg font-semibold text-black mb-1">
    //                 {member.name}
    //               </h3>

    //               <p className="text-gray-600 text-sm">
    //                 {member.role}
    //               </p>

    //             </div>

    //           ))}

    //         </div>

    //       </div>

    //       {/* BUTTON */}

    //       <button
    //         onClick={nextSlide}
    //         className="absolute bottom-4 right-4 bg-black/80 hover:bg-black text-white p-3 rounded-full transition-all duration-300 hover:scale-110 z-10"
    //         aria-label="Next member"
    //       >

    //         <ChevronRight className="w-6 h-6" />

    //       </button>

    //     </div>

    //   </div>

    // </div>

  );
}