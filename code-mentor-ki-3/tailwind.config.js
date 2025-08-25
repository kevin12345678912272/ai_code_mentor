/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      colors: {
        'bg-primary': 'var(--color-bg-primary)',
        'bg-secondary': 'var(--color-bg-secondary)',
        'bg-tertiary': 'var(--color-bg-tertiary)',
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'border-primary': 'var(--color-border-primary)',
        'accent-primary': 'var(--color-accent-primary)',
        'accent-secondary': 'var(--color-accent-secondary)',
        'error': 'var(--color-error)',
        'success-bg': 'var(--color-success-bg)',
        'success-text': 'var(--color-success-text)',
        'success-border': 'var(--color-success-border)',
        'warning-bg': 'var(--color-warning-bg)',
        'warning-text': 'var(--color-warning-text)',
        'warning-border': 'var(--color-warning-border)',
        'button-hint-bg': 'var(--color-button-hint-bg)',
        'button-hint-hover-bg': 'var(--color-button-hint-hover-bg)',
        'button-hint-text': 'var(--color-button-hint-text)',
        'button-hint-border': 'var(--color-button-hint-border)',
        'button-solution-bg': 'var(--color-button-solution-bg)',
        'button-solution-hover-bg': 'var(--color-button-solution-hover-bg)',
        'button-solution-text': 'var(--color-button-solution-text)',
        'button-solution-border': 'var(--color-button-solution-border)',
      }
    }
  },
  plugins: [],
}
