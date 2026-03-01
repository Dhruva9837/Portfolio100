/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        accent: {
          DEFAULT: '#2d5a3d',
          hover: '#1e3d2a',
          light: '#4a7c59',
        },
        dark: {
          accent: '#6bb87d',
          'accent-hover': '#8dd99d',
        },
        beams: {
          cyan: '#18CCFC',
          purple: '#6344F5',
          violet: '#AE48FF',
        },
      },
      boxShadow: {
        card: '0 4px 24px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 12px 40px rgba(0, 0, 0, 0.1)',
        'card-dark': '0 4px 24px rgba(0, 0, 0, 0.3)',
        'card-hover-dark': '0 12px 40px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
}
