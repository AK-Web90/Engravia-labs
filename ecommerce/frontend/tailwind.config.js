export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#D4AF37', light: '#F5E6B3', dark: '#B8860B', bright: '#FFD700' },
        luxury: { black: '#0D0D0D', dark: '#1A1A1A', card: '#111111', border: 'rgba(212,175,55,0.3)' }
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #B8860B 0%, #D4AF37 40%, #FFD700 60%, #D4AF37 80%, #B8860B 100%)',
      }
    }
  },
  plugins: []
};
