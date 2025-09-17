/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 30%, 10%)',
        muted: 'hsl(210, 30%, 30%)',
        accent: 'hsl(160, 60%, 50%)',
        border: 'hsl(210, 30%, 25%)',
        primary: 'hsl(210, 80%, 50%)',
        surface: 'hsl(210, 30%, 15%)',
        foreground: 'hsl(210, 10%, 90%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 24px 64px hsla(0, 0%, 0%, 0.2)',
      },
    },
  },
  plugins: [],
}