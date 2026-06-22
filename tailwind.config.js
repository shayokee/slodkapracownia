/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fff7ec',
        porcelain: '#fffdf8',
        blush: '#f8d8d2',
        rose: '#b86170',
        cocoa: '#35231d',
        chocolate: '#6f493b',
        gold: '#b9924b',
        sage: '#7d9271',
        linen: '#f4e7d3',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 70px rgba(53, 35, 29, 0.12)',
        glow: '0 18px 45px rgba(184, 97, 112, 0.22)',
        card: '0 14px 34px rgba(53, 35, 29, 0.08)',
      },
    },
  },
  plugins: [],
};
