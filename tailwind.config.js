/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#741C27',
          deep: '#4E0F17',
          dark: '#5C141D',
          light: '#8B2330',
          rich: '#681822',
        },
        gold: {
          DEFAULT: '#C6A15B',
          light: '#E5D1A4',
          pale: '#F4E8CF',
          dark: '#9E7A36',
          shimmer: '#F7E7B4',
          antique: '#B38B3C',
        },
        ivory: {
          DEFAULT: '#FFF4E5',
          cream: '#FFF9F0',
          warm: '#FDF0DD',
          dark: '#F5E3C8',
        },
        blush: {
          DEFAULT: '#E9B8AD',
          soft: '#F4D2CA',
          deep: '#D89E92',
        },
        emerald: {
          muted: '#315B48',
          deep: '#1B4332',
          forest: '#234839',
        },
        haldi: {
          DEFAULT: '#F59E0B',
          warm: '#FBBF24',
          glow: '#FEF08A',
          amber: '#D97706',
        },
        royal: {
          midnight: '#18101F',
          night: '#23122B',
          velvet: '#2E1119',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Cinzel"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        dancing: ['"Dancing Script"', 'cursive'],
        marcellus: ['"Marcellus"', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        cinzelDeco: ['"Cinzel Decorative"', 'serif'],
        outfit: ['"Outfit"', 'sans-serif'],
        devanagari: ['"Rozha One"', '"Cinzel Decorative"', 'serif'],
        script: ['"Dancing Script"', '"Great Vibes"', 'cursive'],
        body: ['"Cormorant Garamond"', '"Outfit"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5D77F 0%, #C6A15B 50%, #9E7A36 100%)',
        'maroon-gradient': 'linear-gradient(180deg, #741C27 0%, #4E0F17 100%)',
        'royal-gradient': 'linear-gradient(135deg, #741C27 0%, #2E1119 50%, #18101F 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(198, 161, 91, 0.45)',
        'gold-glow-lg': '0 0 45px rgba(229, 209, 164, 0.6)',
        'maroon-deep': '0 20px 40px rgba(78, 15, 23, 0.6)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 40s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        }
      }
    },
  },
  plugins: [],
}
