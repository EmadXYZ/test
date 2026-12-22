/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0756C7',
          navy: '#0B1C3D',
          accent: '#2563EB',
          light: '#5DB5FF',
          navy2: '#11264D',
          soft: '#F4F6FC',
          alt: '#F8FAFF',
          ink: '#333333',
          muted: '#5A6172',
          border: '#DCE5F5',
        },
      },
      fontFamily: {
        sans: ['Vazirmatn', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: {
        shell: '1240px',
      },
      boxShadow: {
        panel: '0 24px 60px -32px rgba(11, 28, 61, 0.35)',
        float: '0 18px 40px -24px rgba(11, 28, 61, 0.45)',
      },
    },
  },
  plugins: [],
}
