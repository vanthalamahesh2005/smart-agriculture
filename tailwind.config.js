/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        agri: {
          50: '#f2fbf4',
          100: '#e1f7e7',
          200: '#c5eed0',
          300: '#96e0a8',
          400: '#5ecb7c',
          500: '#34b256',
          600: '#239343',
          700: '#1e7437',
          800: '#1c5c30',
          900: '#184c2a',
          950: '#082a15',
        },
        earth: {
          50: '#fbf9f5',
          100: '#f5eee3',
          200: '#eadbc7',
          300: '#dbc1a3',
          400: '#c9a37e',
          500: '#bc8c62',
          600: '#ad7754',
          700: '#905f45',
          800: '#754e3c',
          900: '#604134',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'scan': 'scan 2.5s ease-in-out infinite alternate',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(0%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 1, filter: 'drop-shadow(0 0 15px rgba(34, 197, 94, 0.6))' },
          '50%': { opacity: 0.7, filter: 'drop-shadow(0 0 5px rgba(34, 197, 94, 0.2))' },
        }
      }
    },
  },
  plugins: [],
}
