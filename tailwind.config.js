/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F4F2EE',
        stone: '#E9E5DF',
        cabin: '#E8E3DC',
        obsidian: {
          DEFAULT: '#0A0A0C',
          elevated: '#121216',
          border: '#232329',
        },
        crimson: {
          DEFAULT: '#C81E1E',
          dark: '#A31616',
        },
        ink: '#111113',
        warmgrey: '#6D6962',
        silver: '#9A9690',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Manrope"', 'sans-serif'],
        body: ['"Manrope"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
