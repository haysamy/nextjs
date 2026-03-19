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
          DEFAULT: '#16a34a', // Green-600
          dark: '#15803d',
        },
        secondary: {
          DEFAULT: '#2563eb', // Blue-600
        },
        navy: {
          900: '#0f172a',
          800: '#1e1b4b',
        },
        slate: {
          50: '#f8fafc',
          600: '#475569',
        }
      },
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
