export default function OrganicStroke() {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <svg
        className="w-full"
        viewBox="0 0 1440 4000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        style={{ height: '320vh' }}
      >
        {/* MODE DEBUG - Ruban rouge en forme de S massif */}
        <path
          d="M 0,300
             C 300,200 500,350 800,300
             C 1100,250 1300,400 1440,350
             L 1440,650
             C 1300,700 1100,550 800,600
             C 500,650 300,500 0,600
             Z

             M 1440,1000
             C 1100,950 900,1100 600,1050
             C 300,1000 100,1150 0,1100
             L 0,1400
             C 100,1450 300,1300 600,1350
             C 900,1400 1100,1250 1440,1300
             Z

             M 0,1700
             C 300,1650 500,1800 800,1750
             C 1100,1700 1300,1850 1440,1800
             L 1440,2100
             C 1300,2150 1100,2000 800,2050
             C 500,2100 300,1950 0,2000
             Z

             M 1440,2400
             C 1100,2350 900,2500 600,2450
             C 300,2400 100,2550 0,2500
             L 0,2800
             C 100,2850 300,2700 600,2750
             C 900,2800 1100,2650 1440,2700
             Z"
          fill="rgba(255, 0, 0, 0.18)"
        />
      </svg>
    </div>
  );
}
