/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EAF0F8',
          100: '#D2DEF0',
          200: '#A7BCE2',
          300: '#7C99CF',
          400: '#4E73B5',
          500: '#2A5095',
          600: '#1E3F7A',
          700: '#163063',
          800: '#0F2D52',
          900: '#0A1F3D',
          950: '#061327',
        },
        gold: {
          50: '#FBF6EC',
          100: '#F5EAD0',
          200: '#EBD49E',
          300: '#E0BE6C',
          400: '#D3A94A',
          500: '#C9A45C',
          600: '#A8853F',
          700: '#826632',
          800: '#5C4824',
          900: '#3B2E17',
        },
        cream: {
          50: '#FEFCF8',
          100: '#FCF7EE',
          200: '#F8EFDB',
          300: '#F1E3C8',
          400: '#E7D2A8',
        },
        ink: {
          DEFAULT: '#0A1F3D',
          soft: '#3A4A63',
          muted: '#6B7A91',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.875rem, 3.2vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15,45,82,0.04), 0 8px 24px rgba(15,45,82,0.06)',
        lift: '0 4px 8px rgba(15,45,82,0.05), 0 24px 48px rgba(15,45,82,0.10)',
        glow: '0 8px 32px rgba(201,164,92,0.25)',
        nav: '0 1px 0 rgba(15,45,82,0.06), 0 12px 32px rgba(15,45,82,0.08)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'float-slow': 'float-slow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
