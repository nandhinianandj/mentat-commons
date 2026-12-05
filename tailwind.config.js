/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Optik Text"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        shield: ['"ShieldFont Mentat"', '"Optik Text"', 'sans-serif'],
      },
      fontSize: {
        // 1.25 Major Third modular type scale anchored to 16px, line-heights on 4pt/8pt rhythm
        'xs':   ['0.75rem',  { lineHeight: '1rem' }],     // 12px / 16px - minimum permitted readable size
        'sm':   ['0.875rem', { lineHeight: '1.25rem' }],  // 14px / 20px - secondary UI, labels, metadata
        'base': ['1rem',     { lineHeight: '1.5rem' }],   // 16px / 24px - body reading copy
        'lg':   ['1.25rem',  { lineHeight: '1.75rem' }],  // 20px / 28px - card headings (h3)
        'xl':   ['1.5rem',   { lineHeight: '2rem' }],     // 24px / 32px - section headings (h2)
        '2xl':  ['2rem',     { lineHeight: '2.5rem' }],   // 32px / 40px - mobile page title (h1)
        '3xl':  ['2.5rem',   { lineHeight: '3rem' }],     // 40px / 48px - desktop page title (h1)
        '4xl':  ['3rem',     { lineHeight: '3.5rem' }],   // 48px / 56px - display title
      },
      colors: {
        'navy': '#0f172a',
        'muted': '#94a3b8',
        'brand': '#4f46e5',
        'card': '#0f172a',
      }
    },
  },
  plugins: [],
}
