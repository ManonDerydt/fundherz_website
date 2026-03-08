import { useEffect, useState } from 'react';

export default function FlowingBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = Math.min(scrolled / documentHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pathLength = 4500;
  const drawLength = pathLength * scrollProgress;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
      <svg
        className="absolute top-0 left-0 w-full"
        viewBox="0 0 1440 4000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: '300vh' }}
      >
        <path
          d="M -200 400
             Q 200 300, 400 500
             T 800 800
             Q 1000 950, 1200 900
             T 1400 1100

             Q 1200 1300, 900 1400
             T 400 1600
             Q 200 1700, 100 1850
             T -100 2000

             Q 100 2150, 400 2250
             T 900 2500
             Q 1100 2600, 1300 2650
             T 1600 2900

             Q 1400 3100, 1100 3200
             T 600 3400
             Q 300 3500, 100 3600
             T -200 3800"
          stroke="#C5F5C7"
          strokeWidth="180"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.15"
          strokeDasharray={pathLength}
          strokeDashoffset={pathLength - drawLength}
          style={{
            transition: 'stroke-dashoffset 0.1s ease-out',
          }}
        />
      </svg>
    </div>
  );
}
