/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F172A',
        card: '#1E293B',
        border: '#334155',
        accent: '#3B82F6',
        critical: '#EF4444',
        warning: '#F59E0B',
        healthy: '#10B981',
      },
    },
  },
  plugins: [],
}
