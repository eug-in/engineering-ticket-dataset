/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: { extend: { colors: { violet: '#7157ff' }, boxShadow: { glow: '0 20px 70px rgba(113,87,255,.20)' } } },
  plugins: []
};
