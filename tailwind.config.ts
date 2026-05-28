import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        apple: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
        },
        banana: {
          50: '#fefce8',
          400: '#facc15',
          600: '#ca8a04',
        },
        grapes: {
          50: '#faf5ff',
          500: '#a855f7',
          600: '#9333ea',
        },
        orange: {
          50: '#fff7ed',
          500: '#f97316',
          600: '#ea580c',
        },
      },
      animation: {
        'pulse': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
};

export default config;
