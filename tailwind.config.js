/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep ocean blacks
        abyss: {
          950: '#03070A',
          900: '#06101A',
          800: '#0A1A26',
          700: '#102433',
        },
        // Emerald gradient palette
        emerald: {
          50: '#E6FAF1',
          100: '#B7F1D6',
          200: '#7CE4B5',
          300: '#3FD594',
          400: '#1FC07F',
          500: '#0F9F66',
          600: '#0A7F52',
          700: '#085F3D',
          800: '#054028',
          900: '#022918',
        },
        // Luxury gold accents
        gold: {
          50: '#FBF6E6',
          100: '#F4E7B5',
          200: '#EBD37C',
          300: '#E2BD44',
          400: '#D4A437',
          500: '#B98A24',
          600: '#946A17',
          700: '#6F4F10',
          800: '#4A350A',
          900: '#2A1E05',
        },
        // Coral neon glow
        coral: {
          50: '#FFEDE6',
          100: '#FFCEB8',
          200: '#FFA886',
          300: '#FF8253',
          400: '#FF6A3A',
          500: '#FF4D1F',
          600: '#E03A0F',
          700: '#B12B08',
          800: '#7F1D04',
          900: '#4E1102',
        },
        ivory: '#F5F1E8',
        sand: '#D4C9A8',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'emerald-gradient':
          'linear-gradient(135deg, #022918 0%, #054028 30%, #0A7F52 70%, #1FC07F 100%)',
        'gold-gradient':
          'linear-gradient(135deg, #6F4F10 0%, #B98A24 35%, #E2BD44 60%, #F4E7B5 100%)',
        'coral-glow':
          'radial-gradient(circle at center, rgba(255,77,31,0.45) 0%, rgba(255,77,31,0) 70%)',
        'emerald-glow':
          'radial-gradient(circle at center, rgba(31,192,127,0.35) 0%, rgba(31,192,127,0) 70%)',
        'cinematic':
          'linear-gradient(180deg, #03070A 0%, #06101A 40%, #054028 100%)',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'gold-glow': '0 0 40px rgba(228,189,68,0.35), 0 0 80px rgba(228,189,68,0.15)',
        'emerald-glow': '0 0 50px rgba(31,192,127,0.45), 0 0 100px rgba(31,192,127,0.2)',
        'coral-glow': '0 0 50px rgba(255,77,31,0.5), 0 0 100px rgba(255,77,31,0.25)',
        'cinematic': '0 30px 80px -20px rgba(0,0,0,0.7), 0 0 0 1px rgba(228,189,68,0.08)',
        'glass': 'inset 0 1px 0 0 rgba(255,255,255,0.08), 0 20px 60px -20px rgba(0,0,0,0.5)',
      },
      backdropBlur: {
        xs: '2px',
        '2xl': '40px',
        '3xl': '60px',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'glow-pulse': 'glow 4s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
        'fade-up': 'fadeUp 1.2s cubic-bezier(0.22,1,0.36,1) forwards',
        'reveal': 'reveal 1.4s cubic-bezier(0.77,0,0.175,1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-30px) translateX(10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.1)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        reveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
      },
      letterSpacing: {
        'luxe': '0.18em',
        'ultra': '0.32em',
      },
    },
  },
  plugins: [],
}
