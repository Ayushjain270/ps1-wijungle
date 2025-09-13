/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f6ff',
          100: '#ccedff',
          200: '#99dbff',
          300: '#66c9ff',
          400: '#33b7ff',
          500: '#00a5ff',  /* Cyber blue */
          600: '#0084cc',
          700: '#006399',
          800: '#004266',
          900: '#002133',
          950: '#001019',
        },
        secondary: {
          50: '#f2f0ff',
          100: '#e5e0ff',
          200: '#ccc2ff',
          300: '#b2a3ff',
          400: '#9985ff',
          500: '#7f66ff',  /* Cyber purple */
          600: '#6652cc',
          700: '#4c3d99',
          800: '#332966',
          900: '#191433',
          950: '#0c0a19',
        },
        accent: {
          50: '#f0fff7',
          100: '#e0ffef',
          200: '#c2ffdf',
          300: '#a3ffcf',
          400: '#85ffbf',
          500: '#66ffaf',  /* Cyber green */
          600: '#52cc8c',
          700: '#3d9969',
          800: '#296646',
          900: '#143323',
          950: '#0a1911',
        },
        cyber: {
          blue: '#00a5ff',
          darkBlue: '#001019',
          neon: '#66ffaf',
          purple: '#7f66ff',
          red: '#ff3366',
          black: '#0a0a12',
          darkGray: '#121220',
          gray: '#1e1e30',
          lightGray: '#2a2a40',
        },
      },
      animation: {
        'text-gradient': 'text-gradient 3s ease infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'typewriter': 'typewriter 2s steps(40) forwards',
        'blink': 'blink 1s infinite',
        'hex-rotate': 'hex-rotate 20s linear infinite',
        'data-flow': 'data-flow 15s linear infinite',
        'shield-pulse': 'shield-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        'text-gradient': {
          '0%, 100%': {
            'background-position': '0% 50%'
          },
          '50%': {
            'background-position': '100% 50%'
          },
        },
        'glow': {
          '0%': {
            'box-shadow': '0 0 5px rgba(102, 235, 255, 0.3), 0 0 10px rgba(102, 235, 255, 0.2)'
          },
          '100%': {
            'box-shadow': '0 0 10px rgba(102, 235, 255, 0.5), 0 0 20px rgba(102, 235, 255, 0.3), 0 0 30px rgba(102, 235, 255, 0.1)'
          },
        },
        'float': {
          '0%, 100%': {
            transform: 'translateY(0)'
          },
          '50%': {
            transform: 'translateY(-20px)'
          },
        },
        'typewriter': {
          '0%': { width: '0' },
          '100%': { width: '100%' }
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' }
        },
        'hex-rotate': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        'data-flow': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100%)' }
        },
        'shield-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.1)', opacity: '1' }
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        cyber: ['Orbitron', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Lexend', 'sans-serif'],
      },
      animation: {
        'text-gradient': 'text-gradient 1.5s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'text-gradient': {
          to: {
            'background-position': '200% center',
          },
        },
        'float': {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-10px)',
          },
        },
      },
    },
  },
  plugins: [],
}