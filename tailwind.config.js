/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F7F9FC',
        stone: '#EDF1F7',
        cabin: '#E4EAF2',
        obsidian: {
          DEFAULT: '#1A2D4F',
          elevated: '#223861',
          border: '#2D487A',
        },
        crimson: {
          DEFAULT: '#C81E1E',
          dark: '#A31616',
        },
        ink: '#1A2D4F',
        warmgrey: '#4A5D78',
        silver: '#9FB0C7',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Sora"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
