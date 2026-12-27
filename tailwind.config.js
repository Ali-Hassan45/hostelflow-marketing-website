/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#080E1C',
        navy: {
          DEFAULT: '#101A2E',
          deep: '#101A2E',
          secondary: '#17243B',
        },
        royal: '#477CF5',
        electric: '#6294FF',
        teal: {
          accent: '#39C9BB',
        },
        surface: {
          soft: '#F5F7FB',
        },
        ink: {
          primary: '#101828',
          secondary: '#68758A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(16, 24, 40, 0.04), 0 8px 24px rgba(16, 24, 40, 0.06)',
        'card-hover': '0 4px 12px rgba(16, 24, 40, 0.06), 0 16px 36px rgba(71, 124, 245, 0.12)',
        glow: '0 0 40px rgba(71, 124, 245, 0.22)',
        'dark-card': '0 12px 36px rgba(4, 8, 18, 0.45)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(16,24,40,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,24,40,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
    },
  },
  plugins: [],
};
