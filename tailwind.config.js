export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { navy: '#0B192C', brand: '#38BDF8', mist: '#F0F9FF', ink: '#0F172A', card: '#132A46', cta: '#0284C7', ctahover: '#0369A1' },
    fontFamily: { display: ['"Barlow Condensed"', 'sans-serif'], body: ['Inter', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
}
