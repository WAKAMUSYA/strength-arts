/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          base: '#e7e6e2',
          muted: '#dedcd7',
          panel: '#f3f2ef',
          line: '#c9c6bf',
        },
        steel: {
          canvas: '#10151d',
          surface: '#1d2632',
          line: '#3c4b5e',
          silver: '#eef2f7',
          accent: '#a9c6ed',
          blue: '#294f7b',
          wash: '#d8e4f1',
        },
        lab: {
          canvas: '#1a1a1a',
          section: '#222120',
          panel: '#282624',
          inset: '#2e2c2a',
          hover: '#33302e',
          overlay: '#201f1e',
        },
        dark: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },

    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
