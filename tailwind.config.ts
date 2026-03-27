import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        graphite: '#17181c',
        steel: '#23262f',
        fog: '#f4f5f6',
        accent: '#b7ff00'
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(183,255,0,0.4), 0 10px 40px rgba(183,255,0,0.2)'
      }
    }
  },
  plugins: []
};

export default config;
