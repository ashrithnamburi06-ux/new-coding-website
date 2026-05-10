/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8FAFC',
        secondary: '#EEF4FF',
        primary: '#4F46E5',
        accent: '#06B6D4',
        textMain: '#0F172A',
        textSub: '#64748B',
        success: '#22C55E'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
