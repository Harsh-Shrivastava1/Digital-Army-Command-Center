/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Night Ops Theme (Dark Green)
        'night-ops': {
          50: '#e6f2e6',
          100: '#b3d9b3',
          200: '#80c080',
          300: '#4da64d',
          400: '#1a8c1a',
          500: '#0a3d0a',
          600: '#083308',
          700: '#062906',
          800: '#041f04',
          900: '#021502',
        },
        // Desert Mode Theme (Tan/Brown)
        'desert': {
          50: '#faf6f0',
          100: '#f0e6d6',
          200: '#e6d6bc',
          300: '#dcc6a2',
          400: '#d2b688',
          500: '#c8a66e',
          600: '#a88a5a',
          700: '#886e46',
          800: '#685232',
          900: '#48361e',
        },
        // Stealth Mode Theme (Black/Gold)
        'stealth': {
          50: '#faf9f5',
          100: '#f5f3eb',
          200: '#d4af37',
          300: '#c19b2e',
          400: '#ae8725',
          500: '#9b731c',
          600: '#0a0a0a',
          700: '#1a1a1a',
          800: '#2a2a2a',
          900: '#3a3a3a',
        },
        // Accent Colors
        'neon-green': '#39ff14',
        'tactical-gold': '#d4af37',
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
        'rajdhani': ['Rajdhani', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'radar-sweep': 'radarSweep 4s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.3s ease-in',
        'ripple': 'ripple 0.6s ease-out',
      },
      keyframes: {
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(57, 255, 20, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(57, 255, 20, 0.8)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
