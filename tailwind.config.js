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
        brand: {
          primary: '#16A34A',
          secondary: '#2563EB',
          accent: '#F59E0B',
          dark: '#0F172A',
          light: '#F8FAFC',
          success: '#22C55E',
          warning: '#F59E0B',
          error: '#EF4444',
          card: '#FFFFFF',
          muted: '#64748B',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        'premium': '20px',
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 8px -1px rgba(15, 23, 42, 0.03)',
        'premium-hover': '0 20px 40px -10px rgba(15, 23, 42, 0.1), 0 2px 10px -2px rgba(15, 23, 42, 0.05)',
        'primary-glow': '0 8px 20px -6px rgba(22, 163, 74, 0.3)',
        'secondary-glow': '0 8px 20px -6px rgba(37, 99, 235, 0.3)',
      }
    },
  },
  plugins: [],
}
