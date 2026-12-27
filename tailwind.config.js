/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          white: '#FFFFFF',
          gold: '#F4C542',
          red: '#B5123A',
          burgundy: '#790D26',
          cream: '#FFF9ED',
          ink: '#282323',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        en: ['Inter', 'system-ui', 'sans-serif'],
        ta: ['"Noto Sans Tamil"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 6px 24px rgba(40, 35, 35, 0.06)',
        elevated: '0 14px 36px rgba(121, 13, 38, 0.12)',
        goldGlow: '0 0 0 1px rgba(244, 197, 66, 0.55), 0 10px 28px rgba(244, 197, 66, 0.24)',
      },
    },
  },
  plugins: [],
};
