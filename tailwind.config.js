/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fundherz: {
          cyan: '#a8f7ff',
          accent: '#00e8ff',
          dark: '#0a0a0c',
          darker: '#060608',
          card: '#1a1a1f',
          'card-hover': '#22222a',
          'card-border': 'rgba(168, 247, 255, 0.08)',
          'card-border-hover': 'rgba(168, 247, 255, 0.2)',
          rose: '#d4536a',
        },
      },
      fontFamily: {
        heading: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(168,247,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(168,247,255,0.03) 1px, transparent 1px)',
        'glow-radial':
          'radial-gradient(ellipse 600px 400px at center, rgba(0,232,255,0.08), transparent)',
        'glow-radial-lg':
          'radial-gradient(ellipse 900px 600px at center, rgba(0,232,255,0.06), transparent)',
      },
      backgroundSize: {
        grid: '60px 60px',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'scroll-x': 'scroll-x 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        'scroll-x': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
