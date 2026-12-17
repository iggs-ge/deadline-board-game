module.exports = {
  content: ['./index.html', './*.tsx', './constants.ts', './components/**/*.tsx', './data/*.json'],
  safelist: ['bg-accent-fe','bg-accent-do','bg-accent-be','bg-accent-db','bg-gray-400'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0A0A0B',
          card: '#1A1A1C',
          surface: '#2A2A2E'
        },
        text: {
          primary: '#E8E8EA',
          secondary: '#A8A8B0',
          subtle: '#6A6A72'
        },
        accent: {
          fe: '#10B981', // Front-End Green
          be: '#3B82F6', // Back-End Blue
          db: '#8B5CF6', // Database Purple
          do: '#F59E0B'  // DevOps Orange
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        heading: ['Space Grotesk', 'sans-serif'],
      }
    }
  }
};
