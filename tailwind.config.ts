import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#16A34A',
        secondary: '#8B5CF6',
      },
      borderRadius: {
        custom: '12px',
      },
    },
  },
  
  plugins: [],
}
export default config
