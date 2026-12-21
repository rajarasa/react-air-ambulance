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
          DEFAULT: '#071428',
          elevated: '#0D1F3C',
          border: '#1B3154',
        },
        crimson: {
          DEFAULT: '#C81E1E',
          dark: '#A31616',
        },
        ink: '#0B1D3A',
        warmgrey: '#4A5D78',
        silver: '#9FB0C7',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
