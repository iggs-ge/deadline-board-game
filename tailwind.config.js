/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
    "./constants.ts"
  ],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Consolas', 'Monaco', 'monospace'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'border': '#27272A',
        'bg': '#0A0A0B',
        'bg-surface': '#0F0F11', 
        'bg-card': '#1A1A1C',
        'text-primary': '#FFFFFF',
        'text-secondary': '#A1A1AA',
        'text-subtle': '#71717A',
        'accent-fe': '#10B981', // Front-End green
        'accent-be': '#3B82F6', // Back-End blue  
        'accent-db': '#8B5CF6', // Database purple
        'accent-do': '#F59E0B', // DevOps orange
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in-from-bottom': 'slideInFromBottom 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInFromBottom: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}