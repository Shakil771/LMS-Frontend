/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5624d0',
          50: '#f4f0fc',
          100: '#e6ddf8',
          200: '#c9bfe8',
          300: '#a992d9',
          400: '#8560c7',
          500: '#5624d0',
          600: '#4a1ead',
          700: '#3d1a8a',
          800: '#301567',
          900: '#231044',
        },
        accent: {
          DEFAULT: '#a435f0',
          hover: '#8710d8',
        },
        surface: {
          light: '#ffffff',
          DEFAULT: '#f7f9fa',
          dark: '#1c1d1f',
          darker: '#0f0f10',
        },
        ink: {
          light: '#1c1d1f',
          muted: '#6a6f73',
          dark: '#f7f9fa',
          darkMuted: '#a9acaf',
        },
        success: '#1e7025',
        warning: '#eb8c00',
        danger: '#d1082a',
      },
      fontFamily: {
        sans: ['"Source Sans Pro"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['"Source Sans Pro"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.12)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
      },
    },
  },
  plugins: [],
};
