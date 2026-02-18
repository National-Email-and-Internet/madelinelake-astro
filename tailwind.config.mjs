/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'velvet': {
          900: '#1a0a1a',
          800: '#2d142d',
          700: '#401a40',
        },
        'rose-gold': '#d4a5a5',
        'champagne': '#f5e6d3',
        'silk': '#faf0e6',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
