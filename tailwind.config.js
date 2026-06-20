/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          black: "#0F0F0F",
          gold: "#D4AF37",
          goldLight: "#E5C158",
          goldDark: "#AA841C",
          cream: "#F5F1E8",
          gray: "#7C7872",
          darkGray: "#181818",
          border: "#2A2824",
        }
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #AA841C 100%)',
        'gold-gradient-hover': 'linear-gradient(135deg, #E5C158 0%, #C5A028 100%)',
        'luxury-radial': 'radial-gradient(circle at center, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
        'dark-fade': 'linear-gradient(to bottom, rgba(15, 15, 15, 0.8), rgba(15, 15, 15, 1))',
      },
      boxShadow: {
        'gold-glow': '0 0 15px rgba(212, 175, 55, 0.12)',
        'gold-glow-hover': '0 0 30px rgba(212, 175, 55, 0.25)',
      },
      letterSpacing: {
        widest: '0.25em',
        luxury: '0.15em',
      }
    },
  },
  plugins: [],
}
