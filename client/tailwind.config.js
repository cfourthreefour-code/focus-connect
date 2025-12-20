/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'fiori-blue': '#0a6ed1',
        'fiori-blue-dark': '#0854a0',
        'fiori-blue-light': '#e8f4fc',
        'focus-green': '#00805c',
        'focus-green-dark': '#006648',
        'focus-green-light': '#e6f4f0',
        'success': '#107e3e',
        'success-light': '#e8f5ec',
        'warning': '#e9730c',
        'warning-light': '#fef3e6',
        'error': '#bb0000',
        'error-light': '#fdeaea',
        'info': '#0a6ed1',
        'info-light': '#e8f4fc',
        'value-dignity': '#7c3aed',
        'value-quality': '#2563eb',
        'value-justice': '#059669',
        'value-empowerment': '#ea580c',
        'shell': '#354a5f',
        'shell-dark': '#283848',
        'background': '#f7f7f7',
        'card': '#ffffff',
        'text-primary': '#32363a',
        'text-secondary': '#6a6d70',
        'text-tertiary': '#9ea1a3',
        'border': '#e5e5e5',
        'border-light': '#f0f0f0',
      },
      fontFamily: {
        'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'modal': '0 8px 24px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}