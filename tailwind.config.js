/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // ──────────────────────────────────────────────────────────────
      // THEME TOKENS — swap these to your team colors in one place.
      // `brand`  = primary soft blue/teal palette
      // `accent` = warm highlight (buttons, stat numbers, CTAs)
      // ──────────────────────────────────────────────────────────────
      colors: {
        brand: {
          50: '#eef9fb',
          100: '#d4f0f5',
          200: '#a9e1ea',
          300: '#74ccdb',
          400: '#3eafc4',
          500: '#2493aa', // primary
          600: '#1f7790',
          700: '#1f6075',
          800: '#214f60',
          900: '#204252',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316', // warm accent
          600: '#ea580c',
          700: '#c2410c',
        },
      },
      fontFamily: {
        // Body font + display (heading) font — loaded in index.html
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(31, 96, 117, 0.18)',
        'soft-lg': '0 20px 60px -15px rgba(31, 96, 117, 0.25)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'blob-drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(20px, -30px) scale(1.05)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.97)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'blob-drift': 'blob-drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
