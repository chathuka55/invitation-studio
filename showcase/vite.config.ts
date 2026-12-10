import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The templates are built into public/templates/<slug>/ (npm run build:templates at the root)
// and previewed inside phone frames via <iframe>.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2020' },
})
