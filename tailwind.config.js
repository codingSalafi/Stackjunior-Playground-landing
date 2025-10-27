/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      fontFamily: {
        neue: ['"Neue Montreal"', 'sans-serif'],
        nohemi: ['"Nohemi"', 'sans-serif']
      },
      colors: {
        'brand-purple': '#6500FF',
        'brand-light-purple': '#D7BDFF',
        'brand-dark-purple': '#4B47C1',
        'brand-bg': '#F0F0F0',
        'brand-blue': '#2E00FF',
        'brand-deep-orange':'#FF7300',
        'brand-black-1': '#2C2C2C',
        'brand-black-2': '#2A2A2A',
        'brand-white':'#F4F4F4'
      },
      borderRadius: {
        'x-large': '28px',
        '48':'48px'
      },
    },
  },
  plugins: [],
}

