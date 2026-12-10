import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// npm run build          → dist/ (standalone site)
// npm run build:single   → dist-single/index.html (one self-contained file)
// npm run build:studio   → ../../showcase/public/templates/ceylon-moonlit-garden/ (embedded in the showcase)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  build: {
    outDir: mode === 'single' ? 'dist-single' : mode === 'studio' ? '../../showcase/public/templates/ceylon-moonlit-garden' : 'dist',
    emptyOutDir: true,
    target: 'es2020',
    chunkSizeWarningLimit: 900,
  },
}))
