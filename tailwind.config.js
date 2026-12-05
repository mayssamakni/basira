const c = (v) => `hsl(var(--${v}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Source Serif 4"', 'Amiri', 'serif'], display: ['"Source Serif 4"', 'Amiri', 'serif'] },
      fontSize: {
        body: ['1rem', { lineHeight: '1.5rem' }],
        callout: ['0.875rem', { lineHeight: '1.25rem' }],
        caption: ['0.75rem', { lineHeight: '1rem' }],
        headline: ['1.25rem', { lineHeight: '1.75rem' }],
        title: ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.01em' }],
      },
      colors: Object.fromEntries(
        ['background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground', 'elevated', 'primary', 'primary-foreground',
          'primary-soft', 'primary-ink', 'secondary', 'secondary-foreground', 'muted', 'muted-foreground', 'accent', 'accent-foreground',
          'veto', 'veto-soft', 'veto-foreground', 'border', 'input', 'ring', 'marque', 'marque-soft', 'createur', 'createur-soft'].map((k) => [k, c(k)]),
      ),
      borderRadius: { lg: 'var(--radius)', xl: 'calc(var(--radius) + 0.25rem)', '2xl': 'calc(var(--radius) + 0.5rem)' },
      boxShadow: { xs: 'var(--shadow-xs)', sm: 'var(--shadow-sm)', md: 'var(--shadow-md)', lg: 'var(--shadow-lg)' },
      transitionDuration: { fast: '200ms', base: '300ms', slow: '500ms' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)', soft: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
}
