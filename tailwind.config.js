/* eslint-disable no-undef */
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFD400',
          hover: '#E5BE00',
          light: '#FFF9D4',
        },
        secondary: {
          DEFAULT: '#0A2E6D',
          hover: '#082456',
          light: '#E6EAF0',
          dark: '#05183A',
        },
        accent: {
          DEFAULT: '#E53935',
          hover: '#D32F2F',
          light: '#FFEBEE',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(10, 46, 109, 0.15)',
        'premium-hover': '0 20px 40px -15px rgba(10, 46, 109, 0.3)',
        'glass': '0 8px 32px 0 rgba(10, 46, 109, 0.08)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} 
