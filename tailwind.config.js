/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F5F5F7',
          100: '#E8E8ED',
          200: '#D2D2D7',
          300: '#A1A1A6',
          400: '#6E6E73',
          500: '#424245',
          600: '#1D1D1F',
          700: '#161617',
          800: '#0B0B0C',
          900: '#000000',
        },
        accent: {
          DEFAULT: '#0071E3',
          soft: '#E8F2FC',
        },
        success: '#34C759',
        danger: '#FF3B30',
        warning: '#FF9500',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '20px',
        '3xl': '28px',
      },
    },
  },
  plugins: [],
};
