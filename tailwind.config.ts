import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cta: {
          DEFAULT: '#B35A3C',
          hover: '#9E4A2F',
          text: '#FFFFFF',
        },
      },
      borderRadius: {
        cta: '18px',
      },
      boxShadow: {
        cta: '0 10px 28px rgba(179,90,60,0.35)',
      },
    },
  },
  plugins: [],
}
export default config
