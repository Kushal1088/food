/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        chilli: {
          DEFAULT: '#c8102e',
          dark: '#9e0b23',
          bright: '#ff3b5c',
        },
        marigold: {
          DEFAULT: '#f5b301',
          dark: '#d99b00',
          light: '#ffd147',
        },
        turquoise: {
          DEFAULT: '#0b8a82',
          dark: '#086c66',
          light: '#14b8ae',
        },
        dhaba: {
          bg: '#fffaf3',
          card: '#ffffff',
          darkBg: '#1a110e',
          darkCard: '#261914',
          ink: '#24140e',
          muted: '#6b4f45',
        },
      },
      fontFamily: {
        heading: ['"Baloo 2"', 'cursive', 'sans-serif'],
        body: ['"Mukta"', 'sans-serif'],
      },
      boxShadow: {
        chunky: '0 4px 0 0 #9e0b23',
        'chunky-gold': '0 4px 0 0 #b88200',
        'chunky-teal': '0 4px 0 0 #065752',
        card: '0 8px 24px -6px rgba(36, 20, 14, 0.12)',
      },
    },
  },
  plugins: [],
};
