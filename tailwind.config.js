/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter var"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eef6ff',
          100: '#e0edff',
          200: '#bed8ff',
          300: '#8cb8ff',
          400: '#4a90ff',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
          800: '#1e3a8a',
          900: '#172554',
        },
        ink: '#0f172a',
      },
      boxShadow: {
        'soft': '0 10px 30px -12px rgba(15, 23, 42, 0.22)',
        'card': '0 12px 40px -18px rgba(15, 23, 42, 0.25)',
      },
    },
  },
  plugins: [],
}
