/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['goudy-old-style', 'serif'],
        display: ['goudy-old-style', 'serif'],
        serif: ['goudy-old-style', 'serif'],
        mono: ['Courier Prime', 'Courier', 'monospace'],
      },
      letterSpacing: {
        'ultra-wide': '0.25em',
        'extra-wide': '0.1em',
        'wide': '0.05em',
        'wider': '0.025em',
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}