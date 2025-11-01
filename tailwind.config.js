/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(45 100% 60%)', // Gold/Yellow
        'primary-foreground': 'hsl(0 0% 0%)',
        secondary: 'hsl(220 100% 60%)', // Electric Blue
        background: 'hsl(0 0% 0%)',
        foreground: 'hsl(0 0% 100%)',
        card: 'hsl(220 15% 8%)', // Dark blue-gray
        accent: 'hsl(280 100% 70%)', // Purple
        success: 'hsl(120 60% 50%)', // Green
        warning: 'hsl(30 100% 60%)', // Orange
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out',
        'pulse-glow': 'pulseGlow 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px hsl(0 0% 100% / 0.5)' },
          '50%': { boxShadow: '0 0 30px hsl(0 0% 100% / 0.8)' },
        },
      },
    },
  },
  plugins: [],
}