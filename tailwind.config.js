/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#05070D',
          light: '#0A0E1A',
          deep: '#020308',
        },
        violet: {
          DEFAULT: '#6E5AFF',
          light: '#8B7AFF',
          dark: '#4B3AD6',
        },
        cyan: {
          DEFAULT: '#3DD2FF',
          light: '#7AE3FF',
          dark: '#1FA8D6',
        },
        lavender: '#A78BFA',
        mist: '#F5F3FF',
        slate: {
          glass: 'rgba(255, 255, 255, 0.04)',
          border: 'rgba(255, 255, 255, 0.08)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(110, 90, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(110, 90, 255, 0.08) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgba(110, 90, 255, 0.25), transparent 60%)',
        'gradient-violet-cyan': 'linear-gradient(135deg, #6E5AFF 0%, #3DD2FF 100%)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out infinite 1.5s',
        glow: 'glow 3s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(3deg)' },
        },
        glow: {
          '0%, 100%': { opacity: 0.5, filter: 'blur(40px)' },
          '50%': { opacity: 0.9, filter: 'blur(60px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
