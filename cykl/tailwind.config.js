/** Paleta própria da Pexos: azul-marinho (#000D42), azul-royal (#0D44A3), azul-médio (#107BCE), ciano (#00A1FD) e cinza-claro (#EEEEEE). */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9eeff',
          200: '#b3ddff',
          500: '#00A1FD',
          600: '#107BCE',
          700: '#0D44A3',
          800: '#072d70',
          900: '#000D42',
        },
        honey: {
          300: '#33b4fe',
          400: '#00A1FD',
          500: '#107BCE',
        },
        ink: {
          DEFAULT: '#000D42',
          soft: '#4a5578',
        },
        paper: '#EEEEEE',
        line: '#d4d8e2',
      },
      fontFamily: {
        display: ['"Albert Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Albert Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};