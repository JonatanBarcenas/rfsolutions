/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00D9FF',
        secondary: '#FF006E',
        accent: '#FFBE0B',
        success: '#00F5A0',
        warning: '#FFB700',
        danger: '#FF3366',
        background: {
          start: '#0a0e27',
          mid: '#141b3a',
          end: '#1a1f3a',
          'light-start': '#f8fafc',
          'light-mid': '#e2e8f0',
          'light-end': '#cbd5e1',
        },
        card: 'rgba(255,255,255,0.05)',
        glass: 'rgba(255,255,255,0.08)',
        'glass-dark': 'rgba(255,255,255,0.03)',
        'light-card': 'rgba(0,0,0,0.03)',
        'light-glass': 'rgba(255,255,255,0.8)',
        'light-glass-dark': 'rgba(255,255,255,0.6)',
        text: {
          primary: '#FFFFFF',
          secondary: '#B8BCC8',
          muted: '#8892A0',
          'light-primary': '#1e293b',
          'light-secondary': '#64748b',
          'light-muted': '#94a3b8',
        },
        neon: {
          blue: '#00D9FF',
          pink: '#FF006E',
          yellow: '#FFBE0B',
          green: '#00F5A0',
          purple: '#9D4EDD',
          cyan: '#06FFA5',
        },
        gradient: {
          'blue-pink': 'linear-gradient(135deg, #00D9FF 0%, #FF006E 100%)',
          'purple-cyan': 'linear-gradient(135deg, #9D4EDD 0%, #06FFA5 100%)',
          'yellow-orange': 'linear-gradient(135deg, #FFBE0B 0%, #FF8C42 100%)',
          'green-blue': 'linear-gradient(135deg, #00F5A0 0%, #00D9FF 100%)',
        },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'bounce-slow': 'bounce 3s infinite',
        'spin-slow': 'spin 8s linear infinite',
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
        'scale': 'scale 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-left': 'slideLeft 0.5s ease-out',
        'slide-right': 'slideRight 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 217, 255, 0.8), 0 0 40px rgba(255, 0, 110, 0.3)' },
        },
        scale: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 217, 255, 0.5)',
        'neon-pink': '0 0 20px rgba(255, 0, 110, 0.5)',
        'neon-yellow': '0 0 20px rgba(255, 190, 11, 0.5)',
        'neon-green': '0 0 20px rgba(0, 245, 160, 0.5)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        'glass-hover': '0 12px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}