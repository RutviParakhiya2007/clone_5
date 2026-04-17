/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mercedes-black': '#040404',
        'mercedes-dark': '#111111',
        'mercedes-card': '#1a1a1a',
        'mercedes-blue': '#007aff',
        'mercedes-blue-hover': '#005ecb',
        'mercedes-gray': '#868585',
        'mercedes-light-gray': '#a8a8a8',
        'mercedes-red': '#ff0000',
        'mercedes-border': '#222222',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 1.5s ease',
        'fade-in': 'fadeIn 1s forwards',
        'scale': 'scale 0.3s ease',
      },
      keyframes: {
        fadeUp: {
          'from': { opacity: '0', transform: 'translateY(40px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        scale: {
          '0%': { transform: 'scale(0.98)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}