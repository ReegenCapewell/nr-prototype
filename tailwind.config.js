/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: '#1CA3C4',
          50: '#e8f8fc',
          100: '#c5edf6',
          500: '#1CA3C4',
          600: '#178fb0',
          700: '#117a96',
        },
        purple: {
          DEFAULT: '#4A1D88',
          50: '#f0eaf9',
          100: '#d8c8f2',
          500: '#4A1D88',
          600: '#3d1872',
          700: '#30125a',
        },
        realm: {
          bg: '#F8F7FA',
          text: '#1E293B',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      aspectRatio: {
        'book': '2/3',
      },
    },
  },
  plugins: [],
}
