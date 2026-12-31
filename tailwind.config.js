/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#111111',
          secondary: '#444444',
          muted: '#757575',
        },
        canvas: {
          DEFAULT: '#f6f6f6',
          elevated: '#ffffff',
          muted: '#ececec',
        },
        line: {
          DEFAULT: '#e2e2e2',
          strong: '#cfcfcf',
        },
        accent: {
          DEFAULT: '#111111',
          hover: '#2a2a2a',
          muted: '#e8e8e8',
          soft: '#f0f0f0',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'serif'],
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        soft: '0 1px 0 rgba(17, 17, 17, 0.04)',
        lift: '0 14px 40px -22px rgba(17, 17, 17, 0.18)',
      },
    },
  },
  plugins: [],
};
