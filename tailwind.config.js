// All colors come from CSS variables (src/styles/index.css) so light/dark share one set of class names.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        raised: token('raised'),
        field: token('field'),
        line: token('border'),
        ink: token('text'),
        muted: token('muted'),
        primary: token('primary'),
        'primary-hover': token('primary-hover'),
        'on-primary': token('on-primary'),
        success: token('success'),
        danger: token('danger'),
        'tier-s': token('tier-s'),
        'tier-a': token('tier-a'),
        'tier-b': token('tier-b'),
        'tier-c': token('tier-c'),
        'tier-d': token('tier-d'),
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bebas Neue"', 'Oswald', 'Impact', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: { page: '1440px' },
      letterSpacing: { display: '0.015em' },
      boxShadow: {
        lift: '0 18px 40px -18px rgb(0 0 0 / 0.65)',
        glow: '0 0 0 1px rgb(var(--c-primary) / 0.35), 0 12px 30px -12px rgb(var(--c-primary) / 0.35)',
      },
    },
  },
  plugins: [],
};
