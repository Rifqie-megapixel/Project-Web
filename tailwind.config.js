/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './js/*.js'],
  theme: {
    extend: {
      colors: {
        maroon: { DEFAULT: '#780026', dark: '#400010', deep: '#9F1239' },
        ink:    { DEFAULT: '#1B1C1B', muted: '#594143', soft: '#9CA3AF' },
        cream:  { DEFAULT: '#FBF9F7', alt: '#F5F3F1', warm: '#F7F6F4', nav: '#FBF8F7' },
        line:   '#EFEDEC',
        blush:  { DEFAULT: '#FFD9DC', pink: '#FFD8ED' },
        mint:   { DEFAULT: '#C9EAD9', mid: '#476558', deep: '#022016' },
        star:   '#F59E0B',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { content: '1280px' },
      boxShadow: {
        card:  '0 1px 2px rgba(27,28,27,.04), 0 4px 16px rgba(27,28,27,.05)',
        float: '0 8px 32px rgba(27,28,27,.10)',
        hero:  '0 16px 48px rgba(120,0,38,.10)',
      },
    },
  },
  plugins: [],
}
