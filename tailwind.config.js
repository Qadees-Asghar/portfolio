/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dev: {
          bg: '#0b0d11',
          surface: '#11151c',
          elevated: '#161b24',
          border: '#21262d',
          borderStrong: '#30363d',
          text: '#e6edf3',
          muted: '#9da7b3',
          accent: '#2f81f7',
          accentHover: '#58a6ff',
          green: '#3fb950',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
