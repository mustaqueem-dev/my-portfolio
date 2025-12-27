import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", 
    "./app/**/*.{js,ts,jsx,tsx,mdx}", 
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
        },
        purple: {
          500: '#a855f7',
          600: '#9333ea',
        },
        neon: {
          blue: '#3b82f6',
          green: '#10b981',
        },
      },
      fontFamily: {
        orbitron: ['var(--font-orbitron)'],
        sans: ['var(--font-inter)'],
      },
    },
  },
  plugins: [],
};
export default config;