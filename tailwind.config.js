/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Space Mono"', 'monospace'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#FFFFFF',
          2: '#F7F7F8',
          3: '#EFEFF2',
          4: '#E4E4EA',
        },
        border: {
          DEFAULT: '#DCDCE4',
          2: '#C8C8D4',
        },
        txt: {
          DEFAULT: '#1A1A2E',
          2: '#5A5A72',
          3: '#8A8AA2',
        },
        green: {
          DEFAULT: '#16A34A',
          dim: '#DCFCE7',
        },
        purple: {
          DEFAULT: '#7C3AED',
          dim: '#EDE9FE',
        },
        amber: '#D97706',
      },
      animation: {
        pulse_dot: 'pulse_dot 2s ease-in-out infinite',
        spin_slow: 'spin 20s linear infinite',
        spin_slow_r: 'spin 30s linear infinite reverse',
        fade_up: 'fade_up 0.6s ease both',
      },
      keyframes: {
        pulse_dot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        fade_up: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
