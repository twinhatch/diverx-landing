/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        'custom-black': "#232233",
        'custom-gray': '#6C6C72',
        'custom-darkBlack': "#232233",
        'custom-darkGray': '#6C6C72',
        'custom-yellow': "#F89A29",
        'custom-lightblue': '#168E9F',
        // 'custom-darksGray': "#7F7F7F",
        // 'custom-darkGrayA': "#797979",
        // 'custom-darkGreen': "#046E74"

      }
    },
  },
  plugins: [],
}
