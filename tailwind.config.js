/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        nf: {
          bg: '#080808',
          surface: '#141414',
          card: '#181818',
          red: '#E50914',
          darkRed: '#B20710',
          muted: '#B3B3B3',
        },
      },
      fontFamily: {
        cinema: ['"Bebas Neue"', '"Space Grotesk"', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 30s linear infinite',
        'scanline': 'scanline 5.5s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(340%)' },
        },
      },
    },
  },
  plugins: [],
};
