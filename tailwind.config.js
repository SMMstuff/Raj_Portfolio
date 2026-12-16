/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#080B16',
        charcoal: '#101522',
        surface: '#151B2B',
        electric: '#397BFF',
        purple: '#8757FF',
        cyan: '#35D6E8',
        muted: '#9BA6B8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(57, 123, 255, 0.35)',
        'glow-purple': '0 0 45px -10px rgba(135, 87, 255, 0.35)',
        'glow-cyan': '0 0 35px -10px rgba(53, 214, 232, 0.3)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #397BFF 0%, #8757FF 100%)',
        'brand-gradient-cyan': 'linear-gradient(135deg, #35D6E8 0%, #397BFF 50%, #8757FF 100%)',
      },
    },
  },
  plugins: [],
};
