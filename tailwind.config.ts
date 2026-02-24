import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/components/**/*.vue',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/app.vue',
  ],
  theme: {
    extend: {
      colors: {
        hunter: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#166534',
          700: '#14532d',
          800: '#0f3d21',
          900: '#0a2615',
        },
        sand: {
          50: '#fdf8f0',
          100: '#f9eed9',
          200: '#f0dbb3',
          300: '#e4c48a',
          400: '#D4A574',
          500: '#c08a52',
          600: '#a5703d',
          700: '#875832',
          800: '#6b452a',
          900: '#503322',
        },
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Roboto Flex"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
