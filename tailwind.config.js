/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'jp-red': '#d64545',
        'ink-dark': '#0f172a',
        'paper-light': '#f3f4f6',
        'night-deep': '#070c17',
      },
      fontFamily: {
        display: ['"Noto Sans JP"', '"Segoe UI"', 'sans-serif'],
        body: ['"Noto Sans JP"', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

