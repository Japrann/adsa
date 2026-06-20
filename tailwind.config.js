/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          beige: '#F5F0E8',
          beigeLight: '#FAF7F2',
          pink: '#F8E8E8',
          pinkLight: '#FDF2F2',
        },
        text: {
          dark: '#2C2C2C',
          medium: '#5A5A5A',
          light: '#8A8A8A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
