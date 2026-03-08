import { useState, useRef } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function FundingSection() {
  const { elementRef } = useScrollAnimation({ threshold: 0.5 });

  const [step, setStep] = useState(0);
  const isScrolling = useRef(false);

  const items = [
    {
      title: "Financement dilutif",
      text: "Levée de fonds auprès de business angels et fonds d’investissement pour accélérer la croissance de votre startup."
    },
    {
      title: "Financement non dilutif",
      text: "Subventions, prêts d’honneur et dispositifs publics pour financer votre projet sans dilution du capital."
    },
    {
      title: "Financement mixte",
      text: "Une stratégie combinant dilutif et non dilutif pour optimiser votre financement et préserver votre capital."
    }
  ];

  const handleScroll = (e) => {
    if (isScrolling.current) return;

    if (e.deltaY > 0 && step < items.length - 1) {
      e.preventDefault();
      isScrolling.current = true;
      setStep((prev) => prev + 1);

      setTimeout(() => {
        isScrolling.current = false;
      }, 600);
    }

    if (e.deltaY < 0 && step > 0) {
      e.preventDefault();
      isScrolling.current = true;
      setStep((prev) => prev - 1);

      setTimeout(() => {
        isScrolling.current = false;
      }, 600);
    }
  };

  return (
    <section
      id="fonctionnement"
      ref={elementRef}
      onWheel={handleScroll}
      className="min-h-screen flex items-center justify-center bg-[#0B0B0F] py-20 px-6 md:px-12"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20 lg:gap-28">

        {/* LEFT */}

        <div className="flex items-center">
          <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">

            Notre mission : <br />

            vous aider à obtenir <br />

            <span className="text-[#8ff2ff]">
              les bons financements
            </span>

            <br />

            pour accélérer votre croissance

          </h2>
        </div>

        {/* RIGHT */}

        <div className="relative pl-10 md:pl-14 flex items-center">

          {/* timeline */}

          <div className="absolute left-0 top-0 h-full w-[2px] bg-white/10">

            <div
              className="bg-[#00e8ff] w-full transition-all duration-700"
              style={{
                height: `${((step + 1) / items.length) * 100}%`
              }}
            />

          </div>

          {/* CONTENT */}

          <div className="max-w-md transition-all duration-700">

            <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
              {items[step].title}
            </h3>

            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              {items[step].text}
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}